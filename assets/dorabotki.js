(()=>{const R=document.documentElement,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sub={poligrafiya:['Листовая','Календари','Меню'],upakovka:['Кашированные коробки','Этикетки'],logotip:['Брендбук','Маскот','Редизайн'],brending:['Мерч','Сувениры','Подарочные наборы']};
$$('.ls-dirs li[data-dir]').forEach(li=>{const s=$('.ls-dir-shot',li);if(!s)return;const c=document.createElement('span');c.className='nv-chips';c.setAttribute('aria-hidden','true');(sub[li.dataset.dir]||[]).forEach(t=>{const x=document.createElement('span');x.textContent=t;c.append(x)});s.append(c)});
// шапка
const bar=$('.ls-topbar'),wide=matchMedia('(min-width:1024px)');
const onScroll=()=>{if(!bar)return;const m=(wide.matches&&$('.ls-rest-sentinel'))||$('.ls-body-sentinel');const r=bar.getBoundingClientRect();if(m)bar.classList.toggle('ls-is-stuck',m.getBoundingClientRect().top<=r.height);const h=$('.ls-home-head');bar.classList.toggle('nv-over',!!h&&h.getBoundingClientRect().top<r.height+8)};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
// меню
const menu=$('#menu');const setMenu=on=>{menu.classList.toggle('ls-is-open',on);bar.classList.toggle('ls-menu-open',on);document.body.classList.toggle('ls-is-menu',on);$$('[aria-controls=menu]').forEach(b=>b.setAttribute('aria-expanded',on))};
$$('[aria-controls=menu]').forEach(b=>b.addEventListener('click',()=>{const p=$('.ls-promo');if(p){const y=p.getBoundingClientRect().bottom;if(y>0)scrollBy(0,y)}setMenu(!menu.classList.contains('ls-is-open'))}));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.addEventListener('pointerdown',e=>{if(wide.matches&&!menu.contains(e.target)&&!bar.contains(e.target))setMenu(false)});
// вкладки «Фото / Видео»
$$('.ls-works-tabs [role=tab]').forEach(t=>t.addEventListener('click',()=>{$$('.ls-works-tabs [role=tab]').forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);const p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on})}));
$('.ls-promo-close')?.addEventListener('click',()=>{$('.ls-promo').remove()});
const fab=$('.ls-chat-fab'),cl=$('.ls-chat-list');if(fab&&cl)fab.addEventListener('click',()=>{const on=!cl.classList.contains('ls-is-open');cl.hidden=false;requestAnimationFrame(()=>cl.classList.toggle('ls-is-open',on));fab.setAttribute('aria-expanded',on)});
$$('.ls-about button,.ls-about-more').forEach(b=>b.addEventListener('click',()=>{const d=b.closest('.ls-about');d.classList.toggle('ls-is-open')}));
// формы в макете ничего не отправляют
$$('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const b=$('button:not([type=button])',f);if(b&&f.closest('.ls-lead-form:not(.ls-order-in)')){const t=b.textContent;b.textContent='Готово, заявка у нас';setTimeout(()=>b.textContent=t,2600)}}));
document.addEventListener('click',e=>{const p=e.target.closest('[data-popup=order-status]');if(p){$('#order-status')?.showModal();return}
 if(e.target.closest('.ls-modal-close'))e.target.closest('dialog')?.close();
 const a=e.target.closest('a[href]');if(!a||a.closest('.nv-bar'))return;const h=a.getAttribute('href');
 if(h==='#zayavka'){e.preventDefault();setMenu(false);$('#zayavka').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(h.startsWith('#'))return;e.preventDefault();const to={'/':'','/dizajn-vizitki':'dizajn-vizitki/'}[h];if(to!=null)location.href=(document.body.dataset.root||'./')+to+location.hash});
// было / стало
const apply=(n,keep)=>{let el,y;if(keep){el=$$('main section,main .ls-lead,footer').find(s=>s.getBoundingClientRect().bottom>120);y=el&&el.getBoundingClientRect().top}
 R.classList.toggle('novo',n);$$('[data-v]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.v==='1')===n));if(el&&scrollY>40)scrollBy({top:el.getBoundingClientRect().top-y,behavior:'instant'});onScroll();history.replaceState(null,'',n?'#stalo':'#bylo')};
$$('[data-v]').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.v==='1',true)));
$$('.nv-bar a').forEach(a=>a.addEventListener('click',()=>{a.href=a.href.split('#')[0]+location.hash}));
apply(location.hash!=='#bylo',false)})();
