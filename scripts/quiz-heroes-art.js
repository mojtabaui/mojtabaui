/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * پوسترهای هشت تیپ تست «شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟»
 * سبک: پوستر سینمایی دوبعدی؛ بدون خط دور، با نور پشت‌سر، سایهٔ سنگین،
 * لبه‌نور رنگی، مه، جرقه و گرین فیلم.
 * خروجی: public/images/quiz/heroes/<id>.webp (۸۰۰×۱۰۰۰)
 * اجرا: node scripts/quiz-heroes-art.js
 */
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const W = 800;
const H = 1000;
const NIGHT = "#06050a";

let uid = 0;
const nid = () => `i${uid++}`;

function mix(a, b, t) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}
const dark = (c, t = 0.5) => mix(c, "#07040f", t);
const light = (c, t = 0.35) => mix(c, "#ffffff", t);

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const blur = (inner, std, op = 1) => `<g filter="url(#b${std})" opacity="${op}">${inner}</g>`;
const mirror = (inner) => `${inner}<g transform="translate(${W} 0) scale(-1 1)">${inner}</g>`;
const mirrorOnly = (inner) => `<g transform="translate(${W} 0) scale(-1 1)">${inner}</g>`;
const stroke = (d, c, w = 4, op = 1) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;

/**
 * یک فرم با گرادیان نور→سایه و (اختیاری) لبه‌نور رنگی روی یک سمت.
 * lit/shade: رنگ سمت نور و سایه. gx0..gx1: جهت افقی گرادیان.
 * rim: رنگ لبه‌نور؛ rx0→rx1 جایی که لبه‌نور از صفر به کامل می‌رسه.
 */
function form(d, { lit, shade, gx0 = 240, gx1 = 580, gy0 = 0, gy1 = 0, rim, rimW = 9, rx0 = 430, rx1 = 560, inner = "", rule }) {
  const g = nid();
  const c = nid();
  const fr = rule ? ` fill-rule="evenodd"` : "";
  const cr = rule ? ` clip-rule="evenodd"` : "";
  let out = `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy1}"><stop offset="0" stop-color="${lit}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
<clipPath id="${c}"><path d="${d}"${cr}/></clipPath><path d="${d}" fill="url(#${g})"${fr}/>`;
  let clipInner = inner;
  if (rim) {
    const m = nid();
    const mg = nid();
    clipInner += `<linearGradient id="${mg}" gradientUnits="userSpaceOnUse" x1="${rx0}" y1="0" x2="${rx1}" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
<mask id="${m}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#${mg})"/></mask>
<g mask="url(#${m})"><path d="${d}" fill="none" stroke="${rim}" stroke-width="${rimW * 3}" filter="url(#b6)" opacity=".55"/><path d="${d}" fill="none" stroke="${light(rim, 0.3)}" stroke-width="${rimW}"/></g>`;
  }
  if (clipInner) out += `<g clip-path="url(#${c})">${clipInner}</g>`;
  return out;
}

/** درخشش سینمایی: هاله + هسته + خط افقی لنز */
function bloom(cx, cy, r, color, { streak = 1, core = "#ffffff" } = {}) {
  return `${blur(`<circle cx="${cx}" cy="${cy}" r="${r * 2.6}" fill="${color}"/>`, 24, 0.6)}
${blur(`<circle cx="${cx}" cy="${cy}" r="${r * 1.3}" fill="${light(color, 0.3)}"/>`, 12, 0.9)}
${streak ? blur(`<ellipse cx="${cx}" cy="${cy}" rx="${r * 6 * streak}" ry="${r * 0.16}" fill="${light(color, 0.4)}"/>`, 6, 0.85) : ""}
${blur(`<circle cx="${cx}" cy="${cy}" r="${r * 0.6}" fill="${core}"/>`, 3, 1)}`;
}

function particles(n, color, seed, { x0 = 0, x1 = W, y0 = 0, y1 = H, max = 4 } = {}) {
  const r = rng(seed);
  let near = "";
  let far = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0);
    const y = y0 + r() * (y1 - y0);
    const s = 0.8 + r() * max;
    const o = 0.25 + r() * 0.75;
    const dot = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.toFixed(1)}" fill="${r() > 0.5 ? color : light(color, 0.6)}" opacity="${o.toFixed(2)}"/>`;
    if (s > 3) far += dot;
    else near += dot;
  }
  return `${blur(far, 6, 0.9)}${blur(near, 3, 0.5)}${near}`;
}

function rays(cx, cy, color, seed, n = 9) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const a = -Math.PI * (0.08 + 0.84 * ((i + r() * 0.6) / n));
    const w = 0.03 + r() * 0.07;
    const L = 900;
    out += `<polygon points="${cx},${cy} ${cx + L * Math.cos(a - w)},${cy + L * Math.sin(a - w)} ${cx + L * Math.cos(a + w)},${cy + L * Math.sin(a + w)}" fill="${color}" opacity="${(0.05 + r() * 0.09).toFixed(2)}"/>`;
  }
  return blur(out, 12, 1);
}

/** پس‌زمینهٔ پوستر */
function backdrop(c1, { top, glowY = 400, glowR = 300, seed = 7, extra = "" } = {}) {
  const g = nid();
  return `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top || dark(c1, 0.72)}"/><stop offset=".62" stop-color="${dark(c1, 0.86)}"/><stop offset="1" stop-color="${NIGHT}"/></linearGradient>
<rect width="${W}" height="${H}" fill="url(#${g})"/>
${blur(`<circle cx="400" cy="${glowY}" r="${glowR}" fill="${c1}"/>`, 48, 0.75)}
${blur(`<circle cx="400" cy="${glowY - 10}" r="${glowR * 0.5}" fill="${light(c1, 0.45)}"/>`, 48, 0.55)}
${rays(400, glowY, light(c1, 0.5), seed)}
${extra}`;
}

/** لایه‌های آخر: مه پایین، وینیت، گرین */
function finish(c1, seed = 3) {
  const f = nid();
  const v = nid();
  return `${blur(`<ellipse cx="180" cy="990" rx="360" ry="90" fill="${dark(c1, 0.35)}"/><ellipse cx="640" cy="1000" rx="380" ry="80" fill="${dark(c1, 0.45)}"/>`, 48, 0.55)}
<linearGradient id="${f}" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="${NIGHT}" stop-opacity="0"/><stop offset=".9" stop-color="${NIGHT}" stop-opacity="1"/></linearGradient>
<rect width="${W}" height="${H}" fill="url(#${f})"/>
<radialGradient id="${v}" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>
<rect width="${W}" height="${H}" fill="url(#${v})"/>
<filter id="grain${seed}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="${seed}"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.9 0.9 0.9 0 -0.95"/></filter>
<rect width="${W}" height="${H}" filter="url(#grain${seed})" opacity=".1"/>`;
}

const FILTERS = [3, 6, 12, 24, 48].map((s) => `<filter id="b${s}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="${s}"/></filter>`).join("");

/* ───────── فرم‌های مشترک ───────── */
const FACE = "M 296 362 C 292 270 340 232 400 232 C 460 232 508 270 504 362 C 504 402 498 442 480 478 C 462 510 430 532 400 532 C 370 532 338 510 320 478 C 302 442 296 402 296 362 Z";
const NECK = "M 344 470 L 456 470 L 472 650 L 328 650 Z";
const TORSO = "M 60 1000 C 70 820 130 706 280 656 L 336 616 L 464 616 L 520 656 C 670 706 730 820 740 1000 Z";
const SKIN = "#f3c4a2";
const SKIN_SH = "#5a2a24";

/**
 * صورت گرافیکی: صفحه‌های سایه به‌جای خط. eyeGlow اگه باشه چشم‌ها می‌درخشن.
 */
