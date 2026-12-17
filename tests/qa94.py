import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(viewport=dict(width=896,height=504))
 t.goto('http://127.0.0.1:8765');t.wait_for_function("window.__hosp && __hosp.extraLoaded && __hosp.scene==='title'")
 data=t.evaluate("""()=>{open8(5);choice8=13;hall8();return cv.toDataURL().split(',')[1]}""")
 open('Hospedeiro-9.4-Maestria.png','wb').write(base64.b64decode(data))
 print(t.evaluate("""()=>{const ok=(b,n)=>{if(!b)throw Error(n)};
 save.known=HEROES.map(h=>h.id);
 for(let id=1;id<=20;id++){
 home8().lendas93??={};home8().lendas93[id]=catalogo93[id].sku;ok(!ativa93(id),'teste antigo');
 startStage(6,id,'treino');marcar94(game,'ko');ok(!ficha94(id).ko,'treino');endPractice8(game);
 startStage(6,id);let f=ficha94(id);f.ko=99;f.sup=14;
 const p=game.player,e=new Fighter(id,p.x+52,p.y);e.provoked=true;e.hp=1;game.enemies=[e];impact87(p,9999);
 ok(f.ko===100&&f.sup===15,'impacto '+id);
 for(let i of [0,1,2,2]){startStage(i,id,'arena');spawnEnemy('chefe',1);knockOut(game.enemies[0],1,game.player)}
 ok(!apto94(id)&&f.chefes.length===3,'repete');
 startStage(3,id,'arena');spawnEnemy('chefe',1);knockOut(game.enemies[0],1,game.player);ok(apto94(id),'metas');
 startStage(6,id,'prova');game.t=76;updateStage(.02);ok(game.over&&!ativa93(id),'tempo');
 startStage(6,id,'prova');game.hits7=4;updateStage(.02);ok(game.over&&!ativa93(id),'golpes');
 startStage(6,id,'prova');game.hits7=3;updateStage(.01);ok(game.enemies[0].shadow91,'reflexo');knockOut(game.enemies[0],1,game.player);updateStage(.02);ok(game.over&&ativa93(id),'vitoria '+id);
 troca93(id,false);ok(!ativa93(id)&&disponivel93(id),'permanencia');troca93(id,true)
 }
 loadSlot(prefs.slot);return [HEROES.filter(h=>ativa93(h.id)).length,frameErr82]}"""))
