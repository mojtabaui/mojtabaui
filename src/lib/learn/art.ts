import type { ToolArtKey } from "@/components/tools/ToolArt";

/** تصویرسازیِ هر دورهٔ متنی؛ همونی که روی کارت، هیروی دوره و سربرگ درس‌ها میاد */
const TRACK_ART: Record<string, ToolArtKey> = {
  ux: "learn-ux",
  ui: "learn-ui",
  prompt: "prompts",
  "personal-brand": "learn-brand",
};

export const trackArt = (slug: string): ToolArtKey => TRACK_ART[slug] ?? "book";
