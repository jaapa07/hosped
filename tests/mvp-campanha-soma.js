// Soma os resultados de várias execuções de mvp-campanha.js. Uso: node tests/mvp-campanha-soma.js log1 log2 ...
const fs=require('fs');const T={};
for(const f of process.argv.slice(2)){for(const l of fs.readFileSync(f,'utf8').split('\n'))if(l.startsWith('TAB ')){const t=JSON.parse(l.slice(4));for(const[n,v]of Object.entries(t)){const a=T[n]=T[n]||{tier:v.tier,chegou:0,venceu:0,tent:0,tempo:0,hp:0,nivel:0};for(const k of['chegou','venceu','tent','tempo','hp','nivel'])a[k]+=v[k]}}}
console.log('ilha | perigo | chegou | venceu | tentativas | vida final % | nível');
for(const[n,t]of Object.entries(T))console.log([n,t.tier,t.chegou,t.venceu,(t.tent/t.chegou).toFixed(2),t.venceu?Math.round(t.hp/t.venceu):'-',t.venceu?(t.nivel/t.venceu).toFixed(1):'-'].join(' | '));
