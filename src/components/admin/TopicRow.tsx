"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EyeOff, Star, Trash2 } from "lucide-react";
import { Badge, IconButton, cellField } from "@/components/admin/ui";
import ConfirmDelete from "@/components/admin/ConfirmDelete";

type Topic = {
  id: string;
  track: "UI" | "UX";
  title: string;
  category: string;
  platform: string;
  difficulty: string;
  detail: string;
  recommended: boolean;
  active: boolean;
};

const DIFFICULTIES = ["", "ساده", "متوسط", "سخت"];

/**
 * یک موضوع در فهرست ادمین.
 * عنوان و جزئیات همون‌جا قابل ویرایشن، مثل جدول دانشجوها.
 */
export default function TopicRow({ topic }: { topic: Topic }) {
  const router = useRouter();
  const [title, setTitle] = useState(topic.title);
  const [detail, setDetail] = useState(topic.detail);
  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");

  async function patch(payload: Record<string, unknown>) {
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/topics/${topic.id}`, {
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

  async function handleDelete() {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/topics/${topic.id}`, { method: "DELETE" });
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


  const c = "border-b border-[var(--line)] py-2";

  return (
    <tr className={`transition-colors hover:bg-[var(--card-raised)]/60 ${topic.active ? "" : "opacity-55"}`}>
      <td className={`${c} px-1.5 w-11`}>
        <IconButton
          icon={Star}
          onClick={() => patch({ recommended: !topic.recommended })}
          disabled={saving}
          aria-pressed={topic.recommended}
          label={topic.recommended ? "از پیشنهادی‌ها بردار" : "پیشنهادی کن"}
          tone={topic.recommended ? "active" : "default"}
          className={topic.recommended ? "[&>svg]:fill-current" : ""}
        />
      </td>

      <td className={`${c} px-1.5 min-w-[240px]`}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => title.trim() !== topic.title && patch({ title })}
          disabled={saving}
          aria-label="عنوان موضوع"
          className={cellField}
        />
      </td>

      <td className={`${c} px-3 whitespace-nowrap`}>
        {topic.category ? (
          <Badge tone="neutral">{topic.category}</Badge>
        ) : (
          <span className="font-body text-xs text-[var(--ink-faint)]">—</span>
        )}
      </td>

      <td className={`${c} px-1.5 w-28`}>
        {/* مقدار ناشناخته را به فهرست اضافه می‌کنیم تا select بی‌صدا نندازتش
            روی گزینهٔ اول و خرابیِ داده پنهان نمونه */}
        <select
          value={topic.difficulty}
          onChange={(e) => patch({ difficulty: e.target.value })}
          disabled={saving}
          aria-label="درجهٔ سختی"
          className={`${cellField} cursor-pointer ${
            DIFFICULTIES.includes(topic.difficulty)
              ? ""
              : "border-[var(--danger)]/60 text-[var(--danger)]"
          }`}
        >
          {(DIFFICULTIES.includes(topic.difficulty)
            ? DIFFICULTIES
            : [topic.difficulty, ...DIFFICULTIES]
          ).map((d) => (
            <option key={d} value={d}>
              {d || "—"}
            </option>
          ))}
        </select>
      </td>

      <td className={`${c} px-1.5 min-w-[220px]`}>
        <input
          type="text"
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          onBlur={() => detail.trim() !== topic.detail && patch({ detail })}
          disabled={saving}
          aria-label="توضیح موضوع"
          placeholder="بدون توضیح"
          className={cellField}
        />
      </td>

      <td className={`${c} px-3 w-28 text-left whitespace-nowrap`}>
        {error ? (
          <span role="alert" className="font-body text-xs text-[var(--danger)]">
            {error}
          </span>
        ) : confirming ? (
          <ConfirmDelete onConfirm={handleDelete} onCancel={() => setConfirming(false)} busy={saving} />
        ) : (
          <div className="flex items-center gap-0.5 justify-end">
            <IconButton
              icon={EyeOff}
              onClick={() => patch({ active: !topic.active })}
              disabled={saving}
              aria-pressed={!topic.active}
              label={topic.active ? "از فرم پنهانش کن" : "دوباره نشونش بده"}
              tone={topic.active ? "default" : "active"}
            />
            <IconButton
              icon={Trash2}
              tone="danger"
              onClick={() => setConfirming(true)}
              label={`حذف ${topic.title}`}
            />
          </div>
        )}
      </td>
    </tr>
  );
}
