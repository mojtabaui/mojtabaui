import type { ReactNode } from "react";
import { Callouts, Icon, K, Lines, type Diagram } from "../kit";

/**
 * نمودارهای دستهٔ بازخورد و وضعیت. ترتیب شماره‌ها = ترتیب anatomy در داده.
 *
 * متن‌ها با Tx کشیده می‌شن، نه T کیت: در SVG با direction="rtl"
 * معنی start و end برعکس می‌شه (start = لبهٔ راست). Tx ترازبندی رو
 * صریح می‌گیره تا جای متن به این جزئیات وابسته نباشه.
 */
function Tx({
  x,
  y,
  children,
  size = 11,
  weight = 400,
  fill = K.ink,
  align = "right",
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  weight?: number;
  fill?: string;
  align?: "right" | "left" | "center";
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      direction="rtl"
      textAnchor={align === "right" ? "start" : align === "left" ? "end" : "middle"}
      dominantBaseline="central"
      style={{ fontFamily: "inherit" }}
    >
      {children}
    </text>
  );
}

/** محتوای کم‌رنگ یک صفحه، برای پشت پرده‌ها */
function PageBits({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={14} rx={4} fill={K.sand} />
      <Lines x={x + w} y={y + 26} widths={[w * 0.7, w * 0.9, w * 0.5]} gap={12} />
      <rect x={x} y={y + 66} width={w} height={34} rx={6} fill={K.sand} />
      <Lines x={x + w} y={y + 112} widths={[w * 0.8, w * 0.6]} gap={12} />
    </g>
  );
}

