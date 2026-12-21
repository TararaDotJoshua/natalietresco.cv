// The portfolio page: print-magazine feel. Warm paper, deep plum ink, serif type, plain section labels.
exports.palette = ['#3d1459', '#8e5bd0', '#e7dbf7', '#faf6f0', '#24102e'];
exports.fonts = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Instrument+Sans:wght@400;500;600&display=swap';

// Project thumbnails: which image leads each album and where its subject sits,
// so the 4:3 crop keeps faces and signs in frame. `fit` shows a flyer whole instead of cropping it.
const COVERS = {
  tbtn: { img: 'tbtn-team', pos: '18% 50%' },
  lil: { img: 'lil-nat-emily', pos: '50% 23%' },
  dvam: { img: 'nat-survivors', pos: '50% 38%' },
  redzone: { img: 'redzone-table', pos: '50% 12%' },
  stalking: { img: 'stalking-table-2', pos: '50% 50%' },
  navigate: { img: 'navigate-table', pos: '50% 50%' },
  comfort: { img: 'comfort-box', pos: '50% 50%' },
  denim: { img: 'denim-team', pos: '60% 50%' },
  path: { img: 'support-starts-here', fit: true },
  sat: { img: 'board-sat-showcase', pos: '50% 50%' },
  boards: { img: 'board-grateful', pos: '50% 50%' },
};
const LAZY = process.env.EAGER ? '' : ' loading="lazy" decoding="async"';

// Cover link that opens the project's album in the shared lightbox, cover image first.
function cover(p, h) {
  const c = COVERS[p.id] || {};
  const first = c.img && p.images.includes(c.img) ? c.img : p.images[0];
  const rest = p.images.filter((id) => id !== first);
  const n = p.images.length;
  return `<a class="zoom cover${c.fit ? ' fit' : ''}" href="${h.src(first)}" data-lb="${p.id}" data-cap="${h.alt(first)}"><img src="${h.src(first)}" ${h.srcset(first, '(max-width:620px) 116px, (max-width:1000px) 46vw, 380px')} alt="${h.alt(first)}" style="object-position:${c.pos || '50% 50%'}"${LAZY}><span class="ct">${n} image${n === 1 ? '' : 's'}</span></a>`
    + rest.map((id) => `<a hidden href="${h.src(id)}" data-lb="${p.id}" data-cap="${h.alt(id)}"></a>`).join('');
}

