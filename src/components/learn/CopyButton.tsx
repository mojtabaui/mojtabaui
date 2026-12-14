"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** دکمهٔ کپیِ بلوک کد؛ اگه کلیپ‌بورد در دسترس نباشه، متن هنوز قابل انتخابه */
export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs text-white/70 hover:text-white hover:border-white/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff]"
    >
      {done ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
      <span aria-live="polite">{done ? "کپی شد" : "کپی"}</span>
    </button>
  );
}
