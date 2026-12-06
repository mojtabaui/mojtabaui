"use client";

import { useState } from "react";

/** دکمه‌ی کوچیک کپی کنار هر پرامپت */
export default function CopyBtn({ text, label = "کپی" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {}
      }}
      className="shrink-0 rounded-full bg-neutral-900 px-3.5 py-1.5 text-xs font-bold text-white transition active:scale-95"
    >
      {done ? "کپی شد ✓" : label}
    </button>
  );
}
