// Generates flat cover illustrations (1600x900 jpg) for articles, in the same
// style as the existing covers: cream background, big soft circle, white card
// with a soft offset shadow, violet / yellow / orange / ink accents. Shapes only,
// no text, so it renders identically on any machine.
// Usage: node scripts/article-covers.js [slug ...]
const sharp = require("sharp");
const path = require("path");

const C = {
  bg: "#FAF5EF", circle: "#F4ECE2", shadow: "#E8E0D5", line: "#E5DCD0",
  bar: "#E3D9CC", lilac: "#EDE8FF", violet: "#7C5CFC", violet2: "#BBA9FF",
  yellow: "#F2B134", orange: "#E07A40", ink: "#1A1714", white: "#FFFFFF",
};

const card = (x, y, w, h, r = 36, fill = C.white) =>
  `<rect x="${x + 14}" y="${y + 22}" width="${w}" height="${h}" rx="${r}" fill="${C.shadow}" opacity=".85"/>` +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${C.line}" stroke-width="3"/>`;
const bar = (x, y, w, h = 18, fill = C.bar) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`;
const rect = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circ = (cx, cy, r, fill, extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const dash = (d, color = C.ink, w = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-dasharray="9 9" stroke-linecap="round"/>`;
const star = (cx, cy, s, fill) =>
  `<path d="M${cx} ${cy - s} Q${cx + s * 0.18} ${cy - s * 0.18} ${cx + s} ${cy} Q${cx + s * 0.18} ${cy + s * 0.18} ${cx} ${cy + s} Q${cx - s * 0.18} ${cy + s * 0.18} ${cx - s} ${cy} Q${cx - s * 0.18} ${cy - s * 0.18} ${cx} ${cy - s}Z" fill="${fill}"/>`;

const base = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">` +
  `<rect width="1600" height="900" fill="${C.bg}"/><circle cx="800" cy="450" r="330" fill="${C.circle}"/>${inner}</svg>`;

