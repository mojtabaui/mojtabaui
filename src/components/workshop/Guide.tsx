import Image from "next/image";
import CopyBtn from "./CopyBtn";
import { Rich, plain } from "./Rich";

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Chapter = { n: number; title: string; lead: string; items?: string[]; slides: any[] };

const FA = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** جعبه‌ی پرامپت با دکمه‌ی کپی */
function Prompt({ h, text }: { h?: string; text: string }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-[4px_4px_0_#1b1612]">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="rounded bg-[#d63a2a] px-2 py-0.5 text-xs font-bold text-white">
          <Rich text={h || "پرامپت"} />
        </span>
        <CopyBtn text={plain(text)} />
      </div>
      <p className="text-[15px] leading-8 text-neutral-800"><Rich text={text} /></p>
    </div>
  );
}

function Body({ s }: { s: any }) {
  switch (s.t) {
    case "bullets":
      return (
        <ul className="space-y-2">
          {s.items.map((x: string, i: number) => (
            <li key={i} className="flex gap-2 leading-7"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d63a2a]" /><span><Rich text={x} /></span></li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {s.cards.map((c: any, i: number) => (
            <div key={i} className="rounded-xl border border-black/10 bg-white p-3.5">
              {c.tag && <span className="mb-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold"><Rich text={c.tag} /></span>}
              <h4 className="font-bold text-[#d63a2a]"><Rich text={c.h} /></h4>
              {c.p && <p className="mt-1 text-sm leading-6 text-neutral-700"><Rich text={c.p} /></p>}
              {c.ex && <p className="mt-2 border-t border-dashed border-black/15 pt-2 text-[13px] leading-6 text-[#b02a1d]"><Rich text={c.ex} /></p>}
            </div>
          ))}
        </div>
      );
    case "steps":
      return (
        <ol className="space-y-3">
          {s.steps.map((x: any, i: number) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d63a2a] text-sm font-bold text-white">{FA(i + 1)}</span>
              <div><b className="block leading-7"><Rich text={x.b} /></b>{x.s && <span className="text-sm leading-6 text-neutral-700"><Rich text={x.s} /></span>}</div>
            </li>
          ))}
        </ol>
      );
    case "chat":
      return (
        <div className="space-y-3">
          {s.msgs.map((m: any, i: number) => {
            const me = m.who !== "ai";
            const full = [m.text, ...(m.list || [])].filter(Boolean).join("\n");
            return (
              <div key={i} className={`rounded-2xl p-3.5 ${me ? "bg-neutral-900 text-white" : "border border-black/10 bg-white"}`}>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <span className={`text-xs font-bold ${me ? "text-amber-200" : "text-[#d63a2a]"}`}>{me ? "تو می‌نویسی" : "ChatGPT جواب می‌ده"}</span>
                  {me && <span className="[&>button]:bg-white [&>button]:text-neutral-900"><CopyBtn text={plain(full)} /></span>}
                </div>
                {m.text && <p className="text-[15px] leading-7"><Rich text={m.text} /></p>}
                {m.list && <ol className="mt-1 list-decimal space-y-1 pr-5 text-[15px] leading-7">{m.list.map((x: string, j: number) => <li key={j}><Rich text={x} /></li>)}</ol>}
              </div>
            );
          })}
        </div>
      );
    case "vs": {
      const col = (x: any, good: boolean) => (
        <div className={`rounded-xl border p-3.5 ${good ? "border-[#d63a2a] bg-white" : "border-black/10 bg-black/[.03]"}`}>
          <span className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${good ? "bg-[#d63a2a] text-white" : "bg-neutral-200"}`}><Rich text={x.h || (good ? "قوی ✓" : "ضعیف ✕")} /></span>
          {x.items ? <ul className="list-disc space-y-1 pr-5 text-[15px] leading-7">{x.items.map((t: string, i: number) => <li key={i}><Rich text={t} /></li>)}</ul> : <p className="text-[15px] leading-7"><Rich text={x.text} /></p>}
          {x.why && <p className="mt-2 text-[13px] leading-6 text-[#b02a1d]"><Rich text={x.why} /></p>}
        </div>
      );
      return <div className="grid gap-3 sm:grid-cols-2">{col(s.bad, false)}{col(s.good, true)}</div>;
    }
    case "rows":
      return (
        <div className="divide-y divide-black/10 rounded-xl border border-black/10 bg-white">
          {s.rows.map((r: string[], i: number) => {
            const isPrompt = /^[«"]/.test(plain(r[1]).trim());
            return (
              <div key={i} className="grid gap-1 p-3 sm:grid-cols-[2fr_3fr] sm:gap-4">
                <span className="font-semibold leading-7"><Rich text={r[0]} /></span>
                <span className="flex items-start justify-between gap-2 leading-7 text-[#b02a1d]">
                  <span><Rich text={r[1]} /></span>
                  {isPrompt && <CopyBtn text={plain(r[1]).replace(/^[«"]|[»"]$/g, "")} />}
                </span>
              </div>
            );
          })}
        </div>
      );
    case "tpl":
      return <div className="space-y-4">{s.tpls.map((t: any, i: number) => <Prompt key={i} h={t.h} text={t.text} />)}</div>;
    case "vocab":
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          {s.cols.map((c: any, i: number) => (
            <div key={i}>
              <h4 className="mb-2 font-bold text-[#d63a2a]"><Rich text={c.h} /></h4>
              <div className="flex flex-wrap gap-1.5">{c.words.map((w: string, j: number) => <span key={j} className="rounded-full border border-black/15 bg-white px-2.5 py-1 text-sm"><Rich text={w} /></span>)}</div>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full text-sm">
            <thead><tr className="bg-neutral-900 text-white">{s.head.map((h: string, i: number) => <th key={i} className="p-2.5 text-start font-bold"><Rich text={h} /></th>)}</tr></thead>
            <tbody>{s.rows.map((r: string[], i: number) => <tr key={i} className="border-t border-black/10">{r.map((c, j) => <td key={j} className={`p-2.5 leading-6 ${j === 0 ? "font-semibold text-[#d63a2a]" : ""}`}><Rich text={c} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    case "big":
      return <p className="text-xl font-black leading-10"><Rich text={s.big} /></p>;
    case "pairs":
      return (
        <div className="grid gap-5 sm:grid-cols-2">
          {s.pairs.map((p: any, i: number) => (
            <div key={i} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {[p.bad, p.good].map((src: string, j: number) => (
                  <figure key={j} className="relative">
                    <Image src={`/workshop/${src}`} alt="" width={400} height={400} className={`aspect-square w-full rounded-lg border-2 object-cover ${j ? "border-[#d63a2a]" : "border-black/20"}`} />
                    <figcaption className="mt-1 text-center text-xs font-bold">{j ? "پرامپت دقیق ✓" : "پرامپت ساده ✕"}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="text-sm leading-6 text-neutral-600"><b>ساده:</b> <Rich text={p.simple} /></p>
              <Prompt h="پرامپت دقیق" text={p.detailed} />
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

export default function Guide({ chapters }: { chapters: Chapter[] }) {
  return (
    <div className="space-y-14">
      {chapters.map((c) => (
        <section key={c.n} id={`ch${c.n}`} className="scroll-mt-32">
          <header className="mb-6 border-b-2 border-neutral-900 pb-3">
            <p className="text-sm font-bold text-[#d63a2a]">{c.n ? `فصل ${FA(c.n)}` : "قبل از شروع"}</p>
            <h2 className="text-3xl font-black">{c.title}</h2>
            {c.lead && <p className="mt-2 leading-7 text-neutral-700"><Rich text={c.lead} /></p>}
          </header>
          <div className="space-y-8">
            {c.slides.map((s, i) => (
              <article key={i} className="space-y-3">
                {s.title && <h3 className="text-lg font-black"><Rich text={s.title} /></h3>}
                {s.lead && <p className="text-[15px] leading-7 text-neutral-700"><Rich text={s.lead} /></p>}
                <Body s={s} />
                {(s.note || s.sub) && <p className="rounded-xl bg-neutral-900 px-4 py-2.5 text-sm leading-7 text-white"><Rich text={s.note || s.sub} /></p>}
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
