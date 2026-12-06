import CopyBtn from "./CopyBtn";
import { Rich, plain } from "./Rich";

export type Prompt = { title: string; h: string; text: string };
export type Chapter = { n: number; title: string; prompts: Prompt[] };

const FA = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** فقط پرامپت‌های آماده‌ی کپی، فصل به فصل */
export default function Guide({ chapters }: { chapters: Chapter[] }) {
  return (
    <div className="space-y-12">
      {chapters.map((c) => (
        <section key={c.n} id={`ch${c.n}`} className="scroll-mt-32">
          <h2 className="mb-5 border-b-2 border-neutral-900 pb-2 text-2xl font-black">
            <span className="text-[#d63a2a]">{c.n ? `فصل ${FA(c.n)} · ` : ""}</span>
            {c.title}
          </h2>
          <div className="space-y-5">
            {c.prompts.map((p, i) => (
              <div key={i} className="rounded-2xl border border-black/10 bg-white p-4 shadow-[4px_4px_0_#1b1612]">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold leading-7"><Rich text={p.title} /></h3>
                    <span className="text-xs font-bold text-[#d63a2a]"><Rich text={p.h} /></span>
                  </div>
                  <CopyBtn text={plain(p.text)} />
                </div>
                <p className="text-[15px] leading-8 text-neutral-800"><Rich text={p.text} /></p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
