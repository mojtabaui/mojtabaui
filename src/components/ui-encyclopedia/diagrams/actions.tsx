import { Callouts, Icon, K, T, type Diagram } from "../kit";

/** نمودارهای دستهٔ اکشن‌ها. ترتیب شماره‌ها = ترتیب anatomy در داده */
export const ACTION_DIAGRAMS: Record<string, Diagram> = {
  button: ({ callouts }) => (
    <g>
      {/* دکمهٔ اصلی */}
      <rect x={110} y={78} width={150} height={44} rx={14} fill={K.ink} />
      <Icon name="plus" x={238} y={100} color={K.white} />
      <T x={224} y={100} size={13} weight={700} fill={K.white}>
        افزودن پروژه
      </T>
      {/* دکمهٔ ثانویه برای مقایسه */}
      <rect x={30} y={146} width={90} height={30} rx={10} fill={K.white} stroke={K.faint} />
      <T x={75} y={161} size={10.5} weight={700} anchor="middle">
        انصراف
      </T>
      <Callouts
        on={callouts}
        points={[
          [110, 90, 70, 52],
          [178, 100, 170, 40],
          [238, 100, 290, 52],
        ]}
      />
    </g>
  ),
  "icon-button": ({ callouts }) => (
    <g>
      {/* نوار ابزار با سه دکمهٔ آیکنی؛ دکمهٔ وسط در حالت هاور */}
      <rect x={96} y={106} width={168} height={48} rx={14} fill={K.white} stroke={K.line} />
      <Icon name="upload" x={240} y={130} color={K.body} />
      <circle cx={180} cy={130} r={20} fill={K.sand} />
      <Icon name="heart" x={180} y={130} color={K.ink} />
      <Icon name="more" x={120} y={130} color={K.body} />
      {/* راهنمای شناور */}
      <rect x={146} y={60} width={68} height={28} rx={8} fill={K.ink} />
      <path d="M175 88l5 6 5-6z" fill={K.ink} />
      <T x={180} y={74} size={11} weight={700} fill={K.white} anchor="middle">
        پسندیدن
      </T>
      <Callouts
        on={callouts}
        points={[
          [160, 130, 60, 92],
          [180, 136, 180, 182],
          [214, 70, 292, 48],
        ]}
      />
    </g>
  ),
  fab: ({ callouts }) => (
    <g>
      {/* قاب گوشی */}
      <rect x={120} y={12} width={120} height={184} rx={18} fill={K.white} stroke={K.faint} />
      <T x={226} y={32} size={11} weight={700}>
        پیام‌ها
      </T>
      <line x1={120} y1={46} x2={240} y2={46} stroke={K.line} />
      {[66, 96, 126].map((y) => (
        <g key={y}>
          <circle cx={220} cy={y} r={9} fill={K.sand} />
          <rect x={150} y={y - 6} width={58} height={5} rx={2.5} fill={K.line} />
          <rect x={170} y={y + 3} width={38} height={4} rx={2} fill={K.line} />
        </g>
      ))}
      {/* FAB گسترده در پایینِ انتهای خط؛ در راست‌به‌چپ یعنی پایین چپ */}
      <rect x={130} y={150} width={84} height={32} rx={12} fill={K.ink} />
      <Icon name="edit" x={202} y={166} color={K.white} size={14} />
      <T x={192} y={166} size={10} weight={700} fill={K.white}>
        پیام جدید
      </T>
      <Callouts
        on={callouts}
        points={[
          [130, 160, 76, 132],
          [202, 160, 292, 118],
          [162, 174, 92, 190],
        ]}
      />
    </g>
  ),
  link: ({ callouts }) => (
    <g>
      {/* لینک درون‌متنی وسط پاراگراف */}
      <text
        x={302}
        y={72}
        fontSize={13}
        fontWeight={700}
        fill={K.purple}
        textAnchor="start"
        direction="rtl"
        dominantBaseline="central"
        textDecoration="underline"
        style={{ fontFamily: "inherit", textDecoration: "underline", textUnderlineOffset: 4 }}
      >
        راهنمای انتخاب فونت
      </text>
      <rect x={58} y={69} width={92} height={6} rx={3} fill={K.line} />
      <rect x={58} y={97} width={244} height={6} rx={3} fill={K.line} />
      <rect x={146} y={117} width={156} height={6} rx={3} fill={K.line} />
      {/* لینک مستقل با فلش */}
      <text
        x={302}
        y={160}
        fontSize={12}
        fontWeight={700}
        fill={K.purple}
        textAnchor="start"
        direction="rtl"
        dominantBaseline="central"
        style={{ fontFamily: "inherit" }}
      >
        مشاهدهٔ همه
      </text>
      <Icon name="arrow-left" x={212} y={160} color={K.purple} size={14} />
      <Callouts
        on={callouts}
        points={[
          [280, 66, 316, 32],
          [236, 81, 200, 40],
          [212, 166, 160, 186],
        ]}
      />
    </g>
  ),
  "split-button": ({ callouts }) => (
    <g>
      {/* بخش اصلی راست، فلش چپ */}
      <rect x={120} y={40} width={130} height={40} rx={12} fill={K.ink} />
      <T x={228} y={60} size={12.5} weight={700} fill={K.white}>
        ذخیره
      </T>
      <line x1={160} y1={48} x2={160} y2={72} stroke={K.white} strokeOpacity={0.3} />
      <Icon name="chevron-down" x={140} y={60} color={K.white} size={14} />
      {/* منوی بازشده، هم‌تراز با لبهٔ راست */}
      <rect x={126} y={88} width={124} height={84} rx={12} fill={K.white} stroke={K.line} />
      <rect x={132} y={94} width={112} height={24} rx={7} fill={K.sand} />
      <T x={238} y={106} size={10.5}>
        ذخیره به‌عنوان…
      </T>
      <T x={238} y={130} size={10.5}>
        ذخیره به‌عنوان قالب
      </T>
      <T x={238} y={154} size={10.5}>
        ذخیره و انتشار
      </T>
      <Callouts
        on={callouts}
        points={[
          [236, 74, 292, 92],
          [160, 46, 160, 16],
          [136, 66, 74, 50],
          [126, 140, 74, 140],
        ]}
      />
    </g>
  ),
  "segmented-button": ({ callouts }) => (
    <g>
      <rect x={60} y={80} width={240} height={40} rx={12} fill={K.white} stroke={K.faint} />
      {/* تکهٔ انتخاب‌شده، اولین تکه از راست */}
      <rect x={222} y={83} width={75} height={34} rx={9} fill={K.ink} />
      <Icon name="check" x={278} y={100} color={K.white} size={14} />
      <T x={266} y={100} size={12} weight={700} fill={K.white}>
        روز
      </T>
      <T x={180} y={100} size={12} anchor="middle">
        هفته
      </T>
      <T x={100} y={100} size={12} anchor="middle">
        ماه
      </T>
      <line x1={140} y1={89} x2={140} y2={111} stroke={K.faint} />
      <Callouts
        on={callouts}
        points={[
          [60, 92, 30, 52],
          [254, 84, 290, 46],
          [180, 108, 196, 160],
          [140, 111, 110, 160],
        ]}
      />
    </g>
  ),
};
