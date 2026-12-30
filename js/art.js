// Cover art for each game, drawn as SVG so it stays sharp at any size and needs no image files.
// Every scene is 1600×900 with its focal point right of centre (x ≈ 1150), so a banner can show
// the title on the left. Gradient and filter ids get a unique prefix per drawing.

let uid = 0;

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = n => Math.round(n * 10) / 10;

function stars(r, count, { w = 1600, h = 900, y0 = 0, max = 1.8, color = '#fff', op = 0.8 } = {}) {
  let s = '';
  for (let i = 0; i < count; i++) {
    s += `<circle cx="${f(r() * w)}" cy="${f(y0 + r() * (h - y0))}" r="${f(r() * max + 0.4)}" fill="${color}" opacity="${f(r() * op + 0.15)}"/>`;
  }
  return s;
}

const sparkle = (x, y, s, color = '#fff', op = 0.9) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-30C3-6 6-3 30 0 6 3 3 6 0 30-3 6-6 3-30 0-6-3-3-6 0-30z" fill="${color}" opacity="${op}"/>`;

const rhombus = (x, y, w, h, rot, fill, op) =>
  `<polygon transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" points="0,${-h} ${w},0 0,${h} ${-w},0" fill="${fill}" opacity="${op}"/>`;

const glowFilter = (id, sd) =>
  `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;

function svg(body, defs, align) {
  return `<svg class="art" viewBox="0 0 1600 900" preserveAspectRatio="${align} slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>${defs}</defs>${body}</svg>`;
}

// ── The Diamond Verse: a great faceted gem inside a rift gate, over a glowing lattice floor ──
function diamondverse(p, align) {
  const r = rng(7);
  const cx = 1150;
  let lattice = '';
  for (let i = -12; i <= 12; i++) lattice += `<line x1="${cx}" y1="600" x2="${cx + i * 140}" y2="900"/>`;
  [640, 690, 760, 850].forEach(y => (lattice += `<line x1="0" y1="${y}" x2="1600" y2="${y}"/>`));
  let shards = '';
  for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2, d = 330 + r() * 260;
    shards += rhombus(cx + Math.cos(a) * d, 440 + Math.sin(a) * d * 0.6, 6 + r() * 10, 14 + r() * 22, r() * 60 - 30, r() > 0.5 ? '#9ff8ff' : '#d9a8ff', f(0.35 + r() * 0.5));
  }
  const defs = `
    <linearGradient id="${p}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#07041c"/><stop offset=".5" stop-color="#1a0c4c"/><stop offset="1" stop-color="#0a1d55"/></linearGradient>
    <radialGradient id="${p}glow"><stop offset="0" stop-color="#7cf3ff" stop-opacity=".55"/><stop offset=".45" stop-color="#8f7bff" stop-opacity=".22"/><stop offset="1" stop-color="#8f7bff" stop-opacity="0"/></radialGradient>
    <linearGradient id="${p}gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6fdff"/><stop offset=".3" stop-color="#7cf3ff"/><stop offset=".65" stop-color="#9b82ff"/><stop offset="1" stop-color="#ff7ad9"/></linearGradient>
    <linearGradient id="${p}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cf3ff" stop-opacity="0"/><stop offset="1" stop-color="#7cf3ff" stop-opacity=".35"/></linearGradient>
    ${glowFilter(`${p}blur`, 18)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    ${stars(r, 140, { op: 0.7 })}
    <circle cx="${cx}" cy="450" r="520" fill="url(#${p}glow)"/>
    <g stroke="url(#${p}floor)" stroke-width="1.5" opacity=".8">${lattice}</g>
    <circle cx="${cx}" cy="450" r="330" fill="none" stroke="#7cf3ff" stroke-width="6" opacity=".5" filter="url(#${p}blur)"/>
    <circle cx="${cx}" cy="450" r="330" fill="none" stroke="#bffaff" stroke-width="2" opacity=".55"/>
    <ellipse cx="${cx}" cy="460" rx="430" ry="110" fill="none" stroke="#ff7ad9" stroke-width="2" opacity=".45" transform="rotate(-14 ${cx} 460)"/>
    ${shards}
    <g transform="translate(${cx} 0)">
      <polygon points="-110,300 110,300 190,400 -190,400" fill="url(#${p}gem)"/>
      <polygon points="-190,400 190,400 0,690" fill="url(#${p}gem)" opacity=".92"/>
      <polygon points="-110,300 -50,400 -190,400" fill="#fff" opacity=".28"/>
      <polygon points="0,300 -50,400 50,400" fill="#fff" opacity=".4"/>
      <polygon points="110,300 50,400 190,400" fill="#fff" opacity=".12"/>
      <polygon points="-50,400 50,400 0,690" fill="#fff" opacity=".22"/>
      <polygon points="50,400 190,400 0,690" fill="#3a1a7a" opacity=".3"/>
      <g fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linejoin="round">
        <polygon points="-110,300 110,300 190,400 0,690 -190,400"/>
        <path d="M-190 400h380M-110 300l60 100 50-100 50 100 60-100M-50 400 0 690 50 400M-120 400 0 690 120 400"/>
      </g>
    </g>
    ${sparkle(cx - 120, 300, 1.4)}${sparkle(cx + 205, 395, 0.9)}${sparkle(cx + 40, 640, 0.7, '#9ff8ff')}
    ${sparkle(760, 210, 0.5, '#ff9be4', 0.7)}${sparkle(1480, 180, 0.6, '#9ff8ff', 0.7)}`;
  return svg(body, defs, align);
}

// ── Echo Life: a sunset over still water, echo ripples, and a family tree drawn in the stars ──
function echolife(p, align) {
  const r = rng(21);
  const cx = 1150, hy = 640;
  let ripples = '';
  for (let i = 1; i <= 9; i++) {
    const rx = 70 + i * 85;
    ripples += `<ellipse cx="${cx}" cy="${hy + 70}" rx="${rx}" ry="${f(rx * 0.11)}" fill="none" stroke="#ffd9b0" stroke-width="${f(2.6 - i * 0.2)}" opacity="${f(0.7 - i * 0.065)}"/>`;
  }
  let shine = '';
  for (let i = 0; i < 9; i++) {
    const y = hy + 12 + i * 18, w = 150 - i * 12 + r() * 30;
    shine += `<rect x="${f(cx - w / 2)}" y="${y}" width="${f(w)}" height="4" rx="2" fill="#ffd39a" opacity="${f(0.55 - i * 0.05)}"/>`;
  }
  const N = { gg1: [930, 110], gg2: [1080, 110], gg3: [1220, 110], gg4: [1370, 110], p1: [1005, 205], p2: [1295, 205], au: [850, 205], un: [1450, 205], me: [cx, 300], c1: [905, 300], c2: [1400, 300] };
  const E = [['gg1', 'p1'], ['gg2', 'p1'], ['gg3', 'p2'], ['gg4', 'p2'], ['p1', 'me'], ['p2', 'me'], ['gg1', 'au'], ['gg2', 'au'], ['gg3', 'un'], ['gg4', 'un'], ['au', 'c1'], ['un', 'c2']];
  const tree =
    E.map(([a, b]) => `<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}"/>`).join('');
  const nodes = Object.entries(N)
    .map(([k, [x, y]]) => `<circle cx="${x}" cy="${y}" r="${k === 'me' ? 11 : 7}" fill="#fff4e4"/>`)
    .join('');
  const defs = `
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a2c"/><stop offset=".38" stop-color="#4a1d5c"/><stop offset=".72" stop-color="#b8466f"/><stop offset="1" stop-color="#ffa56c"/></linearGradient>
    <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b2a55"/><stop offset=".4" stop-color="#2f1236"/><stop offset="1" stop-color="#0f0613"/></linearGradient>
    <radialGradient id="${p}sun"><stop offset="0" stop-color="#fff4d2"/><stop offset=".55" stop-color="#ffbe72"/><stop offset="1" stop-color="#ff7a59"/></radialGradient>
    <radialGradient id="${p}halo"><stop offset="0" stop-color="#ffcf8f" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a59" stop-opacity="0"/></radialGradient>
    <clipPath id="${p}clip"><rect width="1600" height="${hy}"/></clipPath>
    ${glowFilter(`${p}blur`, 6)}`;
  const body = `
    <rect width="1600" height="${hy}" fill="url(#${p}sky)"/>
    ${stars(r, 70, { h: 380, max: 1.4, op: 0.6 })}
    <circle cx="${cx}" cy="${hy - 30}" r="420" fill="url(#${p}halo)"/>
    <g clip-path="url(#${p}clip)"><circle cx="${cx}" cy="${hy - 20}" r="150" fill="url(#${p}sun)"/></g>
    <path d="M0 ${hy} C 160 575 330 590 470 ${hy - 18} S 680 600 800 ${hy} Z" fill="#2a0f33" opacity=".85"/>
    <path d="M1380 ${hy} C 1450 600 1530 590 1600 600 V ${hy} Z" fill="#2a0f33" opacity=".85"/>
    <rect y="${hy}" width="1600" height="${900 - hy}" fill="url(#${p}sea)"/>
    ${shine}
    ${ripples}
    <g stroke="#ffe6c7" stroke-width="2" opacity=".5">${tree}</g>
    <g filter="url(#${p}blur)" opacity=".9">${nodes}</g>
    <g>${nodes}</g>`;
  return svg(body, defs, align);
}

