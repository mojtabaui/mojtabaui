import type { Category, CategoryId, UIComponent } from "./types";
import { ACTIONS } from "./actions";
import { INPUTS } from "./inputs";
import { NAVIGATION } from "./navigation";
import { FEEDBACK } from "./feedback";
import { DISPLAY } from "./display";

import { IDEAS } from "./ideas";

export type { Category, CategoryId, ComponentIdea, UIComponent, StateKey, StateSpec, SystemRef } from "./types";

export const CATEGORIES: Category[] = [
  {
    id: "actions",
    title: "اکشن‌ها",
    en: "Actions",
    intro: "چیزهایی که کاربر می‌زنه تا کاری انجام بشه یا جایی بره.",
  },
  {
    id: "inputs",
    title: "ورودی‌ها",
    en: "Inputs",
    intro: "هر جا کاربر باید چیزی بنویسه، انتخاب کنه یا تنظیم کنه.",
  },
  {
    id: "navigation",
    title: "ناوبری",
    en: "Navigation",
    intro: "راه‌هایی که کاربر با اون‌ها بین صفحه‌ها و بخش‌ها جابه‌جا می‌شه.",
  },
  {
    id: "feedback",
    title: "بازخورد و وضعیت",
    en: "Feedback & status",
    intro: "پیام‌ها، پنجره‌ها و نشانه‌هایی که می‌گن چی شد یا چی داره می‌شه.",
  },
  {
    id: "display",
    title: "نمایش محتوا",
    en: "Content display",
    intro: "قالب‌هایی برای چیدن و نشون دادن داده، متن و تصویر.",
  },
];

export const COMPONENTS: UIComponent[] = [...ACTIONS, ...INPUTS, ...NAVIGATION, ...FEEDBACK, ...DISPLAY].map((c) => ({
  ...c,
  ideas: IDEAS[c.slug] ?? c.ideas,
}));

const BY_SLUG = new Map(COMPONENTS.map((c) => [c.slug, c]));

export function getComponent(slug: string): UIComponent | undefined {
  return BY_SLUG.get(slug);
}

export function componentsIn(cat: CategoryId): UIComponent[] {
  return COMPONENTS.filter((c) => c.category === cat);
}

export function categoryOf(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id)!;
}
