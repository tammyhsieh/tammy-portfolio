// 依 projects.js 產生作品卡片與內頁（一般改內容不需要動這個檔案）
(()=>{
const list=window.PROJECTS.filter(p=>!p.hidden);
const grid=document.querySelector('.works .grid'),profile=document.getElementById('v-profile');
const section=s=>`<section class="block"><h2>${s.title}</h2><div>${
  (s.text||[]).map(t=>`<p>${t}</p>`).join('')}${
  s.list?`<ul class="rules">${s.list.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}${
  (s.stats||[]).map(x=>`<p class="sus">${x.number} <span>${x.label}</span></p>`).join('')}${
  (s.images||[]).map(i=>`<figure><img src="${i.src}" alt="${i.caption||''}" loading="lazy">${i.caption?`<figcaption>${i.caption}</figcaption>`:''}</figure>`).join('')
}</div></section>`;
list.forEach((p,i)=>{
  const next=list[(i+1)%list.length];
  const stat=p.stat?`<p class="stat"><b>${p.stat.number}</b> <span>${p.stat.label}</span></p>`:'';
  grid.insertAdjacentHTML('beforeend',p.cover
    ?`<a class="card" href="#${p.id}" style="--c:${p.color}"><div class="info"><span class="tag">${p.name}, ${p.tag}</span><h3>${p.headline}</h3>${stat}<span class="go">View project</span></div><div class="shot" aria-hidden="true"><img src="${p.cover}" alt="" loading="lazy"></div></a>`
    :`<a class="card soon" href="#${p.id}" style="--c:${p.color}"><div class="shot" aria-hidden="true"><span class="type">${p.name}</span></div><div class="info"><h3>${p.headline}</h3><span class="tag">${p.tag}</span></div></a>`);
  const cover=p.cover?`<img src="${p.cover}" alt="${p.name} overview" loading="lazy" class="hero-img">`
    :`<div class="cover" style="--c:${p.color};align-items:center;height:min(48vh,420px)" aria-hidden="true"><span class="type">${p.name}</span></div>`;
  const meta=p.meta?`<dl class="meta">${Object.entries(p.meta).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`:'';
  profile.insertAdjacentHTML('beforebegin',`<article class="view" id="v-${p.id}" hidden><a class="back" href="#works">All work</a><h1>${p.name}</h1>${cover}${meta}${p.sections.map(section).join('')}<a class="next" href="#${next.id}"><small>Next project</small>${next.name}</a></article>`);
});
})();
