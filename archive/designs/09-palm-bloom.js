// 09 — Palm Bloom: sunset gradients from violet to orchid to peach, big rounded shapes, wavy dividers.
exports.name = 'Palm Bloom';
exports.blurb = 'Sunset warmth. Violet-to-orchid-to-peach gradients, blob-shaped portrait, wavy dividers and a winding experience path.';
exports.mood = ['Sunny', 'Optimistic', 'Vibrant'];
exports.palette = ['#5b2a9d', '#a855f7', '#f472b6', '#fdba8c', '#fff7f2'];
exports.type = 'Bricolage Grotesque + DM Sans';
exports.fonts = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap';

exports.css = `
:root{--deep:#3b1470;--p:#5b2a9d;--v:#a855f7;--pink:#f472b6;--peach:#fdba8c;--cream:#fff7f2;--ink:#2a1245;--sun:linear-gradient(120deg,#5b2a9d,#a855f7 42%,#f472b6 74%,#fdba8c);--head:'Bricolage Grotesque',system-ui,sans-serif}
body{background:var(--cream);color:var(--ink);font:400 17px/1.6 'DM Sans',system-ui,sans-serif;overflow-x:hidden}
.wrap{max-width:1200px;margin:0 auto;padding:0 clamp(18px,4vw,44px)}
h1,h2,h3{font-family:var(--head);font-weight:800;letter-spacing:-.035em;line-height:.98}
.gt{background:var(--sun);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero{background:var(--sun);color:#fff;position:relative;padding-bottom:clamp(90px,12vw,170px)}
.top{display:flex;justify-content:space-between;align-items:center;padding:22px 0;font:600 15px var(--head)}
.top nav{display:flex;gap:4px;background:#ffffff26;border-radius:99px;padding:5px}.top a{text-decoration:none;padding:8px 16px;border-radius:99px}.top nav a:hover{background:#fff;color:var(--p)}
.hg{display:grid;grid-template-columns:1.2fr .8fr;gap:clamp(24px,5vw,70px);align-items:center;padding-top:clamp(24px,5vw,60px)}
.hero h1{font-size:clamp(50px,8vw,116px)}.hero p{font-size:clamp(18px,1.6vw,21px);max-width:44ch;margin:22px 0 28px;opacity:.96}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}.chip{background:#ffffff2e;border:1px solid #ffffff55;border-radius:99px;padding:6px 14px;font:600 13.5px var(--head)}
.btn{display:inline-block;background:#fff;color:var(--p);font:800 16px var(--head);text-decoration:none;padding:15px 26px;border-radius:99px;box-shadow:0 14px 30px -12px #3b1470aa}.btn:hover{transform:translateY(-3px)}.btn.o{background:transparent;color:#fff;border:2px solid #fff;box-shadow:none;margin-left:8px}
.blob{position:relative}.blob img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:62% 38% 46% 54%/55% 48% 52% 45%;border:8px solid #ffffff66;box-shadow:0 40px 70px -30px #3b1470}
.blob::after{content:'';position:absolute;width:38%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c4,#fdba8c);right:-6%;top:-6%;box-shadow:0 0 60px #fdba8c;z-index:-1}
.wave{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:clamp(50px,8vw,120px);display:block}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:calc(-1*clamp(50px,7vw,90px));position:relative;z-index:2}
.stat{background:#fff;border-radius:28px;padding:24px;box-shadow:0 24px 44px -28px #5b2a9d88}.stat b{font:800 clamp(38px,4.6vw,62px)/1 var(--head);display:block}.stat span{font-size:14.5px;color:#5c4775}
section{padding:clamp(60px,9vw,120px) 0 0}
.k{display:inline-block;font:800 13px var(--head);letter-spacing:.12em;text-transform:uppercase;background:#f3e3ff;color:var(--p);padding:6px 14px;border-radius:99px;margin-bottom:14px}
.h2{font-size:clamp(38px,6vw,84px)}
.about{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5vw,70px);align-items:center;padding-top:clamp(50px,7vw,90px)}
.about .q{background:var(--sun);color:#fff;border-radius:40px 40px 40px 8px;padding:clamp(28px,4vw,50px);font:600 clamp(21px,2.3vw,30px)/1.25 var(--head);letter-spacing:-.02em;box-shadow:0 30px 60px -30px #a855f7}
.about p+p{margin-top:1em}
.path{position:relative;margin-top:40px}
.path::before{content:'';position:absolute;left:50%;top:0;bottom:0;width:6px;margin-left:-3px;border-radius:6px;background:var(--sun);background:linear-gradient(#5b2a9d,#a855f7,#f472b6,#fdba8c)}
.stop{position:relative;width:calc(50% - 44px);background:#fff;border-radius:28px;padding:26px 28px;box-shadow:0 24px 44px -28px #5b2a9d88;margin-bottom:22px}
.stop:nth-child(even){margin-left:auto}
.stop::after{content:'';position:absolute;top:30px;width:22px;height:22px;border-radius:50%;background:#fff;border:6px solid var(--v);right:-58px}
.stop:nth-child(even)::after{right:auto;left:-58px;border-color:var(--pink)}
.stop:first-child{background:var(--deep);color:#fff}.stop:first-child .o,.stop:first-child p{color:#e7d6ff}
.stop time{font:800 13px var(--head);letter-spacing:.1em;text-transform:uppercase;color:var(--pink)}
.stop b{font:800 clamp(21px,2.2vw,27px)/1.1 var(--head);letter-spacing:-.02em;display:block;margin:6px 0 4px}.stop .o{font-size:14.5px;font-weight:700;color:var(--p)}.stop p{font-size:15.5px;margin-top:8px;color:#4a3663}
.stop li{font-size:15px;padding:4px 0 4px 26px;position:relative}.stop li::before{content:'✿';position:absolute;left:0;color:var(--pink)}
.creds{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:20px}
.cr{border-radius:28px;padding:24px;background:#f3e3ff}.cr:nth-child(2){background:#ffe3ef}.cr:nth-child(3){background:#ffeede}.cr:nth-child(4){background:#ece2ff}
.cr h3{font-size:22px;margin-bottom:8px}.cr li{padding:7px 0;font-size:14.5px;line-height:1.45}.cr li b{display:block}
.pb{background:linear-gradient(180deg,#f6e9ff,#ffeef4 60%,var(--cream));margin-top:clamp(60px,9vw,120px);padding:clamp(60px,9vw,120px) 0 0;position:relative}
.pb .wave{top:-1px;bottom:auto;transform:rotate(180deg)}
.pgrid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-flow:dense;gap:22px;margin-top:34px}
.pj{background:#fff;border-radius:32px;overflow:hidden;box-shadow:0 24px 44px -28px #5b2a9d88;display:flex;flex-direction:column;transition:transform .3s}.pj:hover{transform:translateY(-6px) rotate(-.4deg)}
.pj:nth-child(4n+1){grid-column:span 2}
.pj .cover{display:block;position:relative;margin:10px 10px 0;border-radius:24px;overflow:hidden}.pj .cover img{width:100%;aspect-ratio:16/11;object-fit:cover}.pj:nth-child(4n+1) .cover img{aspect-ratio:16/8}
.pj .cover span{position:absolute;left:12px;top:12px;background:var(--sun);color:#fff;font:800 12.5px var(--head);padding:6px 12px;border-radius:99px}
.pj .in{padding:20px 24px 24px;display:flex;flex-direction:column;gap:8px;flex:1}.pj h3{font-size:clamp(24px,2.5vw,32px)}.pj .d{font-size:13.5px;font-weight:700;color:var(--v)}.pj p{font-size:15.5px;color:#4a3663}
.pj details{margin-top:auto;padding-top:8px}.pj summary{cursor:pointer;font:800 14.5px var(--head);color:var(--p)}.pj details li{font-size:15px;padding:4px 0 4px 26px;position:relative}.pj details li::before{content:'✿';position:absolute;left:0;color:var(--pink)}
.pgal{columns:4;column-gap:16px;margin-top:34px}.pgal a{display:block;break-inside:avoid;margin-bottom:16px;border-radius:26px;overflow:hidden;transition:transform .3s,border-radius .3s}.pgal a:nth-child(3n+1){border-radius:26px 26px 26px 80px}.pgal a:nth-child(4n+2){border-radius:80px 26px 26px 26px}.pgal a:hover{transform:scale(1.03)}.pgal img{width:100%}
.end{margin:clamp(60px,9vw,120px) 0 110px;background:var(--sun);color:#fff;border-radius:48px;text-align:center;padding:clamp(50px,8vw,110px) 24px;box-shadow:0 40px 80px -40px #a855f7}
.end h2{font-size:clamp(42px,7vw,100px)}.end p{max-width:54ch;margin:18px auto 30px;opacity:.96}
[data-rv]{opacity:0;transform:translateY(26px);transition:opacity .7s,transform .7s}[data-rv].in{opacity:1;transform:none}
@media(max-width:900px){.hg,.about{grid-template-columns:1fr}.blob{max-width:340px;margin:0 auto}.stats,.creds{grid-template-columns:1fr 1fr}.pgrid{grid-template-columns:1fr}.pj:nth-child(n){grid-column:auto}.pgal{columns:2}.top nav{display:none}.path::before{left:10px}.stop,.stop:nth-child(even){width:auto;margin-left:40px}.stop::after,.stop:nth-child(even)::after{left:-41px;right:auto}.btn.o{margin:10px 0 0}}
`;

