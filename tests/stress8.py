import os
from playwright.sync_api import sync_playwright
with sync_playwright() as P:
 b=P.chromium.launch(executable_path=os.getenv('EXE'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':896,'height':504})
 errors=[]
 p.on('pageerror',lambda e:errors.append(e.stack))
 p.goto(os.getenv('URL','http://127.0.0.1:8765'));p.wait_for_function('window.__hosp&&__hosp.extraLoaded&&scene==="title"')
 p.set_default_timeout(90000)
 print(p.evaluate("""()=>{let high=0,maxActors=0;for(let m=0;m<40;m++){
 const i=m%8;startStage(world8[i][2],m%20+1,'limiar'+i);const g=game
 g.player.invul=5000;g.player.x=300
 for(let f=0;f<900;f++){
 if(g.over)throw Error('fim precoce')
 if(f%113===0)pressed.jump=true
 updateStage(1/60);pressed.jump=false
 if(f%225===0)drawStage()
 if(!Number.isFinite(g.player.y+g.player.x+g.player.hp+g.player.z+g.t))throw Error('estado numérico inválido')
 high=Math.max(high,particles.length);maxActors=Math.max(maxActors,g.enemies.length)
 }
 finishStage(false);game=null;goMap()
 }
 return {cycles:40,updates:36000,peakParticles:high,peakEnemies:maxActors,saveBytes:new Blob([JSON.stringify(save)]).size}}"""))
 p.wait_for_timeout(1050)
 assert not errors,errors
 assert p.evaluate('scene')=='map'
 print('OK sem troca de cena atrasada')
