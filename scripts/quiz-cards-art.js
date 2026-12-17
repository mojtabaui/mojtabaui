/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * کارت‌های تست «شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟»
 * تصویر هر کاراکتر از شیت‌های ۳×۳ هنرمند JANDDRAWN (۲۰۲۱) برش می‌خوره و توی
 * قاب کارت تاروتیِ خودمون می‌شینه. واترمارک هنرمند روی تصویر می‌مونه.
 * خروجی: public/images/quiz/cards/<id>.webp (۸۰۰×۱۰۰۰)
 * اجرا: node scripts/quiz-cards-art.js <پوشهٔ شیت‌ها> [id]
 *   شیت‌ها: red.jpg black.jpg blue.jpg green.jpg
 *   SHEET=<file.png> برای برگهٔ مرور
 */
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const W = 800;
const H = 1000;
const INK = "#120f18";
const PAPER = "#F4EAD8";
const ART = { x: 44, y: 44, s: 712 };

/** شروع هر کاشی در شیت؛ سطر و ستون از بالا-چپ، از ۰ */
const TILE_X = [0, 645, 1293];
const TILE_Y = [0, 649, 1299];
const TILE = 626;

const CARDS = {
  ironman: { sheet: "red", r: 2, c: 1, num: "I", title: "THE VISIONARY INVENTOR", name: "IRON MAN", bg: "#7A1414", ray: "#9A2222" },
  cap: { sheet: "blue", r: 1, c: 1, num: "II", title: "THE TEAM PLAYER", name: "CAPTAIN AMERICA", bg: "#163A6E", ray: "#21508F" },
  hulk: { sheet: "green", r: 0, c: 2, num: "III", title: "THE ANALYTICAL DESIGNER", name: "HULK", bg: "#2E5A1E", ray: "#3E7428" },
  panther: { sheet: "black", r: 0, c: 2, num: "IV", title: "THE STRATEGIC THINKER", name: "BLACK PANTHER", bg: "#2A1B3D", ray: "#3B2856" },
  thor: { sheet: "blue", r: 2, c: 1, num: "V", title: "THE BOLD CREATOR", name: "THOR", bg: "#1B4F86", ray: "#2664A6" },
  vision: { sheet: "green", r: 2, c: 2, num: "VI", title: "THE EMPATHETIC DESIGNER", name: "VISION", bg: "#5C1E3E", ray: "#7A2A52" },
  spidey: { sheet: "red", r: 0, c: 1, num: "VII", title: "THE CURIOUS PROBLEM SOLVER", name: "SPIDER-MAN", bg: "#8A1A1A", ray: "#AD2828" },
  widow: { sheet: "black", r: 2, c: 1, num: "VIII", title: "THE TACTICAL DESIGNER", name: "BLACK WIDOW", bg: "#262229", ray: "#3A343F" },
  loki: { sheet: "green", r: 2, c: 1, num: "IX", title: "THE CREATIVE REBEL", name: "LOKI", bg: "#1F4A2C", ray: "#2B623B" },
  doom: { sheet: "green", r: 1, c: 1, num: "X", title: "THE PERFECTIONIST", name: "DOCTOR DOOM", bg: "#283428", ray: "#384A38" },
};
const ORDER = Object.keys(CARDS);

function sparkle(x, y, s, fill) {
  const k = s * 0.22;
  return `<path d="M${x} ${y - s} Q${x + k} ${y - k} ${x + s} ${y} Q${x + k} ${y + k} ${x} ${y + s} Q${x - k} ${y + k} ${x - s} ${y} Q${x - k} ${y - k} ${x} ${y - s}Z" fill="${fill}"/>`;
}

