import { cn } from "./styles";

export type Tone = "neutral" | "violet" | "ok" | "warn" | "danger" | "info";

const TONE: Record<Tone, string> = {
  neutral: "var(--ink-4)",
  violet: "var(--violet)",
  ok: "var(--ok)",
  warn: "var(--warn)",
  danger: "var(--danger)",
  info: "var(--info)",
};

export function toneVar(tone: Tone) {
  return TONE[tone];
}

/** برچسب وضعیت؛ رنگ فقط تأکیده و متن همیشه خودش معنی رو می‌رسونه */
export function Badge({
  tone = "neutral",
  dot = false,
  className,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const c = TONE[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-body text-[11px] font-medium leading-5 whitespace-nowrap",
        className,
      )}
      style={{
        color: c,
        backgroundColor: `color-mix(in srgb, ${c} 11%, transparent)`,
        borderColor: `color-mix(in srgb, ${c} 28%, transparent)`,
      }}
    >
      {dot && <span className="size-1.5 rounded-full" style={{ backgroundColor: c }} aria-hidden />}
      {children}
    </span>
  );
}
