/**
 * خروجی سند برای ابزارهای قرارداد و بریف: فایل Word قابل ویرایش و چاپ/PDF.
 * فایل Word در واقع HTML با نوع application/msword است؛ Word و LibreOffice
 * بازش می‌کنن و راست‌به‌چپ و جدول‌ها سالم می‌مونن.
 */

const DOC_CSS = `
  body { font-family: Vazirmatn, Tahoma, "B Nazanin", sans-serif; direction: rtl; text-align: right; color: #1a1714; line-height: 1.9; font-size: 12pt; }
  h1 { font-size: 18pt; text-align: center; margin: 0 0 4pt; }
  h2 { font-size: 13pt; margin: 16pt 0 4pt; }
  p, li { margin: 0 0 4pt; }
  table { border-collapse: collapse; width: 100%; margin: 6pt 0; }
  td, th { border: 1px solid #bbb; padding: 4pt 6pt; vertical-align: top; text-align: right; }
  .muted { color: #6b6560; font-size: 10pt; }
  .center { text-align: center; }
`;

export function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** یک سند HTML کامل که هم برای Word و هم برای پنجرهٔ چاپ کار می‌کنه */
export function wrapDocument(title: string, bodyHtml: string) {
  return `<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>${DOC_CSS}</style></head><body>${bodyHtml}</body></html>`;
}

function save(blob: Blob, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function downloadWord(title: string, bodyHtml: string, filename: string) {
  // BOM برای اینکه Word حروف فارسی رو درست بخونه
  save(new Blob(["﻿", wrapDocument(title, bodyHtml)], { type: "application/msword" }), filename);
}

export function downloadText(text: string, filename: string) {
  save(new Blob(["﻿", text], { type: "text/plain;charset=utf-8" }), filename);
}

/**
 * چاپ یا «ذخیره به PDF». سند رو در یک iframe پنهان می‌سازه تا منو و فوتر سایت
 * در خروجی نیاد.
 */
export function printDocument(title: string, bodyHtml: string) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;width:0;height:0;border:0;inset-inline-start:-9999px";
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  const win = frame.contentWindow;
  if (!doc || !win) return;
  doc.open();
  doc.write(wrapDocument(title, bodyHtml));
  doc.close();
  // تعریف فونت‌های سایت (next/font) در head صفحهٔ اصلیه؛ برای iframe کپی‌شون می‌کنیم
  document.querySelectorAll('link[rel="stylesheet"], style').forEach((el) => {
    if (el.textContent?.includes("@font-face") || el.tagName === "LINK") doc.head.appendChild(el.cloneNode(true));
  });
  // استایل سند بعد از استایل‌های سایت، تا ریست تیل‌ویند تیترها رو صاف نکنه
  const own = doc.createElement("style");
  own.textContent = `${DOC_CSS} @page { size: A4; margin: 18mm 16mm; } body { font-family: ${getComputedStyle(document.body).fontFamily}; background: #fff; padding: 0; }`;
  doc.head.appendChild(own);
  const go = () => {
    win.focus();
    win.print();
    setTimeout(() => frame.remove(), 1500);
  };
  // صبر برای فونت تا متن فارسی با فونت سایت چاپ بشه
  if (doc.fonts?.ready) doc.fonts.ready.then(() => setTimeout(go, 50));
  else setTimeout(go, 300);
}