function face({ skin = SKIN, shade = SKIN_SH, rim, brow = "#2a1a16", iris = "#3f7fd6", eyeGlow, lip = "#8f3a3a", mouth = "calm", lid = 0 }) {
  const eyeL = "M 330 388 Q 355 370 381 388 Q 356 401 330 388 Z";
  const eyeR = "M 419 388 Q 445 370 470 388 Q 444 401 419 388 Z";
  const eyes = eyeGlow
    ? `${blur(`<path d="${eyeL}" fill="${eyeGlow}"/><path d="${eyeR}" fill="${eyeGlow}"/>`, 12, 1)}${blur(`<path d="${eyeL}" fill="${eyeGlow}"/><path d="${eyeR}" fill="${eyeGlow}"/>`, 6, 1)}<path d="${eyeL}" fill="#fff"/><path d="${eyeR}" fill="#fff"/>`
    : `<path d="${eyeL}" fill="#f4ece6"/><path d="${eyeR}" fill="#cdbfc0"/>
       <circle cx="356" cy="${387 + lid}" r="9.5" fill="${iris}"/><circle cx="444" cy="${387 + lid}" r="9.5" fill="${dark(iris, 0.25)}"/>
       <circle cx="356" cy="${387 + lid}" r="4.5" fill="#0c0810"/><circle cx="444" cy="${387 + lid}" r="4.5" fill="#0c0810"/>
       <circle cx="352" cy="${383 + lid}" r="2.6" fill="#fff"/><circle cx="440" cy="${383 + lid}" r="2.6" fill="#fff"/>
       ${stroke("M 329 386 Q 355 369 382 387", "#1a0f12", 4.5)}${stroke("M 418 387 Q 445 369 471 386", "#1a0f12", 4.5)}`;
  const mouths = {
    calm: `${stroke("M 372 486 Q 400 492 428 486", dark(lip, 0.45), 5)}<path d="M 380 492 Q 400 506 420 492 Q 400 498 380 492 Z" fill="${lip}" opacity=".75"/>`,
    firm: `${stroke("M 370 488 L 430 488", dark(lip, 0.5), 5)}<path d="M 382 494 Q 400 503 418 494 Z" fill="${lip}" opacity=".6"/>`,
    smirk: `${stroke("M 370 490 Q 404 498 436 478", dark(lip, 0.5), 5)}${stroke("M 436 478 Q 441 474 442 468", dark(lip, 0.5), 4)}<path d="M 384 496 Q 404 506 424 492 Z" fill="${lip}" opacity=".6"/>`,
    lips: `<path d="M 372 486 Q 386 478 400 483 Q 414 478 428 486 Q 400 492 372 486 Z" fill="${dark(lip, 0.25)}"/><path d="M 374 488 Q 400 512 426 488 Q 400 494 374 488 Z" fill="${lip}"/><path d="M 388 497 Q 400 502 412 497" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45" fill="none"/>`,
  };
  return `${form(NECK, { lit: mix(skin, shade, 0.35), shade: dark(shade, 0.45), gx0: 330, gx1: 480, inner: `<path d="M 330 470 L 470 470 L 470 520 Q 400 580 330 520 Z" fill="${dark(shade, 0.5)}" opacity=".75"/>` })}
${mirror(`<path d="M 298 372 C 282 368 276 392 284 412 C 288 426 296 432 302 430 Z" fill="${mix(skin, shade, 0.3)}"/>`)}
${form(FACE, {
  lit: skin,
  shade: mix(skin, shade, 0.55),
  gx0: 320,
  gx1: 520,
  rim,
  rx0: 440,
  rx1: 510,
  inner: `
    <path d="M 432 232 C 478 240 508 272 504 362 C 504 402 498 442 480 478 C 462 510 430 532 400 532 C 436 500 452 446 450 384 C 448 322 444 270 432 232 Z" fill="${shade}" opacity=".38"/>
    <path d="M 320 374 Q 355 352 390 376 Q 386 404 355 408 Q 326 404 320 374 Z" fill="${shade}" opacity=".3"/>
    <path d="M 410 376 Q 445 352 480 374 Q 474 404 445 408 Q 414 404 410 376 Z" fill="${shade}" opacity=".42"/>
    <path d="M 402 384 L 418 446 Q 420 458 406 460 L 398 460 Z" fill="${shade}" opacity=".4"/>
    <path d="M 396 386 L 392 440" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".28" fill="none"/>
    ${stroke("M 384 456 Q 400 466 418 456", mix(skin, shade, 0.75), 4)}
    <path d="M 330 440 Q 340 470 362 500" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".12" fill="none" filter="url(#b6)"/>
    <path d="M 350 510 Q 400 544 450 510 L 450 540 L 350 540 Z" fill="${shade}" opacity=".3"/>`,
})}
<path d="M 324 364 Q 352 344 386 360 L 384 371 Q 352 356 327 374 Z" fill="${brow}"/>
<path d="M 476 364 Q 448 344 414 360 L 416 371 Q 448 356 473 374 Z" fill="${dark(brow, 0.3)}"/>
${eyes}
${mouths[mouth]}`;
}

const HEROES = {};

/* ───────── آیرون‌من ───────── */
HEROES.ironman = () => {
  const c1 = "#ff5a1f";
  const cy = "#7ad9ff";
  const HELM = "M 292 372 C 288 262 340 226 400 226 C 460 226 512 262 508 372 C 508 432 490 488 452 522 L 430 542 L 370 542 L 348 522 C 310 488 292 432 292 372 Z";
  const PLATE = "M 318 332 C 340 298 376 288 400 288 C 424 288 460 298 482 332 L 490 406 C 486 452 468 492 444 514 L 428 526 L 372 526 L 356 514 C 332 492 314 452 310 406 Z";
  const eyeL = "M 328 392 L 386 402 L 381 421 L 334 414 Z";
  const finger = (x, y, h, rot) =>
    `<g transform="rotate(${rot} ${x} ${y + h})">${form(`M ${x - 18} ${y + h} L ${x - 18} ${y + 14} Q ${x} ${y - 10} ${x + 18} ${y + 14} L ${x + 18} ${y + h} Z`, { lit: "#ffd25e", shade: "#7a3f06", gx0: x - 18, gx1: x + 22 })}<path d="M ${x - 18} ${y + h * 0.5} L ${x + 18} ${y + h * 0.5}" stroke="#3a1404" stroke-width="4" opacity=".6"/></g>`;
  return `${backdrop(c1, { top: "#3a0a12", glowY: 380, extra: particles(46, "#ffb347", 11, { y0: 40, y1: 760 }) })}
  <g transform="translate(0 -74)">
  ${form(TORSO, { lit: "#d8232b", shade: "#2a050c", gx0: 120, gx1: 700, rim: cy, rx0: 520, rx1: 740 })}
  ${form("M 70 1000 C 50 800 120 660 232 656 C 300 660 326 730 306 808 C 292 870 256 920 240 1000 Z", { lit: "#f0404a", shade: "#5a0a14", gx0: 80, gx1: 330, inner: blur(`<ellipse cx="160" cy="720" rx="70" ry="26" fill="#fff" transform="rotate(-28 160 720)"/>`, 12, 0.5) })}
  ${mirrorOnly(form("M 70 1000 C 50 800 120 660 232 656 C 300 660 326 730 306 808 C 292 870 256 920 240 1000 Z", { lit: "#3a060d", shade: "#8f1620", gx0: 80, gx1: 330, rim: cy, rx0: 250, rx1: 60, rimW: 8 }))}
  ${form("M 300 664 L 500 664 L 544 806 L 486 1000 L 314 1000 L 256 806 Z", { lit: "#ffcf55", shade: "#5a3204", gx0: 260, gx1: 560 })}
  ${stroke("M 300 664 L 336 806 L 314 1000 M 500 664 L 464 806 L 486 1000 M 336 806 L 464 806", "#2a1202", 4, 0.55)}
  <circle cx="400" cy="800" r="60" fill="#0a1016"/><circle cx="400" cy="800" r="48" fill="none" stroke="#4a5a68" stroke-width="5"/>
  ${bloom(400, 800, 36, cy, { streak: 1.1 })}
  </g>
  ${form("M 340 500 L 460 500 L 474 640 Q 400 668 326 640 Z", { lit: "#2a1820", shade: "#07040a", gx0: 330, gx1: 480 })}
  ${form(HELM, { lit: "#e0282f", shade: "#3d0710", gx0: 300, gx1: 520, rim: cy, rx0: 450, rx1: 512, inner: blur(`<ellipse cx="346" cy="282" rx="52" ry="16" fill="#fff" transform="rotate(-34 346 282)"/>`, 6, 0.55) })}
  ${form(PLATE, { lit: "#ffe07a", shade: "#7a4708", gx0: 316, gx1: 500, inner: `${blur(`<ellipse cx="358" cy="338" rx="46" ry="13" fill="#fff" transform="rotate(-26 358 338)"/>`, 6, 0.7)}<path d="M 430 288 C 470 300 492 350 490 406 C 486 452 468 492 444 514 L 428 526 C 450 470 456 380 430 288 Z" fill="#3a1a02" opacity=".3"/>` })}
  ${stroke("M 366 304 L 400 330 L 434 304", "#3a1a02", 4, 0.7)}${stroke("M 400 330 L 400 356", "#3a1a02", 3.5, 0.6)}
  ${stroke("M 314 446 L 350 478 L 366 520 M 486 446 L 450 478 L 434 520", "#3a1a02", 4, 0.55)}
  ${stroke("M 370 494 L 430 494", "#2a1202", 5, 0.8)}
  ${blur(mirror(`<path d="${eyeL}" fill="${cy}"/>`), 12, 1)}${blur(mirror(`<path d="${eyeL}" fill="${cy}"/>`), 6, 1)}
  ${mirror(`<path d="${eyeL}" fill="#f4feff"/>`)}
  <g>
    ${finger(104, 596, 130, -22)}${finger(150, 566, 140, -8)}${finger(200, 566, 140, 6)}${finger(248, 594, 128, 20)}
    <g transform="rotate(64 280 760)">${form("M 262 800 L 262 716 Q 280 692 298 716 L 298 800 Z", { lit: "#ffd25e", shade: "#7a3f06", gx0: 262, gx1: 300 })}</g>
    ${form("M 84 770 C 82 716 124 690 178 690 C 232 690 274 716 272 770 C 272 838 244 884 178 888 C 112 884 84 838 84 770 Z", { lit: "#f0404a", shade: "#4a0810", gx0: 84, gx1: 290 })}
    <circle cx="178" cy="790" r="50" fill="#0a1016"/>
    ${bloom(178, 790, 40, cy, { streak: 1.3 })}
    ${blur(`<path d="M 178 790 L 60 1000 L 300 1000 Z" fill="${cy}"/>`, 24, 0.25)}
  </g>
  ${particles(26, "#ffd08a", 5, { y0: 500, y1: 980, max: 5 })}
  ${finish(c1, 3)}`;
};

