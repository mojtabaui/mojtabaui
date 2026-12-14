import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import ToolArt, { type ToolArtKey } from "@/components/tools/ToolArt";
import { TOOLS } from "@/lib/tools/registry";
import { getPath } from "@/lib/i18n/server";

/** تصویر هر مسیر: طولانی‌ترین آدرسِ ابزار که مسیر فعلی باهاش شروع می‌شه */
function artFor(path: string): ToolArtKey | null {
  const match = TOOLS.filter((t) => path === t.href || path.startsWith(t.href + "/")).sort((a, b) => b.href.length - a.href.length)[0];
  return match?.art ?? null;
}

/**
 * هیروی تیرهٔ صفحه‌های ابزار و منابع. تصویرسازیِ همون ابزار (همونی که روی
 * کارتش هست) کنارش می‌شینه، تا هر ابزار چهرهٔ خودش رو داشته باشه؛ صفحهٔ
 * هاب ابزارها یک دسته از چندتاشون رو نشون می‌ده.
 */
export default async function ToolHero({
  eyebrow,
  title,
  body,
  back,
  art,
}: {
  eyebrow: string;
  title: string;
  body: string;
  back?: { href: string; label: string };
  /** پیش‌فرض از روی آدرس صفحه پیدا می‌شه؛ null یعنی بدون تصویر */
  art?: ToolArtKey | null;
}) {
  const path = await getPath();
  const isHub = path === "/tools";
  const key = art === undefined ? artFor(path) : art;

  return (
    <section className="dot-bg-dark bg-[#1a1714] pt-14 pb-16 relative overflow-hidden">
      {/* نور بنفش ملایم پشت تصویر */}
      {(key || isHub) && (
        <div
          className="hidden md:block absolute top-1/2 end-[8%] -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(124,92,252,0.22), transparent 65%)" }}
          aria-hidden
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative grid md:grid-cols-[1fr_auto] gap-10 items-center">
        <div>
          {back && (
            <Link
              href={back.href}
              className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm font-body mb-8 transition-colors"
            >
              <ChevronLeft size={14} className="rtl:rotate-180" />
              {back.label}
            </Link>
          )}
          <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a48cff] mb-4">{eyebrow}</div>
          <h1 className="font-body font-black text-3xl md:text-5xl text-white leading-[1.3] mb-4 max-w-3xl">{title}</h1>
          <p className="text-white/60 font-body text-lg leading-relaxed max-w-2xl">{body}</p>
        </div>

        {isHub ? (
          <div className="hidden md:block relative w-[340px] lg:w-[460px] h-[230px] lg:h-[290px]" aria-hidden>
            {(["color", "brief", "components"] as const).map((k, i) => (
              <div
                key={k}
                className="absolute w-[58%] rounded-2xl p-1.5 bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)]"
                style={{
                  insetInlineStart: `${i * 21}%`,
                  top: `${[18, 0, 30][i]}%`,
                  transform: `rotate(${[-7, 3, -2][i]}deg)`,
                  zIndex: [1, 2, 3][i],
                }}
              >
                <ToolArt art={k} className="rounded-xl" />
              </div>
            ))}
          </div>
        ) : (
          key && (
            <div className="hidden md:block w-[300px] lg:w-[380px] shrink-0" aria-hidden>
              <div className="rounded-[28px] p-2 bg-white/[0.06] ring-1 ring-white/10 rotate-[-2deg] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
                <ToolArt art={key} className="rounded-[22px]" />
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
