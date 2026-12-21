// 04 — Swiss Grid: strict typographic grid, white space, one electric violet.
exports.name = 'Swiss Grid';
exports.blurb = 'Strict and typographic. White space, hairlines, one electric violet, a tabular experience list and a numbered project grid.';
exports.mood = ['Minimal', 'Precise', 'Professional'];
exports.palette = ['#5b21e6', '#111014', '#ffffff', '#ece6ff', '#8a8792'];
exports.type = 'Inter Tight + JetBrains Mono';
exports.fonts = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap';

exports.css = `
:root{--v:#5b21e6;--ink:#111014;--g:#8a8792;--b:#3b3942;--line:#11101422;--tint:#ece6ff;--mono:'JetBrains Mono',ui-monospace,monospace}
body{background:#fff;color:var(--ink);font:400 16px/1.5 'Inter Tight',Helvetica,Arial,sans-serif}
.wrap{padding:0 clamp(16px,3vw,40px)}
.g12{display:grid;grid-template-columns:repeat(12,1fr);column-gap:clamp(12px,1.6vw,24px)}
.m{font:400 12px/1.4 var(--mono);text-transform:uppercase;letter-spacing:.04em}.m.v{color:var(--v)}.m.g{color:var(--g)}
.bar{padding:16px 0;border-bottom:1px solid var(--ink);align-items:center;position:sticky;top:0;background:#fffffff2;z-index:40}
.bar>*:nth-child(1){grid-column:1/5}.bar nav{grid-column:5/11;display:flex;gap:22px}.bar>*:nth-child(3){grid-column:11/13;text-align:right}
.bar a{text-decoration:none}.bar a:hover{color:var(--v)}
.name{font-weight:800;font-size:clamp(64px,15.2vw,250px);line-height:.82;letter-spacing:-.055em;text-transform:uppercase;padding:clamp(28px,4vw,56px) 0 clamp(14px,2vw,26px);margin-left:-.04em}
.name span{color:var(--v)}
.hero{border-top:1px solid var(--ink);padding:22px 0 clamp(46px,7vw,90px);row-gap:28px}
.hero .a{grid-column:1/4}.hero .b{grid-column:4/9}.hero .c{grid-column:9/13}
.hero .b p.l{font-weight:500;font-size:clamp(22px,2.5vw,34px);line-height:1.14;letter-spacing:-.02em}
.hero .b .two{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:28px;color:var(--b);font-size:15px}
.hero .a li{padding:7px 0;border-bottom:1px solid var(--line)}
.duo{background:var(--v)}.duo img{width:100%;aspect-ratio:4/5;object-fit:cover;filter:grayscale(1) contrast(1.08);mix-blend-mode:screen;display:block}
.duo:hover img{filter:none;mix-blend-mode:normal}
.nums{border-top:1px solid var(--ink);border-bottom:1px solid var(--ink)}
.nums div{grid-column:span 3;padding:18px 0 22px 14px;border-left:1px solid var(--line)}.nums div:first-child{border-left:0;padding-left:0}
.nums b{display:block;font-weight:700;font-size:clamp(44px,6.4vw,104px);line-height:.9;letter-spacing:-.05em}
section{display:block;padding:clamp(48px,7vw,104px) 0 0}
.head{border-top:1px solid var(--ink);padding-top:14px;margin-bottom:clamp(24px,4vw,52px)}
.head .m{grid-column:1/4}.head h2{grid-column:4/13;font-weight:700;font-size:clamp(34px,5.6vw,84px);line-height:.92;letter-spacing:-.045em}
.tab .l{grid-column:1/4}.tab .c{grid-column:4/13}
.tr{display:grid;grid-template-columns:150px 1.1fr 1.7fr;gap:18px;padding:18px 0;border-top:1px solid var(--line);font-size:15px;transition:background .2s}.tr:hover{background:linear-gradient(90deg,var(--tint),#fff 70%)}
.tr b{font-weight:700;font-size:19px;line-height:1.15;letter-spacing:-.02em;display:block;margin-bottom:4px}.tr .o{color:var(--b)}.tr .x{color:var(--b)}.tr time{font:400 12.5px var(--mono);padding-top:4px;color:var(--v)}
.tr .x li{padding:5px 0 5px 16px;position:relative;border-top:1px solid var(--line);font-size:14px}.tr .x ul{margin-top:8px}.tr .x li::before{content:'';position:absolute;left:0;top:13px;width:6px;height:6px;background:var(--v)}
.four{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(14px,2vw,28px);margin-top:44px;border-top:1px solid var(--ink);padding-top:14px}
.four h4{font:400 12px var(--mono);text-transform:uppercase;color:var(--v);margin:0 0 10px}.four li{padding:9px 0;border-top:1px solid var(--line);font-size:14.5px}.four li b{display:block;font-weight:600}.four li span{color:var(--b);font-size:13.5px}
.sk{display:flex;flex-wrap:wrap;gap:0 12px}.sk li{border:0!important;padding:3px 0!important}.sk li::after{content:' /';color:var(--v)}
.pgrid{display:grid;grid-template-columns:repeat(3,1fr);column-gap:clamp(12px,1.6vw,24px);row-gap:clamp(30px,4vw,56px)}
.pj{border-top:1px solid var(--ink);padding-top:10px}
.pj .hd{display:flex;justify-content:space-between;margin-bottom:10px}
.pj .cover{position:relative;display:block;background:var(--v)}.pj .cover img{width:100%;aspect-ratio:4/3;object-fit:cover;transition:filter .25s,mix-blend-mode .25s}
.pj .cover:hover img{filter:grayscale(1) contrast(1.1);mix-blend-mode:screen}
.pj h3{font-weight:700;font-size:clamp(24px,2.5vw,36px);line-height:.98;letter-spacing:-.035em;margin:14px 0 8px}
.pj p{font-size:15px;color:var(--b)}.pj ul{margin-top:10px}.pj li{font-size:14px;padding:5px 0 5px 16px;position:relative;border-top:1px solid var(--line)}.pj li::before{content:'';position:absolute;left:0;top:13px;width:6px;height:6px;background:var(--v)}
.sheet{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.sheet img{width:100%;aspect-ratio:1;object-fit:cover}
.sheet a{position:relative}.sheet a:hover::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 4px var(--v)}
.sheet a:nth-child(7n+1){grid-column:span 2;grid-row:span 2}
.foot{background:var(--v);color:#fff;margin-top:clamp(56px,8vw,120px);padding:clamp(30px,5vw,64px) 0 100px}
.foot h2{font-weight:800;font-size:clamp(48px,11vw,180px);line-height:.84;letter-spacing:-.055em;text-transform:uppercase}
.foot .g12{margin-top:36px;border-top:1px solid #ffffff66;padding-top:16px;row-gap:14px}.foot .g12>*{grid-column:span 4}.foot a{font-size:clamp(17px,1.6vw,22px);font-weight:500;text-underline-offset:4px}
[data-rv]{opacity:0;transition:opacity .7s}[data-rv].in{opacity:1}
@media(max-width:900px){.bar nav{display:none}.bar>*:nth-child(1){grid-column:1/9}.bar>*:nth-child(3){grid-column:9/13}
.hero .a,.hero .b,.hero .c,.head .m,.head h2,.tab .l,.tab .c{grid-column:1/-1}.hero .b .two{grid-template-columns:1fr}
.nums div{grid-column:span 6}.nums div:nth-child(3){border-left:0;padding-left:0}.nums div:nth-child(n+3){border-top:1px solid var(--line)}
.pgrid{grid-template-columns:1fr}.sheet{grid-template-columns:repeat(3,1fr)}.tr{grid-template-columns:1fr;gap:4px}.four{grid-template-columns:1fr 1fr}.foot .g12>*{grid-column:1/-1}.hero .c{max-width:360px}}
`;

