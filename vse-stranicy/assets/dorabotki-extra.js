/* Дополнение к слою A: список шаблонов в панели, подсказка, вкладки и ленты блоков из B */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const pick=$('.nv-bar-pages'),list=$('.nv-bar-list');
if(pick&&list){pick.addEventListener('click',()=>{list.hidden=!list.hidden;pick.setAttribute('aria-expanded',!list.hidden)});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.nv-bar')){list.hidden=true;pick.setAttribute('aria-expanded','false')}});
 $$('a',list).forEach(a=>a.addEventListener('click',()=>{a.href=a.href.split('#')[0]+(location.hash==='#bylo'?'#bylo':'#stalo')}))}
const toast=document.createElement('div');toast.className='nv-toast';toast.setAttribute('role','status');document.body.append(toast);let tt;
window.nvToast=t=>{toast.textContent=t;toast.classList.add('is-on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('is-on'),2400)};
/* «Отделка» (B): вкладки */
$$('.nv-fin').forEach(s=>{let d=[];try{d=JSON.parse(s.dataset.fin)}catch(e){}const bs=$$('.nv-fin-tabs button',s),pic=$('.nv-fin-pic img',s),cap=$('.nv-fin-cap',s);
 const set=i=>{const x=d[i];bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));if(!x)return;pic.src=x.i;pic.alt=x.a;cap.firstChild.textContent=x.x};
 bs.forEach((b,i)=>{b.addEventListener('click',()=>set(i));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')set(i)})})});
/* ленты со стрелками */
$$('[data-rail]').forEach(r=>{const l=$('ul',r);$$('[data-step]',r).forEach(b=>b.addEventListener('click',()=>{const li=$('li',l),w=li?li.getBoundingClientRect().width+16:300;l.scrollBy({left:+b.dataset.step*w*Math.max(1,Math.floor(l.clientWidth/w)),behavior:'smooth'})}))});
})();
/* «Работы»: Знак / Список (B), по умолчанию знак */
(()=>{const v=document.querySelector('.nv-view');if(!v)return;const R=document.documentElement,sc=document.querySelector('.nv-scene-board'),pr=document.querySelector('.ls-projects');
 const set=m=>{R.classList.toggle('nv-list',m==='list');v.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode===m));if(m==='sign'){const f=sc.querySelector('.nv-film');f&&f.nvPlay&&f.nvPlay()}};
 v.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>set(b.dataset.mode)));
 sc.querySelector('.nv-board-open').addEventListener('click',()=>{set('list');pr&&pr.scrollIntoView({behavior:'smooth',block:'start'})});
 document.querySelectorAll('.ls-filter select,.ls-projects-filter select').forEach(s=>s.addEventListener('change',()=>set('list')))})();

/* оглавление документа: подсветка текущего раздела */
(()=>{const ls=[...document.querySelectorAll('.nv-toc a')];if(!ls.length)return;const hs=ls.map(a=>document.querySelector(a.getAttribute('href')));
 const on=()=>{let k=0;hs.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<140)k=i});ls.forEach((a,i)=>a.classList.toggle('is-on',i===k))};addEventListener('scroll',on,{passive:true});on();
 ls.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const h=document.querySelector(a.getAttribute('href'));if(h)h.scrollIntoView({behavior:'smooth',block:'start'})},true))})();

