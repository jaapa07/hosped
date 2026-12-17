import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(viewport=dict(width=896,height=504))
 t.goto('http://127.0.0.1:8765');t.wait_for_function("window.__hosp && __hosp.extraLoaded && __hosp.scene==='title'")
 t.evaluate("()=>{for(const h of HEROES)ficha94(h.id).venceu=true}") # sessão descartável do teste
 print(t.evaluate("""()=>{const ok=(b,s)=>{if(!b)throw Error(s)};const out=[];
 for(let id=1;id<=20;id++){
 function cast(on){
 troca93(id,on);startStage(0,id);const g=game,p=g.player;p.x=300;p.y=376;p.hp=p.maxHp*.5;p.facing=1;p.poison={t:5};
 const obs=[],orig=damage;
 damage=(e,n,f,o)=>{obs.push([e.x,n]);return true};
 try{
 for(let x of [372,451,585,631,709,825]){let e=new Fighter(3,x,p.y);e.provoked=true;e.hp=40;e.maxHp=100;g.enemies.push(e)}
 impact87(p,100);for(let q of g.queued)q.fn();
 let e=g.enemies[0];return [obs,e.burn?.t,e.frozen,e.vz,g.dome,g.fury,p.hp,p.invul,p.poison?.t]
 }finally{damage=orig}
 }
 let a=cast(false),b=cast(true),c=cast(true),d=cast(false);
 ok(b[0][0][1]>=a[0][0][1]*1.099,'power '+id);ok(JSON.stringify(a)===JSON.stringify(d)&&JSON.stringify(b)===JSON.stringify(c),'stack '+id);
 ok(b[0].length>a[0].length||JSON.stringify(b.slice(1))!==JSON.stringify(a.slice(1))||b[0].some(([x,n],j)=>n>a[0][j][1]*1.101),'bonus '+id);
 out.push(id)}
 troca93(13,true);troca93(6,false);startStage(0,13);let g=game;let e=new Fighter(6,210,g.player.y);e.state='ko';g.enemies=[e];possess(e);ok(!ativa93(g.player.heroId),'troca');loadSlot(prefs.slot);ok(ativa93(13)&&!ativa93(6),'save');
 startStage(0,6,'espelho');spawnEnemy('sombra91',1);let f=game.enemies[0];f.state='idle';f.pulso=1;game.t=2;tick91(game,.02);ok(game.hazards.length,'hazard');drawStage();
 return [out,frameErr82]}"""))
