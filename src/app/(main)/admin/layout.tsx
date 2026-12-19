import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminShell from "@/components/admin/AdminShell";

/**
 * پنل ادمین ابزار کاره، نه صفحه‌ی تبلیغاتی — پس نشانگر سیستم برمی‌گرده
 * و توکن‌های سطح .panel فعال می‌شن. قاعده‌هاش در globals.css.
 */

/**
 * حالت ذخیره‌شده رو قبل از اولین رنگ‌آمیزی روی <html> می‌ذاره.
 * پیش‌فرض پنل حالا روشن و کرمیه (هم‌زبان با خود سایت)؛ فقط کسی که
 * خودش تیره رو انتخاب کرده تیره می‌بینه. اگه این کار توی افکت انجام
 * می‌شد، صفحه یک لحظه با تم اشتباه دیده می‌شد.
 */
const THEME_SCRIPT = `
try {
  if (localStorage.getItem('panel-theme') !== 'dark') {
    document.documentElement.dataset.panel = 'light';
  }
} catch (e) {
  document.documentElement.dataset.panel = 'light';
}
`;

export const dynamic = "force-dynamic";

/** شمارنده‌های «تازه» سایدبار؛ اگه جدولی نبود پنل خراب نشه */
async function unread() {
  try {
    const [messages, quadcamp] = await Promise.all([
      prisma.contactMessage.count({ where: { isRead: false } }),
      prisma.quadcampApplication.count({ where: { isRead: false } }),
    ]);
    return { messages, quadcamp };
  } catch {
    return {};
  }
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // هر صفحه خودش هم همین نگهبان رو داره؛ اینجا برای اینکه سایدبار
  // پیش از ریدایرکت به غیرادمین نشون داده نشه
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  const badges = await unread();

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      <div className="native-cursor panel">
        <AdminShell
          user={{ name: session.user.name ?? null, email: session.user.email ?? null }}
          badges={badges}
        >
          {children}
        </AdminShell>
      </div>
    </>
  );
}
