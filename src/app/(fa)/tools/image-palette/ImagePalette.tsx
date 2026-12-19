"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ImageIcon, Pipette, Upload } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { rgbToHex, textOn } from "@/lib/tools/color";
import { chip, faDigits } from "@/lib/tools/pack/fa";
import { EXPORTS, exportPalette, extractPalette, type ExportId, type Swatch } from "@/lib/tools/pack/image-palette";

const SAMPLE = "/images/banner-portfolio.jpg";
/** عکس برای تحلیل تا این اندازه کوچیک می‌شه؛ هم سریع‌تره هم نویز کمتری داره */
const ANALYSE = 140;
/** بوم انتخاب رنگ با کلیک */
const PICK = 900;

export default function ImagePalette() {
  const [src, setSrc] = useState<string | null>(null);
  const [count, setCount] = useState(6);
  const [pixels, setPixels] = useState<Uint8ClampedArray | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [format, setFormat] = useState<ExportId>("css");
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const pickCanvas = useRef<HTMLCanvasElement | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const loadSrc = useCallback((url: string) => {
    setError("");
    const img = new Image();
    img.onload = () => {
      const scale = (max: number) => Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const a = document.createElement("canvas");
      a.width = Math.max(1, Math.round(img.naturalWidth * scale(ANALYSE)));
      a.height = Math.max(1, Math.round(img.naturalHeight * scale(ANALYSE)));
      const actx = a.getContext("2d", { willReadFrequently: true });
      const p = document.createElement("canvas");
      p.width = Math.max(1, Math.round(img.naturalWidth * scale(PICK)));
      p.height = Math.max(1, Math.round(img.naturalHeight * scale(PICK)));
      const pctx = p.getContext("2d", { willReadFrequently: true });
      if (!actx || !pctx) return setError("مرورگرت اجازهٔ خوندن عکس رو نداد.");
      actx.drawImage(img, 0, 0, a.width, a.height);
      pctx.drawImage(img, 0, 0, p.width, p.height);
      pickCanvas.current = p;
      setPixels(actx.getImageData(0, 0, a.width, a.height).data);
      setPicked([]);
      setSrc(url);
    };
    img.onerror = () => setError("این فایل رو نتونستم به‌عنوان عکس باز کنم. JPG، PNG یا WebP امتحان کن.");
    img.src = url;
  }, []);

  const loadFile = useCallback(
    (file?: File | null) => {
      if (!file) return;
      if (!file.type.startsWith("image/")) return setError("فقط فایل تصویری قبول می‌شه.");
      loadSrc(URL.createObjectURL(file));
    },
    [loadSrc],
  );

  // رنگ‌های غالب مستقیم از پیکسل‌ها و تعدادشون درمیان؛ state جدا لازم نیست
  const swatches = useMemo<Swatch[]>(() => (pixels ? extractPalette(pixels, count) : []), [pixels, count]);

  // چسباندن عکس با Ctrl+V
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const item = Array.from(e.clipboardData?.items ?? []).find((i) => i.type.startsWith("image/"));
      if (item) loadFile(item.getAsFile());
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [loadFile]);

  const pick = (e: React.MouseEvent<HTMLImageElement>) => {
    const c = pickCanvas.current;
    if (!c) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * c.width);
    const y = Math.floor(((e.clientY - r.top) / r.height) * c.height);
    const d = c.getContext("2d")?.getImageData(Math.min(x, c.width - 1), Math.min(y, c.height - 1), 1, 1).data;
    if (!d) return;
    const hex = rgbToHex([d[0], d[1], d[2]]);
    setPicked((p) => [hex, ...p.filter((h) => h !== hex)].slice(0, 8));
  };

  const all: Swatch[] = [...swatches, ...picked.map((hex) => ({ hex, share: 0 }))];

  return (
    <div className="space-y-8 font-body">
      <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            loadFile(e.dataTransfer.files[0]);
          }}
          className={`rounded-3xl border-2 border-dashed ${drag ? "border-[#7c5cfc] bg-[#efe9ff]" : "border-[#d9d1c5] bg-white"} p-4 transition-colors`}
        >
          {src ? (
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt="عکسی که بارگذاری کردی"
                onClick={pick}
                className="w-full max-h-[520px] object-contain rounded-2xl cursor-crosshair"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                <p className="text-sm text-[#4a4540] inline-flex items-center gap-1.5">
                  <Pipette size={14} /> روی عکس بزن تا رنگ همون نقطه به پالت اضافه بشه.
                </p>
                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#e8e2d9] bg-white px-3 py-1.5 text-sm hover:border-[#1a1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  <Upload size={14} /> عکس دیگه
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center min-h-[320px] gap-4 px-4">
              <ImageIcon size={40} className="text-[#a09990]" aria-hidden />
              <p className="font-bold text-lg text-[#1a1714]">عکس رو این‌جا بکش و رها کن</p>
              <p className="text-sm text-[#4a4540]">یا انتخابش کن، یا با Ctrl+V بچسبونش. عکس از مرورگرت بیرون نمی‌ره.</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1a1714] text-white font-bold px-4 py-2.5 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  <Upload size={16} /> انتخاب عکس
                </button>
                <button
                  type="button"
                  onClick={() => loadSrc(SAMPLE)}
                  className="rounded-xl border border-[#e8e2d9] bg-white px-4 py-2.5 hover:border-[#1a1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  امتحان با عکس نمونه
                </button>
              </div>
            </div>
          )}
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            className="sr-only"
            aria-label="انتخاب عکس"
            onChange={(e) => {
              loadFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          {error && (
            <p className="text-sm text-[#991b1b] bg-[#fee2e2] rounded-xl px-4 py-3 mt-3" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 lg:sticky lg:top-28">
          <label className="block mb-6">
            <span className="flex justify-between text-sm font-bold text-[#1a1714] mb-2">
              تعداد رنگ
              <span className="font-display text-[#a09990]">{faDigits(count)}</span>
            </span>
            <input type="range" min={3} max={12} value={count} onChange={(e) => setCount(+e.target.value)} className="w-full accent-[#7c5cfc]" dir="ltr" />
          </label>

          {swatches.length ? (
            <>
              <div className="flex h-10 rounded-xl overflow-hidden border border-black/10 mb-4" aria-hidden dir="ltr">
                {swatches.map((s, i) => (
                  <span key={i} style={{ background: s.hex, flexGrow: s.share }} />
                ))}
              </div>
              <ul className="space-y-2">
                {all.map((s, i) => (
                  <li key={s.hex + i} className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl border border-black/10 shrink-0" style={{ background: s.hex }} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <Link
                        href={`/tools/color-converter?c=${s.hex.slice(1)}`}
                        className="block font-display font-bold text-[#1a1714] hover:text-[#7c5cfc]"
                        dir="ltr"
                        style={{ textAlign: "right" }}
                      >
                        {s.hex}
                      </Link>
                      <span className="block text-xs text-[#a09990]">{s.share ? `${faDigits(Math.round(s.share * 100))}٪ عکس` : "انتخاب با کلیک"}</span>
                    </span>
                    <CopyButton text={s.hex} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-[#a09990] leading-loose">بعد از انتخاب عکس، رنگ‌های غالبش این‌جا میان؛ به ترتیب سهمی که از عکس دارن.</p>
          )}
        </div>
      </div>

      {swatches.length > 0 && (
        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          <div className="rounded-3xl overflow-hidden border border-[#e8e2d9] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
            {all.map((s, i) => (
              <div key={s.hex + i} className="h-32 p-3 flex items-end font-display text-sm font-bold" style={{ background: s.hex, color: textOn(s.hex) }}>
                <span dir="ltr">{s.hex}</span>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-[#1a1714] p-5">
            <div className="flex flex-wrap gap-2 mb-4" role="radiogroup" aria-label="فرمت خروجی">
              {EXPORTS.map((x) => (
                <button key={x.id} type="button" role="radio" aria-checked={format === x.id} onClick={() => setFormat(x.id)} className={chip(format === x.id)}>
                  {x.label}
                </button>
              ))}
            </div>
            <pre className="font-mono text-sm text-white/90 whitespace-pre-wrap break-all leading-relaxed mb-4" dir="ltr">
              {exportPalette(all, format)}
            </pre>
            <CopyButton text={exportPalette(all, format)} label="کپی خروجی" />
          </div>
        </div>
      )}
    </div>
  );
}
