// 07 — Dossier: a fixed sidebar with portrait and navigation; calm, hiring-manager-friendly reading column.
exports.name = 'Dossier';
exports.blurb = 'The hiring-manager favorite. A fixed sidebar with portrait and contact, and a calm, scannable reading column in grape and stone.';
exports.mood = ['Professional', 'Scannable', 'Calm'];
exports.palette = ['#4c2a85', '#7b5cc4', '#ede8f5', '#f7f5f2', '#211a2c'];
exports.type = 'Newsreader + IBM Plex Sans';
exports.fonts = 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=IBM+Plex+Sans:wght@400;500;600&display=swap';

exports.css = `
:root{--grape:#4c2a85;--v:#7b5cc4;--tint:#ede8f5;--stone:#f7f5f2;--ink:#211a2c;--mut:#6a6275;--line:#211a2c1c;--serif:'Newsreader',Georgia,serif}
body{background:var(--stone);color:var(--ink);font:400 16px/1.65 'IBM Plex Sans',system-ui,sans-serif}
.layout{display:grid;grid-template-columns:340px 1fr;min-height:100vh}
aside{background:var(--grape);color:#fff;position:sticky;top:0;height:100vh;padding:34px 30px;display:flex;flex-direction:column;gap:22px;overflow:auto}
aside .ph{width:132px;height:132px;border-radius:50%;overflow:hidden;border:3px solid #ffffff55}aside .ph img{width:100%;height:100%;object-fit:cover;object-position:50% 20%}
aside h1{font:500 38px/1.02 var(--serif);letter-spacing:-.015em}aside h1 small{font-size:.5em;opacity:.75;font-weight:400}
aside .r{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#d9ccf5}
aside nav{display:grid;gap:2px;margin-top:6px;counter-reset:n}
aside nav a{counter-increment:n;text-decoration:none;display:flex;gap:14px;align-items:baseline;padding:10px 12px;border-radius:8px;font:400 21px/1.1 var(--serif);margin:0 -12px}
aside nav a::before{content:'0' counter(n);font:500 11px 'IBM Plex Sans';letter-spacing:.12em;opacity:.6}
aside nav a:hover{background:#ffffff1c}
aside .ct{margin-top:auto;display:grid;gap:8px;font-size:14.5px;padding-top:18px;border-top:1px solid #ffffff33}aside .ct a{text-underline-offset:3px;word-break:break-word}
aside .ct span{font-size:11px;letter-spacing:.16em;text-transform:uppercase;opacity:.65}
main{padding:clamp(28px,5vw,72px) clamp(20px,5vw,80px) 120px;max-width:1040px}
section{padding-bottom:clamp(54px,7vw,92px)}
.k{font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--v);font-weight:600;display:flex;align-items:center;gap:12px;margin-bottom:16px}.k::after{content:'';flex:1;height:1px;background:var(--line)}
h2{font:500 clamp(32px,3.6vw,48px)/1.08 var(--serif);letter-spacing:-.02em;color:var(--grape);margin-bottom:18px}
.lede{font:400 clamp(21px,2.1vw,27px)/1.4 var(--serif)}
.bio{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:26px;color:#3d3549}
.facts{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-top:30px}
.facts div{background:#fff;padding:18px 16px}.facts b{font:500 34px/1 var(--serif);color:var(--grape);display:block}.facts span{font-size:13px;color:var(--mut)}
blockquote{margin-top:30px;border-left:3px solid var(--v);padding:6px 0 6px 22px;font:italic 400 20px/1.5 var(--serif);color:#3d3549}
.job{display:grid;grid-template-columns:128px 1fr;gap:22px;padding:22px 0;border-top:1px solid var(--line)}.job:first-of-type{border-top:0;padding-top:4px}
.job time{font-size:13px;font-weight:600;color:var(--v);letter-spacing:.04em;padding-top:5px}
.job b{font:500 22px/1.2 var(--serif);display:block;color:var(--ink)}.job i{font-style:normal;font-size:14.5px;color:var(--mut)}.job p{margin-top:8px;font-size:15.5px;color:#3d3549}
.job li{font-size:15px;padding:4px 0 4px 18px;position:relative;color:#3d3549}.job li::before{content:'';position:absolute;left:2px;top:14px;width:6px;height:1.5px;background:var(--v)}
.job.cur{background:#fff;border:1px solid var(--line);border-left:3px solid var(--grape);padding:22px;margin-bottom:8px}.job.cur+.job{border-top:0}
.creds{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:26px}
.box{background:#fff;border:1px solid var(--line);padding:22px}.box h3{font:600 11.5px 'IBM Plex Sans';letter-spacing:.2em;text-transform:uppercase;color:var(--v);margin-bottom:8px}
.box li{padding:9px 0;border-top:1px solid var(--line);font-size:14.5px}.box li:first-child{border-top:0}.box li b{display:block;font:500 17px/1.25 var(--serif)}.box li span{color:var(--mut);font-size:13.5px}
.tags{display:flex;flex-wrap:wrap;gap:6px}.tags li{border:0!important;background:var(--tint);padding:4px 10px!important;border-radius:4px;font-size:13.5px}
.pg{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.pj{background:#fff;border:1px solid var(--line);display:flex;flex-direction:column;transition:box-shadow .2s,transform .2s}.pj:hover{box-shadow:0 14px 34px -18px #4c2a8588;transform:translateY(-2px)}
.pj .cover{display:block;position:relative}.pj .cover img{width:100%;aspect-ratio:16/10;object-fit:cover}
.pj .cover span{position:absolute;right:10px;bottom:10px;background:#211a2cd9;color:#fff;font-size:12px;padding:4px 9px;border-radius:4px}
.pj .in{padding:18px 20px 20px}.pj .t{font-size:11.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--v);font-weight:600}
.pj h3{font:500 25px/1.15 var(--serif);margin:6px 0 2px;color:var(--grape)}.pj .d{font-size:13.5px;color:var(--mut)}.pj p{font-size:15px;margin-top:8px;color:#3d3549}
.pj details{margin-top:10px;border-top:1px solid var(--line);padding-top:10px}.pj summary{cursor:pointer;font-size:13.5px;font-weight:600;color:var(--grape)}.pj details li{font-size:14.5px;padding:4px 0 4px 18px;position:relative}.pj details li::before{content:'';position:absolute;left:2px;top:14px;width:6px;height:1.5px;background:var(--v)}
.ph-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.ph-grid a{overflow:hidden;background:var(--tint)}.ph-grid img{width:100%;aspect-ratio:1;object-fit:cover;transition:transform .4s}.ph-grid a:hover img{transform:scale(1.05)}
.ph-grid a:nth-child(10n+1),.ph-grid a:nth-child(10n+7){grid-column:span 2;grid-row:span 2}
.fin{border-top:1px solid var(--line);padding-top:26px;font:italic 400 17px/1.5 var(--serif);color:var(--mut)}
[data-rv]{opacity:0;transition:opacity .7s}[data-rv].in{opacity:1}
@media(max-width:980px){.layout{grid-template-columns:1fr}aside{position:relative;height:auto;flex-direction:row;flex-wrap:wrap;align-items:center}aside nav{display:flex;flex-wrap:wrap;width:100%}aside nav a{margin:0}aside .ct{margin-top:0;width:100%}.bio,.creds,.pg{grid-template-columns:1fr}.facts{grid-template-columns:1fr 1fr}.ph-grid{grid-template-columns:repeat(2,1fr)}.job{grid-template-columns:1fr;gap:2px}}
@media print{aside{position:static;height:auto}.layout{grid-template-columns:240px 1fr}}
`;