export const FEEDBACK_DIAGRAMS: Record<string, Diagram> = {
  alert: ({ callouts }) => (
    <g>
      <rect x={40} y={58} width={280} height={82} rx={12} fill={K.purpleSoft} stroke="#d9cffe" />
      <Icon name="info" x={298} y={80} color={K.purple} />
      <Tx x={284} y={80} size={12} weight={700}>
        نسخهٔ تازه آماده‌ست
      </Tx>
      <Lines x={284} y={96} widths={[190, 140]} gap={11} fill="#d9cffe" />
      <Tx x={284} y={124} size={10.5} weight={700} fill={K.purple}>
        به‌روزرسانی
      </Tx>
      <Tx x={204} y={124} size={10.5} fill={K.body}>
        بعداً
      </Tx>
      <Icon name="close" x={60} y={80} size={13} color={K.body} />
      <Callouts
        on={callouts}
        points={[
          [40, 128, 18, 160],
          [298, 80, 340, 44],
          [270, 70, 270, 28],
          [150, 107, 120, 172],
          [268, 133, 296, 172],
          [60, 80, 40, 30],
        ]}
      />
    </g>
  ),

  snackbar: ({ callouts }) => (
    <g>
      <rect x={62} y={18} width={236} height={174} rx={12} fill={K.white} stroke={K.line} />
      <PageBits x={78} y={32} w={204} />
      <rect x={76} y={140} width={208} height={36} rx={8} fill={K.ink} />
      <Tx x={270} y={158} size={11} fill={K.white}>
        پیام آرشیو شد
      </Tx>
      <Tx x={136} y={158} size={10.5} weight={700} fill={K.purpleLight} align="center">
        برگرداندن
      </Tx>
      <Icon name="close" x={92} y={158} size={12} color={K.white} />
      <Callouts
        on={callouts}
        points={[
          [284, 170, 326, 180],
          [262, 148, 326, 128],
          [136, 147, 30, 116],
          [92, 162, 30, 178],
        ]}
      />
    </g>
  ),

  dialog: ({ callouts }) => (
    <g>
      <rect x={40} y={28} width={280} height={148} rx={10} fill={K.white} stroke={K.line} />
      <PageBits x={56} y={40} w={248} />
      <rect x={40} y={28} width={280} height={148} rx={10} fill={K.ink} opacity={0.42} />
      <rect x={110} y={50} width={140} height={108} rx={12} fill={K.white} />
      <Tx x={236} y={70} size={12} weight={700}>
        حذف پروژه؟
      </Tx>
      <Icon name="close" x={126} y={70} size={12} color={K.body} />
      <Lines x={236} y={86} widths={[112, 80]} gap={11} />
      <rect x={182} y={124} width={54} height={22} rx={7} fill={K.white} stroke={K.faint} />
      <Tx x={209} y={135} size={9.5} weight={700} align="center">
        انصراف
      </Tx>
      <rect x={124} y={124} width={52} height={22} rx={7} fill={K.ink} />
      <Tx x={150} y={135} size={9.5} weight={700} fill={K.white} align="center">
        حذف
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [76, 100, 20, 100],
          [250, 146, 340, 160],
          [228, 61, 228, 12],
          [126, 70, 120, 12],
          [200, 97, 340, 97],
          [150, 146, 150, 190],
        ]}
      />
    </g>
  ),

  "bottom-sheet": ({ callouts }) => (
    <g>
      <rect x={125} y={8} width={110} height={184} rx={16} fill={K.white} stroke={K.faint} />
      <PageBits x={137} y={24} w={86} />
      <rect x={125} y={8} width={110} height={184} rx={16} fill={K.ink} opacity={0.42} />
      <path
        d="M125 112 Q125 100 137 100 H223 Q235 100 235 112 V176 Q235 192 219 192 H141 Q125 192 125 176 Z"
        fill={K.white}
      />
      <rect x={168} y={106} width={24} height={4} rx={2} fill={K.faint} />
      <Tx x={222} y={126} size={10} weight={700}>
        اشتراک‌گذاری
      </Tx>
      <Icon name="upload" x={220} y={148} size={12} />
      <Lines x={208} y={145} widths={[52]} h={5} />
      <Icon name="edit" x={220} y={170} size={12} />
      <Lines x={208} y={167} widths={[40]} h={5} />
      <Callouts
        on={callouts}
        points={[
          [150, 50, 90, 56],
          [235, 182, 290, 178],
          [192, 108, 290, 96],
          [224, 118, 290, 134],
          [172, 160, 90, 160],
        ]}
      />
    </g>
  ),

  tooltip: ({ callouts }) => (
    <g>
      <rect x={110} y={68} width={140} height={30} rx={8} fill={K.ink} />
      <path d="M173 98 L187 98 L180 105 Z" fill={K.ink} />
      <Tx x={180} y={83} size={10.5} fill={K.white} align="center">
        افزودن به علاقه‌مندی‌ها
      </Tx>
      <circle cx={180} cy={132} r={20} fill={K.white} stroke={K.faint} />
      <Icon name="heart" x={180} y={132} size={18} />
      <Callouts
        on={callouts}
        points={[
          [199, 138, 262, 166],
          [110, 90, 66, 112],
          [242, 74, 272, 40],
          [180, 103, 110, 146],
        ]}
      />
    </g>
  ),

  popover: ({ callouts }) => (
    <g>
      <rect x={198} y={24} width={92} height={28} rx={9} fill={K.white} stroke={K.faint} />
      <Tx x={278} y={38} size={10.5} weight={700}>
        مرتب‌سازی
      </Tx>
      <Icon name="chevron-down" x={211} y={38} size={11} />
      <rect x={112} y={68} width={180} height={116} rx={12} fill={K.ink} opacity={0.06} />
      <rect x={110} y={64} width={180} height={116} rx={12} fill={K.white} stroke={K.line} />
      <path d="M255 64.5 L269 64.5 L262 57 Z" fill={K.white} stroke={K.line} />
      <rect x={256} y={63} width={12} height={3} fill={K.white} />
      <Tx x={276} y={84} size={11} weight={700}>
        ترتیب نمایش
      </Tx>
      <circle cx={270} cy={106} r={5.5} fill={K.white} stroke={K.purple} strokeWidth={1.5} />
      <circle cx={270} cy={106} r={2.6} fill={K.purple} />
      <Tx x={258} y={106} size={10}>
        جدیدترین
      </Tx>
      <circle cx={270} cy={126} r={5.5} fill={K.white} stroke={K.faint} strokeWidth={1.5} />
      <Tx x={258} y={126} size={10}>
        محبوب‌ترین
      </Tx>
      <rect x={124} y={148} width={58} height={22} rx={7} fill={K.ink} />
      <Tx x={153} y={159} size={9.5} weight={700} fill={K.white} align="center">
        اعمال
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [198, 38, 160, 26],
          [266, 60, 326, 80],
          [290, 160, 330, 176],
          [206, 84, 80, 44],
          [124, 159, 62, 159],
        ]}
      />
    </g>
  ),

  progress: ({ callouts }) => (
    <g>
      <Tx x={300} y={64} size={11} weight={700}>
        در حال آپلود فایل
      </Tx>
      <Tx x={60} y={64} size={11} fill={K.body} align="left">
        ۶۲٪
      </Tx>
      <rect x={60} y={84} width={240} height={8} rx={4} fill={K.line} />
      <rect x={151} y={84} width={149} height={8} rx={4} fill={K.purple} />
      <circle cx={180} cy={146} r={18} fill="none" stroke={K.line} strokeWidth={5} />
      <circle
        cx={180}
        cy={146}
        r={18}
        fill="none"
        stroke={K.purple}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray="70 200"
        transform="rotate(-90 180 146)"
      />
      <Callouts
        on={callouts}
        points={[
          [100, 88, 40, 124],
          [250, 88, 300, 124],
          [252, 55, 252, 22],
          [53, 64, 40, 26],
          [198, 152, 286, 172],
        ]}
      />
    </g>
  ),

  skeleton: ({ callouts }) => (
    <g>
      <rect x={80} y={40} width={200} height={128} rx={14} fill={K.white} stroke={K.line} />
      <circle cx={250} cy={74} r={16} fill={K.line} />
      <rect x={132} y={64} width={90} height={9} rx={4.5} fill="#ddd5ca" />
      <rect x={162} y={81} width={60} height={6} rx={3} fill={K.line} />
      <Lines x={264} y={108} widths={[168, 150, 100]} gap={14} h={6} />
      <Callouts
        on={callouts}
        points={[
          [280, 154, 320, 176],
          [262, 63, 318, 36],
          [160, 68, 140, 20],
          [130, 125, 50, 150],
        ]}
      />
    </g>
  ),

  badge: ({ callouts }) => (
    <g>
      <circle cx={180} cy={116} r={30} fill={K.white} stroke={K.faint} />
      <Icon name="bell" x={180} y={116} size={26} />
      <rect x={142} y={80} width={32} height={20} rx={10} fill={K.red} stroke={K.white} strokeWidth={2} />
      <Tx x={158} y={90.5} size={11} weight={700} fill={K.white} align="center">
        ۳
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [206, 130, 270, 156],
          [142, 90, 92, 70],
          [158, 83, 224, 48],
        ]}
      />
    </g>
  ),

  "empty-state": ({ callouts }) => (
    <g>
      <circle cx={180} cy={52} r={26} fill={K.sand} />
      <Icon name="image" x={180} y={52} size={24} color={K.muted} />
      <Tx x={180} y={98} size={12} weight={700} align="center">
        هنوز پروژه‌ای نساختی
      </Tx>
      <rect x={105} y={113} width={150} height={5} rx={2.5} fill={K.line} />
      <rect x={125} y={124} width={110} height={5} rx={2.5} fill={K.line} />
      <rect x={125} y={144} width={110} height={28} rx={9} fill={K.ink} />
      <Icon name="plus" x={218} y={158} size={12} color={K.white} />
      <Tx x={207} y={158} size={10} weight={700} fill={K.white}>
        ساخت پروژه
      </Tx>
      <Callouts
        on={callouts}
        points={[
          [205, 46, 270, 34],
          [132, 89, 70, 70],
          [250, 116, 306, 112],
          [125, 160, 64, 170],
        ]}
      />
    </g>
  ),
};
