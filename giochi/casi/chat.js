// «Chi non ha scritto»: gruppi di famiglia generati. N persone, N-1 messaggi, ognuno di una persona diversa; il programma controlla che ne possa mancare una sola (Marco, 1/1/2027)
// N nonna, O nonno, M mamma (loro figlia), U zio Ugo (loro figlio), P papà (marito di M), I Nico e G Gaia (figli di M e P)
const CHAT=(()=>{const ri=n=>Math.floor(Math.random()*n),mischia=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
const NO={it:{N:'Nonna',O:'Nonno',M:'Mamma',P:'Papà',I:'Nico',G:'Gaia',U:'Zio Ugo'},en:{N:'Grandma',O:'Grandpa',M:'Mom',P:'Dad',I:'Nico',G:'Gaia',U:'Uncle Ugo'}}
const tranne=x=>s=>s.filter(p=>!x.includes(p)),solo=x=>s=>s.filter(p=>x.includes(p))
// [chi può averlo scritto, chi deve esserci nel gruppo, italiano, inglese]
const F=[
[solo('IG'),'N','Nonna, i tuoi nipoti ti vogliono bene. Io di più.','Grandma, your grandkids love you. Me most of all.'],
[solo('IG'),'U','Zio, mi insegni a guidare?','Uncle Ugo, will you teach me to drive?'],
[solo('IG'),'O','Nonno, le tue chiavi le ha uno dei tuoi nipoti: io.','Grandpa, one of your grandkids has your keys: me.'],
[solo('I'),'G','Mia sorella ha finito il latte. Parlo di Gaia.','My sister finished the milk. I mean Gaia.'],
[solo('G'),'I','Mio fratello Nico russa come un treno.','My brother Nico snores like a train.'],
[solo('M'),'U','Mio fratello Ugo mi deve ancora venti euro.','My brother Ugo still owes me twenty.'],
[solo('UP'),'UP','Mio cognato ha il mio trapano da un anno.','My brother-in-law has had my drill for a year.'],
[solo('P'),'U','Ugo, cognato mio, il trapano ce l’ho io.','Ugo, my dear brother-in-law, I have your drill.'],
[solo('MN'),'P','Mio marito dice che arriva tardi.','My husband says he’ll be late.'],
[solo('PO'),'M','Mia moglie ha ragione, come sempre.','My wife is right, as usual.'],
[solo('MPNO'),'MN','Uno dei miei figli ha lasciato la luce accesa.','One of my kids left the light on.'],
[solo('NO'),'IG','I figli di mia figlia mangiano troppo poco.','My daughter’s kids don’t eat enough.'],
[solo('NO'),'P','Mio genero cucina meglio di me.','My son-in-law cooks better than I do.'],
[solo('NO'),'U','Mio figlio Ugo non si pettina mai.','My son Ugo never combs his hair.'],
[solo('MP'),'IG','I miei figli, Nico e Gaia, hanno perso le chiavi.','My kids, Nico and Gaia, lost the keys.'],
[solo('P'),'O','Mio suocero, il nonno, russa davanti alla tele.','My father-in-law, Grandpa, is snoring at the TV.'],
[solo('P'),'N','Mia suocera, la nonna, cucina meglio di me.','My mother-in-law, Grandma, cooks better than I do.'],
[solo('IG'),'U','Lo zio Ugo è il mio zio preferito.','Uncle Ugo is my favorite uncle.'],
[tranne('I'),'I','Nico è in bagno da un’ora.','Nico has been in the bathroom for an hour.'],
[tranne('G'),'G','Gaia, hai lasciato qui l’ombrello.','Gaia, you left your umbrella here.'],
[tranne('N'),'N','Chi accompagna la nonna dal medico?','Who is taking Grandma to the doctor?'],
[tranne('P'),'P','Papà ha perso di nuovo il telecomando.','Dad lost the remote again.'],
[tranne('M'),'M','Mamma è al telefono da un’ora.','Mom has been on the phone for an hour.'],
[tranne('U'),'U','Zio Ugo porta il vino.','Uncle Ugo is bringing the wine.'],
[tranne('O'),'O','Il nonno dorme davanti alla tele.','Grandpa is asleep in front of the TV.'],
[tranne('IG'),'IG','Nico e Gaia litigano per il caricatore.','Nico and Gaia are fighting over the charger.'],
[tranne('MP'),'MP','Mamma e papà sono al cinema fino alle dieci.','Mom and Dad are at the movies until ten.'],
[tranne('NG'),'NG','La nonna e Gaia barano a carte.','Grandma and Gaia cheat at cards.'],
[tranne('PI'),'PI','Papà e Nico sono rimasti a piedi.','Dad and Nico got a flat tire.'],
[tranne('MI'),'MI','Mamma e Nico sono dal dentista.','Mom and Nico are at the dentist.'],
[tranne('PG'),'PG','Papà e Gaia hanno bruciato la cena.','Dad and Gaia burned dinner.'],
[tranne('NP'),'NP','La nonna e papà hanno litigato per il sale.','Grandma and Dad had a fight over the salt.'],
[tranne('NM'),'NM','La nonna e mamma fanno la spesa insieme.','Grandma and Mom are out shopping together.'],
[tranne('UO'),'UO','Zio Ugo e il nonno sono a pesca.','Uncle Ugo and Grandpa went fishing.'],
[tranne('NO'),'NO','I nonni hanno cambiato il divano.','Grandma and Grandpa got a new couch.'],
[tranne('UM'),'UM','Zio Ugo e mamma ridono da soli.','Uncle Ugo and Mom can’t stop laughing.'],
[tranne('UI'),'UI','Zio Ugo ha tagliato i capelli a Nico.','Uncle Ugo cut Nico’s hair.'],
[tranne('OG'),'OG','Il nonno insegna a Gaia a fischiare.','Grandpa is teaching Gaia to whistle.'],
[tranne('OP'),'OP','Papà ha vinto a scacchi contro il nonno.','Dad beat Grandpa at chess.']]
// chi può mancare, e chi può aver scritto ogni messaggio, provando tutte le combinazioni
function risolvi(set,ms){const A=ms.map(f=>f[0](set)),manca=new Set,chi=ms.map(()=>new Set),ord=A.map((_,i)=>i).sort((a,b)=>A[a].length-A[b].length),us=new Set,v=[];(function r(k){if(k===ord.length){manca.add(set.find(p=>!us.has(p)));v.forEach((p,i)=>chi[i].add(p));return}const i=ord[k];for(const p of A[i])if(!us.has(p)){us.add(p);v[i]=p;r(k+1);us.delete(p)}})(0);return {manca:[...manca],chi:chi.map(c=>[...c]),A}}
let ult='';function genera(liv){const set=liv<3?[...'NMPIG']:liv<5?[...'NMPIGU']:[...'NOMPIGU'],ok=F.filter(f=>[...f[1]].every(p=>set.includes(p))),certi=liv<2?[1,3]:liv<3?[1,2]:liv<5?[1,2]:liv<7?[0,2]:[0,1]
 for(let t=0;t<60000;t++){const ms=mischia(ok).slice(0,set.length-1),n=ms.filter(f=>f[0](set).length===1).length;if(n<certi[0]||n>certi[1])continue;const R=risolvi(set,ms);if(R.manca.length!==1||R.manca[0]===ult&&Math.random()<.8)continue;
  // con una sola soluzione chi manca è sempre escluso da tutti i messaggi: il difetto è quando il suo nome si ripete. Deve saltar fuori dalle parentele, non dai nomi (1/1/2027)
  const no=p=>ms.filter(f=>f[1].includes(p)).length,nm=no(R.manca[0]),gr=p=>R.A.filter(a=>a.includes(p)).length;if(t<7000&&(nm>(liv<3?2:1)||set.filter(p=>no(p)>nm).length<(liv<3?1:2)||set.filter(p=>p!==R.manca[0]&&gr(p)<2).length<(liv<3||liv>6?0:1)))continue;ult=R.manca[0];return {liv,set,nomi:mischia(set),ms,manca:R.manca[0],chi:R.chi}}throw Error('chat')}
// chi è chi: serve per capire chi può dire «mio figlio», «mio marito», «mio cognato»
const ALB={it:s=>[s.includes('O')?'Nonna e nonno sono i genitori di mamma':'La nonna è la madre di mamma',s.includes('U')?' e di zio Ugo, che non è sposato':'','. Papà è il marito di mamma. Nico e Gaia sono i loro figli.'].join(''),en:s=>[s.includes('O')?'Grandma and Grandpa are Mom’s parents':'Grandma is Mom’s mother',s.includes('U')?', and Uncle Ugo’s. He isn’t married':'','. Dad is Mom’s husband. Nico and Gaia are their kids.'].join('')}
return {genera,risolvi,NO,F,ALB}})()
