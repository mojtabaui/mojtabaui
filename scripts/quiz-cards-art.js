/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * کارت‌های تست «شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟»
 * نُه تیپ طراح به سبک کارت تاروت: قاب، هاله، پرتو، بنر پایین.
 * آدم‌های روی کارت‌ها اورجینالِ خودمون‌ان (تیپ طراح‌ها)، نه خود کاراکترهای مارول.
 * خروجی: public/images/quiz/cards/<id>.webp (۸۰۰×۱۲۰۰)
 * اجرا: node scripts/quiz-cards-art.js [id]   ·   SHEET=<file.png> برای برگهٔ مرور
 */
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const W = 800;
const H = 1200;
const INK = "#17131f";
const PAPER = "#F6EDDD";
const CX = 400;
const HALO_Y = 392;

const p = (d, fill, sw = 7, extra = "") =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const line = (d, sw = 5, c = INK, extra = "") =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const flat = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const circ = (x, y, r, fill, sw = 7) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const mirror = (s) => `${s}<g transform="translate(${W} 0) scale(-1 1)">${s}</g>`;

/** چند دایره که با هم یک تودهٔ یکپارچه با خط دور می‌سازن (مو، فر) */
function blob(list, fill) {
  const a = list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="${INK}" stroke-width="14"/>`).join("");
  const b = list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");
  return a + b;
}

function sparkle(x, y, s, fill = PAPER) {
  const k = s * 0.22;
  return p(
    `M${x} ${y - s} Q${x + k} ${y - k} ${x + s} ${y} Q${x + k} ${y + k} ${x} ${y + s} Q${x - k} ${y + k} ${x - s} ${y} Q${x - k} ${y - k} ${x} ${y - s}Z`,
    fill,
    5,
  );
}

/* ───────── زمینه: پرتو و هاله ───────── */
function backdrop(c) {
  const n = 32;
  let rays = "";
  for (let i = 0; i < n; i += 2) {
    const a0 = ((i - 0.5) / n) * Math.PI * 2;
    const a1 = ((i + 0.5) / n) * Math.PI * 2;
    const R = 1300;
    rays += `<path d="M${CX} ${HALO_Y} L${CX + Math.cos(a0) * R} ${HALO_Y + Math.sin(a0) * R} L${CX + Math.cos(a1) * R} ${HALO_Y + Math.sin(a1) * R}Z" fill="${c.ray}"/>`;
  }
  let dots = "";
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    dots += `<circle cx="${CX + Math.cos(a) * 196}" cy="${HALO_Y + Math.sin(a) * 196}" r="${i % 2 ? 3 : 5}" fill="${INK}"/>`;
  }
  return `<rect x="44" y="44" width="712" height="1012" fill="${c.bg}"/>${rays}
<rect x="44" y="44" width="712" height="1012" fill="url(#half)" opacity=".16"/>
${circ(CX, HALO_Y, 214, PAPER, 7)}<circle cx="${CX}" cy="${HALO_Y}" r="178" fill="${c.halo}" stroke="${INK}" stroke-width="4"/>${dots}`;
}

/* ───────── صورت ───────── */
const FACE = "M322 380 C322 262 478 262 478 380 L478 425 C478 486 442 524 400 524 C358 524 322 486 322 425Z";

function eye(kind) {
  if (kind === "closed") return line("M346 404 Q365 420 384 404", 6) + line("M349 412 L343 419 M365 417 L365 425 M381 412 L387 419", 4);
  if (kind === "sharp")
    return (
      p("M346 408 Q366 394 386 404 Q366 418 346 408Z", "#fff", 4) +
      `<circle cx="367" cy="406" r="6.5" fill="${INK}"/>` +
      line("M342 408 Q364 390 390 400 L398 394", 6)
    );
  const big = kind === "wide";
  return (
    p(big ? "M343 408 Q365 386 387 408 Q365 426 343 408Z" : "M346 408 Q365 393 384 408 Q365 420 346 408Z", "#fff", 4) +
    `<circle cx="365" cy="407" r="${big ? 8.5 : 6.5}" fill="${INK}"/><circle cx="${big ? 368 : 367}" cy="404" r="2.4" fill="#fff"/>` +
    line(big ? "M341 406 Q365 382 389 406" : "M344 406 Q365 389 386 406", 6)
  );
}

const MOUTHS = {
  smile: () => line("M374 478 Q400 498 426 478", 6),
  calm: () => line("M382 481 Q400 490 418 481", 6),
  neutral: () => line("M382 483 L420 481", 6),
  smirk: () => line("M378 484 Q408 490 430 470", 6) + line("M430 470 L436 464", 4),
  grin: () => p("M368 472 Q400 512 432 472Z", "#fff", 5) + line("M376 482 L424 482", 3),
};

function head(c, o) {
  const brow = (rot) => `<g transform="rotate(${rot} 365 382)">${line("M344 384 Q365 372 387 381", 8, o.browColor || c.hair === c.accent ? INK : INK)}</g>`;
  const [bl, br] = o.brows || [0, 0];
  return [
    mirror(`<ellipse cx="318" cy="416" rx="13" ry="22" fill="${c.skin}" stroke="${INK}" stroke-width="6"/>`),
    p(FACE, c.skin),
    `<clipPath id="fc-${c.id}"><path d="${FACE}"/></clipPath>`,
    `<g clip-path="url(#fc-${c.id})">${flat("M448 250 C466 360 462 460 414 530 L500 530 L500 250Z", c.skinSh)}${o.inFace || ""}</g>`,
    line(FACE, 7),
    mirror(`<circle cx="346" cy="452" r="15" fill="#E8452C" opacity=".2"/>`),
    brow(bl),
    `<g transform="translate(${W} 0) scale(-1 1)">${brow(br)}</g>`,
    eye(o.eyes),
    `<g transform="translate(${W} 0) scale(-1 1)">${eye(o.eyes)}</g>`,
    line("M402 410 L393 449 Q401 457 411 450", 5),
    (MOUTHS[o.mouth] || MOUTHS.smile)(),
  ].join("");
}

function neck(c) {
  return p("M364 496 L364 600 L436 600 L436 496Z", c.skin) + flat("M367 512 C386 548 414 548 433 512 L433 500 L367 500Z", c.skinSh);
}

/* ───────── بدن، آستین، دست ───────── */
const TORSO = "M224 1080 L224 706 C224 630 296 598 366 582 L434 582 C504 598 576 630 576 706 L576 1080Z";

function torso(c) {
  return (
    p(TORSO, c.cloth) +
    `<clipPath id="tc-${c.id}"><path d="${TORSO}"/></clipPath><g clip-path="url(#tc-${c.id})">${flat("M470 560 C500 760 480 940 450 1090 L600 1090 L600 560Z", c.clothSh)}</g>` +
    line(TORSO, 7)
  );
}

/** آستین با خط دور: یک مسیر ضخیم جوهری و یک مسیر باریک‌تر رنگی */
function sleeve(d, c, w = 92) {
  return (
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${c.cloth}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  );
}

function fingers(x, y, w, n, c, step = 24) {
  let s = "";
  for (let i = 0; i < n; i++) s += `<rect x="${x}" y="${y + i * step}" width="${w}" height="${step + 2}" rx="${step / 2}" fill="${c.skin}" stroke="${INK}" stroke-width="5"/>`;
  return s;
}

/** دستِ بالاآمده (سمت چپ تصویر) با ماگ یا قلم */
function raisedHand(c) {
  const arm = sleeve("M270 668 L134 884", c) + sleeve("M134 884 L206 760", c, 84) + line("M176 846 L214 800", 4) + line("M150 760 L128 800", 4);
  const cuff = p("M160 742 L256 742 L250 782 L166 782Z", c.cuff || c.accent, 6);
  let obj;
  if (c.hold === "pen") {
    obj =
      `<g transform="rotate(10 208 640)">` +
      p("M197 470 L219 470 L219 730 L197 730Z", PAPER, 6) +
      p("M197 470 L208 430 L219 470Z", c.accent, 6) +
      p("M197 690 L219 690 L219 730 L197 730Z", c.accent, 6) +
      `</g>` +
      sparkle(190, 396, 22, c.accent);
  } else {
    obj =
      line("M186 540 Q172 520 190 500 Q206 482 192 462", 6, PAPER) +
      line("M226 540 Q212 522 228 504", 6, PAPER) +
      line("M150 610 C108 606 108 676 152 672", 20) +
      line("M150 610 C108 606 108 676 152 672", 7, PAPER) +
      p("M156 566 L260 566 L252 716 L164 716Z", PAPER, 7) +
      `<ellipse cx="208" cy="566" rx="52" ry="12" fill="#5A3420" stroke="${INK}" stroke-width="6"/>` +
      `<rect x="172" y="590" width="72" height="20" rx="4" fill="${c.accent}" stroke="${INK}" stroke-width="4"/>`;
  }
  const hand =
    p("M168 640 L252 640 L252 748 L168 748Z", c.skin, 6) +
    fingers(172, 634, 92, 4, c) +
    `<rect x="150" y="656" width="34" height="58" rx="17" fill="${c.skin}" stroke="${INK}" stroke-width="5"/>`;
  return arm + obj + hand + cuff;
}

const EMBLEMS = {
  bulb: (a) =>
    circ(0, -12, 34, a, 6) + p("M-16 22 L16 22 L13 46 L-13 46Z", PAPER, 6) + line("M-10 34 L10 34", 4) +
    line("M0 -66 L0 -80 M-48 -44 L-60 -54 M48 -44 L60 -54 M-62 -8 L-78 -8 M62 -8 L78 -8", 6) + line("M-10 -6 L0 6 L10 -6", 4),
  rings: (a) => circ(-26, 12, 32, "none", 9) + circ(26, 12, 32, "none", 9) + circ(0, -26, 32, "none", 9) + `<circle cx="0" cy="-2" r="11" fill="${a}" stroke="${INK}" stroke-width="5"/>`,
  chart: (a) =>
    p("M-58 44 L-58 6 L-34 6 L-34 44Z", a, 6) + p("M-24 44 L-24 -26 L0 -26 L0 44Z", PAPER, 6) + p("M10 44 L10 -52 L34 -52 L34 44Z", a, 6) +
    line("M-70 46 L52 46", 7) + circ(46, -34, 24, "rgba(255,255,255,.55)", 7) + line("M63 -16 L82 4", 10),
  paths: (a) =>
    line("M-64 40 C-20 40 -30 -40 60 -44", 7) + line("M-64 40 C-10 40 0 4 62 4", 7) + line("M-64 40 L62 44", 7) +
    circ(-64, 40, 13, PAPER, 6) + circ(62, -44, 15, a, 6) + circ(62, 4, 11, PAPER, 6) + circ(62, 44, 11, PAPER, 6),
  burst: (a) => {
    let d = "";
    for (let i = 0; i < 24; i++) {
      const r = i % 2 ? 40 : 70;
      const t = (i / 24) * Math.PI * 2;
      d += `${i ? "L" : "M"}${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`;
    }
    return p(`${d}Z`, a, 6) + p("M-8 -30 L8 -30 L5 8 L-5 8Z", PAPER, 5) + circ(0, 22, 7, PAPER, 5);
  },
  heart: (a) => p("M0 52 C-86 -4 -56 -66 -20 -56 C-8 -52 0 -40 0 -30 C0 -40 8 -52 20 -56 C56 -66 86 -4 0 52Z", a, 7) + line("M-34 -24 Q-44 -10 -34 6", 5, PAPER),
  question: (a) =>
    circ(0, 0, 66, a, 7) + line("M-22 -24 C-22 -58 30 -56 26 -22 C24 -4 2 -4 2 18", 14) + `<circle cx="2" cy="42" r="9" fill="${INK}"/>`,
  eye: (a) =>
    p("M-74 0 Q0 -62 74 0 Q0 62 -74 0Z", PAPER, 7) + circ(0, 0, 27, a, 6) + `<circle cx="0" cy="0" r="11" fill="${INK}"/><circle cx="7" cy="-7" r="4" fill="#fff"/>` +
    line("M0 -64 L0 -48 M0 48 L0 64 M-92 0 L-84 0 M84 0 L92 0", 6),
  slash: (a) =>
    p("M-56 -56 L56 -56 L56 56 L-56 56Z", PAPER, 7) + line("M-18 -56 L-18 56 M18 -56 L18 56 M-56 -18 L56 -18 M-56 18 L56 18", 4) +
    p("M26 -84 L-22 -6 L6 -2 L-28 84 L40 -18 L8 -22Z", a, 6),
};

/** لپ‌تاپ جلوی سینه و دستی که لبه‌ش رو گرفته */
function laptop(c) {
  const arm = sleeve("M530 668 L676 880", c) + sleeve("M676 880 L640 950", c, 84) + line("M612 800 L650 842", 4);
  const lid =
    `<g transform="translate(446 892) rotate(-5)">` +
    p("M-176 -118 H176 a14 14 0 0 1 14 14 V104 a14 14 0 0 1 -14 14 H-176 a14 14 0 0 1 -14 -14 V-104 a14 14 0 0 1 14 -14Z", "#E6E0EE", 7) +
    flat("M40 -114 L186 -114 L186 114 L-30 114Z", "#CFC6DC") +
    line("M-176 -118 H176 a14 14 0 0 1 14 14 V104 a14 14 0 0 1 -14 14 H-176 a14 14 0 0 1 -14 -14 V-104 a14 14 0 0 1 14 -14Z", 7) +
    `<g transform="scale(1.08)">${EMBLEMS[c.emblem](c.accent)}</g>` +
    `<rect x="-166" y="-98" width="44" height="26" rx="5" fill="${c.bg}" stroke="${INK}" stroke-width="4" transform="rotate(-8 -144 -85)"/>` +
    `<circle cx="-146" cy="84" r="13" fill="${c.accent}" stroke="${INK}" stroke-width="4"/>` +
    `</g>`;
  const hand = `<g transform="rotate(-5 640 900)">${fingers(596, 846, 78, 4, c)}</g>` + p("M650 836 L722 846 L716 956 L652 950Z", c.cloth, 6) + line("M664 842 L660 950", 9) + line("M664 842 L660 950", 4, c.cuff || c.accent);
  return arm + lid + hand;
}

/* ───────── نُه تیپ ───────── */
const CARDS = {};

CARDS.ironman = {
  num: "I", title: "THE VISIONARY INVENTOR",
  bg: "#F29A12", ray: "#FFCB5E", halo: "#FFF3D6", accent: "#E8452C",
  skin: "#B9774A", skinSh: "#9C5F38", hair: "#2A1B14", cloth: "#1E6E73", clothSh: "#165459",
  hold: "mug", emblem: "bulb", eyes: "open", mouth: "smirk", brows: [-4, 6],
  back: () => "",
  front: (c) =>
    blob([[320, 350, 28], [326, 312, 34], [350, 280, 36], [388, 262, 38], [428, 264, 38], [462, 286, 36], [480, 322, 34], [482, 354, 26], [400, 296, 40], [360, 308, 34], [440, 308, 34]], c.hair) +
    line("M338 300 q10 -14 24 -6 M420 272 q14 -10 26 2 M462 318 q10 -8 18 4 M376 286 q8 -10 18 -2", 4, "#5B3D2B") +
    // عینک کارگاهی که بالا زده شده
    line("M318 322 Q400 296 482 322", 16) + line("M318 322 Q400 296 482 322", 8, c.accent) +
    circ(362, 304, 29, "#9FE3E6", 7) + circ(438, 304, 29, "#9FE3E6", 7) + line("M391 302 L409 302", 9) +
    line("M348 296 q8 -12 20 -10 M424 296 q8 -12 20 -10", 5, "#fff"),
  inFace: (c) => flat("M330 470 C350 520 450 520 470 470 C460 540 340 540 330 470Z", c.skinSh, `opacity=".7"`),
  wear: (c) =>
    mirror(p("M366 582 L322 606 L370 656 L400 612Z", "#2A8C92", 6)) + line("M400 612 L400 760", 6) +
    `<rect x="296" y="676" width="62" height="34" rx="6" fill="${c.accent}" stroke="${INK}" stroke-width="5"/>` + line("M306 693 L348 693", 4, PAPER),
};

CARDS.cap = {
  num: "II", title: "THE TEAM PLAYER",
  bg: "#2764DB", ray: "#6C9CF4", halo: "#E8F0FF", accent: "#FF6B4A",
  skin: "#F2C6A0", skinSh: "#DDA47A", hair: "#8A4320", cloth: "#F3E7D2", clothSh: "#D8C9AE", cuff: "#FF6B4A",
  hold: "pen", emblem: "rings", eyes: "open", mouth: "grin", brows: [0, 0],
  back: (c) => p("M468 286 C548 262 600 330 578 424 C566 478 532 500 524 552 C500 508 518 452 502 402 C496 360 482 330 468 286Z", c.hair) + line("M520 330 C548 372 540 440 528 490", 4, "#B8632F"),
  front: (c) =>
    p("M314 416 C298 300 352 254 402 254 C452 254 504 300 486 416 C482 370 470 346 454 332 C420 352 360 346 334 328 C322 350 318 380 314 416Z", c.hair) +
    line("M352 300 C380 282 420 280 448 296", 4, "#B8632F") + circ(476, 296, 11, c.accent, 5) +
    // هدست
    line("M308 400 C296 220 504 220 492 400", 15) + line("M308 400 C296 220 504 220 492 400", 7, "#3A3550") +
    `<rect x="292" y="384" width="30" height="62" rx="12" fill="#3A3550" stroke="${INK}" stroke-width="6"/>` +
    line("M306 444 C306 496 340 500 366 494", 6) + circ(372, 493, 9, c.accent, 5),
  inFace: () => "",
  under: (c) => p("M324 606 C332 536 468 536 476 606 L442 624 L358 624Z", c.clothSh, 6),
  wear: (c) =>
    line("M376 606 L368 716 M424 606 L432 716", 6) + circ(368, 724, 8, c.accent, 5) + circ(432, 724, 8, c.accent, 5) +
    line("M224 760 L576 760", 0) + p("M330 600 C360 632 440 632 470 600", "none", 6),
};

CARDS.hulk = {
  num: "III", title: "THE ANALYTICAL DESIGNER",
  bg: "#0E9887", ray: "#58CDB9", halo: "#E2FBF4", accent: "#2A3F9A",
  skin: "#E0A878", skinSh: "#C68C5C", hair: "#1F1A17", cloth: "#E8B03A", clothSh: "#C99428", cuff: "#F6EDDD",
  hold: "mug", emblem: "chart", eyes: "open", mouth: "neutral", brows: [-2, -10],
  back: () => "",
  front: (c) =>
    p("M316 402 C302 298 350 256 404 256 C458 256 500 296 484 402 C478 360 468 338 452 326 C410 332 370 322 348 298 C334 328 322 360 316 402Z", c.hair) +
    line("M350 300 C372 276 420 268 452 286", 4, "#4A3F38") +
    // عینک گرد
    mirror(`<circle cx="365" cy="408" r="33" fill="rgba(255,255,255,.28)" stroke="${INK}" stroke-width="7"/>`) +
    line("M397 404 Q400 398 403 404", 6) + line("M332 404 L318 398 M468 404 L482 398", 6) + line("M346 392 q8 -10 18 -8 M446 392 q8 -10 18 -8", 4, "#fff"),
  inFace: () => "",
  wear: (c) =>
    p("M352 590 L448 590 L434 700 L400 724 L366 700Z", PAPER, 6) + mirror(p("M366 582 L338 598 L372 640 L400 606Z", "#fff", 6)) +
    p("M388 606 L412 606 L420 690 L400 712 L380 690Z", c.accent, 6) + line("M352 590 L400 760 L448 590", 6) +
    circ(400, 790, 7, c.accent, 4) + circ(400, 830, 7, c.accent, 4),
};

CARDS.strange = {
  num: "IV", title: "THE STRATEGIC THINKER",
  bg: "#5638D2", ray: "#8D76EE", halo: "#EEE9FF", accent: "#F5C542",
  skin: "#7A4A2E", skinSh: "#5F3620", hair: "#120E1C", cloth: "#1F1B3A", clothSh: "#141129", cuff: "#F5C542",
  hold: "pen", emblem: "paths", eyes: "sharp", mouth: "calm", brows: [6, 6],
  back: (c) => p("M290 524 C266 330 328 244 400 244 C472 244 534 330 510 524 C492 536 470 524 462 502 L338 502 C330 524 308 536 290 524Z", c.hair) + line("M310 420 C304 350 330 290 380 266", 4, "#3A3152"),
  front: (c) =>
    p("M322 382 C320 300 350 280 400 280 C450 280 480 300 478 382 C440 368 360 368 322 382Z", c.hair) + line("M352 312 L350 366 M400 300 L400 362 M448 312 L450 366", 3, "#3A3152") +
    mirror(circ(316, 458, 15, c.accent, 5)),
  inFace: () => "",
  wear: (c) =>
    p("M358 540 L442 540 L446 606 L354 606Z", "#2C2752", 6) + line("M374 546 L372 602 M392 546 L391 602 M409 546 L410 602 M427 546 L429 602", 3, "#4B4484") +
    line("M344 612 C360 690 440 690 456 612", 5, c.accent) + p("M400 668 L416 690 L400 716 L384 690Z", c.accent, 5),
};

CARDS.thor = {
  num: "V", title: "THE BOLD CREATOR",
  bg: "#EE4530", ray: "#FF8C6E", halo: "#FFECE4", accent: "#2B2CD6",
  skin: "#8D5A3B", skinSh: "#704329", hair: "#3A1242", cloth: "#FFD23F", clothSh: "#E2B325", cuff: "#2B2CD6",
  hold: "mug", emblem: "burst", eyes: "wide", mouth: "grin", brows: [-8, -8],
  back: (c) => {
    const list = [[400, 330, 118]];
    for (let a = 150; a <= 390; a += 20) list.push([400 + Math.cos((a * Math.PI) / 180) * 122, 352 + Math.sin((a * Math.PI) / 180) * 122, 50]);
    return blob(list, c.hair) + line("M300 300 q10 -22 34 -18 M360 220 q20 -16 40 -2 M456 236 q22 -6 32 14 M500 320 q14 6 14 26 M290 380 q-8 18 4 34", 5, "#7A2E86");
  },
  front: (c) =>
    p("M322 376 C330 312 360 296 400 296 C440 296 470 312 478 376 C460 342 430 330 400 330 C370 330 340 342 322 376Z", c.hair, 5) +
    mirror(`<circle cx="312" cy="462" r="17" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="312" cy="462" r="17" fill="none" stroke="${c.cloth}" stroke-width="5"/>`),
  inFace: (c) => line("M334 446 L358 440 M336 460 L360 454", 7, c.accent) + line("M440 440 L466 446 M440 454 L464 460", 7, "#FFD23F"),
  wear: (c) =>
    p("M350 590 C370 640 430 640 450 590", "none", 6) + mirror(p("M276 620 L320 606 L352 1080 L296 1080Z", c.accent, 6)) +
    circ(324, 720, 12, PAPER, 5) + circ(476, 720, 12, PAPER, 5) +
    flat("M392 668 l12 -10 l8 14 l14 2 l-10 12 l4 14 l-14 -6 l-12 8 l0 -14 l-12 -8Z", "#EE4530"),
};

CARDS.vision = {
  num: "VI", title: "THE EMPATHETIC DESIGNER",
  bg: "#EF6F9B", ray: "#FBAFC8", halo: "#FFEFF4", accent: "#FFD23F",
  skin: "#D9A27A", skinSh: "#BE8560", hair: "#6B4232", cloth: "#6E3F86", clothSh: "#57306B", cuff: "#FFD23F",
  hold: "pen", emblem: "heart", eyes: "closed", mouth: "none", brows: [8, 8],
  back: () => "",
  front: (c) =>
    // ریش کامل و سبیل
    p("M322 418 C318 508 358 548 400 548 C442 548 482 508 478 418 C470 452 452 462 432 458 C418 442 382 442 368 458 C348 462 330 452 322 418Z", c.hair) +
    p("M368 466 C380 452 394 456 400 464 C406 456 420 452 432 466 C420 478 408 474 400 470 C392 474 380 478 368 466Z", "#855544", 5) +
    line("M384 492 Q400 504 416 492", 5, PAPER) + line("M340 480 q6 24 22 38 M460 480 q-6 24 -22 38 M400 512 l0 22", 4, "#855544") +
    line("M352 284 Q400 262 448 284", 5, c.skinSh),
  inFace: () => "",
  wear: (c) =>
    p("M346 592 C366 640 434 640 454 592 L440 584 C424 616 376 616 360 584Z", "#8A55A4", 6) +
    line("M236 780 L276 750 L316 780 L356 750 L400 780 L444 750 L484 780 L524 750 L564 780", 7, c.accent) +
    line("M344 640 C370 700 430 700 456 640", 5, PAPER) + circ(400, 688, 12, c.accent, 5),
};
MOUTHS.none = () => "";

CARDS.spidey = {
  num: "VII", title: "THE CURIOUS PROBLEM SOLVER",
  bg: "#16AEDB", ray: "#79D9F2", halo: "#E4F8FF", accent: "#FFDF3D",
  skin: "#F5CFAE", skinSh: "#E0AC86", hair: "#C7702B", cloth: "#FF7A3D", clothSh: "#E25E24", cuff: "#2B2F77",
  hold: "mug", emblem: "question", eyes: "wide", mouth: "grin", brows: [-10, -10],
  back: () => "",
  front: (c) =>
    p("M324 350 L326 376 L340 396 L352 372 L366 400 L380 372 L396 398 L410 372 L428 396 L440 372 L456 394 L474 376 L476 350Z", c.hair, 6) +
    mirror(p("M318 372 C306 388 308 410 318 424 L326 380Z", c.hair, 5)) +
    circ(400, 258, 26, c.accent, 7) +
    p("M312 352 C300 238 500 238 488 352Z", "#2B2F77") + line("M352 284 C370 268 394 262 414 264", 5, "#4D52A8") +
    p("M318 328 H482 a14 14 0 0 1 14 14 V362 a14 14 0 0 1 -14 14 H318 a14 14 0 0 1 -14 -14 V342 a14 14 0 0 1 14 -14Z", "#3D42A0") +
    line("M336 334 L336 370 M368 334 L368 370 M400 334 L400 370 M432 334 L432 370 M464 334 L464 370", 4),
  inFace: () => `<g fill="#B5622A">${[[338, 440], [350, 448], [344, 458], [462, 440], [450, 448], [456, 458], [392, 436], [410, 440]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join("")}</g>`,
  under: (c) => p("M322 610 C330 538 470 538 478 610 L444 628 L356 628Z", c.clothSh, 6),
  wear: (c) =>
    mirror(p("M286 618 L330 604 L346 1080 L296 1080Z", "#2B2F77", 6)) + line("M378 610 L372 700 M422 610 L428 700", 6, PAPER) +
    p("M332 604 C360 636 440 636 468 604", "none", 6) + mirror(`<rect x="294" y="760" width="40" height="22" rx="5" fill="${c.accent}" stroke="${INK}" stroke-width="4"/>`),
  extra: (c) =>
    `<g transform="rotate(-12 128 250)">${p("M100 222 h56 v56 h-56Z", c.accent, 5)}${line("M112 240 h32 M112 254 h22", 4)}</g>` +
    `<g transform="rotate(10 676 300)">${p("M650 274 h52 v52 h-52Z", "#FF9EC4", 5)}${line("M662 292 h28 M662 306 h18", 4)}</g>` +
    `<g transform="rotate(-6 664 560)">${p("M642 538 h46 v46 h-46Z", "#B8F28A", 5)}</g>`,
};

CARDS.widow = {
  num: "VIII", title: "THE TACTICAL DESIGNER",
  bg: "#8A1838", ray: "#B5405E", halo: "#FBE6EA", accent: "#F2C14E",
  skin: "#E5B48F", skinSh: "#C99672", hair: "#0F0D14", cloth: "#2A2734", clothSh: "#1B1923", cuff: "#F2C14E",
  hold: "pen", emblem: "eye", eyes: "sharp", mouth: "neutral", brows: [4, 14],
  back: (c) => p("M284 720 C258 420 316 240 400 240 C484 240 542 420 516 720Z", c.hair) + line("M300 560 C292 440 306 340 350 280 M500 560 C508 440 494 340 450 280", 4, "#34304A"),
  front: (c) =>
    mirror(p("M402 258 C338 260 310 322 310 440 C310 500 316 544 326 588 C338 524 330 442 348 382 C360 340 380 312 402 296Z", c.hair)) +
    line("M400 258 L400 296", 4, "#34304A") + `<circle cx="438" cy="468" r="3.5" fill="${INK}"/>`,
  inFace: () => "",
  wear: (c) =>
    p("M352 584 L448 584 L432 690 L400 716 L368 690Z", "#8A1838", 6) +
    mirror(p("M360 590 L312 536 L290 650 L372 700 L400 716Z", "#3A3648", 6)) + line("M400 716 L400 1080", 6) +
    mirror(circ(366, 790, 8, c.accent, 4)) + mirror(circ(366, 850, 8, c.accent, 4)),
};

CARDS.loki = {
  num: "IX", title: "THE CREATIVE REBEL",
  bg: "#74C91C", ray: "#B4EC68", halo: "#F2FFDD", accent: "#FF2E88",
  skin: "#C98E63", skinSh: "#AD7449", hair: "#FF2E88", cloth: "#1E1D26", clothSh: "#131219", cuff: "#FF2E88",
  hold: "mug", emblem: "slash", eyes: "sharp", mouth: "smirk", brows: [-6, 12],
  back: () => "",
  front: (c) =>
    p("M364 322 L350 236 L378 272 L384 194 L402 262 L420 188 L426 268 L452 230 L436 322 C415 308 388 308 364 322Z", c.hair) +
    line("M384 250 L388 296 M420 244 L416 296", 4, "#FF86BA") +
    line("M352 372 L358 392", 6, c.skin) + circ(408, 456, 7, "none", 4) +
    `<circle cx="314" cy="402" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><circle cx="312" cy="430" r="6" fill="${c.accent}" stroke="${INK}" stroke-width="3"/>`,
  inFace: () => mirror(flat("M318 400 C318 318 338 294 366 300 L366 326 C346 332 334 352 330 400Z", "#7A543B", `opacity=".8"`)),
  wear: (c) =>
    p("M350 588 L450 588 L430 700 L400 730 L370 700Z", PAPER, 6) + line("M372 600 l10 14 l10 -12 l10 14 l10 -12 l8 12", 4) +
    mirror(p("M364 588 L296 636 L346 728 L400 730 L384 640Z", "#33313F", 6)) +
    mirror(circ(318, 650, 6, c.accent, 3) + circ(330, 676, 6, c.accent, 3) + circ(342, 702, 6, c.accent, 3)) + line("M400 730 L400 1080", 6),
  extra: (c) => line("M96 220 l36 36 M132 220 l-36 36", 9) + line("M96 220 l36 36 M132 220 l-36 36", 4, c.accent) + line("M668 500 l30 30 M698 500 l-30 30", 9) + line("M668 500 l30 30 M698 500 l-30 30", 4, PAPER),
};

const ORDER = ["ironman", "cap", "hulk", "strange", "thor", "vision", "spidey", "widow", "loki"];

function card(id) {
  const c = { id, ...CARDS[id] };
  const fs_ = Math.min(52, Math.floor(1230 / c.title.length));
  const figure = [
    c.back(c),
    c.under ? c.under(c) : "",
    torso(c),
    neck(c),
    c.wear(c),
    head(c, { eyes: c.eyes, mouth: c.mouth, brows: c.brows, inFace: c.inFace(c) }),
    c.front(c),
    raisedHand(c),
    laptop(c),
  ].join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<pattern id="half" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="7" cy="7" r="3.2" fill="${INK}"/></pattern>
<clipPath id="panel"><rect x="44" y="44" width="712" height="1012"/></clipPath>
<clipPath id="cardclip"><rect width="${W}" height="${H}" rx="40"/></clipPath>
<filter id="speck" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="3" seed="${7 + ORDER.indexOf(id)}"/><feColorMatrix values="0 0 0 0 0.965  0 0 0 0 0.93  0 0 0 0 0.867  13 0 0 0 -9.0"/></filter>
<filter id="scratch" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.5" numOctaves="2" seed="${31 + ORDER.indexOf(id)}"/><feColorMatrix values="0 0 0 0 0.09  0 0 0 0 0.075  0 0 0 0 0.12  11 0 0 0 -7.6"/></filter>
</defs>
<g clip-path="url(#cardclip)">
<rect width="${W}" height="${H}" fill="${PAPER}"/>
<rect x="18" y="18" width="764" height="1164" rx="24" fill="${INK}"/>
<g clip-path="url(#panel)">
${backdrop(c)}
${sparkle(112, 150, 26)}${sparkle(694, 176, 18)}${sparkle(98, 500, 16)}${sparkle(700, 640, 22)}${sparkle(628, 96, 12)}
${c.extra ? c.extra(c) : ""}
${figure}
</g>
<rect x="44" y="44" width="712" height="1012" fill="none" stroke="${PAPER}" stroke-width="4"/>
<path d="M336 30 H464 V84 L400 112 L336 84Z" fill="${PAPER}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
<text x="400" y="78" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="38" fill="${INK}">${c.num}</text>
<rect x="44" y="1074" width="712" height="84" rx="6" fill="${PAPER}"/>
<rect x="56" y="1086" width="688" height="60" rx="3" fill="none" stroke="${INK}" stroke-width="3"/>
<text x="400" y="${1116 + fs_ * 0.36}" text-anchor="middle" font-family="Impact, 'Arial Narrow', 'Arial Black', sans-serif" font-size="${fs_}" letter-spacing="2" fill="${INK}">${c.title}</text>
<rect width="${W}" height="${H}" filter="url(#speck)" opacity=".36"/>
<rect width="${W}" height="${H}" filter="url(#scratch)" opacity=".16"/>
</g>
</svg>`;
}

async function main() {
  const out = path.join(__dirname, "..", "public", "images", "quiz", "cards");
  fs.mkdirSync(out, { recursive: true });
  const only = process.argv[2];
  const ids = only ? [only] : ORDER;
  const pngs = [];
  for (const id of ids) {
    const svg = card(id);
    if (process.env.KEEP_SVG) fs.writeFileSync(path.join(out, `${id}.svg`), svg);
    const img = sharp(Buffer.from(svg), { density: 144 }).resize(W, H);
    await img.clone().webp({ quality: 74 }).toFile(path.join(out, `${id}.webp`));
    pngs.push(await img.clone().resize(400, 600).png().toBuffer());
    console.log(id, Math.round(fs.statSync(path.join(out, `${id}.webp`)).size / 1024), "KB");
  }
  if (process.env.SHEET) {
    const cols = Math.min(ids.length, 5);
    const rows = Math.ceil(ids.length / cols);
    await sharp({ create: { width: cols * 420 + 20, height: rows * 620 + 20, channels: 3, background: "#0b0910" } })
      .composite(pngs.map((input, i) => ({ input, left: 20 + (i % cols) * 420, top: 20 + Math.floor(i / cols) * 620 })))
      .png()
      .toFile(process.env.SHEET);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