/* ───────── کاپیتان آمریکا ───────── */
HEROES.cap = () => {
  const c1 = "#2f6fe0";
  const blueL = "#3470dc";
  const blueS = "#091640";
  const COWL =
    "M 296 362 C 292 270 340 232 400 232 C 460 232 508 270 504 362 C 504 402 498 434 488 458 C 470 442 452 438 436 442 Q 400 424 364 442 C 348 438 330 442 312 458 C 302 434 296 402 296 362 Z M 326 388 Q 355 366 386 388 Q 356 404 326 388 Z M 414 388 Q 445 366 474 388 Q 444 404 414 388 Z";
  const star = (cx, cy, R, fill) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? R * 0.4 : R;
      p.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${p.join(" ")}" fill="${fill}"/>`;
  };
  const scales = Array.from({ length: 9 }, (_, r) => Array.from({ length: 22 }, (_, i) => `<path d="M ${60 + i * 32 + (r % 2) * 16} ${690 + r * 26} q 16 18 32 0"/>`).join("")).join("");
  const SH = { cx: 610, cy: 880 };
  const ring = (r, lit, shade) => {
    const g = nid();
    return `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${SH.cx - r}" y1="${SH.cy - r}" x2="${SH.cx + r}" y2="${SH.cy + r}"><stop offset="0" stop-color="${lit}"/><stop offset="1" stop-color="${shade}"/></linearGradient><circle cx="${SH.cx}" cy="${SH.cy}" r="${r}" fill="url(#${g})"/>`;
  };
  return `${backdrop(c1, {
    top: "#0a1a4a",
    glowY: 380,
    extra: `${blur(`<path d="M -40 760 L 840 560 L 840 640 L -40 840 Z" fill="#e63b3b"/><path d="M -40 880 L 840 680 L 840 730 L -40 930 Z" fill="#ffffff"/>`, 24, 0.22)}
      ${particles(40, "#cfe3ff", 21, { y0: 30, y1: 700 })}
      <g opacity=".8">${star(120, 190, 16, "#fff")}${star(690, 150, 12, "#fff")}${star(640, 300, 7, "#fff")}${star(170, 320, 8, "#fff")}</g>`,
  })}
  <g transform="translate(0 -74)">
  ${form(TORSO, { lit: blueL, shade: blueS, gx0: 120, gx1: 700, rim: "#cfe3ff", rx0: 540, rx1: 740, inner: `<g fill="none" stroke="#040a22" stroke-width="3" opacity=".35">${scales}</g>${blur(`<ellipse cx="220" cy="740" rx="110" ry="40" fill="#fff" transform="rotate(-24 220 740)"/>`, 24, 0.22)}` })}
  ${form("M 250 672 L 300 660 L 348 1000 L 290 1000 Z", { lit: "#a8744e", shade: "#3a2010", gx0: 250, gx1: 350 })}
  ${(() => {
    const g = nid();
    return `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="300" y1="700" x2="440" y2="860"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#8ea4d2"/></linearGradient>${star(376, 790, 66, `url(#${g})`)}`;
  })()}
  </g>
  ${face({ rim: "#cfe3ff", iris: "#4f93e6", mouth: "firm", brow: "#6a4a2a" })}
  ${form(COWL, {
    lit: blueL,
    shade: blueS,
    gx0: 300,
    gx1: 520,
    rule: true,
    rim: "#cfe3ff",
    rx0: 450,
    rx1: 510,
    inner: blur(`<ellipse cx="346" cy="286" rx="50" ry="15" fill="#fff" transform="rotate(-34 346 286)"/>`, 6, 0.4),
  })}
  <path d="M 380 326 L 400 266 L 420 326 L 408 326 L 405 314 L 395 314 L 392 326 Z" fill="#f4f7ff"/>
  <path d="M 300 340 C 306 316 320 304 338 298 C 332 312 334 322 338 330 C 324 336 312 342 300 340 Z" fill="#f4f7ff"/>
  <path d="M 500 340 C 494 316 480 304 462 298 C 468 312 466 322 462 330 C 476 336 488 342 500 340 Z" fill="#aebbe0"/>
  ${stroke("M 312 458 C 322 490 344 516 372 528", "#3a2414", 7, 0.9)}${stroke("M 488 458 C 478 490 456 516 428 528", "#1a0e08", 7, 0.9)}
  <g>
    <circle cx="${SH.cx}" cy="${SH.cy}" r="258" fill="#04060e"/>
    ${ring(250, "#ff5a5a", "#4a0810")}${ring(196, "#ffffff", "#5f6f96")}${ring(142, "#ff5a5a", "#4a0810")}${ring(90, "#4a86ee", "#091640")}
    <clipPath id="shc"><circle cx="${SH.cx}" cy="${SH.cy}" r="250"/></clipPath>
    <g clip-path="url(#shc)">
      <g fill="none" stroke="#000" stroke-width="2" opacity=".12">${[230, 214, 180, 164, 126, 110, 74].map((r) => `<circle cx="${SH.cx}" cy="${SH.cy}" r="${r}"/>`).join("")}</g>
      ${blur(`<path d="M ${SH.cx - 300} ${SH.cy - 250} L ${SH.cx - 170} ${SH.cy - 250} L ${SH.cx + 40} ${SH.cy + 300} L ${SH.cx - 90} ${SH.cy + 300} Z" fill="#fff"/>`, 12, 0.3)}
      ${blur(`<circle cx="${SH.cx - 120}" cy="${SH.cy - 150}" r="60" fill="#fff"/>`, 24, 0.55)}
      <circle cx="${SH.cx}" cy="${SH.cy}" r="250" fill="none" stroke="#cfe3ff" stroke-width="10" opacity=".5"/>
    </g>
    ${star(SH.cx, SH.cy, 78, "#f4f7ff")}
  </g>
  ${particles(18, "#ffffff", 9, { y0: 520, y1: 980, max: 5 })}
  ${finish(c1, 4)}`;
};

/* ───────── مرد عنکبوتی ───────── */
HEROES.spidey = () => {
  const c1 = "#ff2d3d";
  const rimC = "#7fc4ff";
  const MASK = "M 290 374 C 286 266 338 226 400 226 C 462 226 514 266 510 374 C 510 432 492 486 456 516 C 438 532 420 540 400 540 C 380 540 362 532 344 516 C 308 486 290 432 290 374 Z";
  const eyeL = "M 304 354 C 330 330 374 348 390 398 C 390 432 362 448 338 438 C 312 426 298 386 304 354 Z";
  const web = (cx, cy, radii, n, R, w = 2.6) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n;
      const a2 = ((i + 1) * 2 * Math.PI) / n;
      const am = (a + a2) / 2;
      out.push(`<path d="M ${cx} ${cy} L ${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)}"/>`);
      for (const r of radii) out.push(`<path d="M ${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)} Q ${cx + r * 0.82 * Math.cos(am)} ${cy + r * 0.82 * Math.sin(am)} ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)}"/>`);
    }
    return `<g fill="none" stroke="#2a0308" stroke-width="${w}" stroke-linecap="round" opacity=".75">${out.join("")}</g>`;
  };
  const r = rng(5);
  const skyline = [[0, 560, 90], [80, 480, 70], [150, 600, 80], [560, 520, 80], [630, 430, 76], [700, 560, 100]]
    .map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="460" fill="#070b24"/>${Array.from({ length: 30 }, () => (r() > 0.55 ? `<rect x="${(x + 8 + Math.floor(r() * 4) * (w / 4.6)).toFixed(0)}" y="${(y + 14 + Math.floor(r() * 12) * 26).toFixed(0)}" width="${(w / 9).toFixed(0)}" height="10" fill="#ffd66b" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>` : "")).join("")}`)
    .join("");
  return `${backdrop("#2a4fd0", {
    top: "#070b2c",
    glowY: 400,
    glowR: 260,
    extra: `${blur(`<circle cx="400" cy="400" r="210" fill="${c1}"/>`, 48, 0.7)}${blur(`<circle cx="640" cy="150" r="70" fill="#dfe9ff"/>`, 24, 0.5)}<circle cx="640" cy="150" r="46" fill="#eef3ff" opacity=".85"/>
      ${blur(skyline, 3, 1)}${particles(34, "#cfe0ff", 31, { y0: 20, y1: 600 })}`,
  })}
  <g transform="rotate(-4 400 700)">
  <g transform="translate(0 -74)">
    ${form(TORSO, { lit: "#e3242e", shade: "#30040a", gx0: 140, gx1: 700, rim: rimC, rx0: 540, rx1: 740, inner: `
      <path d="M 40 1000 C 60 820 130 706 280 656 L 326 1000 Z" fill="#2452c4"/><path d="M 760 1000 C 740 820 670 706 520 656 L 474 1000 Z" fill="#081238"/>
      <clipPath id="spt"><path d="M 280 656 L 336 616 L 464 616 L 520 656 L 474 1000 L 326 1000 Z"/></clipPath><g clip-path="url(#spt)">${web(400, 760, [50, 100, 150, 200, 260], 12, 320)}</g>
      ${blur(`<ellipse cx="200" cy="760" rx="90" ry="36" fill="#fff" transform="rotate(-24 200 760)"/>`, 24, 0.22)}` })}
    <g fill="#08040a">
      <ellipse cx="400" cy="806" rx="20" ry="38"/><circle cx="400" cy="758" r="17"/>
      ${mirror(`<path d="M 388 780 L 340 752 L 322 704 M 388 800 L 332 800 L 302 768 M 388 822 L 338 846 L 322 896 M 392 838 L 358 880 L 362 934" fill="none" stroke="#08040a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`)}
    </g>
  </g>
    ${form("M 342 500 L 458 500 L 470 640 Q 400 664 330 640 Z", { lit: "#8f1620", shade: "#1a0206", gx0: 330, gx1: 480 })}
    ${form(MASK, { lit: "#f0303a", shade: "#3d0710", gx0: 296, gx1: 524, rim: rimC, rx0: 450, rx1: 514, inner: `${web(400, 412, [36, 76, 118, 164, 214], 14, 300)}${blur(`<ellipse cx="344" cy="282" rx="52" ry="16" fill="#fff" transform="rotate(-34 344 282)"/>`, 6, 0.4)}<path d="M 440 232 C 490 250 514 300 510 374 C 510 432 492 486 456 516 C 438 532 420 540 400 540 C 440 500 456 430 452 360 C 450 310 448 270 440 232 Z" fill="#1a0206" opacity=".35"/>` })}
    ${blur(mirror(`<path d="${eyeL}" fill="#dfeaff"/>`), 12, 0.7)}
    ${mirror(`<path d="${eyeL}" fill="#07040a" stroke="#07040a" stroke-width="16" stroke-linejoin="round"/>`)}
    ${(() => {
      const g = nid();
      return `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="300" y1="340" x2="400" y2="450"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#9db8e6"/></linearGradient>${mirror(`<path d="${eyeL}" fill="url(#${g})"/>`)}`;
    })()}
  </g>
  ${blur(stroke("M -20 120 Q 200 260 330 210 M -20 120 Q 90 300 60 480 M 820 60 Q 700 200 720 380", "#ffffff", 5, 0.7), 3, 0.8)}
  ${stroke("M -20 620 Q 220 700 420 1010 M 820 700 Q 640 800 560 1010", "#ffffff", 4, 0.5)}
  ${particles(18, "#ffffff", 8, { y0: 540, y1: 980, max: 5 })}
  ${finish(c1, 5)}`;
};

/* ───────── دکتر استرنج ───────── */
HEROES.strange = () => {
  const or = "#ff9a1f";
  const hair = "#3a2f48";
  const mandala = (cx, cy, r, sw = 3) => `<g fill="none" stroke="#ffc46b" stroke-linecap="round">
    <circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="${sw + 2}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.9}" stroke-width="${sw - 1}" stroke-dasharray="2 ${(r * 0.07).toFixed(1)}"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.6}" stroke-width="${sw}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.24}" stroke-width="${sw}"/>
    <rect x="${cx - r * 0.64}" y="${cy - r * 0.64}" width="${r * 1.28}" height="${r * 1.28}" stroke-width="${sw}"/>
    <rect x="${cx - r * 0.64}" y="${cy - r * 0.64}" width="${r * 1.28}" height="${r * 1.28}" stroke-width="${sw}" transform="rotate(45 ${cx} ${cy})"/>
    ${[0, 30, 60, 90, 120, 150].map((a) => `<path d="M ${cx - r * 0.6} ${cy} L ${cx + r * 0.6} ${cy}" stroke-width="${sw - 1.5}" transform="rotate(${a} ${cx} ${cy})"/>`).join("")}
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${cx + r * 0.77 * Math.cos((i * Math.PI) / 6)}" cy="${cy + r * 0.77 * Math.sin((i * Math.PI) / 6)}" r="${r * 0.035}" stroke-width="${sw - 1}"/>`).join("")}</g>`;
  const glowMandala = (cx, cy, r, sw) => `${blur(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${or}"/>`, 24, 0.3)}${blur(mandala(cx, cy, r, sw + 6), 12, 0.9)}${blur(mandala(cx, cy, r, sw + 2), 3, 1)}${mandala(cx, cy, r, sw)}`;
  const COLLAR = "M 130 1000 C 130 830 180 700 232 566 C 244 524 284 524 298 556 L 356 690 L 336 1000 Z";
  return `${backdrop("#4a2bd0", { top: "#0c0630", glowY: 390, glowR: 250, seed: 12, extra: `${blur(`<circle cx="400" cy="390" r="230" fill="${or}"/>`, 48, 0.55)}${glowMandala(400, 390, 318, 4)}${particles(40, "#ffcf8a", 41, { y0: 20, y1: 760 })}` })}
  <g transform="translate(0 -74)">
  ${form(TORSO, { lit: "#b0202c", shade: "#22040a", gx0: 100, gx1: 700, rim: or, rx0: 560, rx1: 740 })}
  ${form("M 248 1000 C 248 810 300 700 340 652 L 460 652 C 500 700 552 810 552 1000 Z", { lit: "#3f66c8", shade: "#0a1238", gx0: 260, gx1: 560, inner: `${stroke("M 340 652 L 470 880 M 460 652 L 330 880", "#060a22", 9, 0.6)}<path d="M 240 900 L 560 900 L 560 950 L 240 950 Z" fill="#3a2414"/>` })}
  ${form(COLLAR, { lit: "#e03440", shade: "#4a0a14", gx0: 140, gx1: 360, inner: `${stroke("M 232 566 C 244 524 284 524 298 556 L 356 690", "#ffcf6b", 7, 0.9)}${blur(`<path d="M 170 1000 Q 170 800 230 620" fill="none" stroke="#fff" stroke-width="16"/>`, 12, 0.18)}` })}
  ${mirrorOnly(form(COLLAR, { lit: "#3a060e", shade: "#8f1a24", gx0: 140, gx1: 360, rim: or, rx0: 300, rx1: 150, rimW: 8, inner: stroke("M 232 566 C 244 524 284 524 298 556 L 356 690", "#8a5a14", 7, 0.9) }))}
  </g>
  ${face({ rim: or, iris: "#5b93d6", mouth: "calm", brow: "#2a2030" })}
  ${mirror(`<path d="M 300 372 C 298 338 310 314 328 300 C 320 328 320 350 318 380 Z" fill="#d9dde8"/>`)}
  ${form("M 290 374 C 278 238 350 204 410 208 C 472 204 526 250 510 374 C 506 332 492 302 468 288 C 430 302 380 298 348 278 C 318 298 298 328 290 374 Z", { lit: "#4a3d5c", shade: "#0c0812", gx0: 296, gx1: 520, rim: or, rx0: 440, rx1: 512, inner: blur(`<path d="M 320 290 Q 370 240 440 246" fill="none" stroke="#fff" stroke-width="10"/>`, 6, 0.3) })}
  <path d="M 362 474 Q 400 460 438 474 L 436 486 Q 400 476 364 486 Z" fill="${dark(hair, 0.4)}"/>
  <path d="M 366 500 L 374 518 Q 400 540 426 518 L 434 500 Q 400 512 366 500 Z" fill="${dark(hair, 0.4)}"/>
  ${stroke("M 364 486 L 368 504 M 436 486 L 432 504", dark(hair, 0.4), 6)}
  <g>
  <g transform="translate(0 -74)">
    ${stroke("M 356 650 Q 376 720 392 756 M 444 650 Q 424 720 408 756", "#ffcf6b", 5, 0.9)}
    <path d="M 340 790 Q 400 738 460 790 Q 400 842 340 790 Z" fill="#e0a52a"/><path d="M 352 790 Q 400 752 448 790 Q 400 828 352 790 Z" fill="#3a2404"/>
    ${bloom(400, 790, 20, "#3dffa0", { streak: 0.8 })}
  </g>
  </g>
  ${glowMandala(150, 820, 128, 3)}${glowMandala(668, 770, 92, 3)}
  ${particles(26, "#ffd9a0", 17, { y0: 500, y1: 980, max: 5 })}
  ${finish(or, 6)}`;
};

/* ───────── ثور ───────── */
HEROES.thor = () => {
  const c1 = "#3aa0ff";
  const rimC = "#bfe6ff";
  const bolt = (pts, w = 5) => `${blur(`<polyline points="${pts}" fill="none" stroke="${c1}" stroke-width="${w * 5}" stroke-linejoin="round" stroke-linecap="round"/>`, 12, 0.85)}${blur(`<polyline points="${pts}" fill="none" stroke="#9fd6ff" stroke-width="${w * 2}" stroke-linejoin="round" stroke-linecap="round"/>`, 3, 1)}<polyline points="${pts}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const disc = (x, y, r = 34) => {
    const g = nid();
    return `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${x - r}" y1="${y - r}" x2="${x + r}" y2="${y + r}"><stop offset="0" stop-color="#f2f6ff"/><stop offset="1" stop-color="#2a3350"/></linearGradient><circle cx="${x}" cy="${y}" r="${r + 5}" fill="#06080f"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="none" stroke="#0a0e1a" stroke-width="3" opacity=".5"/>`;
  };
  return `${backdrop(c1, {
    top: "#050b22",
    glowY: 360,
    glowR: 250,
    seed: 23,
    extra: `${blur(`<ellipse cx="120" cy="150" rx="260" ry="90" fill="#0a1638"/><ellipse cx="660" cy="110" rx="300" ry="100" fill="#081230"/><ellipse cx="400" cy="40" rx="320" ry="70" fill="#0c1a44"/>`, 24, 0.95)}
      ${blur(`<ellipse cx="160" cy="210" rx="200" ry="40" fill="#5a8fe0"/><ellipse cx="640" cy="180" rx="220" ry="36" fill="#5a8fe0"/>`, 24, 0.3)}
      ${bolt("150,-10 210,150 170,160 250,330 220,338 262,430", 4)}${bolt("250,330 300,380", 2.5)}${particles(34, "#cfe9ff", 51, { y0: 20, y1: 700 })}`,
  })}
  <g transform="translate(0 -74)">
  ${form("M 30 1000 C 30 790 110 664 262 634 L 538 634 C 690 664 770 790 770 1000 Z", { lit: "#c41f2a", shade: "#22040a", gx0: 60, gx1: 760, rim: rimC, rx0: 600, rx1: 770 })}
  </g>
  ${form("M 286 382 C 268 226 350 198 400 198 C 450 198 532 226 514 382 C 520 486 544 566 572 650 C 534 672 494 650 482 608 L 318 608 C 306 650 266 672 228 650 C 256 566 280 486 286 382 Z", { lit: "#f0c654", shade: "#3a2606", gx0: 240, gx1: 580, rim: rimC, rx0: 470, rx1: 572 })}
  <g transform="translate(0 -74)">
  ${form("M 150 1000 C 150 826 220 706 330 656 L 470 656 C 580 706 650 826 650 1000 Z", { lit: "#56627e", shade: "#080b14", gx0: 170, gx1: 650, inner: `<g fill="none" stroke="#04060c" stroke-width="3" opacity=".4">${Array.from({ length: 8 }, (_, r) => Array.from({ length: 18 }, (_, i) => `<path d="M ${140 + i * 30 + (r % 2) * 15} ${800 + r * 26} q 15 16 30 0"/>`).join("")).join("")}</g>${stroke("M 400 660 L 400 1000", "#04060c", 5, 0.5)}` })}
  ${form("M 140 790 C 140 706 220 660 312 668 C 322 724 290 780 220 802 Z", { lit: "#dfe6f4", shade: "#3a4560", gx0: 140, gx1: 330 })}
  ${mirrorOnly(form("M 140 790 C 140 706 220 660 312 668 C 322 724 290 780 220 802 Z", { lit: "#1a2030", shade: "#5a6884", gx0: 140, gx1: 330, rim: rimC, rx0: 260, rx1: 130, rimW: 7 }))}
  ${disc(318, 800)}${disc(482, 800)}${disc(334, 900, 30)}${disc(466, 900, 30)}
  </g>
  ${face({ rim: rimC, mouth: "firm", brow: "#7a5a1a", eyeGlow: "#6fc3ff" })}
  <path d="M 322 362 Q 352 352 388 372 L 386 380 Q 352 364 326 374 Z" fill="#5a400e"/><path d="M 478 362 Q 448 352 412 372 L 414 380 Q 448 364 474 374 Z" fill="#3a2806"/>
  ${form("M 290 378 C 276 232 350 202 400 202 C 450 202 524 232 510 378 C 500 322 470 290 420 294 C 410 280 390 280 380 294 C 330 290 300 322 290 378 Z", { lit: "#f6d266", shade: "#4a3208", gx0: 296, gx1: 520, rim: rimC, rx0: 440, rx1: 512, inner: blur(`<path d="M 318 300 Q 356 244 420 240" fill="none" stroke="#fff" stroke-width="12"/>`, 6, 0.4) })}
  ${form("M 300 432 C 304 502 350 552 400 552 C 450 552 496 502 500 432 C 480 464 452 468 438 458 Q 400 446 362 458 C 348 468 320 464 300 432 Z", { lit: "#e0b040", shade: "#2a1a04", gx0: 304, gx1: 510, rim: rimC, rx0: 440, rx1: 502, inner: `${stroke("M 340 500 Q 356 530 384 544 M 460 500 Q 444 530 416 544 M 400 520 L 400 550", "#2a1a04", 3.5, 0.45)}` })}
  ${stroke("M 376 488 L 424 488", "#2a1206", 5, 0.9)}
  <g>
    <g transform="rotate(9 626 700)">
      ${form("M 608 520 L 644 520 L 648 1010 L 604 1010 Z", { lit: "#a8744e", shade: "#2a1408", gx0: 604, gx1: 650, inner: Array.from({ length: 9 }, (_, i) => `<path d="M 600 ${580 + i * 46} L 652 ${604 + i * 46}" stroke="#1a0c04" stroke-width="6" opacity=".55"/>`).join("") })}
      ${form("M 520 392 L 734 392 Q 750 392 750 408 L 750 520 Q 750 536 734 536 L 520 536 Q 504 536 504 520 L 504 408 Q 504 392 520 392 Z", { lit: "#f2f6ff", shade: "#2a3350", gx0: 504, gx1: 750, gy0: 380, gy1: 560, rim: rimC, rx0: 680, rx1: 752, inner: `<path d="M 504 490 L 750 490 L 750 540 L 504 540 Z" fill="#06080f" opacity=".3"/><path d="M 536 392 L 536 536 M 718 392 L 718 536" stroke="#06080f" stroke-width="4" opacity=".4"/>${blur(`<path d="M 548 414 L 700 414" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`, 3, 0.85)}` })}
    </g>
    ${form("M 572 760 C 572 720 608 702 644 708 C 684 710 706 744 698 782 C 690 822 650 838 612 830 C 584 822 572 792 572 760 Z", { lit: SKIN, shade: "#4a221c", gx0: 572, gx1: 706, inner: stroke("M 596 752 Q 632 740 672 752 M 594 784 Q 632 774 678 786", "#4a221c", 4, 0.6) })}
    ${bloom(628, 440, 34, c1, { streak: 0.45 })}
    ${bolt("620,400 580,300 606,292 560,180 584,172 540,-10", 5)}${bolt("700,410 740,320 716,310 770,200", 3)}${bolt("560,470 500,440 510,420 450,400", 2.5)}
  </g>
  ${particles(20, "#e6f4ff", 13, { y0: 500, y1: 980, max: 5 })}
  ${finish(c1, 7)}`;
};

