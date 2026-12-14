"use client";

import { useState } from "react";
import CopyButton from "@/components/tools/CopyButton";
import { chip, faDigits } from "@/lib/tools/pack/fa";
import { FORMATS, PLATFORMS, type Format, type PlatformId } from "@/lib/tools/pack/social-sizes";

const BOX = 132;

/** مستطیل هم‌نسبتِ قالب، با ناحیهٔ امن اگر داشته باشه */
function Shape({ f }: { f: Format }) {
  const k = Math.min(BOX / f.w, BOX / f.h);
  const w = Math.max(f.w * k, 6);
  const h = Math.max(f.h * k, 6);
  const s = f.safe;
  const hatch = "repeating-linear-gradient(45deg, rgba(124,92,252,.28) 0 3px, transparent 3px 7px)";

  return (
    <div className="h-[148px] flex items-center justify-center" aria-hidden>
      <div className="relative rounded-md bg-[#f3ede5] border border-[#d9d0c4] overflow-hidden" style={{ width: w, height: h }}>
        {s?.kind === "bands" && (
          <>
            <div className="absolute inset-x-0 top-0" style={{ height: `${s.top * 100}%`, background: hatch }} />
            <div className="absolute inset-x-0 bottom-0" style={{ height: `${s.bottom * 100}%`, background: hatch }} />
            {s.sides && (
              <>
                <div className="absolute inset-y-0 left-0" style={{ width: `${s.sides * 100}%`, background: hatch }} />
                <div className="absolute inset-y-0 right-0" style={{ width: `${s.sides * 100}%`, background: hatch }} />
              </>
            )}
          </>
        )}
        {s?.kind === "rect" && (
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-dashed border-[#7c5cfc] bg-[#7c5cfc]/10"
            style={{ width: `${(s.w / f.w) * 100}%`, height: `${(s.h / f.h) * 100}%` }}
          />
        )}
        {s?.kind === "circle" && (
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#7c5cfc] bg-[#7c5cfc]/10"
            style={{ width: Math.min(w, h) * (s.d ?? 1), height: Math.min(w, h) * (s.d ?? 1) }}
          />
        )}
      </div>
    </div>
  );
}

function Card({ f }: { f: Format }) {
  const dims = `${f.w}x${f.h}`;
  return (
    <article className="rounded-3xl bg-white border border-[#e8e2d9] p-5 flex flex-col font-body">
      <Shape f={f} />
      <div className="flex items-start justify-between gap-3 mt-4 mb-2">
        <h3 className="font-bold text-[#1a1714] leading-relaxed">{f.name}</h3>
        <span className="shrink-0 font-display text-[11px] text-[#a09990] border border-[#e8e2d9] rounded-full px-2 py-0.5" dir="ltr">
          {f.ratio}
        </span>
      </div>
      <p className="font-display font-black text-xl text-[#1a1714] mb-2" dir="ltr" style={{ textAlign: "right" }}>
        {f.w} × {f.h} <span className="text-sm font-bold text-[#a09990]">px</span>
      </p>
      {f.note && <p className="text-sm text-[#4a4540] leading-loose mb-4">{f.note}</p>}
      <div className="mt-auto pt-2">
        <CopyButton text={dims} label="کپی ابعاد" />
      </div>
    </article>
  );
}

export default function SocialSizes() {
  const [filter, setFilter] = useState<PlatformId | "all">("all");
  const groups = PLATFORMS.filter((p) => filter === "all" || p.id === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="فیلتر پلتفرم">
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")} className={chip(filter === "all")}>
          همه <span className="opacity-60">{faDigits(FORMATS.length)}</span>
        </button>
        {PLATFORMS.map((p) => (
          <button key={p.id} type="button" aria-pressed={filter === p.id} onClick={() => setFilter(p.id)} className={chip(filter === p.id)}>
            {p.label}
          </button>
        ))}
      </div>
      <p className="font-body text-sm text-[#4a4540] mb-10 flex items-center gap-2">
        <span className="inline-block w-4 h-4 rounded border border-dashed border-[#7c5cfc] bg-[#7c5cfc]/15 shrink-0" aria-hidden />
        بنفش یعنی حواست باشه: نوار هاشوری زیر دکمه‌ها و متن‌های خود برنامه می‌ره، کادر خط‌چین همون بخشیه که همیشه دیده می‌شه.
      </p>

      <div className="space-y-14">
        {groups.map((p) => (
          <section key={p.id} aria-labelledby={`g-${p.id}`}>
            <h2 id={`g-${p.id}`} className="font-body font-black text-2xl text-[#1a1714] mb-5">
              {p.label}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {FORMATS.filter((f) => f.platform === p.id).map((f) => (
                <Card key={f.id} f={f} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
