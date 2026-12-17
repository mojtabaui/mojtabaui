"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Check, Loader2, UserRound } from "lucide-react";
import type { AvatarId } from "@/lib/avatars";
import type { Lang } from "@/lib/i18n";

const T = {
  fa: {
    avatar: "آواتار",
    avatarHint: "یکی رو انتخاب کن؛ کنار اسمت توی سایت نشون داده می‌شه.",
    name: "اسم",
    identity: "ایمیل یا شماره",
    identityHint: "برای ورود استفاده می‌شه و فعلاً قابل تغییر نیست.",
    save: "ذخیرهٔ پروفایل",
    saved: "ذخیره شد",
    nameError: "اسم باید بین ۲ تا ۶۰ حرف باشه.",
    error: "ذخیره نشد. دوباره امتحان کن.",
    pick: (n: number) => `آواتار ${n}`,
  },
  en: {
    avatar: "Avatar",
    avatarHint: "Pick one; it shows next to your name across the site.",
    name: "Name",
    identity: "Email or phone",
    identityHint: "Used to sign in; it can't be changed for now.",
    save: "Save profile",
    saved: "Saved",
    nameError: "Name must be 2 to 60 characters.",
    error: "Couldn't save. Try again.",
    pick: (n: number) => `Avatar ${n}`,
  },
} as const;

export default function ProfileForm({
  lang,
  initialName,
  initialAvatar,
  identity,
}: {
  lang: Lang;
  initialName: string;
  initialAvatar: AvatarId;
  identity: string;
}) {
  const t = T[lang];
  const router = useRouter();
  const { update } = useSession();
  const [name, setName] = useState(initialName);
  const [avatar] = useState<AvatarId>(initialAvatar);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const clean = name.trim();
    if (clean.length < 2 || clean.length > 60) {
      setError(t.nameError);
      return;
    }
    setError("");
    setState("saving");
    const res = await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: clean, avatar }),
    }).catch(() => null);
    if (!res?.ok) {
      setState("error");
      setError(t.error);
      return;
    }
    setState("saved");
    // اسم توی توکن هم به‌روز بشه تا نوار بالا درست نشونش بده
    await update?.({ name: clean, avatar }).catch(() => {});
    router.refresh();
  }

  return (
    <form onSubmit={save} className="bg-white border border-[#e8e2d9] rounded-2xl p-5 sm:p-7 space-y-8">
      <div>
        <div className="flex items-center gap-5">
          <span className="w-16 h-16 rounded-2xl shrink-0 border border-[#e8e2d9] bg-[#FAF6F1] text-[#6b6560] flex items-center justify-center"><UserRound size={26} aria-hidden /></span>
          <div className="min-w-0">
            <div className="font-body font-bold text-lg text-[#1a1714] truncate">{name.trim() || initialName}</div>
            <div className="font-body text-sm text-[#a09990] truncate" dir="ltr">
              {identity}
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="pf-name" className="block font-body text-sm font-semibold text-[#1a1714] mb-2">
            {t.name}
          </label>
          <input
            id="pf-name"
            value={name}
            autoComplete="name"
            onChange={(e) => {
              setName(e.target.value);
              setState("idle");
            }}
            className="w-full rounded-xl border border-[#e8e2d9] bg-[#FAF6F1] px-4 py-3 font-body text-[15px] text-[#1a1714] focus:outline-none focus:border-[#7c5cfc] focus:bg-white transition-colors"
          />
        </div>
        <div>
          <label htmlFor="pf-id" className="block font-body text-sm font-semibold text-[#1a1714] mb-2">
            {t.identity}
          </label>
          <input
            id="pf-id"
            value={identity}
            readOnly
            dir="ltr"
            aria-describedby="pf-id-hint"
            className="w-full rounded-xl border border-[#e8e2d9] bg-[#f3efe8] px-4 py-3 font-body text-[15px] text-[#8a837b] text-start"
          />
          <p id="pf-id-hint" className="font-body text-xs text-[#a09990] mt-2">
            {t.identityHint}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "saving"}
          className="inline-flex items-center gap-2 bg-[#1a1714] hover:bg-[#2d2926] disabled:opacity-60 text-white font-body text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          {state === "saving" && <Loader2 size={15} className="animate-spin" aria-hidden />}
          {t.save}
        </button>
        <p role="status" className="font-body text-sm">
          {state === "saved" && (
            <span className="inline-flex items-center gap-1.5 text-emerald-600">
              <Check size={15} aria-hidden /> {t.saved}
            </span>
          )}
          {error && <span className="text-rose-600">{error}</span>}
        </p>
      </div>
    </form>
  );
}
