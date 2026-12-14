import type { ReactNode } from "react";
import { Callouts, Icon, K, Lines, type Diagram } from "../kit";

/**
 * متن نمودار با تراز صریح. با direction="rtl"، textAnchor="start" یعنی
 * لبهٔ راست متن روی x می‌شینه و "end" یعنی لبهٔ چپ؛ اینجا اسم‌گذاری
 * رو صریح کردیم تا جای متن‌ها گیج‌کننده نباشه.
 */
function Tx({
  x,
  y,
  children,
  align = "right",
  size = 12,
  weight = 400,
  fill = K.ink,
  ltr = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  align?: "right" | "left" | "center";
  size?: number;
  weight?: number;
  fill?: string;
  ltr?: boolean;
}) {
  const anchor =
    align === "center" ? "middle" : ltr ? (align === "left" ? "start" : "end") : align === "right" ? "start" : "end";
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
      direction={ltr ? "ltr" : "rtl"}
      dominantBaseline="central"
      style={{ fontFamily: "inherit" }}
    >
      {children}
    </text>
  );
}

/** نشانگر تایپ */
const Caret = ({ x, y }: { x: number; y: number }) => (
  <line x1={x} y1={y - 9} x2={x} y2={y + 9} stroke={K.purple} strokeWidth={1.6} />
);

