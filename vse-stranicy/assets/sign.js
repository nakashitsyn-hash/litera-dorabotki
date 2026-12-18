/* «Проекты»: знак Литеры из плиток (идея макета B, своя реализация на canvas).
   «Работы» — плитки из 781 работы; «Кейсы» — шесть обложек кейсов, каждая разрезана на плитки своей области знака.
   Плитки слетаются в знак; прокрутка вниз плавно приближает знак до отдельных работ или обложек. */
(()=>{const UP=document.body.dataset.root||'./',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MARK=new Path2D('M16.7434.44H5.4v4.05h7.294L16.743.44ZM5.4 10.162 16.743 21.507v-5.673L5.4 4.489v5.673ZM0 21.507l4.05 4.05V.44L0 4.489v17.018ZM5.402 21.507v4.05h7.294l4.05-4.05H5.402Z');
const BX=0,BY=.44,BW=16.75,BH=25.12,ease=t=>1-Math.pow(1-t,3),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function layout(n){const oc=document.createElement('canvas').getContext('2d');let lo=.2,hi=2.4,best=null;
 const cells=tw=>{const th=tw*2/3,out=[];for(let y=BY;y<BY+BH;y+=th)for(let x=BX;x<BX+BW;x+=tw){if(oc.isPointInPath(MARK,x+tw/2,y+th/2))out.push([x,y,tw,th])}return out};
 for(let i=0;i<24;i++){const m=(lo+hi)/2,c=cells(m);if(c.length>=n){best=c;lo=m}else hi=m}return best||cells(lo)}
window.nvSigns={};
function sign(sec,kind){
 const stick=sec.querySelector('.nv-sign-stick'),cv=sec.querySelector('canvas'),g=cv.getContext('2d'),tip=sec.querySelector('.nv-sign-tip');
 let W=0,H=0,D=1,t0=performance.now()+1e9,need=true,tiles=[],ready=false,hover=-1,mx=0,my=0,src=null;
 const cam={z:1,fx:BX+BW/2,fy:BY+BH/2},tgt={z:1,fx:cam.fx,fy:cam.fy},FOCUS=kind==='cases'?[8.4,12.6]:[11.1,13.2];
 const fit=()=>Math.min(W/(BW*1.12),H/(BH*1.12));
 function onScroll(){if(W<20||H<20||!sec.offsetParent)return;const r=sec.getBoundingClientRect(),run=r.height-stick.offsetHeight,p=clamp(-r.top/Math.max(1,run),0,1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  const zmax=Math.max(kind==='cases'?2.6:6,(W<700?150:230)/(fit()*(tiles[0]?tiles[0][2]:.5))*(kind==='cases'?.55:1));
  tgt.z=1+(zmax-1)*e;tgt.fx=BX+BW/2+(FOCUS[0]-BX-BW/2)*Math.min(1,e*1.6);tgt.fy=BY+BH/2+(FOCUS[1]-BY-BH/2)*Math.min(1,e*1.6);need=true;sec.classList.toggle('is-deep',e>.55)}
 function size(){const r=stick.getBoundingClientRect();if(r.width<20||r.height<20)return;D=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*D);cv.height=Math.round(H*D);cv.style.width=W+'px';cv.style.height=H+'px';onScroll();need=true}
 const scr=()=>{const s=fit()*cam.z;return {s,ox:W/2-cam.fx*s,oy:H/2-cam.fy*s}};
 const big=()=>tiles[0]&&tiles[0][2]*scr().s>(kind==='cases'?40:70);
 function draw(now){if(!ready||W<20)return;const intro=calm?1:clamp((now-t0)/1600,0,1);
  if(!isFinite(cam.z)){cam.z=1;cam.fx=BX+BW/2;cam.fy=BY+BH/2}
  cam.z+=(tgt.z-cam.z)*.12;cam.fx+=(tgt.fx-cam.fx)*.12;cam.fy+=(tgt.fy-cam.fy)*.12;
  const moving=Math.abs(tgt.z-cam.z)>.002||Math.abs(tgt.fx-cam.fx)>.002||Math.abs(tgt.fy-cam.fy)>.002||intro<1;if(!need&&!moving)return;need=false;
  const {s,ox,oy}=scr();g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);g.save();g.translate(ox,oy);g.scale(s,s);g.clip(MARK);
  const gap=Math.min(kind==='cases'?.05:.06,1.2/s),cx=BX+BW/2,cy=BY+BH/2,b=big();
  for(let i=0;i<tiles.length;i++){const T=tiles[i],[x,y,w,h]=T,sx=ox+x*s,sy=oy+y*s;if(sx>W||sy>H||sx+w*s<0||sy+h*s<0)continue;
   let px=x,py=y,a=1,sc=1;if(intro<1){const d=Math.hypot(x-cx,y-cy)/14,t=ease(clamp((intro-d*.45)/.55,0,1));px=x+T[5][0]*(1-t);py=y+T[5][1]*(1-t);a=t;sc=.4+.6*t}
   const on=src.on(T);T[6]+=((on?1:.1)-T[6])*.14;if(Math.abs((on?1:.1)-T[6])>.01)need=true;g.globalAlpha=a*T[6];
   const dw=(w-gap)*sc,dh=(h-gap)*sc,dx=px+(w-dw)/2,dy=py+(h-dh)/2;src.tile(T,dx,dy,dw,dh,b);
   if(i===hover&&b&&T[6]>.5&&kind!=='cases'){g.globalAlpha=1;g.lineWidth=3/s;g.strokeStyle='#fff';g.beginPath();g.roundRect?g.roundRect(dx,dy,dw,dh,Math.min(dw,dh)*.08):g.rect(dx,dy,dw,dh);g.stroke()}}
  // у кейсов подсвечивается вся область кейса
  if(kind==='cases'&&hover>=0&&b){const r=src.region(tiles[hover]);g.globalAlpha=1;g.lineWidth=4/s;g.strokeStyle='#fff';g.strokeRect(r[0],r[1],r[2],r[3])}
  g.restore();g.globalAlpha=1;if(moving)need=true}
 const loop=now=>{draw(now);requestAnimationFrame(loop)};
 function hit(e){const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;const {s,ox,oy}=scr(),wx=(mx-ox)/s,wy=(my-oy)/s;for(let i=0;i<tiles.length;i++){const t=tiles[i];if(wx>=t[0]&&wx<t[0]+t[2]&&wy>=t[1]&&wy<t[1]+t[3])return i}return -1}
 cv.addEventListener('pointermove',e=>{if(!ready)return;const i=hit(e);if(i!==hover){hover=i;need=true}if(big()&&i>=0){tip.textContent=src.title(tiles[i]);tip.hidden=false;tip.style.left=mx+'px';tip.style.top=my+'px';cv.style.cursor='pointer'}else{tip.hidden=true;cv.style.cursor=''}});
 cv.addEventListener('pointerleave',()=>{hover=-1;tip.hidden=true;need=true});
 cv.addEventListener('click',e=>{const i=hit(e);if(i<0)return;if(big())location.href=src.href(tiles[i])+(location.hash==='#bylo'?'#bylo':'#stalo');else{const r=sec.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-stick.offsetHeight)*.85,behavior:'smooth'})}});
 addEventListener('scroll',onScroll,{passive:true});new ResizeObserver(size).observe(stick);
 const api={need:()=>{need=true},replay:()=>{size();onScroll();t0=performance.now();need=true},start(source){src=source;tiles=layout(source.count).map((t,i)=>{const ang=Math.random()*Math.PI*2,r=.6+Math.random()*1.4;return [...t,i,[Math.cos(ang)*r,Math.sin(ang)*r],1]});ready=true;size();
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){t0=performance.now();io.disconnect()}},{threshold:.3});io.observe(stick);requestAnimationFrame(loop)}};
 window.nvSigns[kind]=api;return api}
