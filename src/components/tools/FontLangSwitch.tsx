import Link from "next/link";

const ITEMS = [
  { id: "fa", href: "/tools/persian-fonts", label: "فونت فارسی" },
  { id: "en", href: "/tools/english-fonts", label: "فونت انگلیسی" },
] as const;

/** جابه‌جایی بین تست فونت فارسی و انگلیسی */
export default function FontLangSwitch({ active }: { active: "fa" | "en" }) {
  return (
    <nav aria-label="زبان فونت" className="pt-6 pb-1">
      <div className="inline-flex rounded-full border border-[#e8e2d9] bg-white p-1">
        {ITEMS.map((it) => {
          const on = it.id === active;
          return (
            <Link
              key={it.id}
              href={it.href}
              aria-current={on ? "page" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
                on ? "bg-[#1a1714] text-white font-bold" : "text-[#4a4540] hover:text-[#1a1714]"
              }`}
            >
              {it.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
