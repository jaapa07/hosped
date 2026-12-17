// v8.2: códigos com campos novos estragados e erro numa tela não travam o jogo.
// Uso: python3 -m http.server 8765 &  node tests/t16-robustez.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 896, height: 504 } });
  const err = [], res = [];
  const ok = (n, c, d = '') => { res.push(c); console.log((c ? 'OK   ' : 'FALHA') + ' ' + n + ' ' + d); };
  pg.on('pageerror', e => err.push(e.message));
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded && __hosp.scene === 'title');

  const bad = [
    { abyss: { h: -50, ends: 'x', best: 5, floor: 'muito', ng: -2 }, sanctuary: { rank: '999', bonds: 3, skin: null, rival: { id: 14, place: 0, level: 'a', claim: 99 } } },
    { abyss: { h: 1e9, seen: [1, 2] }, sanctuary: { rank: -1, favorite: 999, wins: 'x', trips: 'y', rival: { id: 9999, place: 0, level: 2 } } },
    { abyss: null, sanctuary: [] },
  ];
  for (const [i, extra] of bad.entries()) {
    const r = await pg.evaluate(extra => {
      const s = cleanSave(JSON.parse(JSON.stringify(Object.assign(DEFAULT_SAVE(), { known: [13, 14], cleared: [0] }, extra))));
      save = s; gearCache = null; const out = [];
      const run = (n, f) => { try { f(); } catch (e) { out.push(n + ': ' + e.message); } };
      run('mapa', () => { goMap(); uiButtons = []; drawMap(); });
      run('santuario', () => { for (let p = 0; p < 4; p++) { open8(p); uiButtons = []; hall8(); } });
      run('fenda', () => { for (let t = 0; t < 6; t++) { open7(t); uiButtons = []; hub7(); } });
      run('fase', () => { startStage(0, 13); for (let k = 0; k < 60; k++) updateStage(1 / 60); drawStage(); });
      game = null; goMap();
      const a = save.abyss, h = save.sanctuary;
      return { out, h: a.h, ends: typeof a.ends, rank: h.rank, trips: h.trips, rival: h.rival && { level: h.rival.level, claim: h.rival.claim }, form: form7() };
    }, extra);
    ok('código estragado ' + (i + 1) + ' abre todas as telas', !r.out.length && r.h >= 0 && r.h <= 100 && r.rank >= 1 && r.rank <= 5 && r.ends === 'object' && typeof r.form === 'string', JSON.stringify(r));
  }

  // erro forçado numa tela: o jogo segue desenhando e volta ao mapa com aviso
  await pg.evaluate(() => { window.__boom = 1; const d = drawSlots; drawSlots = function () { if (window.__boom) { window.__boom = 0; throw Error('teste'); } return d.apply(this, arguments); }; scene = 'slots'; });
  await pg.waitForTimeout(400);
  const f = await pg.evaluate(() => ({ scene, note: errNote82 > 0, n: frameErr82 }));
  const t0 = await pg.evaluate(() => sceneT); await pg.waitForTimeout(300); const t1 = await pg.evaluate(() => sceneT);
  ok('erro numa tela não trava o laço de quadros', f.scene === 'map' && f.note && t1 > t0, JSON.stringify(f));

  // erro forçado durante a fase: vai para a pausa, sem perder a partida
  await pg.evaluate(() => { startStage(0, 13); window.__boom = 1; const d = drawStage; drawStage = function () { if (window.__boom) { window.__boom = 0; throw Error('teste'); } return d.apply(this, arguments); }; });
  await pg.waitForTimeout(300);
  ok('erro na fase leva à pausa com a partida intacta', await pg.evaluate(() => scene === 'pause' && !!game));

  // rótulos
  const l = await pg.evaluate(() => {
    const seen = []; const ft = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (s, x, y, ...r) { seen.push([String(s), y]); return ft.call(this, s, x, y, ...r); };
    save.sanctuary = { rank: 2 }; game = null; open8(0); uiButtons = []; hall8();
    startStage(0, 13, 'limiar7'); game.t = 1; uiButtons = []; drawStage();
    const wxShown = seen.some(([s]) => s === wxLabel());
    CanvasRenderingContext2D.prototype.fillText = ft;
    return { ref: seen.some(([s]) => s.startsWith('Refúgio nível 2')), pill: (seen.find(([s]) => /^Tempo (lento|acelerado)$/.test(s)) || [])[1], wxShown };
  });
  ok('Santuário mostra "Refúgio nível"', l.ref);
  ok('aviso do Reino do Tempo abaixo da faixa do título', l.pill > 192, String(l.pill));
  ok('arena do Limiar não mostra clima que não desenha', !l.wxShown);
  ok('sem erros de página (fora os forçados)', err.every(m => m === 'teste'), JSON.stringify(err));
  await b.close();
  process.exit(res.every(Boolean) ? 0 : 1);
})();
