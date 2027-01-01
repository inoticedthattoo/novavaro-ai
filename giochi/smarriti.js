// «Batti gli occhi»: l'ufficio oggetti smarriti. Ogni scaffale è disegnato qui, a caso: nessuna immagine, nessuna partita uguale (Marco, 1/1/2027)
const SMARRITI=(()=>{
const INK='#130d22',K={r:'#C4523F',t:'#3F8F86',g:'#D6A03C',b:'#6479C2',p:'#B2648F',v:'#86A057',c:'#D9CDBA',m:'#7D5A45',n:'#39304f',x:'#B9BED0'},COL=['r','t','g','b','p','v','c','m']
// [colore, tracciato, spessore del contorno o 0]; A = colore dell'oggetto, B = secondo colore, '' = solo linea; s = ombra, h = luce. Riquadro 100×100, appoggiato a y=96
const O={
ombrello:[['',"M50 20V11Q50 3 42 3Q35 3 35 11",5],['m',"M47 72H53V95H47Z"],['A',"M50 14L65 64Q58 80 50 80Q42 80 35 64Z"],['s',"M50 14L65 64Q58 80 50 80Z",0],['',"M50 14L45 78M50 14L56 78",1.6],['B',"M37 58Q50 68 63 58L64 64Q50 74 36 64Z"]],
cappello:[['A',"M6 82Q12 72 30 74H70Q88 72 94 82Q90 96 50 96Q10 96 6 82Z"],['A',"M27 78Q24 42 40 44Q50 51 62 44Q77 42 73 78Q50 86 27 78Z"],['s',"M60 46Q77 42 73 78Q66 82 58 82Z",0],['B',"M27 68Q50 76 73 68L73 78Q50 86 27 78Z"]],
chiave:[['A',"M50 20a18 18 0 1 0 .1 0ZM50 30a8 8 0 1 1 -.1 0Z"],['A',"M46 55H54V94H46Z"],['A',"M54 74H69V81H62V85H69V92H54Z"],['h',"M40 28Q44 23 50 23",0]],
valigia:[['',"M38 42V33Q38 28 43 28H57Q62 28 62 33V42",5],['A',"M10 48Q10 42 16 42H84Q90 42 90 48V90Q90 96 84 96H16Q10 96 10 90Z"],['s',"M10 78H90V90Q90 96 84 96H16Q10 96 10 90Z",0],['B',"M24 42H31V96H24ZM69 42H76V96H69Z"],['c',"M40 55H56V68H40Z",1.8],['',"M43 60H53M43 64H49",1.3]],
lanterna:[['',"M36 26Q50 4 64 26",3],['n',"M34 26H66L70 36H30Z"],['g',"M33 36H67V82H33Z"],['h',"M45 52Q50 40 55 52Q58 66 50 68Q42 66 45 52Z",0],['',"M33 36L67 82M67 36L33 82",1.2],['n',"M28 82H72V96H28Z"]],
libri:[['A',"M14 80H84V96H14Z"],['c',"M78 82H84V94H78Z",1.2],['B',"M20 65H90V80H20Z"],['c',"M20 67H26V78H20Z",1.2],['A',"M12 50H76V65H12Z"],['c',"M70 52H76V63H70Z",1.2],['',"M24 50V65M34 80V96M44 65V80",2]],
tazza:[['',"M70 62H78Q88 62 88 72Q88 84 74 84H68",7],['B',"M70 60H79Q91 60 91 72Q91 87 74 87H68V81H74Q84 81 84 72Q84 66 78 66H70Z",2],['A',"M20 54H72V82Q72 96 58 96H34Q20 96 20 82Z"],['s',"M58 54H72V82Q72 96 58 96Z",0],['B',"M20 64H72V71H20Z",1.8]],
bottiglia:[['m',"M43 8H57V18H43Z"],['A',"M42 18H58V36Q72 44 72 56V92Q72 96 68 96H32Q28 96 28 92V56Q28 44 42 36Z"],['h',"M33 54H38V88H33Z",0],['c',"M40 60H66V80H40Z",1.8],['',"M45 67H61M45 73H55",1.4]],
occhiali:[['',"M14 78L26 62M86 78L74 62",3],['b',"M28 66a14 14 0 1 0 .1 0ZM72 66a14 14 0 1 0 .1 0Z",4.5],['h',"M21 76Q23 71 28 70M65 76Q67 71 72 70",0],['',"M42 78Q50 70 58 78",3.5]],
sveglia:[['',"M32 90L26 96M68 90L74 96",5],['B',"M20 42Q20 26 36 28Z M80 42Q80 26 64 28Z"],['A',"M50 32a32 32 0 1 0 .1 0Z"],['c',"M50 40a24 24 0 1 0 .1 0Z",2],['',"M50 64V48M50 64L62 70",3]],
scarpa:[['A',"M14 50Q24 56 36 48L46 64Q62 72 80 76Q94 80 94 90H14Z"],['n',"M12 88H95V96H12Z"],['s',"M14 74Q40 78 60 88H14Z",0],['c',"M40 58L50 52M45 64L55 58M52 69L61 63",2.4],['B',"M14 50Q24 56 36 48L38 52Q26 62 14 57Z",2]],
guanto:[['A',"M34 84V60L20 50Q14 38 25 37L38 48Q34 16 54 16Q74 16 73 48L69 84Z"],['s',"M58 17Q74 20 73 48L69 84H60Z",0],['B',"M32 80H71V96H32Z"],['',"M40 82V95M48 82V95M56 82V95M64 82V95",1.4]],
telefono:[['A',"M14 96L27 56H73L86 96Z"],['s',"M62 56H73L86 96H70Z",0],['c',"M50 62a15 15 0 1 0 .1 0Z",2],['n',"M50 71a6 6 0 1 0 .1 0Z",1.5],['A',"M8 50Q8 34 28 34H72Q92 34 92 50L86 57H72L68 48H32L28 57H14Z"]],
candela:[['g',"M50 10Q62 26 50 38Q38 26 50 10Z",2],['c',"M41 40H59V82H41Z"],['s',"M52 40H59V82H52Z",0],['A',"M22 80H78Q76 96 62 96H38Q24 96 22 80Z"],['',"M78 84Q92 78 88 90Q84 96 74 91",3.5]],
busta:[['c',"M8 48H92V96H8Z"],['s',"M8 84H92V96H8Z",0],['',"M8 48L50 78L92 48M8 96L38 70M92 96L62 70",2],['A',"M50 70a7 7 0 1 0 .1 0Z",2],['B',"M76 54H87V66H76Z",1.5]],
cornice:[['A',"M18 32H82V96H18Z"],['c',"M27 41H73V87H27Z",2],['n',"M34 87Q34 70 46 70Q40 52 51 52Q62 52 56 70Q68 70 68 87Z",0],['',"M50 32L56 24",2.4]],
vaso:[['',"M50 60Q46 36 62 24M50 54Q42 46 34 44",3],['v',"M34 44Q24 36 22 46Q28 52 34 44Z",1.8],['B',"M62 24a9 9 0 1 0 -12 -6a9 9 0 1 0 12 6a8 8 0 1 0 8 -10a9 9 0 1 0 -14 -2",2],['A',"M34 58H66Q62 66 72 78Q76 96 60 96H40Q24 96 28 78Q38 66 34 58Z"],['s',"M58 58H66Q62 66 72 78Q76 96 60 96Q66 78 58 58Z",0]],
teiera:[['',"M26 62Q6 60 10 76Q14 88 30 84",6],['A',"M74 74Q82 72 86 54L95 52Q92 82 76 88Z"],['A',"M24 72Q24 52 50 52Q76 52 76 72Q76 96 60 96H40Q24 96 24 72Z"],['B',"M34 53Q50 44 66 53Q50 60 34 53Z"],['B',"M50 38a5 5 0 1 0 .1 0Z",2],['h',"M32 68Q34 60 42 58",0]],
radio:[['',"M70 44L90 14",2.6],['A',"M8 50Q8 44 14 44H86Q92 44 92 50V90Q92 96 86 96H14Q8 96 8 90Z"],['n',"M70 54a13 13 0 1 0 .1 0Z",2],['g',"M70 61a6 6 0 1 0 .1 0Z",1.5],['',"M18 56H48M18 64H48M18 72H48M18 80H48",2.6],['B',"M62 84H78V90H62Z",1.5]],
macchina:[['n',"M20 46H34V54H20Z"],['B',"M58 38H78V52H58Z"],['A',"M8 52H92V96H8Z"],['s',"M8 84H92V96H8Z",0],['n',"M46 54a19 19 0 1 0 .1 0Z"],['b',"M46 63a10 10 0 1 0 .1 0Z",1.6],['h',"M40 70Q42 66 46 66",0],['g',"M76 58H86V66H76Z",1.5]],
campana:[['',"M50 30V22",5],['A',"M50 28Q74 32 75 70L84 86H16L25 70Q26 32 50 28Z"],['s',"M60 31Q74 38 75 70L84 86H64Z",0],['B',"M14 84H86V91H14Z"],['n',"M43 91H57Q56 98 50 98Q44 98 43 91Z",1.5]],
orso:[['A',"M32 24a10 10 0 1 0 .1 0ZM68 24a10 10 0 1 0 .1 0Z"],['A',"M34 64Q16 62 18 76Q20 84 32 80ZM66 64Q84 62 82 76Q80 84 68 80Z"],['A',"M50 58Q74 58 70 84Q84 84 80 96H56Q50 88 44 96H20Q16 84 30 84Q26 58 50 58Z"],['A',"M50 26a21 20 0 1 0 .1 0Z"],['c',"M50 46a9 7 0 1 0 .1 0Z",1.6],['n',"M42 40a2.6 2.6 0 1 0 .1 0ZM58 40a2.6 2.6 0 1 0 .1 0ZM50 47a3 2.4 0 1 0 .1 0Z",0],['B',"M50 66L38 60V72ZM50 66L62 60V72Z",1.8]],
clessidra:[['x',"M30 32H70Q70 54 54 62Q70 70 70 88H30Q30 70 46 62Q30 54 30 32Z"],['g',"M36 46H64Q60 54 50 60Q40 54 36 46ZM34 86Q36 76 50 74Q64 76 66 86Z",1.2],['A',"M22 22H78V32H22ZM22 87H78V96H22Z"]],
barca:[['m',"M48 20H52V74H48Z"],['c',"M54 24Q86 46 86 68H54Z"],['B',"M46 32Q24 50 22 68H46Z"],['A',"M8 74H94Q88 96 72 96H28Q14 96 8 74Z"],['s',"M14 86H88Q82 96 72 96H28Q18 96 14 86Z",0],['r',"M52 20L68 14V24L52 26Z",1.6]],
innaffiatoio:[['',"M30 50Q40 22 66 50",4.5],['A',"M68 76L90 42L97 47L74 90Z"],['B',"M84 36L100 46L96 52L80 42Z"],['A',"M24 50H72L76 96H20Z"],['s',"M60 50H72L76 96H62Z",0],['B',"M22 72H74L75 79H21Z",1.6]],
gatto:[['A',"M70 92Q92 92 88 70Q86 60 80 64Q84 78 68 80Z"],['A',"M28 96Q26 66 38 54L30 26L42 34H54L66 26L60 54Q76 70 74 96Z"],['s',"M58 54Q76 70 74 96H62Q66 76 58 54Z",0],['n',"M41 42a2.4 3 0 1 0 .1 0ZM55 42a2.4 3 0 1 0 .1 0Z",0],['B',"M34 56Q48 64 62 55L61 61Q48 70 34 62Z",1.6],['',"M46 50L48 52L50 50",1.6]],
lampada:[['n',"M30 90H70V96H30Z"],['B',"M47 60H53V91H47Z"],['A',"M34 24H66L80 62H20Z"],['s',"M58 24H66L80 62H64Z",0],['',"M66 62V76",1.6],['g',"M66 76a2.6 2.6 0 1 0 .1 0Z",1.2]],
tromba:[['A',"M6 58L30 68H78V78H30L6 90Z"],['',"M44 68V54M54 68V54M64 68V54",5],['B',"M40 50H48V56H40ZM50 50H58V56H50ZM60 50H68V56H60Z",1.4],['A',"M40 78Q40 94 50 94H64Q74 94 74 78H67Q67 87 61 87H53Q47 87 47 78Z"],['A',"M78 69H92V77H78Z"]],
rullo:[['c',"M26 40Q26 32 34 32H84Q76 34 76 42V88Q76 96 68 96H18Q26 94 26 86Z"],['',"M36 46H66M36 56H66M36 66H60M36 76H64",1.8],['A',"M60 78a7 7 0 1 0 .1 0Z",1.6]],
trottola:[['',"M50 18V40",5],['A',"M14 56Q50 30 86 56Q80 74 52 94H48Q20 74 14 56Z"],['B',"M14 56Q50 70 86 56L83 64Q50 80 17 64Z",1.8],['s',"M62 68L84 60Q78 76 52 94Z",0]]}
const SPEC='chiave tazza scarpa guanto vaso teiera radio macchina barca innaffiatoio gatto tromba ombrello libri rullo'.split(' '),FISSI='occhiali lanterna busta rullo'.split(' ')    // chi cambia davvero se si gira; chi non ha un colore suo
const P={};for(const k in O)P[k]=O[k].map(([c,d,w])=>[c,new Path2D(d),w===undefined?3:w])
const rn=Math.random,ri=n=>Math.floor(rn()*n),pick=a=>a[ri(a.length)],altro=(a,...no)=>{let x;do x=pick(a);while(no.includes(x));return x}
function oggetto(c,e,x,y,s){c.save();c.translate(x,y);c.scale(e.gira?-s:s,s);c.rotate((e.rot||0)*(e.gira?-1:1));c.translate(-50,-96);c.lineJoin=c.lineCap='round'
 for(const [k,p,w] of P[e.o]){if(k==='s'){c.fillStyle='rgba(16,8,40,.3)';c.fill(p);continue}if(k==='h'){if(w===0){c.fillStyle='rgba(255,255,255,.34)';c.fill(p)}continue}
  if(k){c.fillStyle=K[k==='A'?e.a:k==='B'?e.b:k]||k;c.fill(p,'evenodd')}if(w){c.strokeStyle=INK;c.lineWidth=w;c.stroke(p)}}
 c.restore()}
// partita nuova: righe e caselle, oggetti, colori, e una sola cosa che cambia
const TIPI=[['via','nuovo'],['altro','via','nuovo'],['altro','gira'],['gira','colore','altro'],['gira','colore','tag','scambio']]
let ultimi=[]
function partita(liv){const R=liv<3?5:liv<6?6:7,C=liv<5?5:6,E=[],nomi=Object.keys(O);let mazzo=[]
 for(let r=0;r<R;r++)for(let k=0;k<C;k++){if(!mazzo.length)mazzo=nomi.slice().sort(()=>rn()-.5);const a=pick(COL);E.push({r,k,o:mazzo.pop(),a,b:altro(COL,a),gira:rn()<.5,tag:rn()<.35,dx:(rn()-.5)*.14,z:.9+rn()*.14,rot:(rn()-.5)*.1,vuoto:rn()<(liv<3?.18:.12)})}
 const tipo=pick(TIPI[Math.min(liv,5)-1]),vuoti=E.filter(e=>e.vuoto),pieni=E.filter(e=>!e.vuoto);if(!vuoti.length){const e=pieni.pop();e.vuoto=true;vuoti.push(e)}
 const libero=e=>!ultimi.includes(e.r+'.'+e.k);let c=tipo==='nuovo'?pick(vuoti.filter(libero).length?vuoti.filter(libero):vuoti):pick(pieni.filter(e=>libero(e)&&(tipo!=='gira'||SPEC.includes(e.o))&&(tipo!=='colore'||!FISSI.includes(e.o))&&(tipo!=='scambio'||E.some(v=>!v.vuoto&&v.r===e.r&&Math.abs(v.k-e.k)===1&&v.o!==e.o)))),d
 if(tipo==='scambio'){d=E.find(e=>!e.vuoto&&e.r===c.r&&Math.abs(e.k-c.k)===1&&e.o!==c.o)}
 ultimi=[c.r+'.'+c.k,...ultimi].slice(0,8)
 const F=E.map(e=>({...e})),f=F[E.indexOf(c)];let t=tipo==='scambio'&&!d?'colore':tipo
 if(t==='via')f.vuoto=true;if(t==='nuovo')f.vuoto=false;if(t==='altro')f.o=altro(nomi,f.o);if(t==='gira')f.gira=!f.gira;if(t==='colore')f.a=altro(COL,f.a,f.b);if(t==='tag')f.tag=!f.tag
 if(t==='scambio'){const g=F[E.indexOf(d)];for(const q of['o','a','b','gira','tag'])[f[q],g[q]]=[g[q],f[q]]}
 const semi=[...Array(60)].map(rn);return {R,C,A:E,B:F,tipo:t,ar:Math.min(1.5,R*.235*1.02),semi,sol:[c,t==='scambio'?d:null].filter(Boolean).map(e=>[(.035+.93*(e.k+.5)/C),(e.r+.55)/R])}}
function disegna(cv,p,E,W,H,r){cv.width=W*r;cv.height=H*r;const c=cv.getContext('2d');c.setTransform(r,0,0,r,0,0);const rh=H/p.R,m=W*.035,cw=(W-2*m)/p.C
 let g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#5a4a80');g.addColorStop(1,'#40345f');c.fillStyle=g;c.fillRect(0,0,W,H)
 c.strokeStyle='rgba(19,13,34,.28)';c.lineWidth=1;p.semi.forEach((s,i)=>{const x=s*W,y=p.semi[(i+17)%60]*H;c.beginPath();c.moveTo(x,y);c.lineTo(x+9+14*p.semi[(i+5)%60],y-7);c.stroke()})
 const th=Math.max(7,rh*.085);for(let i=0;i<p.R;i++){const y=(i+1)*rh;c.fillStyle='rgba(16,8,40,.38)';c.fillRect(0,i*rh,W,rh*.12);c.fillStyle='#9a6f5c';c.fillRect(0,y-th,W,th);c.fillStyle='#c39678';c.fillRect(0,y-th,W,th*.3);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(-3,y-th,W+6,th)}
 c.fillStyle='#7d5848';for(const x of[0,W-m*.8]){c.fillRect(x,0,m*.8,H);c.strokeRect(x,-3,m*.8,H+6)}
 for(const e of E){if(e.vuoto)continue;const x=m+cw*(e.k+.5+e.dx),y=(e.r+1)*rh-th,s=Math.min(cw*.92,rh*.86)/100*e.z;c.fillStyle='rgba(16,8,40,.4)';c.beginPath();c.ellipse(x,y,38*s,4.5*s,0,0,7);c.fill();oggetto(c,e,x,y+2*s,s);if(e.tag){const q=Math.max(7,th*1.05);c.fillStyle='#F3E7C9';c.strokeStyle=INK;c.lineWidth=1.8;c.fillRect(x-q,y+1,q*2,q*1.25);c.strokeRect(x-q,y+1,q*2,q*1.25);c.fillStyle=INK;c.fillRect(x-q*.55,y+q*.5,q*1.1,1.6)}}}
return {partita,disegna,O,oggetto,SPEC}})()
