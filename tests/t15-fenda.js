// Execute com Playwright e servidor local. O teste usa um contexto descartável.
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(process.env.EXE?{executablePath:process.env.EXE,args:['--no-sandbox','--disable-gpu']}:{});try{
 const p=await b.newPage({viewport:{width:896,height:504}}),err=[]
 p.on('pageerror',e=>err.push(e.stack))
 await p.goto(process.env.URL||'http://127.0.0.1:8765/')
 await p.waitForFunction(()=>window.__hosp&&__hosp.extraLoaded&&__hosp.scene==='title')
 await p.evaluate(()=>{goMap();save.known=[13,14,15,16];save.former=[13,14,15]})
 await p.waitForTimeout(200);await p.mouse.click(330,75);await p.waitForTimeout(200)
 console.log(await p.evaluate(()=>{
 function check(b,n){if(!b)throw Error(n)}
 check(scene==='rift','abrir pelo mapa')
 const a=soul7();a.drain=true
 startStage(6,13);let g=game
 bond7(13,{heroId:14,x:200,y:340});bond7(13,{heroId:14,x:200,y:340});check(a.h===55,'pacto')
 g.chain=[14,15];useEco();check(g.ecoCd>0,'eco')
 for(const m of ['tempo','mem','sala','arena','coro','torre','ruina']){
 startStage(6,13,m);g=game;g.player.invul=999
 updateStage(.02)
 if(m==='coro'){const e=g.enemies[0];revolt7(e);check(g.enemies.some(o=>o.rebel7),'coro')}
 if(m==='tempo')g.t=91
 if(m==='ruina')finishStage(true)
 for(let i=0;i<24&&!g.over&&!g.bossDown;i++){
 for(const e of [...g.enemies])if(e.alive)knockOut(e,1,g.player)
 g.hitstop=0;updateStage(.48)
 }
 if(g.bossDown)finishStage(true)
 if(m==='torre'){check(g.wave7>5,'torre');finishStage(false)}
 check(g.over&&!save.cleared.length&&!save.memorias.length,m)
 }
 for(let h of [15,60,90]){
 a.h=h;save.cleared=[0,1,2,3,4,5,6];startStage(7,13);finishStage(true)}
 check(Object.keys(a.ends).length===3,'finais')
 const pts=talentEarned()
 open7(5)
 for(let i=0;i<2;i++){uiButtons=[];hub7();uiButtons.find(b=>b.label?.includes(i?'Confirmar reinício':'Novo Jogo+')).cb()}
 check(talentEarned()===pts&&save.cleared.length===0&&a.ng===1,'novo jogo')
 check(parseCode(exportCode(save)).abyss.ng===1,'exportar')
 return 'OK Fenda, pacto, Eco, sete desafios, três finais, NG+ e exportação'
 }))
 if(err.length)throw Error(err.join('\n'))
 }finally{await b.close()}
})()