exports.css = `
:root{--paper:#faf6f0;--ink:#24102e;--plum:#3d1459;--orchid:#8e5bd0;--lilac:#e7dbf7;--rule:#24102e22;--serif:'Fraunces',Georgia,serif;--sans:'Instrument Sans',system-ui,sans-serif}
body{background:var(--paper);color:var(--ink);font:400 17px/1.65 var(--sans)}
.wrap{max-width:1240px;margin:0 auto;padding:0 clamp(20px,4vw,56px)}
.mnav{display:none}
.mast{display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:22px 0;border-bottom:1px solid var(--ink);font-size:13px;letter-spacing:.12em;text-transform:uppercase}
.mast nav{display:flex;gap:26px}.mast a{text-decoration:none}.mast a:hover{color:var(--orchid)}
.eyebrow{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--orchid);font-weight:600}
.hero{display:grid;grid-template-columns:1.25fr .8fr;gap:clamp(28px,6vw,96px);align-items:center;padding:clamp(36px,6vw,84px) 0;border-bottom:1px solid var(--ink)}
.hero h1{font:300 clamp(54px,7.8vw,116px)/.94 var(--serif);letter-spacing:-.035em;color:var(--plum)}
.hero h1 small{font:italic 300 .4em/1 var(--serif);letter-spacing:0;color:var(--orchid);white-space:nowrap}
.hero .role{font:500 clamp(20px,2vw,26px)/1.3 var(--serif);margin:20px 0 14px}
.hero .lede{font-size:clamp(17px,1.45vw,19px);line-height:1.6;max-width:54ch}
.facts{margin:26px 0 30px;border-top:1px solid var(--rule)}
.facts div{display:grid;grid-template-columns:118px 1fr;gap:16px;padding:11px 0;border-bottom:1px solid var(--rule);font-size:15.5px;line-height:1.45}
.facts dd{margin:0}
.facts dt{font:600 11.5px/1.9 var(--sans);letter-spacing:.16em;text-transform:uppercase;color:var(--orchid)}
.cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.btn{display:inline-block;padding:13px 22px;border:1px solid var(--plum);background:var(--plum);color:var(--paper);text-decoration:none;font:600 13.5px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;transition:background .2s,color .2s}
.btn:hover{background:var(--orchid);border-color:var(--orchid)}.btn.o{background:transparent;color:var(--plum)}.btn.o:hover{background:var(--plum);color:var(--paper);border-color:var(--plum)}
.portrait img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 22%;border-radius:999px 999px 0 0}
.portrait figcaption{font:italic 400 14px/1.4 var(--serif);margin-top:10px}
section{padding:clamp(56px,8vw,110px) 0}
.h2{font:300 clamp(34px,4.4vw,60px)/1.02 var(--serif);letter-spacing:-.025em;color:var(--plum)}
.about{display:grid;grid-template-columns:.7fr 1.3fr;gap:clamp(28px,5vw,80px)}
.about blockquote{margin-top:26px;padding-left:18px;border-left:2px solid var(--orchid);font:italic 400 18px/1.5 var(--serif);color:var(--plum)}
.about .cols{columns:2;column-gap:36px}.about .cols p{margin-bottom:1em;break-inside:avoid}
.about .cols p:first-child::first-letter{font:400 4.3em/.8 var(--serif);float:left;padding:6px 10px 0 0;color:var(--orchid)}
.sechead{display:flex;justify-content:space-between;align-items:end;gap:24px;border-bottom:1px solid var(--ink);padding-bottom:18px;margin-bottom:clamp(30px,4vw,54px)}
.dots li{position:relative;padding:8px 0 8px 22px;font-size:15.5px}.dots li::before{content:'';position:absolute;left:2px;top:18px;width:7px;height:7px;border-radius:50%;background:var(--orchid)}
.cv{display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(30px,6vw,90px)}
.cv h4{font:600 12px/1 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--orchid);margin-bottom:8px}.cv h4 i{display:none}
.cv summary{list-style:none}.cv summary::-webkit-details-marker{display:none}
.side summary{pointer-events:none}.pts>summary{display:none}
.job{display:grid;grid-template-columns:140px 1fr;gap:18px;padding:24px 0;border-top:1px solid var(--rule)}.job:first-of-type{border-top:0;padding-top:0}
.job time{font:italic 400 16px var(--serif)}.job b{font:500 clamp(20px,2vw,25px)/1.2 var(--serif);display:block;color:var(--plum)}.job i{font-size:14.5px;font-style:normal;opacity:.75}.job p{font-size:15.5px;margin-top:8px}
.side>details{margin-bottom:38px}.side li{padding:12px 0;border-top:1px solid var(--rule)}.side li b{display:block;font:500 18px/1.25 var(--serif);color:var(--plum)}.side li span{font-size:14px;opacity:.8}
.tags{display:flex;flex-wrap:wrap;gap:8px}.tags li{border:1px solid var(--ink)!important;border-radius:99px;padding:5px 13px!important;font-size:13px}
.proj{background:var(--lilac)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(32px,4vw,52px) clamp(18px,2.4vw,32px)}
.card{display:flex;flex-direction:column}
.card .cover{position:relative;display:block;overflow:hidden;background:var(--plum);aspect-ratio:4/3}
.card .cover img{width:100%;height:100%;object-fit:cover;transition:transform .6s}.card .cover:hover img{transform:scale(1.04)}
.card .cover.fit img{object-fit:contain}
.card .ct{position:absolute;right:10px;bottom:10px;background:var(--paper);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;padding:5px 9px}
.card .meta{font:600 11.5px/1.4 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--orchid);margin-top:16px}
.card h3{font:400 clamp(22px,2vw,27px)/1.12 var(--serif);letter-spacing:-.015em;color:var(--plum);margin:6px 0 4px}
.card .tag{font:italic 400 15px/1.4 var(--serif);margin-bottom:10px}
.card p{font-size:15.5px;line-height:1.55;margin-bottom:14px}.card .msum,.card summary .m{display:none}
.card details{margin-top:auto;border-top:1px solid #24102e33;padding-top:10px}.card summary{cursor:pointer;font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;color:var(--plum)}
.card .dots li{font-size:15px}
.card.more .cover{display:grid;grid-template-columns:repeat(4,1fr)}.card.more .cover img{aspect-ratio:1;height:auto}
.card.more .go{margin-top:auto;border-top:1px solid #24102e33;padding-top:10px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;color:var(--plum);text-decoration:none}.card.more .go:hover{color:var(--orchid)}
.soc{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5vw,80px);margin-bottom:clamp(28px,4vw,48px)}
.soc p{font-size:clamp(17px,1.5vw,19.5px);line-height:1.55}
.posts{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.posts a{display:block;overflow:hidden;background:var(--lilac)}.posts img{width:100%;aspect-ratio:1;object-fit:cover;transition:transform .5s}.posts a:hover img{transform:scale(1.05)}
.wall-more{display:none}
.wall{columns:4;column-gap:14px}.wall figure{break-inside:avoid;margin-bottom:22px}.wall img{width:100%}.wall figcaption{font:italic 400 14px/1.35 var(--serif);margin-top:7px;opacity:.85}
.end{background:var(--ink);color:var(--paper);padding:clamp(60px,9vw,120px) 0 calc(70px + env(safe-area-inset-bottom))}
.end h2{font:300 clamp(23px,5.6vw,84px)/1 var(--serif);letter-spacing:-.03em;margin-top:18px;overflow-wrap:anywhere}.end h2 a{text-decoration:none}.end h2 a:hover{color:#c9a6ff}
.end .row{display:flex;flex-wrap:wrap;gap:12px 40px;margin-top:34px;font-size:18px}.end .row a{text-underline-offset:5px;text-decoration-thickness:1px}.end .row a:hover{color:#c9a6ff}
.end small{display:block;margin-top:52px;max-width:60ch;font:italic 400 16px/1.5 var(--serif);opacity:.8}
[data-rv]{opacity:0;transform:translateY(18px);transition:opacity .8s,transform .8s}[data-rv].in{opacity:1;transform:none}
@media(max-width:1000px){.grid{grid-template-columns:1fr 1fr}.posts{grid-template-columns:repeat(4,1fr)}}
@media(max-width:900px){
[id]{scroll-margin-top:72px}#projects,#contact{scroll-margin-top:48px}
.mast{display:none}
.mnav{display:flex;position:sticky;top:0;z-index:50;gap:22px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:0 max(20px,env(safe-area-inset-left));background:#faf6f0f2;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--ink);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.mnav::-webkit-scrollbar{display:none}
.mnav a{flex:none;text-decoration:none;padding:16px 0 14px;border-bottom:2px solid transparent;opacity:.72}.mnav a.on{opacity:1;color:var(--plum);border-color:var(--orchid)}
.hero,.about,.cv,.soc{grid-template-columns:1fr}.hero{align-items:start}.portrait{max-width:300px}
.about .cols{columns:1}.wall{columns:2}.job{grid-template-columns:1fr;gap:4px}
.sechead{flex-direction:column;align-items:flex-start;gap:8px}
}
@media(max-width:620px){
body{font-size:16.5px}
section{padding:48px 0}
/* hero: name beside a small portrait, then the rest full width */
.hero{grid-template-columns:1fr 104px;gap:0 16px;align-items:center;padding:26px 0 34px}
.hero>div{display:contents}
.hero h1{grid-column:1;grid-row:1;font-size:clamp(38px,11.6vw,54px)}
.portrait{grid-column:2;grid-row:1}.portrait figcaption{display:none}
.hero .role,.hero .lede,.facts,.cta{grid-column:1/-1}
.hero .role{font-size:19px;margin:18px 0 10px}
.facts{margin:20px 0 22px}.facts div{grid-template-columns:1fr;gap:0}
.cta{gap:10px}.cta .btn{flex:1 1 0;text-align:center;padding:16px 10px}.cta .btn:first-child{flex-basis:100%}
/* experience: bullet points and long lists fold away */
.job{padding:20px 0}
.pts{margin-top:8px}.pts>summary{display:flex}
.cv summary{display:flex;justify-content:space-between;align-items:center;min-height:44px;cursor:pointer;pointer-events:auto;font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:var(--plum)}
.cv summary::after{content:'+';font:300 24px/1 var(--serif);color:var(--orchid)}.cv details[open]>summary::after{content:'–'}
.side>details{margin-bottom:0;border-top:1px solid var(--ink)}.side>details:last-child{border-bottom:1px solid var(--ink)}
.side summary{min-height:54px}.side h4{margin:0}.cv h4 i{display:inline;font-style:normal;opacity:.6;margin-left:6px}
.side details>ul{padding-bottom:16px}.side li:first-child{border-top:0;padding-top:4px}
.cv{gap:34px}
/* projects: compact rows, thumbnail left */
.grid{grid-template-columns:1fr;gap:0}
.card{display:grid;grid-template-columns:116px 1fr;column-gap:14px;align-items:start;padding:16px 0;border-top:1px solid #24102e2b}
.card:first-child{border-top:0;padding-top:0}
.card .cover{grid-column:1;grid-row:1/span 3}
.card .meta,.card h3,.card .tag{grid-column:2}
.card .meta{margin-top:0;font-size:10.5px}
.card h3{font-size:19.5px;margin:3px 0 2px}
.card .tag{font-size:13.5px;margin:0}
.card .sum{display:none}.card .msum{display:block;margin:4px 0 6px}
.card summary .d{display:none}.card summary .m{display:inline}
.card details,.card.more .go{grid-column:1/-1;margin-top:12px;border-top:0;padding-top:0}
.card summary,.card.more .go{display:flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid #24102e40;font-size:11.5px}
.card details[open] summary{margin-bottom:10px}
.card .ct{right:4px;bottom:4px;font-size:9.5px;padding:3px 5px;letter-spacing:.06em}
/* social + photos */
.soc{gap:8px}.posts{grid-template-columns:repeat(3,1fr);gap:6px}
.wall{column-gap:8px}.wall figure{margin-bottom:8px}.wall figcaption{display:none}
.wall.cut .x{display:none}
.wall.cut+.wall-more{display:block;width:100%;margin-top:10px;min-height:50px;border:1px solid var(--plum);background:transparent;color:var(--plum);font:600 12.5px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
.end .row{flex-direction:column;font-size:16.5px}
}
`;

