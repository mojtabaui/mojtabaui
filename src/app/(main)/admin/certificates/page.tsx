import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Prisma, type CertTrack } from "@prisma/client";
import { Award, ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DeleteCertificateButton from "@/components/admin/DeleteCertificateButton";
import CertificateStartDate from "@/components/admin/CertificateStartDate";
import CertificateIssueDate from "@/components/admin/CertificateIssueDate";
import { COHORT_INFO, resolveCohort } from "@/lib/quadcamp";
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  Page,
  PageHeader,
  TableWrap,
  Toolbar,
  buttonClass,
  cn,
  field,
  focusRing,
  table,
  td,
  th,
  tr,
  type Tone,
} from "@/components/admin/ui";
import { toPersianDigits } from "@/lib/persian-months";

const PER_PAGE = 50;

const TRACK_LABEL: Record<CertTrack, string> = {
  UI: "رابط کاربری",
  UX: "تجربه کاربری",
  QC: "کوادکمپ",
  MENTOR: "منتور",
  RT: "روبوتایپ",
};

const TRACK_TONE: Record<CertTrack, Tone> = {
  UI: "violet",
  UX: "ok",
  QC: "info",
  MENTOR: "warn",
  RT: "neutral",
};

interface Props {
  searchParams: Promise<{
    q?: string;
    track?: string;
    year?: string;
    page?: string;
  }>;
}

