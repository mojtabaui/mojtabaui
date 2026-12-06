import { Fragment } from "react";

/**
 * نشونه‌گذاری اسلایدها: *قرمز*  {1|هایلایت}  [جای خالی]  \n
 * همون متن اسلاید، این‌جا خواناتر برای گوشی.
 */
const HL = ["", "bg-rose-100", "bg-amber-100", "bg-yellow-100", "bg-emerald-100", "bg-violet-100"];

export function Rich({ text }: { text?: string }) {
  if (!text) return null;
  const parts = String(text).split(/(\{[1-5]\|[^}]*\}|\*[^*]+\*|\[[^\]]+\]|\n)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (!p) return null;
        if (p === "\n") return <br key={i} />;
        let m = p.match(/^\{([1-5])\|([^}]*)\}$/);
        if (m) return <mark key={i} className={`${HL[+m[1]]} rounded px-1 text-inherit`}>{m[2]}</mark>;
        m = p.match(/^\*([^*]+)\*$/);
        if (m) return <b key={i} className="text-[#d63a2a]">{m[1]}</b>;
        m = p.match(/^\[([^\]]+)\]$/);
        if (m) return <span key={i} className="mx-0.5 rounded border-b-2 border-dashed border-[#d63a2a] bg-[#d63a2a]/5 px-1 text-[#b02a1d]">{m[1]}</span>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

/** متن قابل کپی: نشونه‌ها پاک، جای خالی‌ها با کروشه می‌مونن */
export const plain = (t?: string) =>
  String(t ?? "")
    .replace(/\{[1-5]\|([^}]*)\}/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1");
