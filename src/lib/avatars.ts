/**
 * آواتار پروفایل: یکی از تصویرسازی‌های AvatarArt، ذخیره‌شده در ستون User.avatar.
 * کاربری که هنوز انتخاب نکرده، از روی شناسه‌ش یک آواتار ثابت می‌گیره.
 */
export const AVATAR_IDS = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11", "a12"] as const;
export type AvatarId = (typeof AVATAR_IDS)[number];

export const isAvatarId = (v: unknown): v is AvatarId =>
  typeof v === "string" && (AVATAR_IDS as readonly string[]).includes(v);

/** آواتار پیش‌فرض: از روی شناسهٔ کاربر، تا هر نفر از اول یکی ثابت داشته باشه */
export function defaultAvatar(userId: string): AvatarId {
  let h = 0;
  for (const ch of userId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_IDS[h % AVATAR_IDS.length];
}

/** آواتار ذخیره‌شده، یا پیش‌فرض اگه خالی یا نامعتبر باشه */
export const resolveAvatar = (saved: string | null | undefined, userId: string): AvatarId =>
  isAvatarId(saved) ? saved : defaultAvatar(userId);
