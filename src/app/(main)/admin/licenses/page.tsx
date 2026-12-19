import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { KeyRound, Plus, FileText, Download } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LICENSE_COURSES, findLicenseCourse } from "@/lib/license-courses";
import LicenseForm from "@/components/admin/LicenseForm";
import CopyButton from "@/components/admin/CopyButton";
import {
  Alert,
  Badge,
  Card,
  CardBody,
  CardHeader,
  Code,
  EmptyState,
  IconLink,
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

export default async function LicensesPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  let rows: Awaited<ReturnType<typeof prisma.spotLicense.findMany>> = [];
  let dbError = false;
  try {
    rows = await prisma.spotLicense.findMany({ orderBy: { createdAt: "desc" }, take: 300 });
  } catch {
    // معمولاً یعنی جدول هنوز با prisma db push ساخته نشده
    dbError = true;
  }

  const options = LICENSE_COURSES.map((c) => ({
    id: c.spotplayerId,
    title: c.title,
    devices: c.devices,
    disabled: !c.spotplayerId,
    noGroup: !c.group,
  }));
  const keyMissing = !process.env.SPOTPLAYER_API_KEY;

  return (
    <Page width="default">
      <PageHeader
        title="لایسنس اسپات‌پلیر"
        icon={KeyRound}
        accent="var(--ok)"
        meta={`${toPersianDigits(rows.length)} لایسنس`}
        description={
          <>
            لایسنس مستقیم روی پنل اسپات‌پلیر ساخته می‌شه و موبایل خریدار روی ویدیو واترمارک
            می‌خوره. برای هر نفر یک نامهٔ خوش‌آمد با کلید و QR گروه دوره ساخته می‌شه که می‌تونی
            چاپ کنی، PDF بگیری یا همون فایل HTML رو بفرستی.
          </>
        }
      />

      {keyMissing && (
        <Alert tone="danger" title="کلید API اسپات‌پلیر تنظیم نشده">
          متغیر <Code>SPOTPLAYER_API_KEY</Code> رو توی تنظیمات Vercel اضافه کن.
        </Alert>
      )}

      {dbError && (
        <Alert tone="warn" title="جدول لایسنس‌ها توی دیتابیس پیدا نشد">
          یک بار <Code>npx prisma db push</Code> لازمه. تا اون موقع لایسنس ساخته می‌شه ولی نامه و
          سابقه‌اش نمی‌مونه.
        </Alert>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] gap-5 items-start">
        <Card className="xl:sticky xl:top-6">
          <CardHeader title="لایسنس تازه" icon={Plus} accent="var(--violet)" />
          <CardBody className="py-5">
            <LicenseForm courses={options} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="لایسنس‌های صادرشده"
            icon={KeyRound}
            accent="var(--ok)"
            meta={`${toPersianDigits(rows.length)} مورد اخیر`}
          />
          {rows.length === 0 ? (
            <EmptyState
              icon={KeyRound}
              title="هنوز لایسنسی از پنل صادر نشده"
              description="از فرم کنار، اولین لایسنس رو بساز."
            />
          ) : (
            <TableWrap sticky maxHeight="44rem">
              <table className={`${table} min-w-[560px]`}>
                <thead>
                  <tr>
                    <th className={th}>خریدار</th>
                    <th className={th}>دوره‌ها</th>
                    <th className={th}>تاریخ</th>
                    <th className={`${th} !text-left`}>
                      <span className="sr-only">کارها</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const titles = r.courseIds.map((id) => findLicenseCourse(id)?.title ?? id);
                    const href = `/api/admin/licenses/${r.id}/welcome`;
                    return (
                      <tr key={r.id} className={tr}>
                        <td className={td}>
                          <span className="flex items-center gap-2 flex-wrap">
                            <bdi className="font-medium text-[var(--ink)]">{r.name}</bdi>
                            {r.test && <Badge tone="warn">تست</Badge>}
                          </span>
                          <span dir="ltr" className="block text-[var(--ink-4)] text-xs mt-0.5 text-right tabular-nums">
                            {r.phone}
                          </span>
                        </td>
                        <td className={`${td} text-xs text-[var(--ink-3)] leading-6 max-w-[18rem]`}>
                          {titles.join(" · ")}
                          {r.note && (
                            <span className="block text-[var(--ink-4)] truncate" title={r.note}>
                              {r.note}
                            </span>
                          )}
                        </td>
                        <td className={`${td} text-xs text-[var(--ink-4)] whitespace-nowrap`}>
                          {r.createdAt.toLocaleDateString("fa-IR")}
                        </td>
                        <td className={td}>
                          <div className="flex items-center justify-end gap-1">
                            <CopyButton value={r.key} label="کپی کلید" />
                            <IconLink href={href} target="_blank" rel="noopener" icon={FileText} label="دیدن نامه" />
                            <IconLink href={`${href}?download=1`} icon={Download} label="دانلود نامه" />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </TableWrap>
          )}
        </Card>
      </div>
    </Page>
  );
}
