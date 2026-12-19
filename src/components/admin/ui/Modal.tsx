"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { IconButton } from "./Button";

/**
 * پنجرهٔ فرم‌های «افزودن …».
 *
 * از <dialog> بومی استفاده می‌شه: فوکوس داخلش می‌مونه، Esc می‌بنده و
 * صفحهٔ پشتش غیرفعال می‌شه. چون توی همون درخت DOM می‌مونه، توکن‌های
 * رنگ .panel بهش می‌رسن.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
  size?: "md" | "lg";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // کلیک روی پس‌زمینه (خود dialog، نه محتوا) می‌بنده
        if (e.target === e.currentTarget) onClose();
      }}
      className={`m-auto w-[calc(100%-1.5rem)] ${
        size === "lg" ? "max-w-2xl" : "max-w-lg"
      } max-h-[calc(100dvh-2rem)] rounded-2xl border border-[var(--line)] bg-[var(--card)] p-0 text-[var(--ink)] shadow-2xl backdrop:bg-[#1a1714]/55 backdrop:backdrop-blur-[2px]`}
    >
      {open && (
        <div className="flex flex-col max-h-[calc(100dvh-2rem)]">
          <header className="flex items-start justify-between gap-3 px-5 py-4 border-b border-[var(--line)]">
            <div className="min-w-0">
              <h2 id={titleId} className="font-body font-semibold text-base text-[var(--ink)]">
                {title}
              </h2>
              {description && (
                <p className="font-body text-xs text-[var(--ink-4)] mt-1 leading-6">{description}</p>
              )}
            </div>
            <IconButton icon={X} label="بستن" onClick={onClose} className="-m-1.5" />
          </header>
          <div className="overflow-y-auto overscroll-contain px-5 py-5">{children}</div>
        </div>
      )}
    </dialog>
  );
}
