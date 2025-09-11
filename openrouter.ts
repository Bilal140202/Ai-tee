interface OpenRouterResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

export class OpenRouterClient {
  private apiKey: string;
  private baseUrl = "https://openrouter.ai/api/v1";

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateText(prompt: string, model: string): Promise<string> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "AI T-Shirt Design Generator"
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`OpenRouter API error: ${response.status} - ${error}`);
    }

    const data: OpenRouterResponse = await response.json();
    return data.choices[0]?.message?.content || "";
  }

  async generateGenres(topic: string, model: string): Promise<string[]> {
    const prompt = `You are brainstorming highly diverse T-shirt design genres/styles strictly related to the theme: "${topic}".

Rules:
- Output ONLY a JSON array of 10 strings, no extra text.
- Each item must be a distinct genre/style or angle, not just synonyms.
- Mix aesthetics, techniques, eras, and mashups (e.g. "Cyberpunk Ukiyo-e", "Retro Mascot", "Minimalist Geometric", "Papercut Collage", "Grunge Halftone", "Neon Vaporwave", "Line-Art Monogram", "Stencil Street Art", "Vintage Badge", "Watercolor Splash").
- Make them appropriate for T-shirt printing.

Format example:
["genre1", "genre2", "genre3", ..., "genre10"]`;

    const response = await this.generateText(prompt, model);
    try {
      const jsonMatch = response.match(/\[.*\]/s);
      if (!jsonMatch) {
        throw new Error("No JSON array found in response");
      }

      const genres = JSON.parse(jsonMatch[0]);
      if (!Array.isArray(genres) || genres.length === 0) {
        throw new Error("Invalid genres format");
      }

      return genres.slice(0, 10);
    } catch (error) {
      console.error("Failed to parse genres:", error);
      // Fallback genres
      return [
        "Minimalist Vector",
        "Retro Vintage",
        "Cyberpunk Neon",
        "Hand-drawn Sketch",
        "Geometric Abstract",
        "Watercolor Art",
        "Pop Art Style",
        "Grunge Texture",
        "Cartoon Character",
        "Typography Design",
      ];
    }
  }

  async generatePrompts(topic: string, genre: string, model: string): Promise<Array<{ prompt: string }>> {
    const prompt = `Create 10 ultra-detailed prompts for AI image generation. Each prompt should be for a T-shirt design combining the theme "${topic}" with the style "${genre}".

Each prompt should be highly detailed and optimized for AI image generation, including:
- The main subject/design
- Art style and technique
- Colors and mood
- Composition details
- Technical specifications for T-shirt printing

Output ONLY a JSON array of objects with this exact format:
[
  {"prompt": "detailed description here"},
  {"prompt": "detailed description here"},
  ...
]

Make each prompt unique and creative. Include phrases like "isolated on transparent background", "vector graphic style", "high contrast", "print-ready design", "4K resolution" to ensure quality T-shirt designs.`;

    const response = await this.generateText(prompt, model);
    
    try {
      // Extract JSON from response
      const jsonMatch = response.match(/\[.*\]/s);
      if (!jsonMatch) {
        throw new Error("No JSON array found in response");
      }
      
      const prompts = JSON.parse(jsonMatch[0]);
      if (!Array.isArray(prompts) || prompts.length === 0) {
        throw new Error("Invalid prompts format");
      }
      
      return prompts.slice(0, 10).map(p => ({ 
        prompt: typeof p === 'string' ? p : p.prompt || `${topic} in ${genre} style, vector graphic, transparent background, T-shirt design`
      }));
    } catch (error) {
      console.error("Failed to parse prompts:", error);
      // Fallback prompts
      return Array.from({ length: 10 }, (_, i) => ({
        prompt: `${topic} design in ${genre} style, highly detailed, vibrant colors, vector graphic, isolated on transparent background, T-shirt print ready, 4K resolution, design ${i + 1}`
      }));
    }
  }
}