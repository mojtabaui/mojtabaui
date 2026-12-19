"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import CampaignForm, { type CampaignCourseOption } from "@/components/admin/CampaignForm";
import { campaignPhase, formatTehran, type CampaignInfo } from "@/lib/campaign";
import { toPersianDigits } from "@/lib/persian-months";
import { Badge, IconButton, type Tone } from "@/components/admin/ui";

const PHASE: Record<string, { label: string; tone: Tone }> = {
  upcoming: { label: "در انتظار شروع", tone: "info" },
  live: { label: "در جریان", tone: "ok" },
  ended: { label: "تمام‌شده", tone: "neutral" },
};

export default function CampaignRow({
  campaign,
  courses,
  now,
}: {
  campaign: CampaignInfo;
  courses: CampaignCourseOption[];
  now: number;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);

  const phase = campaignPhase(campaign, now);
  const p: { label: string; tone: Tone } = campaign.active
    ? PHASE[phase]
    : { label: "خاموش", tone: "neutral" };
  const discounted = courses.filter((c) => campaign.prices[c.id]);

  async function toggle() {
    setBusy(true);
    await fetch(`/api/admin/campaigns/${campaign.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !campaign.active }),
    }).catch(() => null);
    router.refresh();
    setBusy(false);
  }

  async function remove() {
    if (!confirm(`کمپین «${campaign.title}» حذف بشه؟`)) return;
    setBusy(true);
    await fetch(`/api/admin/campaigns/${campaign.id}`, { method: "DELETE" }).catch(() => null);
    router.refresh();
    setBusy(false);
  }

  if (editing) {
    return (
      <div className="px-4 sm:px-5 py-5 bg-[var(--card-raised)]/50">
        <p className="font-body text-xs font-medium text-[var(--ink-3)] mb-4">
          ویرایش «{campaign.title}»
        </p>
        <CampaignForm courses={courses} initial={campaign} onDone={() => setEditing(false)} />
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-5 py-4 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap mb-1">
          <span className="font-body font-semibold text-[var(--ink)] text-sm">{campaign.title}</span>
          <Badge tone={p.tone} dot>
            {p.label}
          </Badge>
        </div>
        {campaign.subtitle && (
          <p className="font-body text-xs text-[var(--ink-3)] mb-1">{campaign.subtitle}</p>
        )}
        <p className="font-body text-xs text-[var(--ink-4)] leading-6">
          از {formatTehran(campaign.startsAt)}
          <br />
          تا {formatTehran(campaign.endsAt)}
        </p>
        <p className="font-body text-xs text-[var(--ink-4)] mt-1">
          {discounted.length === 0
            ? "هیچ دوره‌ای قیمت کمپینی نداره"
            : discounted
                .map((c) => {
                  const pct = Math.round((1 - campaign.prices[c.id] / c.price) * 100);
                  return `${c.title} ${toPersianDigits(pct)}٪`;
                })
                .join(" · ")}
        </p>
        {campaign.seats && (
          <p className="font-body text-xs text-[var(--ink-4)] mt-1">
            ظرفیت روبوتایپ: {toPersianDigits(campaign.seats.taken)} از{" "}
            {toPersianDigits(campaign.seats.cap)} نفر
            {campaign.seats.taken >= campaign.seats.cap && " — تکمیل"}
          </p>
        )}
      </div>

      <div className="flex items-center gap-0.5 shrink-0">
        <IconButton
          icon={campaign.active ? Eye : EyeOff}
          onClick={toggle}
          disabled={busy}
          label={campaign.active ? "خاموش کردن کمپین" : "روشن کردن کمپین"}
        />
        <IconButton
          icon={Pencil}
          onClick={() => setEditing(true)}
          disabled={busy}
          label="ویرایش کمپین"
        />
        <IconButton icon={Trash2} onClick={remove} disabled={busy} label="حذف کمپین" tone="danger" />
      </div>
    </div>
  );
}
