const T={
ru:{h1:'Игры по низким ценам',hp:'Ключи для ПК и консолей со скидками до 80%. Мгновенная доставка на почту.',hb:'Смотреть скидки',f1t:'Низкие цены',f1d:'Скидки каждый день на сотни игр.',f2t:'Мгновенная выдача',f2d:'Ключ приходит сразу после оплаты.',f3t:'Безопасная оплата',f3d:'Защита покупателя и гарантия на каждый ключ.',cat:'Каталог игр',all:'Все',action:'Экшен',adventure:'Приключения',strategy:'Стратегии',indie:'Инди',add:'В корзину',search:'Поиск игр...',empty:'Ничего не найдено',foot:'Все права защищены.'},
en:{h1:'Games at low prices',hp:'PC and console game keys with discounts up to 80%. Instant delivery to your email.',hb:'View deals',f1t:'Low prices',f1d:'Daily discounts on hundreds of games.',f2t:'Instant delivery',f2d:'Your key arrives right after payment.',f3t:'Secure payment',f3d:'Buyer protection and a guarantee on every key.',cat:'Game catalog',all:'All',action:'Action',adventure:'Adventure',strategy:'Strategy',indie:'Indie',add:'Add to cart',search:'Search games...',empty:'Nothing found',foot:'All rights reserved.'},
es:{h1:'Juegos a precios bajos',hp:'Claves de juegos para PC y consola con hasta un 80 % de descuento. Entrega instantánea por correo.',hb:'Ver ofertas',f1t:'Precios bajos',f1d:'Descuentos diarios en cientos de juegos.',f2t:'Entrega instantánea',f2d:'Tu clave llega justo después del pago.',f3t:'Pago seguro',f3d:'Protección al comprador y garantía en cada clave.',cat:'Catálogo de juegos',all:'Todos',action:'Acción',adventure:'Aventura',strategy:'Estrategia',indie:'Indie',add:'Añadir al carrito',search:'Buscar juegos...',empty:'No se encontró nada',foot:'Todos los derechos reservados.'}
};
const G=[
{n:'Neon Drift',i:'neon',c:'action',p:4.99,o:19.99},
{n:'Shadow Realm',i:'shadow',c:'adventure',p:7.49,o:29.99},
{n:'Star Forge',i:'star',c:'strategy',p:5.99,o:24.99},
{n:'Iron Legion',i:'iron',c:'strategy',p:6.99,o:34.99},
{n:'Pixel Farm',i:'pixel',c:'indie',p:2.99,o:9.99},
{n:'Void Hunters',i:'void',c:'action',p:8.99,o:39.99},
{n:'Sky Racers',i:'sky',c:'indie',p:3.99,o:14.99},
{n:'Dark Depths',i:'depth',c:'adventure',p:4.49,o:17.99}];

const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const $=s=>document.querySelector(s),root=document.documentElement;
let lang=ls.get('lang')||(navigator.language||'en').slice(0,2);
if(!T[lang])lang='en';
let theme=ls.get('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
let cat='all',cart=+ls.get('cart')||0;
const t=k=>T[lang][k];

function setTheme(v){theme=v;root.dataset.theme=v;ls.set('theme',v)}

function view(){
  const q=$('#q').value.trim().toLowerCase();
  $('#chips').innerHTML=['all','action','adventure','strategy','indie']
    .map(c=>`<button type="button" data-c="${c}" class="${c===cat?'on':''}">${t(c)}</button>`).join('');
  const list=G.filter(g=>(cat==='all'||g.c===cat)&&g.n.toLowerCase().includes(q));
  $('#grid').innerHTML=list.length?list.map(g=>`<article class="card">
    <div class="pic"><img src="images/${g.i}.svg" alt="${g.n}" loading="lazy"><span class="badge">-${Math.round(100-g.p/g.o*100)}%</span></div>
    <div class="in"><h3>${g.n}</h3><span class="tag">${t(g.c)}</span>
    <div class="price"><b>$${g.p.toFixed(2)}</b><s>$${g.o.toFixed(2)}</s></div>
    <button type="button" class="btn" data-add><svg class="ico"><use href="#i-cart"/></svg>${t('add')}</button></div></article>`).join('')
    :`<p class="empty">${t('empty')}</p>`;
}

function applyLang(){
  root.lang=lang;$('#lang').value=lang;
  document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
  $('#q').placeholder=t('search');
  $('footer .wrap').textContent='© '+new Date().getFullYear()+' GameDeal. '+t('foot');
  view();
}

$('#theme').onclick=()=>setTheme(theme==='dark'?'light':'dark');
$('#lang').onchange=e=>{lang=e.target.value;ls.set('lang',lang);applyLang()};
$('#q').oninput=view;
$('#chips').onclick=e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;view()}};
$('#grid').onclick=e=>{if(e.target.closest('[data-add]')){cart++;ls.set('cart',cart);$('#cnt').textContent=cart}};
$('#cnt').textContent=cart;
setTheme(theme);applyLang();
