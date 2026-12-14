/** ی و ک عربی، نیم‌فاصله و فاصله و خط تیره نباید جست‌وجو رو خراب کنن */
export function normalizeQuery(s: string) {
  return s
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ۀة]/g, "ه")
    .replace(/\u0654/g, "")
    .replace(/[\u200c\s\-_/()]+/g, "");
}
