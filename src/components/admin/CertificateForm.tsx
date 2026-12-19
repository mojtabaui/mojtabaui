"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Award, Check, Copy, FileText, Users, User } from "lucide-react";
import { COHORT_INFO, QC_COHORTS, type QcCohort } from "@/lib/quadcamp";
import { Button, ButtonLink, Card, cn, field, focusRing, hint, label } from "@/components/admin/ui";
import { toPersianDigits } from "@/lib/persian-months";

type Track = "UI" | "UX" | "QC" | "MENTOR" | "RT";
type Mode = "single" | "bulk";
type Row = { name: string; code: string };

const CURRENT_YEAR = "1405";

/** همون منطق سمت سرور — فقط برای شمردن زندهٔ تعداد اسم‌ها */
function parseNames(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.split("\t")[0])
    .map((line) => line.replace(/^\s*[\d۰-۹]+\s*[.)-]\s*/, ""))
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function CertificateForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("single");

  // مشترک بین دو حالت
  const [track, setTrack] = useState<Track>("UI");
  const [year, setYear] = useState(CURRENT_YEAR);
  const [cohort, setCohort] = useState<QcCohort>("FALL");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [nextCode, setNextCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // حالت تکی
  const [studentName, setStudentName] = useState("");
  const [created, setCreated] = useState<Row | null>(null);
  const [copied, setCopied] = useState(false);

  // حالت گروهی
  const [namesRaw, setNamesRaw] = useState("");
  const [result, setResult] = useState<{
    created: Row[];
    skipped: Row[];
    duplicatesInList: string[];
  } | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const isQC = track === "QC";
  const isMentor = track === "MENTOR";
  const noYear = isMentor || track === "RT";
  const parsed = parseNames(namesRaw);
  // کوادکمپ به‌جای سال، ترم می‌فرسته؛ سرور همون رو توی ستون year می‌ذاره
  // منتور سال و ترم نداره، پس چیزی نمی‌فرستیم
  const yearParam = isQC ? cohort : noYear ? "" : year;

  // پیش‌نمایش کدِ بعدی هر بار که دوره یا سال عوض شه.
  useEffect(() => {
    if (!isQC && !noYear && !/^\d{4}$/.test(year)) {
      setNextCode(null);
      return;
    }
    let active = true;
    fetch(`/api/admin/certificates?track=${track}&year=${yearParam}`)
      .then((r) => r.json())
      .then((d) => {
        if (active) setNextCode(d.code ?? null);
      })
      .catch(() => active && setNextCode(null));
    return () => {
      active = false;
    };
  }, [track, year, isQC, noYear, yearParam]);

  function switchMode(next: Mode) {
    setMode(next);
    setError("");
    setCreated(null);
    setResult(null);
  }

  async function handleSingle(e: React.FormEvent) {
    e.preventDefault();
    if (!studentName.trim()) {
      setError("نام دانشجو رو وارد کن");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentName, track, year: yearParam, startDate, endDate }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "خطایی رخ داد");
      } else {
        setCreated({ code: data.certificate.code, name: data.certificate.studentName });
        setStudentName("");
        setStartDate("");
        setEndDate("");
        setCopied(false);
        router.refresh();
      }
    } catch {
      setError("خطا در ارتباط با سرور — دوباره تلاش کن");
    }
    setLoading(false);
  }

  async function handleBulk(e: React.FormEvent) {
    e.preventDefault();
    if (parsed.length === 0) {
      setError("فهرست اسم‌ها خالیه");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/admin/certificates/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ names: namesRaw, track, year: yearParam, startDate, endDate }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "خطایی رخ داد");
      } else {
        setResult({
          created: data.created ?? [],
          skipped: data.skipped ?? [],
          duplicatesInList: data.duplicatesInList ?? [],
        });
        setNamesRaw("");
        setCopiedAll(false);
        router.refresh();
      }
    } catch {
      setError("خطا در ارتباط با سرور — دوباره تلاش کن");
    }
    setLoading(false);
  }

  function copyAll() {
    if (!result) return;
    const text = [...result.created, ...result.skipped]
      .map((r) => `${r.name}\t${r.code}`)
      .join("\n");
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
  }

  const inputCls = field;

  const tabCls = (active: boolean) =>
    cn(
      "flex items-center gap-1.5 min-h-11 sm:min-h-8 px-3 rounded-md font-body text-xs font-medium transition-colors",
      focusRing,
      active
        ? "bg-[var(--card)] text-[var(--ink)] shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
        : "text-[var(--ink-4)] hover:text-[var(--ink)]",
    );
  const labelCls = label;

  /** فیلدهای دوره و سال و تاریخ — بین دو حالت مشترکه */
  const sharedFields = (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className={labelCls}>دوره</label>
        <select
          value={track}
          onChange={(e) => setTrack(e.target.value as Track)}
          className={inputCls}
        >
          <option value="UI">رابط کاربری (UI)</option>
          <option value="UX">تجربه کاربری (UX)</option>
          <option value="QC">کوادکمپ (QuadCamp)</option>
          <option value="MENTOR">منتور (گواهی همکاری)</option>
          <option value="RT">روبوتایپ (ROBOTYPE)</option>
        </select>
      </div>
      {isQC && (
        <div>
          <label className={labelCls}>ترم</label>
          <select
            value={cohort}
            onChange={(e) => setCohort(e.target.value as QcCohort)}
            className={inputCls}
          >
            {QC_COHORTS.map((c) => {
              const { fa, projects } = COHORT_INFO[c];
              return (
                <option key={c} value={c}>
                  {fa} — {projects.ux} پروژه UX، {projects.ui} پروژه UI
                </option>
              );
            })}
          </select>
        </div>
      )}
      {!isQC && !noYear && (
        <div>
          <label className={labelCls}>سال</label>
          <input
            type="text"
            inputMode="numeric"
            dir="ltr"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="1405"
            className={`${inputCls} text-center`}
          />
        </div>
      )}
      <div>
        <label className={labelCls}>
          {isMentor ? "شروع همکاری" : "تاریخ شروع"}{" "}
          <span className="text-[var(--ink-4)]">(اختیاری · میلادی)</span>
        </label>
        <input
          type="text"
          dir="ltr"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          placeholder="October 2025"
          className={`${inputCls} text-center`}
        />
        {/* عین همین رشته زیر تیتر Start date روی سند چاپ می‌شه، و سند
            کاملاً انگلیسیه — پس شمسی اینجا وارد نکن */}
        <p className={hint}>
          همین‌طور که بنویسی روی گواهی چاپ می‌شه. سند انگلیسیه، پس میلادی بنویس.
        </p>
      </div>
      <div>
        <label className={labelCls}>
          {isMentor ? "پایان همکاری" : "تاریخ اتمام دوره"}{" "}
          <span className="text-[var(--ink-4)]">(اختیاری · میلادی)</span>
        </label>
        <input
          type="text"
          dir="ltr"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          placeholder="March 2026"
          className={`${inputCls} text-center`}
        />
      </div>
    </div>
  );

  return (
    <Card>
      <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--line)] flex items-center justify-between gap-4 flex-wrap">
        <h2 className="font-body font-semibold text-[var(--ink)] text-sm flex items-center gap-2">
          <span
            className="grid place-items-center size-7 rounded-md shrink-0 text-[var(--ok)]"
            style={{ backgroundColor: "color-mix(in srgb, var(--ok) 13%, transparent)" }}
          >
            <Award size={14} aria-hidden />
          </span>
          صدور گواهینامه
        </h2>
        <div
          role="group"
          aria-label="حالت صدور"
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--card-raised)] border border-[var(--line)] p-1"
        >
          <button
            type="button"
            onClick={() => switchMode("single")}
            aria-pressed={mode === "single"}
            className={tabCls(mode === "single")}
          >
            <User size={13} aria-hidden />
            تکی
          </button>
          <button
            type="button"
            onClick={() => switchMode("bulk")}
            aria-pressed={mode === "bulk"}
            className={tabCls(mode === "bulk")}
          >
            <Users size={13} aria-hidden />
            گروهی
          </button>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-5">
        {/* ── نتیجهٔ حالت تکی ── */}
        {mode === "single" && created && (
          <div
            role="status"
            className="mb-5 bg-[var(--ok)]/10 border border-[var(--ok)]/25 rounded-lg px-4 py-3.5"
          >
            <p className="font-body text-[var(--ok)] text-sm font-medium mb-2.5">
              گواهی «{created.name}» صادر شد
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <code
                dir="ltr"
                className="font-mono text-base text-[var(--ink)] bg-[var(--page)] border border-[var(--line)] rounded-md px-3 py-1.5 tracking-widest"
              >
                {created.code}
              </code>
              <Button
                size="sm"
                variant="secondary"
                icon={copied ? Check : Copy}
                onClick={() => {
                  navigator.clipboard.writeText(created.code);
                  setCopied(true);
                }}
              >
                {copied ? "کپی شد" : "کپی کد"}
              </Button>
              <ButtonLink
                href={`/certificate/${created.code}`}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                variant="primary"
                icon={FileText}
              >
                دیدن و دانلود گواهی
              </ButtonLink>
            </div>
          </div>
        )}

        {/* ── نتیجهٔ حالت گروهی ── */}
        {mode === "bulk" && result && (
          <div className="mb-5 space-y-3">
            <div
              role="status"
              className="bg-[var(--ok)]/10 border border-[var(--ok)]/25 rounded-lg px-4 py-2.5 flex items-center justify-between gap-4 flex-wrap"
            >
              <p className="font-body text-[var(--ok)] text-sm font-medium">
                {toPersianDigits(result.created.length)} گواهی صادر شد
                {result.skipped.length > 0 && (
                  <span className="text-[var(--ink-3)] font-normal">
                    {" "}
                    · {toPersianDigits(result.skipped.length)} نفر قبلاً گواهی داشتن
                  </span>
                )}
              </p>
              <Button size="sm" variant="secondary" icon={copiedAll ? Check : Copy} onClick={copyAll}>
                {copiedAll ? "کپی شد" : "کپی همه (نام و کد)"}
              </Button>
            </div>

            {result.duplicatesInList.length > 0 && (
              <p className="font-body text-xs text-[var(--warn)] bg-[var(--warn)]/10 border border-[var(--warn)]/25 rounded-lg px-4 py-2.5 leading-6">
                این اسم‌ها توی فهرست تکراری بودن و یک بار حساب شدن:{" "}
                {result.duplicatesInList.join("، ")}
              </p>
            )}

            <div className="border border-[var(--line)] rounded-lg overflow-hidden max-h-72 overflow-y-auto">
              <table className="w-full font-body text-sm">
                <tbody>
                  {result.created.map((r) => (
                    <tr key={r.code} className="border-b border-[var(--line)] last:border-0">
                      <td className="px-4 py-2.5 text-[var(--ink)]">{r.name}</td>
                      <td className="px-4 py-2.5">
                        <code dir="ltr" className="font-mono text-xs text-[var(--violet)] tracking-widest">
                          {r.code}
                        </code>
                      </td>
                      <td className="px-4 py-2.5 text-left">
                        <a
                          href={`/certificate/${r.code}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[var(--violet)] hover:underline underline-offset-4"
                        >
                          دیدن
                        </a>
                      </td>
                    </tr>
                  ))}
                  {result.skipped.map((r) => (
                    <tr key={r.code} className="border-b border-[var(--line)] last:border-0 opacity-60">
                      <td className="px-4 py-2.5 text-[var(--ink-3)]">{r.name}</td>
                      <td className="px-4 py-2.5">
                        <code dir="ltr" className="font-mono text-xs text-[var(--ink-4)] tracking-widest">
                          {r.code}
                        </code>
                      </td>
                      <td className="px-4 py-2.5 text-left text-xs text-[var(--ink-4)]">قبلاً صادر شده</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── فرم تکی ── */}
        {mode === "single" && (
          <form onSubmit={handleSingle} className="space-y-4">
            <div>
              <label htmlFor="cert-name" className={labelCls}>
                {isMentor ? "نام منتور" : "نام دانشجو"}
              </label>
              <input
                id="cert-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="نام و نام خانوادگی"
                className={inputCls}
              />
            </div>

            {sharedFields}

            <div className="flex items-center justify-between gap-4 pt-1 flex-wrap">
              <div className="font-body text-xs text-[var(--ink-4)]">
                کد بعدی:{" "}
                {nextCode ? (
                  <code dir="ltr" className="font-mono text-[var(--violet)] tracking-widest">
                    {nextCode}
                  </code>
                ) : (
                  <span className="text-[var(--ink-4)]">—</span>
                )}
              </div>
              <Button type="submit" variant="primary" icon={Award} disabled={loading}>
                {loading ? "در حال صدور..." : "صدور گواهی"}
              </Button>
            </div>

            {error && (
              <p role="alert" className="text-[var(--danger)] text-xs font-body">
                {error}
              </p>
            )}
          </form>
        )}

        {/* ── فرم گروهی ── */}
        {mode === "bulk" && (
          <form onSubmit={handleBulk} className="space-y-4">
            <div>
              <label htmlFor="cert-names" className={labelCls}>
                فهرست اسم‌ها <span className="text-[var(--ink-4)] font-normal">(هر نفر یک خط)</span>
              </label>
              <textarea
                id="cert-names"
                value={namesRaw}
                onChange={(e) => setNamesRaw(e.target.value)}
                rows={8}
                placeholder={"زهرا اویسی\nعلی رضایی\nمریم کریمی"}
                className={`${inputCls} resize-y leading-7`}
              />
              <p className={hint}>
                مستقیم از اکسل هم می‌تونی کپی کنی — ستون اول برداشته می‌شه و شمارهٔ ردیف حذف.
              </p>
            </div>

            {sharedFields}

            <div className="flex items-center justify-between gap-4 pt-1 flex-wrap">
              <div className="font-body text-xs text-[var(--ink-4)]">
                {parsed.length > 0 ? (
                  <>
                    <span className="text-[var(--ink-3)]">{toPersianDigits(parsed.length)} نفر</span>
                    {nextCode && (
                      <>
                        {" "}
                        · شروع از{" "}
                        <code dir="ltr" className="font-mono text-[var(--violet)] tracking-widest">
                          {nextCode}
                        </code>
                      </>
                    )}
                  </>
                ) : (
                  "فهرست خالیه"
                )}
              </div>
              <Button
                type="submit"
                variant="primary"
                icon={Users}
                disabled={loading || parsed.length === 0}
              >
                {loading
                  ? "در حال صدور..."
                  : `صدور ${parsed.length ? toPersianDigits(parsed.length) : ""} گواهی`}
              </Button>
            </div>

            {error && (
              <p role="alert" className="text-[var(--danger)] text-xs font-body">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </Card>
  );
}
