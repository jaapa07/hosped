// Pontos de talento conquistados
const { chromium } = require('playwright');
const out = process.env.SHOTS || '/tmp/';
const W8 = (pg, ms) => pg.waitForTimeout(ms);
const boot = async (b, saveObj) => {
  const pg = await b.newPage({ viewport: { width: 896, height: 504 } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript((s) => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.clear(); if (s) localStorage.setItem('hospedeiro_save_v1', JSON.stringify(s)); } }, saveObj);
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded, null, { timeout: 30000 });
  return [pg, errs];
};
(async () => {
  const b = await chromium.launch();
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  // jogo novo
  let [pg, errs] = await boot(b, null);
  let s = await pg.evaluate(() => ({ e: talentEarned(), f: talentFree(), n: TALENT_SOURCES.length }));
  ok(s.e === 2 && s.f === 2 && s.n === 15, 'jogo novo começa com 2 pontos (15 fontes, 16 pontos) ' + JSON.stringify(s));
  s = await pg.evaluate(() => { openBranch('Fúria'); const a = talentState('T01'); learnTalent('T01'); return [talentFree(), a, talentState('T02'), openBranch('Guarda')]; });
  ok(s[0] === 0 && s[1] === 'livre' && s[2] === 'sem_pontos' && s[3] === false, 'abrir um ramo e aprender o primeiro nó gasta os 2 pontos ' + JSON.stringify(s));
  s = await pg.evaluate(() => { save.level = 9; save.xp = xpNeed(9) - 1; gainXp(5); return [save.level, talentEarned(), talentFree(), save.talEarned]; });
  ok(s[0] === 10 && s[1] === 3 && s[2] === 1 && s[3] === 3, 'nível 10 dá +1 ponto ' + JSON.stringify(s));
  s = await pg.evaluate(() => { save.memorias = ['M1', 'M2', 'M3']; checkTalentEarn(); return [talentEarned(), save.talEarned]; });
  ok(s[0] === 6 && s[1] === 6, 'cada memória de chefe dá +1 ponto ' + JSON.stringify(s));
  s = await pg.evaluate(() => { save.kos = 299; save.cleared = [0, 1, 2, 3, 4, 5, 6, 7]; save.kos = 300; checkTalentEarn(); return talentEarned(); });
  ok(s === 8, '8 dimensões e 300 nocautes ' + s);
  s = await pg.evaluate(() => { save.level = 40; save.memorias = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']; return talentEarned(); });
  ok(s === 16, 'teto de 16 pontos com tudo conquistado');
  await pg.evaluate(() => { save.level = 3; save.memorias = []; save.cleared = [6]; save.kos = 0; save.talents = []; save.branches = []; persist(); goMap(); });
  await W8(pg, 200);
  s = await pg.evaluate(() => uiButtons.map(b => b.label).find(l => l && l.startsWith('Talentos')));
  ok(s === 'Talentos (2 pts)', 'botão do mapa mostra pontos livres ' + s);
  await pg.evaluate(() => openTalents('map'));
  await W8(pg, 150);
  const r = await pg.evaluate(() => { const b = uiButtons.find(b => b.label === 'Como ganhar pontos'); return [b.x + b.w / 2, b.y + b.h / 2]; });
  await pg.mouse.click(r[0], r[1]); await W8(pg, 150);
  s = await pg.evaluate(() => talentHelp);
  ok(s, 'painel "Como ganhar pontos" abre');
  await pg.screenshot({ path: out + 'talentos-ajuda.png' });
  ok(errs.length === 0, 'sem erros (jogo novo) ' + errs.join(' | '));
  await pg.close();
  // save antigo com 12 pontos gastos e nível 4: árvore reiniciada com aviso
  [pg, errs] = await boot(b, { cleared: [0, 6], known: [13], coins: 50, gift13: true, gift13b: true, level: 4, branches: ['Fúria', 'Guarda'], talents: ['T01', 'T02', 'T03', 'T04', 'T05', 'T06', 'T07', 'T08', 'T09', 'T10'] });
  s = await pg.evaluate(() => ({ t: save.talents.length, b: save.branches.length, reset: save.talentReset, stored: JSON.parse(localStorage.getItem('hospedeiro_save_v1')).talents.length, coins: save.coins, cleared: save.cleared }));
  ok(s.t === 0 && s.b === 0 && s.reset && s.stored === 0 && s.coins === 50 && s.cleared.length === 2, 'save antigo: árvore volta vazia, resto do progresso intacto ' + JSON.stringify(s));
  await pg.evaluate(() => openTalents('map'));
  await W8(pg, 150);
  await pg.screenshot({ path: out + 'talentos-aviso.png' });
  const r2 = await pg.evaluate(() => { const b = uiButtons.find(b => b.label === 'Entendi'); return b ? [b.x + b.w / 2, b.y + b.h / 2] : null; });
  ok(!!r2, 'aviso de reinício aparece');
  if (r2) { await pg.mouse.click(r2[0], r2[1]); await W8(pg, 150); }
  s = await pg.evaluate(() => [save.talentReset, JSON.parse(localStorage.getItem('hospedeiro_save_v1')).talentReset]);
  ok(s[0] === false && s[1] === false, 'aviso some depois de "Entendi"');
  await pg.screenshot({ path: out + 'talentos-arvore.png' });
  ok(errs.length === 0, 'sem erros (save antigo) ' + errs.join(' | '));
  await pg.close();
  // save antigo que já conquistou o suficiente: nada muda
  [pg, errs] = await boot(b, { cleared: [0, 1, 2, 3, 4, 5, 6, 7], known: [13], gift13: true, gift13b: true, level: 20, memorias: ['a', 'b', 'c'], branches: ['Fúria'], talents: ['T01', 'T02', 'T03'] });
  s = await pg.evaluate(() => [save.talents.length, save.talentReset, talentEarned(), talentFree()]);
  ok(s[0] === 3 && s[1] === false && s[2] === 8 && s[3] === 4, 'save com pontos suficientes mantém a árvore ' + JSON.stringify(s));
  await pg.close();
  await b.close();
})();