// ── Lumina: a grid of tiles with light flowing along three coloured paths ──
function lumina(p, align) {
  const r = rng(5);
  const gx = i => 790 + i * 120, gy = j => 210 + j * 120;
  let grid = '';
  for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) grid += `<rect x="${gx(i) - 46}" y="${gy(j) - 46}" width="92" height="92" rx="18" fill="#0d2440" stroke="#1d4470" stroke-width="2" opacity=".75"/>`;
  const paths = [
    { c: '#5ef2ff', pts: [[0, 2], [1, 2], [2, 2], [2, 1], [3, 1], [4, 1], [4, 0], [5, 0]] },
    { c: '#ff5ed2', pts: [[2, 2], [2, 3], [3, 3], [4, 3], [4, 4], [5, 4], [6, 4]] },
    { c: '#ffd35e', pts: [[4, 1], [5, 1], [5, 2], [6, 2], [6, 3]] },
    { c: '#7dff9e', pts: [[2, 3], [1, 3], [1, 4], [0, 4]] },
  ];
  const line = (pts, c, w, extra = '') =>
    `<polyline points="${pts.map(([i, j]) => `${gx(i)},${gy(j)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const glow = paths.map(q => line(q.pts, q.c, 26, `filter="url(#${p}blur)" opacity=".85"`)).join('');
  const core = paths.map(q => line(q.pts, q.c, 9)).join('') + paths.map(q => line(q.pts, '#fff', 3, 'opacity=".8"')).join('');
  const dots = paths
    .flatMap(q => q.pts.map(([i, j]) => `<circle cx="${gx(i)}" cy="${gy(j)}" r="13" fill="${q.c}"/><circle cx="${gx(i)}" cy="${gy(j)}" r="5" fill="#fff"/>`))
    .join('');
  let motes = '';
  for (let i = 0; i < 40; i++) motes += `<circle cx="${f(650 + r() * 950)}" cy="${f(r() * 900)}" r="${f(1 + r() * 3)}" fill="${['#5ef2ff', '#ff5ed2', '#ffd35e'][i % 3]}" opacity="${f(0.2 + r() * 0.5)}"/>`;
  const defs = `
    <radialGradient id="${p}bg" cx=".72" cy=".5" r=".75"><stop offset="0" stop-color="#0d2d52"/><stop offset=".55" stop-color="#051326"/><stop offset="1" stop-color="#02060e"/></radialGradient>
    <radialGradient id="${p}src"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#9ff8ff"/><stop offset="1" stop-color="#5ef2ff" stop-opacity="0"/></radialGradient>
    ${glowFilter(`${p}blur`, 12)}
    ${glowFilter(`${p}big`, 60)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    <circle cx="980" cy="330" r="190" fill="#5ef2ff" opacity=".18" filter="url(#${p}big)"/>
    <circle cx="1340" cy="640" r="210" fill="#ff5ed2" opacity=".16" filter="url(#${p}big)"/>
    ${grid}
    ${motes}
    ${glow}${core}${dots}
    <circle cx="${gx(0)}" cy="${gy(2)}" r="90" fill="url(#${p}src)"/>
    <circle cx="${gx(0)}" cy="${gy(2)}" r="26" fill="#fff"/>
    ${sparkle(gx(0), gy(2), 1.6, '#fff', 0.95)}`;
  return svg(body, defs, align);
}

