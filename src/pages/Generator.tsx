"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ApiKeyInput } from "@/components/ApiKeyInput";
import { ModelSelector } from "@/components/ModelSelector";
import { TopicInput } from "@/components/TopicInput";
import { ProgressTracker } from "@/components/ProgressTracker";
import { ImageGallery } from "@/components/ImageGallery";
import { OpenRouterClient } from "@/lib/openrouter.ts";
import { PollinationsClient, GeneratedImage } from "@/lib/pollinations.ts";
import { downloadImagesAsZip } from "@/lib/zipDownload.ts";
import { FREE_MODELS } from "@/components/ModelSelector";

interface ProgressStep {
  id: string;
  label: string;
  status: "pending" | "loading" | "completed" | "error";
  progress?: number;
  details?: string;
}

export default function Generator() {
  const [apiKey, setApiKey] = useState("");
  const [selectedModel, setSelectedModel] = useState("google/gemma-2-9b-it:free");
  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [steps, setSteps] = useState<ProgressStep[]>([]);
  const [useLocal, setUseLocal] = useState(false);
  const [quotesMode, setQuotesMode] = useState(false);

  const makeLocalGenres = useCallback((t: string): string[] => {
    const topic = t.trim();
    // If in quotes mode, prefer typography/brand styles to reduce artifacting
    if (quotesMode) {
      const typographyGenres: Array<string> = [
        "Bold Sans Typography",
        "Serif Classic Badge",
        "Monoline Script",
        "Vintage Letterpress",
        "Stencil All-Caps",
        "Modern Geometric Type",
        "Neon Glow Outline",
        "Grunge Halftone Type",
        "Retro Mascot + Text",
        "Minimalist Centered Type",
      ];
      return typographyGenres.map((g, i) => (i % 2 === 0 ? `${topic} • ${g}` : g));
    }
    const base = [
      "Minimalist Vector",
      "Retro Vintage", 
      "Cyberpunk Neon",
      "Hand-drawn Sketch",
      "Geometric Abstract",
      "Watercolor Art",
      "Pop Art Style",
      "Grunge Texture",
      "Cartoon Mascot",
      "Typography Badge",
    ];
    return base.map((g, i) => (i % 2 === 0 ? `${topic} • ${g}` : g));
  }, [quotesMode]);

  const makeLocalPrompts = useCallback((t: string, genre: string): Array<{ prompt: string }> => {
    const topic = t.trim();
    if (quotesMode) {
      // Generate 10 unique quote lines derived from the user's idea/topic
      const base = topic || "Your Idea";
      const powerWords: Array<string> = [
        "Courage", "Focus", "Discipline", "Grit", "Momentum",
        "Clarity", "Purpose", "Drive", "Resilience", "Strength",
        "Vision", "Passion", "Ambition", "Growth", "Calm",
        "Balance", "Energy", "Faith", "Hope", "Honor",
      ];
      const actions: Array<string> = [
        "Build", "Chase", "Choose", "Create", "Defend",
        "Deliver", "Demand", "Embrace", "Elevate", "Fuel",
        "Honor", "Ignite", "Keep", "Master", "Own",
        "Protect", "Refine", "Seek", "Trust", "Win",
      ];
      const directives: Array<string> = [
        "Keep going", "Stay humble", "Dream bigger", "Start now", "Stay the course",
        "Trust the process", "Own your path", "Make it count", "Stand tall", "Rise again",
        "Prove them wrong", "Focus forward", "Better every day", "Progress over perfection", "One more rep",
        "Discipline equals freedom", "Less talk more action", "Bet on yourself", "Earn tomorrow", "Stay consistent",
      ];
      const formats: Array<(i: number) => string> = [
        (i) => `${base}: ${directives[i % directives.length]}`,
        (i) => `${actions[i % actions.length]} ${base}`,
        (i) => `Make ${base} your ${powerWords[i % powerWords.length]}`,
        (i) => `Live for ${base}`,
        (i) => `Never quit on ${base}`,
        (i) => `Hustle + ${base}`,
        (i) => `Evolve with ${base}`,
        (i) => `${base} Over Excuses`,
        (i) => `Born for ${base}`,
        (i) => `Own ${base}`,
      ];

      const quoteTexts: Array<string> = Array.from({ length: 10 }, (_, i) => {
        // Blend in genre subtly for uniqueness without polluting the quote text visually
        const cleanGenreTag = genre.replace(/[^A-Za-z0-9]+/g, " ").trim();
        // 50% of variants include a small tag to diversify lines; it's still readable on shirts
        const withTag = i % 2 === 0
          ? `${formats[i % formats.length](i)}`
          : `${formats[i % formats.length](i)} — ${cleanGenreTag}`;
        return withTag;
      });

      // High-fidelity typography prompts using each unique quote text
      const templates: Array<string> = [
        `Premium T-shirt typography design displaying the exact text: "{quote}", {genre} style, centered composition, ultra-crisp vector text, high legibility, proper kerning and tracking, solid fills, high contrast, no misspellings, print-ready, isolated on transparent background, 4K resolution, no background art beyond minimal accents, no distortion, no extra words`,
        `Badge-style emblem featuring the exact quote: "{quote}", {genre}, bold outline, thick strokes, spot colors, screen-print friendly, vector precision, sharp edges, perfect alignment, transparent background, no extra text, high DPI, balanced negative space`,
        `Minimalist centered typography with the exact phrase: "{quote}", {genre}, clean sans-serif or appropriate font style, high contrast, tight but readable tracking, vector paths, no gradients, transparent background, print-optimized, no extra characters, no artifacts`,
        `Vintage letterpress-inspired type rendering the exact text: "{quote}", {genre}, subtle texture, solid fills, sharp serifs, high DPI vector look, perfect spelling, transparent background, strong silhouette, T-shirt print ready`,
        `Monoline script rendering the exact phrase: "{quote}", {genre}, consistent line weight, elegant curves, vector precision, centered layout, strong legibility, transparent background, no extra elements, high contrast`,
        `Modern geometric type with the exact words: "{quote}", {genre}, modular shapes, crisp edges, vector outline and fill, balanced spacing, transparent background, no decorative clutter, print-ready`,
        `Stencil all-caps typography: "{quote}", {genre}, bold stencil cuts, sharp corners, high contrast, perfect alignment, no additional words, transparent background, vector paths`,
        `Neon glow outline for the exact text: "{quote}", {genre}, subtle outer glow but crisp core text, legible and sharp, transparent background, vector feel, high DPI, centered composition`,
        `Grunge halftone typography badge with the exact phrase: "{quote}", {genre}, controlled texture, sharp principal letterforms, high contrast, print safe, transparent background, no extra words`,
        `Retro mascot accent with centered quote: "{quote}", {genre}, balanced mascot-to-text ratio, thick outlines, vector precision, transparent background, strong legibility, no extra characters, high DPI`,
      ];

      return templates.map((tpl, idx) => ({
        prompt: tpl
          .replace(/{quote}/g, quoteTexts[idx])
          .replace(/{genre}/g, genre),
      }));
    }

    const templates: Array<string> = [
      "An emblem featuring {topic} in {genre} style, vector graphic, bold shapes, high contrast edges, isolated on transparent background, screen-print friendly, no background, no text, 4K resolution",
      "A central mascot of {topic} rendered in {genre}, clean outlines, limited color palette, halftone-friendly, print-ready, transparent background, symmetry-focused, vector style",
      "{topic} as a crest/badge in {genre}, circular composition, thick outline, spot colors, high contrast, transparent background, suitable for t-shirt printing",
      "Dynamic scene of {topic} in {genre}, strong silhouette, minimal gradients, high DPI, transparent background, vector-friendly paths, no small details",
      "Monoline {topic} in {genre}, line weight optimized for print, high contrast, transparent background, minimal fills, vector graphic",
      "{topic} icon set combined into one composition in {genre}, balanced negative space, transparent background, print-optimized, clean vector forms",
      "Portrait of {topic} as a stylized character in {genre}, bold shapes, limited tones, transparent background, high contrast, screen-print ready",
      "{topic} arranged into a geometric pattern in {genre}, tessellated forms, transparent background, strong edges, vector paths",
      "Sticker-style {topic} in {genre}, thick stroke, solid fills, transparent background, minimal shading, print friendly",
      "Badge-style typography featuring {topic} with minimal accent graphic in {genre}, clean vector lines, transparent background, high contrast",
    ];
    return templates.map((tpl) => ({
      prompt: tpl
        .replace(/{topic}/g, topic || "Theme")
        .replace(/{genre}/g, genre),
    }));
  }, [quotesMode]);

  const updateStep = useCallback((stepId: string, updates: Partial<ProgressStep>) => {
    setSteps(prev => prev.map(step => 
      step.id === stepId ? { ...step, ...updates } : step
    ));
  }, []);

  const addStep = useCallback((step: ProgressStep) => {
    setSteps(prev => [...prev, step]);
  }, []);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a design topic");
      return;
    }

    setIsGenerating(true);
    setImages([]);
    setSteps([]);

    // Choose generation backend based on toggle or API key presence
    const usingLocal = useLocal || !apiKey.trim();
    const openRouter = usingLocal ? null : new OpenRouterClient(apiKey);
    const pollinations = new PollinationsClient();

    try {
      // Step 1: Generate genres
      addStep({
        id: "genres",
        label: "Generating Design Genres",
        status: "loading",
        details: usingLocal
          ? "Creating 10 unique design styles locally..."
          : "Creating 10 unique design styles via OpenRouter...",
      });

      const genres = usingLocal
        ? makeLocalGenres(topic)
        : await openRouter!.generateGenres(topic, selectedModel);

      updateStep("genres", {
        status: "completed",
        details: `Generated ${genres.length} genres: ${genres.slice(0, 3).join(", ")}...`,
      });

      // Step 2: Generate prompts
      addStep({
        id: "prompts",
        label: "Creating Design Prompts",
        status: "loading",
        progress: 0,
        details: usingLocal
          ? "Generating detailed prompts locally for each genre..."
          : "Generating detailed prompts per genre with rotating free models...",
      });

      const allPrompts: Array<{ prompt: string; genre: string }> = [];

      if (usingLocal) {
        for (let i = 0; i < genres.length; i++) {
          const genre = genres[i];
          const prompts = makeLocalPrompts(topic, genre);
          prompts.forEach((p) => allPrompts.push({ prompt: p.prompt, genre }));
          const progress = ((i + 1) / genres.length) * 100;
          updateStep("prompts", {
            progress,
            details: `Generated prompts for ${i + 1}/${genres.length} genres • Local templates${quotesMode ? " (Quotes)" : ""}`,
          });
        }
      } else {
        const freeModelIds = FREE_MODELS.map((m) => m.id);
        const startIndex = Math.max(0, freeModelIds.indexOf(selectedModel));
        for (let i = 0; i < genres.length; i++) {
          const genre = genres[i];
          const modelForThisGenre = freeModelIds[(startIndex + i) % freeModelIds.length];

          const prompts = await openRouter!.generatePrompts(topic, genre, modelForThisGenre);

          prompts.forEach((p) => {
            allPrompts.push({ prompt: p.prompt, genre });
          });

          const progress = ((i + 1) / genres.length) * 100;
          updateStep("prompts", {
            progress,
            details: `Generated prompts for ${i + 1}/${genres.length} genres • Model: ${modelForThisGenre}`,
          });
        }
      }

      updateStep("prompts", {
        status: "completed",
        details: `Created ${allPrompts.length} detailed design prompts across ${genres.length} genres ${
          usingLocal ? "locally" : "using rotating free models"
        }`,
      });

      // Step 3: Generate images
      addStep({
        id: "images",
        label: "Generating T-Shirt Designs",
        status: "loading",
        progress: 0,
        details: "Creating high-quality design images...",
      });

      // Reset images before starting to progressively add
      setImages([]);

      const generated = await pollinations.generateBatch(
        allPrompts,
        (completed, total) => {
          const progress = (completed / total) * 100;
          updateStep("images", {
            progress,
            details: `Generated ${completed}/${total} designs`,
          });
        },
        // New: progressively add each image so the gallery updates live
        (image) => {
          setImages((prev) => [...prev, image]);
        },
        // NEW: Use text-optimized model when in quotes mode
        { textOptimized: quotesMode }
      );

      updateStep("images", {
        status: "completed",
        details: `Successfully generated ${generated.length} T-shirt designs`,
      });

      // Ensure state reflects final list as well
      setImages(generated);
      toast.success(
        `${usingLocal ? "Local" : "Cloud"} generation complete: ${generated.length} designs.`
      );
    } catch (error) {
      console.error("Generation failed:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";

      setSteps((prev) =>
        prev.map((step) =>
          step.status === "loading" ? { ...step, status: "error", details: errorMessage } : step
        )
      );

      toast.error(`Generation failed: ${errorMessage}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadAll = async () => {
    if (images.length === 0) {
      toast.error("No images to download");
      return;
    }

    setIsDownloading(true);
    try {
      const filename = `tshirt-designs-${topic.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}.zip`;
      await downloadImagesAsZip(images, filename);
      toast.success(`Downloaded ${images.length} designs as ZIP file!`);
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("Failed to create download file");
    } finally {
      setIsDownloading(false);
    }
  };

  const canGenerate = (useLocal || apiKey.trim()) && selectedModel && topic.trim() && !isGenerating;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            AI T-Shirt Design Generator
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Generate 100 unique, high-quality T-shirt designs instantly using AI. 
            Free to use, no signup required, download as ZIP.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <ApiKeyInput
              onApiKeyChange={setApiKey}
              useLocal={useLocal}
              onUseLocalChange={setUseLocal}
            />
            <ModelSelector 
              selectedModel={selectedModel} 
              onModelChange={setSelectedModel} 
            />
            <TopicInput
              topic={topic}
              onTopicChange={setTopic}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              disabled={!canGenerate}
              quotesMode={quotesMode}
              onQuotesModeChange={setQuotesMode}
            />
            {steps.length > 0 && (
              <ProgressTracker steps={steps} />
            )}
          </div>

          <div className="lg:col-span-2">
            <ImageGallery
              images={images}
              onDownloadAll={handleDownloadAll}
              isDownloading={isDownloading}
            />
            
            {images.length === 0 && !isGenerating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="text-6xl mb-4">🎨</div>
                <h3 className="text-xl font-semibold mb-2">Ready to Create Amazing Designs?</h3>
                <p className="text-muted-foreground">
                  Enter your API key, choose a topic, and generate 100 unique T-shirt designs!
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}