/* ───────── لوکی ───────── */
HEROES.loki = () => {
  const c1 = "#2ee88a";
  const gold = "#ffc233";
  const HORN = "M 322 320 C 226 300 160 214 188 78 C 208 176 266 232 356 264 Z";
  const wisp = (d, w) => `${blur(stroke(d, c1, w * 3, 0.9), 12, 0.8)}${blur(stroke(d, "#b6ffd6", w, 1), 3, 1)}`;
  const flame = (x, y, s) => `M ${x} ${y - 90 * s} C ${x + 46 * s} ${y - 40 * s} ${x + 56 * s} ${y + 14 * s} ${x + 30 * s} ${y + 48 * s} C ${x + 10 * s} ${y + 70 * s} ${x - 28 * s} ${y + 66 * s} ${x - 42 * s} ${y + 36 * s} C ${x - 56 * s} ${y + 6 * s} ${x - 30 * s} ${y - 18 * s} ${x - 20 * s} ${y - 44 * s} C ${x - 8 * s} ${y - 26 * s} ${x - 2 * s} ${y - 58 * s} ${x} ${y - 90 * s} Z`;
  return `${backdrop(c1, { top: "#031a10", glowY: 380, glowR: 240, seed: 33, extra: `${wisp("M 60 760 C 140 640 60 520 150 400 C 200 330 170 240 220 160", 4)}${wisp("M 740 700 C 660 600 730 480 650 380 C 610 320 640 240 600 180", 3.5)}${particles(40, "#b6ffd6", 61, { y0: 20, y1: 760 })}` })}
  <g transform="translate(0 -74)">
  ${form("M 40 1000 C 40 790 118 664 262 636 L 538 636 C 682 664 760 790 760 1000 Z", { lit: "#145c38", shade: "#020d07", gx0: 60, gx1: 760, rim: c1, rx0: 600, rx1: 760 })}
  </g>
  ${form("M 284 382 C 266 226 350 198 400 198 C 450 198 534 226 516 382 C 520 470 540 540 590 590 C 556 622 506 612 490 572 L 310 572 C 294 612 244 622 210 590 C 260 540 280 470 284 382 Z", { lit: "#3a3048", shade: "#06040a", gx0: 230, gx1: 590, rim: c1, rx0: 480, rx1: 590 })}
  <g transform="translate(0 -74)">
  ${form("M 160 1000 C 160 826 226 706 330 656 L 470 656 C 574 706 640 826 640 1000 Z", { lit: "#22804f", shade: "#03140a", gx0: 170, gx1: 640, inner: `<path d="M 400 1000 L 296 690 L 340 660 L 400 800 L 460 660 L 504 690 Z" fill="#040807"/>${stroke("M 250 860 L 380 1000 M 550 860 L 420 1000", gold, 10, 0.9)}${stroke("M 296 690 L 400 1000 M 504 690 L 400 1000", "#8a5a0c", 5, 0.8)}` })}
  ${form("M 150 800 C 160 720 240 672 322 676 L 340 724 C 280 722 220 756 186 826 Z", { lit: "#ffe28a", shade: "#8a5a0c", gx0: 150, gx1: 340 })}
  ${mirrorOnly(form("M 150 800 C 160 720 240 672 322 676 L 340 724 C 280 722 220 756 186 826 Z", { lit: "#4a2f04", shade: "#c8901c", gx0: 150, gx1: 340, rim: c1, rx0: 280, rx1: 150, rimW: 7 }))}
  </g>
  ${face({ skin: "#f6dac6", shade: "#4a2a2c", rim: c1, iris: "#2fc27a", mouth: "smirk", brow: "#1a1420", lid: 1 })}
  <path d="M 322 366 Q 352 352 388 366 L 386 376 Q 352 362 326 376 Z" fill="#1a1420"/>
  ${form(HORN, { lit: "#fff0b0", shade: "#8a5a0c", gx0: 180, gx1: 360, inner: `${blur(`<path d="M 200 130 C 216 200 270 246 340 270" fill="none" stroke="#fff" stroke-width="12"/>`, 6, 0.55)}${stroke("M 214 240 L 240 216 M 256 276 L 280 250", "#5a3a04", 5, 0.6)}` })}
  ${mirrorOnly(form(HORN, { lit: "#5a3a04", shade: "#d8a020", gx0: 180, gx1: 360, rim: c1, rx0: 300, rx1: 190, rimW: 8, inner: stroke("M 214 240 L 240 216 M 256 276 L 280 250", "#2a1a02", 5, 0.6) }))}
  ${form("M 288 384 C 278 240 344 210 400 210 C 456 210 522 240 512 384 C 494 338 452 320 400 356 C 348 320 306 338 288 384 Z", { lit: "#ffe896", shade: "#7a4c08", gx0: 292, gx1: 520, rim: c1, rx0: 440, rx1: 514, inner: `${blur(`<ellipse cx="346" cy="278" rx="50" ry="15" fill="#fff" transform="rotate(-34 346 278)"/>`, 6, 0.65)}${stroke("M 400 212 L 400 356", "#5a3a04", 4, 0.5)}` })}
  <path d="M 400 262 L 420 304 L 400 346 L 380 304 Z" fill="#0a3a22"/>
  ${bloom(400, 304, 14, c1, { streak: 0.7 })}
  <g>
    ${blur(`<path d="${flame(84, 830, 2)}" fill="${c1}"/>`, 24, 0.75)}
    ${blur(`<path d="${flame(84, 840, 1.6)}" fill="${c1}"/>`, 6, 1)}<path d="${flame(84, 852, 1.3)}" fill="#7dffb4"/><path d="${flame(84, 872, 0.8)}" fill="#eafff3"/>
    ${blur(`<path d="${flame(724, 800, 1.5)}" fill="${c1}"/>`, 24, 0.7)}
    ${blur(`<path d="${flame(724, 808, 1.2)}" fill="${c1}"/>`, 6, 1)}<path d="${flame(724, 818, 0.95)}" fill="#7dffb4"/><path d="${flame(724, 832, 0.56)}" fill="#eafff3"/>
  </g>
  ${particles(26, "#d9ffe9", 19, { y0: 480, y1: 980, max: 5 })}
  ${finish(c1, 8)}`;
};

