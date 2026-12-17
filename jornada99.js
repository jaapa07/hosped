'use strict';
// 9.5 — uma sessão descartável usa os mesmos comandos e lutadores da campanha.
function iniciar95(){
 if(practiceSave8)return;
 practiceSave8=save;save=structuredClone(save);gearCache=null;
 startStage(6,13,'aula');
 const g=game;g.aula=1;g.locked=true;g.zones[0].started=true;g.zones[0].waves=[];
 g.tipT=g.bannerT=0;g.tipQ=[];g.player.x=175;g.guard.chestX=g.guard.x=4000;g.fury=0;
 g.alvo=new Fighter(6,410,g.player.y,{facing:-1});g.alvo.provoked=true;g.alvo.hp=g.alvo.maxHp=1;g.enemies=[g.alvo];
}
function sair95(concluiu){
 if(!practiceSave8)return;
 save=practiceSave8;practiceSave8=null;gearCache=null;
 if(concluiu){reg98().aula=true;conferir98();persist()}
 game=null;goMap()
}
function passo95(g,n){g.aula=n;g.desde=g.t;tone(415+55*n,.17,'sine',.07,165)}
function aula95(g,dt){
 if(pressed.pause){scene='pause';return}
 const p=g.player,e=g.alvo;
 g.t+=dt;g.queued.length=0;g.hitstop=0;g.shake=0;g.supFlash=0;g.tipT=g.bannerT=0;
 p.hp=p.maxHp;p.invul=0;g.ecoCd=0;
 for(const k of ['special','item1','item2','guard','jump'])pressed[k]=false;
 if(g.aula!==2)pressed.attack=false;
 if(g.aula!==3)pressed.possess=false;
 if(g.aula!==4)pressed.eco=false;
 if(g.aula!==5)pressed.supreme=false;
 if(g.aula<=2){p.x=Math.min(p.x,374);p.y=e.y;p.facing=1}
 updatePlayer(dt);
 if(g.aula<=2){p.x=Math.min(p.x,374);p.y=e.y;p.facing=1}
 e.anim+=dt;e.flash=Math.max(0,e.flash-dt*6);
 if(g.aula===1&&p.x>=352)passo95(g,2);
 if(g.aula===2&&!e.alive){e.state='ko';e.koTime=8;e.z=e.vz=e.vx=0;passo95(g,3)}
 if(g.aula===3){
 p.x=clamp(p.x,355,430);p.y=e.y;g.canPossess=true;g.possessTarget=e;
 if(g.possessed>1){g.canPossess=false;g.possessTarget=null;g.enemies=[];passo95(g,4)}
 }
 if(g.aula===4&&g.ghosts.length){g.fury=furyMax();passo95(g,5)}
 if(g.aula===5){p.x=Math.min(p.x,755);p.facing=1;
 g.fury=furyMax();
 if(!g.enemies.length){const f=new Fighter(1,p.x+75,p.y,{facing:-1});f.provoked=true;g.enemies=[f]}
 if(!p.supDone){g.enemies[0].x=p.x+68;g.enemies[0].y=p.y}
 if(p.supDone)passo95(g,6)
 }
 updateGhosts(dt);updateEffects(dt);updateParticles(dt);
 if(g.aula===6&&pressed.confirm)sair95(true)
}
function painel95(g){
 const tag=(key,btn)=>usingTouch||usingPad?btn:key+'  /  '+btn;
 const msg=['',usingTouch?'Arraste o controle esquerdo para a direita.':usingPad?'Mova o analógico para a direita.':'Ande para a direita com D ou →.',
 'Aproxime-se e nocauteie o Samurai com '+tag('J','SOCO')+'.',
 'Assuma o corpo caído com '+tag('E','POSSUIR')+'.',
 'Chame o Tigre que você deixou com '+tag('U','ECO')+'.',
 'Fúria cheia! Use '+tag('T','SUPREMO')+'.','Você dominou a primeira posse!'][g.aula];
 roundRect(173,97,550,65,10,'#100e23f5','#8b72d3');
 bar(195,110,506,4,Math.min(g.aula,5)/5,'#ffcf72');
 fitLine(msg,448,143,510,{align:'center',size:17,color:'#fff4d5'});
 if(g.aula<4){const x=g.alvo.x; text('▼',x,g.alvo.y-(g.aula===3?55:139)+Math.sin(g.t*6)*5,{align:'center',size:21,color:'#ffda78'})}
 if(g.aula===6)button('Ir para o mapa',333,186,230,46,()=>sair95(true),{style:'primary'});
 else button('Pular aula',745,105,130,38,()=>sair95(false),{style:'ghost',arrow:false,size:14})
}
// 9.6 e 9.8 — bônus de exploração e registros por espaço.
function reg98(){
 const a=home8();return a.reg98??={partidas:0,vitorias:0,posses:0,combo:0,supremos:0,perfeitas:0,rapidas:{},trofeus:{},bonus:0}
}
const feitos98=[
 ['Primeiro salto','Conclua a aula de posse.',s=>s.aula],
 ['Mil rostos','Faça 15 posses em partidas concluídas.',s=>s.posses>=15],
 ['Sem pausa','Alcance uma sequência de 12 golpes.',s=>s.combo>=12],
 ['Impecável','Vença uma travessia sem sofrer golpes.',s=>s.perfeitas>0],
 ['Cartógrafo','Liberte as oito ilhas.',()=>save.cleared.length>=8],
 ['Vozes unidas','Descubra dez fusões diferentes.',()=>Object.keys(soul7().pares||{}).length>=10],
 ['Até o topo','Complete dez andares da Torre.',()=>soul7().floor>=10],
 ['Coroa de fogo','Conquiste sua primeira lendária.',()=>HEROES.some(h=>disponivel93(h.id))],
 ['Explosão','Use 25 Supremos em partidas concluídas.',s=>s.supremos>=25],
 ['Colecionador','Possua todos os 20 corpos.',()=>save.known.length>=20],
 ['Outra vida','Conclua cinco partidas com vitória.',s=>s.vitorias>=5],
 ['Além do trono','Descubra os quatro finais.',()=>Object.keys(soul7().ends).length>=4]
];
function conferir98(){
 const s=reg98();let ganho='';
 feitos98.forEach(([n,_,check],i)=>{if(!s.trofeus[i]&&check(s)){s.trofeus[i]=true;ganho=n}});
 return ganho
}
function fechar98(g,win,report){
 if(g.contou98||['aula','treino'].includes(g.mode7))return;
 g.contou98=true;
 const s=reg98(),i=g.region.i;
 s.partidas++;s.posses+=Math.max(0,g.possessed-1);s.combo=Math.max(s.combo,g.maxStreak||0);s.supremos+=g.usos98||0;
 if(win){
 s.vitorias++;
 if(['campanha','dupla'].includes(g.mode7)){
 if(!g.hits7)s.perfeitas++;
 s.rapidas[i]=Math.min(s.rapidas[i]??Infinity,g.t);
 const bonus=(!save.cleared.includes(i)?25:0)+({S:12,A:8,B:4,C:0}[report.rank]||0);
 if(bonus){g.coins+=bonus;s.bonus+=bonus;report.line+=' · bônus +'+bonus}
 }
 }
 report.trofeu=conferir98()
}
let origem98='title',pagina98=0;
function abrir98(){origem98=scene;pagina98=0;scene='records';if(conferir98())persist()}
function painel98(){
 const s=reg98(),total=Object.keys(s.trofeus).length;
 menuBackdrop(6,false,0);ctx.fillStyle='#09091ce6';ctx.fillRect(0,0,W,H);
 const l=(t,x,y,w,size=15,color='#e8e5ff')=>fitLine(String(t),x,y,w,{size,color,weight:700});
 l('LEGADO   /   '+total+' de 12',32,45,390,23,'#ffcf7a');
 if(backButton(origem98,()=>goBack(origem98)))return;
 roundRect(29,77,293,389,13,'#17132aee','#514567');
 const rows=[['Partidas',s.partidas],['Vitórias',s.vitorias],['Posses',s.posses],['Maior combo',s.combo],['Supremos',s.supremos],['Vitórias perfeitas',s.perfeitas],['Bônus de campanha',s.bonus],['Nocautes totais',save.kos||0]];
 rows.forEach(([a,b],j)=>{l(a,51,111+j*36,181);l(b,239,111+j*36,72,17,'#8df1da')});
 l('Partidas encerradas desde a 9.9',51,410,252,13);l('Nocautes incluem o histórico.',51,433,249,12,'#bda9cc');
 if(pagina98<2)feitos98.slice(pagina98*6,pagina98*6+6).forEach(([a,b],j)=>{
 const yes=s.trofeus[pagina98*6+j],y=78+j*56;
 roundRect(344,y,517,51,8,yes?'#173239':'#201932');
 l(yes?'◆':'◇',359,y+31,30,19,yes?'#ffce72':'#8978af');l(a,392,y+20,443,16,yes?'#96ffe1':'#e3dbef');l(b,392,y+40,443,13,'#d0bfed')
 });
 else REGIONS.forEach((r,i)=>{const n=s.rapidas[r.i];l(r.nome,361,107+i*38,317,17);l(n?Math.floor(n/60)+' min '+pad2(Math.floor(n%60))+' s':'—',700,107+i*38,158,16,'#ffcf72')});
 ['Conquistas I','Conquistas II','Recordes'].forEach((a,i)=>button(a,344+i*175,425,166,40,()=>pagina98=i,{style:i===pagina98?'primary':'ghost',size:14,arrow:false}))
}
// 9.7 — uma resposta sonora e visual por impacto, mesmo ao atingir uma multidão.
function impacto97(g,from,target,heavy,crit){
 const direto=from===g.player;
 if(direto&&heavy)g.pulso97={x:target.x,y:target.y-60,t:g.t,dir:from.facing};
 if(g.t<(g.som97||0)&&!crit)return;
 g.som97=g.t+.055;
 if(heavy)SFX.heavy();else SFX.hit();
 if(crit)tone(880,.13,'sine',.055,440);
 else if(direto&&target.elite)tone(320,.09,'triangle',.045,-120)
}
function risco97(g){
 const a=g.pulso97;if(!a||!prefs.wx)return;
 const k=(g.t-a.t)/.21;if(k<0||k>1)return;
 ctx.save();ctx.translate(a.x-g.camX,a.y);ctx.scale(a.dir,1);ctx.globalAlpha=.74*(1-k);
 for(let i=-2;i<=2;i++){ctx.rotate(.13);ctx.fillStyle=i%2?'#ffb46e':'#fff6c4';ctx.fillRect(10+k*52,-18+i*9,(35-6*Math.abs(i))*(1-k),3)}
 ctx.restore()
}
