// Pacote 13 parte 2: armas avulsas, consumíveis, cristais, relíquias
const { chromium } = require('playwright');
const out = process.env.SHOTS || '/tmp/';
const W8 = (pg, ms) => pg.waitForTimeout(ms);
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const pg = await b.newPage({ viewport: { width: 896, height: 504 } });
  pg.on('pageerror', e => errs.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
  await pg.addInitScript(() => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('hospedeiro_save_v1', JSON.stringify({ cleared: [0, 1, 6], known: [13], coins: 2000, talents: [], inv: [], uid: 0, equip: {}, mats: { M13: 20, M14: 20, M01: 20 }, level: 1, gift13: true })); } });
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForFunction(() => window.__hosp && __hosp.scene === 'title', null, { timeout: 30000 });
  await pg.waitForFunction(() => __hosp.extraLoaded, null, { timeout: 30000 });
  await W8(pg, 800);
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  const click = async (lab) => {
    const r = await pg.evaluate((lab) => { const b = uiButtons.find(b => b.label && String(b.label).startsWith(lab)); return b ? [b.x + b.w / 2, b.y + b.h / 2] : null; }, lab);
    if (!r) { console.log('  (sem botão ' + lab + ')'); return false; }
    await pg.mouse.click(r[0], r[1]); await W8(pg, 120); return true;
  };
  let s = await pg.evaluate(() => ({ gear: GEAR.length, av: Object.keys(IMG.eq).filter(k => k.startsWith('AV')).length, cons: Object.keys(IMG.cons).length, cry: Object.keys(IMG.cry).length, rel: Object.keys(IMG.rel).length }));
  ok(s.gear === 104 && s.av === 24 && s.cons === 20 && s.cry === 12 && s.rel === 12, 'dados e ícones ' + JSON.stringify(s));
  s = await pg.evaluate(() => ({ c: save.cons, belt: save.belt, rel: save.relics, eq: save.relEq }));
  ok(s.c.C01 === 3 && s.belt[0] === 'C01', 'presente de consumíveis e cinto ' + JSON.stringify(s.belt));
  ok(['R01', 'R02', 'R06'].every(r => s.rel.includes(r)) && s.eq.length === 1, 'relíquias retroativas por região liberada ' + JSON.stringify(s));
  // arma avulsa com traço
  await pg.evaluate(() => { goMap(); });
  await W8(pg, 200);
  await click('Inventário');
  await pg.evaluate(() => { const it = addItem('AV01', true); invSel = it.u; save.level = 5; gearCache = null; });
  await W8(pg, 150);
  await click('Equipar');
  s = await pg.evaluate(() => gear().trait);
  ok(s && s[0] === 'executor', 'arma avulsa equipada com traço ' + JSON.stringify(s));
  await pg.screenshot({ path: out + 'p13b-av.png' });
  // engaste
  await pg.evaluate(() => { save.crys.K01 = 2; });
  const a0 = await pg.evaluate(() => gear().st.atk);
  await click('Cristal');
  const a1 = await pg.evaluate(() => [gear().st.atk, save.crys.K01, invItem(save.equip.arma).k]);
  ok(a1[0] > a0 && a1[1] === 1 && a1[2] === 'K01', 'cristal engastado soma atributo ' + JSON.stringify([a0, a1]));
  await click('Cristal'); // próxima opção: vazio
  ok(await pg.evaluate(() => save.crys.K01 === 2 && !invItem(save.equip.arma).k), 'trocar o engaste devolve o cristal');
  await click('Cristal');
  // aba Itens: comprar e cinto
  await click('Itens');
  await pg.evaluate(() => { itemSel = { kind: 'c', id: 'C16' }; });
  await W8(pg, 100);
  const coins0 = await pg.evaluate(() => save.coins);
  await click('Comprar');
  await click('Cinto F');
  s = await pg.evaluate(() => [save.coins, save.cons.C16, save.belt]);
  ok(s[0] === coins0 - 70 && s[1] === 1 && s[2][1] === 'C16', 'loja e cinto ' + JSON.stringify(s));
  await pg.screenshot({ path: out + 'p13b-itens.png' });
  await pg.evaluate(() => { itemSel = { kind: 'r', id: 'R06' }; }); await W8(pg, 100);
  await pg.evaluate(() => { save.level = 10; }); await W8(pg, 100);
  await click('Equipar relíquia');
  ok(await pg.evaluate(() => save.relEq.includes('R06') && save.relEq.length === 2), 'segundo espaço de relíquia no nível 10');
  // forja de avulsas
  await click('Forja'); await click('Armas avulsas'); await W8(pg, 100);
  await pg.screenshot({ path: out + 'p13b-forja.png' });
  const n0 = await pg.evaluate(() => save.inv.length);
  await pg.evaluate(() => { forgeSel = 'AV05'; }); await W8(pg, 100);
  await click('Forjar');
  ok(await pg.evaluate(() => save.inv.length) === n0 + 1, 'forjar arma avulsa');
  await click('Voltar');
  // fase: cinto, efeitos, relíquia R02
  await pg.evaluate(() => { save.relEq = ['R02', 'R06']; __hosp.startStage(6, 13); });
  await W8(pg, 500);
  ok(await pg.evaluate(() => __hosp.game.fury) >= 50, 'Bateria Viva: começa com 50 de energia');
  await pg.evaluate(() => { const p = __hosp.game.player; p.hp = Math.round(p.maxHp * 0.3); });
  const hp0 = await pg.evaluate(() => __hosp.game.player.hp);
  await pg.keyboard.press('KeyR'); await W8(pg, 300);
  s = await pg.evaluate(() => [__hosp.game.player.hp, save.cons.C01]);
  ok(s[0] > hp0 && s[1] === 2, 'tecla R usa a poção ' + JSON.stringify([hp0, s]));
  await pg.evaluate(() => { const h = __hosp; for (let i = 0; i < 3; i++) h.spawnEnemy('E04', 1); h.game.player.invul = 999; });
  await W8(pg, 900);
  const hpE = await pg.evaluate(() => __hosp.game.enemies.filter(e => e.alive).map(e => e.hp));
  await pg.keyboard.press('KeyF'); await W8(pg, 300);
  const hpE2 = await pg.evaluate(() => __hosp.game.enemies.filter(e => e.alive).map(e => e.hp));
  ok(hpE.length && hpE2.reduce((a, b) => a + b, 0) < hpE.reduce((a, b) => a + b, 0), 'bomba fere inimigos na tela ' + JSON.stringify([hpE, hpE2]));
  await pg.evaluate(() => { save.cons.C10 = 1; save.belt[1] = 'C10'; save.cons.C19 = 1; }); await W8(pg, 700);
  await pg.keyboard.press('KeyF'); await W8(pg, 200);
  ok(await pg.evaluate(() => buffV('atk')) === 25, 'óleo de lâmina: +25% de dano');
  await pg.screenshot({ path: out + 'p13b-hud.png' });
  // saque de chefe inclui cristais e consumíveis
  await pg.evaluate(() => { const g = __hosp.game; g.pickups = []; lootExtra({ chefe: true, x: g.player.x + 60, y: g.player.y }); });
  s = await pg.evaluate(() => __hosp.game.pickups.map(p => p.kind));
  ok(s.filter(k => k === 'cry').length === 2 && s.filter(k => k === 'cons').length === 2, 'saque de chefe ' + JSON.stringify(s));
  const c0 = await pg.evaluate(() => Object.values(save.crys).reduce((a, b) => a + b, 0));
  await pg.evaluate(() => { const g = __hosp.game; g.pickups.forEach(p => { p.x = g.player.x; p.y = g.player.y; p.z = 0; p.vz = 0; }); });
  await W8(pg, 1200);
  ok(await pg.evaluate(() => Object.values(save.crys).reduce((a, b) => a + b, 0)) >= c0 + 2, 'coleta de cristais');
  // toque: botões do cinto
  await pg.evaluate(() => { usingTouch = true; }); await W8(pg, 150);
  ok(await pg.evaluate(() => touchButtons().filter(b => b.cons).length) === 2, 'botões de cinto no toque');
  await pg.screenshot({ path: out + 'p13b-touch.png' });
  await pg.reload(); await pg.waitForFunction(() => window.__hosp && __hosp.scene === 'title', null, { timeout: 30000 });
  s = await pg.evaluate(() => ({ belt: save.belt, rel: save.relEq, k: save.inv.some(x => x.k === 'K01') }));
  ok(s.k && s.rel.includes('R06'), 'persistência ' + JSON.stringify(s));
  console.log('ERRS', JSON.stringify(errs));
  await b.close();
})();
