/**
 * آواتار پروفایل. جدول User ستونی برای عکس نداره و اسکیما رو بدون مهاجرت
 * عوض نمی‌کنیم؛ پس انتخاب کاربر توی یک کوکی یک‌ساله می‌مونه، به شکل
 * «شناسهٔ کاربر.شناسهٔ آواتار» تا اگه کس دیگه‌ای روی همین مرورگر وارد شد
 * آواتار نفر قبلی رو نبینه. وقتی ستونش اضافه شد، فقط readAvatar عوض می‌شه.
 */
export const AVATAR_IDS = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11", "a12"] as const;
export type AvatarId = (typeof AVATAR_IDS)[number];

export const AVATAR_COOKIE = "mui_avatar";

export const isAvatarId = (v: unknown): v is AvatarId =>
  typeof v === "string" && (AVATAR_IDS as readonly string[]).includes(v);

/** آواتار پیش‌فرض: از روی شناسهٔ کاربر، تا هر نفر از اول یکی ثابت داشته باشه */
export function defaultAvatar(userId: string): AvatarId {
  let h = 0;
  for (const ch of userId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_IDS[h % AVATAR_IDS.length];
}

/** مقدار کوکی رو برای همین کاربر می‌خونه؛ مال کس دیگه باشه، پیش‌فرض برمی‌گرده */
export function readAvatar(cookieValue: string | undefined, userId: string): AvatarId {
  if (cookieValue) {
    const [uid, id] = cookieValue.split(".");
    if (uid === userId && isAvatarId(id)) return id;
  }
  return defaultAvatar(userId);
}
