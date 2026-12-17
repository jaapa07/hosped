'use strict';
// Catálogo lendário local. Nenhuma integração de cobrança.
const catalogo93=[null,
 ['Motor de Íon','153567','079fcd','81fff2','ffcf71'],
 ['Valquíria Solar','5a1844','da4558','ffbf58','fff2bc'],
 ['Reator de Jade','123f40','188b72','83ffbd','ffdc80'],
 ['Estafeta Lunar','312555','6751b3','baaaff','7afaff'],
 ['Véu de Cinzas','432038','a83335','ff7e43','fff288'],
 ['Ronin Celeste','1e3155','2e78a9','83edff','ffdb71'],
 ['Lótus do Eclipse','361452','8d34bb','dd84ff','ffec94'],
 ['Aurora Boreal','143954','147c97','5cf1bc','f5ffdc'],
 ['Órbita Rubra','501524','b41340','ff687c','fff2d6'],
 ['Pulso de Âmbar','4b2b28','b95820','ffb836','b4ffff'],
 ['Colosso de Éter','322061','6346ae','bb92ff','74ffef'],
 ['Oráculo de Coral','53233d','b94269','f69298','ffe6a7'],
 ['Tigre Astral','193156','235bbc','71dbff','fff398'],
 ['Lebre de Jade','164439','288354','90f68e','ffcd68'],
 ['Urso Polar','253253','627caf','bdfbff','fead79'],
 ['Leviatã de Lava','51172b','b93719','ff9237','fff96b'],
 ['Chama Violeta','3a1253','7327cc','bc6cff','fff6c4'],
 ['Condessa de Marfim','37334e','907582','ffddb1','ff4267'],
 ['Titã Esmeralda','143434','087e65','28ed98','ffeb7c'],
 ['Faraó do Ocaso','412255','b13881','ff78b5','fbef83']
].map((row,i)=>row&&({sku:'HSP-L-'+String(i).padStart(2,'0'),body:i,name:row[0],colors:row.slice(1).map(s=>'#'+s),price:null,sale:false}));
const metas94={ko:100,sup:15,chefes:4,tempo:75,golpes:3};
let previa94=0;
function ficha94(id){
 const a=home8();a.provas94??={};
 return a.provas94[id]??={ko:0,sup:0,chefes:[],venceu:false}
}
function apto94(id){
 const f=ficha94(id),m=metas94;
 return save.known.includes(id)&&f.ko>=m.ko&&f.sup>=m.sup&&f.chefes.length>=m.chefes
}
function disponivel93(id){return !!catalogo93[id]&&ficha94(id).venceu===true}
function visual94(id){return previa94===id||ativa93(id)}
function marcar94(g,k){
 if(g.mode7==='treino'||g.mode7==='prova'||g.spirit||g.over)return;
 const id=g.player.heroId,f=ficha94(id);
 if(f.venceu||f[k]>=metas94[k])return;
 f[k]++;persist();
 if(f[k]===metas94[k])showBanner(apto94(id)?'PROVA LENDÁRIA DISPONÍVEL':(k==='ko'?'Nocautes':'Supremos')+' · meta atingida',2)
}
function chefe94(g,f){
 if(!f.chefe||!['campanha','dupla','arena','ruina'].includes(g.mode7)||g.spirit)return;
 const id=g.player.heroId,s=ficha94(id);
 if(!s.chefes.includes(g.region.i)){s.chefes.push(g.region.i);persist();showTip(apto94(id)?'Prova disponível em Santuário › Visuais › Lendárias.':'Maestria · '+s.chefes.length+' chefes diferentes.',4,true)}
}
function falha94(g){
 if(g.spirit||g.player.heroId!==g.hero7||g.possessed!==1||!g.player.alive)return 'Você perdeu o corpo original.';
 if(g.t>metas94.tempo)return 'Tempo esgotado.';
 if(g.hits7>metas94.golpes)return 'Limite de golpes sofridos excedido.';
 return ''
}
function fim94(g,win){
 const id=g.hero7;
 if(win&&!falha94(g)&&apto94(id)&&!disponivel93(id)){
 ficha94(id).venceu=true;troca93(id,true);
 return catalogo93[id].name+' · desbloqueada e equipada'
 }
 return win?'Duelo concluído':'Metas preservadas · tente novamente'
}
function ativa93(id){return disponivel93(id)&&home8().lendas93?.[id]===catalogo93[id].sku}
function troca93(id,on){
 if(on&&!disponivel93(id))return;
 const a=home8();a.lendas93??={};if(on)a.lendas93[id]=catalogo93[id].sku;else delete a.lendas93[id];persist()
}
const mapas93={};
function tingir93(g,id,w){
 const pal=catalogo93[id];
 if(!mapas93[id]){
 const cores=['#09091a',...pal.colors.slice(0,3),'#fffef2',pal.colors[3]].map(c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)));
 mapas93[id]=Array.from({length:256},(_,v)=>{
 const z=4*v/256,j=Math.floor(z);return cores[j].map((k,i)=>k+(cores[j+1][i]-k)*(z-j))});
 mapas93[id].push(cores[5])
 }
 let im;try{im=g.getImageData(0,0,w,w)}catch{g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=.38;g.fillStyle=pal.colors[1];g.fillRect(0,0,w,w);g.restore();return}
 const d=im.data,tab=mapas93[id];
 for(let i=0;i<d.length;i+=4){
 if(!d[i+3])continue;
 const r=d[i],b=d[i+2],green=d[i+1],v=(r*3+green*5+b*2)/10|0;
 if(v<21)continue;
 const warm=r>green*1.16&&r>b*1.32,face=warm&&green>109&&b>65&&[1,2,3,4,5,6,7,8,10,12,14,18].includes(id)&&i<w*w*1.55;
 const c=warm&&v>78&&!face?tab[256]:tab[Math.min(255,Math.round(v*1.12))];
 const t=face?.21:.88;
 for(let k=0;k<3;k++)d[i+k]=d[i+k]*(1-t)+c[k]*t*(c===tab[256]?Math.min(1,v/188):1)
 }
 g.putImageData(im,0,0)
}
function aura93(p,x,y,sc){
 const id=p.heroId;if(!visual94(id))return;
 const c=catalogo93[id].colors,k=sc/.6,t=p.anim||0;
 ctx.save();ctx.translate(x,y);ctx.scale(k,k);
 glow89(0,-58,82,c[1],.29);
 for(let i=0;i<9;i++){
 let a=i*2.4+t*.9,d=33+9*Math.cos(id+i),h=(t*32+i*23)%115;
 ctx.fillStyle=c[i%2+2];ctx.globalAlpha=Math.sin(Math.PI*h/115)*.92;
 const u=Math.round(d*Math.sin(a)),v=-Math.round(h);
 if(id%4===0)ctx.fillRect(u,v,2,7);
 else if(id%4===1){ctx.fillRect(u-2,v,5,1);ctx.fillRect(u,v-2,1,5)}
 else if(id%4===2){ctx.fillRect(u,v,3,2);ctx.fillRect(u+1,v-2,1,6)}
 else ctx.fillRect(u,v,3,3)
 }ctx.restore()
}
function vitrine93(b,l,t){
 const id=choice8,c=catalogo93[id],on=ativa93(id),f=ficha94(id),m=metas94,livre=disponivel93(id),pronto=apto94(id);
 previa94=livre?0:id;try{mannequin81(t)}finally{previa94=0}
 const move=j=>{choice8=(id-1+j+20)%20;info8=''};
 b('‹',28,397,56,()=>move(-1));b(heroById(id).nome,89,397,174,()=>move(1));b('›',268,397,56,()=>move(1));
 l('LENDÁRIA    /    '+pad2(id)+'   DE   20     ·     '+(on?'ATIVA':livre?'CONQUISTADA':'PRÉVIA'),356,132,495,13,'#ffd688');
 l(c.name,355,166,490,27,c.colors[2]);
 l('Supremo +10% de dano    ·    '+c.power,356,191,500,14,'#ffdc91');
 const labels=['Nocautes','Supremos com acerto','Chefes diferentes'];
 [f.ko,f.sup,f.chefes.length].forEach((v,i)=>{
 const max=[m.ko,m.sup,m.chefes][i],y=227+i*31,col=v>=max?'#87ffd2':'#ffd497';
 l(labels[i],356,y,182,14);bar(548,y-9,205,7,Math.min(1,v/max),col);l(Math.min(v,max)+' / '+max,769,y,92,14,col)
 });
 l('Duelo contra seu reflexo   ·   '+m.tempo+' s   ·   até '+m.golpes+' golpes sofridos',356,326,500,15);
 l(livre?'Conquista permanente neste save.':!save.known.includes(id)?'Possua este personagem para começar.':'Sem itens ou trocas. Perder mantém as três metas.',356,350,490,14,'#bab2da');
 b(livre?(on?'Desativar skin':'Ativar skin'):pronto?'Entrar na prova':'Ver requisitos',356,372,237,()=>{if(livre)troca93(id,!on);else if(pronto)startStage(6,id,'prova');else info8='Use este corpo. Chefes contam na campanha, na Ruína e na Arena. Treino não conta.'},!on&&!!(livre||pronto),39);
 b(['Parado','Corrida','Ataque','Supremo'][preview81]+'   ›',604,372,244,()=>preview81=(preview81+1)%4);
 b('‹ Equipamentos',356,421,237,()=>{page8=2;if(!save.known.includes(id))choice8=save.known[0];info8=''});
 b('Retirar todas',604,421,244,()=>{home8().lendas93={};persist()});
 l(info8||'Maestria individual   ·   As metas podem ser cumpridas em qualquer ordem.',28,484,825,13,'#ffda94')
}
const dons93=[null,
 'Motor infernal · queimadura de 3 para 4 s',
 'Rasante solar · alcance frontal de 480 para 560',
 'Forja de impacto · escudo de 12% para 18% da vida',
 'Correio astral · recupera 30% de fúria em vez de 20%',
 'Estrela do vazio · segundo corte de 35% para 50%',
 'Lua de sangue · execução abaixo de 45% de vida',
 'Lótus sagrado · cura de 14% para 20% da vida',
 'Lança boreal · congelamento de 2,4 para 3 s',
 'Horizonte zero · raio de atração de 250 para 310',
 'Punho de plasma · descarga atinge até 2 alvos extras',
 'Chuva de aço · três salvas extras em vez de duas',
 'Código vital · remove também veneno e concede 1,6 s de proteção',
 'Rugido do sol · raio de 310 para 365',
 'Salto lunar · lançamento de 465 para 550',
 'Abalo ancestral · atordoamento de 1,5 para 2,1 s',
 'Mandíbula abissal · alcance da onda de 355 para 435',
 'Pira espectral · fogo de 5 para 7 s',
 'Banquete noturno · cura de 6% por alvo, até 30%',
 'Martelo celeste · zona de esmagamento de 130 para 180',
 'Olho do deserto · imobiliza por 1,5 s e dá 10% de escudo'];
for(const c of catalogo93.slice(1)){c.power=dons93[c.body];c.ultimateMultiplier=1.10}
function raio93(id,up){return id===13?(up?365:310):id===9&&up?310:250}