// ── Chroma Chisel: a framed pixel-art heart, its pixels chipping off into a chisel ──
function chromachisel(p, align) {
  const r = rng(11);
  const C = { R: '#ff4b5f', K: '#ff7ec3', O: '#ff9634', Y: '#ffd23c', G: '#25b862', S: '#58c1ff', P: '#9254f2' };
  const rows = ['.RR.KK.', 'RRRKKKK', 'RRYYKKP', 'ORYYSPP', '.OGGSP.', '..GGS..', '...G...'];
  const t = 62, x0 = 1150 - (7 * t) / 2, y0 = 460 - (7 * t) / 2;
  // Pixels already chipped away: their spot keeps a faint stain.
  const gone = new Set(['0,1', '1,0', '0,2', '0,3', '1,4', '2,5', '3,6']);
  let tiles = '', stains = '';
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.') return;
    const px = x0 + x * t, py = y0 + y * t;
    if (gone.has(`${x},${y}`)) {
      stains += `<rect x="${px + 8}" y="${py + 8}" width="${t - 16}" height="${t - 16}" rx="8" fill="${C[ch]}" opacity=".16"/>`;
      return;
    }
    tiles += `<rect x="${px + 4}" y="${py + 4}" width="${t - 8}" height="${t - 8}" rx="13" fill="${C[ch]}"/><rect x="${px + 4}" y="${py + 4}" width="${t - 8}" height="${t - 8}" rx="13" fill="url(#${p}gloss)"/>`;
  }));
  // Chips in flight towards the chisel, with their beams.
  const chisel = { x: 760, y: 690 };
  let flight = '';
  [[0, 2, 'R', 0.35], [1, 4, 'O', 0.6], [0, 3, 'O', 0.82]].forEach(([gx, gy, ch, k]) => {
    const sx = x0 + (gx + 0.5) * t, sy = y0 + (gy + 0.5) * t;
    const x = sx + (chisel.x - sx) * k, y = sy + (chisel.y - sy) * k - Math.sin(k * Math.PI) * 90;
    const s = 50 * (1 - k * 0.45);
    flight += `<line x1="${f(sx)}" y1="${f(sy)}" x2="${chisel.x}" y2="${chisel.y - 40}" stroke="${C[ch]}" stroke-width="5" opacity=".35"/>`;
    flight += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(k * 160)})"><rect x="${f(-s / 2)}" y="${f(-s / 2)}" width="${f(s)}" height="${f(s)}" rx="${f(s * 0.22)}" fill="${C[ch]}"/><rect x="${f(-s / 2)}" y="${f(-s / 2)}" width="${f(s)}" height="${f(s)}" rx="${f(s * 0.22)}" fill="url(#${p}gloss)"/></g>`;
  });
  let confetti = '';
  for (let i = 0; i < 28; i++) {
    const c = Object.values(C)[i % 7], s = 10 + r() * 16;
    confetti += `<rect x="${f(640 + r() * 960)}" y="${f(r() * 900)}" width="${f(s)}" height="${f(s)}" rx="4" fill="${c}" opacity="${f(0.12 + r() * 0.3)}" transform="rotate(${f(r() * 60 - 30)} ${f(1100)} ${f(450)})"/>`;
  }
  const defs = `
    <radialGradient id="${p}bg" cx=".72" cy=".5" r=".8"><stop offset="0" stop-color="#4a1d5e"/><stop offset=".55" stop-color="#1a0f2e"/><stop offset="1" stop-color="#0b0616"/></radialGradient>
    <linearGradient id="${p}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dc8f"/><stop offset=".35" stop-color="#c9933a"/><stop offset=".65" stop-color="#f3d27d"/><stop offset="1" stop-color="#a8701f"/></linearGradient>
    <linearGradient id="${p}gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
    <linearGradient id="${p}tool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc2e3"/><stop offset=".5" stop-color="#ff7ec3"/><stop offset="1" stop-color="#c4508e"/></linearGradient>
    ${glowFilter(`${p}blur`, 14)}
    ${glowFilter(`${p}big`, 60)}`;
  const frame = 7 * t + 120;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    <circle cx="1000" cy="300" r="220" fill="#ff7ec3" opacity=".2" filter="url(#${p}big)"/>
    <circle cx="1380" cy="660" r="220" fill="#ffd23c" opacity=".14" filter="url(#${p}big)"/>
    ${confetti}
    <rect x="${1150 - frame / 2}" y="${460 - frame / 2 + 16}" width="${frame}" height="${frame}" rx="40" fill="#000" opacity=".45" filter="url(#${p}blur)"/>
    <rect x="${1150 - frame / 2}" y="${460 - frame / 2}" width="${frame}" height="${frame}" rx="40" fill="url(#${p}gold)"/>
    <rect x="${1150 - frame / 2 + 30}" y="${460 - frame / 2 + 30}" width="${frame - 60}" height="${frame - 60}" rx="16" fill="#f6efe1"/>
    ${stains}${tiles}
    ${flight}
    <g transform="translate(${chisel.x} ${chisel.y})">
      <circle r="78" fill="#000" opacity=".35"/>
      <circle r="78" fill="none" stroke="#ff7ec3" stroke-width="7" stroke-dasharray="300 600" transform="rotate(-90)" stroke-linecap="round"/>
      <rect x="-50" y="-50" width="100" height="100" rx="30" fill="url(#${p}tool)"/>
      <ellipse cx="-8" cy="-28" rx="38" ry="16" fill="#fff" opacity=".35"/>
      <text y="18" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-weight="900" font-size="52" fill="#fff" stroke="#5a1d40" stroke-width="3" paint-order="stroke">12</text>
    </g>
    ${sparkle(1395, 175, 1.3, '#fff6d8', 0.95)}${sparkle(905, 250, 0.8, '#fff', 0.8)}${sparkle(1440, 760, 0.7, '#ffd23c', 0.8)}`;
  return svg(body, defs, align);
}

// ── DoggyDoku: a park board of coloured yards, dogs settling into their spots ──
function doggydoku(p, align) {
  const r = rng(17);
  const Y = { A: '#ff9ccf', B: '#ffe27a', C: '#9ff0c6', D: '#9fd8ff', E: '#c9a8ff', F: '#ffbe93' };
  const rows = ['AABBBC', 'AABBCC', 'DAEBCC', 'DDEECC', 'DEEFFF', 'DDEFFF'];
  const n = 6, t = 92, x0 = 1150 - (n * t) / 2, y0 = 450 - (n * t) / 2;
  // Dogs placed so far (one per row, column and yard, none touching), and squares blanked out.
  const dogs = [[1, 0, 0], [3, 1, 1], [0, 3, 2], [2, 4, 3]];
  const blanks = ['0,0', '2,0', '0,1', '1,1', '2,1', '4,1', '1,2', '2,2', '3,2', '0,4', '1,4', '3,4', '1,3', '1,5', '3,0', '4,0', '2,3', '3,3', '0,2', '4,2', '0,5'];
  let cells = '', marks = '';
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    const px = x0 + x * t, py = y0 + y * t;
    cells += `<rect x="${px + 3}" y="${py + 3}" width="${t - 6}" height="${t - 6}" rx="12" fill="${Y[ch]}"/><rect x="${px + 3}" y="${py + 3}" width="${t - 6}" height="${t - 6}" rx="12" fill="url(#${p}gloss)"/>`;
    if (blanks.includes(`${x},${y}`)) {
      const c = px + t / 2, d = 13;
      marks += `<path d="M${c - d} ${py + t / 2 - d}l${2 * d} ${2 * d}M${c + d} ${py + t / 2 - d}l${-2 * d} ${2 * d}" />`;
    }
  }));
  const BREEDS = [
    { fur: '#c98a4b', ear: '#6e4122', muzzle: '#f7efe2' },
    { fur: '#e8873a', ear: '#e8873a', muzzle: '#fbeedd', point: true },
    { fur: '#f5f2ec', ear: '#2b2b2f', muzzle: '#ffffff', spots: true },
    { fur: '#dcbc8c', ear: '#3a2e2a', muzzle: '#3a2e2a' },
    { fur: '#e6ad57', ear: '#c78b38', muzzle: '#f3d39a' },
  ];
  const dog = (cx, cy, s, b, rot = 0) => {
    const B = BREEDS[b];
    const ears = B.point
      ? `<path d="M-30-14L-24-46-6-28zM30-14L24-46 6-28z" fill="${B.ear}"/><path d="M-25-20L-22-38-12-28zM25-20L22-38 12-28z" fill="#fbeedd"/>`
      : `<ellipse cx="-31" cy="-4" rx="12" ry="24" fill="${B.ear}" transform="rotate(18 -31 -4)"/><ellipse cx="31" cy="-4" rx="12" ry="24" fill="${B.ear}" transform="rotate(-18 31 -4)"/>`;
    const spots = B.spots ? '<circle cx="-14" cy="-20" r="5" fill="#2b2b2f"/><circle cx="17" cy="-12" r="4" fill="#2b2b2f"/>' : '';
    return `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${rot}) scale(${s})">
      <ellipse cy="36" rx="30" ry="7" fill="#000" opacity=".18"/>
      ${ears}<circle r="31" fill="${B.fur}"/>${spots}
      <ellipse cy="12" rx="17" ry="13" fill="${B.muzzle}"/>
      <circle cx="-11" cy="-5" r="4.6" fill="#2a1a16"/><circle cx="11" cy="-5" r="4.6" fill="#2a1a16"/>
      <circle cx="-9.5" cy="-6.6" r="1.6" fill="#fff"/><circle cx="12.5" cy="-6.6" r="1.6" fill="#fff"/>
      <ellipse cy="6" rx="6" ry="4.4" fill="#2a1a16"/>
      <path d="M-7 14q7 6 14 0" fill="none" stroke="#2a1a16" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-3 16q3 9 6 0" fill="#ff7a8a"/>
      <circle cx="-20" cy="10" r="5" fill="#ff8fb0" opacity=".45"/><circle cx="20" cy="10" r="5" fill="#ff8fb0" opacity=".45"/>
    </g>`;
  };
  let pack = '';
  dogs.forEach(([x, y, b]) => (pack += dog(x0 + (x + 0.5) * t, y0 + (y + 0.5) * t + 2, 1.15, b)));
  // One more dog bounding in towards its spot, with a tennis ball.
  const land = { x: x0 + 5.5 * t, y: y0 + 2.5 * t };
  const jumper = { x: 700, y: 690 };
  const arc = `<path d="M${jumper.x} ${jumper.y}Q${f((jumper.x + land.x) / 2 - 80)} ${f(land.y - 420)} ${f(land.x)} ${f(land.y)}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" opacity=".55"/>`;
  const ring = `<circle cx="${f(land.x)}" cy="${f(land.y)}" r="38" fill="none" stroke="#fff" stroke-width="5" opacity=".75" stroke-dasharray="14 10"/>`;
  const ball = `<g transform="translate(${jumper.x + 74} ${jumper.y - 58})"><circle r="22" fill="#d7f25a"/><path d="M-20-8q14 10 0 26M20 8q-14-10 0-26" fill="none" stroke="#fff" stroke-width="3.5" opacity=".9"/></g>`;
  let paws = '';
  for (let i = 0; i < 9; i++) {
    const x = 120 + i * 62 + r() * 10, y = 820 - i * 22 + (i % 2 ? 18 : -18), op = f(0.08 + i * 0.03);
    paws += `<g transform="translate(${f(x)} ${f(y)}) rotate(${70 - i * 3})" fill="#fff" opacity="${op}"><ellipse cy="8" rx="11" ry="9"/><circle cx="-11" cy="-6" r="4.5"/><circle cx="-4" cy="-12" r="4.5"/><circle cx="4" cy="-12" r="4.5"/><circle cx="11" cy="-6" r="4.5"/></g>`;
  }
  let confetti = '';
  for (let i = 0; i < 26; i++) {
    const c = Object.values(Y)[i % 6], s = 8 + r() * 14;
    confetti += `<rect x="${f(620 + r() * 980)}" y="${f(r() * 900)}" width="${f(s)}" height="${f(s)}" rx="4" fill="${c}" opacity="${f(0.1 + r() * 0.25)}" transform="rotate(${f(r() * 60 - 30)} 1100 450)"/>`;
  }
  const board = n * t + 56;
  const defs = `
    <radialGradient id="${p}bg" cx=".72" cy=".5" r=".8"><stop offset="0" stop-color="#4a1d5e"/><stop offset=".55" stop-color="#1b1430"/><stop offset="1" stop-color="#0b0616"/></radialGradient>
    <linearGradient id="${p}gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
    ${glowFilter(`${p}blur`, 14)}
    ${glowFilter(`${p}big`, 60)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    <circle cx="980" cy="280" r="230" fill="#ff7ec3" opacity=".2" filter="url(#${p}big)"/>
    <circle cx="1400" cy="680" r="220" fill="#ffd23c" opacity=".13" filter="url(#${p}big)"/>
    <circle cx="1460" cy="130" r="44" fill="#fff6d8" opacity=".9"/><circle cx="1478" cy="118" r="40" fill="#2c1a3e"/>
    ${confetti}${paws}
    <rect x="${1150 - board / 2}" y="${450 - board / 2 + 16}" width="${board}" height="${board}" rx="40" fill="#000" opacity=".45" filter="url(#${p}blur)"/>
    <rect x="${1150 - board / 2}" y="${450 - board / 2}" width="${board}" height="${board}" rx="40" fill="#1a0f2a" stroke="#ff7ec3" stroke-opacity=".35" stroke-width="4"/>
    ${cells}
    <g stroke="#2a0f24" stroke-width="6" stroke-linecap="round" opacity=".38">${marks}</g>
    ${pack}${ring}${arc}
    ${dog(jumper.x, jumper.y, 1.6, 4, -14)}${ball}
    ${sparkle(1395, 210, 1.2, '#fff6d8', 0.95)}${sparkle(880, 230, 0.8, '#fff', 0.8)}${sparkle(1470, 770, 0.7, '#ffd23c', 0.8)}`;
  return svg(body, defs, align);
}

// ── Corrupted Worlds: a cracked red planet, glitching apart ──
function corrupted(p, align) {
  const r = rng(13);
  const cx = 1150, cy = 450, R = 250;
  const crack = (pts, w) => `<polyline points="${pts.map(([x, y]) => `${cx + x},${cy + y}`).join(' ')}" fill="none" stroke="#ff3b5c" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const cracks = [
    [[[-240, -60], [-150, -40], [-90, -90], [-20, -60], [40, -120], [110, -100], [200, -170]], 5],
    [[[-20, -60], [10, 10], [-40, 80], [10, 150], [-10, 240]], 4],
    [[[10, 10], [90, 30], [150, 100], [240, 80]], 4],
    [[[-150, -40], [-170, 40], [-230, 90]], 3],
    [[[90, 30], [100, -30], [170, -40]], 3],
    [[[-40, 80], [-120, 130], [-150, 200]], 3],
  ];
  const crackSvg = cracks.map(([pts, w]) => crack(pts, w)).join('');
  let glitch = '';
  for (let i = 0; i < 22; i++) {
    const y = f(r() * 900), h = f(2 + r() * 16), x = f(r() * 1300), w = f(120 + r() * 600);
    glitch += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${i % 2 ? '#ff2d55' : '#2de2ff'}" opacity="${f(0.06 + r() * 0.16)}"/>`;
  }
  let debris = '';
  for (let i = 0; i < 14; i++) {
    const a = -0.9 + r() * 1.8, d = R + 30 + r() * 220;
    debris += rhombus(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 5 + r() * 12, 8 + r() * 18, r() * 90, i % 3 ? '#3a0a14' : '#ff3b5c', f(0.5 + r() * 0.5));
  }
  const defs = `
    <radialGradient id="${p}bg" cx=".72" cy=".5" r=".7"><stop offset="0" stop-color="#3d0712"/><stop offset=".5" stop-color="#14030a"/><stop offset="1" stop-color="#050104"/></radialGradient>
    <radialGradient id="${p}planet" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#6e1222"/><stop offset=".55" stop-color="#22050c"/><stop offset="1" stop-color="#080103"/></radialGradient>
    <clipPath id="${p}clip"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>
    <pattern id="${p}scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#fff" opacity=".05"/></pattern>
    ${glowFilter(`${p}blur`, 10)}
    ${glowFilter(`${p}big`, 40)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    ${stars(r, 60, { max: 1.3, op: 0.45, color: '#ffb3c0' })}
    <circle cx="${cx}" cy="${cy}" r="${R + 30}" fill="#ff2d55" opacity=".35" filter="url(#${p}big)"/>
    <circle cx="${cx + 10}" cy="${cy}" r="${R}" fill="none" stroke="#2de2ff" stroke-width="3" opacity=".35"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${p}planet)"/>
    <g clip-path="url(#${p}clip)"><g filter="url(#${p}blur)" opacity=".9">${crackSvg}</g>${crackSvg}</g>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ff3b5c" stroke-width="3" opacity=".7"/>
    ${debris}
    ${glitch}
    <rect width="1600" height="900" fill="url(#${p}scan)"/>`;
  return svg(body, defs, align);
}

