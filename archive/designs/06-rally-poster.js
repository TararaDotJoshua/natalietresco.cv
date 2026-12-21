// 06 — Rally Poster: activism energy. Condensed caps, color-blocked tiles, a teal ribbon accent, marquee.
exports.name = 'Rally Poster';
exports.blurb = 'Take Back the Night energy. Towering condensed caps, color-blocked project posters, a scrolling ticker and a teal ribbon accent.';
exports.mood = ['Loud', 'Activist', 'High-contrast'];
exports.palette = ['#5a189a', '#9d4edd', '#18b5a5', '#ffd43b', '#14081f'];
exports.type = 'Anton + Archivo';
exports.fonts = 'https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;700;800&display=swap';

exports.css = `
:root{--p:#5a189a;--v:#9d4edd;--teal:#18b5a5;--yel:#ffd43b;--ink:#14081f;--cream:#f7f1ff;--d:'Anton',Impact,sans-serif}
body{background:var(--cream);color:var(--ink);font:400 17px/1.55 Archivo,system-ui,sans-serif;overflow-x:hidden}
.wrap{max-width:1320px;margin:0 auto;padding:0 clamp(16px,3.4vw,44px)}
h1,h2,h3,.d{font-family:var(--d);font-weight:400;text-transform:uppercase;line-height:.92;letter-spacing:.005em}
.hero{background:var(--p);color:#fff;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:center;padding:18px 0;font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase}
.top nav{display:flex;gap:4px}.top a{text-decoration:none;padding:8px 12px}.top a:hover{background:var(--yel);color:var(--ink)}
.hgrid{display:grid;grid-template-columns:1.5fr .8fr;gap:clamp(20px,4vw,60px);align-items:end;padding:clamp(20px,4vw,50px) 0 clamp(50px,6vw,90px)}
.hero h1{font-size:clamp(70px,13.4vw,224px)}.hero h1 span{color:var(--yel)}.hero h1 i{font-style:normal;-webkit-text-stroke:2px #fff;color:transparent}
.hero .sub{display:flex;gap:26px;margin-top:26px;align-items:start;flex-wrap:wrap}.hero .sub p{max-width:46ch;font-size:18px;font-weight:500}
.btn{display:inline-block;background:var(--yel);color:var(--ink);font:400 22px/1 var(--d);text-transform:uppercase;text-decoration:none;padding:16px 22px;box-shadow:6px 6px 0 var(--ink);letter-spacing:.03em;white-space:nowrap}.btn:hover{transform:translate(3px,3px);box-shadow:3px 3px 0 var(--ink)}
.cut{position:relative;transform:rotate(3deg);border:8px solid #fff;box-shadow:14px 14px 0 var(--teal);background:#fff}
.cut img{width:100%;aspect-ratio:4/5;object-fit:cover}
.badge{position:absolute;left:-34px;bottom:-26px;width:124px;height:124px;border-radius:50%;background:var(--yel);color:var(--ink);display:grid;place-items:center;text-align:center;font:400 19px/1 var(--d);text-transform:uppercase;transform:rotate(-14deg);box-shadow:4px 4px 0 var(--ink)}
.tick{background:var(--ink);color:#fff;overflow:hidden;white-space:nowrap;padding:14px 0;font:400 clamp(20px,2.4vw,32px)/1 var(--d);text-transform:uppercase;letter-spacing:.04em}
.tick div{display:inline-block;animation:mq 38s linear infinite}.tick span{margin:0 18px}.tick span:nth-child(4n+1){color:var(--yel)}.tick span:nth-child(4n+3){color:#5eead4}
@keyframes mq{to{transform:translateX(-50%)}}
.nums{display:grid;grid-template-columns:repeat(4,1fr)}
.nums div{padding:clamp(22px,3vw,40px) clamp(16px,2vw,28px);border-right:3px solid var(--ink);border-bottom:3px solid var(--ink)}.nums div:last-child{border-right:0}
.nums div:nth-child(1){background:var(--yel)}.nums div:nth-child(2){background:var(--teal);color:#fff}.nums div:nth-child(3){background:#fff}.nums div:nth-child(4){background:var(--v);color:#fff}
.nums b{font:400 clamp(60px,9vw,150px)/.85 var(--d);display:block}.nums span{font-weight:800;text-transform:uppercase;font-size:13.5px;letter-spacing:.08em}
section{padding:clamp(54px,8vw,110px) 0}
.big{font-size:clamp(52px,9.4vw,160px)}.big em{font-style:normal;color:var(--v)}
.k{display:inline-block;background:var(--ink);color:#fff;font-weight:800;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;padding:6px 10px;margin-bottom:14px}
.man{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5vw,70px);margin-top:34px}.man .q{font:800 clamp(22px,2.5vw,33px)/1.16 Archivo;letter-spacing:-.02em}.man .q mark{background:var(--yel);padding:0 4px}
.man .t p{margin-bottom:1em}
.bl li{padding:8px 0 8px 28px;position:relative;font-weight:500;font-size:15.5px}.bl li::before{content:'→';position:absolute;left:0;font-weight:800}
.xpb{background:var(--teal);color:#fff}.xpb .big em{color:var(--yel)}
.cv{display:grid;grid-template-columns:1.45fr 1fr;gap:clamp(24px,5vw,70px);margin-top:34px;align-items:start}
.job{display:grid;grid-template-columns:150px 1fr;gap:18px;padding:22px 0;border-top:3px solid #fff}
.job time{font:400 clamp(24px,2.6vw,36px)/1 var(--d)}.job b{font:400 clamp(24px,2.6vw,36px)/1 var(--d);text-transform:uppercase;display:block}.job i{font-style:normal;font-size:14.5px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;display:block;margin:6px 0}.job p{font-size:16px}
.job:first-child{background:var(--ink);padding:24px;margin:0 -24px;border-top:0;box-shadow:10px 10px 0 var(--yel)}.job:first-child time{color:var(--yel)}
.bx{border:3px solid var(--ink);padding:22px;margin-bottom:18px;box-shadow:8px 8px 0 var(--ink);background:#fff;color:var(--ink)}.bx h4{font:400 30px/1 var(--d);text-transform:uppercase;margin:0 0 10px}.bx li{padding:8px 0;border-top:1px solid #14081f33;font-size:15px}.bx li b{display:block}
.bx .tags{display:flex;flex-wrap:wrap;gap:6px}.bx .tags li{border:2px solid var(--ink);padding:3px 9px;font-weight:700;font-size:13px;text-transform:uppercase}
.posters{display:grid;grid-template-columns:repeat(3,1fr);border:3px solid var(--ink);border-right:0;border-bottom:0;margin-top:34px}
.po{border-right:3px solid var(--ink);border-bottom:3px solid var(--ink);display:flex;flex-direction:column;position:relative}
.po:nth-child(5n+1){background:var(--p);color:#fff}.po:nth-child(5n+2){background:#fff}.po:nth-child(5n+3){background:var(--yel)}.po:nth-child(5n+4){background:var(--ink);color:#fff}.po:nth-child(5n){background:var(--teal);color:#fff}
.po .cover{display:block;position:relative;border-bottom:3px solid var(--ink);overflow:hidden}.po .cover img{width:100%;aspect-ratio:4/3;object-fit:cover;transition:transform .3s}.po .cover:hover img{transform:scale(1.06) rotate(-1deg)}
.po .cover .no{position:absolute;left:0;top:0;background:var(--yel);color:var(--ink);font:400 30px/1 var(--d);padding:8px 12px;border-right:3px solid var(--ink);border-bottom:3px solid var(--ink)}
.po .cover .ct{position:absolute;right:0;bottom:0;background:var(--ink);color:#fff;font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;padding:6px 10px}
.po .in{padding:clamp(18px,2.2vw,28px);display:flex;flex-direction:column;gap:10px;flex:1}
.po .tg{font-weight:800;font-size:12px;letter-spacing:.14em;text-transform:uppercase}.po h3{font-size:clamp(34px,3.6vw,56px)}.po .dt{font-weight:800;text-transform:uppercase;letter-spacing:.05em;font-size:13.5px}.po p{font-size:15.5px}
.po details{margin-top:auto;padding-top:8px}.po summary{cursor:pointer;font:400 20px/1 var(--d);text-transform:uppercase;letter-spacing:.04em}
.feed{background:var(--ink);color:#fff}.feed .big em{color:var(--yel)}
.fg{display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:220px;grid-auto-flow:dense;gap:8px;margin-top:34px}.fg a{overflow:hidden}.fg img{width:100%;height:100%;object-fit:cover;transition:transform .25s}.fg a:hover img{transform:scale(1.06) rotate(-1.5deg)}.fg .tall{grid-row:span 2}.fg .wide{grid-column:span 2}
.end{background:var(--v);color:#fff;padding:clamp(54px,8vw,120px) 0 120px;text-align:center}.end h2{font-size:clamp(80px,17vw,300px)}.end h2 span{color:var(--yel)}
.end .r{display:flex;justify-content:center;gap:16px;flex-wrap:wrap;margin-top:34px}.end p{margin:30px auto 0;font-weight:500;max-width:60ch}
[data-rv]{opacity:0;transform:translateY(30px);transition:opacity .5s,transform .5s cubic-bezier(.2,.9,.3,1.2)}[data-rv].in{opacity:1;transform:none}
@media(max-width:900px){.hgrid,.man,.cv{grid-template-columns:1fr}.posters{grid-template-columns:1fr}.cut{max-width:340px;margin:0 auto 30px}.nums{grid-template-columns:1fr 1fr}.nums div:nth-child(2){border-right:0}.fg{grid-template-columns:repeat(2,1fr);grid-auto-rows:170px}.top nav{display:none}.job{grid-template-columns:1fr;gap:4px}.job:first-child{margin:0 -12px;padding:18px 12px}}
`;

