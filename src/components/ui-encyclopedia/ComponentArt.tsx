import { DiagramFrame } from "./kit";
import { DIAGRAMS } from "./registry";

/**
 * نمودار یک کامپوننت. با callouts شماره‌های آناتومی رو می‌کشه؛ بدونش
 * همون طرح، تصویر کوچک کارت فهرسته.
 */
export default function ComponentArt({
  slug,
  callouts = false,
  title,
  className = "",
}: {
  slug: string;
  callouts?: boolean;
  title?: string;
  className?: string;
}) {
  const Draw = DIAGRAMS[slug];
  if (!Draw) return null;
  return (
    <DiagramFrame title={title} className={className}>
      <Draw callouts={callouts} />
    </DiagramFrame>
  );
}