// ── Eidolon Front: a golden halo and sigil between temple columns ──
function eidolon(p, align) {
  const r = rng(9);
  const cx = 1150, cy = 400;
  let rays = '';
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, b = a + 0.05;
    rays += `<polygon points="${cx},${cy} ${f(cx + Math.cos(a) * 900)},${f(cy + Math.sin(a) * 900)} ${f(cx + Math.cos(b) * 900)},${f(cy + Math.sin(b) * 900)}"/>`;
  }
  const sq = (rad, rot) => {
    const pts = [0, 1, 2, 3].map(k => {
      const a = rot + (k * Math.PI) / 2;
      return `${f(cx + Math.cos(a) * rad)},${f(cy + Math.sin(a) * rad)}`;
    });
    return `<polygon points="${pts.join(' ')}"/>`;
  };
  let studs = '';
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    studs += `<circle cx="${f(cx + Math.cos(a) * 190)}" cy="${f(cy + Math.sin(a) * 190)}" r="7" fill="#ffd77a"/>`;
  }
  const column = (x, w, top, op) => `
    <g opacity="${op}">
      <rect x="${x - w * 0.62}" y="${top}" width="${w * 1.24}" height="26" rx="4" fill="#0b1029"/>
      <rect x="${x - w / 2}" y="${top + 26}" width="${w}" height="${740 - top - 26}" fill="#0b1029"/>
      <path d="M${x - w / 4} ${top + 30}V740M${x} ${top + 30}V740M${x + w / 4} ${top + 30}V740" stroke="#1d2650" stroke-width="3"/>
      <rect x="${x - w * 0.62}" y="740" width="${w * 1.24}" height="24" rx="4" fill="#0b1029"/>
      <rect x="${x - w / 2}" y="${top + 26}" width="2.5" height="${740 - top - 26}" fill="#ffd77a" opacity=".35"/>
    </g>`;
  let embers = '';
  for (let i = 0; i < 46; i++) embers += `<circle cx="${f(650 + r() * 950)}" cy="${f(200 + r() * 650)}" r="${f(1 + r() * 2.6)}" fill="#ffcf6b" opacity="${f(0.2 + r() * 0.7)}"/>`;
  const defs = `
    <linearGradient id="${p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050816"/><stop offset=".6" stop-color="#121b46"/><stop offset="1" stop-color="#2a1b3d"/></linearGradient>
    <radialGradient id="${p}halo"><stop offset="0" stop-color="#fff1c4"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".85"/><stop offset=".7" stop-color="#f5a84a" stop-opacity=".25"/><stop offset="1" stop-color="#f5a84a" stop-opacity="0"/></radialGradient>
    ${glowFilter(`${p}blur`, 8)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    ${stars(r, 90, { h: 500, max: 1.4, op: 0.6 })}
    <g fill="#ffd77a" opacity=".07">${rays}</g>
    <circle cx="${cx}" cy="${cy}" r="330" fill="url(#${p}halo)"/>
    <g fill="none" stroke="#ffd77a" stroke-width="2.5">
      <circle cx="${cx}" cy="${cy}" r="190" opacity=".7"/>
      <circle cx="${cx}" cy="${cy}" r="225" opacity=".35" stroke-dasharray="4 12"/>
      <g opacity=".55">${sq(160, Math.PI / 4)}${sq(160, 0)}</g>
    </g>
    ${studs}
    ${column(800, 92, 260, 1)}${column(1500, 92, 260, 1)}${column(930, 64, 380, 0.85)}${column(1370, 64, 380, 0.85)}
    <rect y="764" width="1600" height="136" fill="#070a1c"/>
    <rect y="764" width="1600" height="3" fill="#ffd77a" opacity=".25"/>
    ${embers}`;
  return svg(body, defs, align);
}


