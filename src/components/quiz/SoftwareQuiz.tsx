"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Download, RotateCcw, Share2 } from "lucide-react";
import {
  QUIZ_QUESTIONS,
  SOFTWARE_RESULTS,
  scoreQuiz,
  type SoftwareResult,
} from "@/lib/quiz/software";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
const W = 1080;
const H = 1920;

/** فقط حروف، عدد، نقطه و زیرخط؛ بدون @ اول */
function cleanHandle(v: string) {
  return v.replace(/^@+/, "").replace(/[^\p{L}\p{N}._]/gu, "").slice(0, 30);
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** استوری ۱۰۸۰×۱۹۲۰ رو روی بوم می‌کشه و فایل PNG برمی‌گردونه */
async function drawStory(r: SoftwareResult, handle: string): Promise<Blob> {
  const family = getComputedStyle(document.body).fontFamily || "sans-serif";
  await Promise.all([
    document.fonts.load(`700 64px ${family}`),
    document.fonts.load(`300 40px ${family}`),
  ]).catch(() => undefined);
  await document.fonts.ready;

  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  const font = (weight: 300 | 700, size: number) => `${weight} ${size}px ${family}`;
  const dark = r.ink !== "#ffffff";
  const ink = r.ink;
  const soft = dark ? "rgba(26,23,20,0.72)" : "rgba(255,255,255,0.78)";

  // پس‌زمینه
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, r.color);
  g.addColorStop(1, r.color2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // شبکهٔ کم‌رنگ، مثل هیروی سایت
  ctx.strokeStyle = dark ? "rgba(26,23,20,0.07)" : "rgba(255,255,255,0.07)";
  ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 90) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // سرتیتر
  ctx.fillStyle = soft;
  ctx.font = font(700, 40);
  ctx.fillText("مدرسه دیزاین ملینا", W / 2, 170);
  ctx.fillStyle = ink;
  ctx.font = font(700, 58);
  ctx.fillText("تو کدوم نرم‌افزار طراحی هستی؟", W / 2, 260);

  // کارت اصلی
  const cx = 90;
  const cy = 360;
  const cw = W - 180;
  const ch = 1000;
  ctx.fillStyle = dark ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.12)";
  roundRect(ctx, cx, cy, cw, ch, 64);
  ctx.fill();
  ctx.strokeStyle = dark ? "rgba(26,23,20,0.12)" : "rgba(255,255,255,0.25)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = soft;
  ctx.font = font(300, 44);
  ctx.fillText("من", W / 2, cy + 130);

  // اسم نرم‌افزار (لاتین، چپ‌به‌راست)
  ctx.direction = "ltr";
  ctx.fillStyle = ink;
  let size = 170;
  ctx.font = font(700, size);
  while (ctx.measureText(r.name).width > cw - 120 && size > 80) {
    size -= 8;
    ctx.font = font(700, size);
  }
  ctx.fillText(r.name, W / 2, cy + 330);
  ctx.direction = "rtl";

  ctx.font = font(700, 60);
  ctx.fillText(`«${r.title}»`, W / 2, cy + 450);

  ctx.fillStyle = soft;
  ctx.font = font(300, 46);
  const lines = wrap(ctx, r.short, cw - 160).slice(0, 4);
  lines.forEach((l, i) => ctx.fillText(l, W / 2, cy + 580 + i * 78));

  // نقطهٔ قوت
  ctx.fillStyle = ink;
  ctx.font = font(700, 40);
  const strengths = r.strengths.join("  ·  ");
  const sl = wrap(ctx, strengths, cw - 160).slice(0, 2);
  const sy = Math.max(cy + 580 + lines.length * 78 + 60, cy + ch - 90 - sl.length * 60);
  sl.forEach((l, i) => ctx.fillText(l, W / 2, sy + i * 60));

  // هندل کاربر
  if (handle) {
    const label = `@${handle}`;
    ctx.direction = "ltr";
    ctx.font = font(700, 52);
    const tw = ctx.measureText(label).width;
    const pw = tw + 110;
    const py = cy + ch + 80;
    ctx.fillStyle = dark ? "#1a1714" : "#ffffff";
    roundRect(ctx, (W - pw) / 2, py, pw, 110, 55);
    ctx.fill();
    ctx.fillStyle = dark ? "#ffffff" : "#1a1714";
    ctx.fillText(label, W / 2, py + 73);
    ctx.direction = "rtl";
  }

  // پایین: برند سایت
  ctx.fillStyle = ink;
  ctx.font = font(700, 46);
  ctx.fillText("تو هم تست بده", W / 2, H - 230);
  ctx.direction = "ltr";
  ctx.fillStyle = soft;
  ctx.font = font(700, 42);
  ctx.fillText("mojtabaui.ir/quiz   ·   @mojtabaui", W / 2, H - 150);

  return new Promise((resolve, reject) =>
    c.toBlob((b) => (b ? resolve(b) : reject(new Error("blob"))), "image/png"),
  );
}

