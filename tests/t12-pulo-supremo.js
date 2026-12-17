// Pulo duplo e Golpe Supremo
const { chromium, devices } = require('playwright');
const out = process.env.SHOTS || '/tmp/';
const W8 = (pg, ms) => pg.waitForTimeout(ms);
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const pg = await b.newPage({ viewport: { width: 896, height: 504 } });
  pg.on('pageerror', e => errs.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
  await pg.addInitScript(() => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.clear(); localStorage.setItem('hospedeiro_save_v1', JSON.stringify({ cleared: [0, 1, 6], known: [13], coins: 100, gift13: true, gift13b: true })); } });
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded, null, { timeout: 30000 });
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  await pg.evaluate(() => { startStage(6, 13); });
  await W8(pg, 1200);
  await pg.evaluate(() => { game.tip = null; });
  // pulo simples: altura máxima
  const peak = async (double) => pg.evaluate(async (double) => {
    const p = game.player; let max = 0, jumps = 0;
    const press = () => { pressed.jump = true; };
    press();
    for (let i = 0; i < 120; i++) {
      await new Promise(r => requestAnimationFrame(r));
      if (double && i === 14) press();
      max = Math.max(max, p.z); jumps = Math.max(jumps, p.jumps || 0);
      if (i > 5 && p.z <= 0) break;
    }
    return { max: Math.round(max), jumps, z: p.z, j: p.jumps };
  }, double);
  const s1 = await peak(false); await W8(pg, 300);
  const s2 = await peak(true); await W8(pg, 300);
  ok(s1.jumps === 1 && s1.j === 0, 'pulo simples ' + JSON.stringify(s1));
  ok(s2.jumps === 2 && s2.max > s1.max * 1.3 && s2.j === 0, `pulo duplo sobe mais (${s1.max} → ${s2.max}) e zera ao pousar`);
  const s3 = await pg.evaluate(async () => {
    const p = game.player; pressed.jump = true; let n = 0;
    for (let i = 0; i < 90; i++) { await new Promise(r => requestAnimationFrame(r)); if (i === 12 || i === 22 || i === 32) pressed.jump = true; if (p.z <= 0 && i > 5) break; }
    return p.jumps;
  });
  ok(s3 === 0, 'sem terceiro pulo no ar');
  // supremo sem fúria
  await pg.evaluate(() => { game.fury = 10; pressed.supreme = true; });
  await W8(pg, 100);
  let s = await pg.evaluate(() => [game.player.state, game.fury]);
  ok(s[0] !== 'supreme' && s[1] === 10, 'supremo bloqueado sem fúria cheia');
  // inimigos parados ao redor, compara dano do especial e do supremo
  const setup = () => pg.evaluate(() => {
    const g = game, p = g.player; g.enemies.length = 0;
    for (let i = 0; i < 3; i++) { spawnEnemy('', 1); const e = g.enemies[g.enemies.length - 1]; e.x = p.x + 60 + i * 50; e.y = p.y; e.provoked = true; e.state = 'hurt'; e.stun = 30; e.maxHp = e.hp = 99999; e.enterTo = e.x; e.cool = 99; }
  });
  await setup();
  const hp0 = await pg.evaluate(() => game.enemies.map(e => e.hp));
  if (process.env.DBG) await pg.evaluate(() => { const od = damage; window.__dl = []; damage = function (t, a, f, o) { const r = od(t, a, f, o); if (o && o.unblockable) __dl.push([Math.round(t.x - f.x), Math.round(t.y - f.y), t.invul, disguised(t), t.creature, r]); return r; }; });
  await pg.evaluate(() => { game.fury = furyMax(); pressed.supreme = true; });
  await W8(pg, 80);
  s = await pg.evaluate(() => [game.player.state, game.fury, game.player.invul > 0.5]);
  ok(s[0] === 'supreme' && s[1] === 0 && s[2], 'supremo gasta a fúria e deixa invulnerável ' + JSON.stringify(s));
  await W8(pg, 330);
  await pg.screenshot({ path: out + 'supremo-carga.png' });
  await W8(pg, 200);
  await pg.screenshot({ path: out + 'supremo-explosao.png' });
  await W8(pg, 700);
  const hp1 = await pg.evaluate(() => game.enemies.map(e => e.hp));
  const supDmg = hp0.map((h, i) => h - hp1[i]);
  if (process.env.DBG) console.log(await pg.evaluate(() => JSON.stringify({ dl: __dl, sd: game.player.supDone, en: game.enemies.map(e => [Math.round(e.x - game.player.x), Math.round(e.y - game.player.y), e.alive, e.hp, e.state]) })));
  s = await pg.evaluate(() => game.player.state);
  ok(supDmg.every(d => d > 0) && s !== 'supreme', 'supremo acerta todos ao redor ' + JSON.stringify(supDmg));
  await setup();
  const hp2 = await pg.evaluate(() => game.enemies.map(e => e.hp));
  await pg.evaluate(() => { const p = game.player; p.state = 'idle'; useSpecial(p, false); });
  await W8(pg, 1200);
  const hp3 = await pg.evaluate(() => game.enemies.map(e => e.hp));
  const spDmg = Math.max(...hp2.map((h, i) => h - hp3[i]));
  ok(Math.min(...supDmg) > spDmg * 1.5, `supremo causa mais dano que o especial (${spDmg} → ${Math.min(...supDmg)})`);
  // teclado: T
  await pg.evaluate(() => { game.player.state = 'idle'; game.fury = furyMax(); });
  await pg.keyboard.press('KeyT'); await W8(pg, 60);
  s = await pg.evaluate(() => game.player.state);
  ok(s === 'supreme', 'tecla T aciona o supremo');
  await W8(pg, 1100);
  ok(errs.length === 0, 'sem erros ' + errs.slice(0, 3).join(' | '));
  await b.close();
  // toque
  const b2 = await chromium.launch();
  const ctx = await b2.newContext({ ...devices['Pixel 7 landscape'] });
  const p2 = await ctx.newPage(); const e2 = []; p2.on('pageerror', e => e2.push(e.message));
  await p2.goto('http://localhost:8765/index.html');
  await p2.waitForFunction(() => window.__hosp && __hosp.extraLoaded, null, { timeout: 30000 });
  await p2.evaluate(() => { usingTouch = true; startStage(6, save.known[0]); });
  await W8(p2, 900);
  await p2.evaluate(() => { game.fury = furyMax(); game.tip = null; });
  const bt = await p2.evaluate(() => { const b = touchButtons().find(b => b.k === 'supreme'); const r = document.querySelector('canvas').getBoundingClientRect(); return [r.left + b.x * r.width / 896, r.top + b.y * r.height / 504]; });
  await W8(p2, 200);
  await p2.screenshot({ path: out + 'supremo-toque.png' });
  const cdp = await ctx.newCDPSession(p2);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: bt[0], y: bt[1], id: 1 }] });
  await W8(p2, 80);
  s = await p2.evaluate(() => game.player.state);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  ok(s === 'supreme', 'botão SUPREMO no toque');
  ok(e2.length === 0, 'sem erros no celular ' + e2.join(' | '));
  await b2.close();
})();
