(()=>{const nh=()=>document.documentElement.style.setProperty('--navh',document.getElementById('nav').offsetHeight+'px');nh();addEventListener('resize',nh);const EN=window.EN||{},H=document.documentElement,TX=[],AT=[],T=s=>H.lang==='en'&&EN[s]||s,ti=document.title;
const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let tn;while(tn=tw.nextNode()){const k=tn.nodeValue.replace(/\s+/g,' ').trim();if(k&&EN[k]&&!tn.parentNode.closest('script,style')){const v=tn.nodeValue;TX.push([tn,v,v.includes(k)?v.replace(k,EN[k]):EN[k]])}}
document.querySelectorAll('[alt],[placeholder],[title],[aria-label],meta[name=description]').forEach(e=>['alt','placeholder','title','aria-label','content'].forEach(a=>{const v=e.getAttribute(a);if(v&&EN[v.trim()])AT.push([e,a,v,EN[v.trim()]])}));
const setL=l=>{H.lang=l;const e=l==='en';TX.forEach(x=>x[0].nodeValue=e?x[2]:x[1]);AT.forEach(x=>x[0].setAttribute(x[1],e?x[3]:x[2]));document.title=e&&EN[ti]||ti;document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));try{localStorage.setItem('lang',l)}catch(_){}};
try{localStorage.removeItem('lang')}catch(_){}
const n=document.getElementById('nav'),b=n.querySelector('.mb');b.onclick=()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)};
if(n.classList.contains('over')){const f=()=>n.classList.toggle('s',scrollY>innerHeight*.8||n.classList.contains('open'));addEventListener('scroll',f,{passive:true});b.addEventListener('click',f);f()}
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('v');io.unobserve(x.target)}}),{threshold:.2});document.querySelectorAll('.fade,.in,.sube').forEach(m=>io.observe(m));
(()=>{let z,im,ct,L=[],i=0,x0=null;const en=()=>document.documentElement.lang==='en',
grp=a=>a.closest('section.cap,article.cb'),
name=g=>{const h=g&&g.querySelector('h2');return h?h.textContent.trim():''},
pad=n=>String(n).padStart(2,'0'),
pre=k=>{const a=L[(k+L.length)%L.length];if(a){const p=new Image();p.src=a.href}},
show=k=>{i=(k+L.length)%L.length;const a=L[i],g=a.querySelector('img'),G=grp(a),M=G?L.filter(x=>grp(x)===G):L;im.classList.add('va');const n=new Image();n.onload=n.onerror=()=>{im.src=a.href;im.alt=g?g.alt:'';requestAnimationFrame(()=>im.classList.remove('va'))};n.src=a.href;
ct.innerHTML=(name(G)?'<b></b>':'')+'<small></small>';if(name(G))ct.querySelector('b').textContent=name(G);ct.querySelector('small').textContent=(en()?'Photo ':'Foto ')+pad(M.indexOf(a)+1)+' / '+pad(M.length);pre(i+1);pre(i-1)},
close=()=>{if(!z)return;z.remove();z=null;document.documentElement.style.overflow=''},
open=a=>{L=[...document.querySelectorAll('a.vz')];z=document.createElement('div');z.className='zoom';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');
const many=L.length>1;
z.innerHTML='<img alt="">'+(many?'<button class="zb zp" aria-label="'+(en()?'Previous photo':'Foto anterior')+'"><i></i><span>'+(en()?'Prev':'Anterior')+'</span></button><button class="zb zn" aria-label="'+(en()?'Next photo':'Foto siguiente')+'"><span>'+(en()?'Next':'Siguiente')+'</span><i></i></button>':'')+'<div class="zc" aria-live="polite"></div><button class="zb zx"><span>'+(en()?'Close':'Cerrar')+'</span> &#10005;</button>';
im=z.querySelector('img');ct=z.querySelector('.zc');
z.addEventListener('click',e=>{const b=e.target.closest('button');if(b){e.stopPropagation();if(b.classList.contains('zp'))show(i-1);else if(b.classList.contains('zn'))show(i+1);else close();return}if(e.target!==im)close()});
z.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
z.addEventListener('touchend',e=>{if(x0===null||!many)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>45)show(i+(d<0?1:-1))});
document.body.appendChild(z);document.documentElement.style.overflow='hidden';show(L.indexOf(a));z.tabIndex=-1;z.style.outline='none';z.focus({preventScroll:true})};
document.addEventListener('click',e=>{const a=e.target.closest('a.vz');if(!a)return;e.preventDefault();open(a)});
addEventListener('keydown',e=>{if(!z)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight'&&L.length>1)show(i+1);else if(e.key==='ArrowLeft'&&L.length>1)show(i-1)})})();
document.addEventListener('contextmenu',e=>{if(e.target.tagName==='IMG')e.preventDefault()});document.addEventListener('dragstart',e=>{if(e.target.tagName==='IMG')e.preventDefault()});
const f=document.getElementById('ctf');if(f)f.addEventListener('submit',async e=>{e.preventDefault();const bt=f.querySelector('button'),ok=f.querySelector('.ok'),fd=new FormData(f),d=Object.fromEntries(fd);d.tipo=fd.getAll('tipo');bt.disabled=true;bt.textContent=T('Enviando…');
try{const r=await fetch('/api/contacto',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});if(!r.ok)throw 0;window.gtag&&gtag('event','generate_lead',{formulario:'contacto'});ok.textContent=T('Enviado. ¡Gracias!');f.reset()}catch(_){ok.textContent=T('No se ha podido enviar. Escríbeme a hola@paulacarrascoiglesias.com');bt.disabled=false}bt.textContent=T('Enviar mensaje');ok.hidden=false})})()