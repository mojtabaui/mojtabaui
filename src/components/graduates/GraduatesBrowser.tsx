"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import GraduateCard from "@/components/graduates/GraduateCard";
import { GRAD_TRACKS, TRACK_INFO, toFaDigits, type GradTrack, type Graduate } from "@/lib/graduates-shared";

const PAGE = 24;

/** یکسان‌سازی برای جست‌وجو: ی و ک عربی، نیم‌فاصله و فاصله‌ها */
const norm = (s: string) =>
  s
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[‌\s]+/g, " ")
    .trim()
    .toLowerCase();

export default function GraduatesBrowser({ all }: { all: Graduate[] }) {
  const [track, setTrack] = useState<GradTrack | "all">("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(() => {
    const nq = norm(q);
    return all.filter(
      (g) => (track === "all" || g.track === track) && (!nq || norm(g.name).includes(nq) || g.code.toLowerCase().includes(nq)),
    );
  }, [all, track, q]);

  const chip = (active: boolean) =>
    `px-3.5 py-2 rounded-full text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
      active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
    }`;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="دوره">
          {(["all", ...GRAD_TRACKS] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={track === t}
              onClick={() => {
                setTrack(t);
                setShown(PAGE);
              }}
              className={chip(track === t)}
            >
              {t === "all" ? "همه" : TRACK_INFO[t].fa}
              {" "}
              <span className="opacity-50 ms-1">
                {toFaDigits(t === "all" ? all.length : all.filter((g) => g.track === t).length)}
              </span>
            </button>
          ))}
        </div>
        <label className="relative md:w-72">
          <span className="sr-only">جست‌وجوی اسم یا کد</span>
          <Search size={16} className="absolute top-1/2 -translate-y-1/2 start-3.5 text-[#a09990]" aria-hidden />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder="اسم یا کد مدرک"
            className="w-full h-11 rounded-xl border border-[#e8e2d9] bg-white ps-10 pe-3 font-body text-sm text-[#1a1714] focus:outline-none focus:border-[#1a1714]"
          />
        </label>
      </div>

      {list.length === 0 ? (
        <p className="font-body text-[#6b6560] py-16 text-center">مدرکی با این مشخصات پیدا نشد.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {list.slice(0, shown).map((g) => (
            <GraduateCard key={g.code} g={g} />
          ))}
        </div>
      )}

      {shown < list.length && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE * 2)}
            className="rounded-xl border border-[#1a1714] px-6 py-3 font-body font-bold text-[#1a1714] hover:bg-[#1a1714] hover:text-white transition-colors"
          >
            نمایش بیشتر ({toFaDigits(list.length - shown)} مدرک دیگه)
          </button>
        </div>
      )}
    </div>
  );
}
