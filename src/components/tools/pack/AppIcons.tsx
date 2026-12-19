"use client";

import { useState } from "react";
import { Download, ImagePlus } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { HTML_SNIPPET, MANIFEST_SNIPPET, PLATFORMS, SIZES, type IconSize, type PlatformId } from "@/lib/tools/pack/app-icons";
import { chip, faDigits } from "@/lib/tools/pack/fa";

const MASK: Record<NonNullable<IconSize["mask"]>, string> = {
  square: "rounded-md",
  ios: "rounded-[22.37%]",
  circle: "rounded-full",
};

type Source = { el: HTMLImageElement; url: string; name: string };

function render(src: Source, px: number, padding: number, bg: string | null) {
  const cv = document.createElement("canvas");
  cv.width = px;
  cv.height = px;
  const ctx = cv.getContext("2d");
  if (!ctx) return null;
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, px, px);
  }
  const inner = px * (1 - (padding / 100) * 2);
  // SVG بدون width و height اندازهٔ ذاتی نداره؛ مربع فرضش می‌کنیم
  const iw = src.el.naturalWidth || 1024;
  const ih = src.el.naturalHeight || 1024;
  const k = Math.min(inner / iw, inner / ih);
  const w = iw * k;
  const h = ih * k;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src.el, (px - w) / 2, (px - h) / 2, w, h);
  return cv;
}

