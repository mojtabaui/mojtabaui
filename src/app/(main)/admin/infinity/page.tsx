import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { FileInput, ListChecks } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import InfinityBoard, { type InfinityStudentView } from "@/components/admin/InfinityBoard";
import AddInfinityStudentsForm from "@/components/admin/AddInfinityStudentsForm";
import {
  Alert,
  Badge,
  Card,
  CardHeader,
  Code,
  EmptyState,
  Page,
  PageHeader,
  TableWrap,
  table,
  td,
  th,
  tr,
} from "@/components/admin/ui";
import { toPersianDigits } from "@/lib/persian-months";

export const dynamic = "force-dynamic";

export default async function InfinityAdminPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  let students: InfinityStudentView[] = [];
  let tableMissing = false;
  try {
    const rows = await prisma.infinityStudent.findMany({
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    });
    students = rows.map((s) => ({
      id: s.id,
      name: s.name,
      phone: s.phone,
      course: s.course,
      videosDone: s.videosDone,
      tasksDone: s.tasksDone,
      tasksPartial: s.tasksPartial,
      tasksExcused: s.tasksExcused,
      tasksSilent: s.tasksSilent,
      note: s.note,
      teamGroup: s.teamGroup,
      topic: s.topic,
      fileLink: s.fileLink,
    }));
  } catch {
    // جدول تا وقتی prisma db push نخورده وجود نداره
    tableMissing = true;
  }

  // نتایج خامِ فرم /project؛ اگه جدولش نبود صفحه خراب نشه
  let submissions: { id: string; studentName: string; track: string; teamGroup: string; topic: string; fileLink: string; createdAt: Date }[] = [];
  try {
    submissions = await prisma.projectSubmission.findMany({
      orderBy: { createdAt: "desc" },
      take: 300,
    });
  } catch {
    submissions = [];
  }

  return (
    <Page width="wide">
      <PageHeader
        title="پیگیری دانشجوهای بی‌نهایت"
        icon={ListChecks}
        accent="var(--violet)"
        description={
          <>
            برای هر دانشجو و هر هفته دو تیک بزن: ویدیو و تسک. اسپات‌پلیر گزارش تماشا نمی‌ده، پس
            این تیک‌ها رو خودت می‌زنی. فلش آخر هر ردیف: موبایل، یادداشت و حذف.
          </>
        }
        actions={!tableMissing && <AddInfinityStudentsForm />}
      />

      {tableMissing ? (
        <Alert tone="warn" title="جدول دانشجوهای بی‌نهایت هنوز توی دیتابیس ساخته نشده">
          یک بار این دستور رو توی پوشهٔ پروژه اجرا کن و صفحه رو تازه کن: <Code>npx prisma db push</Code>
        </Alert>
      ) : (
        <InfinityBoard students={students} />
      )}

      {/* ── نتایج فرم ثبت موضوع ── */}
      <Card aria-labelledby="form-results">
        <CardHeader
          title="نتایج فرم ثبت موضوع"
          icon={FileInput}
          accent="var(--info)"
          meta={`${toPersianDigits(submissions.length)} پاسخ`}
          description="هر چیزی که هنرجوها توی /project می‌فرستن، با همون اسمی که تایپ کردن. از اینجا کپی کن و توی ستون‌های «موضوع» و «لینک فایل» جدول بالا بذار."
        />
        {submissions.length === 0 ? (
          <EmptyState icon={FileInput} title="هنوز چیزی از فرم نیومده" compact />
        ) : (
          <TableWrap sticky maxHeight="32rem">
            <table className={`${table} min-w-[720px]`}>
              <thead>
                <tr>
                  <th className={th}>اسم</th>
                  <th className={th}>گروه</th>
                  <th className={th}>دوره</th>
                  <th className={th}>موضوع</th>
                  <th className={th}>لینک فایل</th>
                  <th className={th}>زمان</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((r) => (
                  <tr key={r.id} className={tr}>
                    <td className={`${td} font-medium text-[var(--ink)] whitespace-nowrap`}>{r.studentName}</td>
                    <td className={`${td} text-[var(--ink-2)] whitespace-nowrap`}>
                      {r.teamGroup === "solo" ? (
                        <Badge tone="neutral">انفرادی</Badge>
                      ) : r.teamGroup ? (
                        <Badge tone="violet">گروه {Number(r.teamGroup).toLocaleString("fa-IR")}</Badge>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className={`${td} text-[var(--ink-3)]`}>{r.track}</td>
                    <td className={`${td} text-[var(--ink)]`}>{r.topic || "—"}</td>
                    <td dir="ltr" className={`${td} text-left w-[30%] max-w-0 truncate`}>
                      {r.fileLink ? (
                        <a
                          href={r.fileLink}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[var(--violet)] underline underline-offset-4"
                        >
                          {r.fileLink}
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className={`${td} text-xs text-[var(--ink-4)] whitespace-nowrap`}>
                      {r.createdAt.toLocaleString("fa-IR", { dateStyle: "short", timeStyle: "short" })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        )}
      </Card>
    </Page>
  );
}
