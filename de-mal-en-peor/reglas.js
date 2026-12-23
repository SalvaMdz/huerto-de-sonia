// Reglas de «De mal en peor». Las usan el servidor (salas) y el modo de un solo móvil.
export const SITS=[
"Primera cena con tus suegros. Vas a brindar y…",
"Le mandas un audio criticando a tu jefa y te das cuenta de que…",
"Estás en el ascensor con tu ex. Se para entre dos pisos y…",
"Tu avión está a punto de despegar cuando el piloto dice por megafonía…",
"Te despiertas de la anestesia y el cirujano te dice…",
"Le dejas el móvil a tu madre para que vea una foto. Ella desliza y…",
"Cita perfecta. Llega la cuenta y…",
"Entras en la reunión por videollamada con la cámara encendida y…",
"Abres la puerta de casa y encuentras a tu pareja con…",
"Vas a soplar las velas de tu 30 cumpleaños y…",
"En el entierro de tu tío abuelo, de repente, suena…",
"El tatuador termina, te enseña el espejo y…",
"Te toca la lotería. Vas a por el boleto y…",
"Estás en una playa nudista y oyes una voz conocida que dice…",
"Primer día de trabajo. Le das a un botón y…",
"Tu compañero de piso te dice: «No entres en la cocina, es que…»",
"Haces una barbacoa para veinte personas y…",
"Le pides matrimonio en la pantalla gigante del estadio y…",
"El taxista cierra los seguros, te mira por el retrovisor y dice…",
"Vuelves de vacaciones y en tu casa…",
"Estás de monitor en una excursión con cuarenta niños y…",
"Te llaman del colegio de tu hijo porque ha…",
"Entras en el baño del bar, cierras la puerta y…",
"El peluquero dice «uy». Te miras y…",
"Tu abuela se abre una cuenta de Instagram y…",
"Sales a cantar en el karaoke y…",
"En la cena de empresa, después de la tercera copa, tú…",
"Alquilas una casa rural baratísima. Al llegar la noche…",
"Te haces un test de ADN por diversión y resulta que…",
"Estás escondido debajo de la cama de alguien y…",
"El camarero te trae el plato, levanta la tapa y…",
"Das el discurso de padrino. Sacas el papel y…",
"Pides un masaje relajante y el masajista empieza a…",
"Te quedas dormido en el autobús y te despiertas en…",
"Tu perro vuelve del parque con algo en la boca. Es…",
"Abres un cajón de tus padres buscando pilas y…",
"Tu grupo de amigos te organiza una despedida sorpresa y…",
"Estás a punto de hacer puenting y el instructor dice…",
"Vas al gimnasio por primera vez en tres años y…",
"El GPS dice «ha llegado a su destino» y estás en…",
"Un influencer te etiqueta sin querer en…",
"Bajas a tirar la basura en calzoncillos y…",
"Examen de conducir. El examinador se abrocha el cinturón y…",
"Nochevieja. Con la uva número once…",
"Tu vecino llama a la puerta a las cuatro de la mañana porque…",
"Compras un piso de segunda mano y detrás del armario hay…",
"Te haces pasar por médico para ligar y de repente…",
"Estás en directo en la tele y…",
"Tu cita dice: «Antes de seguir, tienes que saber que…»",
"Cuidas el gato de un amigo una semana y…",
"Vas a una fiesta de disfraces y al entrar ves que…",
"Le haces una broma a tu mejor amigo y acaba…",
"Encuentras una lámpara mágica. Pides un deseo y el genio…",
"El dentista te anestesia media boca y se pone a…",
"En el control del aeropuerto abren tu maleta y sacan…",
"Te contratan de Rey Mago en la cabalgata y…",
"La adivina te coge la mano, se queda pálida y dice…",
"Estás en un crucero y anuncian por los altavoces…",
"Tu jefe comparte pantalla en la reunión y se ve…",
"Es el fin del mundo. Te quedan cinco minutos y…"
];
export const PUNS=["Habla con acento de otro país hasta la próxima ronda.","Deja que el ganador escriba un estado en tu móvil. Tú decides si lo publicas.","Imita a alguien de la mesa hasta que adivinen quién es.","Pide lo siguiente en la barra cantando.","No puedes decir «sí» ni «no» hasta la próxima ronda.","Cuenta tu peor cita en treinta segundos.","Habla de ti en tercera persona hasta la próxima ronda.","Haz un brindis dramático por el ganador.","Enseña la última foto de tu galería. O paga la siguiente.","Ponle a cada persona de la mesa un nombre de tapa. Se usan toda la ronda.","Lee tu último mensaje enviado con voz de telenovela.","Haz de camarero del ganador durante una ronda.","Defiende durante treinta segundos que la tortilla va sin huevo.","Di un piropo sincero a la persona de tu izquierda, mirándola a los ojos.","Haz tu mejor imitación de una gamba.","Todo lo que digas en la próxima ronda va susurrado.","Cuenta un chiste. Si no se ríe nadie, cuenta otro.","Baila diez segundos sin música.","Cambia de sitio con quien diga el ganador.","Confiesa algo que nadie de la mesa sepa."];
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
export const newS=()=>({phase:'lobby',players:[],round:0,rounds:5,secs:75,cast:true,sit:'',used:[],custom:[],ans:{},q:[],dn:0,dt:0,duel:null,end:0,champ:null,pun:'',gate:true});
export const P=(s,id)=>s.players.find(p=>p.id===id)||{id,name:'Alguien que se fue',av:0,score:0};
export const voters=s=>s.players; // vota toda la mesa, también los dos del duelo: si no, con 3 jugadores decidía uno solo
export function game(S,local){
 const timer=s=>local||!s?0:Date.now()+s*1000;
 function pickSit(){if(S.custom.length)return S.custom.shift();let l=SITS.map((_,i)=>i).filter(i=>!S.used.includes(i));if(!l.length){S.used=[];l=SITS.map((_,i)=>i)}const i=l[Math.random()*l.length|0];S.used.push(i);return SITS[i]}
 function nextRound(){if(S.round>=S.rounds){S.phase='final';S.end=0;return}S.round++;S.sit=pickSit();S.ans={};S.duel=null;S.champ=null;S.gate=true;S.phase='write';S.end=timer(S.secs)}
 function closeWrite(){S.q=shuffle(Object.keys(S.ans));S.dn=0;S.dt=S.q.length-1;S.q.length?nextDuel():finish(null)}
 function nextDuel(){if(S.q.length<2)return finish(S.q[0]);const a=S.q.shift(),b=S.q.shift();S.dn++;S.duel={a,b,votes:{}};S.phase='duel';S.end=timer(25)}
 function closeDuel(w){const d=S.duel,v=Object.values(d.votes);d.na=v.filter(x=>x==='a').length;d.nb=v.length-d.na;if(!w){d.coin=d.na===d.nb;w=d.coin?(Math.random()<.5?'a':'b'):d.na>d.nb?'a':'b'}d.win=w;P(S,d[w]).score++;S.q.push(d[w]);S.phase='duelres';S.end=timer(6)}
 function finish(id){S.champ=id;if(id)P(S,id).score+=2;S.pun=S.cast?PUNS[Math.random()*PUNS.length|0]:'';S.phase='result';S.end=0}
 function check(){if(S.phase==='write'&&S.players.length&&S.players.every(p=>S.ans[p.id]))closeWrite();else if(S.phase==='duel'&&!local&&voters(S).every(p=>S.duel.votes[p.id]))closeDuel()}
 function next(){if(S.phase==='write')closeWrite();else if(S.phase==='duel')closeDuel();else if(S.phase==='duelres')nextDuel();else if(S.phase==='result')nextRound()}
 function kick(id){S.players=S.players.filter(p=>p.id!==id);if(S.phase!=='lobby'&&S.players.length)check()}
 // acción de un jugador (host = lleva la mesa). Devuelve true si ha cambiado algo; repetirla no hace daño.
 function act(id,a,host){const p=S.players.find(x=>x.id===id),t=a.t;
  if(t==='join'){if(p||S.players.length>=12)return false;let n=String(a.name||'').trim().slice(0,14)||'Sin nombre',i=Math.abs(a.av|0)%12;while(S.players.some(x=>x.av===i))i=(i+1)%12;if(S.players.some(x=>x.name.toLowerCase()===n.toLowerCase()))n=n.slice(0,11)+' '+(S.players.length+1);S.players.push({id,name:n,av:i,score:0});return true}
  if(p&&t==='ans'){const x=String(a.txt||'').trim().slice(0,140);if(S.phase!=='write'||a.r!==S.round||!x||S.ans[id])return false;S.ans[id]=x;check();return true}
  if(p&&t==='vote'){if(S.phase!=='duel'||a.r!==S.round||a.d!==S.dn||S.duel.votes[id]||!/^[ab]$/.test(a.s)||!voters(S).includes(p))return false;S.duel.votes[id]=a.s;check();return true}
  if(p&&t==='bye'){kick(id);return true}
  if(!host)return false;
  if(t==='kick'){if(!S.players.some(x=>x.id===a.id))return false;kick(a.id);return true}
  if(t==='set'){if(S.phase!=='lobby')return false;const v=+a.v;if(a.k==='rounds'&&[3,5,8].includes(v))S.rounds=v;else if(a.k==='secs'&&[0,45,75,120].includes(v))S.secs=v;else if(a.k==='cast')S.cast=!!v;else return false;return true}
  if(t==='own'){const x=String(a.x||'').trim().slice(0,140);if(!x||S.custom.length>=40)return false;S.custom.push(x);return true}
  if(t==='start'){if(S.phase!=='lobby'||S.players.length<3)return false;S.round=0;S.players.forEach(p=>p.score=0);nextRound();return true}
  if(t==='skip'){if(S.phase!=='write'||a.r!==S.round||Object.keys(S.ans).length)return false;S.sit=pickSit();S.end=timer(S.secs);return true}
  if(t==='step'){if(a.p!==S.phase||a.r!==S.round||a.d!==S.dn)return false;next();return true}
  if(t==='again'){if(S.phase!=='final')return false;S.phase='lobby';S.duel=null;return true}
  if(t==='pick'&&local&&S.phase==='duel'){closeDuel(a.s);return true}
  return false}
 function pub(){const d=S.duel;return{phase:S.phase,players:S.players,round:S.round,rounds:S.rounds,secs:S.secs,cast:S.cast,own:S.custom.length,sit:S.sit,done:Object.keys(S.ans),dn:S.dn,dt:S.dt,end:S.end,champ:S.champ,champT:S.ans[S.champ]||'',pun:S.pun,now:Date.now(),
  duel:d&&{a:d.a,b:d.b,ta:S.ans[d.a],tb:S.ans[d.b],voted:Object.keys(d.votes),win:d.win,na:d.na,nb:d.nb,coin:d.coin}}}
 return{act,next,pub}}
