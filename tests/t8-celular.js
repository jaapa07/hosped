const { chromium, devices } = require('playwright');
const out = process.env.SHOTS || '/tmp/';
const W8 = (pg, ms) => pg.waitForTimeout(ms);
(async () => {
  const b = await chromium.launch();
  for (const dn of ['iPhone 13 landscape', 'Pixel 7 landscape']) {
    const d = devices[dn]; const tag = dn.split(' ')[0];
    const ctx = await b.newContext({ ...d }); const pg = await ctx.newPage(); const errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    const cdp = await ctx.newCDPSession(pg);
    const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
    const tap = async (x, y) => { await T('touchStart', [[x, y, 1]]); await W8(pg, 60); await T('touchEnd', []); await W8(pg, 200); };
    // posição CSS de um botão (por rótulo), com deslocamento opcional
    const at = (lab, edge) => pg.evaluate(([lab, edge]) => { const bt = uiButtons.find(b => b.label && String(b.label).startsWith(lab)); if (!bt) return null; if (edge) return [viewOX + bt.x * viewScale - edge, viewOY + (bt.y + bt.h / 2) * viewScale]; return [viewOX + (bt.x + bt.w / 2) * viewScale, viewOY + (bt.y + bt.h / 2) * viewScale]; }, [lab, edge || 0]);
    const ok = (c, m) => console.log(tag, (c ? 'OK  ' : 'FAIL') + ' ' + m);
    await pg.goto('http://localhost:8765/index.html');
    await pg.waitForFunction(() => window.__hosp && __hosp.scene === 'title', null, { timeout: 30000 });
    await pg.waitForFunction(() => __hosp.extraLoaded, null, { timeout: 30000 });
    const info = await pg.evaluate(() => ({ bw: cv.width, css: cv.style.width, rs: renderScale, vs: viewScale, ox: viewOX }));
    ok(info.bw > 896, 'resolução nativa ' + JSON.stringify(info));
    await pg.screenshot({ path: out + `m2-${tag}-title.png` });
    let p = await at('Entrar'); await tap(p[0], p[1]);
    ok(await pg.evaluate(() => __hosp.scene) !== 'title', 'tocar Entrar → ' + await pg.evaluate(() => __hosp.scene));
    await pg.evaluate(() => { if (__hosp.scene !== 'map') goMap(); }); await W8(pg, 300);
    // toque 8 px CSS à esquerda da borda do botão Inventário (botão pequeno)
    p = await at('Inventário', 8); await tap(p[0], p[1]);
    ok(await pg.evaluate(() => __hosp.scene) === 'inventory', 'botão pequeno aceita toque perto da borda');
    p = await at('Voltar'); await tap(p[0], p[1]);
    ok(await pg.evaluate(() => __hosp.scene) === 'map', 'voltar por toque');
    // fase: analógico na faixa preta + soco ao mesmo tempo
    await pg.evaluate(() => { __hosp.startStage(6, 13); __hosp.game.player.invul = 999; }); await W8(pg, 600);
    const x0 = await pg.evaluate(() => __hosp.game.player.x);
    const sx = info.ox > 20 ? info.ox / 2 : 60, sy = d.viewport.height * 0.7;
    await T('touchStart', [[sx, sy, 1]]);
    for (let i = 1; i <= 6; i++) { await T('touchMove', [[sx + i * 8, sy, 1]]); await W8(pg, 30); }
    const bt = await pg.evaluate(() => { const b = touchButtons()[0]; return [viewOX + b.x * viewScale, viewOY + b.y * viewScale]; });
    await T('touchStart', [[sx + 48, sy, 1], [bt[0], bt[1], 2]]); await W8(pg, 80);
    const st = await pg.evaluate(() => __hosp.game.player.state);
    await T('touchEnd', [[sx + 48, sy, 1]]); await W8(pg, 700);
    await pg.screenshot({ path: out + `m2-${tag}-stage.png` });
    await T('touchEnd', []); await W8(pg, 100);
    const x1 = await pg.evaluate(() => __hosp.game.player.x);
    ok(x1 > x0 + 20, `analógico começando na faixa preta move (${Math.round(x0)}→${Math.round(x1)})`);
    ok(st === 'attack', 'soco junto com o analógico (multitoque): ' + st);
    ok(await pg.evaluate(() => !touch.stick && !Object.keys(touch.buttons).length && !keys.attack), 'nada fica preso ao soltar');
    // partículas
    await pg.evaluate(() => { for (let i = 0; i < 2000; i++) particles.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, life: 5, max: 5, col: '#fff', size: 2 }); }); await W8(pg, 100);
    ok(await pg.evaluate(() => particles.length) <= 350, 'teto de partículas ' + await pg.evaluate(() => particles.length));
    // troca de app → pausa
    await pg.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await W8(pg, 100);
    ok(await pg.evaluate(() => __hosp.scene) === 'pause', 'pausa ao sair do app');
    await pg.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); });
    p = await at('Continuar'); await tap(p[0], p[1]);
    ok(await pg.evaluate(() => __hosp.scene) === 'stage', 'continuar por toque');
    // celular em pé → pausa
    ok(await pg.evaluate(() => isFullscreen()), 'entrou em tela cheia no primeiro toque');
    await pg.evaluate(() => document.exitFullscreen()); await W8(pg, 300);
    await pg.setViewportSize({ width: d.viewport.height, height: d.viewport.width }); await W8(pg, 400);
    ok(await pg.evaluate(() => __hosp.scene) === 'pause', 'pausa com celular em pé');
    await pg.screenshot({ path: out + `m2-${tag}-portrait.png` });
    await pg.setViewportSize(d.viewport); await W8(pg, 300);
    ok(await pg.evaluate(() => cv.width) === info.bw, 'resolução volta ao girar');
    // ajustes
    await pg.evaluate(() => { settingsBack = 'title'; scene = 'settings'; }); await W8(pg, 200);
    await pg.screenshot({ path: out + `m2-${tag}-settings.png` });
    console.log(tag, 'ERRS', JSON.stringify(errs));
    await ctx.close();
  }
  await b.close();
})();