/** زیر تصویر: کاغذ و پنل رنگی با پرتو و نیم‌تون */
function under(c) {
  let rays = "";
  const cx = W / 2;
  const cy = 900;
  for (let k = 0; k < 36; k += 2) {
    const a0 = ((k - 0.5) / 36) * Math.PI * 2;
    const a1 = ((k + 0.5) / 36) * Math.PI * 2;
    rays += `<path d="M${cx} ${cy} L${cx + Math.cos(a0) * 1400} ${cy + Math.sin(a0) * 1400} L${cx + Math.cos(a1) * 1400} ${cy + Math.sin(a1) * 1400}Z" fill="${c.ray}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs>
<pattern id="half" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="6" cy="6" r="2.4" fill="#000"/></pattern>
<clipPath id="card"><rect width="${W}" height="${H}" rx="36"/></clipPath>
<clipPath id="panel"><rect x="22" y="22" width="${W - 44}" height="${H - 44}" rx="22"/></clipPath>
</defs>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="${PAPER}"/>
<g clip-path="url(#panel)">
<rect width="${W}" height="${H}" fill="${c.bg}"/>${rays}
<rect width="${W}" height="${H}" fill="url(#half)" opacity=".18"/>
${sparkle(62, 917, 13, PAPER)}${sparkle(738, 917, 13, PAPER)}
</g>
<rect x="22" y="22" width="${W - 44}" height="${H - 44}" rx="22" fill="none" stroke="${INK}" stroke-width="6"/>
</g>
</svg>`;
}

/** روی تصویر: قاب، شماره، بنر تیپ، اسم کاراکتر، دونهٔ چاپ */
function over(c, i) {
  const fs_ = Math.min(46, Math.floor(1080 / c.title.length));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs>
<filter id="speck" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="${23 + i}"/><feColorMatrix values="0 0 0 0 0.957  0 0 0 0 0.918  0 0 0 0 0.847  14 0 0 0 -9.75"/></filter>
<clipPath id="card"><rect width="${W}" height="${H}" rx="36"/></clipPath>
</defs>
<g clip-path="url(#card)">
<rect x="${ART.x}" y="${ART.y}" width="${ART.s}" height="${ART.s}" fill="none" stroke="${INK}" stroke-width="10"/>
<rect x="${ART.x + 7}" y="${ART.y + 7}" width="${ART.s - 14}" height="${ART.s - 14}" fill="none" stroke="${PAPER}" stroke-width="3" opacity=".9"/>
<rect x="44" y="782" width="712" height="86" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="6"/>
<rect x="56" y="794" width="688" height="62" rx="3" fill="none" stroke="${INK}" stroke-width="2.5"/>
<text x="400" y="${825 + fs_ * 0.36}" text-anchor="middle" font-family="Impact, 'Arial Narrow', 'Arial Black', sans-serif" font-size="${fs_}" letter-spacing="2" fill="${INK}">${c.title}</text>
<text x="400" y="928" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="30" letter-spacing="9" fill="${PAPER}">${c.num}  ·  ${c.name}</text>
<rect width="${W}" height="${H}" filter="url(#speck)" opacity=".35"/>
</g>
</svg>`;
}

async function tile(dir, c) {
  const file = path.join(dir, `${c.sheet}.jpg`);
  if (!fs.existsSync(file)) throw new Error(`شیت پیدا نشد: ${file}`);
  return sharp(file)
    .extract({ left: TILE_X[c.c] + 1, top: TILE_Y[c.r] + 1, width: TILE, height: TILE })
    .resize(ART.s, ART.s, { kernel: "lanczos3" })
    .sharpen({ sigma: 0.8, m1: 0.6, m2: 1.2 })
    .modulate({ saturation: 1.06 })
    .toBuffer();
}

async function main() {
  const dir = process.argv[2];
  if (!dir || !fs.existsSync(dir)) throw new Error("پوشهٔ شیت‌ها رو بده: node scripts/quiz-cards-art.js <dir> [id]");
  const out = path.join(__dirname, "..", "public", "images", "quiz", "cards");
  fs.mkdirSync(out, { recursive: true });
  const ids = process.argv[3] ? [process.argv[3]] : ORDER;
  const pngs = [];
  for (const id of ids) {
    const i = ORDER.indexOf(id);
    const c = CARDS[id];
    if (!c) throw new Error(`کارت ناشناخته: ${id}`);
    const img = await sharp(Buffer.from(under(c)))
      .composite([
        { input: await tile(dir, c), left: ART.x, top: ART.y },
        { input: Buffer.from(over(c, i)), left: 0, top: 0 },
      ])
      .png()
      .toBuffer();
    await sharp(img).webp({ quality: 82 }).toFile(path.join(out, `${id}.webp`));
    pngs.push(await sharp(img).resize(360, 450).png().toBuffer());
    console.log(id, Math.round(fs.statSync(path.join(out, `${id}.webp`)).size / 1024), "KB");
  }
  if (process.env.SHEET) {
    const cols = Math.min(ids.length, 5);
    const rows = Math.ceil(ids.length / cols);
    await sharp({ create: { width: cols * 380 + 20, height: rows * 470 + 20, channels: 3, background: "#0b0910" } })
      .composite(pngs.map((input, k) => ({ input, left: 20 + (k % cols) * 380, top: 20 + Math.floor(k / cols) * 470 })))
      .png()
      .toFile(process.env.SHEET);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
