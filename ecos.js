'use strict';
// 8.8. Pigmentos e guarnições limitados aos pixels do corpo.
const formas88=['','faixa','tiara','visor','faixa','máscara','kabuto','selo','diadema','viseira','visor','carcaça','tiara','têmpora','tiara','têmpora','placas','chama','diadema','placas','selo'];
const metais88=['bd8058','5bbfff','f04446','8bebff','ba78ff','45cfb2','ec4671','ffc65a','70ed99','ffde91'];
function nivel88(it){return Math.min(4,1+Math.floor((it?.p||0)/2))}
function casco88(g,id,a,key,fr){
 const it=skin8('elmo',id);if(!it)return;
 const f=formas88[id],n=nivel88(it),color='#'+metais88[(Number(it.id.slice(1,3))||1)-1] ;
 const [x,y]=capacete81({heroId:id,state:key[0]==='h'&&fr>0&&fr<7?'run':'idle'},a[0],a[1],clamp(a[10]/100,.84,1.05),{key,fr});
 const [cx,cy]=seatHead87({key,fr,a},{heroId:id},x,y);
 g.save();g.translate(Math.round(96+cx/.6),Math.round(187+cy/.6));
 g.globalCompositeOperation='source-atop';
 const put=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const bar=(x,y,w)=>{put(x-1,y-1,w+2,6,'#22182d');put(x,y,w,4,color);put(x,y,w,1,'#ffdf99')};
 if(['kabuto','carcaça','viseira','placas','chama'].includes(f)){
 g.globalAlpha=.38;g.globalCompositeOperation='source-atop';put(-22,-12,44,24,color);g.globalCompositeOperation='source-atop';g.globalAlpha=1;
 if(f==='carcaça'||f==='viseira'){bar(-18,4,11);bar(-17,10,9)}
 else if(f==='kabuto'){bar(-19,9,12);bar(-20,15,10)}
 else if(f==='placas'){for(let j=0;j<3;j++)bar(-19+j*8,8-j*2,7)}
 else {for(let j=0;j<5;j++)put(-16+j*6,4-Math.abs(2-j)*2,3,6,color)}
 }else if(f==='têmpora'||f==='máscara'){bar(-16,7,13);bar(-15,12,9);put(-14,16,6,4,color)}
 else if(f==='selo'){bar(-6,5,13)}
 else {bar(-18,5,15);bar(-3,4,16);if(f==='faixa')bar(-21,10,8);if(f==='visor')bar(-15,10,20)}
 const dx=['kabuto','carcaça','viseira','têmpora','máscara','placas'].includes(f)?-12:1;
 const dy=dx<0?9:5;
 for(let j=-3;j<=3;j++){const w=4-Math.abs(j);put(dx-w,dy+j,2*w,1,'#28192a');if(w>1)put(dx-w+1,dy+j,2*w-2,1,n>1?'#ffd875':color)}
 put(dx-1,dy-1,2,2,'#fffbd8');
 for(let j=1;j<n;j++)put(dx-3*j,dy+5,2,3,n===4?'#67ffff':'#ffed9b');
 g.restore();
}
// 8.9. Iluminação e animação
function glow89(x,y,r,c,strength){
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=strength;
 const gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,c+'00');
 ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()
}
function light89(g){
 const p=g.player,x=p.x-g.camX,y=p.y-60;
 if(g.ult87){const t=g.t-g.ult87.start;if(t<1.3)glow89(g.ult87.x-g.camX,g.ult87.y-96,225,U87[g.ult87.id][1],.36*Math.sin(t*2.41))}
 if(g.hit89){const h=g.hit89,v=(g.t-h.t)/.22;
 if(v<1){glow89(h.x-g.camX,h.y,86,h.c,.45*(1-v));ctx.save();ctx.translate(h.x-g.camX,h.y);ctx.strokeStyle=h.c;ctx.globalAlpha=1-v;ctx.lineWidth=3;
 for(let i=0;i<9;i++){ctx.rotate(.698);ctx.beginPath();ctx.moveTo(6+v*32,0);ctx.lineTo(19+v*55+i%3*7,0);ctx.stroke()}ctx.restore()}}
 if(g.spirit)return;
 if(g.mix90?.until>g.t){const {a,b}=g.mix90;for(const [j,id] of [a,b].entries()){
 const k=g.t*3+j*Math.PI,X=x+Math.cos(k)*68,Y=y-56+Math.sin(k)*25;
 glow89(X,Y,53,U87[id][1],.45);ctx.drawImage(SUP87[id],X-21,Y-21,42,42)}}
 if(soul7().h<40||g.mode7==='trono'){glow89(x,y,115,'#fe217f',.22);for(let j=0;j<6;j++){ctx.fillStyle='#e15597';ctx.fillRect(x+Math.sin(j*8+g.t*3)*36,y+47-(g.t*48+19*j)%134,3,5)}}
}
// 9.0. Cada metade do par aplica seu modificador.
const poderes90=['','incêndio','alcance','armadura','fúria','corte duplo','execução','cura','gelo','atração','arco elétrico','bombardeio','purificação','rugido','lançamento','atordoamento','repulsão','veneno','drenagem','esmagamento','selamento'];
const nomes90={'6-13':'Tigre Ronin','5-18':'Assassina Carmesim','8-11':'Máquina Glacial','7-17':'Guardião Espiritual'};
function par90(a,b){return [Math.min(a,b),Math.max(a,b)].join('-')}
function nome90(a,b){return nomes90[par90(a,b)]||heroById(Math.min(a,b)).nome+' × '+heroById(Math.max(a,b)).nome}
function fusao90(g,a,b){
 const p=g.player,K=par90(a,b),ids=K.split('-').map(Number),has=i=>ids.includes(i);
 const s=soul7();s.pares??={};s.pares[K]=(s.pares[K]||0)+1;
 g.mix90={a,b,until:g.t+5};persist();
 const radius=has(2)?390:has(13)?304:217;
 ring(p.x,p.y,U87[a][1],radius,.49);ring(p.x,p.y,U87[b][1],radius*.72,.38);
 let count=0;
 for(const e of g.enemies.slice()){
 if(!e.alive||disguised(e))continue;
 const dist=Math.hypot(e.x-p.x,1.6*(e.y-p.y));
 if(dist>radius&&!(has(10)&&dist<456))continue;
 let amt=playerDmg(p.cls.dano)*(1.1+(has(19)&&dist<140?.82:0)+(has(6)&&e.hp<e.maxHp*.4?.9:0)+(has(13)?.25:0));
 if(!damage(e,amt,p,{special:true,heavy:true,kb:has(16)?510:105,knockdown:has(14),launch:410}))continue;
 count++;if(has(10))spawnBolt(p.x,p.y-125,e.x,e.y-45);
 if(has(1))e.burn={t:3,tick:.5,dmg:amt*.12};
 if(has(17))e.poison={t:4,tick:.5,dmg:amt*.09};
 if(has(9)&&!e.chefe)e.vx=clamp((p.x-e.x)*4,-400,400);
 if(has(8)||has(15)||has(20))e.frozen=(has(8)?1.9:has(15)?1.3:.85)*(e.boss?.3:1);
 if(has(20))e.guardUp=false;
 for(const t of [...(has(5)?[.3]:[]),...(has(11)?[.46,.74]:[])])g.queued.push({t,fn:()=>{if(!g.over&&e.alive){ring(e.x,e.y,U87[b][1],40,.26);damage(e,amt*.45,p,{special:true})}}});
 }
 if(has(3))g.dome=Math.max(g.dome,p.maxHp*.18);
 if(has(4))g.fury=Math.min(furyMax(),g.fury+18);
 if(has(12)){p.poison=p.burn=null;p.invul=Math.max(p.invul,1)}
 if(has(7)||has(18))healPlayer(p.maxHp*((has(7)?.1:0)+(has(18)?.04*Math.min(4,count):0)));
 showTip(nome90(a,b)+' · '+poderes90[a]+' + '+poderes90[b]+' · +15% por 5 s',3,true);
}
// 9.1. Pacto, missões e travessias.
const dia91=()=>Math.floor(Date.now()/86400000),semana91=()=>Math.floor((dia91()+3)/7);
function livro91(){
 const a=soul7();for(const k of ['pares','segredos','lendas'])if(!a[k]||typeof a[k]!=='object'||Array.isArray(a[k]))a[k]={};
 if(a.semana!==semana91()||!Array.isArray(a.top)){a.semana=semana91();a.top=[]}
 return a
}
const rotas91={
 diaria:['Ritual diário','Derrote três ondas em 90 s. Primeira vitória do dia vale 50 moedas.'],
 viagem:['Expedição','Cinco salas. Escolha uma bênção a cada vitória. Bônus só nesta viagem.'],
 lenda:['Caça lendária','Vença a guarda e possua o alvo dourado antes que desapareça.'],
 espelho:['Duelo secreto','Descubra uma fusão e derrote seu reflexo antes que ele desperte.'],
 trono:['O último chefe','Humanidade abaixo de 20 e uma fusão. Torne-se o chefe e vença os rebeldes.'],
 dupla:['Campanha em dupla','P1 usa WASD e J. P2 usa setas, M para atacar e N para proteger.'],
 torre:['Torre semanal','Suba até cair. As cinco melhores tentativas do save ficam no placar.'],
 tempo:['Sobrevivência','Resista durante 90 segundos. Troque de corpo para continuar vivo.']
};
let rota91='diaria',pair91=0;
function alvo91(){return 1+(dia91()*7+3)%20}
function painel91(btn,line,r,ok){
 const a=livro91(),keys=Object.keys(a.pares),par=keys[pair91%Math.max(1,keys.length)];
 const q=rota91,allowed=ok&&(q!=='espelho'||keys.length)&&(q!=='trono'||keys.length&&a.h<20);
 btn('‹ Desafios',42,127,220,()=>{tab7=0;info7=''});
 Object.entries(rotas91).forEach(([k,[name]],i)=>btn(name,42+i%2*195,178+(i>>1)*51,186,()=>{rota91=k;info7=''},k===q));
 btn(heroById(pick7).nome+'  ›',42,391,186,()=>pick7=save.known[(save.known.indexOf(pick7)+1)%save.known.length]);
 btn(a.voz?'Voz ligada':'Voz desligada',237,391,186,()=>{a.voz=!a.voz;persist();if(!a.voz)window.speechSynthesis?.cancel()},a.voz);
 line(rotas91[q][0],453,154,389,23,'#ffda97');
 const parts=rotas91[q][1].split('. ');
 parts.forEach((s,i)=>line(s,453,185+i*20,390,13));
 if(q==='torre'){
 line('Semana UTC · Top 5 local',453,235,375,15);
 for(let i=0;i<5;i++){let b=a.top[i];line((i+1)+'    '+(b?heroById(b.id).nome+'    ·    '+b.n+' andares':'—'),453,256+21*i,370,14)}
 }else{
 const lead=q==='lenda'?alvo91():pick7;
 drawPortrait(lead,452,234,80);
 line(q==='diaria'?(a.dia===dia91()?'Prêmio recebido':'Hoje · '+heroById(alvo91()).nome+' lidera'):q==='lenda'?heroById(lead).nome+' · '+Object.keys(a.lendas).length+'/20':q==='trono'?'Humanidade · '+a.h:r.nome,550,256,289,16,'#96efdf');
 line('Segredos · '+Object.keys(a.segredos).length+'/2    Fusão · '+keys.length+'/190',550,285,296,14);
 btn(par?nome90(...par.split('-').map(Number))+'   ›':'Duas almas diferentes + ECO',453,324,380,()=>pair91++);
 }
 btn(allowed?'Entrar':'Bloqueado',453,391,380,()=>{if(!allowed){info7=!ok?'Escolha uma ilha aberta.':'Confira os requisitos acima.';return}startStage(r.i,pick7,q)},!!allowed)
}
function iniciar91(g){
 const m=g.mode7,z=g.zones[0],p=g.player;
 teclas91.clear();g.day91=dia91();g.hunt91=alvo91();g.warn91=14;
 if(m==='dupla'){
 g.echo91={id:save.known.find(i=>i!==p.heroId)||(p.heroId===5?13:5),x:p.x+52,y:p.y,face:1,hit:0,cd:0};
 g.tutorial=false;showTip('P2 · setas para mover, M ataca, N protege o hospedeiro.',5,true)
 }
 if(m==='diaria')z.waves=[[null,'minion'],['E'+pad2(1+g.day91%24),null],['alvo91']];
 if(m==='lenda')z.waves=[['elite','minion'],['alvo91']];
 if(m==='prova'){z.waves=[['sombra91']];showTip('Vença o reflexo em '+metas94.tempo+' s. Limite de '+metas94.golpes+' golpes sofridos.',4,true)}
 if(m==='espelho')z.waves=[['sombra91']];
 if(m==='viagem')z.waves=[[null,'minion']];
 if(m==='trono'){
 p.scaleMul=1.4;p.hp=p.maxHp=p.ghostHp=Math.round(p.maxHp*1.65);g.fury=furyMax();
 z.waves=[['elite',null],['elite','elite',null],['sombra91']];showBanner('VOCÊ É O CHEFE',2)
 }
}
function especial91(g,e,kind){
 if(!['alvo91','sombra91'].includes(kind))return;
 const shadow=kind==='sombra91';
 e.setBody(shadow?g.hero7:g.hunt91);
 e.hp=e.maxHp=e.ghostHp=Math.round(e.cls.hp*g.tierMul*(shadow?4:2.2));e.elite=true;e.provoked=true;
 e.alvo91=true;e.shadow91=shadow;e.scaleMul=shadow?1.28:1.1;e.dmgMul*=1.25;
 showBanner(shadow?'O REFLEXO':heroById(e.heroId).nome+' · LENDÁRIO',2);
}
function proxima91(g,z){
 const m=g.mode7;
 if(z.waves.length||!['lenda','viagem','diaria','espelho','trono','prova'].includes(m))return false;
 if(m==='lenda'&&!g.captura91){
 const e=g.enemies.find(e=>e.alvo91&&e.state==='ko');
 if(e&&e.koTime>0){if(!g.guia91){showTip('Aproxime-se do alvo dourado e use Possuir.',6,true);g.guia91=true}return false}
 finishStage(false,'O alvo escapou.');return true
 }
 if(m==='viagem'&&g.wave7<5){
 g.escolha91=['Lâmina · +18% de dano','Fonte · cura de 35%','Muralha · escudo de 40%','Pulso · fúria cheia'].map((s,i)=>({s,i}));g.escolha91.splice(Math.floor(Math.random()*4),1);return true
 }
 finishStage(true);return true
}
function escolher91(g,i){
 if(!g.escolha91)return;
 const p=g.player;g.escolha91=null;
 if(i===0)g.atk91=(g.atk91||0)+.18;
 if(i===1)healPlayer(p.maxHp*.35);
 if(i===2)g.dome+=p.maxHp*.4;
 if(i===3)g.fury=furyMax();
 g.wave7++;let z=g.zones[0];z.waves=[g.wave7===5?['sombra91']:[pick(Object.keys(CREATURES)),g.wave7>2?'elite':null]];
 spawnWave(z);showBanner('SALA '+g.wave7+' / 5',1.3)
}
function menu91(g){
 if(!g.escolha91)return;
 ctx.fillStyle='#090920da';ctx.fillRect(0,0,W,H);
 text('Sala vencida · escolha uma bênção',448,155,{align:'center',size:26});
 g.escolha91.forEach(({s,i},j)=>button(s,275,193+62*j,346,50,()=>escolher91(g,i),{style:'primary',size:17}))
}
function concluir91(g,win,line){
 const a=livro91(),m=g.mode7;
 if(m==='prova')return fim94(g,win);
 if(m==='torre'){a.top.push({n:g.wave7-1,id:g.hero7});a.top.sort((x,y)=>y.n-x.n);a.top.length=Math.min(5,a.top.length)}
 if(!win)return line;
 if(m==='diaria'&&a.dia!==g.day91){a.dia=g.day91;g.coins+=50;return 'Ritual completo · +50 moedas'}
 if(m==='lenda'){a.lendas[g.hunt91]=true;return 'Captura · '+heroById(g.hunt91).nome}
 if(m==='trono'){a.ends['Coroa de cinzas']=true;a.last='Coroa de cinzas';return 'Final · Coroa de cinzas'}
 if(m==='espelho'){shift7(10);return 'Reflexo vencido · +10 humanidade'}
 return line
}
const teclas91=new Set();
for(const ev of ['keydown','keyup'])addEventListener(ev,e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyM','KeyN'].includes(e.code))return;
 if(ev==='keyup')teclas91.delete(e.code);
 if(scene!=='stage'||!game?.echo91)return;
 e.stopImmediatePropagation();e.preventDefault();if(ev==='keydown')teclas91.add(e.code)
},true);
addEventListener('blur',()=>teclas91.clear());
function dupla91(g,dt){
 const f=g.echo91,hit=k=>+teclas91.has(k),x=hit('ArrowRight')-hit('ArrowLeft'),y=hit('ArrowDown')-hit('ArrowUp');
 f.face=x||f.face;f.mov=x||y;f.x=clamp(f.x+x*dt*245,g.camX+28,g.camX+868);f.y=clamp(f.y+y*dt*165,...g.region.band);
 if(hit('KeyN')&&g.t>=f.cd&&!g.spirit){g.dome=Math.max(g.dome,g.player.maxHp*.19);ring(g.player.x,g.player.y,'#65ffff',110,.45);f.cd=g.t+9}
 if(hit('KeyM')&&g.t>=f.hit){
 f.hit=g.t+.43;SFX.hit?.();
 for(const e of g.enemies.slice())if(e.alive&&Math.abs(e.y-f.y)<45&&(e.x-f.x)*f.face>=-18&&(e.x-f.x)*f.face<115)damage(e,playerDmg(CLASSES[heroById(f.id).c].dano*.82),{x:f.x,y:f.y,isPlayer:true,isGhost:true,heroId:f.id},{kb:145,heavy:true})
 }
}
function drawDuo91(g){
 const f=g.echo91,x=f.x-g.camX;
 if(f.hit>g.t+.16)drawSprite(IMG.cmb[f.id],'c'+f.id,f.hit-g.t>.33?2:3,x,f.y,.62,f.face,{alpha:.86,tint:'#44ffff',tintA:.25},192,96,187,14);
 else drawHero(f.id,f.mov?1+Math.floor(g.t*10)%6:0,x,f.y,.62,f.face,{alpha:.85,tint:'#44ffff',tintA:.25});
 text('P2 · '+(f.cd>g.t?Math.ceil(f.cd-g.t)+' s':'N'),x,f.y-124,{align:'center',size:12,color:'#79ffee'})
}
function voz91(id,msg){
 speak8(id,msg);
 if(!soul7().voz||prefs.mute||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
 const local=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('pt'));
 if(!local)return;
 const u=new SpeechSynthesisUtterance(msg);u.lang=local.lang;u.voice=local;u.pitch=.72+id%6*.1;u.rate=.94;speechSynthesis.cancel();speechSynthesis.speak(u)
}
function segredo91(g,id){
 const a=livro91();if(a.segredos[id]||g.mode7==='treino')return;
 a.segredos[id]=true;g.coins+=35;persist();showBanner((id===1?'Duas vozes':'Pacto de volta')+' · +35',2)
}
function tick91(g,dt){
 if(g.over||g.bossDown)return;
 if(g.echo91)dupla91(g,dt);
 if(g.mode7==='diaria'&&g.t>=90){finishStage(false,'O ritual expirou.');return}
 if(g.mode7==='treino'||g.spirit)return;
 const a=soul7(),p=g.player;
 if(g.t>=g.warn91&&g.chain.length&&a.h<40){
 g.warn91=g.t+19;voz91(g.chain[0],a.h<20?'Agora eu escolho a direção.':'Acolha uma alma. Ainda há tempo.');
 if(a.h<20)g.inversao91=g.t+1.8;
 }
 for(const e of g.enemies)if(e.shadow91&&e.alive&&e.state!=='enter'){
 if(!e.pulso)e.pulso=g.t+4;
 if(g.t>e.pulso){e.pulso=g.t+4;addHazard('boss',p.x,p.y,68,.86,.36,e);spawnBolt(e.x,e.y-100,p.x,p.y,'#ff3987')}
 if(e.hp<e.maxHp*.5&&!e.desperto){e.desperto=true;e.dmgMul*=1.35;showBanner('O reflexo despertou',1.5);spawnEnemy('minion',1)}
 }
}
