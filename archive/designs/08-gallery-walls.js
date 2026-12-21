// 08 — Gallery Walls: a museum visit. Photo-first, quiet lilac walls, thin serif, placard-style captions.
exports.name = 'Gallery Walls';
exports.blurb = 'A museum visit, inspired by Living in Light. Photo-first rooms, quiet lilac walls, thin serif type and placard captions.';
exports.mood = ['Elegant', 'Photo-first', 'Quiet'];
exports.palette = ['#f4f0f8', '#c7b3e6', '#6b3fa0', '#2b1b3d', '#b08d57'];
exports.type = 'Cormorant Garamond + Jost';
exports.fonts = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap';

exports.css = `
:root{--wall:#f4f0f8;--ink:#2b1b3d;--v:#6b3fa0;--lil:#c7b3e6;--brass:#b08d57;--line:#2b1b3d26;--serif:'Cormorant Garamond',Georgia,serif}
body{background:var(--wall);color:var(--ink);font:300 16.5px/1.7 Jost,system-ui,sans-serif}
.wrap{max-width:1360px;margin:0 auto;padding:0 clamp(20px,5vw,72px)}
.top{display:flex;justify-content:space-between;align-items:center;padding:26px 0;font-size:12.5px;letter-spacing:.24em;text-transform:uppercase}
.top b{font:400 24px/1 var(--serif);letter-spacing:.04em;text-transform:none}.top nav{display:flex;gap:30px}.top a{text-decoration:none;padding-bottom:3px;border-bottom:1px solid transparent}.top a:hover{border-color:var(--v);color:var(--v)}
.lbl{font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:var(--v);font-weight:400}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:clamp(30px,6vw,100px);align-items:center;padding:clamp(20px,4vw,60px) 0 clamp(60px,9vw,130px)}
.hero h1{font:300 clamp(60px,9vw,150px)/.9 var(--serif);letter-spacing:-.02em;margin:22px 0 28px}.hero h1 em{color:var(--v);font-weight:300}
.hero p{font-size:19px;max-width:42ch}
.frame{background:#fff;padding:clamp(14px,2vw,26px);box-shadow:0 1px 0 #fff inset,0 40px 70px -40px #2b1b3d77,0 0 0 1px var(--line)}
.frame img{width:100%;aspect-ratio:4/5;object-fit:cover}
.plq{display:inline-block;background:#fff;border:1px solid var(--line);padding:12px 16px;margin-top:18px;font-size:13px;line-height:1.5;box-shadow:0 6px 14px -8px #2b1b3d55}.plq b{display:block;font:500 19px/1.2 var(--serif)}
.state{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:clamp(50px,8vw,110px) 0;text-align:center}
.state blockquote{font:italic 300 clamp(28px,3.6vw,52px)/1.25 var(--serif);max-width:26ch;max-width:min(1000px,100%);margin:0 auto}
.state p{margin-top:26px}
.wt{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(20px,4vw,60px);padding:clamp(40px,6vw,80px) 0 0;text-align:left}.wt p{font-size:16px}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:clamp(40px,6vw,80px)}.nums b{font:300 clamp(46px,5.4vw,82px)/1 var(--serif);color:var(--v);display:block}.nums span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}
section{padding:clamp(70px,10vw,150px) 0 0}
.rh{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:end;margin-bottom:clamp(30px,5vw,60px)}.rh h2{font:300 clamp(46px,6.6vw,104px)/.92 var(--serif);letter-spacing:-.02em}.rh p{justify-self:end;text-align:right;max-width:34ch;font-size:15px}
.xp{max-width:980px;margin:0 auto}
.job{display:grid;grid-template-columns:170px 1fr;gap:30px;padding:30px 0;border-top:1px solid var(--line)}
.job time{font:italic 300 22px/1.2 var(--serif);color:var(--v)}.job b{font:400 clamp(24px,2.6vw,34px)/1.1 var(--serif);display:block}.job i{font-style:normal;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;display:block;margin:8px 0 10px}
.job li{padding:3px 0 3px 22px;position:relative}.job li::before{content:'—';position:absolute;left:0;color:var(--brass)}
.creds{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(18px,3vw,40px);margin-top:20px;border-top:1px solid var(--ink);padding-top:26px}
.creds h3{font:400 12px/1 Jost;letter-spacing:.24em;text-transform:uppercase;color:var(--v);margin-bottom:10px}.creds li{padding:8px 0;font-size:14.5px;line-height:1.5}.creds li b{display:block;font:500 19px/1.2 var(--serif)}
.room{padding:clamp(34px,5vw,70px) 0;border-top:1px solid var(--line)}
.room .hd{display:grid;grid-template-columns:90px 1.1fr 1fr;gap:clamp(16px,3vw,50px);align-items:start;margin-bottom:26px}
.room .no{font:300 15px/1 Jost;letter-spacing:.2em;color:var(--brass);padding-top:14px}
.room h3{font:400 clamp(32px,4vw,58px)/1 var(--serif);letter-spacing:-.01em}.room .m{font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;margin-top:10px;color:var(--v)}
.room .tx p{font-size:16px}.room details{margin-top:8px}.room summary{cursor:pointer;font-size:12.5px;letter-spacing:.2em;text-transform:uppercase}.room details li{padding:3px 0 3px 22px;position:relative;font-size:15px}.room details li::before{content:'—';position:absolute;left:0;color:var(--brass)}
.strip{display:flex;gap:16px;overflow-x:auto;padding:8px clamp(20px,5vw,72px) 22px;scroll-snap-type:x proximity;scrollbar-width:thin;scrollbar-color:var(--lil) transparent}
.strip a{flex:0 0 auto;scroll-snap-align:start;background:#fff;padding:10px;box-shadow:0 26px 40px -30px #2b1b3d99,0 0 0 1px var(--line)}.strip img{height:clamp(220px,30vw,380px);width:auto;max-width:none}
.salon{columns:4;column-gap:20px}.salon a{display:block;break-inside:avoid;margin-bottom:20px;background:#fff;padding:9px;box-shadow:0 22px 34px -26px #2b1b3d99,0 0 0 1px var(--line);transition:transform .3s}.salon a:hover{transform:translateY(-5px)}.salon img{width:100%}
.exit{text-align:center;padding:clamp(80px,12vw,170px) 0 130px}.exit h2{font:300 clamp(50px,8vw,120px)/.95 var(--serif)}.exit h2 em{color:var(--v)}
.exit .l{display:flex;justify-content:center;gap:34px;flex-wrap:wrap;margin-top:34px;font-size:13px;letter-spacing:.2em;text-transform:uppercase}.exit a{text-decoration:none;border-bottom:1px solid var(--ink);padding-bottom:4px}.exit a:hover{color:var(--v);border-color:var(--v)}
.exit p{font:italic 300 19px/1.5 var(--serif);max-width:52ch;margin:44px auto 0}
[data-rv]{opacity:0;transform:translateY(20px);transition:opacity 1.1s,transform 1.1s}[data-rv].in{opacity:1;transform:none}
@media(max-width:900px){.hero,.wt,.rh{grid-template-columns:1fr}.rh p{justify-self:start;text-align:left}.nums,.creds{grid-template-columns:1fr 1fr}.job{grid-template-columns:1fr;gap:6px}.room .hd{grid-template-columns:1fr}.salon{columns:2}.top nav{display:none}}
`;

