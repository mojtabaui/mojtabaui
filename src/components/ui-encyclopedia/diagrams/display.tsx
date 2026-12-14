import { Callouts, Icon, K, Lines, T, type Diagram } from "../kit";

/**
 * نمودارهای دستهٔ نمایش محتوا. ترتیب شماره‌ها = ترتیب anatomy در داده.
 * متن‌ها با anchor="middle" کشیده شدن تا به رفتار text-anchor در جهت
 * راست‌به‌چپ مرورگرها وابسته نباشن.
 */

const tableRows = [
  { id: "#۱۰۲۴", date: "۱۴۰۵/۰۹/۲۰", amount: "۴۲۰٬۰۰۰", status: "پرداخت", ok: true },
  { id: "#۱۰۲۳", date: "۱۴۰۵/۰۹/۱۸", amount: "۱٬۲۵۰٬۰۰۰", status: "پرداخت", ok: true },
  { id: "#۱۰۲۲", date: "۱۴۰۵/۰۹/۱۵", amount: "۸۸۰٬۰۰۰", status: "لغو", ok: false },
];

export const DISPLAY_DIAGRAMS: Record<string, Diagram> = {
  card: ({ callouts }) => (
    <g>
      <rect x={110} y={18} width={140} height={166} rx={14} fill={K.white} stroke={K.line} />
      <rect x={118} y={26} width={124} height={62} rx={8} fill={K.sand} />
      <Icon name="image" x={180} y={57} color={K.muted} size={20} />
      <T x={180} y={106} size={10.5} weight={700} anchor="middle">
        طراحی رابط کاربری
      </T>
      <Lines x={236} y={119} widths={[112, 78]} gap={10} h={5} />
      <rect x={180} y={150} width={56} height={24} rx={8} fill={K.ink} />
      <T x={208} y={162} size={9.5} weight={700} fill={K.white} anchor="middle">
        مشاهده
      </T>
      <Callouts
        on={callouts}
        points={[
          [250, 40, 300, 40],
          [138, 45, 70, 40],
          [238, 106, 300, 100],
          [130, 124, 70, 118],
          [180, 162, 70, 170],
        ]}
      />
    </g>
  ),

  list: ({ callouts }) => (
    <g>
      <rect x={60} y={20} width={240} height={156} rx={14} fill={K.white} stroke={K.line} />
      <rect x={61} y={73} width={238} height={50} fill={K.cream} />
      {[20, 72, 124].map((y0, i) => (
        <g key={y0}>
          {i > 0 && <line x1={60} y1={y0} x2={300} y2={y0} stroke={K.line} />}
          <circle cx={275} cy={y0 + 26} r={13} fill={i === 1 ? K.purpleSoft : K.sand} />
          <Icon name="user" x={275} y={y0 + 26} color={i === 1 ? K.purple : K.muted} size={14} />
          <Lines x={252} y={y0 + 16} widths={[[70, 84, 60][i]]} h={6} fill={K.ink} />
          <Lines x={252} y={y0 + 30} widths={[[104, 92, 110][i]]} h={5} />
          <Icon name="chevron-left" x={78} y={y0 + 26} color={K.muted} size={14} />
        </g>
      ))}
      <Callouts
        on={callouts}
        points={[
          [300, 98, 336, 98],
          [275, 39, 336, 40],
          [215, 39, 215, 9],
          [200, 156, 200, 188],
          [78, 46, 28, 46],
        ]}
      />
    </g>
  ),

  "data-table": ({ callouts }) => (
    <g>
      <rect x={40} y={28} width={280} height={144} rx={12} fill={K.white} stroke={K.line} />
      <path d="M52 28h256a12 12 0 0 1 12 12v14H40V40a12 12 0 0 1 12-12z" fill={K.sand} />
      {/* سرستون‌ها */}
      <rect x={297} y={35} width={12} height={12} rx={3} fill={K.white} stroke={K.faint} />
      <T x={274} y={41} size={9} weight={700} anchor="middle">
        سفارش
      </T>
      <T x={212} y={41} size={9} weight={700} anchor="middle">
        تاریخ
      </T>
      <Icon name="chevron-down" x={190} y={41} color={K.purple} size={11} />
      <T x={118} y={41} size={9} weight={700} anchor="middle">
        مبلغ
      </T>
      <T x={67} y={41} size={9} weight={700} anchor="middle">
        وضعیت
      </T>
      {/* سطرها */}
      {tableRows.map((r, i) => {
        const y = 54 + i * 30;
        const sel = i === 1;
        return (
          <g key={r.id}>
            {sel && <rect x={41} y={y} width={278} height={30} fill={K.purpleSoft} />}
            <line x1={40} y1={y} x2={320} y2={y} stroke={K.line} />
            <rect
              x={297}
              y={y + 9}
              width={12}
              height={12}
              rx={3}
              fill={sel ? K.purple : K.white}
              stroke={sel ? K.purple : K.faint}
            />
            {sel && <Icon name="check" x={303} y={y + 15} color={K.white} size={10} />}
            <T x={274} y={y + 15} size={9} anchor="middle" ltr>
              {r.id}
            </T>
            <T x={204} y={y + 15} size={9} fill={K.body} anchor="middle" ltr>
              {r.date}
            </T>
            <T x={124} y={y + 15} size={9} anchor="middle" ltr>
              {r.amount}
            </T>
            <rect x={47} y={y + 8} width={40} height={14} rx={7} fill={r.ok ? "#e3f4ec" : "#fbe7e7"} />
            <T x={67} y={y + 15} size={8} weight={700} fill={r.ok ? K.green : K.red} anchor="middle">
              {r.status}
            </T>
          </g>
        );
      })}
      {/* پانویس */}
      <line x1={40} y1={144} x2={320} y2={144} stroke={K.line} />
      <T x={272} y={158} size={9} fill={K.muted} anchor="middle">
        ۱ تا ۳ از ۴۸
      </T>
      <Icon name="chevron-right" x={86} y={158} color={K.muted} size={12} />
      <Icon name="chevron-left" x={64} y={158} color={K.ink} size={12} />
      <Callouts
        on={callouts}
        points={[
          [250, 41, 250, 12],
          [190, 41, 175, 12],
          [320, 99, 342, 99],
          [52, 129, 18, 129],
          [303, 69, 342, 62],
          [180, 158, 180, 189],
        ]}
      />
    </g>
  ),

  accordion: ({ callouts }) => (
    <g>
      <rect x={50} y={18} width={260} height={166} rx={14} fill={K.white} stroke={K.line} />
      {/* بخش اول: بسته */}
      <T x={262} y={36} size={11} weight={700} anchor="middle">
        زمان ارسال
      </T>
      <Icon name="chevron-down" x={72} y={36} color={K.muted} size={14} />
      <line x1={50} y1={54} x2={310} y2={54} stroke={K.line} />
      {/* بخش دوم: باز */}
      <T x={256} y={72} size={11} weight={700} anchor="middle">
        روش‌های پرداخت
      </T>
      <g transform="rotate(180 72 72)">
        <Icon name="chevron-down" x={72} y={72} color={K.purple} size={14} />
      </g>
      <rect x={62} y={90} width={236} height={50} rx={8} fill={K.cream} />
      <Lines x={288} y={100} widths={[210, 190, 130]} gap={11} h={5} />
      <line x1={50} y1={150} x2={310} y2={150} stroke={K.line} />
      {/* بخش سوم: بسته */}
      <T x={262} y={167} size={11} weight={700} anchor="middle">
        بازگشت کالا
      </T>
      <Icon name="chevron-down" x={72} y={167} color={K.muted} size={14} />
      <Callouts
        on={callouts}
        points={[
          [310, 72, 338, 72],
          [72, 72, 24, 72],
          [298, 118, 338, 124],
          [50, 150, 24, 150],
        ]}
      />
    </g>
  ),

  chip: ({ callouts }) => (
    <g>
      {/* چیپ فیلترِ انتخاب‌شده، بزرگ‌نمایی‌شده */}
      <rect x={100} y={80} width={160} height={40} rx={20} fill={K.purpleSoft} stroke={K.purple} />
      <Icon name="check" x={238} y={100} color={K.purple} />
      <T x={182} y={100} size={12} weight={700} fill={K.ink} anchor="middle">
        ارسال رایگان
      </T>
      <Icon name="close" x={122} y={100} color={K.body} size={14} />
      {/* چیپ‌های دیگهٔ ردیف */}
      {[
        { x: 222, w: 70, label: "تهران" },
        { x: 146, w: 68, label: "موجود" },
        { x: 64, w: 74, label: "تخفیف‌دار" },
      ].map((c) => (
        <g key={c.label}>
          <rect x={c.x} y={140} width={c.w} height={26} rx={13} fill={K.white} stroke={K.faint} />
          <T x={c.x + c.w / 2} y={153} size={10} fill={K.body} anchor="middle">
            {c.label}
          </T>
        </g>
      ))}
      <Callouts
        on={callouts}
        points={[
          [150, 80, 150, 40],
          [238, 100, 300, 60],
          [200, 100, 215, 40],
          [122, 100, 56, 100],
        ]}
      />
    </g>
  ),

  avatar: ({ callouts }) => (
    <g>
      <defs>
        <clipPath id="cmp-avatar-clip">
          <circle cx={180} cy={96} r={50} />
        </clipPath>
      </defs>
      <circle cx={180} cy={96} r={50} fill={K.purpleSoft} />
      <g clipPath="url(#cmp-avatar-clip)">
        <circle cx={180} cy={84} r={18} fill={K.purpleLight} />
        <ellipse cx={180} cy={140} rx={36} ry={28} fill={K.purpleLight} />
      </g>
      <circle cx={180} cy={96} r={50} fill="none" stroke={K.line} />
      <circle cx={145} cy={131} r={9} fill={K.green} stroke={K.cream} strokeWidth={3} />
      {/* آواتار حرف اول */}
      <circle cx={292} cy={96} r={22} fill={K.ink} />
      <T x={292} y={95} size={16} weight={700} fill={K.white} anchor="middle">
        م
      </T>
      {/* گروه آواتار */}
      <circle cx={84} cy={96} r={16} fill={K.sand} stroke={K.cream} strokeWidth={3} />
      <circle cx={62} cy={96} r={16} fill={K.purpleSoft} stroke={K.cream} strokeWidth={3} />
      <circle cx={40} cy={96} r={16} fill={K.white} stroke={K.line} />
      <T x={40} y={96} size={10} weight={700} fill={K.body} anchor="middle" ltr>
        +۳
      </T>
      <Callouts
        on={callouts}
        points={[
          [180, 46, 180, 15],
          [196, 82, 250, 34],
          [145, 131, 112, 176],
        ]}
      />
    </g>
  ),

  carousel: ({ callouts }) => (
    <g>
      <rect x={40} y={24} width={280} height={126} rx={14} fill={K.white} stroke={K.faint} />
      {/* اسلاید بعدی (چپ) و قبلی (راست) نیمه‌پیدا */}
      <rect x={48} y={34} width={34} height={106} rx={8} fill={K.line} />
      <rect x={278} y={34} width={34} height={106} rx={8} fill={K.line} />
      <rect x={92} y={34} width={176} height={106} rx={10} fill={K.sand} />
      <Icon name="image" x={180} y={80} color={K.muted} size={22} />
      <Lines x={250} y={116} widths={[80]} h={6} fill={K.faint} />
      {/* دکمه‌ها: در فارسی «بعدی» سمت چپه */}
      <circle cx={62} cy={87} r={14} fill={K.white} stroke={K.faint} />
      <Icon name="chevron-left" x={62} y={87} size={13} />
      <circle cx={298} cy={87} r={14} fill={K.white} stroke={K.faint} />
      <Icon name="chevron-right" x={298} y={87} size={13} />
      {/* نشانگر: اولین اسلاید راست‌ترین نقطه */}
      <rect x={196} y={166} width={18} height={7} rx={3.5} fill={K.purple} />
      <circle cx={184} cy={169.5} r={3.5} fill={K.faint} />
      <circle cx={172} cy={169.5} r={3.5} fill={K.faint} />
      <circle cx={160} cy={169.5} r={3.5} fill={K.faint} />
      <Callouts
        on={callouts}
        points={[
          [320, 50, 344, 50],
          [180, 34, 180, 12],
          [52, 98, 18, 128],
          [205, 170, 250, 186],
        ]}
      />
    </g>
  ),

  divider: ({ callouts }) => (
    <g>
      <rect x={40} y={20} width={280} height={156} rx={14} fill={K.white} stroke={K.line} />
      {[20, 62].map((y0) => (
        <g key={y0}>
          <circle cx={295} cy={y0 + 21} r={11} fill={K.sand} />
          <Lines x={274} y={y0 + 13} widths={[90]} h={6} fill={K.ink} />
          <Lines x={274} y={y0 + 25} widths={[130]} h={5} />
        </g>
      ))}
      {/* تورفته: از شروع متن تا لبهٔ چپ */}
      <line x1={40} y1={62} x2={274} y2={62} stroke={K.faint} strokeWidth={1.2} />
      {/* تمام‌عرض */}
      <line x1={40} y1={110} x2={320} y2={110} stroke={K.faint} strokeWidth={1.2} />
      {/* نوار ابزار با جداکنندهٔ عمودی */}
      <Icon name="edit" x={294} y={143} color={K.body} />
      <Icon name="star" x={266} y={143} color={K.body} />
      <line x1={245} y1={130} x2={245} y2={156} stroke={K.faint} strokeWidth={1.2} />
      <Icon name="settings" x={224} y={143} color={K.body} />
      <Icon name="more" x={196} y={143} color={K.body} />
      <Callouts
        on={callouts}
        points={[
          [70, 110, 18, 110],
          [100, 62, 100, 9],
          [245, 156, 245, 189],
        ]}
      />
    </g>
  ),
};
