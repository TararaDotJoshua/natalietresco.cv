// 02 — Lavender Bento: soft, rounded, friendly. Everything lives in cards on a lavender field.
exports.name = 'Lavender Bento';
exports.blurb = 'Soft and approachable. Rounded cards on a lavender field, a bento-box introduction and tap-to-open project cards.';
exports.mood = ['Warm', 'Friendly', 'Modern'];
exports.palette = ['#7c4ddb', '#cdb4f6', '#f3ecfd', '#ffd9ec', '#2a1547'];
exports.type = 'Outfit + DM Sans';
exports.fonts = 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap';

exports.css = `
:root{--bg:#f3ecfd;--card:#fff;--ink:#2a1547;--soft:#5d4a78;--purple:#7c4ddb;--lav:#cdb4f6;--lav2:#e6d9fb;--pink:#ffd9ec;--butter:#fff1c2;--r:28px;--head:'Outfit',system-ui,sans-serif}
body{background:var(--bg);color:var(--ink);font:400 16.5px/1.6 'DM Sans',system-ui,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:0 clamp(14px,3vw,32px)}
.nav{position:sticky;top:12px;z-index:50;display:flex;justify-content:center;padding-top:14px}
.nav div{display:flex;gap:4px;background:#ffffffd9;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);padding:6px;border-radius:99px;box-shadow:0 6px 24px -10px #7c4ddb66;font:500 14.5px var(--head)}
.nav a{text-decoration:none;padding:8px 16px;border-radius:99px}.nav a:hover{background:var(--lav2)}.nav a.cta{background:var(--purple);color:#fff}
h1,h2,h3{font-family:var(--head);letter-spacing:-.02em;line-height:1.05}
.card{background:var(--card);border-radius:var(--r);padding:clamp(22px,2.6vw,34px);box-shadow:0 1px 0 #7c4ddb14,0 18px 40px -28px #7c4ddb80}
.bento{display:grid;grid-template-columns:repeat(12,1fr);gap:16px;margin-top:26px}
.b-hello{grid-column:span 7;background:linear-gradient(150deg,#fff 30%,#efe4fd);display:flex;flex-direction:column;justify-content:space-between;gap:40px;min-height:420px}
.b-hello h1{font-size:clamp(40px,5.6vw,76px);font-weight:600}.b-hello h1 span{color:var(--purple)}
.b-hello p{font-size:clamp(17px,1.5vw,20px);color:var(--soft);max-width:46ch;margin-top:18px}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chip{display:inline-flex;align-items:center;gap:7px;font:500 13.5px var(--head);background:var(--lav2);padding:7px 13px;border-radius:99px}
.chip.dot::before{content:'';width:8px;height:8px;border-radius:50%;background:#3fbf7f;box-shadow:0 0 0 4px #3fbf7f33}
.b-pic{grid-column:span 5;padding:0;overflow:hidden;position:relative;background:var(--lav)}
.b-pic img{width:100%;height:100%;object-fit:cover;min-height:420px}
.b-pic .tag{position:absolute;left:16px;bottom:16px;background:#fff;border-radius:18px;padding:10px 16px;font:500 14px var(--head)}
.b-stat{grid-column:span 3}.b-stat b{font:600 clamp(36px,4vw,54px)/1 var(--head);color:var(--purple);display:block}.b-stat span{font-size:14.5px;color:var(--soft)}
.b-stat.s1{background:var(--butter)}.b-stat.s2{background:var(--lav2)}.b-stat.s3{background:var(--pink)}
.b-quote{grid-column:span 6;background:var(--purple);color:#fff;font:500 clamp(20px,2.1vw,27px)/1.3 var(--head);display:flex;align-items:center}
.b-about{grid-column:span 6}.b-about p{color:var(--soft);margin-top:12px;font-size:15.5px}
.lbl{font:600 12.5px var(--head);letter-spacing:.14em;text-transform:uppercase;color:var(--purple)}
section{padding-top:clamp(52px,7vw,96px)}
.sh{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:22px;padding:0 6px}.sh h2{font-size:clamp(30px,4vw,48px);font-weight:600}.sh p{color:var(--soft);max-width:40ch;font-size:15.5px}
.ticks li{padding:7px 0 7px 32px;position:relative;font-size:15px}.ticks li::before{content:'✓';position:absolute;left:0;top:8px;width:22px;height:22px;border-radius:50%;background:var(--lav2);color:var(--purple);font:700 12px/22px var(--head);text-align:center}
.xp{display:grid;grid-template-columns:1.45fr 1fr;gap:16px;align-items:start}
.jobs{display:grid;gap:12px}.job{display:grid;grid-template-columns:168px 1fr;gap:18px;padding:22px 26px}
.job .y{font:600 13px var(--head);color:var(--purple);background:var(--lav2);border-radius:99px;padding:6px 10px;text-align:center;align-self:start;justify-self:start;white-space:nowrap}
.job b{font:600 19px/1.25 var(--head);display:block}.job i{font-style:normal;font-size:14px;color:var(--soft)}.job p{font-size:15px;color:var(--soft);margin-top:6px}
.job:first-child{background:linear-gradient(150deg,#fff 40%,#efe4fd)}.job:first-child .y{background:var(--purple);color:#fff}
.stack{display:grid;gap:12px}.stack li{padding:10px 0;border-top:1px solid #7c4ddb22;font-size:15px}.stack li:first-child{border-top:0}.stack li b{display:block;font-family:var(--head);font-weight:600}.stack li span{color:var(--soft);font-size:14px}
.skills{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.skills li{background:#fff;border-radius:99px;padding:6px 13px;font-size:14px;font-weight:500}
.projects{display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
.proj{grid-column:span 2;padding:0;overflow:hidden;display:flex;flex-direction:column;transition:transform .25s}.proj:hover{transform:translateY(-4px)}
.proj:nth-child(5n+1),.proj:nth-child(5n+2){grid-column:span 3}
.proj .cover{position:relative}.proj .cover img{width:100%;aspect-ratio:16/10;object-fit:cover}
.proj .cover .n{position:absolute;right:12px;top:12px;background:#fff;border-radius:99px;font:600 12.5px var(--head);padding:5px 11px}
.proj .in{padding:20px 22px 22px;display:flex;flex-direction:column;gap:10px;flex:1}
.proj h3{font-size:23px;font-weight:600}.proj .d{font-size:13.5px;color:var(--soft)}.proj p{font-size:15px;color:var(--soft)}
.proj details{margin-top:auto;border-top:1px dashed var(--lav);padding-top:12px}.proj summary{cursor:pointer;font:600 14px var(--head);color:var(--purple);list-style:none}.proj summary::-webkit-details-marker{display:none}.proj summary::after{content:' +'}.proj details[open] summary::after{content:' –'}
.pg{columns:4;column-gap:14px}.pg a{display:block;break-inside:avoid;margin-bottom:14px;border-radius:22px;overflow:hidden;transition:transform .25s}.pg a:hover{transform:scale(1.025) rotate(-.6deg)}.pg img{width:100%}
.contact{margin:clamp(52px,7vw,96px) 0 100px;background:linear-gradient(135deg,#7c4ddb,#a77cf0 60%,#e9a8d4);color:#fff;text-align:center;padding:clamp(44px,7vw,90px) 24px}
.contact h2{font-size:clamp(34px,5vw,64px);font-weight:600}.contact p{max-width:52ch;margin:14px auto 26px;opacity:.95}
.btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.btn{background:#fff;color:var(--ink);text-decoration:none;font:600 16px var(--head);padding:14px 24px;border-radius:99px}.btn.o{background:#ffffff26;color:#fff}.btn:hover{transform:translateY(-2px)}
[data-rv]{opacity:0;transform:translateY(16px) scale(.985);transition:opacity .6s,transform .6s}[data-rv].in{opacity:1;transform:none}
@media(max-width:900px){.b-hello,.b-pic,.b-quote,.b-about{grid-column:1/-1}.b-stat{grid-column:span 6}.xp{grid-template-columns:1fr}.proj,.proj:nth-child(n){grid-column:1/-1}.pg{columns:2}.nav a{padding:8px 11px;font-size:13px}.sh{flex-direction:column;align-items:start}.job{grid-template-columns:1fr;gap:8px}.job .y{justify-self:start}}
`;

