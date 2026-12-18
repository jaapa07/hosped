// Avaliação do MVP: tempo de carregamento com rede 4G simulada. Uso: node tests/mvp-carga.js [url]
const { chromium } = require('playwright');
const URL=process.argv[2]||'http://localhost:8765/index.html';
(async()=>{const b=await chromium.launch();
for (const [nome,mbps,lat] of [['4G bom (10 Mbps)',10,40],['4G fraco (4 Mbps)',4,80]]){
const ctx=await b.newContext({viewport:{width:896,height:504}});const pg=await ctx.newPage();
const cdp=await ctx.newCDPSession(pg);await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:lat,downloadThroughput:mbps*1e6/8,uploadThroughput:1e6/8});
const t0=Date.now();await pg.goto(URL,{waitUntil:'commit'});
let first=null;try{await pg.waitForFunction(()=>window.__hosp,null,{timeout:200000});first=Date.now()-t0;}catch(e){}
let title=null;try{await pg.waitForFunction(()=>window.__hosp&&__hosp.scene==='title',null,{timeout:300000,polling:250});title=Date.now()-t0;}catch(e){}
let extra=null;try{await pg.waitForFunction(()=>__hosp.extraLoaded,null,{timeout:300000,polling:500});extra=Date.now()-t0;}catch(e){}
console.log(nome,JSON.stringify({tela_carregando_s:first&&+(first/1000).toFixed(1),titulo_s:title&&+(title/1000).toFixed(1),tudo_s:extra&&+(extra/1000).toFixed(1)}));
await ctx.close();}
await b.close();})();
