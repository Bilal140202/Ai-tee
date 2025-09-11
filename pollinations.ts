export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  genre: string;
  blob?: Blob;
}

export class PollinationsClient {
  private baseUrl = "https://image.pollinations.ai/prompt";

  async generateImage(prompt: string, genre: string, opts?: { textOptimized?: boolean }): Promise<GeneratedImage> {
    // Enhance prompt for T-shirt design
    const enhancedPrompt = `${prompt}, isolated subject, transparent background, vector graphic style, high contrast edges, suitable for T-shirt printing, ultra-crisp edges, legible typography if any text is present, exact spelling, no extra characters, professional quality`;
    
    // Choose higher-fidelity model for quotes/text to reduce wobble
    const model = opts?.textOptimized ? "flux-pro" : "flux-dev";

    const params = new URLSearchParams({
      width: "1024",
      height: "1024",
      seed: Math.floor(Math.random() * 1000000).toString(),
      nologo: "true",
      model,
      enhance: "true",
      private: "true",
      safe: "true",
      // discourage text artifacts and wobbly letters
      negative: "misspelled, deformed text, warped letters, extra characters, low contrast, blurry, noisy background, artifact, watermark, logo"
    });

    const url = `${this.baseUrl}/${encodeURIComponent(enhancedPrompt)}?${params}`;

    // Simple retry helper
    const fetchWithRetry = async (attempts: number): Promise<Response> => {
      let lastErr: unknown = null;
      for (let i = 0; i < attempts; i++) {
        try {
          const res = await fetch(url, { method: "GET", mode: "cors" });
          if (res.ok) return res;
          lastErr = new Error(`Bad status ${res.status}`);
        } catch (e) {
          lastErr = e;
        }
        // jittered backoff
        await new Promise((r) => setTimeout(r, 300 + Math.random() * 500));
      }
      throw lastErr instanceof Error ? lastErr : new Error("Failed to fetch image");
    };

    try {
      const response = await fetchWithRetry(3);
      if (!response.ok) {
        throw new Error(`Failed to generate image: ${response.status}`);
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      
      const img = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        url: imageUrl,
        prompt: enhancedPrompt,
        genre,
        blob
      };
      return img;
    } catch (error) {
      console.error("Image generation failed:", error);
      throw error;
    }
  }

  async generateBatch(
    prompts: Array<{ prompt: string; genre: string }>,
    onProgress?: (completed: number, total: number) => void,
    onImage?: (image: GeneratedImage, completed: number, total: number) => void,
    opts?: { textOptimized?: boolean },
  ): Promise<GeneratedImage[]> {
    const images: GeneratedImage[] = [];
    const total = prompts.length;

    const batchSize = 5;
    for (let i = 0; i < prompts.length; i += batchSize) {
      const batch = prompts.slice(i, i + batchSize);

      const batchPromises = batch.map(async ({ prompt, genre }) => {
        try {
          await new Promise(resolve => setTimeout(resolve, Math.random() * 1000));
          const img = await this.generateImage(prompt, genre, opts);
          images.push(img);
          onImage?.(img, images.length, total);
          onProgress?.(images.length, total);
          return img;
        } catch (error) {
          console.error(`Failed to generate image for prompt: ${prompt}`, error);
          onProgress?.(images.length, total);
          return null;
        }
      });

      await Promise.all(batchPromises);
    }

    return images;
  }
}