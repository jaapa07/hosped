import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('EXE'),args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(viewport=dict(width=896,height=504))
 errors=[]
 t.on('pageerror',lambda e:errors.append(e.stack))
 t.goto(os.getenv('URL','http://127.0.0.1:8765/'));t.wait_for_function("window.__hosp && __hosp.extraLoaded && __hosp.scene==='title'")
 ev=t.evaluate
 def click(x,y):
  t.mouse.click(x,y);t.wait_for_timeout(150);assert not errors,errors
 ev("""()=>{save.known=[13,14,15];save.level=50;save.former=[14,15];for(let j=1;j<=8;j++){const it=addItem('S03-'+j,true);save.equip[SLOTS[j-1]]=it.u}gearCache=null;open8()}""")
 t.wait_for_timeout(250)
 for x,y in [(593,140),(783,140),(600,190)]:
  click(x,y);ev('uiButtons.find(o=>String(o.label).startsWith("← ")).cb()');t.wait_for_timeout(170)
  assert ev('scene')=='sanctuary'
 # v8.5: sem aba Visuais (equipamento só dá atributos); a prévia só roda se VISUAL_EQUIP for religado
 if ev('VISUAL_EQUIP'):
  click(450,80)
  for i in range(3):
   click(69+i*102,402);assert ev('preview81')==i
   t.screenshot(path='/tmp/pose81'+str(i)+'.png')
  click(181,444);ev('goMap();open8()');assert ev('choice8')==14
 else:
  assert not ev('uiButtons.some(b=>b.label==="Visuais")')
 print(ev("""()=>{let n=0;for(const [key,arr] of Object.entries(mount81)){
 let id=+key.slice(1),f={heroId:id,anim:0,facing:1,t:.1,clip:'soco',state:key[0]==='c'?'attack':'idle'}
 for(const a of arr){if(a.length!==11||!a.every(Number.isFinite))throw Error(key);for(let d of [-1,1]){f.facing=d;let rig={a,preview:true};wings81(f,150,300,.6,rig);armor8(f,150,300,.6,true,rig);armor8(f,150,300,.6,false,rig);wear7(f,150,300,.6,rig);n++}}}
 const put=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};persist();if(!storageWarning81)throw Error('aviso');Storage.prototype.setItem=put;persist();if(storageWarning81)throw Error('recuperação');return n}"""))
 assert not errors,errors
 print('OK navegação, prévia, corpo escolhido, encaixes, aviso e recuperação')
