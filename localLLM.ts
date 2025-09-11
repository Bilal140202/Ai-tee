/**
 * Minimal local helpers to avoid TypeScript stack overflow issues.
 * This file intentionally avoids heavy dependencies and complex regex.
 * Currently not used by the app; kept as a safe placeholder for future local LLM work.
 */

export type LocalPrompt = { prompt: string };

export function localGenres(topic: string): string[] {
  const t = topic.trim() || "Theme";
  const base: Array<string> = [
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
  return base.map((g, i) => (i % 2 === 0 ? `${t} • ${g}` : g));
}

export function localPrompts(topic: string, genre: string): Array<LocalPrompt> {
  const t = topic.trim() || "Theme";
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
    prompt: tpl.replace(/{topic}/g, t).replace(/{genre}/g, genre),
  }));
}