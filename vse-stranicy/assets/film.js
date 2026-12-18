/* Проигрыватель записанных сцен B: canvas, кадры заранее декодированы, соседние кадры плавно перетекают.
   Сцена идёт по кругу: вперёд, пауза, обратно, пауза. Играет только пока видна на экране.
   <div class="nv-film" data-film="имя" data-pos="0.5 0.5" data-fit="cover|contain"></div>; данные — window.NV_FILMS */
(()=>{const F=window.NV_FILMS||{},UP=document.body.dataset.root||'./',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HOLD=1600,REST=700;
const load=src=>new Promise(r=>{const i=new Image();i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>r(i));i.onerror=()=>r(null);i.src=src});
document.querySelectorAll('.nv-film').forEach(box=>{const all=F[box.dataset.film];if(!all)return;
 const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');box.append(cv);const g=cv.getContext('2d');
 const sec=box.closest('section,.ls-board')||box,steps=[...sec.querySelectorAll('.nv-steps li')];
 const [px,py]=(box.dataset.pos||'0.5 0.5').split(' ').map(Number),fit=box.dataset.fit||'cover';
 let S=null,imgs=[],ready=null,cur=0,vis=false,raf=0,phase=0,last=null;
 const pick=()=>innerWidth<700&&all.m?all.m:all.d;
 const n=()=>S.f.length-1,T=()=>n()/S.fps*1000,cycle=()=>T()*2+HOLD+REST,moving=()=>n()>10;
 const prep=()=>{const s=pick();if(S===s)return ready;S=s;imgs=[];ready=Promise.all(s.f.map(x=>load(UP+'assets/film/'+x))).then(a=>{imgs=a;draw(calm||!moving()?n():cur)});return ready};
 const size=()=>{const r=box.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d));if(S)draw(cur)};
 function draw(k){if(!S||!imgs.length)return;cur=k;const W=cv.width,H=cv.height;let sc,ox,oy;if(fit==='crop'){sc=Math.min(W/S.cw,H/S.ch)*.9;ox=(W-S.cw*sc)/2-S.x*sc;oy=(H-S.ch*sc)/2-S.y*sc}else{sc=(fit==='contain'?Math.min:Math.max)(W/S.w,H/S.h);ox=(W-S.w*sc)*px;oy=(H-S.h*sc)*py}
  g.clearRect(0,0,W,H);const a=Math.floor(k),b=Math.min(a+1,imgs.length-1),f=k-a,put=(im,al)=>{if(!im)return;g.globalAlpha=al;g.drawImage(im,ox+S.x*sc,oy+S.y*sc,S.cw*sc,S.ch*sc)};
  put(imgs[a],1);if(f>0.01&&b!==a)put(imgs[b],f);g.globalAlpha=1}
 const mark=on=>steps.forEach((li,i)=>li.classList.toggle('is-on',on>i));
 const frame=p=>{const t=T(),N=n();if(p<t)return [p/t*N,1+Math.floor(p/t*steps.length)];if(p<t+HOLD)return [N,steps.length];if(p<t*2+HOLD)return [N-(p-t-HOLD)/t*N,steps.length];return [0,0]};
 const tick=now=>{raf=0;if(!vis){last=null;return}if(last!=null)phase=(phase+Math.min(now-last,100))%cycle();last=now;const [k,on]=frame(phase);draw(k);mark(on);raf=requestAnimationFrame(tick)};
 const play=()=>prep().then(()=>{if(calm||!moving()){draw(n());mark(steps.length);return}if(!raf&&vis)raf=requestAnimationFrame(tick)});
 new ResizeObserver(size).observe(box);size();
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){prep();o.disconnect()}},{rootMargin:'120% 0px'}).observe(sec);
 new IntersectionObserver(es=>{vis=es[0].isIntersecting&&!!box.offsetParent;if(vis)play()},{threshold:.35}).observe(box);
 box.nvPlay=()=>{vis=true;play()};
 matchMedia('(max-width:699px)').addEventListener('change',()=>{S=null;prep()});
 mark(calm?steps.length:0)});
})();
