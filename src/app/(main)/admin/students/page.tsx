import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Prisma, type ProjectTrack } from "@prisma/client";
import { FileCheck2, GraduationCap, Lightbulb, Search, TriangleAlert, Users } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import StudentRow from "@/components/admin/StudentRow";
import AddStudentsForm from "@/components/admin/AddStudentsForm";
import {
  Button,
  ButtonLink,
  Card,
  EmptyState,
  Page,
  PageHeader,
  StatCard,
  StatGrid,
  TableWrap,
  Toolbar,
  field,
  table,
  th,
} from "@/components/admin/ui";
import { intakeLabel, toLatinDigits, toPersianDigits } from "@/lib/persian-months";

/** ورودیِ جاری — دانشجوهای تیر ۱۴۰۵ */
const DEFAULT_YEAR = "1405";
const DEFAULT_MONTH = "04";

interface Props {
  searchParams: Promise<{ q?: string; track?: string; month?: string }>;
}

export default async function StudentsPage({ searchParams }: Props) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const track = ["UI", "UX"].includes(sp.track ?? "") ? (sp.track as ProjectTrack) : null;
  const month = toLatinDigits(sp.month ?? "").trim();

  const where: Prisma.StudentProjectWhereInput = {};
  if (q) {
    where.OR = [
      { studentName: { contains: q, mode: "insensitive" } },
      { topic: { contains: q, mode: "insensitive" } },
    ];
  }
  if (track) where.track = track;
  if (month) where.intakeMonth = month;

  const [students, allMonths, total] = await Promise.all([
    prisma.studentProject.findMany({
      where,
      orderBy: [{ intakeMonth: "desc" }, { track: "asc" }, { studentName: "asc" }],
    }),
    prisma.studentProject.findMany({
      distinct: ["intakeMonth"],
      select: { intakeMonth: true },
      orderBy: { intakeMonth: "desc" },
    }),
    prisma.studentProject.count(),
  ]);

  const isFiltered = Boolean(q || track || month);
  const withTopic = students.filter((s) => s.topic.trim()).length;
  const withLink = students.filter((s) => s.fileLink.trim()).length;

  return (
    <Page width="default">
      <PageHeader
        title="دانشجوهای دوره‌های ویدیویی + منتور"
        icon={GraduationCap}
        accent="var(--violet)"
        description="موضوع و هدف همون‌جا توی جدول قابل ویرایشه: کلیک کن، بنویس، برو بیرون. فلش کنار هر ردیف تسک‌ها، لینک فایل و سابقه‌اش رو باز می‌کنه."
        actions={<AddStudentsForm defaultYear={DEFAULT_YEAR} defaultMonth={DEFAULT_MONTH} />}
      />

      <StatGrid>
        <StatCard
          label={isFiltered ? "در این فیلتر" : "کل دانشجوها"}
          value={toPersianDigits(students.length)}
          sub={isFiltered ? `از ${toPersianDigits(total)} نفر` : undefined}
          icon={Users}
          tone="var(--info)"
        />
        <StatCard label="موضوع وارد کرده‌اند" value={toPersianDigits(withTopic)} icon={Lightbulb} tone="var(--ok)" />
        <StatCard
          label="هنوز موضوع ندارند"
          value={toPersianDigits(students.length - withTopic)}
          icon={TriangleAlert}
          tone="var(--warn)"
        />
        <StatCard label="لینک فایل داده‌اند" value={toPersianDigits(withLink)} icon={FileCheck2} tone="var(--violet)" />
      </StatGrid>

      {/* ── فیلتر ── */}
      <Toolbar>
        <form
          method="GET"
          action="/admin/students"
          className="grid grid-cols-1 sm:grid-cols-[1fr_10rem_11rem_auto] gap-2.5"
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
              aria-label="نام دانشجو یا موضوع پروژه"
              placeholder="نام دانشجو یا موضوع پروژه"
              className={`${field} pr-9`}
            />
          </div>

          <select name="track" defaultValue={track ?? ""} aria-label="دوره" className={field}>
            <option value="">هر دو دوره</option>
            <option value="UI">رابط کاربری</option>
            <option value="UX">تجربه کاربری</option>
          </select>

          <select name="month" defaultValue={month} aria-label="ماه ورود" className={field}>
            <option value="">همهٔ ماه‌ها</option>
            {allMonths.map((m) => (
              <option key={m.intakeMonth} value={m.intakeMonth}>
                {intakeLabel(m.intakeMonth)}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            <Button type="submit" variant="primary" icon={Search}>
              فیلتر
            </Button>
            {isFiltered && (
              <ButtonLink href="/admin/students" variant="ghost">
                پاک کردن
              </ButtonLink>
            )}
          </div>
        </form>
      </Toolbar>

      {/* ── جدول ── */}
      <Card>
        {students.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title={isFiltered ? "کسی با این فیلترها پیدا نشد" : "هنوز دانشجویی ثبت نشده"}
            description={isFiltered ? undefined : "از دکمهٔ «افزودن دانشجو» بالای صفحه فهرست رو بچسبون."}
            action={
              isFiltered ? (
                <ButtonLink href="/admin/students" variant="secondary" size="sm">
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
                  <th className={`${th} w-10`}>
                    <span className="sr-only">جزئیات</span>
                  </th>
                  <th className={th}>نام</th>
                  <th className={th}>دوره</th>
                  <th className={th}>ماه</th>
                  <th className={th}>موضوع پروژه</th>
                  <th className={th}>هدف</th>
                  <th className={th}>بررسی‌شده</th>
                  <th className={th}>
                    <span className="sr-only">حذف</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <StudentRow
                    key={s.id}
                    student={{
                      id: s.id,
                      studentName: s.studentName,
                      track: s.track,
                      intakeMonth: s.intakeMonth,
                      topic: s.topic,
                      fileLink: s.fileLink,
                      reviewedTasks: s.reviewedTasks,
                      background: s.background,
                      goal: s.goal,
                      note: s.note,
                    }}
                  />
                ))}
              </tbody>
            </table>
          </TableWrap>
        )}
      </Card>

      <p className="font-body text-xs text-[var(--ink-4)] leading-6">
        فعلاً دانشجوها حساب کاربری ندارن و همه‌چیز از همین‌جا وارد می‌شه. وقتی ایمیل‌هاشون جمع شد،
        فرم ورود موضوع می‌ره توی حساب خودشون و این جدول فقط برای دیدن و بررسی می‌مونه.
      </p>
    </Page>
  );
}
