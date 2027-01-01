// Disegni dei casi (SVG), usati dalla pagina e dai Reel. Stile a inchiostro piatto SEMAIRA.
const K='#0a0d1a',PA='#EFEAE0',SG_='#3EE6C8',BR='#FF6B57',OR='#F4C95D'
const r_=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${a}/>`
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`
// ---------- l'ascensore: y = piano della cabina da 0 (terra) a 1 (ultimo), luce = display
function palazzo(y,testo,verso){
 let o=`<defs><linearGradient id="ci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1630"/><stop offset="1" stop-color="#1d4560"/></linearGradient><linearGradient id="va" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#070b18"/><stop offset=".5" stop-color="#101a33"/><stop offset="1" stop-color="#070b18"/></linearGradient><radialGradient id="al"><stop offset="0" stop-color="#3EE6C8" stop-opacity=".5"/><stop offset="1" stop-color="#3EE6C8" stop-opacity="0"/></radialGradient></defs>${r_(0,0,400,400,'url(#ci)')}`
 // città dietro
 ;[[0,150,46],[40,95,38],[330,120,40],[364,170,36]].forEach(([x,t,w],i)=>{o+=r_(x,t,w,260,'#14263f');for(let a=0;a<4;a++)for(let b=0;b<9;b++)if((a*7+b*5+i*3)%4===0)o+=r_(x+6+a*9,t+12+b*24,5,9,'#F4C95D','opacity=".55"')})
 o+=r_(70,28,260,372,'#26304d',st)+r_(62,18,276,16,'#3a4668',st)
 for(let p=0;p<5;p++){const Y=48+p*70;o+=`<path d="M70 ${Y+58}H330" stroke="${K}" stroke-width="3"/>`
  for(const [x,i] of [[86,0],[122,1],[250,2],[286,3]]){const on=(p*3+i*5)%7<2;o+=r_(x,Y+4,28,42,on?'#F4C95D':'#182440',st)+(on?`<path d="M${x+4} ${Y+44}c0-14 6-15 8-15s8 1 8 15" fill="#8a6a2f"/><circle cx="${x+12}" cy="${Y+24}" r="5" fill="#8a6a2f"/>`:'')+`<path d="M${x+14} ${Y+4}v42" stroke="${K}" stroke-width="1.6"/>`}}
 o+=r_(160,40,80,358,'url(#va)',st)
 for(let p=0;p<5;p++)o+=`<path d="M160 ${106+p*70}h80" stroke="#2c3a5e" stroke-width="2"/>`
 const Y=328-y*280
 o+=`<path d="M192 42V${Y}M208 42V${Y}" stroke="#7c88ab" stroke-width="2"/><ellipse cx="200" cy="${Y+32}" rx="86" ry="60" fill="url(#al)"/>`
 o+=r_(166,Y,68,64,'#56617f',st)+r_(171,Y+19,29,41,'#8591b3',st)+r_(200,Y+19,29,41,'#8591b3',st)+`<path d="M177 ${Y+26}v27M223 ${Y+26}v27" stroke="#b6bfd8" stroke-width="2"/>`+r_(172,Y+4,56,12,K)+`<text x="200" y="${Y+13.6}" text-anchor="middle" font-family="SG,Space Grotesk,Inter" font-weight="700" font-size="10.5" fill="${verso?OR:SG_}">${verso>0?'▲ ':verso<0?'▼ ':''}${testo||'—'}</text>`
 return o}