/** ارقام فارسی/عربی رو به لاتین تبدیل می‌کنه تا جست‌وجوی سال با هر کیبوردی کار کنه */
function toLatinDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export default async function CertificatesPage({ searchParams }: Props) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const track = ["UI", "UX", "QC", "MENTOR", "RT"].includes(sp.track ?? "") ? (sp.track as CertTrack) : null;
  const year = toLatinDigits(sp.year ?? "").trim();
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);

  const where: Prisma.CertificateWhereInput = {};
  if (q) {
    where.OR = [
      { studentName: { contains: q, mode: "insensitive" } },
      { code: { contains: q, mode: "insensitive" } },
    ];
  }
  if (track) where.track = track;
  if (year) where.year = year;

  const [total, certs, allCount] = await Promise.all([
    prisma.certificate.count({ where }),
    prisma.certificate.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PER_PAGE,
      take: PER_PAGE,
    }),
    prisma.certificate.count(),
  ]);

  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const isFiltered = Boolean(q || track || year);

  /** لینک صفحه‌بندی که فیلترهای فعلی رو نگه می‌داره */
  function pageHref(p: number) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (track) params.set("track", track);
    if (year) params.set("year", year);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `/admin/certificates?${qs}` : "/admin/certificates";
  }

  return (
    <Page width="default">
      <PageHeader
        title="گواهی‌ها"
        icon={Award}
        accent="var(--ok)"
        meta={
          isFiltered ? (
            <>
              <span className="text-[var(--ink)]">{toPersianDigits(total)}</span> نتیجه از{" "}
              {toPersianDigits(allCount)}
            </>
          ) : (
            <>
              <span className="text-[var(--ink)]">{toPersianDigits(allCount)}</span> گواهی
            </>
          )
        }
        description="تاریخ شروع، اتمام و صدور همین‌جا توی جدول قابل اصلاحه؛ کلیک کن، بنویس، برو بیرون. تاریخ‌ها میلادی‌ان چون سند انگلیسیه."
        actions={
          <ButtonLink href="/admin#issue" icon={Plus} variant="primary">
            صدور گواهی
          </ButtonLink>
        }
      />

      {/* ── فیلتر ── */}
      <Toolbar>
        <form
          method="GET"
          action="/admin/certificates"
          className="grid grid-cols-1 sm:grid-cols-[1fr_11rem_7rem_auto] gap-2.5"
        >
          <div className="relative">
            <Search
              size={15}
              aria-hidden
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-4)] pointer-events-none"
            />
            <input
              type="search"
              name="q"
              defaultValue={q}
              aria-label="نام دانشجو یا کد گواهی"
              placeholder="نام دانشجو یا کد گواهی"
              className={`${field} pr-9`}
            />
          </div>

          <select name="track" defaultValue={track ?? ""} aria-label="دوره" className={field}>
            <option value="">همهٔ دوره‌ها</option>
            <option value="UI">رابط کاربری</option>
            <option value="UX">تجربه کاربری</option>
            <option value="QC">کوادکمپ</option>
            <option value="MENTOR">منتور</option>
            <option value="RT">روبوتایپ</option>
          </select>

          <input
            type="text"
            name="year"
            inputMode="numeric"
            dir="ltr"
            defaultValue={year}
            aria-label="سال"
            placeholder="سال"
            className={`${field} text-center`}
          />

          <div className="flex items-center gap-2">
            <Button type="submit" variant="primary" icon={Search}>
              جست‌وجو
            </Button>
            {isFiltered && (
              <ButtonLink href="/admin/certificates" variant="ghost">
                پاک کردن
              </ButtonLink>
            )}
          </div>
        </form>
      </Toolbar>

      {/* ── جدول ── */}
      <Card>
        {certs.length === 0 ? (
          <EmptyState
            icon={Award}
            title={isFiltered ? "چیزی با این فیلترها پیدا نشد" : "هنوز گواهی‌ای صادر نشده"}
            action={
              isFiltered ? (
                <ButtonLink href="/admin/certificates" variant="secondary" size="sm">
                  پاک کردن فیلترها
                </ButtonLink>
              ) : undefined
            }
          />
        ) : (
          <TableWrap sticky>
            <table className={`${table} min-w-[820px]`}>
              <thead>
                <tr>
                  <th className={th}>دانشجو</th>
                  <th className={th}>دوره</th>
                  <th className={`${th} !text-center`}>شروع</th>
                  <th className={`${th} !text-center`}>اتمام</th>
                  <th className={`${th} !text-center`}>صدور</th>
                  <th className={th}>کد</th>
                  <th className={`${th} w-12`}>
                    <span className="sr-only">حذف</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {certs.map((cert) => (
                  <tr key={cert.id} className={tr}>
                    <td className={td}>
                      <span className="block font-medium text-[var(--ink)] truncate max-w-[16rem]">
                        {cert.studentName}
                      </span>
                      <span className="block text-xs text-[var(--ink-4)] mt-0.5">
                        {cert.track === "QC"
                          ? COHORT_INFO[resolveCohort(cert.year, cert.startDate)].fa
                          : cert.year
                            ? `سال ${toPersianDigits(cert.year)}`
                            : "—"}
                      </span>
                    </td>
                    <td className={td}>
                      <Badge tone={TRACK_TONE[cert.track]}>{TRACK_LABEL[cert.track]}</Badge>
                    </td>
                    <td className={`${td} text-center`}>
                      <CertificateStartDate id={cert.id} value={cert.startDate} />
                    </td>
                    <td className={`${td} text-center`}>
                      <CertificateStartDate id={cert.id} value={cert.endDate} field="endDate" />
                    </td>
                    <td className={`${td} text-center`}>
                      {/* با تاریخ اتمام، تاریخ صدور دیگه روی سند چاپ نمی‌شه */}
                      {!cert.endDate.trim() ? (
                        <CertificateIssueDate
                          id={cert.id}
                          value={cert.createdAt.toISOString().slice(0, 10)}
                        />
                      ) : (
                        <span
                          className="text-xs text-[var(--ink-faint)]"
                          title="با تاریخ اتمام، تاریخ صدور روی سند چاپ نمی‌شه"
                        >
                          —
                        </span>
                      )}
                    </td>
                    <td className={td}>
                      <a
                        href={`/certificate/${cert.code}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="دیدن گواهی"
                        dir="ltr"
                        className={cn(
                          "inline-flex items-center min-h-8 font-mono text-xs text-[var(--violet)] bg-[var(--page)] border border-[var(--line)] hover:border-[var(--violet)]/60 rounded-md px-2 tracking-wider transition-colors",
                          focusRing,
                        )}
                      >
                        {cert.code}
                      </a>
                    </td>
                    <td className={`${td} text-left`}>
                      <DeleteCertificateButton id={cert.id} name={cert.studentName} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        )}
      </Card>

      {/* ── صفحه‌بندی ── */}
      {pages > 1 && (
        <nav aria-label="صفحه‌بندی" className="flex items-center justify-between gap-4 font-body text-sm">
          {page > 1 ? (
            <Link href={pageHref(page - 1)} className={buttonClass("secondary", "md")}>
              <ChevronRight size={16} aria-hidden />
              قبلی
            </Link>
          ) : (
            <span />
          )}

          <span className="text-[var(--ink-4)]">
            صفحهٔ <span className="text-[var(--ink)]">{toPersianDigits(page)}</span> از{" "}
            {toPersianDigits(pages)}
          </span>

          {page < pages ? (
            <Link href={pageHref(page + 1)} className={buttonClass("secondary", "md")}>
              بعدی
              <ChevronLeft size={16} aria-hidden />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </Page>
  );
}
