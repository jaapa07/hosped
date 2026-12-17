// Trajes (v8.3): as peças equipadas pintam a parte do corpo correspondente no próprio quadro do sprite.
// A arte do ícone é recortada pela silhueta do quadro e recebe a sombra do desenho original por cima. As regiões saem dos pontos de encaixe de mount81 (cabeça, tronco, mão e pés).
// Carregado antes de game.js; só é chamado durante o desenho.
'use strict';
const TRAJE_SLOTS = ['elmo', 'armadura', 'luvas', 'botas'];
const trajeCache = new Map();  // quadro + peças -> canvas
const TRAJE_MAX = 260;

// Área opaca de cada ícone (para recortar a peça sem a margem transparente).
const trajeBox = new Map();
function trajeBoxOf(im, key, half) {
  const k = key + (half ?? '');
  if (trajeBox.has(k)) return trajeBox.get(k);
  if (!im || !im.complete || !im.width) return null;
  const S = 64, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'); g.drawImage(im, 0, 0, S, S);
  let d; try { d = g.getImageData(0, 0, S, S).data; } catch (e) { return null; }
  let x0 = S, y0 = S, x1 = -1, y1 = -1;
  const xa = half == null ? 0 : half * S / 2, xb = half == null ? S : xa + S / 2;
  for (let y = 0; y < S; y++) for (let x = xa; x < xb; x++) if (d[(y * S + x) * 4 + 3] > 90) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const f = im.width / S, box = x1 < 0 ? null : [x0 * f, y0 * f, (x1 - x0 + 1) * f, (y1 - y0 + 1) * f];
  trajeBox.set(k, box); return box;
}

function trajePieces() {
  if (typeof home8 === 'function' && home8().hide) return null;
  const out = {}; let sig = '';
  for (const s of TRAJE_SLOTS) {
    const it = typeof skin8 === 'function' ? skin8(s) : equippedItem(s); if (!it) continue;
    const G = GEAR_BY_ID[it.id]; if (!G) continue;
    const k = iconKey(G), im = IMG.eq[k]; if (!im || !im.complete || !im.width) continue;
    out[s] = { im, k }; sig += s[0] + k + ';';
  }
  return sig ? { out, sig } : null;
}

