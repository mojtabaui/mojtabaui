"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, ExternalLink, Trash2 } from "lucide-react";
import { intakeLabel, toPersianDigits } from "@/lib/persian-months";
import { GOAL_LABEL, GOAL_VALUES, taskCount, tasksByWeek } from "@/lib/student-tasks";
import { Badge, IconButton, cellField, field, label } from "@/components/admin/ui";
import ConfirmDelete from "@/components/admin/ConfirmDelete";

type Student = {
  id: string;
  studentName: string;
  track: "UI" | "UX";
  intakeMonth: string;
  topic: string;
  fileLink: string;
  reviewedTasks: number[];
  background: string | null;
  goal: string;
  note: string | null;
};

/**
 * یک ردیف از جدول دانشجوها.
 * موضوع و هدف همون‌جا قابل ویرایشن. تیک تسک‌ها و سابقه با باز کردن ردیف
 * دیده می‌شن تا جدول اصلی شلوغ نشه.
 */
export default function StudentRow({ student }: { student: Student }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(student.topic);
  const [fileLink, setFileLink] = useState(student.fileLink);
  const [background, setBackground] = useState(student.background ?? "");
  const [reviewed, setReviewed] = useState<number[]>(student.reviewedTasks);
  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");

  async function patch(payload: Record<string, unknown>) {
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/students/${student.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "ذخیره نشد");
      } else {
        router.refresh();
      }
    } catch {
      setError("خطا در ارتباط با سرور");
    }
    setSaving(false);
  }

  function toggleTask(id: number) {
    const next = reviewed.includes(id)
      ? reviewed.filter((t) => t !== id)
      : [...reviewed, id].sort((a, b) => a - b);
    setReviewed(next);
    patch({ reviewedTasks: next });
  }

  async function handleDelete() {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/students/${student.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "حذف نشد");
        setSaving(false);
        setConfirming(false);
        return;
      }
      router.refresh();
    } catch {
      setError("خطا در ارتباط با سرور");
      setSaving(false);
      setConfirming(false);
    }
  }

  const cellInput = cellField;

  // هر دوره تسک‌های خودش رو داره، پس شمارش و فهرست بر اساس دورهٔ همین ردیفه
  const total = taskCount(student.track);
  const weeks = tasksByWeek(student.track);
  const done = reviewed.filter((id) => id >= 1 && id <= total).length;


  const cell = "border-b border-[var(--line)] py-2";

  return (
    <>
      <tr className={`group transition-colors ${open ? "bg-[var(--card-raised)]/60" : "hover:bg-[var(--card-raised)]/60"}`}>
        <td className={`${cell} w-10 px-1.5`}>
          <IconButton
            icon={ChevronDown}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            label={open ? "بستن" : `تسک‌ها و سابقهٔ ${student.studentName}`}
            className={`[&>svg]:transition-transform motion-reduce:[&>svg]:transition-none ${open ? "[&>svg]:rotate-180" : ""}`}
          />
        </td>

        <td className={`${cell} px-3 whitespace-nowrap`}>
          <span className="font-body text-sm font-medium text-[var(--ink)]">{student.studentName}</span>
          {student.note && (
            <span className="block font-body text-[11px] text-[var(--warn)] mt-0.5 max-w-[12rem] truncate" title={student.note}>
              {student.note}
            </span>
          )}
        </td>

        <td className={`${cell} px-3`}>
          <Badge tone={student.track === "UI" ? "violet" : "ok"}>
            {student.track === "UI" ? "رابط" : "تجربه"}
          </Badge>
        </td>

        <td className={`${cell} px-3 font-body text-xs text-[var(--ink-3)] whitespace-nowrap`}>
          {intakeLabel(student.intakeMonth)}
        </td>

        <td className={`${cell} px-1.5 min-w-[260px]`}>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onBlur={() => topic.trim() !== student.topic && patch({ topic })}
              disabled={saving}
              aria-label={`موضوع پروژهٔ ${student.studentName}`}
              placeholder="هنوز وارد نشده"
              className={cellInput}
            />
            {/* وضعیت فایل همیشه دیده می‌شه، چون همون چیزیه که دنبالش می‌گردی */}
            {student.fileLink ? (
              <a
                href={student.fileLink}
                target="_blank"
                rel="noopener noreferrer"
                title={student.fileLink}
                className="shrink-0 inline-flex items-center gap-1 min-h-7 rounded-md border border-[var(--violet)]/40 bg-[var(--violet)]/10 px-2 font-body text-[11px] font-medium text-[var(--violet)] hover:bg-[var(--violet)]/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--violet)]"
              >
                <ExternalLink size={11} aria-hidden />
                فایل
              </a>
            ) : (
              <span
                title="هنوز لینک فایلی نداده"
                className="shrink-0 inline-flex items-center min-h-7 rounded-md border border-dashed border-[var(--line-strong)]/60 px-2 font-body text-[11px] text-[var(--ink-4)]"
              >
                بی‌فایل
              </span>
            )}
          </div>
        </td>

        <td className={`${cell} px-1.5 w-40`}>
          <select
            value={student.goal}
            onChange={(e) => patch({ goal: e.target.value })}
            disabled={saving}
            aria-label={`هدف ${student.studentName}`}
            className={`${cellInput} cursor-pointer`}
          >
            {GOAL_VALUES.map((g) => (
              <option key={g} value={g}>
                {GOAL_LABEL[g]}
              </option>
            ))}
          </select>
        </td>

        <td className={`${cell} px-3 w-32 whitespace-nowrap`}>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-12 rounded-full bg-[var(--line)] overflow-hidden" aria-hidden>
              <div
                className="h-full rounded-full bg-[var(--ok)]"
                style={{ width: `${total ? (done / total) * 100 : 0}%` }}
              />
            </div>
            <span
              className={`font-body text-xs tabular-nums ${done === 0 ? "text-[var(--ink-4)]" : "text-[var(--ok)]"}`}
            >
              {toPersianDigits(done)} از {toPersianDigits(total)}
            </span>
          </div>
        </td>

        <td className={`${cell} px-3 w-24 text-left`}>
          {error ? (
            <span role="alert" className="font-body text-xs text-[var(--danger)]">
              {error}
            </span>
          ) : confirming ? (
            <ConfirmDelete
              onConfirm={handleDelete}
              onCancel={() => setConfirming(false)}
              busy={saving}
            />
          ) : (
            <IconButton
              icon={Trash2}
              tone="danger"
              onClick={() => setConfirming(true)}
              label={`حذف ${student.studentName}`}
            />
          )}
        </td>
      </tr>

      {open && (
        <tr className="bg-[var(--card-raised)]/60">
          <td className="border-b border-[var(--line)]" />
          <td colSpan={7} className="border-b border-[var(--line)] px-3 pt-2 pb-5">
            <div className="space-y-5">
              {/* ── تیک بررسی تسک‌ها ── */}
              <div>
                <p className="font-body text-xs text-[var(--ink-4)] mb-2.5">
                  تیک یعنی <span className="text-[var(--ink-2)] font-medium">منتور بررسی کرده</span>، نه
                  اینکه دانشجو تحویل داده
                </p>
                <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
                  {weeks.map(({ week, tasks }) => (
                    <div key={week} className="min-w-0">
                      <p className="font-body text-[11px] font-medium text-[var(--ink-3)] mb-1.5">
                        هفتهٔ {toPersianDigits(week)}
                      </p>
                      <div className="space-y-1">
                        {tasks.map((t) => {
                          const on = reviewed.includes(t.id);
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => toggleTask(t.id)}
                              disabled={saving}
                              aria-pressed={on}
                              title={t.desc || t.title}
                              className={`w-full flex items-start gap-2 text-right rounded-md border px-2 py-1.5 font-body text-[11px] leading-5 transition-colors disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--violet)] ${
                                on
                                  ? "bg-[var(--ok)]/10 border-[var(--ok)]/40 text-[var(--ok)]"
                                  : "bg-[var(--card)] border-[var(--line)] text-[var(--ink-3)] hover:border-[var(--violet)]/40"
                              } ${t.alternative ? "opacity-80" : ""}`}
                            >
                              <span
                                className={`shrink-0 mt-0.5 size-3.5 rounded border grid place-items-center ${
                                  on
                                    ? "border-[var(--ok)]/60 bg-[var(--ok)]/20"
                                    : "border-[var(--line-strong)]"
                                }`}
                              >
                                {on && <Check size={9} aria-hidden />}
                              </span>
                              <span className="min-w-0">
                                {t.alternative && <span className="text-[var(--ink-4)]">یا </span>}
                                {t.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {/* ── لینک فایل ── */}
                <div>
                  <label htmlFor={`file-${student.id}`} className={label}>
                    لینک فایل کار
                  </label>
                  <input
                    id={`file-${student.id}`}
                    type="url"
                    dir="ltr"
                    value={fileLink}
                    onChange={(e) => setFileLink(e.target.value)}
                    onBlur={() => fileLink.trim() !== student.fileLink && patch({ fileLink })}
                    disabled={saving}
                    placeholder="https://figma.com/file/..."
                    className={`${field} text-left`}
                  />
                </div>

                {/* ── سابقه ── */}
                <div>
                  <label htmlFor={`bg-${student.id}`} className={label}>
                    سابقه و آشنایی قبلی
                  </label>
                  <textarea
                    id={`bg-${student.id}`}
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    onBlur={() =>
                      background.trim() !== (student.background ?? "") && patch({ background })
                    }
                    disabled={saving}
                    rows={2}
                    placeholder="از معرفی خودش توی گروه"
                    className={`${field} resize-y leading-6`}
                  />
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
