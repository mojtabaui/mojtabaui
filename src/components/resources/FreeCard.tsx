"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { Download, Lock, Send } from "lucide-react";
import ToolArt, { type ToolArtKey } from "@/components/tools/ToolArt";
import type { FreeResource } from "@/lib/mock-data";

const CARD =
  "group flex flex-col rounded-3xl bg-white border border-[#e8e2d9] p-3 hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";

/** منابعی که عکس ندارن با تصویرسازیِ نوع‌شون نشون داده می‌شن */
const freeArt = (r: FreeResource): ToolArtKey =>
  r.icon === "book" ? "book" : r.type === "voice" || r.meta.includes("ویس") ? "voice" : r.type === "course" ? "video" : "book";

export default function FreeCard({ item }: { item: FreeResource }) {
  // ورود سمت کلاینت خونده می‌شه تا خودِ صفحه ایستا بمونه
  const loggedIn = useSession().status === "authenticated";
  // فایل‌های واقعیِ روی سایت با / شروع می‌شن و ورود می‌خوان (نگهبانش توی proxy.ts هست)؛ بقیه لینک تلگرامن
  const isDirect = item.url?.startsWith("/") ?? false;
  const locked = isDirect && !loggedIn;
  const href = locked ? `/auth/register?callbackUrl=${encodeURIComponent(item.url ?? "/resources")}` : item.url;
  const cta =
    item.cta ?? (item.type === "voice" ? "گوش بده در تلگرام" : item.type === "course" ? "شروع در تلگرام" : "دریافت در تلگرام");

  return (
    <a
      href={href}
      {...(locked ? {} : isDirect ? { download: "" } : { target: "_blank", rel: "noopener noreferrer" })}
      className={CARD}
    >
      {item.image ? (
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F3EEE6]">
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 300px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <ToolArt art={freeArt(item)} />
      )}
      <div className="flex flex-col flex-1 px-3 pt-4 pb-3">
        <span className="font-body text-xs text-[#8a837b] mb-2">{item.meta}</span>
        <h4 className="font-body font-black text-[17px] text-[#1a1714] leading-snug mb-2">{item.title}</h4>
        <p className="font-body text-sm text-[#6b6560] leading-7 line-clamp-3 flex-1">{item.description}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-bold text-[#1a1714]">
          {locked ? (
            <>
              <Lock size={14} aria-hidden /> ثبت‌نام رایگان و دانلود
            </>
          ) : isDirect ? (
            <>
              <Download size={14} aria-hidden /> دانلود رایگان
            </>
          ) : (
            <>
              <Send size={14} aria-hidden /> {cta}
            </>
          )}
        </span>
      </div>
    </a>
  );
}