exports.js = `
(function(){
  // On phones, long lists start folded; on wider screens everything is open.
  var mq=matchMedia('(max-width:620px)');
  function sync(){[].forEach.call(document.querySelectorAll('details[data-m]'),function(d){d.open=!mq.matches||d.hasAttribute('data-keep')})}
  sync();if(mq.addEventListener)mq.addEventListener('change',sync);
  // Photo wall: first ten on phones, the rest behind one button.
  var wall=document.querySelector('.wall'),more=document.querySelector('.wall-more');
  if(wall&&more){wall.classList.add('cut');more.addEventListener('click',function(){wall.classList.remove('cut')})}
  // Section bar: mark the section in view.
  var nav=document.querySelector('.mnav');if(!nav||!('IntersectionObserver' in window))return;
  var map={};[].forEach.call(nav.querySelectorAll('a'),function(a){map[a.getAttribute('href').slice(1)]=a});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var a=map[e.target.id];if(!a)return;
    for(var k in map)map[k].classList.remove('on');a.classList.add('on');
    if(getComputedStyle(nav).display!=='none')nav.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})})},{rootMargin:'-45% 0px -50% 0px'});
  for(var id in map){var el=document.getElementById(id);if(el)io.observe(el)}
})();
`;

exports.html = (C, h) => {
  const now = C.experience[0];
  const social = C.projects.find((p) => p.id === 'social');
  const projects = C.projects.filter((p) => p.id !== 'social');
  return `
<nav class="mnav" aria-label="Sections"><a href="#intro">Intro</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#social">Social</a><a href="#photos">Photos</a><a href="#contact">Contact</a></nav>
<div class="wrap" id="intro">
  <header class="mast">
    <nav><a href="#intro">Introduction</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#social">Social media</a><a href="#photos">Photos</a></nav>
    <a href="#contact">Contact</a></header>
  <div class="hero">
    <div>
      <h1>${C.first}<br>${C.last} <small>${C.suffix}</small></h1>
      <p class="role">${h.esc(now.role)} at ${h.esc(C.org)}</p>
      <p class="lede">${h.esc(C.heroLede)}</p>
      <dl class="facts">
        <div><dt>Education</dt><dd>${C.education.map((e) => h.esc(e.degree)).join(' · ')}, ${C.education[0].school}</dd></div>
      </dl>
      <div class="cta"><a class="btn" href="#projects">View projects</a><a class="btn o" href="${h.mail()}">Email Natalie</a><a class="btn o" href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div>
    </div>
    <figure class="portrait">${h.img('headshot', '', true, '(max-width:620px) 104px, (max-width:900px) 300px, 34vw')}<figcaption>${C.name} ${C.suffix}</figcaption></figure>
  </div>
  <section class="about">
    <div><h2 class="h2">Introduction</h2><blockquote>“${h.esc(C.quote)}”</blockquote></div>
    <div class="cols">${C.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}</div>
  </section>
</div>

<div class="wrap"><section id="experience" style="padding-top:0">
  <div class="sechead"><h2 class="h2">Experience</h2><p class="eyebrow">Most recent first</p></div>
  <div class="cv">
    <div>${C.experience.map((e, i) => `<div class="job"><time>${e.dates}</time><div><b>${h.esc(e.role)}</b><i>${h.esc(e.org)}</i><p>${h.esc(e.text)}</p>${e.points ? `<details class="pts" data-m open${i === 0 ? ' data-keep' : ''}><summary>Responsibilities</summary>${h.list(e.points, 'dots')}</details>` : ''}</div></div>`).join('')}</div>
    <div class="side">
      <details data-m open data-keep><summary><h4>Education</h4></summary><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b><span>${e.school}, ${e.year} · ${h.esc(e.note)}</span></li>`).join('')}</ul></details>
      <details data-m open><summary><h4>Honors <i>${C.honors.length}</i></h4></summary><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b><span>${h.esc(x[1])}</span></li>`).join('')}</ul></details>
      <details data-m open><summary><h4>Certifications <i>${C.training.length}</i></h4></summary><ul>${C.training.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul></details>
      <details data-m open data-keep><summary><h4>Skills</h4></summary>${h.list(C.skills, 'tags')}</details>
    </div>
  </div>
</section></div>

<section class="proj" id="projects"><div class="wrap">
  <div class="sechead"><h2 class="h2">Projects</h2><p class="eyebrow">${projects.length} projects · select a thumbnail to open its album</p></div>
  <div class="grid">${projects.map((p) => `<article class="card" data-rv>
    ${cover(p, h)}
    <p class="meta">${h.esc(p.date)}</p>
    <h3>${h.esc(p.title)}</h3>
    <p class="tag">${h.esc(p.tag)}</p>
    <p class="sum">${h.esc(p.summary)}</p>
    <details><summary><span class="d">My role</span><span class="m">Summary and my role</span></summary><p class="msum">${h.esc(p.summary)}</p>${h.list(p.points, 'dots')}</details>
  </article>`).join('')}
  <article class="card more" data-rv>
    <a class="cover" href="#social" aria-label="Go to the social media section">${C.social.slice(0, 12).map((id) => `<img src="${h.src(id)}" ${h.srcset(id, '(max-width:620px) 30px, 100px')} alt=""${LAZY}>`).join('')}</a>
    <p class="meta">${h.esc(social.date)}</p>
    <h3>${h.esc(social.title)}</h3>
    <p class="tag">${h.esc(social.tag)}</p>
    <p class="sum">${C.social.length} posts designed for the OVPE Instagram, shown in full in the next section.</p>
    <a class="go" href="#social">Go to social media ↓</a>
  </article></div>
</div></section>

<div class="wrap"><section id="social">
  <div class="sechead"><h2 class="h2">Social media</h2><p class="eyebrow">${C.social.length} posts · OVPE Instagram · ${h.esc(social.date)}</p></div>
  <div class="soc"><p>${h.esc(social.summary)}</p>${h.list(social.points, 'dots')}</div>
  <div class="posts">${C.social.map((id) => h.zoom(id, '', '', 'social-posts', '(max-width:620px) 31vw, (max-width:1000px) 23vw, 190px')).join('')}</div>
</section></div>

<div class="wrap"><section id="photos" style="padding-top:0">
  <div class="sechead"><h2 class="h2">Photographs</h2><p class="eyebrow">Moments from the work</p></div>
  <div class="wall">${C.photos.map((id, i) => `<figure${i >= 10 ? ' class="x"' : ''}>${h.zoom(id, '', '', 'photos', '(max-width:900px) 46vw, 280px')}<figcaption>${h.alt(id)}</figcaption></figure>`).join('')}</div>
  <button class="wall-more" type="button">Show all ${C.photos.length} photographs</button>
</section></div>

<footer class="end" id="contact"><div class="wrap">
  <p class="eyebrow" style="color:#c9a6ff">Contact</p>
  <h2><a href="${h.mail()}">${C.email}</a></h2>
  <div class="row"><a href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a><span>${h.esc(C.role)} · ${h.esc(C.orgShort)}</span></div>
  <small>${h.esc(C.thanks)}</small>
</div></footer>`;
};