const PETTI={Nora:['#2f5a58','#caa27c','#1c1a22',1],Vito:['#70434a','#e6c0a0','#6b4a2e',0],Irma:['#8a8371','#f0d0b4','#c9c9cf',1],Gino:['#2b3350','#8d5f42','#15131a',0],Lena:['#6b5a4a','#e6c0a0','#a5452f',1],Rita:['#3a2f4d','#b07b55','#2b1d16',1]}
function busto(n){const [c,s,h,f]=PETTI[n];return `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 62c0-16 9-22 22-22s22 6 22 22z" fill="${c}" ${st}/>${f?`<path d="M15 44c-3-30 4-38 15-38s18 8 15 38z" fill="${h}" ${st}/>`:''}<path d="M25 34h10v9c-3 4-7 4-10 0z" fill="${s}"/><ellipse cx="30" cy="25" rx="11" ry="13" fill="${s}" ${st}/><path d="M18 23c0-12 6-16 12-16s13 4 12 16c-4-6-8-7-12-7s-9 2-12 7z" fill="${h}" ${st}/><rect x="20" y="23" width="20" height="6" rx="3" fill="${K}"/><rect x="22" y="25" width="16" height="2" fill="${SG_}"/></svg>`}
// ---------- la casa di notte: ogni oggetto è un gruppo data-o
const SCR={it:{t:['TURNI','RITA','22–6','tutte le','notti'],b:['Torno','giovedì.','Vito'],a:['RITA:','NIENTE','PESCE!'],m:'GENNAIO',s:['PESCHERIA','merc. 19:00','1 trota']},en:{t:['SHIFTS','RITA','10pm–6am','every','night'],b:['Back','Thursday.','Vito'],a:['RITA:','NO','FISH!'],m:'JANUARY',s:['FISH SHOP','Wed 7 pm','1 trout']}}
function casa(L,t=0,segni={}){const T=SCR[L],tx=(x,y,s,f,c,a='middle',w=700)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Inter,sans-serif" font-weight="${w}" font-size="${f}" fill="${c}">${s}</text>`
 const G=(id,d,x,y,w,h)=>`<g data-o="${id}" tabindex="0" role="button">${d}<rect class="h${segni[id]?' on':''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="transparent"/></g>`
 let o=`<defs><linearGradient id="mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2f45"/><stop offset="1" stop-color="#2d4a5c"/></linearGradient><linearGradient id="lu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff" stop-opacity=".34"/><stop offset="1" stop-color="#9fd8ff" stop-opacity=".03"/></linearGradient><linearGradient id="no" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1c3c"/><stop offset="1" stop-color="#3f6f8f"/></linearGradient></defs>`
 o+=r_(0,0,400,404,'url(#mu)');for(let x=20;x<400;x+=40)o+=`<path d="M${x} 0V404" stroke="#243d52" stroke-width="2"/>`
 o+=r_(0,392,400,14,'#1a2736',st)+r_(0,405,400,195,'#3a3040');for(let i=-8;i<=16;i++)o+=`<path d="M${200+(i-4)*26} 405L${200+(i-4)*78} 600" stroke="#2c2433" stroke-width="2"/>`;for(const y of [424,452,492,548])o+=`<path d="M0 ${y}H400" stroke="#2c2433" stroke-width="2"/>`
 // finestra e luce della strada
 o+=G('finestra',r_(150,118,92,124,'#101a30',st)+r_(156,124,80,112,'url(#no)')+[[158,178,18,58],[178,160,16,76],[196,186,20,50],[217,168,17,68]].map(([x,y,w,h],i)=>r_(x,y,w,h,'#16294a')+[0,1,2,3].map(k=>(k+i)%2?r_(x+4,y+8+k*13,4,6,OR):r_(x+w-8,y+8+k*13,4,6,'#2a4a70')).join('')).join('')+`<circle cx="222" cy="142" r="8" fill="#e9f2ff"/><path d="M196 124V236M156 180H236" stroke="${K}" stroke-width="4"/>`+r_(144,240,104,8,'#56617f',st),148,114,96,120)
 // orologio: le undici e quaranta di sera
 const L_=(a,l,w,c)=>`<path d="M196 72L${196+Math.sin(a)*l} ${72-Math.cos(a)*l}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
 o+=G('orologio',`<circle cx="196" cy="72" r="28" fill="${PA}" ${st}/>`+[...Array(12)].map((_,i)=>`<path d="M${196+Math.sin(i*.5236)*22} ${72-Math.cos(i*.5236)*22}L${196+Math.sin(i*.5236)*25} ${72-Math.cos(i*.5236)*25}" stroke="${K}" stroke-width="${i%3?1.4:3}"/>`).join('')+L_(11.667*.5236,13,4.5,K)+L_(4.1888,20,3,K)+`<circle cx="196" cy="72" r="2.6" fill="${BR}"/>`,164,40,64,64)
 // calendario: mercoledì 13 (gennaio 2027: il 13 è mercoledì)
 o+=G('calendario',r_(256,126,38,58,PA,st)+r_(256,126,38,13,BR,st)+tx(275,136,T.m,6.3,'#fff')+[11,12,13,14,15,16].map((n,i)=>{const x=263+(i%3)*12,y=153+Math.floor(i/3)*17;return (n===13?`<circle cx="${x}" cy="${y-3}" r="6.4" fill="none" stroke="${BR}" stroke-width="1.8"/>`:'')+tx(x,y,n,7.6,K)+(n<13?`<path d="M${x-5} ${y+1}l10-8M${x-5} ${y-7}l10 8" stroke="${BR}" stroke-width="1.5"/>`:'')}).join(''),252,122,46,66)
 // porta con catena
 o+=r_(16,112,112,284,'#141d2d',st)+G('porta',r_(24,120,92,276,'#6b4038',st)+r_(36,136,68,92,'#5a342e',st)+r_(36,250,68,126,'#5a342e',st)+`<circle cx="70" cy="180" r="5" fill="#c9b27a" ${st}/><circle cx="105" cy="262" r="6.5" fill="#c9b27a" ${st}/>`,26,236,80,156)
 o+=G('catena',r_(90,202,22,10,'#c9b27a',st)+r_(117,196,13,22,'#c9b27a',st)+`<path d="M101 207q12 20 23 1" fill="none" stroke="${K}" stroke-width="6.5"/><path d="M101 207q12 20 23 1" fill="none" stroke="#f0dfae" stroke-width="3.2" stroke-dasharray="4.2 2.4"/>`,82,188,54,42)
 // frigo e fogli
 o+=r_(304,150,96,262,'#a9b8c4',st)+`<path d="M304 232H400" stroke="${K}" stroke-width="3"/><path d="M314 200v22M314 244v40" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`
 const fo=(x,y,w,h,c,d,g)=>`<g transform="rotate(${g} ${x+w/2} ${y})">${r_(x,y,w,h,c,st)}<circle cx="${x+w/2}" cy="${y+3}" r="3.4" fill="${BR}" stroke="${K}" stroke-width="1.5"/>${d}</g>`
 o+=G('turni',fo(326,242,60,66,PA,tx(356,259,T.t[0],8.4,K,'middle',800)+tx(356,271,T.t[1],9,'#1d5b52','middle',800)+tx(356,283,T.t[2],10,BR,'middle',800)+tx(356,294,T.t[3],7.4,K)+tx(356,303,T.t[4],7.4,K),-3),322,238,68,74)
 o+=G('biglietto',fo(250,58,58,46,'#F4C95D',tx(279,75,T.b[0],9.4,K)+tx(279,86,T.b[1],9.4,K)+tx(279,98,T.b[2],9.4,'#70434a','middle',800),4),246,54,68,56)
 o+=G('allergia',fo(328,160,52,48,'#ffd9d2',tx(354,177,T.a[0],8.4,K,'middle',800)+tx(354,188,T.a[1],9,BR,'middle',800)+tx(354,200,T.a[2],9.6,BR,'middle',800),-2),324,156,62,58)
 // stivali e ombrello
 o+=G('stivali',`<path d="M36 404v34c0 4 0 8 4 8h26c4 0 4-9-3-12l-10-5v-25z" fill="#3c4a33" ${st}/><path d="M66 410v34c0 4 0 8 4 8h26c4 0 4-9-3-12l-10-5v-25z" fill="#4b5c40" ${st}/>`,30,398,76,58)
 o+=G('ombrello',`<ellipse cx="146" cy="424" rx="22" ry="6" fill="#7fb4d6" opacity=".5"/><path d="M146 300v120" stroke="${K}" stroke-width="5"/><path d="M146 306c-9 30-11 66-5 104h10c6-38 4-74-5-104z" fill="#4a5f9a" ${st}/><path d="M146 312v94" stroke="${K}" stroke-width="1.6"/><path d="M146 300v-12c0-9 13-9 13 0" fill="none" stroke="#c9b27a" stroke-width="5" stroke-linecap="round"/>`,126,278,40,152)
 // radio sul davanzale interno
 o+=`<path d="M186 300h104v8H186z" fill="#56617f" ${st}/>`+G('radio',r_(200,264,74,36,'#8a5a3c',st)+`<circle cx="219" cy="282" r="11" fill="#3b2a22" ${st}/>`+r_(236,271,31,10,'#F4C95D',st)+`<circle cx="243" cy="291" r="3.6" fill="${PA}"/><circle cx="258" cy="291" r="3.6" fill="${PA}"/><path d="M264 264l12-22" stroke="${K}" stroke-width="2.6"/>`,194,252,88,52)
 // sedia con cardigan
 o+=G('cardigan',`<path d="M268 350v114M340 350v114" stroke="${K}" stroke-width="11"/><path d="M268 350v114M340 350v114" stroke="#8a5a3c" stroke-width="5.6"/>${r_(262,344,84,13,'#8a5a3c',st)}<path d="M284 342c-12 2-20 6-22 14l-7 62c0 5 11 6 13 1l8-34v44h56v-44l8 34c2 5 13 4 13-1l-7-62c-2-8-10-12-22-14-10 7-30 7-40 0z" fill="#7a4a63" ${st}/><path d="M304 347v82M276 385v-22M332 385v-22" stroke="${K}" stroke-width="2"/><circle cx="298" cy="364" r="2.2" fill="${OR}"/><circle cx="298" cy="382" r="2.2" fill="${OR}"/><circle cx="298" cy="400" r="2.2" fill="${OR}"/>`,250,338,110,98)
 // luce della strada sul tavolo
 o+=`<path d="M156 124H236L330 600H60z" fill="url(#lu)" pointer-events="none"/>`
 // tavolo
 o+=`<path d="M52 470H348L392 566H8z" fill="#8a5f42" ${st}/><path d="M8 566H392V582H8z" fill="#5f3f2c" ${st}/><path d="M36 505H364M20 540H380" stroke="#74503a" stroke-width="2"/>`
 // tazza che fuma
 const v=i=>{const a=t*2.1+i*1.7+.8;return `<path d="M${104+i*11} ${462}q${8*Math.sin(a)} -14 0 -27t0 -25" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity="${.5+.28*Math.sin(a*1.3)}"/>`}
 o+=G('tazza',v(0)+v(1)+`<path d="M134 480c20-4 20 24-2 22" fill="none" stroke="${K}" stroke-width="9"/><path d="M134 480c20-4 20 24-2 22" fill="none" stroke="${PA}" stroke-width="4.4"/><path d="M90 470h46l-5 38c-2 6-34 6-36 0z" fill="${PA}" ${st}/><ellipse cx="113" cy="470" rx="23" ry="6.4" fill="#7a4425" ${st}/>`,82,408,76,108)
 // piatto con la lisca e scontrino
 o+=G('piatto',`<ellipse cx="212" cy="528" rx="52" ry="20" fill="#dfe6ea" ${st}/><ellipse cx="212" cy="526" rx="37" ry="13" fill="#f6f8f9" stroke="#b5c0c8" stroke-width="1.6"/><path d="M182 526h50" stroke="#8a9199" stroke-width="2.6"/>${[190,198,206,214,222].map((x,i)=>`<path d="M${x} ${520+Math.abs(i-1)*.6}l4 6l-4 6" fill="none" stroke="#8a9199" stroke-width="2"/>`).join('')}<path d="M232 519c10 0 14 4 15 7c-1 4-5 7-15 7z" fill="#c4ccd2" stroke="#6d757c" stroke-width="1.8"/><circle cx="239" cy="524" r="1.6" fill="${K}"/><path d="M182 526l-10-7v14z" fill="#c4ccd2" stroke="#6d757c" stroke-width="1.8"/>`,158,506,108,44)
 o+=G('scontrino',`<g transform="rotate(7 306 500)">${r_(278,478,60,42,'#fbf9f2',st)}${tx(308,491,T.s[0],8.2,K,'middle',800)}${tx(308,502,T.s[1],8.6,K)}${tx(308,513,T.s[2],8.6,K)}</g>`,272,472,72,56)
 o+=G('forbici',`<path d="M300 552l46-8M300 541l46 12" stroke="#c9d2da" stroke-width="4.4" stroke-linecap="round"/><circle cx="355" cy="541" r="7.5" fill="none" stroke="${SG_}" stroke-width="4"/><circle cx="354" cy="556" r="7.5" fill="none" stroke="${SG_}" stroke-width="4"/>`,294,531,74,34)
 return o}
const PROVE=['catena','tazza','piatto']
