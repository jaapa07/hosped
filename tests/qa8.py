import os
from playwright.sync_api import sync_playwright
with sync_playwright() as P:
 b=P.chromium.launch(executable_path=os.getenv('EXE'),args=['--no-sandbox','--disable-gpu'])
 for touch in (False,True):
  pg=b.new_page(viewport=dict(width=844 if touch else 896,height=390 if touch else 504),has_touch=touch,is_mobile=touch,device_scale_factor=2 if touch else 1)
  errors=[]
  pg.on('pageerror',lambda e:errors.append(e.stack))
  pg.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
  pg.goto(os.getenv('URL','http://127.0.0.1:8765'));pg.wait_for_function('window.__hosp&&__hosp.extraLoaded&&scene==="title"')
  e=pg.evaluate
  def snap(n):
   pg.wait_for_timeout(100)
   assert not errors,errors
   if not touch:pg.screenshot(path='/tmp/v8'+str(n)+'.png')
  def hit(x,y):
   x,y=e('([x,y])=>[viewOX+x*viewScale,viewOY+y*viewScale]',[x,y])
   (pg.touchscreen.tap if touch else pg.mouse.click)(x,y)
   pg.wait_for_timeout(190)
  e('save.known=[13,14,15,16];save.former=[13,14,15];save.coins=1000;goMap()');snap('map')
  hit(345,26);assert e('scene')=='sanctuary',e('scene')
  snap('ref');hit(695,355);assert e('home8().rank')==2
  hit(692,305);assert e('save.cons.C01')>=5
  e('''()=>{for(let i=1;i<=8;i++){let v=addItem("S03-"+i,true);save.equip[SLOTS[i-1]]=v.u}gearCache=null}''')
  names=['Refúgio','Dimensões','Visuais','Vínculos','Nêmesis']
  for i in [2,3,4,1]:
   if i==2 and not e('VISUAL_EQUIP'):continue  # v8.5: sem aba Visuais
   bx=e('n=>{const b=uiButtons.find(o=>o.label===n);return b&&[b.x+b.w/2,b.y+b.h/2]}',names[i])
   hit(bx[0],bx[1]);assert e('page8')==i;snap('tab'+str(i))
  hit(118,250);assert e('game.realm8')==0
  print('OK menus',touch,flush=True)
  for i in range(8):
   e("""i=>{startStage(world8[i][2],13,'limiar'+i);game.player.invul=999;game.player.x=300;game.t=3;game.bannerT=0;game.tipT=0}""",i)
   snap(i)
   print(i,e("""()=>{let g=game;
   for(let k=0;k<800&&!g.over;k++){
    if(k%40===0)pressed.attack=true
    if(k%120===119)for(let f of [...g.enemies])if(f.alive)knockOut(f,1,g.player)
    updateStage(1/60);pressed.attack=false
    if(k%35===0)drawStage()
    if(g.bossDown)finishStage(true)
    if(!Number.isFinite(g.player.hp+g.player.x+g.player.z))throw Error('NaN')
   }
   if(!g.over||!home8().wins[g.realm8]||save.cleared.length)throw Error('progresso '+g.realm8)
   scene='result';return resultData.report.name}"""),flush=True)
   if i==5:snap('res')
  print(e("""()=>{function ck(v,x){if(!v)throw Error(x)}
  const a=home8();startStage(6,13);spawnEnemy(null,1);let f=game.enemies[0];f.state='ko';f.koTime=.001;updateStage(.04);ck(a.rival,'rival')
  startStage(6,13);game.t=6;game.locked=true;chase8(game);let n=game.enemies.find(k=>k.nem8);ck(n,'perseguição');knockOut(n,1,game.player);ck(!a.rival,'baixa')
  let old=[save.coins,save.xp,save.kos,save.lastWin];startStage(6,13,'treino');updateStage(.02);f=game.enemies[0];f.x=game.player.x+20;ck(throw8(game,game.player),'arremesso');knockOut(f,1,game.player);game.t=30;updateStage(.02);ck(scene==='sanctuary'&&JSON.stringify(old)===JSON.stringify([save.coins,save.xp,save.kos,save.lastWin]),'treino')
  startStage(6,13);game.chain=[14,15];useEco();spawnEnemy(null,1);for(let i=0;i<60;i++)updateStage(.016)
  a.bonds[14]={v:-4,n:3};soul7().h=15;game.t=13;tick8(game,.02);ck(game.player.heroId===14,'revolta')
  ck(parseCode(exportCode(save)).sanctuary.rank===2,'exportação')
  return 'OK rival, treino, eco, revolta, exportação'}"""),flush=True)
  print(e("""()=>{function ck(ok,s){if(!ok)throw Error(s)}
  save.inv=[];save.equip={};save.level=50;gearCache=null
  for(let i=1;i<=10;i++){
  for(let j=1;j<=8;j++){let it=addItem('S'+pad2(i)+'-'+j,true);save.equip[SLOTS[j-1]]=it.u}
  gearCache=null;for(let h=1;h<=20;h++){startStage(6,h);game.player.x=362;drawFighter(game.player);ck(Number.isFinite(game.player.hp),'vida')}}
  let a=home8();a.rival={id:14,place:6,level:3,move:'soco',trip:0,gear:'S03-1'}
  startStage(6,13);let g=game;g.t=6;g.locked=true;chase8(g);let n=g.enemies.find(o=>o.nem8);ck(n.boss,'regente');drawStage();knockOut(n,1,g.player);ck(!g.bossDown&&!g.portal,'portal indevido')
  for(let i=0;i<8;i++){startStage(i,13,'arena');g=game;spawnEnemy('chefe',1);let f=g.enemies[0];f.state='idle';f.hp=1;bossTick(f,.01,g.player);ck(g.stolen8>0,'roubo');for(let q of g.queued)q.fn();drawStage()}
  startStage(6,13);g=game;spawnEnemy('elite',1);let f=g.enemies[0];f.x=g.player.x+10;f.y=g.player.y;g.player.invul=0;ck(grab8(g,f),'agarrar');pressed.jump=true;updatePlayer(.016);pressed.jump=false;ck(!g.grip8,'soltar')
  g.chain=[14];a.bonds[14]={v:-5,n:4};g.t=13;soul7().h=10;tick8(g,.02);ck(!g.chain.length,'abandono')
  return 'OK 200 combinações renderizadas, regente, roubo dos 8 chefes, agarrão, fuga, abandono'}"""),flush=True)
  assert not errors,errors
  pg.close()