exports.html = (C, h) => `
<div class="wrap" id="intro">
  <header class="top"><b>${C.name}</b><nav><a href="#intro">Introduction</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#photos">Photographs</a></nav><span>2026</span></header>
  <div class="hero">
    <div><span class="lbl">${C.role} · ${C.suffix}</span><h1>The art of <em>prevention.</em></h1><p>${h.esc(C.intro)}</p></div>
    <figure><div class="frame">${h.img('headshot', '', true)}</div><figcaption class="plq"><b>${C.name}, ${C.suffix}</b>${C.role}<br>${C.org}</figcaption></figure>
  </div>
  <div class="state"><span class="lbl">Statement</span><br><br><blockquote data-rv>“${h.esc(C.quote)}”</blockquote>
    <div class="wt">${C.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}</div>
    <div class="nums">${C.stats.map((s) => `<div><b>${s[0]}</b><span>${h.esc(s[1])}</span></div>`).join('')}</div></div>

  <section id="experience"><div class="rh"><h2>Experience</h2><p>A chronology, most recent first.</p></div>
    <div class="xp">${C.experience.map((e) => `<div class="job" data-rv><time>${e.dates}</time><div><b>${h.esc(e.role)}</b><i>${h.esc(e.org)}</i><p>${h.esc(e.text)}</p>${e.points ? h.list(e.points) : ''}</div></div>`).join('')}</div>
    <div class="creds">
      <div><h3>Education</h3><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b>${e.school}, ${e.year}<br>${h.esc(e.note)}</li>`).join('')}</ul></div>
      <div><h3>Honors</h3><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b>${h.esc(x[1])}</li>`).join('')}</ul></div>
      <div><h3>Certifications</h3><ul>${C.training.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul></div>
      <div><h3>Skills</h3><ul><li>${C.skills.join(' · ')}</li></ul></div>
    </div>
  </section>

  <section id="projects"><div class="rh"><h2>Projects</h2><p>${C.projects.length} rooms. Scroll each wall sideways; select any work to view it larger.</p></div></section>
</div>
${C.projects.map((p, i) => `<article class="room" data-rv>
  <div class="wrap"><div class="hd"><span class="no">ROOM ${h.pad(i + 1)}</span>
    <div><h3>${h.esc(p.title)}</h3><p class="m">${h.esc(p.tag)} · ${h.esc(p.date)}</p></div>
    <div class="tx"><p>${h.esc(p.summary)}</p><details><summary>Role</summary>${h.list(p.points)}</details></div></div></div>
  <div class="strip" tabindex="0" aria-label="${h.esc(p.title)} images">${p.images.map((id) => h.zoom(id, '', '', p.id)).join('')}</div>
</article>`).join('')}
<div class="wrap">
  <section id="photos"><div class="rh"><h2>Photographs</h2><p>A salon hang of moments from the work.</p></div>
    <div class="salon">${C.photos.map((id) => h.zoom(id, '', '', 'photos')).join('')}</div>
  </section>
  <footer class="exit" id="contact"><span class="lbl">Exit through the inbox</span><h2>Thank you for <em>visiting.</em></h2>
    <div class="l"><a href="${h.mail()}">${C.email}</a><a href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn</a></div>
    <p>${h.esc(C.thanks)}</p></footer>
</div>`;
