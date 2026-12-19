import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Prisma, type ProjectTrack } from "@prisma/client";
import { Eye, Lightbulb, ListFilter, Search, Star } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import TopicRow from "@/components/admin/TopicRow";
import AddTopicForm from "@/components/admin/AddTopicForm";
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
  chip,
  field,
  table,
  th,
} from "@/components/admin/ui";
import { toPersianDigits } from "@/lib/persian-months";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ q?: string; track?: string; cat?: string }>;
}

export default async function TopicsPage({ searchParams }: Props) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/dashboard");

  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const track = ["UI", "UX"].includes(sp.track ?? "")
    ? (sp.track as ProjectTrack)
    : "UI";
  const cat = (sp.cat ?? "").trim();

  const where: Prisma.ProjectTopicWhereInput = { track };
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { detail: { contains: q, mode: "insensitive" } },
    ];
  }
  if (cat) where.category = cat;

  const [topics, allCats, uiCount, uxCount] = await Promise.all([
    prisma.projectTopic.findMany({
      where,
      orderBy: [{ category: "asc" }, { recommended: "desc" }, { title: "asc" }],
    }),
    prisma.projectTopic.findMany({
      where: { track },
      distinct: ["category"],
      select: { category: true },
      orderBy: { category: "asc" },
    }),
    prisma.projectTopic.count({ where: { track: "UI" } }),
    prisma.projectTopic.count({ where: { track: "UX" } }),
  ]);

  const shown = topics.filter((t) => t.active).length;
  const recommended = topics.filter((t) => t.recommended && t.active).length;

  return (
    <Page width="default">
      <PageHeader
        title="موضوع‌های پیشنهادی پروژه"
        icon={Lightbulb}
        accent="var(--warn)"
        description="همین فهرست توی فرم ثبت موضوع به هنرجو نشون داده می‌شه. ستاره یعنی پیشنهادی، و چشمِ خط‌خورده موضوع رو از فرم پنهان می‌کنه بدون اینکه پاکش کنه."
        actions={<AddTopicForm track={track} />}
      />

      {/* ── انتخاب دوره ── */}
      <nav aria-label="دوره" className="flex items-center gap-2 flex-wrap">
        <Link
          href="/admin/topics?track=UI"
          aria-current={track === "UI" ? "page" : undefined}
          className={chip(track === "UI")}
        >
          رابط کاربری
          <span className="text-[var(--ink-4)] tabular-nums">{toPersianDigits(uiCount)}</span>
        </Link>
        <Link
          href="/admin/topics?track=UX"
          aria-current={track === "UX" ? "page" : undefined}
          className={chip(track === "UX")}
        >
          تجربه کاربری
          <span className="text-[var(--ink-4)] tabular-nums">{toPersianDigits(uxCount)}</span>
        </Link>
      </nav>

      <StatGrid cols={3}>
        <StatCard label="در این فهرست" value={toPersianDigits(topics.length)} icon={ListFilter} tone="var(--info)" />
        <StatCard label="در فرم دیده می‌شن" value={toPersianDigits(shown)} icon={Eye} tone="var(--ok)" />
        <StatCard label="پیشنهادی" value={toPersianDigits(recommended)} icon={Star} tone="var(--warn)" />
      </StatGrid>

      {/* ── فیلتر ── */}
      <Toolbar>
        <form
          method="GET"
          action="/admin/topics"
          className="grid grid-cols-1 sm:grid-cols-[1fr_12rem_auto] gap-2.5"
        >
          <input type="hidden" name="track" value={track} />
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
              aria-label="جستجو در عنوان یا توضیح"
              placeholder="جستجو در عنوان یا توضیح"
              className={`${field} pr-9`}
            />
          </div>

          <select name="cat" defaultValue={cat} aria-label="دسته" className={field}>
            <option value="">همهٔ دسته‌ها</option>
            {allCats
              .map((c) => c.category)
              .filter(Boolean)
              .map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
          </select>

          <div className="flex items-center gap-2">
            <Button type="submit" variant="primary" icon={Search}>
              فیلتر
            </Button>
            {(q || cat) && (
              <ButtonLink href={`/admin/topics?track=${track}`} variant="ghost">
                پاک کردن
              </ButtonLink>
            )}
          </div>
        </form>
      </Toolbar>

      {/* ── جدول ── */}
      <Card>
        {topics.length === 0 ? (
          <EmptyState
            icon={Lightbulb}
            title={q || cat ? "چیزی با این فیلترها پیدا نشد" : "هنوز موضوعی ثبت نشده"}
            description={q || cat ? undefined : "از دکمهٔ «موضوع جدید» بالای صفحه اضافه کن."}
          />
        ) : (
          <TableWrap sticky>
            <table className={`${table} min-w-[820px]`}>
              <thead>
                <tr>
                  <th className={`${th} w-11`}>
                    <span className="sr-only">پیشنهادی</span>
                  </th>
                  <th className={th}>عنوان موضوع</th>
                  <th className={th}>دسته</th>
                  <th className={th}>سختی</th>
                  <th className={th}>توضیح</th>
                  <th className={th}>
                    <span className="sr-only">کارها</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {topics.map((t) => (
                  <TopicRow
                    key={t.id}
                    topic={{
                      id: t.id,
                      track: t.track,
                      title: t.title,
                      category: t.category,
                      platform: t.platform,
                      difficulty: t.difficulty,
                      detail: t.detail,
                      recommended: t.recommended,
                      active: t.active,
                    }}
                  />
                ))}
              </tbody>
            </table>
          </TableWrap>
        )}
      </Card>
    </Page>
  );
}
