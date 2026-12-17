"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download, HeartCrack, RotateCcw, Share2, Users, Zap } from "lucide-react";
import {
  HEROES,
  HERO_ORDER,
  QUIZ_QUESTIONS,
  heroImage,
  scoreQuiz,
  type HeroResult,
} from "@/lib/quiz/heroes";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD93B]";
const RED = "#E62429";
const BG = "#0b0910";
const LETTERS = ["الف", "ب", "ج", "د"];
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

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image"));
    img.src = src;
  });
}

/** استوری ۱۰۸۰×۱۹۲۰ رو روی بوم می‌کشه و فایل PNG برمی‌گردونه */
async function drawStory(r: HeroResult, handle: string): Promise<Blob> {
  const family = getComputedStyle(document.body).fontFamily || "sans-serif";
  const [art] = await Promise.all([
    loadImage(heroImage(r.id)),
    document.fonts.load(`700 64px ${family}`).catch(() => undefined),
    document.fonts.load(`300 40px ${family}`).catch(() => undefined),
  ]);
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
  const soft = "rgba(255,255,255,0.72)";

  // زمینهٔ تیره با نورِ رنگ کارت
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, 640, 80, W / 2, 640, 980);
  glow.addColorStop(0, `${r.color}cc`);
  glow.addColorStop(1, "rgba(11,9,16,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // سرتیتر
  ctx.fillStyle = soft;
  ctx.font = font(700, 34);
  ctx.fillText("مدرسه دیزاین ملینا", W / 2, 96);
  ctx.fillStyle = "#ffffff";
  ctx.font = font(700, 56);
  ctx.fillText("شخصیت طراحی من", W / 2, 172);

  // کارت، کمی کج و با سایه
  const cw = 600;
  const ch = 900;
  ctx.save();
  ctx.translate(W / 2, 215 + ch / 2);
  ctx.rotate((-2.5 * Math.PI) / 180);
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 26;
  roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 30);
  ctx.fillStyle = "#F6EDDD";
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.clip();
  ctx.drawImage(art, -cw / 2, -ch / 2, cw, ch);
  ctx.restore();

  // اسم کاراکتر
  let size = 124;
  ctx.fillStyle = "#ffffff";
  ctx.font = font(700, size);
  while (ctx.measureText(r.name).width > W - 200 && size > 80) {
    size -= 8;
    ctx.font = font(700, size);
  }
  ctx.fillText(r.name, W / 2, 1262);

  // تیپ طراح
  ctx.font = font(700, 48);
  const tw = ctx.measureText(r.title).width + 96;
  ctx.fillStyle = RED;
  roundRect(ctx, (W - tw) / 2, 1296, tw, 92, 22);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(r.title, W / 2, 1359);

  ctx.fillStyle = soft;
  ctx.font = font(300, 40);
  const lines = wrap(ctx, r.short, W - 180).slice(0, handle ? 2 : 3);
  lines.forEach((l, i) => ctx.fillText(l, W / 2, 1462 + i * 60));

  // هندل کاربر
  if (handle) {
    const label = `@${handle}`;
    ctx.direction = "ltr";
    ctx.font = font(700, 44);
    const pw = ctx.measureText(label).width + 90;
    const py = 1462 + lines.length * 60 - 16;
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, (W - pw) / 2, py, pw, 84, 42);
    ctx.fill();
    ctx.fillStyle = BG;
    ctx.fillText(label, W / 2, py + 57);
    ctx.direction = "rtl";
  }

  // پایین: دعوت و آدرس
  ctx.fillStyle = "#ffffff";
  ctx.font = font(700, 40);
  ctx.fillText("تو به کدوم کاراکتر مارول می‌خوری؟", W / 2, H - 108);
  ctx.direction = "ltr";
  ctx.fillStyle = soft;
  ctx.font = font(700, 34);
  ctx.fillText("mojtabaui.ir/quiz   ·   @mojtabaui", W / 2, H - 52);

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

function Backdrop({ tint = RED }: { tint?: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-[70vh]"
        style={{ background: `radial-gradient(60% 70% at 50% 0%, ${tint}66, transparent 70%)` }}
      />
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1.6px, transparent 1.8px)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(to bottom, #000, transparent 65%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 65%)",
        }}
      />
    </div>
  );
}

function SiteCredit() {
  return (
    <footer className="relative mt-auto px-5 pb-8 pt-12 text-center font-body text-sm text-white/55">
      <p>
        ساختهٔ{" "}
        <Link href="/" className={`rounded font-bold text-white underline-offset-4 hover:underline ${FOCUS}`}>
          مدرسه دیزاین ملینا
        </Link>{" "}
        · <bdi dir="ltr">mojtabaui.ir</bdi>
      </p>
      <p className="mt-2 text-xs text-white/35">
        یه تست طرفداریه برای سرگرمی؛ اسم کاراکترها متعلق به Marvel هست و این صفحه ارتباط رسمی باهاش نداره.
      </p>
    </footer>
  );
}