export default function AppIcons() {
  const [platform, setPlatform] = useState<PlatformId>("web");
  const [src, setSrc] = useState<Source | null>(null);
  const [padding, setPadding] = useState(10);
  const [useBg, setUseBg] = useState(true);
  const [bg, setBg] = useState("#FFFFFF");
  const info = PLATFORMS.find((p) => p.id === platform)!;

  function load(file: File) {
    const url = URL.createObjectURL(file);
    const el = new Image();
    el.onload = () => {
      if (src) URL.revokeObjectURL(src.url);
      setSrc({ el, url, name: file.name });
    };
    el.src = url;
  }

  function download(s: IconSize) {
    if (!src) return;
    const cv = render(src, s.px, padding, useBg ? bg : null);
    cv?.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = s.file.split("/").pop() ?? `icon-${s.px}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, "image/png");
  }

  const tooSmall = src && src.el.naturalWidth > 0 && Math.min(src.el.naturalWidth, src.el.naturalHeight) < 1024;

  return (
    <div className="font-body grid gap-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="پلتفرم">
        {PLATFORMS.map((p) => (
          <button key={p.id} type="button" onClick={() => setPlatform(p.id)} className={`${chip(platform === p.id)} min-h-11`} aria-pressed={platform === p.id}>
            {p.label}
          </button>
        ))}
      </div>
      <p className="rounded-2xl bg-[#efe9ff] text-[#3b2a8a] px-5 py-4 leading-loose">{info.note}</p>

      <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
        <div className="rounded-3xl bg-white border border-[#e8e2d9] overflow-hidden">
          <table className="w-full text-sm">
            <caption className="sr-only">سایز آیکون‌های {info.label}</caption>
            <thead className="bg-[#FAF6F1] text-[#a09990]">
              <tr>
                <th className="text-start font-normal px-4 py-3">سایز</th>
                <th className="text-start font-normal px-4 py-3">کاربرد و اسم فایل</th>
                <th className="text-start font-normal px-4 py-3">
                  <span className="sr-only">پیش‌نمایش و دانلود</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8e2d9]">
              {SIZES[platform].map((s) => (
                <tr key={s.file}>
                  <td className="px-4 py-3 align-top">
                    <span className="font-display font-bold text-[#1a1714] whitespace-nowrap" dir="ltr">
                      {s.px}×{s.px}
                    </span>
                    {s.must && <span className="block text-[11px] text-[#7c5cfc] font-bold mt-0.5">ضروری</span>}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <p className="text-[#1a1714] leading-relaxed">{s.use}</p>
                    <code className="text-xs text-[#a09990] font-mono" dir="ltr">
                      {s.file}
                    </code>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="flex items-center justify-end gap-2">
                      {src && (
                        // eslint-disable-next-line @next/next/no-img-element -- پیش‌نمایش محلیِ blob
                        <img
                          src={src.url}
                          alt=""
                          className={`w-10 h-10 object-contain ${MASK[s.mask ?? "square"]} border border-[#e8e2d9]`}
                          style={{ background: useBg ? bg : "transparent", padding: `${(padding / 100) * 40}px` }}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => download(s)}
                        disabled={!src}
                        aria-label={`دانلود ${s.file} با اندازهٔ ${s.px} پیکسل`}
                        className="w-11 h-11 grid place-items-center rounded-xl border border-[#e8e2d9] hover:border-[#1a1714] disabled:opacity-35 disabled:hover:border-[#e8e2d9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                      >
                        <Download size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 lg:sticky lg:top-[calc(var(--nav-h)+1rem)]">
          <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5">
            <p className="font-bold text-[#1a1714] mb-1">ساخت آیکون از لوگوی خودت</p>
            <p className="text-xs text-[#a09990] mb-4 leading-relaxed">یک PNG یا SVG مربع، حداقل ۱۰۲۴ پیکسل. فایل از مرورگرت بیرون نمی‌ره.</p>
            <label className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#d9d1c5] bg-[#FAF6F1] px-4 min-h-24 cursor-pointer hover:border-[#1a1714] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#7c5cfc]">
              <ImagePlus size={22} className="text-[#7c5cfc]" aria-hidden />
              <span className="font-bold text-sm text-[#1a1714] truncate">{src ? src.name : "انتخاب فایل لوگو"}</span>
              <input
                type="file"
                accept="image/png,image/svg+xml,image/jpeg,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) load(f);
                }}
              />
            </label>
            {tooSmall && (
              <p className="text-xs text-[#b45309] mt-2" role="status">
                این عکس {faDigits(Math.min(src.el.naturalWidth, src.el.naturalHeight))} پیکسله؛ سایزهای بزرگ تار می‌شن.
              </p>
            )}

            <label className="block mt-5">
              <span className="flex justify-between text-sm font-bold text-[#1a1714] mb-2">
                فاصله از لبه <span className="font-display">{faDigits(padding)}٪</span>
              </span>
              <input type="range" min={0} max={30} value={padding} onChange={(e) => setPadding(+e.target.value)} className="w-full accent-[#7c5cfc] h-11" />
            </label>
            <div className="flex items-center gap-3 mt-2">
              <label className="inline-flex items-center gap-2 text-sm min-h-11 cursor-pointer">
                <input type="checkbox" checked={useBg} onChange={(e) => setUseBg(e.target.checked)} className="w-5 h-5 accent-[#7c5cfc]" />
                پس‌زمینهٔ رنگی
              </label>
              {useBg && (
                <input
                  type="color"
                  value={bg.toLowerCase()}
                  onChange={(e) => setBg(e.target.value)}
                  aria-label="رنگ پس‌زمینه"
                  className="h-11 w-14 rounded-xl border border-[#e8e2d9] p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                />
              )}
            </div>
            {platform === "ios" && !useBg && <p className="text-xs text-[#b45309] mt-1">آیکون iOS نباید شفاف باشه؛ اپ‌استور ردش می‌کنه.</p>}

            {src && (
              <div className="flex items-end gap-4 mt-5" aria-label="پیش‌نمایش ماسک‌ها">
                {(["ios", "circle", "square"] as const).map((m) => (
                  <figure key={m} className="text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element -- پیش‌نمایش محلیِ blob */}
                    <img
                      src={src.url}
                      alt=""
                      className={`w-16 h-16 object-contain ${MASK[m]} border border-[#e8e2d9]`}
                      style={{ background: useBg ? bg : "transparent", padding: `${(padding / 100) * 64}px` }}
                    />
                    <figcaption className="text-[11px] text-[#a09990] mt-1">{m === "ios" ? "iOS" : m === "circle" ? "اندروید" : "فاویکون"}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>

          {platform === "web" && (
            <div className="rounded-3xl bg-[#1a1714] p-5 grid gap-4">
              {[
                { label: "index.html — <head>", code: HTML_SNIPPET },
                { label: "manifest.webmanifest", code: MANIFEST_SNIPPET },
              ].map((c) => (
                <div key={c.label}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-white/60 text-xs" dir="ltr">
                      {c.label}
                    </p>
                    <CopyButton text={c.code} label="کپی" tone="dark" />
                  </div>
                  <pre className="font-mono text-xs text-white/85 overflow-x-auto leading-relaxed" dir="ltr">
                    {c.code}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
