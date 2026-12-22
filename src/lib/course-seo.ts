import type { Lang } from "@/lib/i18n";

/**
 * عنوان و توضیحی که گوگل می‌بینه، جدا از اسم کوتاهِ دوره توی کارت‌ها.
 *
 * اسم دوره («طراحی رابط کاربری») برای کارت خوبه، ولی کسی که دنبال دوره‌ست
 * «دوره» یا «آموزش» رو هم سرچ می‌کنه. عددها از mock-data و planner.ts اومدن؛
 * اگه اون‌جا عوض شدن این‌جا هم عوض بشن. قیمت عمداً نیست، چون با کمپین عوض می‌شه.
 */
interface CourseSeo {
  title: string;
  description: string;
  /** تیتر اصلی صفحه */
  h1: string;
}

export const COURSE_SEO: Record<string, Record<Lang, CourseSeo>> = {
  "ui-offline": {
    fa: {
      title: "دوره طراحی رابط کاربری (UI) با منتور | آموزش از صفر با فیگما",
      description:
        "آموزش طراحی رابط کاربری از صفر با فیگما: ۵۵ ساعت ویدیو، ۵ پروژه‌ی واقعی، برنامه‌ی ۸ هفته‌ای و منتوری که هر هفته تسک‌هات رو چک می‌کنه. با گواهی پایان دوره.",
      h1: "دوره طراحی رابط کاربری (UI)",
    },
    en: {
      title: "UI Design Course with a Mentor | Learn Figma from Zero",
      description:
        "Learn UI design from zero in Figma: 55 hours of video, five real projects, an 8-week plan and a mentor who checks your tasks every week. Certificate included.",
      h1: "UI Design Course",
    },
  },
  "ux-offline": {
    fa: {
      title: "دوره طراحی تجربه کاربری (UX) با منتور | آموزش از صفر",
      description:
        "آموزش طراحی تجربه کاربری از صفر: از تحقیق کاربر تا معماری اطلاعات، ۳۵ ساعت ویدیو، ۲ پروژه‌ی واقعی، برنامه‌ی هفتگی و منتوری که هر هفته تسک‌هات رو چک می‌کنه. با گواهی.",
      h1: "دوره طراحی تجربه کاربری (UX)",
    },
    en: {
      title: "UX Design Course with a Mentor | Learn from Zero",
      description:
        "Learn UX design from zero, from user research to information architecture: 35 hours of video, two real projects, a weekly plan and a mentor who checks your tasks.",
      h1: "UX Design Course",
    },
  },
  "ui-infinity": {
    fa: {
      title: "دوره طراحی رابط کاربری (UI) بی‌نهایت | منتورینگ گروهی زنده",
      description:
        "دوره‌ی ۱۰ هفته‌ای طراحی رابط کاربری با جلسه‌ی گروهی زنده: از فیگما تا دیزاین سیستم، ۵۵ ساعت ویدیو، ۵ پروژه‌ی واقعی و ۲۰ ساعت منتورینگ.",
      h1: "دوره طراحی رابط کاربری (UI) بی‌نهایت",
    },
    en: {
      title: "UI Design Infinity Course | Live Group Mentoring",
      description:
        "A 10-week UI design course with live group sessions: from Figma to design systems, 55 hours of video, five real projects and 20 hours of mentoring.",
      h1: "UI Design Infinity Course",
    },
  },
  "ux-infinity": {
    fa: {
      title: "دوره طراحی تجربه کاربری (UX) بی‌نهایت | منتورینگ گروهی زنده",
      description:
        "دوره‌ی ۱۰ هفته‌ای طراحی تجربه کاربری با جلسه‌ی گروهی زنده: از تحقیق کاربر تا معماری اطلاعات، ۳۵ ساعت ویدیو، ۲ پروژه‌ی واقعی و ۲۰ ساعت منتورینگ.",
      h1: "دوره طراحی تجربه کاربری (UX) بی‌نهایت",
    },
    en: {
      title: "UX Design Infinity Course | Live Group Mentoring",
      description:
        "A 10-week UX design course with live group sessions: from user research to information architecture, 35 hours of video, two real projects and 20 hours of mentoring.",
      h1: "UX Design Infinity Course",
    },
  },
  portfolio: {
    fa: {
      title: "دوره ساخت پرتفولیو UI/UX | آموزش کیس استادی",
      description:
        "آموزش ساخت پرتفولیوی طراحی UI/UX که استخدام‌کننده تا آخر بخونه: از نوشتن کیس استادی تا نمایش پروژه. ۱۳ ساعت ویدیو و ۴ پروژه، با گواهی پایان دوره.",
      h1: "دوره طراحی پرتفولیو UI/UX",
    },
    en: {
      title: "UI/UX Portfolio Course | Writing Case Studies",
      description:
        "Build a UI/UX portfolio recruiters read to the end, from writing the case study to presenting the project. 13 hours of video and four projects.",
      h1: "UI/UX Portfolio Course",
    },
  },
  prototype: {
    fa: {
      title: "دوره پروتوتایپ در فیگما | آموزش انیمیشن و تعامل",
      description:
        "آموزش ساخت پروتوتایپ تعاملی در فیگما، از انیمیشن‌های پایه تا فلوهای پیچیده. ۱۱ ساعت ویدیو و ۲ پروژه، با گواهی پایان دوره.",
      h1: "دوره پروتوتایپ در فیگما",
    },
    en: {
      title: "Figma Prototyping Course | Animation and Interaction",
      description:
        "Learn to build interactive prototypes in Figma, from basic animation to complex flows. 11 hours of video and two projects.",
      h1: "Figma Prototyping Course",
    },
  },
};
