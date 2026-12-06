"use client";

import { useState } from "react";

/** متن پرامپت + دکمهٔ کپی؛ روی گوشی بعد از اسکن QR همین یک کار لازمه */
export default function CopyPrompt({ text }: { text: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // مرورگرهای قدیمی: انتخابِ دستیِ متن هنوز کار می‌کنه
      return;
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  }

  return (
    <div className="space-y-4">
      <p
        dir="ltr"
        className="rounded-2xl border border-black/10 bg-white p-4 text-left text-[15px] leading-7 text-neutral-800 select-all whitespace-pre-line"
      >
        {text}
      </p>
      <button
        type="button"
        onClick={copy}
        className="w-full rounded-2xl bg-neutral-900 px-5 py-3.5 text-[15px] font-bold text-white transition active:scale-[.98]"
      >
        {done ? "کپی شد ✓" : "کپی پرامپت"}
      </button>
    </div>
  );
}
