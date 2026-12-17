import os
import sys,json,statistics as st
from playwright.sync_api import sync_playwright
with sync_playwright() as P:
 b=P.chromium.launch(executable_path=os.getenv('EXE'),args=['--no-sandbox','--disable-gpu'])
 for mobile in (False,True):
  p=b.new_page(viewport={'width':844 if mobile else 896,'height':390 if mobile else 504},device_scale_factor=2 if mobile else 1,has_touch=mobile,is_mobile=mobile)
  p.on('pageerror',lambda e:print(e.stack))
  p.add_init_script('let seed8=5678; Math.random=()=>((seed8=Math.imul(1664525,seed8)+1013904223>>>0)/4294967296)')
  p.goto('http://127.0.0.1:'+sys.argv[1]);p.wait_for_function('window.__hosp&&__hosp.extraLoaded&&scene==="title"')
  print('touch' if mobile else 'pc',p.evaluate('[Math.round(performance.now()),cv.width,cv.height]'),flush=True)
  for m in ['campanha']+(['limiar2'] if len(sys.argv)>2 else []):
   d=p.evaluate('''async m=>{startStage(6,13,m);game.player.invul=999;game.player.x=510;for(let i=0;i<6;i++)spawnEnemy(null,i%2?1:-1);game.enemies.forEach((e,i)=>{e.x=210+i*90;e.state='idle';e.provoked=true});const a=[];let last=await new Promise(requestAnimationFrame);for(let i=0;i<145;i++){let n=await new Promise(requestAnimationFrame);if(i>=25)a.push(n-last);last=n}return a}''',m)
   print(m,round(1000/st.mean(d),1),round(sorted(d)[113],1),sum(v>50.1 for v in d),flush=True)
  p.close()
