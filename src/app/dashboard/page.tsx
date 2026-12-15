import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { BookOpen, Key, User, ExternalLink, Clock, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import LogoutButton from "@/components/LogoutButton";
import { getLang } from "@/lib/i18n/server";
import { PAGES } from "@/lib/i18n/dict/pages";
import type { Lang } from "@/lib/i18n";
import { displayIdentity } from "@/lib/auth/identity";
import AvatarArt from "@/components/account/AvatarArt";
import ProfileForm from "@/components/account/ProfileForm";
import { AVATAR_COOKIE, readAvatar } from "@/lib/avatars";

type Tab = "courses" | "licenses" | "profile";
const TABS: Tab[] = ["courses", "licenses", "profile"];

const courseColors: Record<string, { color: string; accent: string }> = {
  "ui-infinity": { color: "#FFF0EE", accent: "#dc2626" },
  "ux-infinity": { color: "#EEF3FF", accent: "#1d4ed8" },
  "ui-offline":  { color: "#FFF0EE", accent: "#dc2626" },
  "ux-offline":  { color: "#EEF3FF", accent: "#1d4ed8" },
};

function PaymentBanner({ status, lang }: { status?: string; lang: Lang }) {
  if (!status) return null;
  const t = PAGES[lang].dashboard.payment;

  if (status === "success") return (
    <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-4 py-3 text-sm font-body mb-6">
      {t.success}
    </div>
  );

  if (status === "failed") return (
    <div className="bg-rose-50 border border-rose-200 text-rose-600 rounded-xl px-4 py-3 text-sm font-body mb-6">
      {t.failed}
    </div>
  );

  return null;
}

interface Props {
  searchParams: Promise<{ payment?: string; tab?: string }>;
}

export default async function DashboardPage({ searchParams }: Props) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect("/auth/login");

  const lang = await getLang();
  const t = PAGES[lang].dashboard;
  // تاریخ و مبلغ هم با زبان عوض می‌شن — تقویم شمسی توی صفحه‌ی انگلیسی
  // خونده نمی‌شه، و رقم فارسی وسط جمله‌ی انگلیسی هم همین‌طور
  const locale = lang === "fa" ? "fa-IR" : "en-GB";

  const { payment, tab: rawTab } = await searchParams;
  const tab: Tab = TABS.includes(rawTab as Tab) ? (rawTab as Tab) : "courses";
  const soon = lang === "fa" ? "به‌زودی" : "Soon";

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      purchases: {
        where: { status: "SUCCESS" },
        include: { course: true },
        orderBy: { createdAt: "desc" },
      },
      licenses: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!user) redirect("/auth/login");

  const totalPaid = user.purchases.reduce((sum, p) => sum + p.amount, 0);
  const joinDate = user.createdAt.toLocaleDateString(locale);

  const avatar = readAvatar((await cookies()).get(AVATAR_COOKIE)?.value, user.id);

  // هر تب آدرس خودش رو داره (?tab=) تا با دکمهٔ برگشت و لینک مستقیم هم کار کنه
  const sidebarLinks: { tab: Tab; icon: typeof BookOpen; label: string; soon?: boolean }[] = [
    { tab: "courses",  icon: BookOpen, label: t.nav.courses },
    { tab: "licenses", icon: Key,      label: t.nav.licenses, soon: true },
    { tab: "profile",  icon: User,     label: t.nav.profile },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="bg-white border border-[#e8e2d9] rounded-2xl p-5 sticky top-24 shadow-sm">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-[#f0ebe4]">
                  <Link href="/dashboard?tab=profile" aria-label={t.nav.profile} className="shrink-0">
                    <AvatarArt id={avatar} className="w-11 h-11 rounded-xl" />
                  </Link>
                  <div className="min-w-0">
                    <div className="font-body font-semibold text-[#1a1714] text-sm">{user.name}</div>
                    <div className="font-body text-[#a09990] text-xs truncate" dir="ltr">{displayIdentity(user)}</div>
                  </div>
                </div>
                <nav className="space-y-1">
                  {sidebarLinks.map((link) => {
                    const active = link.tab === tab;
                    return (
                      <Link
                        key={link.tab}
                        href={link.tab === "courses" ? "/dashboard" : `/dashboard?tab=${link.tab}`}
                        aria-current={active ? "page" : undefined}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body transition-all text-start ${
                          active
                            ? "bg-[#1a1714] text-white"
                            : "text-[#6b6560] hover:text-[#1a1714] hover:bg-[#f7f4ef]"
                        }`}
                      >
                        <link.icon size={16} />
                        {link.label}
                        {link.soon && (
                          <span
                            className={`ms-auto rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              active ? "bg-white/15 text-white" : "bg-[#f3efff] text-[#5b3fd4]"
                            }`}
                          >
                            {soon}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                  <LogoutButton />
                </nav>
              </div>
            </aside>

            {/* Content */}
            <div className="lg:col-span-3 space-y-8">
              {tab === "profile" ? (
                <>
                  <div>
                    <h1 className="font-body font-bold text-2xl text-[#1a1714]">{t.nav.profile}</h1>
                    <p className="text-[#a09990] font-body text-sm mt-1">{t.memberSince(joinDate)}</p>
                  </div>
                  <ProfileForm lang={lang} initialName={user.name} initialAvatar={avatar} identity={displayIdentity(user)} />
                </>
              ) : tab === "licenses" ? (
                <>
                  <div>
                    <h1 className="font-body font-bold text-2xl text-[#1a1714]">{t.nav.licenses}</h1>
                  </div>
                  <div className="bg-white border border-dashed border-[#d9d1c5] rounded-2xl p-10 text-center">
                    <span className="inline-flex w-12 h-12 rounded-2xl bg-[#f3efff] text-[#5b3fd4] items-center justify-center mb-4">
                      <Key size={20} aria-hidden />
                    </span>
                    <div className="font-body font-bold text-[#1a1714] mb-2">{soon}</div>
                    <p className="font-body text-sm text-[#8a837b] leading-7 max-w-md mx-auto">
                      {lang === "fa"
                        ? "مدیریت لایسنس‌ها به‌زودی این‌جا میاد. فعلاً کلید اسپات‌پلیر هر دوره زیر همون دوره در «دوره‌های من» هست."
                        : "Licence management is coming here soon. For now, each course's SpotPlayer key sits under the course in My courses."}
                    </p>
                  </div>
                </>
              ) : (
              <>
              <div>
                <h1 className="font-body font-bold text-2xl text-[#1a1714]">
                  {t.greeting(user.name.split(" ")[0])}
                </h1>
                <p className="text-[#a09990] font-body text-sm mt-1">
                  {t.memberSince(joinDate)}
                </p>
              </div>

              <PaymentBanner status={payment} lang={lang} />

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: user.purchases.length.toLocaleString(locale), label: t.stats.purchased },
                  { value: user.licenses.length.toLocaleString(locale),  label: t.stats.licenses  },
                  { value: totalPaid.toLocaleString(locale),             label: t.stats.paid      },
                ].map((s) => (
                  <div key={s.label} className="bg-white border border-[#e8e2d9] rounded-2xl p-4 text-center shadow-sm">
                    <div className="font-body font-bold text-2xl text-[#1a1714] mb-1">{s.value}</div>
                    <div className="font-body text-[#a09990] text-xs">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* چیزهایی که با حساب رایگان باز می‌شن */}
              <div className="grid sm:grid-cols-3 gap-3">
                {(lang === "fa"
                  ? [
                      { href: "", title: "آموزش", body: "پیگیری درس‌ها و پیشرفتت، همین‌جا توی پنل" },
                      { href: "/resources#ours", title: "فایل‌های رایگان", body: "دانلود جزوه‌ها و مجموعه‌های پرامپت" },
                      { href: "/tools", title: "ابزارها", body: "ابزارهای رایگان طراحی و رنگ" },
                    ]
                  : [
                      { href: "", title: "Learning", body: "Track your lessons and progress, right here" },
                      { href: "/resources#ours", title: "Free files", body: "Download handbooks and prompt packs" },
                      { href: "/tools", title: "Tools", body: "Free design and colour tools" },
                    ]
                ).map((x) =>
                  !x.href ? (
                    // بخش آموزشِ پنل هنوز آماده نیست
                    <div key={x.title} className="relative bg-white/60 border border-dashed border-[#d9d1c5] rounded-2xl p-4">
                      <span className="absolute top-3 end-3 rounded-full bg-[#f3efff] text-[#5b3fd4] font-body text-[11px] font-bold px-2.5 py-1">
                        {lang === "fa" ? "به‌زودی" : "Soon"}
                      </span>
                      <div className="font-body font-semibold text-sm text-[#8a837b] mb-1">{x.title}</div>
                      <div className="font-body text-xs text-[#a09990] leading-relaxed pe-14">{x.body}</div>
                    </div>
                  ) : (
                  <Link
                    key={x.href}
                    href={x.href}
                    className="bg-white border border-[#e8e2d9] rounded-2xl p-4 hover:border-[#7c5cfc]/40 transition-colors"
                  >
                    <div className="font-body font-semibold text-sm text-[#1a1714] mb-1">{x.title}</div>
                    <div className="font-body text-xs text-[#8a837b] leading-relaxed">{x.body}</div>
                  </Link>
                  )
                )}
              </div>

              {/* Courses & Licenses */}
              <div>
                <h2 className="font-body font-bold text-lg text-[#1a1714] mb-4">{t.sectionTitle}</h2>

                {user.purchases.length === 0 ? (
                  <div className="bg-white border border-[#e8e2d9] rounded-2xl p-10 text-center">
                    <p className="text-[#a09990] font-body text-sm mb-4">{t.empty}</p>
                    <Link
                      href="/courses"
                      className="inline-flex items-center gap-2 bg-[#1a1714] text-white font-body text-sm font-semibold px-6 py-2.5 rounded-xl"
                    >
                      {t.browse}
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {user.purchases.map((purchase) => {
                      const license = user.licenses.find((l) => l.courseId === purchase.courseId);
                      const c = courseColors[purchase.course.slug] ?? { color: "#F5F0FF", accent: "#7c5cfc" };
                      const purchaseDate = purchase.createdAt.toLocaleDateString(locale);

                      return (
                        <div key={purchase.id} className="bg-white border border-[#e8e2d9] rounded-2xl p-5 shadow-sm">
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: c.color }}
                              >
                                <BookOpen size={16} style={{ color: c.accent }} />
                              </div>
                              <div>
                                <div className="font-body text-[10px] text-[#a09990] tracking-wider uppercase mb-0.5">
                                  {purchase.course.subtitle}
                                </div>
                                <div className="font-body font-semibold text-[#1a1714] text-sm">
                                  {purchase.course.title}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full flex-shrink-0">
                              <CheckCircle size={12} />
                              <span className="text-xs font-body">{t.paid}</span>
                            </div>
                          </div>

                          {license ? (
                            <div className="bg-[#FAF6F1] border border-[#e8e2d9] rounded-xl p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <Key size={13} className="text-[#7c5cfc]" />
                                <span className="font-body text-xs text-[#6b6560] font-semibold">{t.license}</span>
                              </div>
                              <div
                                className="font-body text-sm text-[#1a1714] tracking-wider mb-3 bg-white border border-[#e8e2d9] rounded-lg px-3 py-2 select-all text-start"
                                dir="ltr"
                              >
                                {license.licenseKey}
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5 text-[#a09990] text-xs font-body">
                                  <Clock size={11} />
                                  {t.expires}{" "}
                                  {license.expiresAt
                                    ? license.expiresAt.toLocaleDateString(locale)
                                    : t.lifetime}
                                </div>
                                <a
                                  href="https://spotplayer.ir"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[#7c5cfc] hover:text-[#5b3fd4] text-xs font-body transition-colors"
                                >
                                  {t.spotplayer}
                                  <ExternalLink size={11} />
                                </a>
                              </div>
                            </div>
                          ) : (
                            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs font-body text-amber-700">
                              {t.pending}
                            </div>
                          )}

                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#f0ebe4] text-xs font-body text-[#a09990]">
                            <span>{t.purchasedOn(purchaseDate)}</span>
                            <span>{purchase.amount.toLocaleString(locale)} {t.currency}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* دعوت به دورهٔ بیشتر؛ وقتی هنوز خریدی نیست، دکمهٔ بالا همین کار رو می‌کنه */}
              {user.purchases.length > 0 && (
              <div className="bg-[#1a1714] rounded-2xl p-6 text-center">
                <div className="text-white/60 font-body text-sm mb-1">{t.more.title}</div>
                <p className="text-white/30 font-body text-xs mb-4">{t.more.body}</p>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-[#1a1714] font-body text-sm font-semibold px-6 py-2.5 rounded-xl transition-all"
                >
                  {t.more.button}
                </Link>
              </div>
              )}
              </>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
