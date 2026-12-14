/**
 * «Enter یا Space» → دو کلید با قاب و «یا» به‌صورت متن. کلیدها همیشه
 * چپ‌به‌راست‌ان، ترکیب Alt + ↓ هم یک تکه می‌مونه.
 */
const KEY = /([A-Za-z]+(?: (?=[A-Z])[A-Za-z]+)*(?:\s*\+\s*(?:[A-Za-z]+|[↑↓←→]))*|[↑↓←→])/g;

export default function Keys({ value }: { value: string }) {
  const parts = value.split(KEY).filter((p) => p !== "");
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {parts.map((p, i) =>
        /^[A-Za-z↑↓←→]/.test(p) ? (
          <kbd
            key={i}
            dir="ltr"
            className="inline-flex items-center min-w-7 justify-center h-7 px-2 rounded-lg border border-[#cfc7bc] border-b-2 bg-white font-display text-xs font-bold text-[#1a1714] whitespace-nowrap"
          >
            {p.trim()}
          </kbd>
        ) : (
          <span key={i} className="text-[#a09990] text-sm">
            {p.trim()}
          </span>
        ),
      )}
    </span>
  );
}