// ── Diamond Club Solitaire: emerald-cut cards with faceted gem pips, fanned over midnight velvet ──
function solitaire(p, align) {
  const r = rng(17);
  // Diamond tufting on the velvet table.
  let tufts = '';
  for (let y = -60; y < 960; y += 90) for (let x = -60; x < 1680; x += 90) {
    const ox = (Math.floor(y / 90) % 2) * 45;
    tufts += `<path d="M${x + ox} ${y}l45 45-45 45-45-45z" fill="none" stroke="#bfe3ff" stroke-opacity=".05" stroke-width="2"/><circle cx="${x + ox}" cy="${y}" r="3" fill="#bfe3ff" opacity=".08"/>`;
  }
  // An octagonal "emerald cut" card outline, w×h, with chamfer c.
  const card = (w, h, ch) => `M${ch} 0H${w - ch}L${w} ${ch}V${h - ch}L${w - ch} ${h}H${ch}L0 ${h - ch}V${ch}Z`;
  // A faceted gem pip (four-point diamond with light and dark facets).
  const gem = (x, y, s, c1, c2) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0-30L22 0 0 30-22 0z" fill="${c1}"/>
      <path d="M0-30L22 0H0z" fill="#fff" opacity=".35"/>
      <path d="M0 30L-22 0H0z" fill="${c2}" opacity=".7"/>
      <path d="M0-30L-22 0 0 30 22 0z" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>
    </g>`;
  const suits = [
    ['A', '#ff3b5c', '#8a0b26'], ['K', '#1b1e2e', '#000'], ['Q', '#ff5d7a', '#8a1030'], ['J', '#2a2f45', '#05060a'], ['10', '#ff3b5c', '#8a0b26'],
  ];
  const W = 230, H = 320, CH = 34;
  const cards = suits.map(([rank, c1, c2], i) => {
    const a = -26 + i * 13, red = i % 2 === 0;
    const ink = red ? '#c4122f' : '#1b1e2e';
    return `
      <g transform="translate(1150 700) rotate(${a}) translate(${-W / 2} ${-H - 170})">
        <path d="${card(W, H, CH)}" fill="url(#${p}face)" stroke="#f3d48a" stroke-width="3"/>
        <path d="${card(W - 24, H - 24, CH - 10)}" transform="translate(12 12)" fill="none" stroke="#f3d48a" stroke-opacity=".45" stroke-width="1.5"/>
        <text x="26" y="58" font-family="Georgia, serif" font-weight="700" font-size="44" fill="${ink}">${rank}</text>
        ${gem(W / 2, H / 2, 2.2, c1, c2)}
        ${gem(36, 92, 0.7, c1, c2)}
      </g>`;
  }).join('');
  let sparks = '';
  for (let i = 0; i < 26; i++) {
    const a = r() * Math.PI * 2, d = 300 + r() * 320;
    sparks += sparkle(f(1150 + Math.cos(a) * d), f(400 + Math.sin(a) * d * 0.6), f(0.25 + r() * 0.45), i % 3 ? '#bfe3ff' : '#f3d48a', f(0.4 + r() * 0.5));
  }
  const defs = `
    <radialGradient id="${p}bg" cx=".72" cy=".45" r=".8"><stop offset="0" stop-color="#1a2546"/><stop offset=".55" stop-color="#0b1026"/><stop offset="1" stop-color="#070a14"/></radialGradient>
    <linearGradient id="${p}face" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#eef4ff"/><stop offset="1" stop-color="#d7e6ff"/></linearGradient>
    <radialGradient id="${p}glow"><stop offset="0" stop-color="#bfe3ff" stop-opacity=".35"/><stop offset="1" stop-color="#bfe3ff" stop-opacity="0"/></radialGradient>`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    ${tufts}
    <circle cx="1150" cy="380" r="460" fill="url(#${p}glow)"/>
    <path d="M760 830 L1150 120 L1540 830" fill="none" stroke="#bfe3ff" stroke-opacity=".08" stroke-width="80"/>
    ${cards}
    ${sparks}`;
  return svg(body, defs, align);
}

// ── Digit Dash: a streaking equation, a lightning combo meter and a stopwatch ──
function digitdash(p, align) {
  const r = rng(21);
  let streaks = '';
  for (let i = 0; i < 26; i++) {
    const y = f(r() * 900), x = f(600 + r() * 900), w = f(120 + r() * 420);
    streaks += `<rect x="${x}" y="${y}" width="${w}" height="${f(2 + r() * 5)}" rx="3" fill="${['#ffb03b', '#4ff0ff', '#ff5fa8'][i % 3]}" opacity="${f(0.15 + r() * 0.4)}"/>`;
  }
  const digits = ['7', '×', '8', '=', '56'];
  let eq = '', x = 820;
  digits.forEach((d, i) => {
    const w = d.length > 1 ? 150 : d === '=' || d === '×' ? 70 : 90;
    const c = i === 4 ? '#ffd35e' : i % 2 ? '#4ff0ff' : '#fff';
    eq += `<text x="${x + w / 2}" y="${430 + (i % 2 ? -6 : 0)}" text-anchor="middle" font-family="Sora, system-ui, sans-serif" font-weight="800" font-size="${i === 4 ? 150 : 120}" fill="${c}" ${i === 4 ? `filter="url(#${p}glow)"` : ''}>${d}</text>`;
    x += w + 14;
  });
  const meter = Array.from({ length: 8 }, (_, i) => `<rect x="${850 + i * 66}" y="560" width="54" height="34" rx="9" fill="${i < 6 ? ['#4ff0ff', '#4ff0ff', '#7ab8ff', '#a98bff', '#ff7ad9', '#ffb03b'][i] : '#20234a'}" ${i < 6 ? `opacity="${f(0.55 + i * 0.08)}"` : ''}/>`).join('');
  const defs = `
    <radialGradient id="${p}bg" cx=".7" cy=".45" r=".8"><stop offset="0" stop-color="#2a1a5c"/><stop offset=".55" stop-color="#110a2c"/><stop offset="1" stop-color="#06040f"/></radialGradient>
    <linearGradient id="${p}bolt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset="1" stop-color="#ffb03b"/></linearGradient>
    ${glowFilter(`${p}glow`, 10)}${glowFilter(`${p}big`, 60)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    <circle cx="1150" cy="420" r="300" fill="#ff5fa8" opacity=".14" filter="url(#${p}big)"/>
    <circle cx="1350" cy="250" r="200" fill="#4ff0ff" opacity=".12" filter="url(#${p}big)"/>
    ${streaks}
    <g transform="translate(1390 640)">
      <circle r="120" fill="#0d0b24" stroke="#4ff0ff" stroke-width="10"/>
      <circle r="120" fill="none" stroke="#ffb03b" stroke-width="10" stroke-dasharray="560 800" transform="rotate(-90)" stroke-linecap="round"/>
      <rect x="-18" y="-160" width="36" height="34" rx="8" fill="#4ff0ff"/>
      <line x1="0" y1="0" x2="58" y2="-62" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
      <circle r="12" fill="#fff"/>
    </g>
    ${eq}
    ${meter}
    <text x="850" y="640" font-family="Sora, system-ui, sans-serif" font-weight="800" font-size="40" fill="#ffd35e">COMBO ×6</text>
    <path d="M1010 120 940 300h70l-40 150 130-200h-76l46-130z" fill="url(#${p}bolt)" filter="url(#${p}glow)" opacity=".9"/>
    <path d="M1010 120 940 300h70l-40 150 130-200h-76l46-130z" fill="url(#${p}bolt)"/>
    ${sparkle(1270, 200, 1.1, '#fff', 0.9)}${sparkle(780, 720, 0.7, '#4ff0ff', 0.8)}`;
  return svg(body, defs, align);
}