exports.html = (C, h) => `
<div class="layout">
  <aside>
    <div class="ph">${h.img('headshot', '', true)}</div>
    <div><h1>${C.first}<br>${C.last}<small>, ${C.suffix}</small></h1></div>
    <p class="r">${C.role}</p>
    <nav aria-label="Sections"><a href="#intro">Introduction</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#photos">Photo gallery</a></nav>
    <div class="ct"><span>Contact</span><a href="${h.mail()}">${C.email}</a><a href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn profile ↗</a></div>
  </aside>
  <main>
    <section id="intro"><p class="k">01 · Introduction</p>
      <h2>Education has the power to create lasting change.</h2>
      <p class="lede">${h.esc(C.intro)}</p>
      <div class="facts">${C.stats.map((s) => `<div><b>${s[0]}</b><span>${h.esc(s[1])}</span></div>`).join('')}</div>
      <div class="bio"><p>${h.esc(C.about[0])}</p><p>${h.esc(C.about[1])}</p></div>
      <blockquote>“${h.esc(C.quote)}”</blockquote>
    </section>

    <section id="experience"><p class="k">02 · Experience</p><h2>Experience</h2>
      ${C.experience.map((e, i) => `<div class="job${i === 0 ? ' cur' : ''}"><time>${e.dates}</time><div><b>${h.esc(e.role)}</b><i>${h.esc(e.org)}</i><p>${h.esc(e.text)}</p>${e.points ? h.list(e.points) : ''}</div></div>`).join('')}
      <div class="creds">
        <div class="box"><h3>Education</h3><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b><span>${e.school}, ${e.year} · ${h.esc(e.note)}</span></li>`).join('')}</ul></div>
        <div class="box"><h3>Honors</h3><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b><span>${h.esc(x[1])}</span></li>`).join('')}</ul></div>
        <div class="box"><h3>Certifications</h3><ul>${C.training.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul></div>
        <div class="box"><h3>Skills</h3>${h.list(C.skills, 'tags')}</div>
      </div>
    </section>

    <section id="projects"><p class="k">03 · Projects</p><h2>Projects</h2>
      <div class="pg">${C.projects.map((p) => `<article class="pj" data-rv>
        ${h.album(p, 'cover', `<span>${p.images.length} images</span>`)}
        <div class="in"><span class="t">${h.esc(p.tag)}</span><h3>${h.esc(p.title)}</h3><span class="d">${h.esc(p.date)} · ${h.esc(p.place)}</span><p>${h.esc(p.summary)}</p>
        <details><summary>Responsibilities</summary>${h.list(p.points)}</details></div></article>`).join('')}</div>
    </section>

    <section id="photos"><p class="k">04 · Photo gallery</p><h2>Photo gallery</h2>
      <div class="ph-grid">${C.photos.map((id) => h.zoom(id, '', '', 'photos')).join('')}</div>
    </section>
    <p class="fin">${h.esc(C.thanks)}</p>
  </main>
</div>`;
