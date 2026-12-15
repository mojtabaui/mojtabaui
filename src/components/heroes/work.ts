/**
 * کارهای واقعی دانشجوها برای هیروها. فقط اسم فایل، از public/images/student_work.
 * دو دسته: تیره و روشن، تا هر هیرو با زمینهٔ خودش جور بشه.
 */
const P = "/images/student_work/";

export const WORK_DARK = [
  "digiden_nft.jpg",
  "f7a88c3d1b0c72d7d006b4fd4b5f26670d7adb62.png",
  "ilearn.jpg",
  "new.jpg",
  "news.png",
  "photo_2026-07-05_13-34-51.jpg",
  "photo_2026-07-05_13-36-08.jpg",
  "photo_2026-07-05_13-37-18.jpg",
  "photo_2026-07-05_13-38-48.jpg",
  "photo_2026-07-05_13-39-11.jpg",
  "photo_2026-07-05_13-40-09.jpg",
].map((f) => P + f);

export const WORK_LIGHT = [
  "lowzi.jpg",
  "photo_2026-07-05_13-38-25.jpg",
  "photo_2026-07-05_13-40-58.jpg",
  "photo_2026-07-05_13-41-25.jpg",
  "photo_2026-07-05_13-52-48.jpg",
  "photo_2026-07-05_13-53-10.jpg",
  "photo_2026-07-05_13-53-28.jpg",
  "photo_2026-07-05_13-53-45.jpg",
  "photo_2026-07-05_13-54-01.jpg",
  "photo_2026-07-05_13-54-37.jpg",
  "photo_2026-07-05_13-54-52.jpg",
  "photo_2026-07-05_13-55-08.jpg",
  "photo_2026-07-05_13-55-43.jpg",
  "photo_2026-07-05_13-56-07.jpg",
].map((f) => P + f);

/** متن مشترک هیروهای تازه */
export const NEW_HERO_COPY = {
  fa: {
    badge: "ثبت‌نام دورهٔ ROBOTYPE باز است",
    title: ["طراحی محصول دیجیتال رو", "با بررسی هفتگیِ منتور یاد بگیر."],
    body: "دوره‌های UI و UX، قدم‌به‌قدم. هر هفته تمرینت رو تحویل می‌دی و منتور روی فایل خودت نظر می‌ده؛ آخرش یک پروژهٔ واقعی برای پرتفولیو و گواهی پایان دوره داری.",
    workCaption: "کار دانشجوهای مدرسه",
  },
  en: {
    badge: "ROBOTYPE enrolment is open",
    title: ["Learn digital product design", "with a mentor reviewing your work every week."],
    body: "UI and UX courses, step by step. Every week you hand in your exercise and a mentor reviews your own file; you finish with a real portfolio project and a certificate.",
    workCaption: "Work by our students",
  },
} as const;
