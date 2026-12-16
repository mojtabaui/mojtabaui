"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ text, label = "کپی", className = "", tone = "light" }: { text: string; label?: string; className?: string; tone?: "light" | "dark" }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // مرورگرهای قدیمی یا صفحهٔ غیرامن: راه قدیمی
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-body transition-colors ${tone === "dark" ? "border-white/15 bg-white/5 text-white/85 hover:border-white/40 hover:text-white" : "border-[#e8e2d9] bg-white text-[#1a1714] hover:border-[#1a1714]"} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${className}`}
    >
      {done ? <Check size={14} className={tone === "dark" ? "text-[#4ade80]" : "text-[#16a34a]"} /> : <Copy size={14} />}
      <span aria-live="polite">{done ? "کپی شد" : label}</span>
    </button>
  );
}
