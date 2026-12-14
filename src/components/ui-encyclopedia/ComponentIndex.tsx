"use client";

import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { normalizeQuery as normalize } from "@/lib/ui-components/search";

export interface IndexItem {
  slug: string;
  nameFa: string;
  nameEn: string;
  summary: string;
  /** همهٔ اسم‌ها، نرمال‌شده، برای جست‌وجو */
  search: string;
  art: ReactNode;
}

export interface IndexGroup {
  id: string;
  title: string;
  en: string;
  intro: string;
  items: IndexItem[];
}

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/**
 * فهرست کامپوننت‌ها با جست‌وجو. همهٔ محتوا سمت سرور رندر شده؛ اینجا
 * فقط کارت‌هایی که با عبارت جور نیستن پنهان می‌شن.
 */
export default function ComponentIndex({ groups }: { groups: IndexGroup[] }) {
  const [q, setQ] = useState("");
  const id = useId();
  const nq = normalize(q.trim());
  const match = (i: IndexItem) => !nq || i.search.includes(nq);
  const total = groups.reduce((n, g) => n + g.items.filter(match).length, 0);

  return (
    <>
      <div className="md:sticky top-[var(--nav-h)] z-20 bg-[#FAF6F1]/95 backdrop-blur border-b border-[#e8e2d9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative md:w-96 shrink-0">
            <label htmlFor={id} className="sr-only">
              جست‌وجوی کامپوننت
            </label>
            <Search
              size={18}
              className="absolute top-1/2 -translate-y-1/2 right-4 text-[#a09990] pointer-events-none"
              aria-hidden
            />
            <input
              id={id}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جست‌وجو: مودال، Toast، چک‌باکس…"
              className="w-full h-12 rounded-2xl border border-[#e8e2d9] bg-white pr-11 pl-11 font-body text-[15px] text-[#1a1714] placeholder:text-[#a09990] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="پاک کردن جست‌وجو"
                className="absolute top-1/2 -translate-y-1/2 left-2 w-8 h-8 rounded-full inline-flex items-center justify-center text-[#a09990] hover:text-[#1a1714] hover:bg-[#f3ede5] focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <nav aria-label="دسته‌ها" className="flex gap-2 overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 pb-0.5 [scrollbar-width:none]">
            {groups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="shrink-0 px-3.5 py-2 rounded-full text-sm font-body bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
              >
                {g.title}
              </a>
            ))}
          </nav>
          <p className="md:mr-auto text-sm font-body text-[#a09990] shrink-0" aria-live="polite">
            {nq ? `${toFa(total)} نتیجه` : `${toFa(total)} کامپوننت`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {total === 0 && (
          <div className="rounded-3xl border border-dashed border-[#cfc7bc] bg-white px-6 py-12 text-center font-body">
            <p className="font-bold text-lg text-[#1a1714] mb-2">چیزی با «{q}» پیدا نشد</p>
            <p className="text-[#4a4540]">اسم انگلیسی یا یک اسم دیگه‌اش رو امتحان کن؛ مثلاً Modal به جای پنجره.</p>
          </div>
        )}
        {groups.map((g) => {
          const items = g.items.filter(match);
          if (!items.length) return null;
          return (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-[calc(var(--nav-h)+24px)] md:scroll-mt-44 mb-16 last:mb-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                <h2 id={`${g.id}-h`} className="font-body font-black text-2xl md:text-3xl text-[#1a1714]">
                  {g.title}
                </h2>
                <span className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990]" dir="ltr">
                  {g.en} · {toFa(g.items.length)}
                </span>
              </div>
              <p className="font-body text-[#4a4540] mb-6">{g.intro}</p>
              <ul className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
                {items.map((i) => (
                  <li key={i.slug}>
                    <Link
                      href={`/components/${i.slug}`}
                      className="group flex flex-col h-full rounded-2xl sm:rounded-3xl border border-[#e8e2d9] bg-white p-1.5 sm:p-3 hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                    >
                      <div className="rounded-xl sm:rounded-2xl bg-[#FAF6F1] overflow-hidden">{i.art}</div>
                      <div className="px-1.5 sm:px-2 pt-3 sm:pt-4 pb-1.5 sm:pb-2 font-body">
                        <div className="mb-2">
                          <h3 className="font-black text-base sm:text-lg text-[#1a1714]">{i.nameFa}</h3>
                          <span className="block font-display text-[11px] sm:text-xs text-[#a09990] mt-0.5 truncate" dir="ltr">
                            {i.nameEn}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#4a4540] leading-relaxed line-clamp-3 sm:line-clamp-none">{i.summary}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
