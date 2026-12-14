/**
 * شکلِ دادهٔ دانشنامهٔ کامپوننت‌ها.
 *
 * هر کامپوننت یک رکورده؛ نمودار آناتومی و نمونهٔ حالت‌ها جدا توی
 * src/components/ui-encyclopedia زندگی می‌کنن و با slug بهش وصل می‌شن.
 */

export type CategoryId = "actions" | "inputs" | "navigation" | "feedback" | "display";

/**
 * حالت‌هایی که نمونهٔ زنده براشون ساخته می‌شه. هر کامپوننت فقط
 * حالت‌هایی رو می‌آره که واقعاً براش معنی دارن.
 */
export type StateKey =
  | "default"
  | "hover"
  | "focus"
  | "pressed"
  | "disabled"
  | "error"
  | "loading"
  | "selected"
  | "checked"
  | "indeterminate"
  | "filled"
  | "open"
  | "empty"
  | "success"
  | "warning"
  | "info"
  | "dragging"
  | "readonly";

export interface StateSpec {
  key: StateKey;
  /** اسم فارسی حالت، مثل «فوکوس» */
  name: string;
  /** یک جمله دربارهٔ اینکه این حالت چی رو نشون می‌ده */
  note: string;
}

/** ارجاع به سیستم طراحی؛ بدون url یعنی صفحهٔ مستقل نداره */
export interface SystemRef {
  /** اسمی که خود سیستم استفاده می‌کنه، یا «ندارد» */
  name: string;
  url?: string;
  note?: string;
}

/** یک ایدهٔ طراحی برای کامپوننت در محصول فارسی */
export interface ComponentIdea {
  /** عنوان کوتاه ایده */
  title: string;
  /** یک تا سه جمله: کجا و چطور */
  text: string;
  /** کجا دیده می‌شه؛ فقط وقتی مطمئنیم */
  seen?: string;
  /** نمونهٔ متن کوتاه رابط، بدون گیومه */
  copy?: string;
}

export interface UIComponent {
  slug: string;
  nameFa: string;
  nameEn: string;
  /** اسم‌های دیگه، فارسی و انگلیسی؛ برای جست‌وجو و سئو */
  aliases: string[];
  category: CategoryId;
  /** یک خط برای کارت فهرست و توضیح متا */
  summary: string;
  /** یکی دو جمله؛ اولین چیزی که صفحه می‌گه */
  definition: string;
  whenToUse: string[];
  /** هر مورد می‌تونه به کامپوننت جایگزین لینک بده */
  whenNotToUse: { text: string; alt?: string }[];
  /** بخش‌ها به ترتیب شماره‌های روی نمودار */
  anatomy: { name: string; note?: string }[];
  variants: { name: string; when: string }[];
  states: StateSpec[];
  behavior: string[];
  a11y: {
    /** نقش ARIA یا عنصر HTML بومی */
    role: string;
    keyboard: { keys: string; action: string }[];
    notes: string[];
  };
  writing: string[];
  rtl: string[];
  mistakes: string[];
  material: SystemRef;
  fluent: SystemRef;
  related: string[];
  /** ایده‌های طراحی؛ داده‌اش توی ideas.ts با slug وصل می‌شه */
  ideas?: ComponentIdea[];
}

export interface Category {
  id: CategoryId;
  title: string;
  en: string;
  intro: string;
}
