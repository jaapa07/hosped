'use strict';
const SUP87=[], U87=[null,
['Motor infernal','#ff8434','Incendeia por 3 s.'],
['Rasante solar','#ffdb72','Atinge até 480 à frente.'],
['Forja de impacto','#ff9854','Quebra a guarda e cria 12% de escudo.'],
['Correio astral','#60ffac','Recupera 20% da fúria ao acertar.'],
['Estrela do vazio','#be83ff','Golpe duplo após 0,42 s.'],
['Lua de sangue','#ff595f','Executa com +40% de dano abaixo de 35% de vida.'],
['Lótus sagrado','#ffe585','Cura 14% da vida máxima.'],
['Lança boreal','#85f6ff','Congela por até 2,4 s.'],
['Horizonte zero','#ca8aff','Atrai inimigos próximos.'],
['Punho de plasma','#62eaff','Descarga extra em um alvo distante.'],
['Chuva de aço','#ffde60','Duas salvas de mísseis.'],
['Código vital','#69ffdb','Remove a queimadura e cura 8%.'],
['Rugido do sol','#ff9c36','Aumenta o raio para 310.'],
['Salto lunar','#ff94d5','Lança os alvos ao ar.'],
['Abalo ancestral','#ffd577','Atordoa por até 1,5 s.'],
['Mandíbula abissal','#49eabd','Onda frontal empurra inimigos.'],
['Pira espectral','#92ff67','Fogo espectral por 5 s.'],
['Banquete noturno','#ff507e','Cura 5% por alvo, até 20%.'],
['Martelo celeste','#76baff','Dano extra de 30% a curta distância.'],
['Olho do deserto','#ffcc73','Prende os alvos e cria 6% de escudo.']];
function equipStart87(){
 const a=home8();if(a.kit87)return;
 SLOTS.forEach((slot,i)=>{
 if(equippedItem(slot))return;
 const id='S01-'+(i+1),it=save.inv.find(x=>x.id===id)||addItem(id,true)||save.inv.find(x=>GEAR_BY_ID[x.id]?.slot===slot&&GEAR_BY_ID[x.id].lvl<=save.level&&!x.curse7);
 if(it)save.equip[slot]=it.u;
 });
 a.kit87=true;gearCache=null;persist();
}
function impact87(p,dmg){
 const g=game,id=p.heroId,col=U87[id][1],list=[],x=p.x,y=p.y;
 const up=ativa93(id);if(up){dmg*=catalogo93[id].ultimateMultiplier;ring(x,y,catalogo93[id].colors[2],raio93(id,true),.54)}
 const hit=(e,n,k)=>damage(e,n,p,{kb:k,knockdown:true,heavy:true,special:true,unblockable:true});
 const valid=e=>e.alive&&!disguised(e);
 for(const e of g.enemies.filter(valid)){
 const dx=(e.x-x)*p.facing,dy=Math.abs(e.y-y),d=Math.hypot(dx,dy*1.8);
 if(d>=raio93(id,up)&&!(dx>0&&((id===2&&dx<(up?560:480)&&dy<65)||(id===16&&dx<(up?435:355)&&dy<98))))continue;
 if(!hit(e,dmg*(id===6&&e.hp<e.maxHp*(up?.45:.35)?1.4:id===19&&d<(up?180:130)?1.3:1),id===16?610:id===9?0:340))continue;
 list.push(e);
 if(!e.alive)continue;
 if(id===3)e.guardUp=false;
 if(id===1||id===17)e.burn={t:id===1?(up?4:3):(up?7:5),tick:.5,dmg:dmg*(id===1?.045:.032)};
 if([8,15,20].includes(id))e.frozen=(up?{8:3,15:2.1,20:1.5}:{8:2.4,15:1.5,20:1})[id]*(e.chefe?.22:1);
 if(id===9&&!e.chefe)e.vx=clamp((x-e.x)*4,-490,490);
 if(id===14&&!e.chefe)e.vz=up?550:465;
 }
 if(list.length)marcar94(g,'sup');
 if(id===3||id===20)g.dome=Math.max(g.dome||0,p.maxHp*(id===3?(up?.18:.12):(up?.1:.06)));
 if(id===4&&list.length)g.fury=Math.min(furyMax(),g.fury+(up?.3:.2)*furyMax());
 if(id===12){p.burn=null;if(up){p.poison=null;p.invul=Math.max(p.invul,1.6)}}
 if(id===7||id===12||id===18&&list.length)healPlayer(p.maxHp*(id===7?(up?.20:.14):id===12?.08:(up?.06:.05)*Math.min(up?5:4,list.length)),col);
 if(id===10){
 for(const e of g.enemies.filter(e=>valid(e)&&!list.includes(e)&&Math.abs(e.x-x)<475).slice(0,up?2:1)){hit(e,dmg*.62,180);ring(e.x,e.y,col,75,.35)}
 }
 if(id===5||id===11)for(const t of id===5?[.42]:up?[.38,.76,1.14]:[.38,.76])g.queued.push({t,fn:()=>{
 if(game!==g||g.over||g.player!==p||g.spirit||p.heroId!==id||!p.alive)return;
 for(const e of list)if(valid(e)){ring(e.x,e.y,col,60,.28);hit(e,dmg*(id===5?(up&&ativa93(id)?.5:.35):.21),100)}
 }});
}
function drawUlt87(u,t,cam=0,scale=1){
 if(t<0||t>=1.42||!SUP87[u.id])return;
 const i=u.id,c=U87[i][1],k=Math.min(1,t*2),v=Math.max(0,(t-.5)/.92),q=1-(1-v)**3;
 ctx.save();ctx.translate(u.x-cam,u.y);ctx.scale(scale*u.dir,scale);
 ctx.globalAlpha=Math.min(1,k*2,(1-v)*2.3);
 const spin=[3,5,9,12,20].includes(i),rush=[1,2,4,8,10,16].includes(i);
 let x=rush?30+q*(i===2?385:185):0,y=-136-25*k;
 if([13,17,18,7].includes(i))y-=q*65;
 if([15,19,11].includes(i))y+=115*q-48;
 if([6,14].includes(i)){x=150*Math.sin(q*2.6);y-=52*Math.sin(q*5)}
 if(scale<1){x*=.16;y=-133+(y+145)*.22}ctx.translate(x,y);ctx.fillStyle=c;
 for(let j=0;j<24;j++){let a=j*2.4+t*(spin?4:1),r=25+90*(1-k)+q*152+j%5*12;ctx.fillRect(Math.cos(a)*r,Math.sin(a)*r,2+j%4,3)}
 if(spin)ctx.rotate(t*(i===9?-4:3));
 const size=50+172*k+56*Math.sin(v*Math.PI);
 ctx.drawImage(SUP87[i],-size/2,-size/2,size,size);
 ctx.restore();
}
function dressed87(id,fr,x,y,sc,facing,o={}){
 const key='h'+id,r={key,fr,a:mount81[key]?.[fr],preview:true,...o};
 if(!r.a)return drawHero(id,fr,x,y,sc,facing,o);
 const p={heroId:id,state:fr?'run':'idle',anim:fr/10,facing,t:0};
 armor8(p,x,y,sc,true,r);
 const suit=trajeFrame(IMG.hero[id],key,fr,192,96,187,0,r.a);
 if(suit)drawSprite(suit[0],suit[1],0,x,y,sc,facing,o);
 else drawHero(id,fr,x,y,sc,facing,o);
 armor8(p,x,y,sc,false,r);wear7(p,x,y,sc,r);
}
// Deslocamentos em pixels lógicos. Repouso, corrida, chute, inclinação, carga e liberação.
const seat87=[null,
[2,6,3,5,1,5,5,10,0,8,1,6],
[1,5,1,4,1,5,3,11,0,7,0,5],
[0,4,-1,4,0,6,4,10,1,7,0,6],
[1,4,3,5,0,5,3,9,0,7,1,6],
[0,5,1,6,0,5,6,12,0,10,1,6],
[-1,5,1,4,0,6,3,9,1,6,0,5],
[0,3,0,3,0,4,7,10,0,5,0,5],
[1,4,1,5,0,6,4,9,0,6,1,6],
[0,4,-1,4,1,6,-9,9,0,5,0,4],
[1,4,0,4,0,5,-4,6,0,6,1,5],
[-1,6,0,6,0,6,-7,7,-2,7,0,7],
[0,4,1,5,0,5,-4,8,1,6,1,5],
[2,5,2,5,1,5,6,8,2,5,2,6],
[0,5,1,6,0,6,4,10,1,9,1,6],
[1,4,1,4,0,5,5,9,1,6,1,5],
[1,7,1,6,0,7,5,8,2,7,2,7],
[1,6,1,6,1,6,5,9,1,7,1,7],
[0,5,1,6,1,6,3,9,1,7,1,6],
[1,5,1,5,1,5,4,8,1,6,1,5],
[1,4,1,4,0,5,3,7,1,5,0,4]];
