import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Megaphone, Plus } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { courses } from "@/lib/mock-data";
import { ROBOTYPE_CAMPAIGN_ID, ROBOTYPE_PRICE } from "@/lib/ai7-curriculum";
import { normalizePrices } from "@/lib/campaign.server";
import { seatsFromPrices, type CampaignInfo } from "@/lib/campaign";
import CampaignForm from "@/components/admin/CampaignForm";
import CampaignRow from "@/components/admin/CampaignRow";
import {
  Alert,
  Card,
  CardBody,
  CardHeader,
  Code,
  EmptyState,
  List,
  Page,
  PageHeader,
} from "@/components/admin/ui";
import { toPersianDigits } from "@/lib/persian-months";

export const dynamic = "force-dynamic";

export default async function CampaignsPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  let rows: Awaited<ReturnType<typeof prisma.campaign.findMany>> = [];
  let dbError = false;
  try {
    rows = await prisma.campaign.findMany({ orderBy: { startsAt: "desc" } });
  } catch {
    // معمولاً یعنی جدول هنوز با prisma db push ساخته نشده
    dbError = true;
  }

  const list: CampaignInfo[] = rows.map((r) => ({
    id: r.id,
    title: r.title,
    subtitle: r.subtitle,
    startsAt: r.startsAt.toISOString(),
    endsAt: r.endsAt.toISOString(),
    active: r.active,
    prices: normalizePrices(r.prices),
    seats: seatsFromPrices(r.prices),
  }));

  // همون دوره‌هایی که روی سایت دیده می‌شن، با قیمت پایه‌شون
  // روبوتایپ صفحهٔ خودش رو داره و توی mock-data نیست، پس دستی اضافه می‌شه
  const options = [
    { id: ROBOTYPE_CAMPAIGN_ID, title: "روبوتایپ", price: ROBOTYPE_PRICE },
    ...courses.map((c) => ({ id: c.id, title: c.title, price: c.price })),
  ];
  const now = Date.now();

  return (
    <Page width="narrow">
      <PageHeader
        title="کمپین‌ها"
        icon={Megaphone}
        accent="var(--danger)"
        meta={`${toPersianDigits(list.length)} کمپین`}
        description={
          <>
            قبل از شروع، بالای صفحهٔ اصلی بنری میاد که تا شروع کمپین می‌شمره. از لحظهٔ شروع،
            شمارش تا پایان کمپین ادامه پیدا می‌کنه و قیمت‌های کمپینی روی کارت‌ها و صفحهٔ
            دوره‌ها می‌شینن.
          </>
        }
      />

      {dbError && (
        <Alert tone="warn" title="جدول کمپین‌ها توی دیتابیس پیدا نشد">
          یک بار <Code>npx prisma db push</Code> لازمه.
        </Alert>
      )}

      <Card>
        <CardHeader title="همهٔ کمپین‌ها" icon={Megaphone} accent="var(--danger)" />
        {list.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title="هنوز کمپینی ساخته نشده"
            description="از فرم پایین اولین کمپین رو بساز."
            compact
          />
        ) : (
          <List>
            {list.map((c) => (
              <CampaignRow key={c.id} campaign={c} courses={options} now={now} />
            ))}
          </List>
        )}
      </Card>

      <Card>
        <CardHeader title="کمپین تازه" icon={Plus} accent="var(--violet)" />
        <CardBody className="py-5">
          <CampaignForm courses={options} />
        </CardBody>
      </Card>
    </Page>
  );
}
