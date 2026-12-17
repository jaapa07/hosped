import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(viewport=dict(width=896,height=504))
 t.goto('http://127.0.0.1:8765');t.wait_for_function("window.__hosp && __hosp.extraLoaded && __hosp.scene==='title'")
 t.evaluate("()=>{for(const h of HEROES)ficha94(h.id).venceu=true}") # sessão descartável do teste
 import json,os
 os.makedirs("sprites93",exist_ok=True)
 data=t.evaluate("""()=>{home8().hide=true;return catalogo93.slice(1)}""")
 for item in data:
  i=item['body']
  buf,index=t.evaluate("""id=>{troca93(id,true);const c=document.createElement('canvas');c.width=7*192;c.height=5*192;let o=c.getContext('2d'),frames=[];
 for(const [k,source] of Object.entries({h:IMG.hero,c:IMG.cmb,g:IMG.gol,v:IMG.mov,a:IMG.atk})){
 let key=k+id;mount81[key].forEach((a,fr)=>{const n=frames.length,s=trajeFrame(source[id],key,fr,192,96,187,k==='c'?14:0,a);
 if(!s)throw Error(key);let x=n%7*192,y=Math.floor(n/7)*192;o.drawImage(s[0],x,y);
 frames.push({key,fr,x,y})})}return [c.toDataURL().split(',')[1],frames]}""",i)
  assert len(index)==34
  item['frames']=index
  open('sprites93/'+item['sku']+'.png','wb').write(base64.b64decode(buf))
 json.dump({'tile':192,'pivot':[96,187],'skins':data},open('sprites93/catalogo.json','w'),ensure_ascii=False,indent=1)
