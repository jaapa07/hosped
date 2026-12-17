const { chromium } = require('playwright');
const out = process.env.SHOTS || '/tmp/';
const W8 = (pg, ms) => pg.waitForTimeout(ms);
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const pg = await b.newPage({ viewport: { width: 896, height: 504 } });
  pg.on('pageerror', e => errs.push('pageerror: ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' | ')));
  pg.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  // save antigo (v4) sem campos novos: deve migrar
  await pg.addInitScript(() => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('hospedeiro_save_v1', JSON.stringify({ cleared: [0, 1, 6], known: [13], coins: 500, talents: [] })); } });
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForFunction(() => window.__hosp && __hosp.scene === 'title', null, { timeout: 30000 });
  await pg.waitForFunction(() => __hosp.extraLoaded, null, { timeout: 30000 });
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  const click = async (lab) => {
    const r = await pg.evaluate((lab) => { const b = uiButtons.find(b => b.label && String(b.label).startsWith(lab)); if (!b) return null; return [b.x + b.w / 2, b.y + b.h / 2]; }, lab);
    if (!r) { console.log('no button', lab); return false; }
    await pg.mouse.click(r[0], r[1]); await W8(pg, 120); return true;
  };
  let s = await pg.evaluate(() => ({ inv: save.inv.length, eq: save.equip, coins: save.coins, lvl: save.level, cleared: save.cleared, gear: GEAR.length, icons: Object.keys(IMG.eq).length, mats: Object.keys(IMG.mat).length }));
  ok(s.gear === 104, 'GEAR = 80 de conjunto + 24 avulsas'); ok(s.icons === 104, 'ícones carregados ' + s.icons); ok(s.mats === 16, 'materiais ' + s.mats);
  ok(s.inv === 2 && s.eq.arma && s.coins === 500 && s.cleared.length === 3, 'migração de save + presente ' + JSON.stringify(s));
  // stats da arma
  const st0 = await pg.evaluate(() => { gearCache = null; return gear().st; });
  ok(st0.atk > 0, 'arma dá ataque ' + JSON.stringify(st0));
  // inventário via mapa
  await pg.evaluate(() => { __hosp.game; goMap(); });
  await W8(pg, 300);
  ok(await click('Inventário'), 'botão Inventário no mapa');
  ok(await pg.evaluate(() => __hosp.scene) === 'inventory', 'cena inventory');
  // adicionar itens
  await pg.evaluate(() => { ['S02-3', 'S03-2', 'S05-8', 'S10-1', 'S02-1', 'S01-3'].forEach(i => addItem(i, true)); addMat('M01', 30); addMat('M02', 30); addMat('M03', 30); addMat('M13', 10); MATERIALS.forEach(M => addMat(M.id, 30)); save.coins = 5000; save.level = 6; });
  await W8(pg, 200);
  await pg.screenshot({ path: out + 'p13-bag.png' });
  // selecionar a armadura S02-3 e ver o detalhe
  await pg.evaluate(() => { invSel = save.inv.find(x => x.id === 'S02-3').u; });
  await W8(pg, 150);
  await pg.screenshot({ path: out + 'p13-detail.png' });
  ok(await click('Equipar'), 'Equipar'); 
  ok(await pg.evaluate(() => !!save.equip.armadura), 'armadura equipada');
  // nível mínimo: S10 lvl 45 não equipa
  await pg.evaluate(() => { invSel = save.inv.find(x => x.id === 'S10-1').u; }); await W8(pg, 100);
  await click('Equipar');
  ok(await pg.evaluate(() => GEAR_BY_ID[invItem(save.equip.arma).id].set === 'S01'), 'nível mínimo bloqueia S10');
  // aprimorar arma S01-1
  await pg.evaluate(() => { invSel = save.equip.arma; }); await W8(pg, 100);
  const a0 = await pg.evaluate(() => gear().st.atk);
  for (let i = 0; i < 3; i++) await click('Aprimorar');
  const a1 = await pg.evaluate(() => [invItem(save.equip.arma).p, gear().st.atk, save.coins]);
  ok(a1[0] === 3 && a1[1] > a0, 'aprimorar +3 ' + JSON.stringify([a0, a1]));
  // favorito impede venda; venda dupla confirmação
  await click('☆ Favoritar');
  const before = await pg.evaluate(() => save.inv.length);
  await pg.evaluate(() => { invSel = save.inv.find(x => x.id === 'S01-3').u; }); await W8(pg, 100);
  await click('Vender'); 
  ok(await pg.evaluate(() => save.inv.length) === before, 'venda exige confirmação');
  await click('Confirmar venda');
  ok(await pg.evaluate(() => save.inv.length) === before - 1, 'vendido após confirmar');
  // desmontar
  await pg.evaluate(() => { invSel = save.inv.find(x => x.id === 'S05-8').u; }); await W8(pg, 100);
  const m0 = await pg.evaluate(() => save.mats.M05 || 0);
  await click('Desmontar'); await click('Confirmar desmontagem');
  ok(await pg.evaluate(() => save.mats.M05 || 0) > m0, 'desmontar dá material');
  // filtros
  await pg.screenshot({ path: out + 'p13-bag2.png' });
  // forja
  await click('Forja'); await W8(pg, 100);
  await pg.evaluate(() => { forgeSel = 'S02-5'; }); await W8(pg, 100);
  await pg.screenshot({ path: out + 'p13-forge.png' });
  const n0 = await pg.evaluate(() => save.inv.length);
  await click('Forjar');
  ok(await pg.evaluate(() => save.inv.length) === n0 + 1, 'forjar S02-5');
  await pg.evaluate(() => { forgeSel = 'S10-1'; }); await W8(pg, 100);
  await click('Forjar');
  ok(await pg.evaluate(() => save.inv.length) === n0 + 1, 'S10 bloqueado na forja');
  await click('Materiais'); await W8(pg, 120);
  await pg.screenshot({ path: out + 'p13-mats.png' });
  await click('Voltar'); await W8(pg, 150);
  ok(await pg.evaluate(() => __hosp.scene) === 'map', 'voltar ao mapa');
  // combate: drops e procs
  await pg.evaluate(() => { const h = __hosp; h.startStage(1, 13); const g = h.game; g.player.invul = 999; });
  await W8(pg, 500);
  const xp0 = await pg.evaluate(() => [save.xp, save.level]);
  await pg.evaluate(() => { const h = __hosp, g = h.game; for (let i = 0; i < 6; i++) h.spawnEnemy('E04', 1); });
  await W8(pg, 300);
  await pg.evaluate(() => { const g = __hosp.game; g.enemies.forEach(e => { e.x = g.player.x + 40; e.y = g.player.y; }); for (const e of g.enemies.slice()) { for (let k = 0; k < 40 && e.alive; k++) __hosp.damage(e, 30, g.player, {}); } });
  await W8(pg, 800);
  const after = await pg.evaluate(() => ({ xp: [save.xp, save.level], pk: __hosp.game.pickups.map(p => p.kind) }));
  ok(after.xp[0] !== xp0[0] || after.xp[1] > xp0[1], 'XP ganho ' + JSON.stringify([xp0, after.xp]));
  console.log('pickups', JSON.stringify(after.pk));
  // forçar drops e coletar
  await pg.evaluate(() => { const g = __hosp.game; dropGear(g.player.x + 20, g.player.y, 'S02'); dropMat(g.player.x - 20, g.player.y, 'M02', 2); });
  await W8(pg, 300);
  await pg.screenshot({ path: out + 'p13-drop.png' });
  const inv0 = await pg.evaluate(() => save.inv.length);
  await pg.evaluate(() => { const g = __hosp.game; g.pickups.forEach(p => { p.x = g.player.x; p.y = g.player.y; p.z = 0; p.vz = 0; }); });
  await W8(pg, 1500);
  ok(await pg.evaluate(() => save.inv.length) > inv0, 'coleta de equipamento');
  // pausa -> inventário
  await pg.evaluate(() => { __hosp.scene; }); await pg.keyboard.press('Escape'); await W8(pg, 200);
  ok(await click('Inventário'), 'Inventário na pausa');
  await W8(pg, 150); await click('Voltar'); await W8(pg, 150);
  console.log('scene after back', await pg.evaluate(() => __hosp.scene));
  await pg.screenshot({ path: out + 'p13-hud.png' });
  // persistência
  await pg.reload(); await pg.waitForFunction(() => window.__hosp && __hosp.scene === 'title', null, { timeout: 30000 });
  const s2 = await pg.evaluate(() => ({ inv: save.inv.length, p: invItem(save.equip.arma).p, gift: save.gift13 }));
  ok(s2.p === 3 && s2.gift, 'persistência após reload ' + JSON.stringify(s2));
  console.log('ERRS', JSON.stringify(errs));
  await b.close();
})();