const wave = (fill) => `<svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path fill="${fill}" d="M0 60c120-50 240-50 360 0s240 50 360 0 240-50 360 0 240 50 360 0v60H0z"/></svg>`;

exports.html = (C, h) => `
<header class="hero" id="intro"><div class="wrap">
  <div class="top"><span>${C.name}, ${C.suffix}</span><nav><a href="#intro">Intro</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#photos">Photos</a></nav></div>
  <div class="hg">
    <div><div class="chips"><span class="chip">${C.role}</span><span class="chip">${C.orgShort}</span></div>
      <h1>Education creates lasting change.</h1><p>${h.esc(C.intro)}</p>
      <a class="btn" href="#projects">See my projects</a><a class="btn o" href="${h.mail()}">Say hello</a></div>
    <div class="blob">${h.img('headshot', '', true)}</div>
  </div></div>${wave('#fff7f2')}
</header>
<div class="wrap">
  <div class="stats">${C.stats.map((s) => `<div class="stat"><b class="gt">${s[0]}</b><span>${h.esc(s[1])}</span></div>`).join('')}</div>
  <div class="about"><div class="q" data-rv>“${h.esc(C.quote)}”</div><div><span class="k">Introduction</span>${C.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}</div></div>

  <section id="experience"><span class="k">Experience</span><h2 class="h2">The path <span class="gt">so far.</span></h2>
    <div class="path">${C.experience.map((e) => `<div class="stop" data-rv><time>${e.dates}</time><b>${h.esc(e.role)}</b><span class="o">${h.esc(e.org)}</span><p>${h.esc(e.text)}</p>${e.points ? h.list(e.points) : ''}</div>`).join('')}</div>
    <div class="creds">
      <div class="cr"><h3>Education</h3><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b>${e.school}, ${e.year} · ${h.esc(e.note)}</li>`).join('')}</ul></div>
      <div class="cr"><h3>Honors</h3><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b>${h.esc(x[1])}</li>`).join('')}</ul></div>
      <div class="cr"><h3>Certifications</h3><ul>${C.training.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul></div>
      <div class="cr"><h3>Skills</h3><ul><li>${C.skills.join(' · ')}</li></ul></div>
    </div>
  </section>
</div>

<div class="pb" id="projects">${wave('#fff7f2')}<div class="wrap"><span class="k">Projects</span><h2 class="h2">Things I’ve <span class="gt">built.</span></h2>
  <div class="pgrid">${C.projects.map((p) => `<article class="pj" data-rv>
    ${h.album(p, 'cover', `<span>${p.images.length} photos</span>`)}
    <div class="in"><span class="d">${h.esc(p.tag)} · ${h.esc(p.date)}</span><h3>${h.esc(p.title)}</h3><p>${h.esc(p.summary)}</p>
    <details><summary>What I did</summary>${h.list(p.points)}</details></div></article>`).join('')}</div>
</div></div>

<div class="wrap">
  <section id="photos"><span class="k">Photo gallery</span><h2 class="h2">Moments that <span class="gt">mattered.</span></h2>
    <div class="pgal">${C.photos.map((id) => h.zoom(id, '', '', 'photos')).join('')}</div>
  </section>
  <footer class="end" id="contact"><h2>Let’s make something good.</h2><p>${h.esc(C.thanks)}</p>
    <a class="btn" href="${h.mail()}">${C.email}</a><a class="btn o" href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></footer>
</div>`;