function Roster() {
  return (
    <section className="relative mx-auto w-full max-w-5xl px-5 pt-16">
      <h2 className="text-center font-body text-xl font-black text-white">نُه تیپ طراح، نُه قهرمان</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {HERO_ORDER.map((id) => {
          const h = HEROES[id];
          return (
            <li key={id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-3">
              <Image
                src={heroImage(id)}
                alt=""
                width={200}
                height={300}
                className="aspect-[2/3] w-20 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="font-body font-bold text-white">{h.name}</p>
                <p className="mt-0.5 font-body text-sm font-bold" style={{ color: h.color2 }}>
                  {h.title}
                </p>
                <p dir="ltr" className="mt-1.5 text-end font-display text-[11px] tracking-wide text-white/55">
                  {h.typical}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function HeroQuiz() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [handle, setHandle] = useState("");
  const [busy, setBusy] = useState<"" | "download" | "share">("");
  const [note, setNote] = useState("");
  const headRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const step = answers.length;
  const total = QUIZ_QUESTIONS.length;
  const done = step >= total;
  const result = done ? HEROES[scoreQuiz(answers)] : null;

  // بعد از هر جواب تمرکز بره روی سؤال یا نتیجه، برای صفحه‌خوان و کیبورد
  useEffect(() => {
    if (!moved.current) return;
    headRef.current?.focus();
    window.scrollTo({ top: 0 });
  }, [step, started]);

  function start() {
    moved.current = true;
    setStarted(true);
  }
  function pick(i: number) {
    moved.current = true;
    setAnswers((a) => [...a, i]);
  }
  function back() {
    moved.current = true;
    if (step === 0) setStarted(false);
    else setAnswers((a) => a.slice(0, -1));
  }
  function restart() {
    moved.current = true;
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
        title: `شخصیت طراحی من: ${result.name}، ${result.title}`,
        text: `شخصیت طراحی من ${result.name} دراومد: ${result.title}! تو به کدوم کاراکتر مارول می‌خوری؟ mojtabaui.ir/quiz`,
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

  const shell = "relative flex min-h-dvh flex-col overflow-hidden text-white";

  /* ───────── شروع ───────── */
  if (!started) {
    return (
      <main className={shell} style={{ background: BG }}>
        <Backdrop />
        <section className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-5 pt-10 text-center sm:pt-14">
          <p
            className="inline-flex -rotate-2 items-center gap-2 rounded-md px-3 py-1.5 font-display text-xs font-bold tracking-[0.2em] text-[#0b0910]"
            style={{ background: "#FFD93B" }}
          >
            <Zap size={14} aria-hidden fill="currentColor" />
            DESIGNERS, ASSEMBLE
          </p>
          <h1 className="mt-6 max-w-3xl text-balance font-body text-[2rem] font-black leading-[1.45] sm:text-5xl sm:leading-[1.4]">
            دیزاینرها هم مثل جهان مارول، قهرمان‌های خودشون رو دارن.
          </h1>
          <p className="mt-5 max-w-2xl text-balance font-body text-xl font-black leading-[1.7] sm:text-2xl">
            شخصیت طراحیت به کدوم کاراکتر{" "}
            <span className="inline-block -rotate-1 rounded-lg px-2.5 text-white" style={{ background: RED }}>
              مارول
            </span>{" "}
            می‌خوره؟
          </p>
          <p className="mt-4 max-w-xl font-body leading-8 text-white/75">
            حالا که <bdi dir="ltr">Avengers: Doomsday</bdi> از راه رسیده، وقتشه معلوم بشه توی تیم طراحی کدوم قهرمانی: رهبر
            تیم، مغز تحلیل‌گر یا اون که قواعد رو می‌شکنه؟ به {toFa(total)} سؤال جواب بده و نتیجه رو استوری کن.
          </p>

          <button
            type="button"
            onClick={start}
            className={`mt-8 inline-flex min-h-14 items-center gap-3 rounded-2xl px-9 font-body text-lg font-black text-white shadow-[0_6px_0_#8f1217] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#8f1217] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS}`}
            style={{ background: RED }}
          >
            شروع تست
            <ArrowLeft size={20} aria-hidden />
          </button>
          <p className="mt-5 font-body text-sm text-white/55">
            {toFa(total)} سؤال · {toFa(HERO_ORDER.length)} تیپ طراح · کمتر از ۲ دقیقه
          </p>
          <ul
            aria-label="کارت‌های نُه تیپ طراح"
            className="mt-10 flex w-full snap-x gap-3 overflow-x-auto px-1 pb-4 sm:grid sm:max-w-5xl sm:grid-cols-9 sm:gap-2.5 sm:overflow-visible sm:pb-0"
          >
            {HERO_ORDER.map((id, i) => (
              <li key={id} className={`w-32 shrink-0 snap-center sm:w-auto ${i % 2 ? "sm:translate-y-5" : "sm:-translate-y-1"}`}>
                <Image
                  src={heroImage(id)}
                  alt={`کارت ${HEROES[id].title}`}
                  width={320}
                  height={480}
                  priority={i < 4}
                  className="aspect-[2/3] w-full rounded-xl object-cover shadow-[0_14px_30px_rgba(0,0,0,0.6)]"
                />
              </li>
            ))}
          </ul>
        </section>
        <Roster />
        <SiteCredit />
      </main>
    );
  }

  /* ───────── نتیجه ───────── */
  if (result) {
    const ally = HEROES[result.ally];
    const rival = HEROES[result.rival];
    return (
      <main className={shell} style={{ background: BG }}>
        <Backdrop tint={result.color} />
        <div className="relative mx-auto grid w-full max-w-6xl gap-6 px-5 pt-8 sm:pt-12 lg:grid-cols-[1.15fr_0.85fr]">
          <article
            className="relative overflow-hidden rounded-[32px] border border-white/10 p-6 sm:p-10"
            style={{ background: `linear-gradient(160deg, ${result.color} 0%, #17121f 62%)` }}
          >
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-start">
              <Image
                src={heroImage(result.id)}
                alt={`کارت ${result.title}`}
                width={640}
                height={960}
                priority
                className="aspect-[2/3] w-56 shrink-0 -rotate-2 rounded-2xl object-cover sm:w-60"
                style={{ boxShadow: `0 24px 60px -12px ${result.color2}66, 0 18px 40px rgba(0,0,0,0.6)` }}
              />
              <div>
                <p className="font-body text-sm font-bold text-white/75">شخصیت طراحی تو</p>
                <h1
                  ref={headRef}
                  tabIndex={-1}
                  style={{ outline: "none" }}
                  className="mt-2 font-body text-5xl font-black leading-tight sm:text-6xl"
                >
                  {result.name}
                </h1>
                <p dir="ltr" className="mt-2 font-display text-xs font-bold tracking-[0.3em]" style={{ color: result.color2 }}>
                  {result.nameEn}
                </p>
                <p
                  className="mt-4 inline-block -rotate-1 rounded-lg px-4 py-1.5 font-body text-lg font-black text-white"
                  style={{ background: RED }}
                >
                  {result.title}
                </p>
                <p dir="ltr" className="mt-3 font-display text-sm font-bold tracking-wide text-white/80">
                  {result.archetype}
                </p>
                <p className="mt-4 font-body text-sm text-white/70">
                  دیزاینر تیپیکال:{" "}
                  <bdi dir="ltr" className="font-display font-bold text-white">
                    {result.typical}
                  </bdi>
                </p>
              </div>
            </div>

            <p className="mt-8 font-body text-lg font-bold leading-8 text-white">{result.short}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {result.traits.map((t) => (
                <li key={t} className="rounded-full bg-white/12 px-3.5 py-1.5 font-body text-sm font-bold">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-3">
              {[
                { Icon: Zap, fa: "ابرقدرت طراحیت", en: "Your Design Superpower", text: result.superpower },
                { Icon: HeartCrack, fa: "نقطه‌ضعفت", en: "Your Weak Spot", text: result.weakness },
                { Icon: Users, fa: "نقشت توی اونجرز", en: "Your Avengers Role", text: result.role },
              ].map(({ Icon, fa, en, text }) => (
                <section key={en} className="rounded-2xl bg-black/30 p-4">
                  <h2 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body font-black text-white">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[#0b0910]"
                      style={{ background: result.color2 }}
                    >
                      <Icon size={17} aria-hidden />
                    </span>
                    {fa}
                    <span dir="ltr" className="font-display text-[11px] font-bold tracking-wide text-white/50">
                      {en}
                    </span>
                  </h2>
                  <p className="mt-2.5 font-body text-sm leading-7 text-white/85">{text}</p>
                </section>
              ))}
            </div>

            <dl className="mt-3 grid gap-3 font-body text-sm sm:grid-cols-2">
              {[
                { label: "هم‌تیمی ایدئال", h: ally },
                { label: "باهاش بحثت می‌شه", h: rival },
              ].map(({ label, h }) => (
                <div key={label} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-3">
                  <Image src={heroImage(h.id)} alt="" width={120} height={180} className="aspect-[2/3] w-12 shrink-0 rounded-md object-cover" />
                  <div>
                    <dt className="text-xs text-white/60">{label}</dt>
                    <dd className="mt-0.5 font-bold">
                      {h.name} <span className="font-normal text-white/60">· {h.title}</span>
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </article>

          <div className="flex flex-col gap-4 rounded-[32px] border border-white/10 bg-white/[0.05] p-6 sm:p-8">
            <h2 className="font-body text-xl font-black">نتیجه‌ت رو استوری کن</h2>
            <p className="font-body text-sm leading-7 text-white/70">
              یه عکس عمودی ۱۰۸۰×۱۹۲۰ با کارت «{result.title}» و اسم پیجت برات می‌سازیم. بذارش توی استوری و{" "}
              <bdi dir="ltr">@mojtabaui</bdi> رو تگ کن.
            </p>
            <label className="font-body text-sm font-bold" htmlFor="quiz-handle">
              آیدی اینستاگرامت (اختیاری)
            </label>
            <div
              className="flex items-center rounded-xl border border-white/15 bg-black/30 focus-within:border-[#FFD93B]"
              dir="ltr"
            >
              <span className="ps-4 font-body text-white/50">@</span>
              <input
                id="quiz-handle"
                value={handle}
                onChange={(e) => setHandle(cleanHandle(e.target.value))}
                placeholder="your.page"
                autoComplete="off"
                inputMode="text"
                className="min-h-12 w-full bg-transparent px-2 font-body text-white outline-none placeholder:text-white/30"
              />
            </div>
            <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <button
                type="button"
                onClick={onDownload}
                disabled={busy !== ""}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-body font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60 ${FOCUS}`}
                style={{ background: RED }}
              >
                <Download size={18} aria-hidden />
                {busy === "download" ? "در حال ساخت…" : "دانلود استوری"}
              </button>
              <button
                type="button"
                onClick={onShare}
                disabled={busy !== ""}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 px-5 font-body font-bold text-white transition-colors hover:bg-white/10 disabled:opacity-60 ${FOCUS}`}
              >
                <Share2 size={18} aria-hidden />
                {busy === "share" ? "در حال ساخت…" : "اشتراک‌گذاری"}
              </button>
            </div>
            <p aria-live="polite" className="min-h-6 font-body text-sm text-[#FFD93B]">
              {note}
            </p>
            <button
              type="button"
              onClick={restart}
              className={`mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl px-3 font-body text-sm text-white/70 hover:text-white ${FOCUS}`}
            >
              <RotateCcw size={16} aria-hidden />
              دوباره تست بده
            </button>
          </div>
        </div>
        <Roster />
        <SiteCredit />
      </main>
    );
  }

  /* ───────── سؤال‌ها ───────── */
  const q = QUIZ_QUESTIONS[step];
  const mascot = HEROES[HERO_ORDER[step % HERO_ORDER.length]];
  return (
    <main className={shell} style={{ background: BG }}>
      <Backdrop tint={mascot.color} />
      <div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pt-6 sm:pt-10">
        <div className="flex items-center justify-between gap-4 font-body text-sm text-white/70">
          <button
            type="button"
            onClick={back}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 hover:text-white ${FOCUS}`}
          >
            <ArrowRight size={16} aria-hidden />
            قبلی
          </button>
          <span>
            سؤال {toFa(step + 1)} از {toFa(total)}
          </span>
        </div>
        <div
          className="mt-3 flex gap-1.5"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={step}
          aria-label="پیشرفت تست"
        >
          {QUIZ_QUESTIONS.map((_, i) => (
            <span
              key={i}
              className="h-1.5 flex-1 rounded-full"
              style={{ background: i < step ? RED : i === step ? "#FFD93B" : "rgba(255,255,255,0.14)" }}
            />
          ))}
        </div>

        <div className="flex flex-1 flex-col justify-center py-8">
          <Image
            src={heroImage(mascot.id)}
            alt=""
            width={240}
            height={360}
            className="mx-auto aspect-[2/3] w-24 -rotate-2 rounded-xl object-cover shadow-[0_18px_40px_rgba(0,0,0,0.6)] sm:w-28"
          />
          <h1
            ref={headRef}
            tabIndex={-1}
            style={{ outline: "none" }}
            className="mt-5 text-balance text-center font-body text-2xl font-black leading-[1.6] sm:text-3xl sm:leading-[1.55]"
          >
            {q.q}
          </h1>
          <ul className="mt-7 grid gap-3">
            {q.answers.map((a, i) => (
              <li key={a.text}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  className={`group flex min-h-16 w-full items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 text-start font-body text-[15px] leading-7 transition-colors hover:border-[#E62429] hover:bg-[#E62429]/15 sm:text-base ${FOCUS}`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-xs font-bold text-white/80 group-hover:bg-[#E62429] group-hover:text-white">
                    {LETTERS[i]}
                  </span>
                  <span className="flex-1">{a.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SiteCredit />
    </main>
  );
}