// ── Problem Pathfinder: a winding trail over hills, with numbered waypoints and a compass ──
function pathfinder(p, align) {
  const r = rng(33);
  const trail = 'M640 860C760 760 900 800 960 700S900 560 1040 520 1240 560 1300 460 1220 330 1330 270';
  const pins = [[960, 700, '1'], [1040, 520, '2'], [1300, 460, '3'], [1330, 270, '★']];
  let trees = '';
  for (let i = 0; i < 22; i++) {
    const x = f(650 + r() * 950), y = f(560 + r() * 300), s = f(0.6 + r() * 0.8);
    trees += `<path transform="translate(${x} ${y}) scale(${s})" d="M0-60 26 0H-26z" fill="#0c3b34" opacity=".9"/>`;
  }
  let stars = '';
  for (let i = 0; i < 40; i++) stars += `<circle cx="${f(600 + r() * 1000)}" cy="${f(r() * 300)}" r="${f(0.8 + r() * 1.8)}" fill="#fff" opacity="${f(0.2 + r() * 0.6)}"/>`;
  const defs = `
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1838"/><stop offset=".55" stop-color="#1d4a6b"/><stop offset="1" stop-color="#f3a35c"/></linearGradient>
    <linearGradient id="${p}h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f7a63"/><stop offset="1" stop-color="#0b3a30"/></linearGradient>
    <linearGradient id="${p}h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2aa37c"/><stop offset="1" stop-color="#0f4e3c"/></linearGradient>
    ${glowFilter(`${p}glow`, 8)}${glowFilter(`${p}big`, 50)}`;
  const pin = ([x, y, t]) => `<g transform="translate(${x} ${y})"><path d="M0 0C-30-40-34-58-34-72a34 34 0 0 1 68 0c0 14-4 32-34 72z" fill="${t === '★' ? '#ffd35e' : '#ff7a59'}" stroke="#fff" stroke-width="4"/><text y="-60" text-anchor="middle" font-family="Sora, system-ui, sans-serif" font-weight="800" font-size="34" fill="#1a1030">${t}</text></g>`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}sky)"/>
    ${stars}
    <circle cx="1250" cy="610" r="150" fill="#ffd35e" opacity=".5" filter="url(#${p}big)"/>
    <path d="M500 620C760 470 960 560 1150 470S1480 420 1600 470V900H500z" fill="url(#${p}h1)"/>
    <path d="M560 760C800 640 1000 720 1200 640S1500 620 1600 660V900H560z" fill="url(#${p}h2)"/>
    ${trees}
    <path d="${trail}" fill="none" stroke="#ffd35e" stroke-width="18" stroke-linecap="round" opacity=".35" filter="url(#${p}glow)"/>
    <path d="${trail}" fill="none" stroke="#fff4d6" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 22"/>
    ${pins.map(pin).join('')}
    <g transform="translate(1460 160)">
      <circle r="78" fill="#0b1838" stroke="#ffd35e" stroke-width="6"/>
      <path d="M0-58 14 0 0 58-14 0z" fill="#ff7a59"/><path d="M0 0 14 0 0 58z" fill="#fff" opacity=".85"/>
      <text y="-86" text-anchor="middle" font-family="Sora, system-ui, sans-serif" font-weight="800" font-size="26" fill="#ffd35e">N</text>
    </g>
    <text x="820" y="300" font-family="Sora, system-ui, sans-serif" font-weight="700" font-size="56" fill="#fff" opacity=".85">? km</text>
    ${sparkle(1330, 200, 0.9, '#fff6d8', 0.9)}`;
  return svg(body, defs, align);
}

// ── Concept Vault: a gem-dialled vault door with formulas in orbit ──
function conceptvault(p, align) {
  const r = rng(44);
  const cx = 1150, cy = 450;
  const glyphs = ['π', '√x', 'x²', 'Σ', '½', 'θ', '∞', 'Δ', 'y=mx+b', '%'];
  let orbit = '';
  glyphs.forEach((g, i) => {
    const a = (i / glyphs.length) * Math.PI * 2 + 0.3, rad = 330 + (i % 2) * 40;
    orbit += `<text x="${f(cx + Math.cos(a) * rad)}" y="${f(cy + Math.sin(a) * rad * 0.82)}" text-anchor="middle" font-family="Sora, system-ui, sans-serif" font-weight="700" font-size="${g.length > 3 ? 34 : 50}" fill="${['#c9a6ff', '#ffd77a', '#7cf3ff'][i % 3]}" opacity="${f(0.55 + r() * 0.4)}">${g}</text>`;
  });
  let bolts = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    bolts += `<circle cx="${f(cx + Math.cos(a) * 222)}" cy="${f(cy + Math.sin(a) * 222)}" r="13" fill="url(#${p}gold)"/>`;
  }
  let ticks = '';
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    ticks += `<line x1="${f(cx + Math.cos(a) * 120)}" y1="${f(cy + Math.sin(a) * 120)}" x2="${f(cx + Math.cos(a) * (i % 3 ? 132 : 142))}" y2="${f(cy + Math.sin(a) * (i % 3 ? 132 : 142))}" stroke="#ffd77a" stroke-width="4" opacity=".8"/>`;
  }
  const defs = `
    <radialGradient id="${p}bg" cx=".72" cy=".5" r=".8"><stop offset="0" stop-color="#3a1f66"/><stop offset=".55" stop-color="#170c33"/><stop offset="1" stop-color="#07040f"/></radialGradient>
    <radialGradient id="${p}door" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#4b3e7a"/><stop offset="1" stop-color="#1b1438"/></radialGradient>
    <linearGradient id="${p}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#e0a83a"/><stop offset="1" stop-color="#8a5a12"/></linearGradient>
    <linearGradient id="${p}gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ff8ff"/><stop offset=".5" stop-color="#b28bff"/><stop offset="1" stop-color="#ff7ad9"/></linearGradient>
    ${glowFilter(`${p}glow`, 12)}${glowFilter(`${p}big`, 70)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    <circle cx="${cx}" cy="${cy}" r="300" fill="#b28bff" opacity=".22" filter="url(#${p}big)"/>
    ${orbit}
    <circle cx="${cx}" cy="${cy + 14}" r="262" fill="#000" opacity=".45" filter="url(#${p}glow)"/>
    <circle cx="${cx}" cy="${cy}" r="262" fill="url(#${p}gold)"/>
    <circle cx="${cx}" cy="${cy}" r="240" fill="url(#${p}door)"/>
    ${bolts}
    <circle cx="${cx}" cy="${cy}" r="150" fill="#120c2a" stroke="url(#${p}gold)" stroke-width="10"/>
    ${ticks}
    <g transform="translate(${cx} ${cy}) rotate(18)">
      ${[0, 1, 2, 3].map(i => `<rect x="-14" y="-108" width="28" height="216" rx="14" fill="url(#${p}gold)" transform="rotate(${i * 45})"/>`).join('')}
    </g>
    <polygon points="${cx - 52},${cy - 26} ${cx - 26},${cy - 58} ${cx + 26},${cy - 58} ${cx + 52},${cy - 26} ${cx},${cy + 54}" fill="url(#${p}gem)" filter="url(#${p}glow)" opacity=".8"/>
    <polygon points="${cx - 52},${cy - 26} ${cx - 26},${cy - 58} ${cx + 26},${cy - 58} ${cx + 52},${cy - 26} ${cx},${cy + 54}" fill="url(#${p}gem)"/>
    <path d="M${cx - 52} ${cy - 26}h104M${cx - 26} ${cy - 58}l-8 32 34 80 34-80-8-32" fill="none" stroke="#1b1438" stroke-opacity=".35" stroke-width="3"/>
    ${sparkle(cx + 210, cy - 250, 1.2, '#fff', 0.95)}${sparkle(cx - 300, cy + 260, 0.7, '#ffd77a', 0.8)}`;
  return svg(body, defs, align);
}

// ── Wordsmith: letters hammered out on a glowing anvil, sparks flying ──
function wordsmith(p, align) {
  const r = rng(55);
  let sparks = '';
  for (let i = 0; i < 60; i++) {
    const a = -Math.PI / 2 + (r() - 0.5) * 2.4, d = 60 + r() * 360;
    const x1 = 1150 + Math.cos(a) * 30, y1 = 430 + Math.sin(a) * 30;
    sparks += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(1150 + Math.cos(a) * d)}" y2="${f(430 + Math.sin(a) * d)}" stroke="${['#ffd35e', '#ff9f43', '#fff3c4'][i % 3]}" stroke-width="${f(1.5 + r() * 3)}" stroke-linecap="round" opacity="${f(0.3 + r() * 0.6)}"/>`;
  }
  const tiles = 'WORD'.split('').map((ch, i) => {
    const x = 930 + i * 112, y = 330 + (i % 2) * -14;
    return `<g transform="translate(${x} ${y}) rotate(${(i - 1.5) * 4})"><rect x="-46" y="-52" width="92" height="104" rx="16" fill="url(#${p}tile)" stroke="#7a3d0c" stroke-width="4"/><text y="30" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="78" fill="#3a1d05">${ch}</text></g>`;
  }).join('');
  const defs = `
    <radialGradient id="${p}bg" cx=".72" cy=".55" r=".8"><stop offset="0" stop-color="#5a2410"/><stop offset=".55" stop-color="#1f0d08"/><stop offset="1" stop-color="#0a0504"/></radialGradient>
    <linearGradient id="${p}anvil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f6478"/><stop offset="1" stop-color="#22242f"/></linearGradient>
    <linearGradient id="${p}tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c9"/><stop offset="1" stop-color="#f0b45a"/></linearGradient>
    <linearGradient id="${p}hot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5a1f" stop-opacity="0"/><stop offset=".5" stop-color="#ffb347"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></linearGradient>
    ${glowFilter(`${p}glow`, 14)}${glowFilter(`${p}big`, 70)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    <circle cx="1150" cy="460" r="320" fill="#ff7a1f" opacity=".26" filter="url(#${p}big)"/>
    ${sparks}
    <path d="M860 470h560c0 40-60 70-150 74l-30 96h90v60H770v-60h90l-30-96c-60-8-100-30-110-60z" fill="#000" opacity=".4" filter="url(#${p}glow)"/>
    <path d="M860 450h560c0 40-60 70-150 74l-30 96h90v60H770v-60h90l-30-96c-60-8-100-30-110-60 40-14 110-14 140-14z" fill="url(#${p}anvil)"/>
    <rect x="880" y="446" width="520" height="14" rx="7" fill="url(#${p}hot)" filter="url(#${p}glow)"/>
    ${tiles}
    <g transform="translate(1420 230) rotate(32)">
      <rect x="-16" y="0" width="32" height="250" rx="12" fill="#8a5a2b"/>
      <rect x="-80" y="-46" width="160" height="80" rx="16" fill="url(#${p}anvil)"/>
    </g>
    ${sparkle(1300, 170, 1.1, '#fff3c4', 0.95)}${sparkle(840, 230, 0.7, '#ffd35e', 0.8)}`;
  return svg(body, defs, align);
}