/* ───────── اسکارلت ویچ ───────── */
HEROES.wanda = () => {
  const c1 = "#ff2f6c";
  const pink = "#ffb3c8";
  const TIARA = "M 400 342 C 384 318 356 298 322 264 C 330 312 324 358 316 398 C 314 422 320 436 328 446 C 330 398 346 352 400 364 C 454 352 470 398 472 446 C 480 436 486 422 484 398 C 476 358 470 312 478 264 C 444 298 416 318 400 342 Z";
  const ribbon = (d, w) => `${blur(stroke(d, c1, w * 3.5, 0.9), 12, 0.8)}${blur(stroke(d, "#ff8fb0", w * 1.4, 1), 3, 1)}${stroke(d, "#ffe1ea", w * 0.45, 0.9)}`;
  const orb = (cx, cy, r) => `${bloom(cx, cy, r, c1, { streak: 1.1, core: "#fff0f4" })}
    <g fill="none" stroke="#ffd0dc" stroke-width="4" stroke-linecap="round"><ellipse cx="${cx}" cy="${cy}" rx="${r * 2.3}" ry="${r * 0.7}" transform="rotate(-24 ${cx} ${cy})"/><ellipse cx="${cx}" cy="${cy}" rx="${r * 1.9}" ry="${r * 0.55}" transform="rotate(40 ${cx} ${cy})" opacity=".7"/></g>`;
  return `${backdrop(c1, { top: "#2a0414", glowY: 380, glowR: 250, seed: 44, extra: `${ribbon("M -20 700 C 120 600 60 440 190 380 C 290 334 300 220 250 120", 5)}${ribbon("M 820 760 C 700 660 760 500 640 420 C 560 366 550 250 600 150", 4.5)}${particles(44, pink, 71, { y0: 20, y1: 760 })}` })}
  ${form("M 280 386 C 256 214 350 194 404 196 C 472 194 546 236 520 386 C 542 456 606 486 700 470 C 660 530 610 552 566 540 C 612 590 622 640 600 690 C 546 676 502 640 486 604 L 314 604 C 298 660 244 694 186 674 C 236 616 248 548 260 486 C 268 446 276 424 280 386 Z", { lit: "#d0623a", shade: "#2a0c06", gx0: 200, gx1: 680, rim: pink, rx0: 500, rx1: 690, inner: `${stroke("M 540 430 C 590 500 640 500 690 474 M 560 540 C 590 600 592 640 596 680 M 250 520 C 240 600 220 640 196 668", "#2a0c06", 4, 0.45)}` })}
  <g transform="translate(0 -74)">
  ${form("M 40 1000 C 40 790 118 668 262 640 L 538 640 C 682 668 760 790 760 1000 Z", { lit: "#8f1232", shade: "#1a030c", gx0: 60, gx1: 760, rim: pink, rx0: 600, rx1: 760 })}
  ${form("M 160 1000 C 160 826 226 710 330 660 L 470 660 C 574 710 640 826 640 1000 Z", { lit: "#e02650", shade: "#30040f", gx0: 170, gx1: 640, inner: `${stroke("M 300 690 Q 400 800 500 690", "#30040f", 7, 0.7)}${stroke("M 400 776 L 400 1000 M 344 800 L 324 1000 M 456 800 L 476 1000", "#30040f", 5, 0.6)}${blur(`<ellipse cx="250" cy="790" rx="80" ry="30" fill="#fff" transform="rotate(-30 250 790)"/>`, 24, 0.2)}` })}
  </g>
  ${face({ rim: pink, mouth: "lips", lip: "#c2284a", brow: "#5a2410", eyeGlow: "#ff2f6c" })}
  ${form("M 288 386 C 276 240 340 204 400 220 C 396 272 362 312 324 344 C 308 360 296 376 288 386 Z", { lit: "#d86a40", shade: "#5a1e0c", gx0: 288, gx1: 410, inner: blur(`<path d="M 310 300 Q 340 250 386 236" fill="none" stroke="#fff" stroke-width="10"/>`, 6, 0.35) })}
  ${form("M 512 386 C 524 240 460 204 400 220 C 404 272 438 312 476 344 C 492 360 504 376 512 386 Z", { lit: "#8f3a1c", shade: "#2a0c06", gx0: 400, gx1: 520, rim: pink, rx0: 450, rx1: 516 })}
  ${form(TIARA, { lit: "#ff6a92", shade: "#6a0a26", gx0: 316, gx1: 490, inner: `${blur(`<path d="M 328 280 C 334 320 330 360 322 400" fill="none" stroke="#fff" stroke-width="8"/>`, 3, 0.6)}${blur(`<path d="M 400 350 Q 380 326 352 302" fill="none" stroke="#fff" stroke-width="6"/>`, 3, 0.45)}` })}
  ${ribbon("M 110 880 C 220 760 320 900 420 820 C 520 740 600 860 720 760", 3.5)}
  ${orb(140, 820, 44)}${orb(672, 780, 36)}
  ${particles(28, "#ffe1ea", 23, { y0: 480, y1: 980, max: 5 })}
  ${finish(c1, 9)}`;
};