// Desenha o quadro com as peças vestidas. Devolve [canvas, chave] ou null (sem peças, sem encaixe ou imagem não pronta).
function trajeFrame(img, key, fr, fw, ax, ay, cols, a) {
  if (!img || !a || !img.complete) return null;
  const P = trajePieces(); if (!P) return null;
  const ck = key + '#' + fr + '#' + P.sig;
  let c = trajeCache.get(ck);
  if (c) { trajeCache.delete(ck); trajeCache.set(ck, c); return [c, ck]; }
  const sx = cols ? (fr % cols) * fw : fr * fw, sy = cols ? Math.floor(fr / cols) * fw : 0;
  c = document.createElement('canvas'); c.width = c.height = fw;
  const g = c.getContext('2d');
  // sombra do desenho original em tons de cinza claros, para manter músculos e dobras por cima da peça
  const sh = document.createElement('canvas'); sh.width = sh.height = fw;
  const gs = sh.getContext('2d'); gs.filter = 'grayscale(1) brightness(1.55) contrast(1.25)';
  gs.drawImage(img, sx, sy, fw, fw, 0, 0, fw, fw); gs.filter = 'none';
  g.drawImage(img, sx, sy, fw, fw, 0, 0, fw, fw);

  const B = BASE_SCALE, X = v => v / B + ax, Y = v => v / B + ay;
  const hx = X(a[0]), hy = Y(a[1]), by = Y(a[3]);
  const lx = X(a[6]), ly = Y(a[7]), rx = X(a[8]), ry = Y(a[9]), Hp = Math.max(60, a[10] / B);
  // ajustes por corpo do pacote Equipamentos-20 (traje82): centro e largura do peito, escala de mãos e pés, elmo
  const id = +key.slice(1), A = ajuste82({ heroId: id }, a), u = A.u, k = A.k;
  const bx = X(A.chest), gx = X(A.hand), gy = Y(A.wrist), ext = u[8];
  const rH = Hp * .14, feet = Math.max(ly, ry);
  // hy marca o alto da cabeça (gerado pela silhueta); o pescoço fica cerca de dois raios abaixo
  const neck = hy + rH * 2.05, waist = by + (feet - by) * .18, tw = u[7] * k / B * .5;
  const O = P.out, regions = [];
  const piece = (slot, half, x, y, w, h, path) => {
    const o = O[slot]; if (!o) return; const bx0 = trajeBoxOf(o.im, o.k, half); if (!bx0) return;
    regions.push(path);
    g.save(); path(g); g.clip(); g.globalCompositeOperation = 'source-atop';
    g.drawImage(o.im, bx0[0], bx0[1], bx0[2], bx0[3], x, y, w, h); g.restore();
  };
  // armadura: do pescoço à cintura, na largura do tronco
  piece('armadura', null, bx - tw * 1.15, neck - 2, tw * 2.3, waist - neck + 6,
    q => { q.beginPath(); q.ellipse(bx, (neck + waist) / 2, tw * 1.08, (waist - neck) / 2 + 3, 0, 0, 7); });
  // botas: cada pé com uma metade do ícone (o par)
  const bw = Hp * .2 * ext, bh = Hp * .19 * ext;
  for (const [fx, fy, half] of [[lx, ly, 0], [rx, ry, 1]])
    piece('botas', half, fx - bw / 2, fy - bh + 2, bw, bh,
      q => { q.beginPath(); q.rect(fx - bw * .62, fy - bh, bw * 1.24, bh + 4); });
  // luva: na mão da frente
  const gr = Hp * .085 * ext;
  piece('luvas', 1, gx - gr * 1.1, gy - gr * 1.2, gr * 2.2, gr * 2.4,
    q => { q.beginPath(); q.ellipse(gx, gy, gr * 1.15, gr * 1.25, 0, 0, 7); });
  // sombra do desenho por cima das peças e recorte final pela silhueta
  if (regions.length) {
    for (const r of regions) { g.save(); r(g); g.clip(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .55; g.drawImage(sh, 0, 0); g.restore(); }
    g.globalCompositeOperation = 'destination-in'; g.drawImage(img, sx, sy, fw, fw, 0, 0, fw, fw); g.globalCompositeOperation = 'source-over';
  }
  // elmo: procura a cabeça no próprio desenho (topo e centro dos pixels perto do ponto de encaixe), porque em alguns
  // corpos e poses o ponto de encaixe fica acima ou atrás da cabeça real. Largura, deslocamento lateral e avanço em
  // movimento vêm de capacete81 (pacote Equipamentos-20); a base da peça fica na testa, sem cobrir o rosto.
  const e = O.elmo, eb = e && trajeBoxOf(e.im, e.k);
  if (eb) {
    const moving = key[0] !== 'h' || (fr >= 1 && fr <= 6);
    const [cx, cy, w] = capacete81({ heroId: id, state: moving ? 'run' : 'idle' }, a[0], a[1], k);
    let top = hy, mid = X(cx);
    try {
      const al = gs.getImageData(0, 0, fw, fw).data, x0 = Math.max(0, Math.round(mid - rH * 1.7)), x1 = Math.min(fw - 1, Math.round(mid + rH * 1.7));
      const y0 = Math.max(0, Math.round(hy - rH * 1.2)), y1 = Math.min(fw - 1, Math.round(hy + rH * 1.6));
      let found = -1;
      for (let y = y0; y <= y1 && found < 0; y++) { let n = 0; for (let x = x0; x <= x1; x++) if (al[(y * fw + x) * 4 + 3] > 120) n++; if (n >= 3) found = y; }
      if (found >= 0) {
        let sx2 = 0, n = 0;
        for (let y = found; y < Math.min(fw, found + rH * 1.5); y++) for (let x = x0; x <= x1; x++) if (al[(y * fw + x) * 4 + 3] > 120) { sx2 += x; n++; }
        top = found; if (n) mid = sx2 / n;
      }
    } catch (err) { /* sem leitura de pixels: usa o ponto de encaixe */ }
    const W2 = w * k / B * .92, H2 = Math.min(W2 * eb[3] / eb[2], rH * 2.1);
    g.drawImage(e.im, eb[0], eb[1], eb[2], eb[3], mid - W2 / 2, top + rH * .95 + (cy - a[1]) / B * .5 - H2, W2, H2);
  }
  trajeCache.set(ck, c);
  if (trajeCache.size > TRAJE_MAX) trajeCache.delete(trajeCache.keys().next().value);
  return [c, ck];
}
