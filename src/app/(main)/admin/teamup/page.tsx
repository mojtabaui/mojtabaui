import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Download, Inbox, Users } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  Alert,
  ButtonLink,
  Card,
  Code,
  EmptyState,
  Page,
  PageHeader,
  TableWrap,
  chip,
  table,
  td,
  th,
  tr,
} from "@/components/admin/ui";
import { toPersianDigits } from "@/lib/persian-months";
import { COLUMNS, toDisplay } from "@/lib/teamup-rows";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ track?: string; mode?: string }> };

export default async function TeamupAdminPage({ searchParams }: Props) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  const sp = await searchParams;
  const track = sp.track === "UI" || sp.track === "UX" ? sp.track : "";
  const mode = sp.mode === "SOLO" || sp.mode === "GROUP" ? sp.mode : "";

  let rows: Awaited<ReturnType<typeof prisma.teamupPreference.findMany>> = [];
  let tableMissing = false;
  try {
    rows = await prisma.teamupPreference.findMany({
      where: { ...(track ? { track } : {}), ...(mode ? { mode } : {}) },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    // جدول تا وقتی prisma db push نخورده وجود نداره
    tableMissing = true;
  }

  const qs = (t: string, m: string) => {
    const p = new URLSearchParams();
    if (t) p.set("track", t);
    if (m) p.set("mode", m);
    const s = p.toString();
    return s ? `?${s}` : "";
  };

  const display = rows.map((r) => ({ id: r.id, ...toDisplay(r) }));
  const groupCount = rows.filter((r) => r.mode === "GROUP").length;

  return (
    <Page width="wide">
      <PageHeader
        title="پروژه تکی یا گروهی"
        icon={Users}
        accent="var(--info)"
        meta={
          <>
            <span className="text-[var(--ink)]">{toPersianDigits(rows.length)}</span> نفر ·{" "}
            {toPersianDigits(groupCount)} گروهی
          </>
        }
        description={
          <>
            پاسخ فرم‌های{" "}
            <span dir="ltr" className="font-mono text-xs">
              /teamup/ui
            </span>{" "}
            و{" "}
            <span dir="ltr" className="font-mono text-xs">
              /teamup/ux
            </span>
            . خروجی اکسل همین فیلترِ فعلی رو می‌گیره.
          </>
        }
        actions={
          <ButtonLink href={`/api/admin/teamup/export${qs(track, mode)}`} variant="primary" icon={Download}>
            خروجی اکسل
          </ButtonLink>
        }
      />

      <nav aria-label="فیلتر" className="flex items-center gap-2 flex-wrap">
        <Link href={`/admin/teamup${qs("", mode)}`} className={chip(!track)} aria-current={!track ? "true" : undefined}>
          همهٔ مسیرها
        </Link>
        <Link href={`/admin/teamup${qs("UI", mode)}`} className={chip(track === "UI")} aria-current={track === "UI" ? "true" : undefined}>
          رابط کاربری
        </Link>
        <Link href={`/admin/teamup${qs("UX", mode)}`} className={chip(track === "UX")} aria-current={track === "UX" ? "true" : undefined}>
          تجربه کاربری
        </Link>
        <span aria-hidden className="w-px h-6 bg-[var(--line-strong)]/50 mx-1" />
        <Link href={`/admin/teamup${qs(track, "")}`} className={chip(!mode)} aria-current={!mode ? "true" : undefined}>
          تکی و گروهی
        </Link>
        <Link href={`/admin/teamup${qs(track, "GROUP")}`} className={chip(mode === "GROUP")} aria-current={mode === "GROUP" ? "true" : undefined}>
          گروهی
        </Link>
        <Link href={`/admin/teamup${qs(track, "SOLO")}`} className={chip(mode === "SOLO")} aria-current={mode === "SOLO" ? "true" : undefined}>
          تکی
        </Link>
      </nav>

      {tableMissing ? (
        <Alert tone="warn" title="جدول این فرم هنوز توی دیتابیس ساخته نشده">
          <Code>npx prisma db push</Code>
        </Alert>
      ) : (
        <Card>
          {display.length === 0 ? (
            <EmptyState icon={Inbox} title="هنوز کسی فرم رو پر نکرده" />
          ) : (
            <TableWrap sticky>
              <table className={table}>
                <thead>
                  <tr>
                    {COLUMNS.map((c) => (
                      <th key={c.key} className={th}>
                        {c.header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {display.map((r) => (
                    <tr key={r.id} className={`${tr} align-top`}>
                      {COLUMNS.map((c) => {
                        const v = r[c.key];
                        const text = v instanceof Date ? v.toLocaleDateString("fa-IR") : String(v ?? "");
                        return (
                          <td
                            key={c.key}
                            dir={c.key === "contact" ? "ltr" : undefined}
                            className={`${td} align-top leading-6 ${
                              c.key === "fullName"
                                ? "whitespace-nowrap font-medium text-sm text-[var(--ink)]"
                                : "min-w-[8rem] text-xs text-[var(--ink-2)]"
                            }`}
                          >
                            {text || <span className="text-[var(--ink-faint)]">—</span>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
          )}
        </Card>
      )}
    </Page>
  );
}
