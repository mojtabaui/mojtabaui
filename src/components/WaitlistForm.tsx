"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { BellRing, Check } from "lucide-react";
import { useLang } from "@/components/Providers";
import { FORMS } from "@/lib/i18n/dict/forms";
import { track } from "@/lib/track";
import type { WaitlistSlug } from "@/lib/waitlist";

/** «باز شد خبرم کن» به‌جای دکمه‌ی غیرفعال، روی کارتِ خریدِ دوره‌ای که ثبت‌نامش بسته‌ست */
export default function WaitlistForm({ slug }: { slug: WaitlistSlug }) {
  const lang = useLang();
  const t = FORMS[lang].waitlist;
  const n = FORMS[lang].notify;
  const id = useId();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!phone.trim()) return setError(n.needPhone);
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, interest: slug }),
      });
      if (res.ok) {
        setDone(true);
        track("waitlist_join", { course: slug });
      } else {
        const data = await res.json().catch(() => null);
        setError(res.status === 400 && lang === "fa" && data?.error ? data.error : res.status === 400 ? n.needPhone : n.error);
      }
    } catch {
      setError(n.failed);
    }
    setLoading(false);
  }

  return (
    <div className="mb-3 font-body">
      <p className="mb-1 flex items-center gap-2 text-sm font-bold text-[#1a1714]">
        <BellRing size={15} className="shrink-0 text-[#7c5cfc]" aria-hidden />
        {t.title}
      </p>
      <div aria-live="polite">
        {done ? (
          <p className="mt-3 flex items-start gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-700">
            <Check size={16} className="mt-1 shrink-0" aria-hidden />
            {t.done}
          </p>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="mb-3 text-xs leading-relaxed text-[#6b6560]">{t.body}</p>
            <label htmlFor={id} className="mb-1.5 block text-xs text-[#6b6560]">
              {n.phone}
            </label>
            <input
              id={id}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09xxxxxxxxx"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-err` : undefined}
              className="w-full rounded-xl border border-[#e8e2d9] bg-[#FAF6F1] px-4 py-3 text-center text-base tracking-widest text-[#1a1714] placeholder:text-[#a09990] focus:border-[#7c5cfc] focus:outline-none"
            />
            {error && (
              <p id={`${id}-err`} className="mt-2 text-xs text-rose-600">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="mt-3 w-full rounded-2xl bg-[#1a1714] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2d2926] disabled:opacity-60"
            >
              {loading ? n.sending : t.submit}
            </button>
          </form>
        )}
      </div>
      <Link
        href={`/courses/${slug.replace("-infinity", "-offline")}`}
        className="mt-3 block rounded-xl bg-[#f3efff] px-4 py-3 text-xs leading-relaxed text-[#4a4540] transition-colors hover:bg-[#e9e2ff]"
      >
        {t.alt} <span className="font-bold text-[#5B3FD9]">{t.altLink}</span>
      </Link>
    </div>
  );
}
