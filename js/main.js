// 滾動動畫與頁面切換
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const say=$('[data-words]');
say.querySelectorAll('t-zh,t-en').forEach(el=>{
  el.dataset.text=el.textContent;
  el.innerHTML=[...el.textContent].map(c=>`<span aria-hidden="true">${c}</span>`).join('');
});
let chars=[];
const mark=$('.mark'),logo=$('.logo');
const spec=$('.spec'),nodes=$$('.flow li'),panels=$$('.panel'),home=$('#home'),views=$$('.view'),nav=$('.nav');
const clamp=v=>Math.max(0,Math.min(1,v));
function draw(){
  const vh=innerHeight,y=scrollY;
  if(home.hidden){logo.style.opacity=1;return}
  const sr=spec.getBoundingClientRect(),k=Math.min(nodes.length-1,Math.floor(clamp(-sr.top/(sr.height-vh))*nodes.length));
  nodes.forEach((n,i)=>n.classList.toggle('on',i===k));panels.forEach((n,i)=>n.classList.toggle('on',i===k));
  const h=clamp(y/(vh*.6));
  logo.style.opacity=h>.85?1:0;
  if(!still)mark.style.transform=`scale(${1-h*.7})`;
  mark.style.opacity=1-clamp((h-.6)/.4);
  const fp=clamp(y/(vh*.7));
  $$('.ico').forEach(c=>{if(!still)c.style.scale=1-fp*.75;c.style.opacity=1-clamp((fp-.4)/.55);c.style.pointerEvents=fp>.6?'none':''});
  let r=say.getBoundingClientRect();
  const s=still?1:clamp((vh*.85-r.top)/(r.height+vh*.35));
  chars.forEach((c,i)=>c.style.opacity=i/chars.length<s?1:.12);
}
let q=false;const req=()=>{if(!q){q=true;requestAnimationFrame(()=>{draw();q=false})}};
function route(){
  const h=location.hash.slice(1),v=document.getElementById('v-'+h);
  home.hidden=!!v;views.forEach(x=>x.hidden=x!==v);
  const t=!v&&h&&h!=='top'&&document.getElementById(h);
  if(t)t.scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'});
  req();
}
addEventListener('hashchange',route);
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
document.fonts&&document.fonts.ready.then(req);route();draw();
// 草稿區塊：網址加 ?draft=1 才顯示
if(new URLSearchParams(location.search).has('draft'))document.documentElement.classList.add('draft');
// 中英切換
const root=document.documentElement,lang=$('.lang'),titles={en:document.title,zh:'Tammy Hsieh，產品與 UX 設計師'};
function setLang(l){
  const zh=l==='zh';root.lang=zh?'zh-Hant':'en';document.title=titles[l];
  ['alt','aria-label'].forEach(a=>$$(`[data-zh-${a}]`).forEach(el=>{
    if(!el.hasAttribute('data-en-'+a))el.setAttribute('data-en-'+a,el.getAttribute(a));
    el.setAttribute(a,el.getAttribute(`data-${zh?'zh':'en'}-${a}`));
  }));
  lang.querySelectorAll('b').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
  const words=say.querySelector(zh?'t-zh':'t-en');
  chars=[...words.children];say.setAttribute('aria-label',words.dataset.text);
  try{localStorage.setItem('lang',l)}catch(e){}
  req();
}
lang.addEventListener('click',()=>setLang(root.lang==='en'?'zh':'en'));
let saved=new URLSearchParams(location.search).get('lang');
try{saved=saved||localStorage.getItem('lang')}catch(e){}
setLang(saved==='zh'?'zh':'en');
// 首屏圖示：滑過或點擊時播放各自的小動畫
const hero=$('.hero'),icos=$$('.ico');
const pick=ico=>icos.forEach(k=>k.classList.toggle('on',k===ico));
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pick(e.target.closest('.ico'))});
hero.addEventListener('pointerleave',()=>pick(null));
icos.forEach(el=>{
  el.addEventListener('click',()=>pick(el));
  el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))pick(el)});
  el.addEventListener('blur',()=>pick(null));
});
// 公仔的眼睛看向游標
const face=$('.face svg'),irises=$$('.face .iris');
addEventListener('pointermove',e=>{
  if(!face||!face.getClientRects().length)return;
  const r=face.getBoundingClientRect(),u=r.width/200;
  irises.forEach(g=>{
    const dx=e.clientX-(r.left+g.dataset.x*u),dy=e.clientY-(r.top+g.dataset.y*u),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/220);
    g.setAttribute('transform',`translate(${dx/d*k*3.2} ${dy/d*k*1.8})`);
  });
},{passive:true});
})();
