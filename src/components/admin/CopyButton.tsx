"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ value, label = "کپی" }: { value: string; label?: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      // کلیپ‌بورد روی http بسته‌ست؛ کلید قابل انتخاب هست و دستی کپی می‌شه
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={label}
      aria-label={label}
      className="shrink-0 inline-flex items-center justify-center size-11 sm:size-8 rounded-lg border border-[var(--line-strong)]/50 text-[var(--ink-4)] hover:text-[var(--ink)] hover:bg-[var(--card-raised)] hover:border-[var(--violet)]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--violet)]"
    >
      {done ? <Check size={15} className="text-[var(--ok)]" aria-hidden /> : <Copy size={15} aria-hidden />}
    </button>
  );
}