/* главная: ленту отзывов можно тянуть мышью — лента идёт за курсором, после отпускания доезжает до карточки с плавным замедлением */
(()=>{const g=document.querySelector('.ls-reviews-strip .ls-reviews-grid');if(!g)return;
 const hint=document.createElement('p');hint.className='nv-rv-hint';hint.textContent='Потяните ленту, чтобы листать отзывы';g.after(hint);const fit=()=>{hint.hidden=g.scrollWidth<=g.clientWidth+4};fit();addEventListener('resize',fit);
 const max=()=>g.scrollWidth-g.clientWidth,clamp=v=>Math.max(0,Math.min(max(),v)),ease=t=>1-Math.pow(1-t,3);
 const step=()=>{const li=g.querySelector('.ls-review');return li?li.getBoundingClientRect().width+(parseFloat(getComputedStyle(g).columnGap)||16):300};
 let down=false,x0=0,s0=0,moved=0,hist=[],anim=0;
 const tween=to=>{cancelAnimationFrame(anim);const from=g.scrollLeft,dist=Math.abs(to-from);if(dist<1){g.classList.remove('is-drag');return}
  const dur=Math.max(350,Math.min(900,300+dist*.8)),t0=performance.now();
  const f=now=>{const k=Math.min(1,(now-t0)/dur);g.scrollLeft=from+(to-from)*ease(k);if(k<1)anim=requestAnimationFrame(f);else g.classList.remove('is-drag')};anim=requestAnimationFrame(f)};
 g.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;cancelAnimationFrame(anim);down=true;moved=0;x0=e.clientX;s0=g.scrollLeft;hist=[[performance.now(),e.clientX]];g.setPointerCapture(e.pointerId)});
 g.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-x0;moved=Math.max(moved,Math.abs(dx));if(moved>3)g.classList.add('is-drag');
  g.scrollLeft=s0-dx;const now=performance.now();hist.push([now,e.clientX]);hist=hist.filter(h=>now-h[0]<120)});
 const up=()=>{if(!down)return;down=false;const h=hist,v=h.length>1?(h[h.length-1][1]-h[0][1])/Math.max(16,h[h.length-1][0]-h[0][0]):0;
  const w=step(),from=Math.round(s0/w),proj=g.scrollLeft-v*280,to=Math.max(from-2,Math.min(from+2,Math.round(proj/w)));tween(clamp(to*w))};
 g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);g.addEventListener('lostpointercapture',up);
 g.addEventListener('click',e=>{if(moved>3){e.preventDefault();e.stopPropagation()}},true);
 g.addEventListener('dragstart',e=>e.preventDefault())})();



/* форма: поле для файлов — перетаскивание и названия выбранных файлов */
document.querySelectorAll('.ls-lead-form .ls-file').forEach(l=>{const i=l.querySelector('input[type=file]'),sp=l.querySelector('span'),base=sp?sp.textContent:'';if(!i)return;
 ['dragenter','dragover'].forEach(t=>l.addEventListener(t,e=>{e.preventDefault();l.classList.add('is-over')}));['dragleave','drop'].forEach(t=>l.addEventListener(t,()=>l.classList.remove('is-over')));
 l.addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer&&e.dataTransfer.files.length){try{i.files=e.dataTransfer.files}catch(x){}i.dispatchEvent(new Event('change',{bubbles:true}))}});
 i.addEventListener('change',()=>{const n=[...(i.files||[])].map(f=>f.name);l.classList.toggle('is-set',!!n.length);if(sp)sp.textContent=n.length?(n.length===1?n[0]:'Файлов: '+n.length+' — '+n.slice(0,2).join(', ')+(n.length>2?'…':'')):base})});

/* «Проекты»: переключатель «Работы / Кейсы» */
(()=>{const k=document.querySelector('.nv-wk-kind');if(!k)return;const R=document.documentElement;
 const set=m=>{R.classList.toggle('nv-kind-cases',m==='cases');k.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===m));if(m==='works'){requestAnimationFrame(()=>window.nvSignReplay&&nvSignReplay())}else{requestAnimationFrame(()=>window.nvCasesReplay&&nvCasesReplay())}
  const t=document.querySelector('.nv-sign');if(t&&m==='cases')scrollTo({top:Math.max(0,document.querySelector('.nv-wk').getBoundingClientRect().top+scrollY-100),behavior:'smooth'})};
 k.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>set(b.dataset.kind)));if(location.hash==='#kejsy')set('cases')})();
/* «Стало»: раздел «Работы» называется «Проекты» (в «Было» — как на стенде) */
(()=>{const R=document.documentElement,ls=[...document.querySelectorAll('.ls-topnav a,.ls-menu-more a,.ls-foot a')].filter(a=>/projects\/index\.html/.test(a.getAttribute('href')||'')&&a.textContent.trim()==='Работы');
 const h=document.body.dataset.page==='projects'?document.querySelector('main h1'):null,t0=document.title;
 const apply=()=>{const on=R.classList.contains('novo');ls.forEach(a=>a.textContent=on?'Проекты':'Работы');if(h)h.textContent=on?'Проекты':'Работы';if(document.body.dataset.page==='projects')document.title=on?t0.replace(/^Работы/,'Проекты'):t0};
 apply();new MutationObserver(apply).observe(R,{attributes:true,attributeFilter:['class']})})();