exports.html = (C, h) => `
<div class="wrap">
  <nav class="nav"><div><a href="#intro">Intro</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#photos">Photos</a><a class="cta" href="#contact">Say hi</a></div></nav>
  <div class="bento" id="intro">
    <div class="card b-hello">
      <div class="chips"><span class="chip dot">${C.role}</span><span class="chip">M.S. Criminal Justice Administration</span></div>
      <div><h1>Hi, I’m <span>Natalie.</span></h1><p>${h.esc(C.intro)}</p></div>
    </div>
    <div class="card b-pic">${h.img('headshot', '', true)}<span class="tag">${C.name}, ${C.suffix}</span></div>
    ${C.stats.map((s, i) => `<div class="card b-stat s${i}"><b>${s[0]}</b><span>${h.esc(s[1])}</span></div>`).join('')}
    <div class="card b-quote"><p>“${h.esc(C.quote)}”</p></div>
    <div class="card b-about"><span class="lbl">The short version</span>${C.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}</div>
  </div>

  <section id="experience">
    <div class="sh"><h2>Experience</h2><p>Where I’ve worked, most recent first.</p></div>
    <div class="xp">
      <div class="jobs">${C.experience.map((e) => `<div class="card job" data-rv><span class="y">${e.dates}</span><div><b>${h.esc(e.role)}</b><i>${h.esc(e.org)}</i><p>${h.esc(e.text)}</p>${e.points ? h.list(e.points, 'ticks') : ''}</div></div>`).join('')}</div>
      <div class="stack">
        <div class="card"><span class="lbl">Education</span><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b><span>${e.school}, ${e.year} · ${h.esc(e.note)}</span></li>`).join('')}</ul></div>
        <div class="card" style="background:var(--butter)"><span class="lbl">Honors</span><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b><span>${h.esc(x[1])}</span></li>`).join('')}</ul></div>
        <div class="card"><span class="lbl">Certifications</span><ul>${C.training.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul></div>
        <div class="card" style="background:var(--pink)"><span class="lbl">Skills</span>${h.list(C.skills, 'skills')}</div>
      </div>
    </div>
  </section>

  <section id="projects">
    <div class="sh"><h2>Projects</h2><p>Programs, campaigns and designs. Tap a cover to flip through its photos.</p></div>
    <div class="projects">
      ${C.projects.map((p) => `<article class="card proj" data-rv>
        ${h.album(p, 'cover', `<span class="n">${p.images.length} photos</span>`)}
        <div class="in"><div class="chips"><span class="chip">${h.esc(p.tag)}</span></div><h3>${h.esc(p.title)}</h3><span class="d">${h.esc(p.date)} · ${h.esc(p.place)}</span><p>${h.esc(p.summary)}</p>
        <details><summary>What I did</summary>${h.list(p.points, 'ticks')}</details></div>
      </article>`).join('')}
    </div>
  </section>

  <section id="photos">
    <div class="sh"><h2>Photo gallery</h2><p>Moments from the tables, events and people behind the work.</p></div>
    <div class="pg">${C.photos.map((id) => h.zoom(id, '', '', 'photos')).join('')}</div>
  </section>

  <div class="card contact" id="contact">
    <h2>Let’s talk prevention.</h2>
    <p>Workshops, partnerships, or just a conversation about building safer communities — I’d love to hear from you.</p>
    <div class="btns"><a class="btn" href="${h.mail()}">${C.email}</a><a class="btn o" href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div>
  </div>
</div>`;
