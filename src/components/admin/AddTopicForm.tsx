"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Button, field, label } from "@/components/admin/ui";
import { Modal } from "@/components/admin/ui/Modal";

/**
 * افزودن موضوع. کادر عنوان چندخطیه چون معمولاً چند موضوع با هم اضافه
 * می‌شن — هر خط یک موضوع، با دسته و سختیِ مشترک.
 */
export default function AddTopicForm({ track }: { track: "UI" | "UX" }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("متوسط");
  const [detail, setDetail] = useState("");
  const [recommended, setRecommended] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNote("");
    try {
      const res = await fetch("/api/admin/topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ track, title, category, difficulty, detail, recommended }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "اضافه نشد");
      } else {
        setNote(
          data.skipped
            ? `${data.added} تا اضافه شد، ${data.skipped} تا تکراری بود`
            : `${data.added} موضوع اضافه شد`
        );
        setTitle("");
        setDetail("");
        router.refresh();
      }
    } catch {
      setError("خطا در ارتباط با سرور");
    }
    setBusy(false);
  }

  return (
    <>
      <Button variant="primary" icon={Plus} onClick={() => setOpen(true)}>
        موضوع جدید
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`موضوع جدید برای دورهٔ ${track === "UI" ? "رابط کاربری" : "تجربه کاربری"}`}
        description="هر خط یک موضوع؛ دسته، سختی و توضیح روی همه اعمال می‌شه."
      >
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label htmlFor="topic-title" className={label}>
              عنوان موضوع — هر خط یک موضوع
            </label>
            <textarea
              id="topic-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              rows={4}
              placeholder={"اپلیکیشن رزرو نوبت آرایشگاه\nوبسایت اجاره تجهیزات عکاسی"}
              className={`${field} resize-y leading-7`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="topic-cat" className={label}>
                دسته
              </label>
              <input
                id="topic-cat"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="مثلاً فروشگاهی"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="topic-diff" className={label}>
                درجهٔ سختی
              </label>
              <select
                id="topic-diff"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className={field}
              >
                <option value="ساده">ساده</option>
                <option value="متوسط">متوسط</option>
                <option value="سخت">سخت</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="topic-detail" className={label}>
              توضیح یا خروجی مورد انتظار
            </label>
            <input
              id="topic-detail"
              type="text"
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="روی همهٔ خط‌های بالا یکسان اعمال می‌شه"
              className={field}
            />
          </div>

          <label className="flex items-center gap-2.5 min-h-11 sm:min-h-0 font-body text-sm text-[var(--ink-2)] cursor-pointer w-fit">
            <input
              type="checkbox"
              checked={recommended}
              onChange={(e) => setRecommended(e.target.checked)}
              className="size-4 accent-[var(--violet-deep)]"
            />
            پیشنهادی علامت بخورد
          </label>

          {error && (
            <p role="alert" className="font-body text-sm text-[var(--danger)]">
              {error}
            </p>
          )}
          {note && (
            <p role="status" className="font-body text-sm text-[var(--ok)]">
              {note}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-[var(--line)]">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              بستن
            </Button>
            <Button type="submit" variant="primary" disabled={busy}>
              {busy ? "در حال افزودن..." : "افزودن"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
