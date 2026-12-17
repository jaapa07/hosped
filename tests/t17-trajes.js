// 8.7 — Traje recortado e elmo externo.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 896, height: 504 } });
  const err = [], res = [];
  const ok = (n, c, d = '') => { res.push(!!c); console.log((c ? 'OK   ' : 'FALHA') + ' ' + n + ' ' + d); };
  pg.on('pageerror', e => err.push(e.message));
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded && __hosp.scene === 'title');
  const r = await pg.evaluate(() => {
    save.known = HEROES.map(h => h.id);
    const keep = { ...save.equip }; for (const k in save.equip) save.equip[k] = null; gearCache = null;
    const none = trajePieces(); Object.assign(save.equip, keep);
    for (let j = 1; j <= 8; j++) { const it = addItem('S03-' + j, true); save.equip[SLOTS[j - 1]] = it.u; } gearCache = null;
    const P = trajePieces();
    // todos os 680 registros de encaixe montam um quadro
    let n = 0, bad = [];
    const SRC = { h: IMG.hero, a: IMG.atk, c: IMG.cmb, v: IMG.mov, g: IMG.gol };
    for (const [key, arr] of Object.entries(mount81)) {
      const im = SRC[key[0]][+key.slice(1)], cols = key[0] === 'c' ? 14 : 0;
      arr.forEach((a, fr) => { n++; const out = trajeFrame(im, key, fr, FRAME, ANCHOR_X, ANCHOR_Y, cols, a); if (!out || out[0].width !== FRAME) bad.push(key + ':' + fr); });
    }
    // conferência de pixels num quadro parado do Tigre
    const [im, key, fr, fw = 192, ax = 96, ay = 187, cols = 0] = pose({ heroId: 13, state: 'idle', anim: 0, facing: 1 });
    const a = mount81[key][fr], [c] = trajeFrame(im, key, fr, fw, ax, ay, cols, a);
    const o = document.createElement('canvas'); o.width = o.height = fw; o.getContext('2d').drawImage(im, 0, 0, fw, fw, 0, 0, fw, fw);
    const A = o.getContext('2d').getImageData(0, 0, fw, fw).data, Bd = c.getContext('2d').getImageData(0, 0, fw, fw).data;
    const chest = [Math.round(a[2] / BASE_SCALE + ax), Math.round(a[3] / BASE_SCALE + ay)];
    let changed = 0, leak = 0;
    for (let y = chest[1] - 6; y <= chest[1] + 6; y++) for (let x = chest[0] - 6; x <= chest[0] + 6; x++) { const i = (y * fw + x) * 4; if (Math.abs(A[i] - Bd[i]) + Math.abs(A[i + 1] - Bd[i + 1]) + Math.abs(A[i + 2] - Bd[i + 2]) > 30) changed++; }
    const top = Math.round(a[1] / BASE_SCALE + ay) - 40;  // acima da cabeça só o elmo pode aparecer
    for (let y = Math.round(a[3] / BASE_SCALE + ay); y < fw; y++) for (let x = 0; x < fw; x++) { const i = (y * fw + x) * 4; if (A[i + 3] < 10 && Bd[i + 3] > 10) leak++; }
    const cached = trajeFrame(im, key, fr, fw, ax, ay, cols, a)[0] === c;
    home8().hide = true; const hidden = trajePieces(); home8().hide = false;
    // prévia e fase desenham sem erro
    open8(2); for (const s of [0, 1, 2]) { preview81 = s; uiButtons = []; hall8(); }
    startStage(0, 13); for (let i = 0; i < 90; i++) updateStage(1 / 60); uiButtons = []; drawStage();
    return { none, slots: P && Object.keys(P.out), n, bad: bad.slice(0, 5), nbad: bad.length, changed, leak, cached, hidden };
  });
  ok('sem peças, nada é pintado', r.none === null);
  ok('armadura, luvas e botas entram', JSON.stringify(r.slots) === '["armadura","luvas","botas"]', JSON.stringify(r.slots));
  ok('todos os registros de encaixe montam quadro', r.n >= 680 && r.nbad === 0, r.n + ' registros, falhas ' + r.nbad + ' ' + r.bad.join(','));
  ok('armadura cobre o peito', r.changed > 60, r.changed + ' de 169 pixels');
  ok('nada vaza fora da silhueta abaixo do pescoço', r.leak === 0, String(r.leak));
  ok('quadro fica em cache', r.cached);
  ok('"Ocultar armadura" desliga a pintura', r.hidden === null);
  const v = await pg.evaluate(() => {
    const eq = new Set(Object.values(IMG.eq)); let drawn = 0;
    const di = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (im, ...r) { if (eq.has(im) && this.canvas.id === 'game') drawn++; return di.call(this, im, ...r); };
    startStage(0, 13); const p = game.player;
    for (const st of ['idle', 'run', 'attack']) { p.state = st; for (let i = 0; i < 10; i++) { p.anim = i / 10; p.t = i / 40; uiButtons = []; drawStage(); } }
    const inStage = drawn;
    game = null; open8(2); uiButtons = []; hall8();
    CanvasRenderingContext2D.prototype.drawImage = di;
    return { VISUAL_EQUIP, inStage, page: page8, tab: uiButtons.some(b => b.label === 'Visuais'), dano: gear().st.atk };
  });
  // segue a chave VISUAL_EQUIP do topo de game.js (v9.9.3: desligada, a pedido do dono do projeto)
  if (v.VISUAL_EQUIP) {
    ok('equipamento é desenhado no personagem durante a fase', v.inStage > 0, JSON.stringify(v));
    ok('aba Visuais aparece no Santuário', v.tab && v.page === 2);
  } else {
    ok('equipamento NÃO é desenhado no personagem durante a fase', v.inStage === 0, JSON.stringify(v));
    ok('aba Visuais não aparece no Santuário', !v.tab);
  }
  ok('equipamento continua dando atributos', v.dano > 0, 'dano +' + v.dano);
  ok('sem erros de página', !err.length, JSON.stringify(err));
  await b.close();
  process.exit(res.every(Boolean) ? 0 : 1);
})();
