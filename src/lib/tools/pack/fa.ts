/** کمکی‌های عدد فارسی برای ابزارهای کوچک */

const FA = "۰۱۲۳۴۵۶۷۸۹";

/** فقط رقم‌ها فارسی می‌شن */
export const faDigits = (v: number | string) => String(v).replace(/\d/g, (d) => FA[+d]);

/** عدد برای متن فارسی: رقم فارسی و ممیز فارسی */
export const faNum = (v: number | string) => faDigits(v).replace(/\./g, "٫");

/** عدد تا حداکثر n رقم اعشار، بدون صفرهای اضافه */
export const trim = (n: number, digits = 2) => String(Number(n.toFixed(digits)));

/** جداکنندهٔ هزارگان؛ برای فارسی «٬» و برای لاتین «,» */
export const thousands = (n: number, persian: boolean) => {
  const s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, persian ? "٬" : ",");
  return persian ? faDigits(s) : s;
};

/** کلاس مشترک چیپ‌های انتخابی */
export const chip = (active: boolean) =>
  `px-3.5 py-2 rounded-full text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
    active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
  }`;

/** کلاس مشترک فیلدهای عددی و متنی */
export const field =
  "w-full min-w-0 rounded-xl border border-[#e8e2d9] bg-white px-3 h-11 text-[#1a1714] focus:outline-none focus:border-[#1a1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