function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export default function SoftwareQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [handle, setHandle] = useState("");
  const [busy, setBusy] = useState<"" | "download" | "share">("");
  const [note, setNote] = useState("");
  const headRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  const step = answers.length;
  const total = QUIZ_QUESTIONS.length;
  const done = step >= total;
  const result = done ? SOFTWARE_RESULTS[scoreQuiz(answers)] : null;

  // بعد از هر جواب تمرکز بره روی سؤال یا نتیجه، برای صفحه‌خوان و کیبورد
  useEffect(() => {
    if (!started.current) return;
    headRef.current?.focus();
  }, [step]);

  function pick(i: number) {
    started.current = true;
    setAnswers((a) => [...a, i]);
  }
  function back() {
    started.current = true;
    setAnswers((a) => a.slice(0, -1));
  }
  function restart() {
    started.current = true;
    setAnswers([]);
    setNote("");
  }

  async function onDownload() {
    if (!result) return;
    setBusy("download");
    setNote("");
    try {
      const blob = await drawStory(result, cleanHandle(handle));
      downloadBlob(blob, `melina-${result.id}-story.png`);
      setNote("عکس دانلود شد. بذارش توی استوری و ما رو تگ کن.");
    } catch {
      setNote("ساختن عکس نشد. یه بار دیگه امتحان کن.");
    } finally {
      setBusy("");
    }
  }

  async function onShare() {
    if (!result) return;
    setBusy("share");
    setNote("");
    try {
      const blob = await drawStory(result, cleanHandle(handle));
      const file = new File([blob], `melina-${result.id}-story.png`, { type: "image/png" });
      const data: ShareData = {
        files: [file],
        title: `من ${result.name} هستم`,
        text: `من ${result.name} هستم! تو کدوم نرم‌افزار طراحی هستی؟ mojtabaui.ir/quiz`,
      };
      if (navigator.canShare?.(data)) {
        await navigator.share(data);
      } else {
        downloadBlob(blob, file.name);
        setNote("مرورگرت اشتراک مستقیم نداره؛ عکس دانلود شد.");
      }
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") setNote("اشتراک‌گذاری نشد. از دکمهٔ دانلود استفاده کن.");
    } finally {
      setBusy("");
    }
  }

  if (result) {
    const best = SOFTWARE_RESULTS[result.bestMatch];
    const clash = SOFTWARE_RESULTS[result.clash];
    const dark = result.ink !== "#ffffff";
    return (
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article
          className="relative overflow-hidden rounded-[32px] p-6 sm:p-10"
          style={{ background: `linear-gradient(140deg, ${result.color}, ${result.color2})`, color: result.ink }}
        >
          <p className={`font-body text-sm font-bold ${dark ? "text-black/60" : "text-white/70"}`}>نتیجهٔ تو</p>
          <h2 ref={headRef} tabIndex={-1} style={{ outline: "none" }} className="mt-2 font-display text-5xl font-bold sm:text-6xl">
            {result.name}
          </h2>
          <p className="mt-3 font-body text-xl font-black">«{result.title}»</p>
          <p className={`mt-5 max-w-xl font-body leading-8 ${dark ? "text-black/80" : "text-white/85"}`}>{result.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {result.strengths.map((s) => (
              <li
                key={s}
                className={`rounded-full px-3 py-1.5 font-body text-sm font-bold ${dark ? "bg-black/10" : "bg-white/15"}`}
              >
                {s}
              </li>
            ))}
          </ul>
          <p className={`mt-6 rounded-2xl p-4 font-body text-sm leading-7 ${dark ? "bg-black/10" : "bg-black/20"}`}>
            <span className="font-bold">نقطه‌ضعف: </span>
            {result.weakness}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-3 font-body text-sm">
            <div className={`rounded-2xl p-4 ${dark ? "bg-white/50" : "bg-white/10"}`}>
              <dt className={dark ? "text-black/60" : "text-white/70"}>جفت خوبت</dt>
              <dd className="mt-1 font-bold">{best.name}</dd>
            </div>
            <div className={`rounded-2xl p-4 ${dark ? "bg-white/50" : "bg-white/10"}`}>
              <dt className={dark ? "text-black/60" : "text-white/70"}>باهاش کنار نمیای</dt>
              <dd className="mt-1 font-bold">{clash.name}</dd>
            </div>
          </dl>
        </article>

        <div className="flex flex-col gap-4 rounded-[32px] border border-[#e8e2d9] bg-white p-6 sm:p-8">
          <h3 className="font-body text-xl font-black text-[#1a1714]">نتیجه‌ت رو استوری کن</h3>
          <p className="font-body text-sm leading-7 text-[#4a4540]">
            یه عکس عمودی ۱۰۸۰×۱۹۲۰ برات می‌سازیم، با اسم پیجت. بذارش توی استوری و <bdi>@mojtabaui</bdi> رو تگ کن.
          </p>
          <label className="font-body text-sm font-bold text-[#1a1714]" htmlFor="quiz-handle">
            آیدی اینستاگرامت (اختیاری)
          </label>
          <div className="flex items-center rounded-xl border border-[#e8e2d9] bg-[#faf8f5] focus-within:border-[#7c5cfc]" dir="ltr">
            <span className="ps-4 font-body text-[#8a8178]">@</span>
            <input
              id="quiz-handle"
              value={handle}
              onChange={(e) => setHandle(cleanHandle(e.target.value))}
              placeholder="your.page"
              autoComplete="off"
              inputMode="text"
              className="min-h-12 w-full bg-transparent px-2 font-body text-[#1a1714] outline-none"
            />
          </div>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onDownload}
              disabled={busy !== ""}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1a1714] px-5 font-body font-bold text-white transition-colors hover:bg-[#2d2824] disabled:opacity-60 ${FOCUS}`}
            >
              <Download size={18} aria-hidden />
              {busy === "download" ? "در حال ساخت…" : "دانلود استوری"}
            </button>
            <button
              type="button"
              onClick={onShare}
              disabled={busy !== ""}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#1a1714] px-5 font-body font-bold text-[#1a1714] transition-colors hover:bg-[#f3efe9] disabled:opacity-60 ${FOCUS}`}
            >
              <Share2 size={18} aria-hidden />
              {busy === "share" ? "در حال ساخت…" : "اشتراک‌گذاری"}
            </button>
          </div>
          <p aria-live="polite" className="min-h-6 font-body text-sm text-[#5b3fd4]">
            {note}
          </p>
          <button
            type="button"
            onClick={restart}
            className={`mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl px-3 font-body text-sm text-[#4a4540] hover:text-[#1a1714] ${FOCUS}`}
          >
            <RotateCcw size={16} aria-hidden />
            دوباره
          </button>
        </div>
      </div>
    );
  }

  const q = QUIZ_QUESTIONS[step];
  const pct = Math.round((step / total) * 100);
  return (
    <div className="mx-auto max-w-3xl rounded-[32px] border border-[#e8e2d9] bg-white p-5 sm:p-10">
      <div className="mb-6 flex items-center justify-between gap-4 font-body text-sm text-[#4a4540]">
        <span>
          سؤال {toFa(step + 1)} از {toFa(total)}
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={back}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 hover:text-[#1a1714] ${FOCUS}`}
          >
            <ArrowRight size={16} aria-hidden />
            قبلی
          </button>
        )}
      </div>
      <div
        className="mb-8 h-2 overflow-hidden rounded-full bg-[#f0ebe4]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step}
        aria-label="پیشرفت تست"
      >
        <div className="h-full rounded-full bg-[#7c5cfc] motion-safe:transition-[width] motion-safe:duration-300" style={{ width: `${pct}%` }} />
      </div>
      <h2
        ref={headRef}
        tabIndex={-1}
        style={{ outline: "none" }}
        className="mb-6 font-body text-xl font-black leading-9 text-[#1a1714] sm:text-2xl"
      >
        {q.q}
      </h2>
      <ul className="grid gap-3">
        {q.answers.map((a, i) => (
          <li key={a.text}>
            <button
              type="button"
              onClick={() => pick(i)}
              className={`group flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl border border-[#e8e2d9] bg-[#faf8f5] px-5 py-3 text-start font-body text-[15px] leading-7 text-[#1a1714] transition-colors hover:border-[#7c5cfc] hover:bg-[#f3efff] ${FOCUS}`}
            >
              <span>{a.text}</span>
              <ArrowLeft size={18} className="shrink-0 text-[#8a8178] group-hover:text-[#7c5cfc]" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