const load=s=>new Promise(r=>{const i=new Image();i.decoding='async';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
/* «Работы»: 781 работа */
const ws=document.querySelector('.nv-sign[data-kind=works]'),D=window.NV_WORKS;
if(ws&&D){const api=sign(ws,'works'),hi=new Map();load(UP+'assets/works/atlas.webp').then(atlas=>{if(!atlas){ws.classList.add('is-off');return}const cw=atlas.naturalWidth/D.cols,ch=atlas.naturalHeight/D.rows;
 api.start({count:D.works.length,on:T=>!window.NV_MATCH||window.NV_MATCH.has(D.works[T[4]%D.works.length][0]),title:T=>D.works[T[4]%D.works.length][2],href:()=>UP+'projects/800/index.html',
  tile(T,dx,dy,dw,dh,big){const g=ws.querySelector('canvas').getContext('2d'),wk=D.works[T[4]%D.works.length],c=wk[1];let im=null;
   if(big&&wk[3]){im=hi.get(wk[0]);if(!im){im=new Image();im.decoding='async';im.onload=()=>api.need();im.src=UP+'assets/works/'+wk[0]+'.webp';hi.set(wk[0],im)}if(!im.complete||!im.naturalWidth)im=null}
   if(im)g.drawImage(im,dx,dy,dw,dh);else g.drawImage(atlas,(c%D.cols)*cw,Math.floor(c/D.cols)*ch,cw,ch,dx,dy,dw,dh)}})});
 window.nvSignRefresh=()=>api.need();window.nvSignReplay=()=>api.replay()}
/* «Кейсы»: шесть обложек; знак делится на шесть областей (2 колонки × 3 ряда), каждая — одна обложка, разрезанная на плитки */
const cs=document.querySelector('.nv-sign[data-kind=cases]');
if(cs){let C=[];try{C=JSON.parse(cs.dataset.cases)}catch(e){}if(C.length){const api=sign(cs,'cases');
 Promise.all(C.map(c=>load(c.i))).then(ims=>{const cols=2,rows=Math.ceil(C.length/cols),rw=BW/cols,rh=BH/rows;
  const reg=T=>{const cx=Math.min(cols-1,Math.floor((T[0]+T[2]/2-BX)/rw)),cy=Math.min(rows-1,Math.floor((T[1]+T[3]/2-BY)/rh));return Math.min(C.length-1,cy*cols+cx)};
  api.start({count:300,on:()=>true,title:T=>C[reg(T)].t,href:T=>C[reg(T)].h,region:T=>{const k=reg(T);return [BX+(k%cols)*rw,BY+Math.floor(k/cols)*rh,rw,rh]},
   tile(T,dx,dy,dw,dh){const g=cs.querySelector('canvas').getContext('2d'),k=reg(T),im=ims[k];if(!im){g.fillStyle='#ddd';g.fillRect(dx,dy,dw,dh);return}
    const rx=BX+(k%cols)*rw,ry=BY+Math.floor(k/cols)*rh,iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(iw/rw,ih/rh),ox=(iw-rw*s)/2,oy=(ih-rh*s)/2;
    g.drawImage(im,ox+(T[0]-rx)*s,oy+(T[1]-ry)*s,T[2]*s,T[3]*s,dx,dy,dw,dh)}});
  api.region=null});window.nvCasesReplay=()=>api.replay()}}
})();