/** نمودارهای دستهٔ ورودی‌ها. ترتیب شماره‌ها = ترتیب anatomy در داده */
export const INPUTS_DIAGRAMS: Record<string, Diagram> = {
  "text-field": ({ callouts }) => (
    <g>
      <Tx x={270} y={58} size={11} weight={700} fill={K.body}>
        نام کامل
      </Tx>
      <rect x={90} y={72} width={180} height={46} rx={12} fill={K.white} stroke={K.ink} strokeWidth={1.4} />
      <Icon name="user" x={250} y={95} color={K.muted} />
      <Tx x={234} y={95} size={13}>
        مینا رضایی
      </Tx>
      <Caret x={172} y={95} />
      <Tx x={270} y={134} size={10} fill={K.muted}>
        همون اسمی که روی گواهی میاد
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [274, 58, 306, 44],
          [90, 95, 54, 95],
          [180, 95, 122, 44],
          [250, 95, 306, 100],
          [150, 134, 110, 166],
        ]}
      />
    </g>
  ),

  textarea: ({ callouts }) => (
    <g>
      <Tx x={280} y={32} size={11} weight={700} fill={K.body}>
        دربارهٔ پروژه
      </Tx>
      <rect x={80} y={44} width={200} height={106} rx={12} fill={K.white} stroke={K.faint} strokeWidth={1.2} />
      <Lines x={264} y={60} widths={[168, 150, 172, 96]} gap={14} h={5} fill="#d9d2c8" />
      <path d="M86 136 L98 148 M86 142 L92 148" stroke={K.muted} strokeWidth={1.3} strokeLinecap="round" />
      <Tx x={280} y={164} size={10} fill={K.muted}>
        حداقل دو جمله
      </Tx>
      <Tx x={80} y={164} size={10} fill={K.body} align="left">
        ۱۲۰ از ۵۰۰
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [284, 32, 316, 24],
          [280, 100, 316, 100],
          [150, 62, 112, 22],
          [90, 144, 50, 144],
          [134, 164, 162, 188],
        ]}
      />
    </g>
  ),

  select: ({ callouts }) => (
    <g>
      <Tx x={250} y={24} size={11} weight={700} fill={K.body}>
        استان
      </Tx>
      <rect x={110} y={36} width={140} height={38} rx={11} fill={K.white} stroke={K.ink} strokeWidth={1.4} />
      <Tx x={236} y={55} size={12}>
        تهران
      </Tx>
      <Icon name="chevron-down" x={128} y={55} />
      <rect x={110} y={83} width={140} height={100} rx={12} fill={K.line} opacity={0.6} />
      <rect x={110} y={80} width={140} height={100} rx={12} fill={K.white} stroke={K.line} />
      <Tx x={236} y={97} size={11.5} fill={K.body}>
        البرز
      </Tx>
      <rect x={116} y={114} width={128} height={26} rx={8} fill={K.purpleSoft} />
      <Tx x={236} y={127} size={11.5} weight={700}>
        تهران
      </Tx>
      <Icon name="check" x={130} y={127} color={K.purple} size={14} />
      <Tx x={236} y={157} size={11.5} fill={K.body}>
        فارس
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [254, 24, 288, 22],
          [250, 62, 296, 66],
          [128, 55, 78, 40],
          [110, 160, 70, 160],
          [116, 127, 70, 112],
        ]}
      />
    </g>
  ),

  combobox: ({ callouts }) => (
    <g>
      <Tx x={260} y={22} size={11} weight={700} fill={K.body}>
        شهر
      </Tx>
      <rect x={100} y={34} width={160} height={38} rx={11} fill={K.white} stroke={K.purple} strokeWidth={1.6} />
      <Tx x={246} y={53} size={12.5}>
        شیر
      </Tx>
      <Caret x={224} y={53} />
      <Icon name="chevron-down" x={118} y={53} color={K.muted} />
      <rect x={100} y={80} width={160} height={70} rx={12} fill={K.white} stroke={K.line} />
      <rect x={106} y={86} width={148} height={26} rx={8} fill={K.sand} />
      <Tx x={244} y={99} size={11.5}>
        <tspan fontWeight={700}>شیر</tspan>
        <tspan fill={K.muted}>از</tspan>
      </Tx>
      <Tx x={244} y={130} size={11.5}>
        <tspan fontWeight={700}>شیر</tspan>
        <tspan fill={K.muted}>وان</tspan>
      </Tx>
      <Tx x={180} y={170} size={10} fill={K.muted} align="center">
        ۲ نتیجه
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [264, 22, 296, 22],
          [260, 60, 298, 66],
          [118, 53, 68, 40],
          [100, 130, 62, 130],
          [232, 99, 298, 108],
        ]}
      />
    </g>
  ),

  checkbox: ({ callouts }) => (
    <g>
      <Tx x={260} y={36} size={12.5} weight={700}>
        مهارت‌هات
      </Tx>
      {[
        { y: 72, label: "فیگما", on: true },
        { y: 104, label: "طراحی تعاملی", on: true },
        { y: 136, label: "تحقیق کاربر", on: false },
      ].map((r) => (
        <g key={r.y}>
          <rect
            x={242}
            y={r.y - 9}
            width={18}
            height={18}
            rx={5}
            fill={r.on ? K.ink : K.white}
            stroke={r.on ? K.ink : K.faint}
            strokeWidth={1.6}
          />
          {r.on && <Icon name="check" x={251} y={r.y} color={K.white} size={13} />}
          <Tx x={232} y={r.y} size={12}>
            {r.label}
          </Tx>
        </g>
      ))}
      <Callouts
        on={callouts}
        points={[
          [260, 136, 296, 150],
          [251, 72, 296, 80],
          [150, 104, 112, 104],
          [264, 36, 298, 30],
        ]}
      />
    </g>
  ),

  radio: ({ callouts }) => (
    <g>
      <Tx x={262} y={36} size={12.5} weight={700}>
        روش ارسال
      </Tx>
      {[
        { y: 72, label: "پست پیشتاز", on: false },
        { y: 104, label: "پیک فوری", on: true },
        { y: 136, label: "تحویل حضوری", on: false },
      ].map((r) => (
        <g key={r.y}>
          <circle
            cx={252}
            cy={r.y}
            r={9}
            fill={K.white}
            stroke={r.on ? K.ink : K.faint}
            strokeWidth={r.on ? 1.8 : 1.6}
          />
          {r.on && <circle cx={252} cy={r.y} r={4.5} fill={K.ink} />}
          <Tx x={234} y={r.y} size={12}>
            {r.label}
          </Tx>
        </g>
      ))}
      <Callouts
        on={callouts}
        points={[
          [266, 36, 300, 28],
          [261, 72, 298, 72],
          [252, 104, 298, 112],
          [148, 136, 110, 152],
        ]}
      />
    </g>
  ),

  switch: ({ callouts }) => (
    <g>
      <rect x={50} y={60} width={260} height={80} rx={14} fill={K.white} stroke={K.line} />
      <Tx x={290} y={88} size={13} weight={700}>
        حالت تاریک
      </Tx>
      <Tx x={290} y={110} size={10} fill={K.muted}>
        رنگ‌ها برای شب تنظیم می‌شن
      </Tx>
      {/* روشن در RTL: دستگیره سمت چپ */}
      <rect x={70} y={86} width={52} height={28} rx={14} fill={K.ink} />
      <circle cx={84} cy={100} r={11} fill={K.white} />
      <Icon name="check" x={84} y={100} color={K.ink} size={12} />
      <Callouts
        on={callouts}
        points={[
          [112, 114, 112, 168],
          [84, 89, 84, 34],
          [79, 100, 30, 100],
          [294, 88, 334, 60],
        ]}
      />
    </g>
  ),

  slider: ({ callouts }) => (
    <g>
      {/* RTL: کمینه سمت راست، بیشینه سمت چپ */}
      <rect x={60} y={108} width={240} height={6} rx={3} fill={K.line} />
      <rect x={204} y={107} width={96} height={8} rx={4} fill={K.ink} />
      <rect x={180} y={60} width={48} height={26} rx={8} fill={K.ink} />
      <path d="M198 86 L204 93 L210 86 Z" fill={K.ink} />
      <Tx x={204} y={73} size={11} weight={700} fill={K.white} align="center">
        ۴۰٪
      </Tx>
      <circle cx={204} cy={111} r={11} fill={K.white} stroke={K.ink} strokeWidth={2} />
      <Tx x={300} y={136} size={10.5} fill={K.muted}>
        ۰٪
      </Tx>
      <Tx x={60} y={136} size={10.5} fill={K.muted} align="left">
        ۱۰۰٪
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [110, 111, 100, 60],
          [262, 111, 270, 60],
          [204, 122, 204, 166],
          [180, 73, 150, 46],
          [300, 140, 334, 160],
        ]}
      />
    </g>
  ),

  "date-picker": ({ callouts }) => {
    const col = (i: number) => 310 - i * 40;
    const days = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
    const rows = [
      [null, null, 1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10, 11, 12],
      [13, 14, 15, 16, 17, 18, 19],
    ];
    const fa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
    return (
      <g>
        <rect x={200} y={12} width={140} height={32} rx={9} fill={K.white} stroke={K.ink} strokeWidth={1.4} />
        <Tx x={322} y={28} size={11.5}>
          ۱۴۰۵/۰۴/۱۵
        </Tx>
        <Icon name="calendar" x={218} y={28} color={K.muted} size={14} />
        <rect x={40} y={52} width={300} height={120} rx={14} fill={K.white} stroke={K.line} />
        <Icon name="chevron-right" x={320} y={68} color={K.muted} size={14} />
        <Tx x={190} y={68} size={11.5} weight={700} align="center">
          تیر ۱۴۰۵
        </Tx>
        <Icon name="chevron-left" x={60} y={68} color={K.ink} size={14} />
        {days.map((d, i) => (
          <Tx key={d} x={col(i)} y={88} size={10} fill={i === 6 ? K.red : K.muted} align="center">
            {d}
          </Tx>
        ))}
        {rows.map((r, ri) =>
          r.map((n, i) => {
            if (n === null) return null;
            const y = 110 + ri * 22;
            const selected = n === 15;
            const today = n === 6;
            return (
              <g key={n}>
                {selected && <circle cx={col(i)} cy={y} r={10} fill={K.ink} />}
                {today && <circle cx={col(i)} cy={y} r={10} fill="none" stroke={K.purple} strokeWidth={1.4} />}
                <Tx
                  x={col(i)}
                  y={y}
                  size={10.5}
                  weight={selected ? 700 : 400}
                  fill={selected ? K.white : i === 6 ? K.red : K.ink}
                  align="center"
                >
                  {fa(n)}
                </Tx>
              </g>
            );
          }),
        )}
        <Callouts
          on={callouts}
          points={[
            [200, 28, 166, 28],
            [52, 68, 22, 64],
            [70, 88, 22, 96],
            [230, 164, 230, 188],
            [320, 132, 350, 132],
          ]}
        />
      </g>
    );
  },

  "file-upload": ({ callouts }) => (
    <g>
      <rect
        x={40}
        y={12}
        width={280}
        height={104}
        rx={14}
        fill={K.cream}
        stroke={K.faint}
        strokeWidth={1.4}
        strokeDasharray="5 4"
      />
      <circle cx={180} cy={36} r={14} fill={K.white} stroke={K.line} />
      <Icon name="upload" x={180} y={36} size={15} />
      <Tx x={180} y={62} size={11} fill={K.body} align="center">
        فایل رو اینجا رها کن یا
      </Tx>
      <rect x={138} y={76} width={84} height={26} rx={8} fill={K.ink} />
      <Tx x={180} y={89} size={10.5} weight={700} fill={K.white} align="center">
        انتخاب فایل
      </Tx>
      <Tx x={320} y={128} size={9.5} fill={K.muted}>
        PDF یا JPG، حداکثر ۵ مگابایت
      </Tx>
      <rect x={40} y={142} width={280} height={46} rx={12} fill={K.white} stroke={K.line} />
      <rect x={284} y={152} width={22} height={26} rx={5} fill={K.purpleSoft} />
      <path d="M290 161h10M290 166h10M290 171h6" stroke={K.purple} strokeWidth={1.2} strokeLinecap="round" />
      <Tx x={274} y={157} size={11} ltr>
        resume.pdf
      </Tx>
      <Tx x={108} y={157} size={9.5} fill={K.muted} align="left">
        ۶۰٪
      </Tx>
      <rect x={108} y={170} width={166} height={4} rx={2} fill={K.line} />
      <rect x={174} y={170} width={100} height={4} rx={2} fill={K.purple} />
      <Icon name="close" x={64} y={165} color={K.muted} size={14} />
      <Callouts
        on={callouts}
        points={[
          [40, 40, 18, 40],
          [166, 36, 110, 34],
          [222, 89, 264, 96],
          [325, 128, 344, 128],
          [40, 165, 18, 165],
        ]}
      />
    </g>
  ),

  search: ({ callouts }) => (
    <g>
      <rect x={60} y={26} width={240} height={40} rx={20} fill={K.white} stroke={K.ink} strokeWidth={1.4} />
      <Icon name="search" x={280} y={46} />
      <Tx x={264} y={46} size={13}>
        مودال
      </Tx>
      <Caret x={226} y={46} />
      <circle cx={82} cy={46} r={10} fill={K.sand} />
      <Icon name="close" x={82} y={46} size={12} color={K.body} />
      <rect x={60} y={74} width={240} height={110} rx={14} fill={K.white} stroke={K.line} />
      <rect x={66} y={82} width={228} height={28} rx={9} fill={K.sand} />
      {[
        { y: 96, a: "مودال", b: " یا باتم شیت" },
        { y: 124, a: "مودال", b: " تأیید حذف" },
        { y: 152, a: "مودال", b: " تمام‌صفحه" },
      ].map((r) => (
        <g key={r.y}>
          <Icon name="search" x={280} y={r.y} size={12} color={K.muted} />
          <Tx x={266} y={r.y} size={11.5}>
            <tspan fontWeight={700}>{r.a}</tspan>
            <tspan fill={K.muted}>{r.b}</tspan>
          </Tx>
        </g>
      ))}
      <Callouts
        on={callouts}
        points={[
          [280, 46, 326, 40],
          [180, 26, 180, 10],
          [72, 46, 30, 46],
          [60, 140, 30, 140],
        ]}
      />
    </g>
  ),
};
