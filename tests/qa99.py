from playwright.sync_api import sync_playwright
import os,sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('EXE'),args=['--no-sandbox','--disable-gpu'])
 for mobile in [False,True]:
  t=b.new_page(viewport=dict(width=844 if mobile else 896,height=390 if mobile else 504),has_touch=mobile,is_mobile=mobile,device_scale_factor=2 if mobile else 1)
  t.on('pageerror',lambda e:print(e))
  t.on('console',lambda m:print(m.text[:170]) if m.type=='error' else None)
  t.goto('http://127.0.0.1:'+sys.argv[1]);t.wait_for_function("window.__hosp&&__hosp.extraLoaded&&scene==='title'")
  def shot(n):
   if not mobile:t.screenshot(path='Hospedeiro-9.9-'+n+'.png')
  def click(x,y):
   X,Y=t.evaluate('([x,y])=>[viewOX+x*viewScale,viewOY+y*viewScale]',[x,y])
   if mobile:t.touchscreen.tap(X,Y)
   else:t.mouse.click(X,Y)
  def wait(x):
   try:t.wait_for_function(x,timeout=5500)
   except:
    print(t.evaluate('[scene,game?.aula,game?.player?.state,game?.player.x,game?.possessed,frameErr82]'));raise
  shot('Inicio');click(153,361);wait('game?.aula===1')
  if mobile:
   d=t.context.new_cdp_session(t)
   def drag(typ,x):
    d.send('Input.dispatchTouchEvent',{'type':typ,'touchPoints':[] if not x else [{'x':x,'y':301}]})
   drag('touchStart',124);drag('touchMove',214)
  else:t.keyboard.down('d')
  wait('game.aula===2')
  if mobile:drag('touchEnd',0)
  else:t.keyboard.up('d')
  for i,(key,cmd) in enumerate(zip('jeut',['attack','possess','eco','supreme'])):
   if mobile:click(*t.evaluate('k=>{let b=touchButtons().find(b=>b.k===k);return [b.x,b.y]}',cmd))
   else:t.keyboard.press(key)
   wait('game.aula==='+str(3+i))
   if i==0:shot('Aula')
  click(438,206);wait("scene==='map'");wait("uiButtons.some(b=>b.label==='Conquistas')");shot('Mapa');click(474,66);wait("scene==='records'");shot('Legado')
  assert t.evaluate("reg98().aula&&save.known.length===1&&save.kos===0&&!frameErr82")
  print(mobile,t.evaluate("""()=>{startStage(6,13);game.t=122;game.maxStreak=13;game.possessed=3;let g=game;finishStage(true);finishStage(true);let s=reg98();return [frameErr82,s.partidas,s.combo,s.posses,s.bonus,s.trofeus]}"""))
  t.close()
