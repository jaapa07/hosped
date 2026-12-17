import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(viewport=dict(width=896,height=504))
 t.goto('http://127.0.0.1:8765');t.wait_for_function("window.__hosp && __hosp.extraLoaded && __hosp.scene==='title'")
 t.evaluate("()=>{for(const h of HEROES)ficha94(h.id).venceu=true}") # sessão descartável do teste
 t.on('pageerror',lambda e: print('ERROR',e))
 for name,script in [('Vitrine',"open8(5);choice8=13;troca93(13,true);hall8()"),('Jornadas',"open7(6);hub7()"),('Lendarias',"""let c=document.createElement('canvas');c.width=1200;c.height=1024;let o=c.getContext('2d');
 home8().hide=true;
 for(let i=1;i<=20;i++){
 troca93(i,true);ctx.fillStyle='#131126';ctx.fillRect(0,0,896,504);dressed87(i,0,150,314,.97,1);let x=(i-1)%5*240,y=Math.floor((i-1)/5)*256;
 o.drawImage(cv,30,106,240,254,x,y,240,254);
 o.font='bold 14px sans-serif';o.fillStyle=catalogo93[i].colors[2];o.textAlign='center';o.fillText(catalogo93[i].name,x+120,y+235);o.fillStyle='#cccde7';o.font='bold 12px sans-serif';o.fillText(heroById(i).nome.toUpperCase(),x+120,y+23);
 }home8().hide=false;return c.toDataURL().split(',')[1]""")]:
  data=t.evaluate("()=>{"+script+";return cv.toDataURL().split(',')[1]}")
  open('Hospedeiro-9.3-'+name+'.png','wb').write(base64.b64decode(data))
 print(t.evaluate("""()=>{const ok=(v,s)=>{if(!v)throw Error(s)};
 for(let i=1;i<=20;i++){ok(ativa93(i),'on');let stats=JSON.stringify(gear());troca93(i,false);ok(!ativa93(i)&&stats===JSON.stringify(gear()),'stats-base');troca93(i,true)}
 startStage(0,13);for(let i=1;i<21;i++)for(let j=i+1;j<21;j++){game.chain=[j,i];fuse7(game)}
 ok(Object.keys(livro91().pares).length===190,'pairs');
 for(let m of Object.keys(rotas91)){
 startStage(0,13,m);let g=game,p=g.player;g.t=2;g.tutorial=false;updateStage(.02);drawStage();
 if(m==='dupla'){let x=g.echo91.x;teclas91.add('ArrowRight');teclas91.add('KeyM');teclas91.add('KeyN');dupla91(g,.1);ok(g.echo91.x>x&&g.dome>0,'dupla');drawStage();continue}
 if(m==='torre'){finishStage(false);ok(livro91().top.length,'torre');continue}
 if(m==='tempo'){g.t=91;updateStage(.02);ok(g.over,'tempo');continue}
 for(let step=0;step<100&&!g.over;step++){
 if(g.escolha91)escolher91(g,0);
 for(let e of [...g.enemies]){if(e.alive){e.x=p.x;e.y=p.y;e.state='idle';e.invul=0;damage(e,99999,p,{heavy:true,unblockable:true});if(m==='lenda'&&e.alvo91){e.yield7=true;possess(e)}}}
 g.hitstop=0;updateStage(.14);drawStage()
 }
 ok(g.over&&resultData.win,m+' '+g.zoneIdx+' '+g.wave7)
 }
 return [frameErr82,livro91().ends]}"""))