/* Фильтры слева: направление, услуга, технология, отрасль. Фильтруют знак (неподходящие работы приглушены) и список под ним. */
(()=>{const form=document.querySelector('.nv-wk-form'),D=window.NV_WORKS;if(!form||!D)return;
const UP=document.body.dataset.root||'./',$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const side=$('.nv-wk-side'),list=$('#spisok ul'),cnt=$('.ls-filter-count',form),nTag=$('.nv-wk-n'),reset=$('.nv-wk-reset');
const DIR={poligrafiya:'Полиграфия',upakovka:'Упаковка и этикетки',logotip:'Логотип и фирменный стиль',brending:'Корпоративный брендинг'};
const sel={prod:$('#nv-prod'),tech:$('#nv-tech'),ind:$('#nv-ind')},col={prod:5,tech:6,ind:7};
const st=()=>({dir:($('input[name=nv-dir]:checked',form)||{}).value||'',prod:sel.prod.value,tech:sel.tech.value,ind:sel.ind.value});
const ok=(w,s,skip)=>(skip==='dir'||!s.dir||w[4].includes(s.dir))&&['prod','tech','ind'].every(k=>skip===k||!s[k]||w[col[k]].includes(s[k]));
$$('option',form).forEach(o=>{if(o.value)o.dataset.base=o.value});
$$('input[name=nv-dir]',form).forEach(r=>{const sp=r.nextElementSibling;if(sp)sp.insertAdjacentHTML('beforeend',' <em></em>')});
let shown=24,cur=[],more=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const card=w=>'<li class="ls-work"><a href="'+UP+'projects/800/index.html#stalo"><img src="'+UP+'assets/works/'+w[0]+'.webp" alt="'+esc(w[2])+'" loading="lazy" width="240" height="160"><b>'+esc(w[2])+'</b><span class="ls-work-tags">'+esc([DIR[w[4][0]]||'',...w[6].slice(0,2).map(x=>x.toLowerCase())].filter(Boolean).join(' · '))+'</span></a></li>';
function render(){if(!list)return;list.innerHTML=cur.slice(0,shown).map(card).join('');
 if(!more){more=document.createElement('button');more.type='button';more.className='nv-wk-more';more.addEventListener('click',()=>{shown+=24;render()});list.after(more)}
 more.hidden=cur.length<=shown;more.textContent='Показать ещё '+Math.min(24,Math.max(0,cur.length-shown))+' из '+Math.max(0,cur.length-shown);
 if(!cur.length)list.innerHTML='<li class="nv-wk-empty">Таких работ пока нет. Сбросьте один из фильтров или <a href="#zayavka">опишите задачу</a>.</li>'}
function apply(close){const s=st(),any=!!(s.dir||s.prod||s.tech||s.ind);cur=D.works.filter(w=>ok(w,s));
 window.NV_MATCH=any?new Set(cur.map(w=>w[0])):null;window.nvSignRefresh&&nvSignRefresh();
 // числа в пунктах учитывают уже выбранное
 Object.keys(sel).forEach(k=>$$('option',sel[k]).forEach(o=>{if(!o.value)return;const n=D.works.filter(w=>ok(w,s,k)&&w[col[k]].includes(o.value)).length;o.textContent=o.dataset.base+' ('+n+')';o.disabled=!n&&o.value!==s[k]}));
 $$('input[name=nv-dir]',form).forEach(r=>{const em=r.nextElementSibling&&$('em',r.nextElementSibling);if(em)em.textContent=D.works.filter(w=>ok(w,s,'dir')&&(!r.value||w[4].includes(r.value))).length});
 if(cnt)cnt.textContent=any?'Найдено '+cur.length+' из '+D.works.length:'Все '+D.works.length+' работ';
 if(nTag)nTag.textContent=any?cur.length:'';reset.hidden=!any;side.classList.toggle('is-on',any);
 shown=24;render();if(close&&innerWidth<1024)side.classList.remove('is-open')}
form.addEventListener('change',()=>apply(true));form.addEventListener('submit',e=>{e.preventDefault();apply(true)});
reset.addEventListener('click',()=>{form.reset();const a=$('input[name=nv-dir][value=""]',form);if(a)a.checked=true;apply(true)});
const tg=$('.nv-wk-toggle');tg.addEventListener('click',()=>{const o=side.classList.toggle('is-open');tg.setAttribute('aria-expanded',o)});
document.addEventListener('pointerdown',e=>{if(innerWidth<1024&&!side.contains(e.target))side.classList.remove('is-open')});
apply(false)})();
