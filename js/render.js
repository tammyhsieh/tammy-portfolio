// 依 projects.js 產生作品卡片與內頁（一般改內容不需要動這個檔案）
(()=>{
const list=window.PROJECTS.filter(p=>!p.hidden);
const grid=document.querySelector('.works .grid'),profile=document.getElementById('v-profile');
// 文字可以寫成 {zh, en}（會跟著語言切換），不需翻譯的直接寫字串
const t=v=>v&&typeof v==='object'?`<t-zh>${v.zh}</t-zh><t-en>${v.en}</t-en>`:(v??'');
const alt=v=>v&&typeof v==='object'?`alt="${v.en}" data-zh-alt="${v.zh}"`:`alt="${v||''}"`;
const body=s=>`${
  (s.text||[]).map(v=>`<p>${t(v)}</p>`).join('')}${
  s.list?`<ul class="rules">${s.list.map(v=>`<li>${t(v)}</li>`).join('')}</ul>`:''}${
  (s.stats||[]).map(x=>`<p class="sus">${t(x.number)} <span>${t(x.label)}</span></p>`).join('')}${
  (s.images||[]).map(i=>`<figure><img src="${i.src}" ${alt(i.caption)} loading="lazy">${i.caption?`<figcaption>${t(i.caption)}</figcaption>`:''}</figure>`).join('')}`;
// draft: true 的區塊只有網址加 ?draft=1 時才顯示
const section=s=>`<section class="block${s.draft?' draft':''}"><h2>${t(s.title)}</h2><div>${body(s)}${
  (s.groups||[]).map(g=>`<h3>${t(g.title)}</h3>${body(g)}`).join('')}</div></section>`;
list.forEach((p,i)=>{
  const next=list[(i+1)%list.length];
  const stat=p.stat?`<p class="stat"><b>${t(p.stat.number)}</b> <span>${t(p.stat.label)}</span></p>`:'';
  const tag=p.cover?{zh:`${p.name}，${p.tag.zh??p.tag}`,en:`${p.name}, ${p.tag.en??p.tag}`}:p.tag;
  grid.insertAdjacentHTML('beforeend',p.cover
    ?`<a class="card" href="#${p.id}" style="--c:${p.color}"><div class="info"><span class="tag">${t(tag)}</span><h3>${t(p.headline)}</h3>${stat}<span class="go">${t({zh:'查看專案',en:'View project'})}</span></div><div class="shot" aria-hidden="true"><img src="${p.cover}" alt="" loading="lazy"></div></a>`
    :`<a class="card soon" href="#${p.id}" style="--c:${p.color}"><div class="shot" aria-hidden="true"><span class="type">${p.name}</span></div><div class="info"><h3>${t(p.headline)}</h3><span class="tag">${t(tag)}</span></div></a>`);
  const cover=p.cover?`<img src="${p.cover}" alt="${p.name} overview" data-zh-alt="${p.name} 總覽" loading="lazy" class="hero-img">`
    :`<div class="cover" style="--c:${p.color};align-items:center;height:min(48vh,420px)" aria-hidden="true"><span class="type">${p.name}</span></div>`;
  const meta=p.meta?`<dl class="meta">${p.meta.map(m=>`<div><dt>${t(m.label)}</dt><dd>${t(m.value)}</dd></div>`).join('')}</dl>`:'';
  profile.insertAdjacentHTML('beforebegin',`<article class="view" id="v-${p.id}" hidden><a class="back" href="#works">${t({zh:'所有作品',en:'All work'})}</a><h1>${p.name}</h1>${cover}${meta}${p.sections.map(section).join('')}<a class="next" href="#${next.id}"><small>${t({zh:'下一個專案',en:'Next project'})}</small>${next.name}</a></article>`);
});
})();