exports.html = (C, h) => {
  const words = ['Consent', 'Respect', 'Bystander intervention', 'Healthy relationships', 'Boundaries', 'Empathy', 'Support survivors', 'Know your worth', 'Ridge Respect', 'From silence to strength'];
  const tick = words.map((w) => `<span>${w}</span><span>✦</span>`).join('');
  return `
<header class="hero" id="intro"><div class="wrap">
  <div class="top"><span>${C.name}, ${C.suffix}</span><nav><a href="#intro">Intro</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#photos">Photos</a><a href="#contact">Contact</a></nav></div>
  <div class="hgrid">
    <div><h1>Education <i>creates</i> lasting <span>change.</span></h1>
      <div class="sub"><p>${h.esc(C.intro)}</p><a class="btn" href="#projects">See the work ↓</a></div></div>
    <div class="cut">${h.img('headshot', '', true)}<span class="badge">Violence<br>Prevention<br>Educator</span></div>
  </div></div>
</header>
<div class="tick" aria-hidden="true"><div>${tick}${tick}</div></div>
<div class="nums">${C.stats.map((s) => `<div><b>${s[0]}</b><span>${h.esc(s[1])}</span></div>`).join('')}</div>
<section><div class="wrap"><span class="k">Introduction</span><h2 class="big">Prevention is <em>more</em> than response.</h2>
  <div class="man"><p class="q">“Prevention is about so much more than responding to violence; it’s about <mark>fostering communities</mark> built on respect, empathy, healthy relationships, consent, and a <mark>shared commitment</mark> to supporting one another.”</p>
    <div class="t">${C.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}</div></div>
</div></section>

<section class="xpb" id="experience"><div class="wrap"><span class="k">Experience · most recent first</span><h2 class="big">The <em>receipts.</em></h2>
  <div class="cv"><div>${C.experience.map((e) => `<div class="job" data-rv><time>${e.dates.replace(' — ', '–')}</time><div><b>${h.esc(e.role)}</b><i>${h.esc(e.org)}</i><p>${h.esc(e.text)}</p>${e.points ? h.list(e.points, 'bl') : ''}</div></div>`).join('')}</div>
    <div><div class="bx"><h4>Education</h4><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b>${e.school}, ${e.year} · ${h.esc(e.note)}</li>`).join('')}</ul></div>
      <div class="bx" style="box-shadow:8px 8px 0 var(--yel)"><h4>Honors</h4><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b>${h.esc(x[1])}</li>`).join('')}</ul></div>
      <div class="bx" style="box-shadow:8px 8px 0 var(--p)"><h4>Certifications</h4><ul>${C.training.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul></div>
      <div class="bx"><h4>Skills</h4>${h.list(C.skills, 'tags')}</div></div></div>
</div></section>

<section id="projects"><div class="wrap"><span class="k">Projects · select a cover to open its album</span><h2 class="big">${C.projects.length} projects. <em>One mission.</em></h2>
  <div class="posters">${C.projects.map((p, i) => `<article class="po" data-rv>
    ${h.album(p, 'cover', `<span class="no">${h.pad(i + 1)}</span><span class="ct">${p.images.length} images</span>`)}
    <div class="in"><span class="tg">${h.esc(p.tag)}</span><h3>${h.esc(p.title)}</h3><span class="dt">${h.esc(p.date)}</span><p>${h.esc(p.summary)}</p>
    <details><summary>My role +</summary>${h.list(p.points, 'bl')}</details></div></article>`).join('')}</div>
</div></section>

<section class="feed" id="photos"><div class="wrap"><span class="k" style="background:var(--yel);color:var(--ink)">Photo gallery</span><h2 class="big">Showing <em>up.</em></h2>
  <div class="fg">${C.photos.map((id) => { const r = h.ratio(id); return h.zoom(id, r < 0.85 ? 'tall' : r > 1.6 ? 'wide' : '', '', 'photos'); }).join('')}</div>
</div></section>

<footer class="end" id="contact"><div class="wrap"><h2>Say <span>hello.</span></h2>
  <div class="r"><a class="btn" href="${h.mail()}">${C.email}</a><a class="btn" style="background:#fff" href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div>
  <p>${h.esc(C.thanks)}</p></div></footer>`;
};
