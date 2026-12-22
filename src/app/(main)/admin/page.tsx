import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseSubscriber } from "@/lib/waitlist";
import CertificateForm from "@/components/admin/CertificateForm";
import DeleteCertificateButton from "@/components/admin/DeleteCertificateButton";
import CopyButton from "@/components/admin/CopyButton";
import {
  Badge,
  ButtonLink,
  Card,
  CardHeader,
  EmptyState,
  List,
  Page,
  PageHeader,
  ScrollArea,
  StatCard,
  StatGrid,
  cn,
  focusRing,
} from "@/components/admin/ui";
import { toPersianDigits } from "@/lib/persian-months";
import {
  Award,
  BellRing,
  BookOpen,
  Briefcase,
  GraduationCap,
  KeyRound,
  Lightbulb,
  Link2,
  Mail,
  Phone,
  Users,
  type LucideIcon,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  const [
    userCount,
    courseCount,
    certCount,
    subscriberCount,
    studentCount,
    studentsWithTopic,
    topicCount,
    unreadCount,
    quadcampCount,
    quadcampNew,
    messages,
    recentCerts,
    subscribers,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.course.count(),
    prisma.certificate.count(),
    prisma.discountSubscriber.count(),
    prisma.studentProject.count(),
    prisma.studentProject.count({ where: { NOT: { topic: "" } } }),
    prisma.projectTopic.count({ where: { active: true } }),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.quadcampApplication.count(),
    prisma.quadcampApplication.count({ where: { isRead: false } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.certificate.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.discountSubscriber.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
  ]);

  const fa = (n: number) => toPersianDigits(String(n));
  const topicPct = studentCount ? Math.round((studentsWithTopic / studentCount) * 100) : 0;

  const trackLabel = (t: string) =>
    t === "UI" ? "رابط کاربری" : t === "UX" ? "تجربه کاربری" : "کوادکمپ";

  const today = new Date().toLocaleDateString("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Page width="default">
      <PageHeader
        eyebrow={today}
        title="داشبورد"
        description="نمای کلی سایت، کارهای در جریان و آخرین پیام‌ها."
        actions={
          <>
            <ButtonLink href="/admin/licenses" icon={KeyRound} variant="secondary">
              لایسنس تازه
            </ButtonLink>
            <ButtonLink href="#issue" icon={Award} variant="primary">
              صدور گواهی
            </ButtonLink>
          </>
        }
      />

      {/* ── آمار ── */}
      <StatGrid>
        <StatCard label="کاربران" value={fa(userCount)} icon={Users} tone="var(--info)" />
        <StatCard label="دوره‌ها" value={fa(courseCount)} icon={BookOpen} tone="var(--violet)" />
        <StatCard
          label="گواهینامه‌ها"
          value={fa(certCount)}
          icon={Award}
          tone="var(--ok)"
          href="/admin/certificates"
          sub="دیدن و جست‌وجو ←"
        />
        <StatCard
          label="مشترکین تخفیف"
          value={fa(subscriberCount)}
          icon={BellRing}
          tone="var(--warn)"
          href="#subscribers"
          sub="شماره‌ها پایین صفحه"
        />
      </StatGrid>

      {/* ── کارهای در جریان ── */}
      <section aria-labelledby="queue" className="space-y-3">
        <h2 id="queue" className="font-body font-semibold text-sm text-[var(--ink-2)]">
          کارهای در جریان
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          <QueueTile
            href="/admin/students"
            icon={GraduationCap}
            tone="var(--violet)"
            title="موضوع پروژهٔ آفلاین‌ها"
            value={`${fa(studentsWithTopic)} از ${fa(studentCount)}`}
            note="موضوعشون رو ثبت کرده‌اند"
            progress={topicPct}
          />
          <QueueTile
            href="/admin/quadcamp"
            icon={Briefcase}
            tone="var(--info)"
            title="ثبت‌نام کوادکمپ"
            value={`${fa(quadcampCount)} نفر`}
            note={quadcampNew > 0 ? undefined : "همه دیده شده"}
            badge={quadcampNew > 0 ? `${fa(quadcampNew)} تازه` : undefined}
          />
          <QueueTile
            href="#messages"
            icon={Mail}
            tone="var(--danger)"
            title="پیام‌های تماس"
            value={`${fa(messages.length)} پیام`}
            note={unreadCount > 0 ? undefined : "پیام خوانده‌نشده‌ای نیست"}
            badge={unreadCount > 0 ? `${fa(unreadCount)} خوانده‌نشده` : undefined}
          />
          <QueueTile
            href="/admin/topics"
            icon={Lightbulb}
            tone="var(--warn)"
            title="موضوع‌های پیشنهادی"
            value={`${fa(topicCount)} فعال`}
            note="فهرست فرم ثبت موضوع"
          />
        </div>

        <div className="flex items-center gap-3 flex-wrap bg-[var(--card)] border border-[var(--line)] rounded-xl px-4 py-2.5">
          <Link2 size={15} className="text-[var(--ok)] shrink-0" aria-hidden />
          <p className="font-body text-xs text-[var(--ink-3)] flex-1 min-w-[12rem] leading-6">
            لینک فرم ثبت موضوع برای کانال:{" "}
            <a
              href="/project"
              target="_blank"
              rel="noopener"
              dir="ltr"
              className={cn("font-mono text-[var(--ink)] hover:text-[var(--violet)] rounded", focusRing)}
            >
              mojtabaui.ir/project
            </a>
          </p>
          <CopyButton value="https://mojtabaui.ir/project" label="کپی لینک فرم" />
        </div>
      </section>

      {/* ── گواهی‌ها ── */}
      <div id="issue" className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5 items-start scroll-mt-20">
        <div className="lg:col-span-3">
          <CertificateForm />
        </div>

        <Card className="lg:col-span-2">
          <CardHeader
            title="گواهی‌های اخیر"
            icon={Award}
            accent="var(--ok)"
            href="/admin/certificates"
            hrefLabel={`همه (${fa(certCount)})`}
          />
          {recentCerts.length === 0 ? (
            <EmptyState icon={Award} title="هنوز گواهی‌ای صادر نشده" compact />
          ) : (
            <List>
              {recentCerts.map((cert) => (
                <div key={cert.id} className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-body text-[var(--ink)] text-sm font-medium truncate">
                      {cert.studentName}
                    </p>
                    <p className="font-body text-[var(--ink-4)] text-xs mt-0.5">
                      {trackLabel(cert.track)}
                      {cert.year ? ` · سال ${toPersianDigits(String(cert.year))}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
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
                    <DeleteCertificateButton id={cert.id} name={cert.studentName} />
                  </div>
                </div>
              ))}
            </List>
          )}
        </Card>
      </div>

      {/* ── پیام‌ها و مشترکین ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5 items-start">
        <Card id="messages" className="lg:col-span-3 scroll-mt-20">
          <CardHeader
            title="پیام‌های تماس"
            icon={Mail}
            accent="var(--info)"
            meta={
              unreadCount > 0 ? (
                <Badge tone="warn" dot>
                  {fa(unreadCount)} خوانده‌نشده
                </Badge>
              ) : (
                `${fa(messages.length)} پیام`
              )
            }
          />
          {messages.length === 0 ? (
            <EmptyState icon={Mail} title="هنوز پیامی نیومده" />
          ) : (
            <ScrollArea max="36rem">
              <List>
                {messages.map((msg) => (
                  <article key={msg.id} className="px-4 sm:px-5 py-4">
                    <div className="flex items-start justify-between gap-3 mb-1.5 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-body font-semibold text-[var(--ink)] text-sm">
                          {msg.name}
                        </span>
                        {!msg.isRead && <Badge tone="warn">جدید</Badge>}
                      </div>
                      <time className="font-body text-[var(--ink-4)] text-xs">
                        {msg.createdAt.toLocaleDateString("fa-IR")}
                      </time>
                    </div>

                    <div className="flex items-center gap-x-4 gap-y-1 mb-2.5 flex-wrap">
                      <a
                        href={`mailto:${msg.email}`}
                        dir="ltr"
                        className="flex items-center gap-1.5 font-body text-[var(--ink-3)] hover:text-[var(--violet)] text-xs transition-colors"
                      >
                        <Mail size={12} aria-hidden />
                        {msg.email}
                      </a>
                      {msg.phone && (
                        <a
                          href={`tel:${msg.phone}`}
                          dir="ltr"
                          className="flex items-center gap-1.5 font-body text-[var(--ink-3)] hover:text-[var(--violet)] text-xs transition-colors"
                        >
                          <Phone size={12} aria-hidden />
                          {msg.phone}
                        </a>
                      )}
                    </div>

                    <p className="font-body text-[var(--ink-2)] text-sm leading-7 whitespace-pre-wrap">
                      {msg.message}
                    </p>
                  </article>
                ))}
              </List>
            </ScrollArea>
          )}
        </Card>

        <Card id="subscribers" className="lg:col-span-2 scroll-mt-20">
          <CardHeader
            title="خبرم کن: تخفیف و لیست انتظار"
            icon={BellRing}
            accent="var(--warn)"
            meta={`${fa(subscribers.length)} شماره`}
          />
          {subscribers.length === 0 ? (
            <EmptyState icon={BellRing} title="هنوز کسی ثبت‌نام نکرده" compact />
          ) : (
            <ScrollArea max="36rem">
              <List>
                {subscribers.map((s) => ({ ...s, ...parseSubscriber(s.name) })).map((sub) => (
                  <div key={sub.id} className="px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <a
                        href={`tel:${sub.phone}`}
                        dir="ltr"
                        className="flex items-center gap-1.5 font-body text-[var(--ink-2)] hover:text-[var(--warn)] text-sm tabular-nums transition-colors"
                      >
                        <Phone size={12} className="text-[var(--ink-faint)]" aria-hidden />
                        {sub.phone}
                      </a>
                      {sub.name && (
                        <span className="font-body text-[var(--ink-4)] text-xs truncate">{sub.name}</span>
                      )}
                      {sub.interests.map((x) => (
                        <span
                          key={x}
                          className="shrink-0 rounded-full border border-[var(--violet-deep)]/30 bg-[var(--violet-deep)]/10 px-2 py-0.5 font-body text-[11px] text-[var(--violet)]"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                    <time className="font-body text-[var(--ink-4)] text-xs shrink-0">
                      {sub.createdAt.toLocaleDateString("fa-IR")}
                    </time>
                  </div>
                ))}
              </List>
            </ScrollArea>
          )}
        </Card>
      </div>
    </Page>
  );
}

/** کاشی «کار در جریان»: عنوان، عدد، و نوار پیشرفت یا برچسب تازه */
function QueueTile({
  href,
  icon: Icon,
  tone,
  title,
  value,
  note,
  badge,
  progress,
}: {
  href: string;
  icon: LucideIcon;
  tone: string;
  title: string;
  value: string;
  note?: string;
  badge?: string;
  progress?: number;
}) {
  const cls = cn(
    "group block bg-[var(--card)] border border-[var(--line)] rounded-xl px-4 py-3.5 shadow-[0_1px_2px_rgba(26,23,20,0.04)] hover:border-[var(--violet)]/45 hover:bg-[var(--card-raised)] transition-colors",
    focusRing,
  );
  const body = (
    <>
      <div className="flex items-center gap-2.5">
        <span
          className="grid place-items-center size-8 rounded-lg shrink-0"
          style={{ color: tone, backgroundColor: `color-mix(in srgb, ${tone} 13%, transparent)` }}
        >
          <Icon size={15} aria-hidden />
        </span>
        <span className="font-body text-xs text-[var(--ink-3)] flex-1 min-w-0 truncate">{title}</span>
        <span aria-hidden className="font-body text-sm text-[var(--ink-faint)] group-hover:text-[var(--violet)] transition-colors">
          ←
        </span>
      </div>
      <p className="font-body font-bold text-lg text-[var(--ink)] mt-3 leading-none">{value}</p>
      <div className="mt-2.5 min-h-5 flex items-center">
        {typeof progress === "number" ? (
          <div className="w-full flex items-center gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-[var(--line)] overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: tone }} />
            </div>
            <span className="font-body text-[11px] text-[var(--ink-4)] tabular-nums">
              {toPersianDigits(progress)}٪
            </span>
          </div>
        ) : badge ? (
          <Badge tone="warn" dot>
            {badge}
          </Badge>
        ) : (
          <span className="font-body text-xs text-[var(--ink-4)]">{note}</span>
        )}
      </div>
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {body}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {body}
    </Link>
  );
}