// ── We the Players: the Capitol dome under a field of stars, with a quill and the Constitution ──
function wetheplayers(p, align) {
  const r = rng(66);
  let stars = '';
  for (let i = 0; i < 30; i++) stars += sparkle(f(650 + r() * 950), f(40 + r() * 330), f(0.2 + r() * 0.35), '#fff7e0', f(0.4 + r() * 0.5));
  let stripes = '';
  for (let i = 0; i < 7; i++) stripes += `<rect x="600" y="${560 + i * 50}" width="1000" height="25" fill="#b2203a" opacity="${f(0.2 + i * 0.03)}"/>`;
  let cols = '';
  for (let i = 0; i < 9; i++) cols += `<rect x="${1010 + i * 32}" y="455" width="14" height="110" rx="4" fill="#f4ead6"/>`;
  let wing = '';
  for (let i = 0; i < 7; i++) wing += `<rect x="${830 + i * 24}" y="530" width="10" height="70" fill="#e9dcc2"/><rect x="${1340 + i * 24}" y="530" width="10" height="70" fill="#e9dcc2"/>`;
  const defs = `
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1840"/><stop offset=".7" stop-color="#1c2f6b"/><stop offset="1" stop-color="#3b2a5a"/></linearGradient>
    <linearGradient id="${p}dome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9ccb0"/><stop offset=".45" stop-color="#fffaf0"/><stop offset="1" stop-color="#c7b894"/></linearGradient>
    <linearGradient id="${p}paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e7c1"/><stop offset="1" stop-color="#d8bf86"/></linearGradient>
    ${glowFilter(`${p}glow`, 10)}${glowFilter(`${p}big`, 70)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}sky)"/>
    ${stars}
    <circle cx="1150" cy="360" r="260" fill="#ffd9a0" opacity=".2" filter="url(#${p}big)"/>
    ${stripes}
    <rect x="800" y="590" width="700" height="30" fill="#e9dcc2"/>
    ${wing}
    <rect x="810" y="520" width="200" height="16" fill="#f4ead6"/><rect x="1320" y="520" width="200" height="16" fill="#f4ead6"/>
    <rect x="990" y="560" width="320" height="40" fill="#f4ead6"/>
    ${cols}
    <rect x="995" y="440" width="310" height="20" fill="#fffaf0"/>
    <path d="M1030 440c0-150 55-230 120-240 65 10 120 90 120 240z" fill="url(#${p}dome)"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${1060 + i * 45} 440c4-90 30-160 ${90 - i * 45} -200" fill="none" stroke="#bfae88" stroke-width="3" opacity=".7"/>`).join('')}
    <rect x="1128" y="170" width="44" height="40" rx="6" fill="#fffaf0"/>
    <path d="M1150 100l14 40h-28z" fill="#fffaf0"/>
    <circle cx="1150" cy="96" r="10" fill="#ffd35e" filter="url(#${p}glow)"/>
    <g transform="translate(1440 700) rotate(-8)">
      <rect x="-110" y="-150" width="220" height="280" rx="10" fill="url(#${p}paper)"/>
      <text y="-92" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="44" fill="#3a2a10">We the</text>
      <text y="-46" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="44" fill="#3a2a10">People</text>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="-80" y="${-14 + i * 24}" width="${160 - (i % 2) * 40}" height="6" rx="3" fill="#8a6a3a" opacity=".5"/>`).join('')}
    </g>
    <path d="M1560 520c-40 60-90 130-150 200l-10 30 24-18c60-70 110-140 136-212z" fill="#f4ead6"/>
    ${sparkle(1300, 130, 1, '#fff', 0.95)}`;
  return svg(body, defs, align);
}

// ── Warrior Legacy: a lone bearer facing a low sun over a field of broken shields, with the Mantle glowing on a raised forearm ──
function warriorlegacy(p, align) {
  const r = rng(23);
  const cx = 1150;
  let field = '';
  for (let i = 0; i < 34; i++) {
    const d = r(), x = r() * 1600, y = 655 + d * 215, k = 0.35 + d * 1.1;
    if (Math.abs(x - cx) < 150) continue;
    field += r() > 0.45
      ? `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r() * 70 - 35)}) scale(${f(k)})"><path d="M-34-40h50l-10 22 28-6v28C34 34 16 50 0 58-18 50-34 34-34 4z" fill="#1b0d12"/><path d="M-34-40h50" stroke="#ff9a5c" stroke-width="3" opacity=".6"/></g>`
      : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r() * 36 - 18)}) scale(${f(k)})"><path d="M-4 40V-70h-16v-8h16v-30h8v30h16v8H4V40z" fill="#1b0d12"/><path d="M4-68V30" stroke="#ff9a5c" stroke-width="2" opacity=".5"/></g>`;
  }
  let embers = '';
  for (let i = 0; i < 60; i++) embers += `<circle cx="${f(500 + r() * 1100)}" cy="${f(120 + r() * 700)}" r="${f(1 + r() * 3)}" fill="#ffb56b" opacity="${f(0.2 + r() * 0.7)}"/>`;
  // The Mantle: six fine lines tied in a knot around an empty middle, engraved in the forearm. One thread rises from it for each voice in the choir.
  const mx = 1262, my = 268, hues = ['#ffd97a', '#ff8a4c', '#6fe0b0', '#c79bff', '#7fc4ff', '#ff9ccf'];
  const threads = hues.map((c, i) => `<path d="M${mx + 4} ${my + 72}C${1120 - i * 46} ${120 + i * 8} ${930 - i * 40} ${330 - i * 44} ${600 - i * 34} ${190 + i * 62}" stroke="${c}"/>`).join('');
  const knot = Array.from({ length: 6 }, (_, i) => `<ellipse cx="0" cy="-9" rx="6.5" ry="12.5" transform="rotate(${i * 60})"/>`).join('');
  const defs = `
    <linearGradient id="${p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#170a1c"/><stop offset=".45" stop-color="#5c1a2b"/><stop offset=".75" stop-color="#d8512f"/><stop offset="1" stop-color="#ffb15e"/></linearGradient>
    <radialGradient id="${p}sun"><stop offset="0" stop-color="#fff3cf"/><stop offset=".4" stop-color="#ffc56e" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a3c" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}mark"><stop offset="0" stop-color="#fff0d0"/><stop offset=".3" stop-color="#ff7a4c" stop-opacity=".85"/><stop offset="1" stop-color="#ff4a2c" stop-opacity="0"/></radialGradient>
    <linearGradient id="${p}coat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3c2230"/><stop offset=".6" stop-color="#2a1722"/><stop offset="1" stop-color="#4a2a30"/></linearGradient>
    ${glowFilter(`${p}blur`, 7)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}bg)"/>
    ${stars(r, 70, { h: 330, max: 1.3, op: 0.6 })}
    <circle cx="${cx}" cy="430" r="400" fill="url(#${p}sun)"/>
    <path d="M0 610L170 500 300 570 470 430 640 580 800 520 960 600 1300 590 1420 480 1600 570V900H0z" fill="#5a1a2a" opacity=".75"/>
    <path d="M0 660C300 610 700 650 1000 640S1450 610 1600 650V900H0z" fill="#2c1018"/>
    ${field}
    <g fill="none" stroke-width="4" stroke-linecap="round"><g filter="url(#${p}blur)" opacity=".8">${threads}</g><g opacity=".9">${threads}</g></g>
    <g>
      <path d="M1114 560l-16 200h42l16-150 18 150h42l-18-200z" fill="#1a0d13"/><path d="M1096 742h46v22h-58zM1172 742h44l12 22h-54z" fill="#120810"/>
      <path d="M1098 366c-24 6-36 36-42 76l-16 92 6 66 24-2 2-62 30-84z" fill="#33202a"/><path d="M1042 590l26-4 4 34-14 12-16-10z" fill="#8a5038"/>
      <path d="M1052 604l14 6-66 170-14-6z" fill="#f3e7d8"/><path d="M1032 588l46 20-5 12-46-20z" fill="#d9a24a"/>
      <path d="M1096 368c4-18 34-26 56-26s52 8 56 26l6 72-14 88 34 150c-28 16-54 20-82 18-28 2-54-2-82-18l34-150-14-88z" fill="url(#${p}coat)"/>
      <path d="M1152 350v342M1104 528h96" fill="none" stroke="#150a10" stroke-width="4" opacity=".7"/><path d="M1102 520h100v15h-100z" fill="#7a4a2c"/><rect x="1143" y="516" width="18" height="22" rx="3" fill="#d9a24a"/>
      <path d="M1196 352c22-2 38 8 48 24l26 34-22 28-46-30z" fill="#4a2a30"/><path d="M1240 372l34 40-26 26-20-20z" fill="#3c2230"/>
      <path d="M1244 418c-8-10-8-20-4-34l14-96c2-10 34-10 38 0l-2 96c-2 24-14 46-28 46-8 0-14-6-18-12z" fill="#a8633f"/><path d="M1284 290l-4 92c-2 18-8 32-16 38" fill="none" stroke="#ffc48a" stroke-width="5" opacity=".75" stroke-linecap="round"/>
      <path d="M1252 294l-7-30c-4-14-3-30 1-42 2-9 12-10 14-3 2-10 13-11 15-2 3-8 13-7 14 2 4-5 11-3 12 5 2 14 0 30-5 42l-5 28z" fill="#a8633f"/><path d="M1260 221l1 20M1275 218v21M1289 221l-1 19" stroke="#6e3a26" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M1246 262c-8-4-11-16-7-26 3-6 10-4 11 2l3 20z" fill="#94542f"/><path d="M1298 230c1 12-1 24-5 34" fill="none" stroke="#ffc48a" stroke-width="4" opacity=".75" stroke-linecap="round"/><path d="M1246 402h36l-6 26-26-4z" fill="#6b3c24"/>
      <path d="M1130 330h44v26c-12 10-32 10-44 0z" fill="#7c4530"/><circle cx="1152" cy="302" r="34" fill="#2a161c"/>
      <path d="M1113 316l-14-22 18 2-10-30 22 14 6-32 20 20 22-18 2 28 24-8-12 26 14 10-18 10-6 20c-20 10-44 10-60-2z" fill="#1a0d13"/>
      <path d="M1187 292l16-12M1213 420l-11 92" stroke="#ffd28a" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
    <circle cx="${mx + 4}" cy="${my + 72}" r="92" fill="url(#${p}mark)" opacity=".8"/>
    <g transform="translate(${mx + 4} ${my + 72}) scale(1.05 1.25)" fill="none" stroke="#ff5a34" stroke-width="5" filter="url(#${p}blur)">${knot}</g><g transform="translate(${mx + 4} ${my + 72}) scale(1.05 1.25)" fill="none" stroke="#fff0d2" stroke-width="2.2">${knot}</g>
    <path d="M0 800C400 750 900 790 1600 760V900H0z" fill="#12080d" opacity=".9"/>
    ${embers}`;
  return svg(body, defs, align);
}

