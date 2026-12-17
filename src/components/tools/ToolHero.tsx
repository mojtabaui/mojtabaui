import type { ToolArtKey } from "@/components/tools/ToolArt";
import PageHero, { HeroArt, HeroArtStack } from "@/components/PageHero";
import { TOOLS } from "@/lib/tools/registry";

/** تصویر هر مسیر: طولانی‌ترین آدرسِ ابزار که مسیر فعلی باهاش شروع می‌شه */
function artFor(path: string): ToolArtKey | null {
  const match = TOOLS.filter((t) => path === t.href || path.startsWith(t.href + "/")).sort((a, b) => b.href.length - a.href.length)[0];
  return match?.art ?? null;
}

/**
 * سربرگِ صفحه‌های ابزار و منابع: همون PageHero مشترک، با تصویرسازیِ همون ابزار
 * (همونی که روی کارتش هست). صفحهٔ هاب ابزارها یک دسته از چندتاشون رو نشون می‌ده.
 */
export default function ToolHero({
  path,
  eyebrow,
  title,
  body,
  back,
  art,
}: {
  /** آدرس صفحه؛ برای انتخاب تصویر. از هدر خونده نمی‌شه تا صفحه ایستا بمونه */
  path: string;
  eyebrow: string;
  title: string;
  body: string;
  back?: { href: string; label: string };
  /** پیش‌فرض از روی آدرس صفحه پیدا می‌شه؛ null یعنی بدون تصویر */
  art?: ToolArtKey | null;
}) {
  const key = art === undefined ? artFor(path) : art;
  const aside =
    path === "/tools" ? <HeroArtStack arts={["color", "brief", "components"]} /> : key ? <HeroArt art={key} /> : undefined;

  return (
    <PageHero
      eyebrow={eyebrow}
      title={title}
      body={body}
      crumbs={
        back
          ? [
              ...(back.href.startsWith("/tools/") ? [{ href: "/tools", label: "ابزارها" }] : []),
              { href: back.href, label: back.label },
              { label: title },
            ]
          : undefined
      }
      aside={aside}
    />
  );
}