/* ───────── دکتر دووم ───────── */
HEROES.doom = () => {
  const c1 = "#39e08a";
  const rimC = "#9dffca";
  const MASK = "M 306 394 C 300 292 350 264 400 264 C 450 264 500 292 494 394 C 494 442 482 488 456 514 L 436 530 L 364 530 L 344 514 C 318 488 306 442 306 394 Z";
  const eyeL = "M 324 386 L 386 398 L 381 424 L 332 416 Z";
  const arc = (d) => `${blur(stroke(d, c1, 14, 0.9), 12, 0.9)}${blur(stroke(d, "#b6ffd6", 5, 1), 3, 1)}${stroke(d, "#fff", 2.5, 0.9)}`;
  return `${backdrop(c1, {
    top: "#020c08",
    glowY: 360,
    glowR: 230,
    seed: 55,
    extra: `${blur(`<path d="M 0 1000 L 0 520 L 40 520 L 40 470 L 76 470 L 76 520 L 120 520 L 120 400 L 150 340 L 180 400 L 180 1000 Z M 620 1000 L 620 440 L 650 380 L 680 440 L 680 540 L 724 540 L 724 490 L 760 490 L 760 540 L 800 540 L 800 1000 Z" fill="#010604"/>`, 3, 0.95)}
      <g fill="#b6ffd6" opacity=".5"><rect x="140" y="440" width="10" height="20"/><rect x="644" y="470" width="10" height="20"/><rect x="50" y="560" width="8" height="16"/></g>${particles(34, "#b6ffd6", 81, { y0: 20, y1: 760 })}`,
  })}
  <g transform="translate(0 -74)">
  ${form("M 20 1000 C 20 760 124 566 248 426 C 290 244 510 244 552 426 C 676 566 780 760 780 1000 Z", { lit: "#1f6b43", shade: "#020c06", gx0: 80, gx1: 760, rim: rimC, rx0: 560, rx1: 770, inner: `${stroke("M 150 1000 Q 170 780 250 600 M 650 1000 Q 630 780 550 600", "#020c06", 7, 0.6)}${blur(`<path d="M 120 900 Q 150 700 240 520" fill="none" stroke="#7dffb4" stroke-width="16"/>`, 12, 0.14)}` })}
  ${form("M 250 1000 C 250 820 300 720 340 660 L 460 660 C 500 720 550 820 550 1000 Z", { lit: "#174a2f", shade: "#020a05", gx0: 260, gx1: 550, inner: `<path d="M 240 900 L 560 900 L 560 950 L 240 950 Z" fill="#2a1a0c"/><rect x="372" y="888" width="56" height="74" rx="8" fill="#c8901c"/>` })}
  ${stroke("M 304 720 Q 400 800 496 720", "#c8901c", 8, 0.95)}${stroke("M 304 720 Q 400 800 496 720", "#3a2404", 3, 0.6)}
  ${(() => {
    const g = nid();
    return `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="260" y1="670" x2="540" y2="760"><stop offset="0" stop-color="#ffe28a"/><stop offset="1" stop-color="#5a3a04"/></linearGradient><circle cx="300" cy="716" r="40" fill="#04070a"/><circle cx="300" cy="716" r="34" fill="url(#${g})"/><circle cx="500" cy="716" r="40" fill="#04070a"/><circle cx="500" cy="716" r="34" fill="url(#${g})"/><circle cx="300" cy="716" r="14" fill="#5a3a04"/><circle cx="500" cy="716" r="14" fill="#2a1a02"/>`;
  })()}
  </g>
  ${form("M 258 404 C 234 180 566 180 542 404 C 548 488 512 570 460 602 L 340 602 C 288 570 252 488 258 404 Z", { lit: "#2a8a56", shade: "#03140a", gx0: 250, gx1: 560, rim: rimC, rx0: 460, rx1: 548, inner: blur(`<path d="M 292 330 Q 330 240 420 232" fill="none" stroke="#b6ffd6" stroke-width="14"/>`, 12, 0.25) })}
  <path d="M 284 400 C 268 236 532 236 516 400 C 518 474 492 536 452 562 L 348 562 C 308 536 282 474 284 400 Z" fill="#010503"/>
  ${form(MASK, {
    lit: "#f4f7fc",
    shade: "#232a3c",
    gx0: 306,
    gx1: 510,
    rim: rimC,
    rx0: 440,
    rx1: 498,
    inner: `<path d="M 436 268 C 480 286 498 330 494 394 C 494 442 482 488 456 514 L 436 530 C 458 470 462 380 436 268 Z" fill="#080b14" opacity=".4"/>
      <path d="M 306 440 Q 400 500 494 440 L 494 540 L 306 540 Z" fill="#080b14" opacity=".22"/>
      ${blur(`<ellipse cx="352" cy="310" rx="46" ry="13" fill="#fff" transform="rotate(-30 352 310)"/>`, 6, 0.9)}`,
  })}
  ${stroke("M 322 366 L 392 378 L 400 368 L 408 378 L 478 366", "#0c1018", 5, 0.75)}
  ${mirror(`<path d="${eyeL}" fill="#04060a"/>`)}
  ${blur(mirror(`<ellipse cx="358" cy="404" rx="22" ry="10" fill="${c1}"/>`), 12, 1)}${blur(mirror(`<ellipse cx="358" cy="404" rx="14" ry="7" fill="${c1}"/>`), 3, 1)}${mirror(`<ellipse cx="358" cy="404" rx="9" ry="4.5" fill="#eafff3"/>`)}
  ${form("M 400 398 L 418 452 L 382 452 Z", { lit: "#c4ccdc", shade: "#2a3144", gx0: 382, gx1: 420 })}
  <rect x="356" y="468" width="88" height="34" rx="7" fill="#04060a"/>
  <g stroke="#8892a8" stroke-width="5" stroke-linecap="round">${[372, 386, 400, 414, 428].map((x) => `<path d="M ${x} 474 L ${x} 496"/>`).join("")}</g>
  ${mirror(`<circle cx="326" cy="336" r="5" fill="#4a5468"/><circle cx="320" cy="446" r="5" fill="#4a5468"/><circle cx="350" cy="500" r="5" fill="#4a5468"/>` + stroke("M 314 432 L 350 458 L 358 486", "#0c1018", 4, 0.5))}
  <g>
    ${blur(`<circle cx="160" cy="790" r="120" fill="${c1}"/>`, 48, 0.55)}
    ${form("M 96 760 C 94 706 140 686 180 694 C 226 690 252 722 248 772 C 250 830 216 862 168 860 C 122 860 96 818 96 760 Z", { lit: "#f4f7fc", shade: "#232a3c", gx0: 96, gx1: 260, inner: `${stroke("M 122 744 Q 168 728 224 746 M 116 786 Q 168 772 230 790 M 142 698 L 138 736 M 180 694 L 180 730 M 214 706 L 212 740", "#0c1018", 5, 0.55)}${blur(`<ellipse cx="140" cy="724" rx="30" ry="9" fill="#fff" transform="rotate(-20 140 724)"/>`, 3, 0.8)}` })}
    ${form("M 104 856 L 240 856 L 266 1010 L 70 1010 Z", { lit: "#1f6b43", shade: "#020c06", gx0: 80, gx1: 270, inner: stroke("M 98 880 L 246 880", "#c8901c", 9, 0.95) })}
    ${arc("M 172 690 L 150 620 L 176 612 L 140 520")}${arc("M 250 730 L 310 690 L 300 668 L 360 640")}${arc("M 96 740 L 40 700 L 50 680 L 0 640")}
    ${bloom(172, 688, 12, c1, { streak: 0.8 })}
  </g>
  ${particles(26, "#d9ffe9", 29, { y0: 480, y1: 980, max: 5 })}
  ${finish(c1, 10)}`;
};

async function main() {
  const out = path.join(process.cwd(), "public", "images", "quiz", "heroes");
  const only = process.argv[2];
  if (!only) fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  for (const [id, draw] of Object.entries(HEROES)) {
    if (only && only !== id) continue;
    uid = 0;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="800" height="1000"><defs>${FILTERS}</defs>${draw()}</svg>`;
    if (process.env.KEEP_SVG) fs.writeFileSync(path.join(out, `${id}.svg`), svg);
    await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(path.join(out, `${id}.webp`));
    console.log("ok", id);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