exports.html = (C, h) => `
<div class="wrap">
  <header class="bar g12"><span class="m">${C.name}, ${C.suffix}</span><nav class="m"><a href="#intro">01 Introduction</a><a href="#experience">02 Experience</a><a href="#projects">03 Projects</a><a href="#photos">04 Photos</a></nav><a class="m v" href="#contact">Contact ↘</a></header>
  <h1 class="name" id="intro">Natalie<br>Tresco<span>.</span></h1>
  <div class="hero g12">
    <ul class="a m"><li class="v">(01) Introduction</li><li>${C.role}</li><li>${C.orgShort}</li><li>M.S. Criminal Justice Admin.</li><li>Niagara University ’25 ’26</li></ul>
    <div class="b"><p class="l">${h.esc(C.intro)}</p><div class="two"><p>${h.esc(C.about[0])}</p><p>“${h.esc(C.quote)}”</p></div></div>
    <div class="c"><div class="duo">${h.img('headshot', '', true)}</div></div>
  </div>
  <div class="nums g12">${C.stats.map((s) => `<div><b>${s[0]}</b><span class="m g">${h.esc(s[1])}</span></div>`).join('')}</div>

  <section id="experience">
    <div class="head g12"><span class="m v">(02) Experience<br><span class="g">Most recent first</span></span><h2>Experience.</h2></div>
    <div class="tab g12"><div class="l m g">${C.experience.length} roles<br>2022 — Present</div>
      <div class="c">${C.experience.map((e) => `<div class="tr" data-rv><time>${e.dates}</time><div><b>${h.esc(e.role)}</b><span class="o">${h.esc(e.org)}</span></div><div class="x">${h.esc(e.text)}${e.points ? h.list(e.points) : ''}</div></div>`).join('')}
        <div class="four">
          <div><h4>Education</h4><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b><span>${e.school}, ${e.year} — ${h.esc(e.note)}</span></li>`).join('')}</ul></div>
          <div><h4>Honors</h4><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b><span>${h.esc(x[1])}</span></li>`).join('')}</ul></div>
          <div><h4>Certifications</h4><ul>${C.training.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul></div>
          <div><h4>Skills</h4>${h.list(C.skills, 'sk')}</div>
        </div>
      </div></div>
  </section>

  <section id="projects">
    <div class="head g12"><span class="m v">(03) Projects<br><span class="g">Select a cover to open its album</span></span><h2>Projects, ${h.pad(1)}–${h.pad(C.projects.length)}.</h2></div>
    <div class="pgrid">${C.projects.map((p, i) => `<article class="pj" data-rv>
      <div class="hd m"><span class="v">${h.pad(i + 1)}</span><span class="g">${h.esc(p.date)}</span></div>
      ${h.album(p, 'cover')}
      <h3>${h.esc(p.title)}</h3><p class="m g" style="margin-bottom:8px">${h.esc(p.tag)} · ${p.images.length} images</p>
      <p>${h.esc(p.summary)}</p>${h.list(p.points.slice(0, 3))}
    </article>`).join('')}</div>
  </section>

  <section id="photos">
    <div class="head g12"><span class="m v">(04) Photo gallery<br><span class="g">${C.photos.length} frames</span></span><h2>Contact sheet.</h2></div>
    <div class="sheet">${C.photos.map((id) => h.zoom(id, '', '', 'photos')).join('')}</div>
  </section>
</div>
<footer class="foot" id="contact"><div class="wrap"><span class="m">Contact</span><h2>Say<br>hello.</h2>
  <div class="g12"><a href="${h.mail()}">${C.email}</a><a href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a><span class="m">Portfolio 2026</span></div></div></footer>`;
