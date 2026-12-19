import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Briefcase, ExternalLink, FileText, Inbox, Link2 } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge, Card, EmptyState, List, Page, PageHeader, cn, focusRing } from "@/components/admin/ui";
import { toPersianDigits } from "@/lib/persian-months";

export const dynamic = "force-dynamic";

/** حجم فایل رزومه، برای اینکه معلوم باشه اسکنِ ۳ مگابایتیه یا PDF واقعی */
function humanSize(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${toPersianDigits(mb.toFixed(1))} مگ`;
  return `${toPersianDigits(Math.max(1, Math.round(bytes / 1024)))} کیلو`;
}

const linkCls = cn(
  "inline-flex items-center gap-2 min-h-11 sm:min-h-9 max-w-full rounded-lg border px-3 font-body text-xs transition-colors",
  focusRing,
);

export default async function QuadcampApplicationsPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  const apps = await prisma.quadcampApplication.findMany({
    orderBy: { createdAt: "desc" },
    // resumeData عمداً نیست — چند مگابایت فایل رو برای یک فهرست نمی‌کشیم بالا
    select: {
      id: true,
      fullName: true,
      portfolioUrl: true,
      resumeUrl: true,
      resumeName: true,
      resumeSize: true,
      isRead: true,
      createdAt: true,
    },
  });

  // مثل صندوق ورودی: باز کردنِ همین صفحه یعنی دیدیشون. نشانِ «جدید» فقط
  // برای این بار می‌مونه و دفعهٔ بعد صفحه تمیزه.
  const unread = apps.filter((a) => !a.isRead).length;
  if (unread > 0) {
    await prisma.quadcampApplication.updateMany({
      where: { isRead: false },
      data: { isRead: true },
    });
  }

  return (
    <Page width="narrow">
      <PageHeader
        title="ثبت‌نام‌های کوادکمپ"
        icon={Briefcase}
        accent="var(--info)"
        meta={
          <>
            <span className="text-[var(--ink)]">{toPersianDigits(apps.length)}</span> نفر
            {unread > 0 && (
              <span className="text-[var(--warn)]">
                {" "}
                · {toPersianDigits(unread)} تازه
              </span>
            )}
          </>
        }
        description="پرتفولیو و رزومه‌ای که از فرم mojtabaui.ir/quadcamp اومده. با باز کردن همین صفحه، تازه‌ها دیده‌شده حساب می‌شن."
      />

      <Card>
        {apps.length === 0 ? (
          <EmptyState icon={Inbox} title="هنوز کسی فرم رو پر نکرده" />
        ) : (
          <List>
            {apps.map((app) => (
              <article
                key={app.id}
                className={cn("px-4 sm:px-5 py-4", !app.isRead && "bg-[var(--warn)]/[0.04]")}
              >
                <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="grid place-items-center size-8 rounded-full bg-[var(--info)]/12 text-[var(--info)] font-body text-xs font-bold shrink-0">
                      {app.fullName.trim().charAt(0)}
                    </span>
                    <span className="font-body font-semibold text-[var(--ink)] text-sm">{app.fullName}</span>
                    {!app.isRead && (
                      <Badge tone="warn" dot>
                        جدید
                      </Badge>
                    )}
                  </div>
                  <time className="font-body text-[var(--ink-4)] text-xs">
                    {app.createdAt.toLocaleDateString("fa-IR")}
                  </time>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={app.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className={cn(
                      linkCls,
                      "text-[var(--violet)] border-[var(--violet)]/30 bg-[var(--violet)]/[0.06] hover:bg-[var(--violet)]/12",
                    )}
                  >
                    <Link2 size={13} className="shrink-0" aria-hidden />
                    <span className="truncate max-w-[18rem]">{app.portfolioUrl}</span>
                  </a>

                  {/* رزومه یا فایلِ آپلودشده‌ست یا لینک درایو — گاهی هر دو */}
                  {app.resumeSize > 0 && (
                    <a
                      href={`/api/admin/quadcamp/${app.id}/resume`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        linkCls,
                        "text-[var(--ok)] border-[var(--ok)]/30 bg-[var(--ok)]/[0.06] hover:bg-[var(--ok)]/12",
                      )}
                    >
                      <FileText size={13} className="shrink-0" aria-hidden />
                      <span className="truncate max-w-[12rem]">{app.resumeName || "رزومه"}</span>
                      <span className="text-[var(--ink-4)] shrink-0">({humanSize(app.resumeSize)})</span>
                    </a>
                  )}

                  {app.resumeUrl && (
                    <a
                      href={app.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className={cn(
                        linkCls,
                        "text-[var(--info)] border-[var(--info)]/30 bg-[var(--info)]/[0.06] hover:bg-[var(--info)]/12",
                      )}
                    >
                      <ExternalLink size={13} className="shrink-0" aria-hidden />
                      <span className="truncate max-w-[18rem]">{app.resumeUrl}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </List>
        )}
      </Card>
    </Page>
  );
}