// ── Hollow Gale: a courier on a harbour ledge at dusk, facing a bell-headed automaton ──
function hollowgale(p, align) {
  const r = rng(47);
  const bell = (x, y, k, body, trim, eye) => `<g transform="translate(${x} ${y}) scale(${k})">
      <circle cy="100" r="22" fill="${trim}"/><path d="M-100 80C-62 40-78-90 0-100 78-90 62 40 100 80z" fill="${body}"/>
      <ellipse cx="-34" cy="-24" rx="11" ry="42" transform="rotate(8 -34 -24)" fill="#fff" opacity=".28"/>
      <rect x="-106" y="66" width="212" height="25" rx="10" fill="${trim}"/><rect x="-20" y="-126" width="40" height="34" rx="9" fill="${trim}"/>
      ${eye ? `<rect x="-68" y="-14" width="76" height="26" rx="13" fill="${eye}"/>` : ''}</g>`;
  const crane = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-14" y="-420" width="28" height="600" fill="${c}"/><rect x="-100" y="-430" width="340" height="26" fill="${c}"/><path d="M-14-430 0-520 14-430z" fill="${c}"/><rect x="206" y="-410" width="4" height="150" fill="${c}"/>${bell(208, -228, 0.32, c, c)}</g>`;
  let grass = '';
  for (let i = 0; i < 34; i++) { const x = f(620 + r() * 980), h = f(16 + r() * 20); grass += `<path d="M${x} 704q2-${h} 12-${h}M${x} 704q-2-${h} -10-${h}"/>`; }
  const defs = `
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5563"/><stop offset=".5" stop-color="#d98b75"/><stop offset=".85" stop-color="#ffdda6"/></linearGradient>
    ${glowFilter(`${p}soft`, 14)}`;
  const body = `
    <rect width="1600" height="900" fill="url(#${p}sky)"/>
    <circle cx="1130" cy="500" r="330" fill="#fff0c4" opacity=".12"/><circle cx="1130" cy="500" r="235" fill="#fff0c4" opacity=".18"/><circle cx="1130" cy="500" r="150" fill="#fff0c4"/>
    <g fill="#f3c3b0" opacity=".5"><rect x="180" y="170" width="330" height="30" rx="15"/><rect x="250" y="150" width="150" height="40" rx="20"/><rect x="1240" y="130" width="280" height="28" rx="14"/><rect x="1300" y="111" width="130" height="38" rx="19"/></g>
    <g opacity=".75">${crane(560, 640, 0.7, '#c98676')}${crane(1440, 620, 0.75, '#c98676')}</g>
    ${crane(260, 720, 1, '#83586a')}${crane(1300, 740, 0.95, '#83586a')}
    <path d="M0 700q200-50 420-20t420 10 420-20 340 20v210H0z" fill="#54465c"/>
    <path d="M600 704h1000v196H600z" fill="#2d3442"/><path d="M600 704h1000v16l-60 8-70-6-80 9-90-8-70 7-90-8-80 8-90-7-80 8-90-8-70 7-60-7-70 5z" fill="#b9743f"/><rect x="600" y="700" width="1000" height="9" fill="#e0a95c"/>
    <path d="M0 790h600v110H0z" fill="#4fa89d"/><path d="M0 790q75-16 150 0t150 0 150 0 150 0" fill="none" stroke="#b5e2d8" stroke-width="5"/>
    <g fill="none" stroke="#e0a95c" stroke-width="4" stroke-linecap="round">${grass}</g>
    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M935 505C870 535 800 540 730 600L770 665C840 650 890 610 940 560z" fill="#ffb35c"/><path d="M730 600l40 65" stroke="#c8593f" stroke-width="10"/>
      <path d="M940 595l-42 48-22 52" stroke="#33263c" stroke-width="28"/><path d="M945 595l46 46-4 54" stroke="#40304a" stroke-width="30"/>
      <path d="M872 698h26M982 698h28" stroke="#8a4a2e" stroke-width="24"/>
      <path d="M942 585l10-75" stroke="#1f7f7b" stroke-width="54"/><path d="M914 580h56" stroke="#d9a441" stroke-width="10"/>
      <path d="M934 488h40" stroke="#ff6f4f" stroke-width="24"/>
    </g>
    <path d="M912 480c-16-58 12-92 46-90 40 0 46 40 32 90z" fill="#f6e3c2"/><ellipse cx="968" cy="446" rx="23" ry="27" fill="#a9674a"/>
    <rect x="938" y="421" width="58" height="27" rx="13" fill="#d9a441"/><rect x="957" y="426" width="33" height="17" rx="8" fill="#ff8f5f"/>
    <rect x="1026" y="512" width="86" height="28" rx="7" fill="#d9a441"/><rect x="1104" y="516" width="42" height="16" rx="4" fill="#3b3f4d"/><path d="M1030 536h28l-8 40h-28z" fill="#8a4f2d"/><circle cx="1058" cy="504" r="14" fill="#ffd98a"/>
    <path d="M955 520l38 34 46-12" fill="none" stroke="#1f7f7b" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1041" cy="542" r="14" fill="#6b3823"/>
    <circle cx="1160" cy="524" r="34" fill="#ffd98a" opacity=".6" filter="url(#${p}soft)"/>${sparkle(1160, 524, 1.2, '#fff3d0')}
    <path d="M1185 524h90" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M1420 590l-34 52 6 54M1424 590l40 48 2 58" stroke="#c2703d" stroke-width="19"/><path d="M1376 698h26M1452 698h26" stroke="#c2703d" stroke-width="16"/>
      <path d="M1384 486q-8 62 20 112h36q28-50 20-112-38-16-76 0z" fill="#d6c9b0"/><path d="M1386 530q36 16 74 0" stroke="#c2703d" stroke-width="8"/>
      <path d="M1408 512l-42 38-34-14" stroke="#c2703d" stroke-width="19"/>
    </g>
    <rect x="1292" y="522" width="84" height="26" rx="7" fill="#3b3f4d"/><rect x="1236" y="527" width="62" height="13" rx="4" fill="#8fa3ad"/><circle cx="1420" cy="508" r="17" fill="#efe0c4"/>
    ${bell(1420, 420, 0.56, '#efe0c4', '#c2703d', '#ff4f3f')}
    ${[[700, 260], [860, 200], [1240, 330], [1500, 300], [1020, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff0c4" opacity=".7"/>`).join('')}`;
  return svg(body, defs, align);
}

const SCENES = { diamondverse, echolife, lumina, chromachisel, doggydoku, solitaire, corrupted, eidolon, digitdash, pathfinder, conceptvault, wordsmith, wetheplayers, hollowgale, warriorlegacy };

export function gameArt(game, align = 'xMidYMid') {
  const draw = SCENES[game.art];
  return draw ? draw(`a${++uid}`, align) : posterArt(game.title, align);
}

// Fallback / media posters: a soft gradient keyed off the title.
export function posterArt(title, align = 'xMidYMid') {
  let h = 0;
  for (const ch of String(title)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const hue = h % 360, p = `a${++uid}`;
  const defs = `<linearGradient id="${p}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 70% 22%)"/><stop offset="1" stop-color="hsl(${(hue + 60) % 360} 70% 12%)"/></linearGradient>`;
  const body = `<rect width="1600" height="900" fill="url(#${p}g)"/><circle cx="1150" cy="300" r="420" fill="hsl(${(hue + 30) % 360} 90% 60%)" opacity=".18"/>`;
  return svg(body, defs, align);
}
