// QA 8.2: save da v5.6 (servida na porta 8766) abre na 8.2 (porta 8765); códigos com campos novos estragados não quebram o jogo.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), out = [];
  // 1) gera um código HOSP1 na v5.6 (repositório atual, porta 8765)
  const old = await b.newPage({ viewport: { width: 896, height: 504 } });
  await old.goto('http://127.0.0.1:8766/index.html');
  await old.waitForFunction(() => window.__hosp && __hosp.extraLoaded && __hosp.scene === 'title');
  const code56 = await old.evaluate(() => { save.cleared = [0, 1]; save.level = 12; save.coins = 321; save.known = [13, 14, 15]; save.memorias = [save.memorias[0] || 'x'].filter(Boolean); save.talents = []; save.branches = []; persist(); return exportCode(save); });
  // 2) abre na 8.1
  const pg = await b.newPage({ viewport: { width: 896, height: 504 } }), err = [];
  pg.on('pageerror', e => err.push(e.message));
  await pg.goto('http://127.0.0.1:8765/index.html');
  await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded && __hosp.scene === 'title');
  const r1 = await pg.evaluate(code => { const s = parseCode(code); return s && { level: s.level, coins: s.coins, cleared: s.cleared, abyss: s.abyss, sanctuary: s.sanctuary }; }, code56);
  out.push(['código da v5.6 lido na 8.1', !!r1 && r1.level === 12 && r1.coins === 321, JSON.stringify(r1)]);
  // 3) códigos com campos novos estragados
  const bad = [
    { abyss: { h: -50, ends: 'x', best: 5, floor: 'muito' }, sanctuary: { rank: '999', bonds: 3, skin: null, rival: { claim: 99, lvl: 'a' } } },
    { abyss: { h: 1e9, ng: -3, seen: [1, 2] }, sanctuary: { rank: -1, favorite: 999, wins: 'x', trips: 'y' } },
    { abyss: null, sanctuary: [] },
  ];
  for (const [i, extra] of bad.entries()) {
    const r = await pg.evaluate(({ code, extra }) => {
      const s = parseCode(code); if (!s) return 'recusado';
      Object.assign(s, extra); const c = cleanSave(JSON.parse(JSON.stringify(s))); if (!c) return 'recusado';
      save = c; gearCache = null; const res = [];
      const run = (n, f) => { try { f(); res.push(n + ':ok'); } catch (e) { res.push(n + ':ERRO ' + e.message); } };
      run('mapa', () => { goMap(); uiButtons = []; drawMap(); });
      run('santuario', () => { for (let p = 0; p < 4; p++) { open8(p); uiButtons = []; hall8(); } });
      run('fenda', () => { for (let t = 0; t < 6; t++) { open7(t); uiButtons = []; hub7(); } });
      run('fase', () => { startStage(0, save.known[0]); for (let k = 0; k < 120; k++) updateStage(1 / 60); drawStage(); });
      run('limiar', () => { startStage(0, save.known[0], 'limiar3'); for (let k = 0; k < 60; k++) updateStage(1 / 60); drawStage(); });
      const a = save.abyss, h = save.sanctuary;
      const nums = JSON.stringify({ h: a && a.h, form: typeof form7 === 'function' ? form7() : '-', rank: h && h.rank, coins: save.coins });
      game = null; return res.join(' ') + ' ' + nums;
    }, { code: code56, extra });
    out.push(['código estragado ' + (i + 1), !/ERRO|undefined|NaN/.test(r), r]);
  }
  for (const [n, ok, d] of out) console.log((ok ? 'OK   ' : 'FALHA') + ' ' + n + ' ' + d);
  console.log('ERROS', JSON.stringify(err));
  await b.close();
})();
