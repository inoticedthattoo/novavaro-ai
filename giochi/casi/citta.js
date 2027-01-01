// Otto città, otto casi (decisione 77, 1/1/2027). Ogni città ha scena, persone, domanda e modo di ragionare suoi; ogni volta nasce un caso nuovo con una sola risposta.
// Qui: attrezzi comuni. Le città stanno in citta-1.js, citta-2.js, citta-3.js.
const CITTA={},CU=(()=>{const ri=n=>Math.floor(Math.random()*n),pick=a=>a[ri(a.length)],mischia=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),tra=(a,b)=>a+ri(b-a+1)
const NF=['Tosca','Lidia','Alma','Wanda','Clara','Norma','Yara','Lola'],NM=['Elmo','Ruben','Gaspare','Furio','Beppe','Nino','Samir','Kofi'],gente=n=>mischia([...NF,...NM]).slice(0,n)
const AB=['#2f5a58','#70434a','#8a8371','#2b3350','#6b5a4a','#4b3a63','#7a5a2e','#345a7a'],PE=['#caa27c','#e6c0a0','#f0d0b4','#8d5f42','#b07b55','#6f4a33'],CA=['#1c1a22','#6b4a2e','#c9c9cf','#15131a','#a5452f','#3a2a20'],h=s=>[...s].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7)
// mezzo busto senza occhiali, 60x60
const volto=(n,occ)=>{const q=h(n),f=NF.includes(n),c=AB[q%8],s={Kofi:PE[5],Samir:PE[4],Yara:PE[3]}[n]||PE[(q>>3)%3],k={Wanda:CA[2],Gaspare:CA[2]}[n]||CA[(q>>6)%6];return `<path d="M8 62c0-16 9-22 22-22s22 6 22 22z" fill="${c}" ${st}/>${f?`<path d="M15 44c-3-30 4-38 15-38s18 8 15 38z" fill="${k}" ${st}/>`:''}<path d="M25 34h10v9c-3 4-7 4-10 0z" fill="${s}"/><ellipse cx="30" cy="25" rx="11" ry="13" fill="${s}" ${st}/><path d="M18 23c0-12 6-16 12-16s13 4 12 16c-4-6-8-7-12-7s-9 2-12 7z" fill="${k}" ${st}/>`+(occ?`<rect x="20" y="23" width="20" height="6" rx="3" fill="${K}"/><rect x="22" y="25" width="16" height="2" fill="${SG_}"/>`:`<circle cx="25.5" cy="26" r="1.5" fill="${K}"/><circle cx="34.5" cy="26" r="1.5" fill="${K}"/><path d="M27 32q3 1.6 6 0" fill="none" stroke="${K}" stroke-width="1.5" stroke-linecap="round"/>`)}
const tx=(x,y,s,f,c=K,a='middle',w=700)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Inter,sans-serif" font-weight="${w}" font-size="${f}" fill="${c}">${s}</text>`
// oggetto che si tocca
const G=(id,d,x,y,w,h,on)=>`<g data-o="${id}" tabindex="0" role="button">${d}<rect class="h${on?' on':''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="transparent"/></g>`
const ora=(L,m)=>{m=(m+1440)%1440;const o=Math.floor(m/60),x=String(m%60).padStart(2,'0');return L==='it'?`${o}:${x}`:`${(o+11)%12+1}:${x} ${o<12?'am':'pm'}`}
const e=(L,a)=>a.length<2?a[0]||'':a.slice(0,-1).join(', ')+(L==='it'?' e ':' and ')+a.at(-1)
const prova=(f,n=30000)=>{for(let i=0;i<n;i++){const W=f();if(W)return W}throw Error('caso')}
return {ri,pick,mischia,tra,NF,NM,gente,volto,tx,G,ora,e,prova}})()
