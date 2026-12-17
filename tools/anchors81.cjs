const exec=require('child_process').execSync,out={}
for(let i=1;i<=20;i++)for(let [k,path,n] of [['h','herois/',8],['a','ataque/',4],['c','combos/A',14],['v','especiais/movimentos/',4],['g','especiais/golpes/',4]]){
 let file='assets/'+path+String(i).padStart(2,'0')+'.webp'
 const p=exec('convert '+file+' -alpha extract -depth 8 gray:-',{maxBuffer:4e6})
 if(p.length!==n*192*192)throw Error(file+p.length)
 out[k+i]=[]
 for(let f=0;f<n;f++){
 let pts=[]
 for(let y=0;y<192;y++)for(let x=0;x<192;x++)if(p[(n*y+f)*192+x]>130)pts.push([x,y])
 if(!pts.length)throw Error(file)
 const q=(a,v)=>a[Math.floor((a.length-1)*v)],top=q(pts,.009)[1],bottom=q(pts,.994)[1],H=bottom-top
 const range=(a,b)=>pts.filter(([x,y])=>y>=top+a*H&&y<=top+b*H).map(p=>p[0]).sort((x,y)=>x-y)
 const head=range(.05,.22),body=range(.34,.6),hand=range(.28,.65),feet=range(.77,1)
 let X=x=>Math.round((x-96)*.6),Y=y=>Math.round((y-187)*.6)
 const hx=q(head,.51),bx=q(body,.47),mid=q(feet,.5)
 const toe=left=>{let part=pts.filter(([x,y])=>(left?x<mid:x>=mid)&&y>=top+H*.68),bt=q(part,.974)?.[1]||bottom;let Xs=part.filter(([x,y])=>y>bt-H*.08).map(p=>p[0]).sort((a,b)=>a-b);return [X(q(Xs,.5)||mid),Y(bt)]}
 const palm=q(hand,.94),py=pts.filter(([x,y])=>x>=palm&&y>=top+.28*H&&y<=top+.65*H)
 out[k+i].push([X(hx),Y(top),X(bx),Y(top+H*.48),X(palm),Y(q(py,.5)?.[1]||top+.5*H),...toe(true),...toe(false),Math.round(.6*H)])
 }}
require('fs').writeFileSync('anchors81.json',JSON.stringify(out))
console.log(Object.values(out).flat().length,out.h13.slice(0,2))
