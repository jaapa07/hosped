import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(viewport=dict(width=896,height=504))
 t.goto('http://127.0.0.1:8765');t.wait_for_function("window.__hosp && __hosp.extraLoaded && __hosp.scene==='title'")
 t.evaluate("()=>{for(const h of HEROES)ficha94(h.id).venceu=true}") # sessão descartável do teste
 print(t.evaluate("""()=>{save.known=HEROES.map(h=>h.id);const results=[];
 if(!SLOTS.every(s=>equippedItem(s)))throw Error("kit");
 for(let i=1;i<=20;i++){
 startStage(0,i);troca93(i,true);let g=game,p=g.player;p.x=360;p.y=385;p.facing=1;p.hp=p.maxHp*.6;
 let e=new Fighter(2,475,385,{state:'idle',facing:-1});e.maxHp=e.hp=10000;e.invul=0;e.provoked=true;g.enemies=[e];g.fury=furyMax();
 if(!supremeReady()||!SUP87[i].naturalWidth)throw Error('ready '+i);
 startSupreme(p);p.t=.51;updateSupreme(p,.01);g.t=g.ult87.start+.61;drawStage();
 if(!(e.hp<10000))throw Error('hit '+i+' '+e.hp);
 let hp=e.hp;updateSupreme(p,.02);if(hp!==e.hp)throw Error('duplicado');
 for(let d of [-1,1])for(let st of ['guard','run','attack','supreme','power','dash','jump','airatk','down','dodge']){p.facing=d;p.state=st;p.clip='soco';for(let k=0;k<8;k++){p.t=p.anim=k*.069;drawFighter(p)}}
 results.push(i);
 }return [results,frameErr82]}"""))
 data=t.evaluate("""()=>{let c=document.createElement('canvas');c.width=1400;c.height=1080;let o=c.getContext('2d');for(let i=0;i<20;i++){
 choice8=i+1;preview81=3;ctx.fillStyle='#15132b';ctx.fillRect(0,0,896,504);mannequin81(.53);let x=i%5*280,y=Math.floor(i/5)*270;o.fillStyle='#15132b';o.fillRect(x,y,278,268);o.drawImage(cv,22,108,311,276,x+9,y+2,260,231);o.font='bold 15px sans-serif';o.fillStyle='#fff';o.fillText(heroById(i+1).nome,x+16,y+230);o.fillStyle=U87[i+1][1];o.fillText(U87[i+1][0],x+16,y+251)
 }return c.toDataURL().split(',')[1]}""")
 open('Hospedeiro-9.3-Supremos.png','wb').write(base64.b64decode(data))
