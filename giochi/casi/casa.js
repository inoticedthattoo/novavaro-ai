// «Qualcuno è in casa»: casi generati, uno diverso ogni volta e più duri a ogni livello (Mandusophia, 1/1/2027, 19:23). Il primo in assoluto resta quello del video.
// Regola: una prova è una cosa che né Rita (fuori da una certa ora) né Vito (in viaggio) possono aver fatto. Tutto il resto ha una spiegazione nei fogli.
const CASA=(()=>{const ri=n=>Math.floor(Math.random()*n),pick=a=>a[ri(a.length)],mischia=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
const GI={it:['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'],en:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']},GC={it:['lun.','mar.','merc.','giov.','ven.','sab.','dom.'],en:['Mon','Tue','Wed','Thu','Fri','Sat','Sun']},g=(L,d,c)=>(c?GC:GI)[L][(d-11+14)%7]
const ora=(L,m,c)=>{m=(m+1440)%1440;const h=Math.floor(m/60),x=String(m%60).padStart(2,'0');return L==='it'?`${h}:${x}`:`${(h+11)%12+1}${m%60||!c?':'+x:''} ${h<12?'am':'pm'}`}
const CIBI=['pesce','noci','formaggio']
function prova(liv){const marg=liv<3?40:liv<5?22:liv<7?14:8,W={liv,segna:liv>4};W.inizio=pick([1200,1230,1260,1290,1320]);W.ant=liv<3?0:pick([15,20,25,35,40,45]);W.via=W.inizio-W.ant;W.ora=W.via+45+5*ri(27);if(W.ora<1265||W.ora>1435)return null
 const gap=W.ora-W.via;W.gap=gap;W.oggi=12+ri(3);// Vito non parte mai oggi: potrebbe essere uscito dopo Rita
 W.parte=11+ri(W.oggi-11);W.torna=W.oggi+1+ri(16-W.oggi);W.all=pick(CIBI)
 const pool=liv<3?['catena','tazza','piatto','ombrello','radio','stivali']:liv<5?['catena','tazza','piatto','ombrello','radio','stivali','candela','bicchiere','timer']:['piatto','ombrello','radio','stivali','candela','bicchiere','timer','calendario','tazza']
 const pr=mischia(pool).slice(0,3),è=o=>pr.includes(o),conti=pr.filter(o=>['candela','bicchiere','timer','ombrello','tazza'].includes(o)).length;if(liv>2&&conti<1||liv>4&&conti<2)return null
 // pioggia: prima o dopo l'uscita di Rita
 const dopo=è('ombrello')||è('stivali')||Math.random()<.35,m2=Math.max(10,marg>>1);if(dopo){const a=W.via+m2+5*ri(8),b=a+20+5*ri(6);if(b>W.ora-5)return null;W.pioggia=[a,b]}else{const a=W.via-m2-25-5*ri(12);W.pioggia=[a,Math.min(a+25+5*ri(8),W.ora-10)]}
 W.pioggia=W.pioggia.map(x=>Math.round(x/5)*5);if(dopo&&W.pioggia[0]<W.via+10||!dopo&&W.pioggia[0]>W.via-10)return null
 W.ombrello=è('ombrello')?1:dopo?0:+(Math.random()<.8);W.stivali=+è('stivali')
 W.catena=+è('catena');W.calendario=+è('calendario');W.radio=è('radio')?['spegne',1]:pick([['mai',1],['mai',1],['spegne',0]])
 // tè, ghiaccio, candela e timer: conta da quanto tempo
 const te=[15,20,25].filter(x=>x<=gap-marg);if(è('tazza')){if(!te.length)return null;W.tazza=pick(te)}else W.tazza=0
 const extra=mischia(['candela','bicchiere','timer'].filter(o=>!è(o))).slice(0,liv<2?0:liv<3?1:3);W.extra=['candela','bicchiere','timer'].filter(o=>è(o)||extra.includes(o))
 for(const o of W.extra){const v=è(o)
  if(o==='candela'){const c=[];for(const d of[60,120,180,240])for(const r of[.75,.5,.25]){const b=d*(1-r);if(v?b<=gap-marg&&b>=15:b>=gap+marg)c.push([d,r,b])}if(!c.length){if(v)return null;W.candela=null;continue}W.candela=pick(c)}
  if(o==='bicchiere'){const c=[15,20,25,30,40,50,60,75,90,120].filter(s=>v?s<=gap-marg:s>=gap+marg);if(v&&!c.length)return null;W.bicchiere=c.length&&(v||Math.random()<.75)?pick(c):0}
  if(o==='timer'){const c=[];for(let r=5;r<=50;r+=5)if(v?60-r<=gap-marg:60-r>=gap+marg)c.push(r);if(v&&!c.length)return null;W.timer=c.length?pick(c):0}}
 if(W.candela===null){if(è('candela'))return null;W.extra=W.extra.filter(o=>o!=='candela')}
 if(è('piatto')){W.cibo=W.all;W.quando=W.oggi}else if(liv>4&&Math.random()<.6){W.cibo=W.all;W.quando=W.parte-1}else{W.cibo=pick(CIBI.filter(c=>c!==W.all));W.quando=W.oggi}W.oras=1080+15*ri(5)
 W.posti=mischia([0,1,2,3]);W.prove=pr;return verifica(W)?W:null}
// controllo indipendente: rifà il ragionamento dai soli dati che si leggono
function reggono(W){const via=W.inizio-W.ant,gap=W.ora-via,R=[];if(W.catena)R.push('catena');if(W.tazza&&W.tazza<gap)R.push('tazza');if(W.extra.includes('candela')&&W.candela[0]*(1-W.candela[1])<gap)R.push('candela');if(W.extra.includes('bicchiere')&&W.bicchiere&&W.bicchiere<gap)R.push('bicchiere');if(W.extra.includes('timer')&&W.timer&&60-W.timer<gap)R.push('timer')
 if(W.cibo===W.all&&W.quando>=W.parte)R.push('piatto');if(W.ombrello&&W.pioggia[0]>via)R.push('ombrello');if(W.stivali&&W.pioggia[0]>via)R.push('stivali');if(W.radio[1]&&W.radio[0]==='spegne')R.push('radio');if(W.calendario)R.push('calendario');return R}
const verifica=W=>{const R=reggono(W);return R.length===3&&W.prove.every(o=>R.includes(o))&&W.pioggia[1]>W.pioggia[0]&&W.pioggia[1]<W.ora}
let ultime='';function genera(liv){for(let i=0;i<20000;i++){const W=prova(Math.min(liv,9));if(W){const f=W.prove.slice().sort().join();if(f!==ultime){ultime=f;return W}}}throw Error('caso')}
const min=(L,m)=>L==='it'?(m%60===0?(m===60?'un’ora':m/60+' ore'):m+' minuti'):(m%60===0?(m===60?'one hour':m/60+' hours'):m+' minutes'),RE={it:{.75:'Ne restano tre quarti',.5:'Ne resta metà',.25:'Ne resta un quarto'},en:{.75:'Three quarters left',.5:'Half left',.25:'One quarter left'}}
const CT={it:{pesce:['niente pesce','Una lisca di trota.','Pescheria','1 trota','Il pesce è di stasera: Rita non può mangiarlo'],noci:['niente noci','Gusci di noce.','Frutta secca','noci','Le noci sono di stasera: Rita non può mangiarle'],formaggio:['niente formaggio','Una crosta di formaggio.','Caseificio','1 pecorino','Il formaggio è di stasera: Rita non può mangiarlo']},en:{pesce:['no fish','Trout bones.','Fish shop','1 trout','The fish is from tonight: Rita can’t eat it'],noci:['no nuts','Walnut shells.','Nut shop','walnuts','The walnuts are from tonight: Rita can’t eat them'],formaggio:['no cheese','A cheese rind.','Cheese shop','1 cheddar','The cheese is from tonight: Rita can’t eat it']}}
// scritte dentro la stanza
const scritte=(L,W)=>{const it=L==='it',o=m=>ora(L,m,1).replace(' ','');return {t:[it?'TURNI':'SHIFTS','RITA',`${it?o(W.inizio).replace(':00',''):o(W.inizio)}–${it?o(W.inizio+480).replace(':00',''):o(W.inizio+480)}`,...(W.ant?[it?`esce ${W.ant}`:`leaves ${W.ant}`,it?'min prima':'min early']:[it?'tutte le':'every',it?'notti':'night'])],b:[(it?'Via ':'Away ')+g(L,W.parte,1),(it?'torno ':'back ')+g(L,W.torna,1),'Vito'],a:['RITA:',...({it:{pesce:['NIENTE','PESCE!'],noci:['NIENTE','NOCI!'],formaggio:['NO','FORMAGGIO']},en:{pesce:['NO','FISH!'],noci:['NO','NUTS!'],formaggio:['NO','CHEESE!']}})[L][W.all]],m:it?'GENNAIO':'JANUARY',s:[CT[L][W.cibo][2].toUpperCase(),`${g(L,W.quando,1)} ${ora(L,W.oras,1)}`,CT[L][W.cibo][3]]}}
// che cosa si legge toccando
function testi(L,W,base){const it=L==='it',h=m=>ora(L,m),c=CT[L][W.cibo],p=W.pioggia;return {...base,
 orologio:it?`Orologio. Sono le ${h(W.ora)}.`:`Clock. It is ${h(W.ora)}.`,
 finestra:it?`Finestra. Chiusa. Quinto piano. Stasera ha piovuto dalle ${h(p[0])} alle ${h(p[1])}.`:`Window. Closed. Fifth floor. Tonight it rained from ${h(p[0])} to ${h(p[1])}.`,
 calendario:(it?`Calendario. Oggi è ${g(L,W.oggi)} ${W.oggi} gennaio.`:`Calendar. Today is ${g(L,W.oggi)}, January ${W.oggi}.`)+(W.segna?it?(W.calendario?' Il giorno è già barrato.':' Il giorno non è ancora barrato.')+' Rita barra ogni giorno solo la mattina dopo, quando torna.':(W.calendario?' It is already crossed off.':' It is not crossed off yet.')+' Rita crosses off each day only the next morning, when she gets back.':''),
 turni:it?`Foglio dei turni. Rita lavora ogni notte dalle ${h(W.inizio)} alle ${h(W.inizio+480)}.${W.ant?` Esce di casa ${W.ant} minuti prima.`:' Abita sopra il lavoro: esce all’ora del turno.'}`:`Shift schedule. Rita works every night from ${h(W.inizio)} to ${h(W.inizio+480)}.${W.ant?` She leaves home ${W.ant} minutes early.`:' She lives above work: she leaves when the shift starts.'}`,
 biglietto:it?`Biglietto. «Via da ${g(L,W.parte)}, torno ${g(L,W.torna)}. Vito.»`:`Note. “Away from ${g(L,W.parte)}, back ${g(L,W.torna)}. Vito.”`,
 allergia:it?`Foglio. «Rita: ${CT[L][W.all][0]}!» È allergica.`:`Note. “Rita: ${CT[L][W.all][0]}!” She is allergic.`,
 catena:W.catena?base.catena:it?'Catena. Pende. Non è agganciata.':'Chain. Hanging loose. Not hooked.',
 stivali:W.stivali?it?'Stivali di Vito. Numero 44. Bagnati di pioggia di stasera. Rita porta il 37.':'Vito’s boots. Size 11. Wet from tonight’s rain. Rita wears a 6.':it?'Stivali di Vito. Numero 44. Asciutti.':'Vito’s boots. Size 11. Dry.',
 ombrello:W.ombrello?it?'Ombrello. È il solo in casa. Bagnato di pioggia di stasera.':'Umbrella. The only one in the home. Wet from tonight’s rain.':it?'Ombrello. È il solo in casa. Asciutto.':'Umbrella. The only one in the home. Dry.',
 radio:(W.radio[1]?it?'Radio. Accesa piano.':'Radio. On, turned low.':it?'Radio. Spenta.':'Radio. Off.')+(W.radio[0]==='mai'?it?' Rita non la spegne mai.':' Rita never switches it off.':it?' Rita la spegne sempre prima di uscire.':' Rita always switches it off before she leaves.'),
 tazza:W.tazza?it?`Tazza. Tè. Fuma ancora. Un tè così smette di fumare dopo ${W.tazza} minuti.`:`Mug. Tea. Still steaming. Tea like this stops steaming after ${W.tazza} minutes.`:it?'Tazza. Tè. Freddo.':'Mug. Tea. Cold.',
 piatto:(it?'Piatto. ':'Plate. ')+c[1],scontrino:it?`Scontrino. ${c[2]}, ${g(L,W.quando)}, ore ${h(W.oras)}.`:`Receipt. ${c[2]}, ${g(L,W.quando)}, ${h(W.oras)}.`,
 candela:W.candela?it?`Candela. Accesa. Intera dura ${min(L,W.candela[0])}. ${RE.it[W.candela[1]]}.`:`Candle. Lit. A new one lasts ${min(L,W.candela[0])}. ${RE.en[W.candela[1]]}.`:'',
 bicchiere:W.bicchiere?it?`Bicchiere. C’è ancora ghiaccio. Si scioglie in ${min(L,W.bicchiere)}.`:`Glass. There is still ice in it. Ice here melts in ${min(L,W.bicchiere)}.`:it?'Bicchiere. Acqua, a temperatura ambiente.':'Glass. Water, at room temperature.',
 timer:W.timer?it?`Timer da cucina. Mancano ${W.timer} minuti. Si carica al massimo a 60.`:`Kitchen timer. ${W.timer} minutes to go. It can be set to 60 at most.`:it?'Timer da cucina. Fermo a zero.':'Kitchen timer. Stopped at zero.'}}
function fine(L,W){const it=L==='it',h=m=>ora(L,m),P={
 catena:it?'La catena si aggancia solo da dentro.':'The chain only hooks from the inside.',
 tazza:it?`Il tè ha meno di ${W.tazza} minuti.`:`The tea is less than ${W.tazza} minutes old.`,
 candela:W.candela&&(it?`La candela brucia da ${min(L,W.candela[0]*(1-W.candela[1]))}.`:`The candle has been burning for ${min(L,W.candela[0]*(1-W.candela[1]))}.`),
 bicchiere:it?`Il ghiaccio è arrivato dopo le ${h(W.ora-W.bicchiere)}.`:`The ice went in after ${h(W.ora-W.bicchiere)}.`,
 timer:it?`Il timer non può essere partito prima delle ${h(W.ora-60+W.timer)}.`:`The timer can’t have been set before ${h(W.ora-60+W.timer)}.`,
 piatto:CT[L][W.cibo][4]+(it?', Vito è via.':', and Vito is away.'),
 ombrello:it?`Ha cominciato a piovere alle ${h(W.pioggia[0])}: l’ombrello è uscito dopo Rita.`:`The rain started at ${h(W.pioggia[0])}: the umbrella went out after Rita did.`,
 stivali:it?`Gli stivali di Vito hanno preso la pioggia delle ${h(W.pioggia[0])}, e Vito è via.`:`Vito’s boots were out in the rain that started at ${h(W.pioggia[0])}, and Vito is away.`,
 radio:it?'Rita spegne sempre la radio, e la radio è accesa.':'Rita always switches the radio off, and it is on.',
 calendario:it?'Oggi è già barrato, e Rita non è ancora tornata.':'Today is already crossed off, and Rita isn’t back yet.'}
 return (it?`Rita è uscita alle ${h(W.via)}, ${W.gap} minuti fa. `:`Rita left at ${h(W.via)}, ${W.gap} minutes ago. `)+W.prove.map(o=>P[o]).join(' ')}
return {genera,testi,scritte,fine,reggono,verifica}})()