const covers = {
  // کارت دوره‌ها کنار هم و چک‌لیستِ سؤال‌ها
  "choose-ui-ux-course": base(
    card(390, 250, 250, 360, 32) +
      rect(420, 280, 190, 130, 20, C.lilac) + circ(515, 345, 34, C.violet2) + bar(420, 444, 180) + bar(420, 478, 130) + rect(420, 530, 110, 44, 22, C.bar) +
      card(960, 250, 250, 360, 32) +
      rect(990, 280, 190, 130, 20, C.bar) + rect(1050, 312, 70, 66, 14, C.orange) + bar(990, 444, 180) + bar(990, 478, 130) + rect(990, 530, 110, 44, 22, C.bar) +
      card(620, 160, 360, 560, 40) +
      rect(668, 212, 170, 26, 13, C.ink) + bar(668, 258, 240, 14) +
      [330, 410, 490, 570].map((y, i) =>
        circ(692, y, 24, i === 3 ? C.bar : C.violet) +
        (i === 3 ? "" : `<path d="M681 ${y} L689 ${y + 9} L704 ${y - 9}" fill="none" stroke="${C.white}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`) +
        bar(736, y - 9, [190, 150, 176, 130][i])).join("") +
      rect(668, 634, 264, 48, 24, C.yellow) +
      star(1240, 220, 38, C.yellow) + star(360, 670, 26, C.orange)
  ),

  // دو حرف از دو خط، روی یک خط کرسیِ مشترک
  "persian-english-font-pairing": base(
    card(390, 220, 380, 440) +
      `<path d="M480 560 L580 300 L680 560" fill="none" stroke="${C.ink}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M524 478 L636 478" stroke="${C.ink}" stroke-width="28" stroke-linecap="round"/>` +
      card(830, 220, 380, 440, 36, C.violet) +
      `<path d="M1130 400 Q1150 560 1020 560 Q890 560 912 420" fill="none" stroke="${C.white}" stroke-width="38" stroke-linecap="round"/>` +
      `<g transform="rotate(45 1020 380)">${rect(998, 358, 44, 44, 6, C.yellow)}</g>` +
      dash("M350 580 L1250 580", C.orange, 5) + dash("M350 300 L1250 300", C.ink, 3) +
      circ(800, 440, 50, C.yellow) + `<path d="M800 418 L800 462 M778 440 L822 440" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>` +
      star(1250, 210, 30, C.orange)
  ),

  // نمونه‌ی حروف + خط‌های راهنمای تایپوگرافی
  "best-persian-fonts": base(
    card(430, 190, 360, 520) +
      `<path d="M520 560 L610 280 L700 560" fill="none" stroke="${C.violet}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M560 470 L660 470" stroke="${C.violet}" stroke-width="30" stroke-linecap="round"/>` +
      dash("M470 600 L750 600", C.orange, 3) + dash("M470 270 L750 270", C.ink, 2) +
      bar(480, 640, 240) + bar(480, 676, 160) +
      card(850, 250, 320, 400) +
      rect(890, 300, 240, 14, 7, C.ink) + rect(890, 340, 200, 26, 13, C.ink) + rect(890, 392, 150, 44, 22, C.ink) +
      bar(890, 480, 230) + bar(890, 516, 180) + bar(890, 552, 210) +
      circ(1140, 230, 56, C.yellow) + `<path d="M1118 232 L1140 208 L1162 232 L1140 256Z" fill="${C.ink}"/>`
  ),

  // مرورگر + فایل فونت دانلودشونده
  "persian-web-fonts": base(
    card(380, 200, 580, 440) +
      rect(380, 200, 580, 70, 36, C.lilac) + rect(380, 240, 580, 30, 0, C.lilac) +
      circ(425, 235, 9, C.ink) + circ(455, 235, 9, C.yellow) + circ(485, 235, 9, C.orange) +
      rect(430, 310, 330, 34, 17, C.ink) + bar(430, 372, 460) + bar(430, 406, 400) + bar(430, 440, 430) +
      rect(430, 490, 200, 100, 22, C.violet) + circ(590, 520, 14, C.violet2) +
      circ(1090, 320, 78, C.yellow) +
      `<path d="M1090 280 L1090 350 M1060 322 L1090 352 L1120 322" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` +
      card(1010, 450, 160, 200, 28) +
      `<path d="M1120 450 L1170 500 L1120 500Z" fill="${C.line}"/>` +
      rect(1040, 520, 100, 16, 8, C.violet) + rect(1040, 556, 70, 16, 8, C.bar) + rect(1040, 592, 90, 16, 8, C.bar) +
      dash("M960 380 Q990 380 1010 340", C.ink, 3)
  ),

  // کامپوننت اصلی → واریانت‌ها
  "figma-components-variants": base(
    card(420, 160, 760, 580) +
      `<g transform="rotate(45 800 270)">${rect(745, 215, 110, 110, 20, C.violet)}</g>` +
      circ(800, 270, 16, C.white) +
      dash("M800 345 L800 400 L560 400 L560 470", C.ink) + dash("M800 400 L800 470", C.ink) + dash("M800 400 L1040 400 L1040 470", C.ink) +
      rect(470, 470, 180, 66, 33, C.violet) +
      rect(710, 470, 180, 66, 33, C.white, `stroke="${C.ink}" stroke-width="4"`) +
      rect(950, 470, 180, 66, 33, C.bar) +
      rect(470, 580, 120, 48, 24, C.yellow) + rect(740, 580, 120, 48, 24, C.orange) + rect(980, 580, 120, 48, 24, C.lilac) +
      circ(1140, 215, 22, C.orange)
  ),

  // سه لایه‌ی رابط: صفحه، پالت، دکمه
  "what-is-ui-design": base(
    card(420, 190, 540, 520) +
      rect(468, 238, 160, 24, 12, C.ink) + rect(468, 292, 444, 170, 26, C.violet) + circ(850, 340, 34, C.violet2) +
      bar(468, 500, 360) + bar(468, 536, 280) + rect(468, 598, 170, 60, 30, C.yellow) +
      card(900, 300, 290, 330, 32) +
      circ(970, 380, 34, C.violet) + circ(1060, 380, 34, C.orange) + circ(1150, 380, 34, C.yellow) +
      rect(940, 450, 210, 18, 9, C.ink) + rect(940, 490, 170, 14, 7, C.bar) + rect(940, 524, 130, 14, 7, C.bar) +
      `<path d="M1080 560 L1080 640 L1100 622 L1118 660 L1136 652 L1118 616 L1146 612Z" fill="${C.ink}" stroke="${C.white}" stroke-width="4" stroke-linejoin="round"/>`
  ),

  // دو گوشی و کمان دسترسی انگشت
  "mobile-app-ui-design": base(
    card(640, 130, 320, 640, 56) +
      rect(668, 160, 264, 580, 38, C.white, `stroke="${C.ink}" stroke-width="5"`) +
      rect(760, 180, 80, 18, 9, C.ink) +
      rect(692, 224, 216, 150, 24, C.violet) + circ(870, 262, 20, C.violet2) +
      circ(716, 420, 24, C.yellow) + bar(756, 408, 140) + bar(756, 436, 100) +
      circ(716, 490, 24, C.orange) + bar(756, 478, 140) + bar(756, 506, 110) +
      circ(716, 560, 24, C.lilac) + bar(756, 548, 130) + bar(756, 576, 90) +
      rect(668, 660, 264, 80, 0, C.lilac) + circ(724, 700, 14, C.violet) + circ(784, 700, 14, C.bar) + circ(844, 700, 14, C.bar) + circ(904, 700, 14, C.bar) +
      `<g transform="rotate(-10 540 520)">${card(430, 290, 220, 420, 40, C.violet)}${rect(462, 330, 156, 90, 18, C.white)}${bar(462, 450, 150, 16, C.violet2)}${bar(462, 482, 110, 16, C.violet2)}${circ(540, 640, 20, C.yellow)}</g>` +
      dash("M1010 700 Q1180 560 1060 340", C.orange, 4) + circ(1060, 340, 16, C.orange)
  ),

  // یک چیدمان در سه اندازه
  "responsive-design": base(
    card(340, 230, 440, 300, 28) +
      rect(340, 230, 440, 54, 28, C.lilac) + rect(340, 262, 440, 22, 0, C.lilac) +
      rect(372, 312, 376, 90, 18, C.violet) + rect(372, 422, 116, 80, 14, C.yellow) + rect(502, 422, 116, 80, 14, C.orange) + rect(632, 422, 116, 80, 14, C.bar) +
      rect(525, 535, 70, 40, 0, C.bar) + rect(465, 570, 190, 20, 10, C.bar) +
      card(850, 300, 190, 270, 28) +
      rect(876, 330, 138, 70, 14, C.violet) + rect(876, 418, 138, 56, 12, C.yellow) + rect(876, 490, 138, 56, 12, C.orange) +
      card(1090, 370, 110, 200, 22) +
      rect(1108, 396, 74, 50, 10, C.violet) + rect(1108, 460, 74, 36, 8, C.yellow) + rect(1108, 508, 74, 36, 8, C.orange) +
      circ(560, 690, 12, C.violet) + circ(945, 690, 12, C.orange) + circ(1145, 690, 12, C.yellow) +
      dash("M584 690 L921 690", C.ink, 3) + dash("M969 690 L1121 690", C.ink, 3)
  ),

  // بوم طراحی + نوار پرامپت + جرقه‌ها
  "figma-ai-guide": base(
    card(420, 220, 640, 480) +
      rect(470, 270, 300, 250, 22, C.lilac) + rect(500, 300, 240, 120, 18, C.violet) + bar(500, 450, 200) + bar(500, 482, 150) +
      rect(470, 270, 300, 250, 22, "none", `stroke="${C.violet}" stroke-width="3" stroke-dasharray="9 9"`) +
      [[470, 270], [770, 270], [470, 520], [770, 520]].map(([x, y]) => rect(x - 9, y - 9, 18, 18, 4, C.white, `stroke="${C.violet}" stroke-width="3"`)).join("") +
      rect(820, 270, 190, 120, 20, C.bar) + rect(820, 410, 190, 110, 20, C.bar) +
      rect(470, 560, 540, 92, 26, C.lilac) +
      card(520, 120, 480, 84, 42) + circ(574, 162, 22, C.yellow) + bar(620, 152, 240, 20, C.ink) + bar(620, 182, 140, 12) +
      star(1130, 300, 48, C.yellow) + star(1190, 400, 26, C.orange) + star(1090, 210, 20, C.violet)
  ),

  // پله‌های مسیر طراح شدن + پرچم
  "become-ui-ux-designer": base(
    rect(420, 590, 190, 110, 18, C.bar) +
      rect(610, 500, 190, 200, 18, C.white, `stroke="${C.line}" stroke-width="3"`) +
      rect(800, 410, 190, 290, 18, C.violet) +
      rect(990, 320, 190, 380, 18, C.ink) +
      // مداد روی پله‌ی اول
      `<g transform="rotate(-25 520 570)">${rect(450, 556, 140, 26, 6, C.orange)}<path d="M590 556 L624 569 L590 582Z" fill="${C.yellow}"/>${rect(450, 556, 22, 26, 4, C.ink)}</g>` +
      // برگه‌ی وایرفریم روی پله‌ی دوم
      rect(650, 440, 110, 40, 8, C.lilac) + bar(662, 454, 60, 12, C.violet2) +
      // ستاره روی پله‌ی سوم
      star(895, 360, 30, C.yellow) +
      // پرچم بالای پله‌ی آخر
      `<path d="M1085 320 L1085 190" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M1085 190 L1170 220 L1085 250Z" fill="${C.yellow}"/>` +
      dash("M430 580 Q520 440 640 480 Q760 520 830 380 Q900 270 1010 300", C.orange, 4)
  ),
};

(async () => {
  const out = path.join(__dirname, "..", "public", "images", "articles");
  const only = process.argv.slice(2); // بدون آرگومان همه ساخته می‌شن
  for (const [slug, svg] of Object.entries(covers)) {
    if (only.length && !only.includes(slug)) continue;
    await sharp(Buffer.from(svg)).jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(out, `${slug}.jpg`));
    console.log("wrote", slug);
  }
})();
