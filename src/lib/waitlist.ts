/**
 * لیست انتظار دوره‌های بسته، روی همون جدول DiscountSubscriber.
 *
 * جدول فقط شماره و نام داره و اسکیمای دیتابیس عمداً دست‌نخورده موند؛ پس
 * دوره‌ی مورد علاقه آخرِ نام ذخیره می‌شه: «علی [UI بی‌نهایت، UX بی‌نهایت]».
 * نوشتن و خوندنِ این شکل فقط از همین فایل رد می‌شه.
 */
export const WAITLIST_LABEL = {
  "ui-infinity": "UI بی‌نهایت",
  "ux-infinity": "UX بی‌نهایت",
} as const;

export type WaitlistSlug = keyof typeof WAITLIST_LABEL;

export const isWaitlistSlug = (v: unknown): v is WaitlistSlug =>
  typeof v === "string" && Object.hasOwn(WAITLIST_LABEL, v);

const LABELS: readonly string[] = Object.values(WAITLIST_LABEL);

/** نام ذخیره‌شده رو به نام و برچسب دوره‌ها می‌شکنه */
export function parseSubscriber(stored: string | null | undefined): { name: string; interests: string[] } {
  const m = /^(.*?)\s*\[([^\]]*)\]$/.exec(stored ?? "");
  if (!m) return { name: stored ?? "", interests: [] };
  const interests = m[2].split("، ").filter((x) => LABELS.includes(x));
  return interests.length ? { name: m[1], interests } : { name: stored ?? "", interests: [] };
}

/** نام و علاقه‌ی تازه رو با رکورد قبلی یکی می‌کنه؛ چیزی که قبلاً ثبت شده پاک نمی‌شه */
export function mergeSubscriber(
  stored: string | null | undefined,
  next: { name?: string | null; interest?: WaitlistSlug }
): string | null {
  const old = parseSubscriber(stored);
  // کاربر نتونه با نوشتن کروشه خودش برچسب بسازه
  const name = (next.name ?? "").replace(/[[\]]/g, "").trim().slice(0, 80) || old.name;
  const interests = [...new Set([...old.interests, ...(next.interest ? [WAITLIST_LABEL[next.interest]] : [])])];
  return `${name}${interests.length ? ` [${interests.join("، ")}]` : ""}`.trim() || null;
}
