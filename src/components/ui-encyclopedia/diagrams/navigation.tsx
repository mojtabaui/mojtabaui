import { Callouts, Icon, K, Lines, T, type Diagram } from "../kit";

/** نمودارهای دستهٔ ناوبری. ترتیب شماره‌ها = ترتیب anatomy در داده */
export const NAVIGATION_DIAGRAMS: Record<string, Diagram> = {
  "app-bar": ({ callouts }) => (
    <g>
      <rect x={20} y={70} width={320} height={48} rx={14} fill={K.white} stroke={K.line} />
      {/* لوگو */}
      <rect x={302} y={84} width={20} height={20} rx={6} fill={K.ink} />
      <T x={294} y={94} size={12} weight={800}>
        ملینا
      </T>
      {/* لینک‌ها */}
      <T x={250} y={94} size={11} weight={700}>
        دوره‌ها
      </T>
      <rect x={218} y={106} width={32} height={2.5} rx={1.25} fill={K.purple} />
      <T x={206} y={94} size={11} fill={K.body}>
        مقاله‌ها
      </T>
      <T x={160} y={94} size={11} fill={K.body}>
        ابزارها
      </T>
      {/* کارها */}
      <Icon name="search" x={110} y={94} color={K.body} />
      <Icon name="bell" x={84} y={94} color={K.body} />
      {/* حساب */}
      <circle cx={48} cy={94} r={13} fill={K.purpleSoft} />
      <Icon name="user" x={48} y={94} color={K.purple} size={14} />
      {/* محتوای صفحه */}
      <Lines x={340} y={138} widths={[150, 210, 120]} gap={12} />
      <Callouts
        on={callouts}
        points={[
          [30, 118, 30, 160],
          [312, 84, 318, 40],
          [190, 86, 200, 40],
          [110, 86, 110, 40],
          [48, 81, 48, 40],
        ]}
      />
    </g>
  ),

  tabs: ({ callouts }) => (
    <g>
      <line x1={30} y1={76} x2={330} y2={76} stroke={K.line} strokeWidth={1.5} />
      <T x={290} y={58} size={12} weight={800} anchor="middle">
        توضیحات
      </T>
      <rect x={258} y={73.5} width={64} height={3} rx={1.5} fill={K.purple} />
      <T x={210} y={58} size={12} fill={K.body} anchor="middle">
        مشخصات
      </T>
      <T x={135} y={58} size={12} fill={K.body} anchor="middle">
        نظرها
      </T>
      <T x={68} y={58} size={12} fill={K.muted} anchor="middle">
        سؤال‌ها
      </T>
      {/* پنل محتوا */}
      <rect x={30} y={92} width={300} height={88} rx={12} fill={K.white} stroke={K.line} />
      <Lines x={312} y={110} widths={[190, 240, 150, 210]} gap={15} />
      <Callouts
        on={callouts}
        points={[
          [30, 76, 14, 56],
          [290, 49, 290, 20],
          [258, 75, 240, 20],
          [210, 49, 186, 20],
          [330, 136, 347, 136],
        ]}
      />
    </g>
  ),

  breadcrumb: ({ callouts }) => (
    <g>
      <rect x={20} y={60} width={320} height={80} rx={14} fill={K.white} stroke={K.line} />
      <T x={330} y={88} size={12} fill={K.body}>
        خانه
      </T>
      <Icon name="chevron-left" x={292} y={88} color={K.muted} size={12} />
      <T x={276} y={86} size={13} weight={700} fill={K.body} anchor="middle">
        …
      </T>
      <Icon name="chevron-left" x={260} y={88} color={K.muted} size={12} />
      <T x={248} y={88} size={12} fill={K.body}>
        دوره‌ها
      </T>
      <Icon name="chevron-left" x={196} y={88} color={K.muted} size={12} />
      <T x={182} y={88} size={12} weight={800}>
        طراحی رابط کاربری
      </T>
      <rect x={160} y={110} width={170} height={12} rx={6} fill={K.sand} />
      <Callouts
        on={callouts}
        points={[
          [317, 80, 322, 32],
          [292, 82, 290, 32],
          [276, 96, 276, 172],
          [130, 80, 130, 32],
        ]}
      />
    </g>
  ),

  pagination: ({ callouts }) => (
    <g>
      {/* قبلی: سمت راست در فارسی */}
      <rect x={282} y={82} width={58} height={36} rx={10} fill={K.white} stroke={K.faint} />
      <Icon name="chevron-right" x={326} y={100} color={K.body} size={13} />
      <T x={316} y={100} size={11} fill={K.body}>
        قبلی
      </T>
      {[
        { c: 259, t: "۱" },
        { c: 219, t: "۲", on: true },
        { c: 179, t: "۳" },
        { c: 99, t: "۱۲" },
      ].map((p) => (
        <g key={p.c}>
          <rect
            x={p.c - 17}
            y={82}
            width={34}
            height={36}
            rx={10}
            fill={p.on ? K.ink : K.white}
            stroke={p.on ? K.ink : K.line}
          />
          <T x={p.c} y={100} size={12} weight={p.on ? 800 : 500} fill={p.on ? K.white : K.ink} anchor="middle">
            {p.t}
          </T>
        </g>
      ))}
      <T x={139} y={98} size={13} weight={700} fill={K.muted} anchor="middle">
        …
      </T>
      {/* بعدی: سمت چپ */}
      <rect x={20} y={82} width={58} height={36} rx={10} fill={K.white} stroke={K.faint} />
      <T x={66} y={100} size={11}>
        بعدی
      </T>
      <Icon name="chevron-left" x={31} y={100} size={13} />
      <T x={340} y={150} size={10} fill={K.muted}>
        صفحهٔ ۲ از ۱۲
      </T>
      <Callouts
        on={callouts}
        points={[
          [311, 82, 311, 42],
          [219, 82, 219, 42],
          [179, 118, 186, 162],
          [139, 108, 139, 162],
          [49, 82, 49, 42],
        ]}
      />
    </g>
  ),

  "navigation-drawer": ({ callouts }) => (
    <g>
      {/* صفحه و محتوای پشت */}
      <rect x={60} y={16} width={240} height={168} rx={14} fill={K.white} stroke={K.line} />
      <Lines x={150} y={40} widths={[70, 50, 80, 60, 40]} gap={14} />
      <rect x={60} y={16} width={240} height={168} rx={14} fill={K.ink} opacity={0.32} />
      {/* منو از راست */}
      <rect x={160} y={16} width={140} height={168} rx={14} fill={K.white} />
      <rect x={160} y={16} width={20} height={168} fill={K.white} />
      <circle cx={278} cy={38} r={10} fill={K.purpleSoft} />
      <Icon name="user" x={278} y={38} color={K.purple} size={12} />
      <T x={262} y={38} size={10.5} weight={800}>
        مدرسهٔ ملینا
      </T>
      <line x1={170} y1={56} x2={290} y2={56} stroke={K.line} />
      <rect x={168} y={63} width={124} height={22} rx={11} fill={K.purpleSoft} />
      <Icon name="home" x={278} y={74} color={K.purple} size={13} />
      <T x={264} y={74} size={10.5} weight={800}>
        خانه
      </T>
      <Icon name="calendar" x={278} y={100} color={K.body} size={13} />
      <T x={264} y={100} size={10.5} fill={K.body}>
        کلاس‌ها
      </T>
      <Icon name="bell" x={278} y={124} color={K.body} size={13} />
      <T x={264} y={124} size={10.5} fill={K.body}>
        پیام‌ها
      </T>
      <T x={286} y={148} size={9} fill={K.muted} weight={700}>
        حساب
      </T>
      <Icon name="settings" x={278} y={168} color={K.body} size={13} />
      <T x={264} y={168} size={10.5} fill={K.body}>
        تنظیمات
      </T>
      <Callouts
        on={callouts}
        points={[
          [300, 150, 330, 166],
          [288, 38, 330, 30],
          [292, 74, 330, 66],
          [292, 100, 330, 100],
          [288, 146, 330, 134],
          [110, 120, 30, 120],
        ]}
      />
    </g>
  ),

  "bottom-navigation": ({ callouts }) => (
    <g>
      <rect x={70} y={20} width={220} height={164} rx={20} fill={K.white} stroke={K.line} />
      <rect x={86} y={36} width={188} height={42} rx={10} fill={K.sand} />
      <Lines x={274} y={90} widths={[150]} />
      <line x1={70} y1={128} x2={290} y2={128} stroke={K.line} />
      {/* خانه، فعال */}
      <rect x={240.5} y={134} width={44} height={22} rx={11} fill={K.purpleSoft} />
      <Icon name="home" x={262.5} y={145} color={K.purple} size={14} />
      <T x={262.5} y={167} size={9.5} weight={800} anchor="middle">
        خانه
      </T>
      <Icon name="search" x={207.5} y={145} color={K.body} size={14} />
      <T x={207.5} y={167} size={9.5} fill={K.body} anchor="middle">
        جست‌وجو
      </T>
      <Icon name="bell" x={152.5} y={145} color={K.body} size={14} />
      <circle cx={161} cy={137} r={6} fill={K.red} />
      <T x={161} y={137.5} size={8} weight={800} fill={K.white} anchor="middle">
        ۳
      </T>
      <T x={152.5} y={167} size={9.5} fill={K.body} anchor="middle">
        اعلان‌ها
      </T>
      <Icon name="user" x={97.5} y={145} color={K.body} size={14} />
      <T x={97.5} y={167} size={9.5} fill={K.body} anchor="middle">
        پروفایل
      </T>
      <Callouts
        on={callouts}
        points={[
          [290, 160, 325, 172],
          [284, 145, 325, 136],
          [91, 140, 40, 124],
          [82, 167, 40, 164],
          [165, 132, 178, 112],
        ]}
      />
    </g>
  ),

  stepper: ({ callouts }) => (
    <g>
      {/* خط‌های اتصال */}
      <line x1={286} y1={96} x2={234} y2={96} stroke={K.purple} strokeWidth={2} />
      <line x1={206} y1={96} x2={154} y2={96} stroke={K.faint} strokeWidth={2} />
      <line x1={126} y1={96} x2={74} y2={96} stroke={K.faint} strokeWidth={2} />
      {/* تمام‌شده */}
      <circle cx={300} cy={96} r={14} fill={K.purple} />
      <Icon name="check" x={300} y={96} color={K.white} size={14} />
      {/* فعلی */}
      <circle cx={220} cy={96} r={18} fill={K.purpleSoft} />
      <circle cx={220} cy={96} r={14} fill={K.ink} />
      <T x={220} y={96} size={11} weight={800} fill={K.white} anchor="middle">
        ۲
      </T>
      {/* بعدی‌ها */}
      <circle cx={140} cy={96} r={14} fill={K.white} stroke={K.faint} />
      <T x={140} y={96} size={11} fill={K.muted} anchor="middle">
        ۳
      </T>
      <circle cx={60} cy={96} r={14} fill={K.white} stroke={K.faint} />
      <T x={60} y={96} size={11} fill={K.muted} anchor="middle">
        ۴
      </T>
      <T x={300} y={130} size={11} fill={K.body} anchor="middle">
        سبد
      </T>
      <T x={220} y={130} size={11} weight={800} anchor="middle">
        آدرس
      </T>
      <T x={140} y={130} size={11} fill={K.muted} anchor="middle">
        پرداخت
      </T>
      <T x={60} y={130} size={11} fill={K.muted} anchor="middle">
        تأیید
      </T>
      <Callouts
        on={callouts}
        points={[
          [300, 82, 300, 42],
          [260, 96, 260, 42],
          [220, 78, 220, 42],
          [140, 82, 140, 42],
          [140, 142, 140, 172],
        ]}
      />
    </g>
  ),

  menu: ({ callouts }) => (
    <g>
      {/* دکمهٔ باز کننده */}
      <circle cx={300} cy={28} r={14} fill={K.sand} />
      <Icon name="more" x={300} y={28} color={K.ink} size={14} />
      {/* ظرف */}
      <rect x={152} y={53} width={164} height={136} rx={12} fill={K.ink} opacity={0.06} />
      <rect x={150} y={50} width={164} height={136} rx={12} fill={K.white} stroke={K.line} />
      <Icon name="edit" x={296} y={70} color={K.body} size={13} />
      <T x={282} y={70} size={10.5}>
        ویرایش
      </T>
      <T x={162} y={70} size={9} fill={K.muted} anchor="start" ltr>
        Ctrl+E
      </T>
      <rect x={156} y={84} width={152} height={24} rx={7} fill={K.purpleSoft} />
      <Icon name="star" x={296} y={96} color={K.ink} size={13} />
      <T x={282} y={96} size={10.5} weight={700}>
        نشان کردن
      </T>
      <T x={162} y={96} size={9} fill={K.muted} anchor="start" ltr>
        Ctrl+D
      </T>
      <Icon name="upload" x={296} y={122} color={K.body} size={13} />
      <T x={282} y={122} size={10.5}>
        خروجی گرفتن
      </T>
      <line x1={158} y1={141} x2={306} y2={141} stroke={K.line} />
      <Icon name="close" x={296} y={164} color={K.red} size={13} />
      <T x={282} y={164} size={10.5} fill={K.red} weight={700}>
        حذف
      </T>
      <Callouts
        on={callouts}
        points={[
          [286, 28, 250, 24],
          [150, 90, 110, 90],
          [205, 122, 110, 122],
          [170, 64, 110, 58],
          [175, 141, 110, 152],
          [306, 164, 340, 164],
        ]}
      />
    </g>
  ),
};
