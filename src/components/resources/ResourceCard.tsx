import Link from "next/link";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { PRICING_LABEL, hostOf, type Resource } from "@/lib/resources";

// رنگ کاشی حرف اول؛ از اسم ساخته می‌شه تا همیشه ثابت بمونه
const TILES = [
  "bg-[#1a1714] text-white",
  "bg-[#7c5cfc] text-white",
  "bg-[#efe9ff] text-[#5b3fd9]",
  "bg-[#f0ebe3] text-[#1a1714]",
  "bg-[#e7f3ec] text-[#1d6b45]",
  "bg-[#fdebe4] text-[#b4401c]",
];

function tileFor(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return TILES[h % TILES.length];
}

const PRICE_STYLE = {
  free: "bg-[#e7f3ec] text-[#1d6b45]",
  freemium: "bg-[#fff4d6] text-[#8a5a00]",
  paid: "bg-[#f0ebe3] text-[#4a4540]",
} as const;

export default function ResourceCard({ item }: { item: Resource }) {
  const letter = Array.from(item.name)[0].toUpperCase();
  const body = (
    <>
      <div className="flex items-start justify-between gap-3 mb-5">
        <span
          className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display font-black text-xl shrink-0 ${tileFor(item.name)}`}
          aria-hidden
        >
          {letter}
        </span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-body font-bold ${PRICE_STYLE[item.pricing]}`}>
          {item.internal ? (item.url.startsWith("/articles") ? "مقاله‌ی ملینا" : "ابزار ملینا") : PRICING_LABEL[item.pricing]}
        </span>
      </div>
      <h3 className="font-body font-black text-lg text-[#1a1714] mb-1" dir="auto">
        {item.name}
      </h3>
      <p className="font-display text-xs text-[#a09990] mb-3" dir="ltr">
        {hostOf(item.url)}
      </p>
      <p className="font-body text-[#4a4540] leading-loose text-[15px] flex-1">{item.desc}</p>
      <span className="mt-5 inline-flex items-center gap-1 font-body text-sm font-bold text-[#1a1714] group-hover:gap-2 transition-all">
        {item.internal ? (
          <>
            باز کن <ArrowLeft size={14} />
          </>
        ) : (
          <>
            دیدن سایت <ArrowUpLeft size={14} />
          </>
        )}
      </span>
    </>
  );

  const cls =
    "group rounded-3xl bg-white border border-[#e8e2d9] p-6 hover:border-[#1a1714] transition-colors flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";

  return item.internal ? (
    <Link href={item.url} className={cls}>
      {body}
    </Link>
  ) : (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  );
}
