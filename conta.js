// Contatore anonimo: un totale al giorno per pagina, pulsante e provenienza. Niente cookie, IP, nomi o dati salvati sul dispositivo.
(()=>{
 const n=navigator,q=()=>{}
 window.nvConta=q
 if(location.hostname!=='inoticedthattoo.github.io'||n.webdriver||n.doNotTrack==='1'||n.globalPrivacyControl)return
 // ?prova: questo dispositivo non conta più (le nostre prove e il telefono di Mandusophia); ?conta torna a contare
 try{if(/[?&]prova\b/.test(location.search))localStorage.setItem('nv-prova','1');if(/[?&]conta\b/.test(location.search))localStorage.removeItem('nv-prova');if(localStorage.getItem('nv-prova'))return}catch(e){}
 const U='https://iqmmjvlliziiilogjens.supabase.co/rest/v1/rpc/conta',K='sb_publishable_fs2pZwY4j_tpOFw4Qn3Dkw_eV-cttJI'
 const visti=new Set(),lingua=()=>document.documentElement.lang==='en'?'en':'it'
 const conta=window.nvConta=e=>{e=String(e).toLowerCase();if(!/^(pagina|clic|da|gioco)-[a-z0-9-]{1,40}$/.test(e))return
  try{fetch(U,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:K},body:JSON.stringify({p_evento:e,p_lingua:lingua()})}).catch(q)}catch(x){}}
 const una=e=>{if(!visti.has(e)){visti.add(e);conta(e)}}
 const dir=location.pathname.replace(/^\/novavaro-ai\/?/,'').replace(/index\.html$/,'').replace(/\/$/,'')
 const pagina=()=>{if(dir)return una('pagina-'+dir.replace(/\//g,'-'));let h=(location.hash||'').slice(1).toLowerCase();if(h.startsWith('tavolo-'))h='tavolo-invito'
  una('pagina-'+(/^[a-z-]{1,24}$/.test(h)&&h!=='inizio'?h:'casa'))}
 const D=[['instagram','instagram'],['facebook','facebook'],['fb.','facebook'],['youtube','youtube'],['threads','threads'],['bsky','bluesky'],['pinterest','pinterest'],['wattpad','wattpad'],['reddit','reddit'],['tiktok','tiktok'],['itch','itch'],['amazon','amazon'],['google','google'],['bing','bing']]
 let r='';try{r=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
 const u=n.userAgent,d=D.find(x=>r.includes(x[0])),da=d?d[1]:/Instagram/.test(u)?'instagram':/FBAN|FBAV/.test(u)?'facebook':r?'altro':'diretto'
 setTimeout(()=>{pagina();if(r!==location.hostname)una('da-'+da)},300)
 // I social aprono da soli ogni link pubblicato, per controllarlo: «da-persona-…» scatta solo al primo gesto vero di chi arriva.
 if(r!==location.hostname)for(const g of['pointerdown','touchstart','touchmove','wheel','keydown'])addEventListener(g,e=>{if(e.isTrusted)una('da-persona-'+da)},{passive:true,capture:true})
 // pagine aperte da persone (primo gesto vero) e inizio di CENDRA letto fino in fondo
 for(const g of['pointerdown','touchmove','wheel','keydown'])addEventListener(g,e=>{if(e.isTrusted)una('pagina-persona-'+(dir?dir.replace(/\//g,'-'):'casa').slice(0,30))},{passive:true,capture:true})
 if(/cendra\/read$/.test(dir)&&window.IntersectionObserver)addEventListener('load',()=>{const f=document.querySelector('.fine,footer');f&&new IntersectionObserver(v=>{if(v[0].isIntersecting)una('pagina-cendra-letta')}).observe(f)})
 addEventListener('hashchange',pagina)
 document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-c]'),v=c&&c.dataset.c;if(v&&/[a-z]/.test(v))conta('clic-'+v)},true)
})()
