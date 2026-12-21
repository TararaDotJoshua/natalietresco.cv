// 03 — Midnight Violet: dark aubergine, glowing violet gradients, glass cards, a side-scrolling project reel.
exports.name = 'Midnight Violet';
exports.blurb = 'Dark mode with a glow. Aubergine black, luminous violet gradients, a glowing timeline and a side-scrolling reel of projects.';
exports.mood = ['Bold', 'Cinematic', 'Tech-forward'];
exports.palette = ['#0f0718', '#2a1147', '#8b5cf6', '#d8b4fe', '#f5edff'];
exports.type = 'Sora + Inter';
exports.fonts = 'https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=Inter:wght@400;500;600&display=swap';

exports.css = `
:root{--bg:#0f0718;--line:#ffffff1a;--txt:#efe6fb;--dim:#b7a6cf;--v:#8b5cf6;--v2:#d8b4fe;--head:'Sora',system-ui,sans-serif}
body{background:var(--bg);color:var(--txt);font:400 16.5px/1.65 Inter,system-ui,sans-serif;overflow-x:hidden}
.wrap{max-width:1220px;margin:0 auto;padding:0 clamp(18px,4vw,44px)}
h1,h2,h3{font-family:var(--head);letter-spacing:-.03em;line-height:1.02}
.grad{background:linear-gradient(100deg,#d8b4fe,#8b5cf6 45%,#f0abfc);-webkit-background-clip:text;background-clip:text;color:transparent}
.top{display:flex;justify-content:space-between;align-items:center;padding:24px 0;font:500 14px var(--head);position:relative;z-index:2}
.top .logo{display:flex;align-items:center;gap:10px}.top .logo i{width:30px;height:30px;border-radius:10px;background:linear-gradient(135deg,#8b5cf6,#f0abfc);display:grid;place-items:center;font-style:normal;font-weight:700;color:#12071f;font-size:13px}
.top nav{display:flex;gap:6px}.top nav a{text-decoration:none;color:var(--dim);padding:8px 14px;border-radius:99px;border:1px solid transparent}.top nav a:hover{color:#fff;border-color:var(--line)}
.hero{position:relative;padding:clamp(40px,7vw,90px) 0;display:grid;grid-template-columns:1.25fr .75fr;gap:clamp(24px,5vw,70px);align-items:center}
.orb{position:absolute;border-radius:50%;filter:blur(90px);opacity:.55;pointer-events:none;z-index:0}
.orb.a{width:520px;height:520px;background:#6d28d9;top:-180px;right:-120px}.orb.b{width:380px;height:380px;background:#c026d3;bottom:-160px;left:-140px;opacity:.3}
.hero>*:not(.orb){position:relative;z-index:1}
.pill{display:inline-flex;gap:9px;align-items:center;border:1px solid var(--line);background:#ffffff0d;padding:7px 14px;border-radius:99px;font:500 13px var(--head);color:var(--v2)}
.pill::before{content:'';width:7px;height:7px;border-radius:50%;background:#a3e635;box-shadow:0 0 12px #a3e635}
.hero h1{font-size:clamp(44px,7vw,100px);font-weight:600;margin:24px 0}
.hero p{font-size:clamp(17px,1.5vw,20px);color:var(--dim);max-width:46ch}
.cta{display:flex;gap:12px;margin-top:30px;flex-wrap:wrap}
.btn{font:600 15px var(--head);text-decoration:none;padding:14px 22px;border-radius:14px;background:linear-gradient(135deg,#8b5cf6,#c084fc);color:#12071f;box-shadow:0 10px 40px -10px #8b5cf6}
.btn.g{background:#ffffff0f;color:#fff;border:1px solid var(--line);box-shadow:none}.btn:hover{filter:brightness(1.12)}
.ring{border-radius:36px;padding:2px;background:linear-gradient(160deg,#d8b4fe,#8b5cf644 40%,#f0abfc);box-shadow:0 30px 90px -20px #7c3aed}
.ring img{border-radius:34px;width:100%;aspect-ratio:4/5;object-fit:cover}
.glass{background:linear-gradient(160deg,#ffffff12,#ffffff06);border:1px solid var(--line);border-radius:24px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.stats .glass{padding:24px}
.stats b{font:600 clamp(34px,4vw,54px)/1 var(--head);display:block;margin-bottom:6px}.stats span{color:var(--dim);font-size:14.5px}
.about{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}
.about .q{padding:clamp(26px,3.5vw,46px);font:300 clamp(21px,2.3vw,30px)/1.3 var(--head);letter-spacing:-.02em}
.about .t{padding:clamp(26px,3.5vw,46px);color:var(--dim)}.about .t p+p{margin-top:1em}
section{padding:clamp(60px,9vw,120px) 0 0}
.k{font:600 12.5px var(--head);letter-spacing:.2em;text-transform:uppercase;color:var(--v2)}
.sh{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:30px}.sh h2{font-size:clamp(32px,4.6vw,60px);font-weight:600;margin-top:10px}.sh p{color:var(--dim);max-width:36ch}
.gl li{padding:9px 0 9px 22px;position:relative;font-size:15px}.gl li::before{content:'';position:absolute;left:0;top:17px;width:8px;height:8px;border-radius:2px;background:linear-gradient(135deg,#8b5cf6,#f0abfc);transform:rotate(45deg)}
.xp{display:grid;grid-template-columns:1.4fr 1fr;gap:14px;align-items:start}
.tl{position:relative;padding-left:34px}.tl::before{content:'';position:absolute;left:8px;top:14px;bottom:30px;width:2px;background:linear-gradient(#d8b4fe,#8b5cf6 30%,#8b5cf622)}
.tl .glass{position:relative;padding:22px 26px;margin-bottom:12px}
.tl .glass::before{content:'';position:absolute;left:-32px;top:28px;width:14px;height:14px;border-radius:50%;background:#d8b4fe;box-shadow:0 0 0 5px #8b5cf633,0 0 18px #8b5cf6}
.tl .glass:first-child{border-color:#8b5cf688;box-shadow:0 0 60px -20px #8b5cf6}
.tl time{font:600 12.5px var(--head);color:var(--v2);letter-spacing:.08em;text-transform:uppercase}.tl b{display:block;font:600 20px/1.25 var(--head);margin:4px 0}.tl i{font-style:normal;color:var(--dim);font-size:14px}.tl p{color:var(--dim);font-size:15px;margin-top:6px}
.col{display:grid;gap:14px}.col .glass{padding:clamp(22px,2.6vw,30px)}.col li{padding:11px 0;border-top:1px solid var(--line);font-size:15px}.col li b{display:block;font-family:var(--head);font-weight:600}.col li span{color:var(--dim);font-size:14px}
.tg{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.tg li{border:1px solid var(--line)!important;border-radius:99px;padding:6px 13px!important;font-size:13.5px;color:var(--v2)}
.reel{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px clamp(18px,4vw,44px) 26px;scrollbar-color:#8b5cf6 transparent}
.reel::-webkit-scrollbar{height:8px}.reel::-webkit-scrollbar-thumb{background:#8b5cf688;border-radius:8px}
.slide{flex:0 0 min(86vw,520px);scroll-snap-align:center;overflow:hidden;display:flex;flex-direction:column}
.slide .cv{position:relative;display:block}.slide .cv img{width:100%;aspect-ratio:16/11;object-fit:cover}
.slide .cv span{position:absolute;left:14px;top:14px;background:#0f0718cc;border:1px solid var(--line);padding:5px 12px;border-radius:99px;font:600 12px var(--head);color:var(--v2)}
.slide .cv b{position:absolute;right:16px;bottom:10px;font:700 64px/1 var(--head);color:#ffffffd0;text-shadow:0 4px 30px #000}
.slide .in{padding:22px 24px 24px;display:flex;flex-direction:column;gap:10px;flex:1}.slide h3{font-size:25px;font-weight:600}.slide .d{color:var(--v2);font-size:14px}.slide p{color:var(--dim);font-size:15px}
.slide .more{margin-top:auto;padding-top:10px;font:600 13px var(--head);color:var(--v2)}
.hint{color:var(--dim);font-size:13.5px}
.wall{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:210px;grid-auto-flow:dense;gap:10px}
.wall a{border-radius:16px;overflow:hidden;transition:transform .25s,box-shadow .25s}.wall a:hover{transform:translateY(-4px);box-shadow:0 16px 40px -10px #8b5cf6}
.wall img{width:100%;height:100%;object-fit:cover}.wall .tall{grid-row:span 2}.wall .wide{grid-column:span 2}
.end{margin:clamp(60px,9vw,120px) 0 110px;padding:clamp(46px,8vw,100px) 24px;text-align:center;background:radial-gradient(ellipse at 50% 120%,#7c3aed 0%,#2a1147 45%,#170b26 75%)}
.end h2{font-size:clamp(38px,6.4vw,88px);font-weight:600;margin-top:12px}.end p{color:var(--v2);margin:16px auto 28px;max-width:50ch}.end .cta{justify-content:center}
[data-rv]{opacity:0;transform:translateY(22px);transition:opacity .8s,transform .8s}[data-rv].in{opacity:1;transform:none}
@media(max-width:900px){.hero,.about,.xp{grid-template-columns:1fr}.ring{max-width:380px}.stats{grid-template-columns:1fr 1fr}.wall{grid-template-columns:repeat(2,1fr);grid-auto-rows:160px}.top nav{display:none}.sh{flex-direction:column;align-items:start}}
`;

exports.html = (C, h) => `
<div class="wrap">
  <header class="top"><span class="logo"><i>NT</i>${C.name}, ${C.suffix}</span><nav><a href="#intro">Intro</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#photos">Photos</a><a href="#contact">Contact</a></nav></header>
  <div class="hero" id="intro">
    <span class="orb a"></span><span class="orb b"></span>
    <div><span class="pill">${C.role} · ${C.orgShort}</span>
      <h1>Education creates <span class="grad">lasting change.</span></h1>
      <p>${h.esc(C.intro)}</p>
      <div class="cta"><a class="btn" href="#projects">See the projects</a><a class="btn g" href="${h.mail()}">Get in touch</a></div></div>
    <div class="ring">${h.img('headshot', '', true)}</div>
  </div>
  <div class="stats">${C.stats.map((s) => `<div class="glass"><b class="grad">${s[0]}</b><span>${h.esc(s[1])}</span></div>`).join('')}</div>
  <div class="about"><div class="glass q" data-rv>“${h.esc(C.quote)}”</div><div class="glass t" data-rv>${C.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}</div></div>

  <section id="experience"><div class="sh"><div><span class="k">Experience</span><h2>The path so far.</h2></div><p>Most recent first.</p></div>
    <div class="xp">
      <div class="tl">${C.experience.map((e) => `<div class="glass" data-rv><time>${e.dates}</time><b>${h.esc(e.role)}</b><i>${h.esc(e.org)}</i><p>${h.esc(e.text)}</p>${e.points ? h.list(e.points, 'gl') : ''}</div>`).join('')}</div>
      <div class="col">
        <div class="glass"><span class="k">Education</span><ul style="margin-top:10px">${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b><span>${e.school}, ${e.year} · ${h.esc(e.note)}</span></li>`).join('')}</ul></div>
        <div class="glass"><span class="k">Honors</span><ul style="margin-top:10px">${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b><span>${h.esc(x[1])}</span></li>`).join('')}</ul></div>
        <div class="glass"><span class="k">Certifications &amp; skills</span><ul style="margin-top:10px">${C.training.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>${h.list(C.skills, 'tg')}</div>
      </div>
    </div>
  </section>

  <section id="projects"><div class="sh"><div><span class="k">Projects</span><h2>${C.projects.length} projects, one reel.</h2></div><p class="hint">Scroll sideways → and select a cover to open its album.</p></div></section>
</div>
<div class="reel" tabindex="0" aria-label="Projects">
  ${C.projects.map((p, i) => `<article class="glass slide">
    ${h.album(p, 'cv', `<span>${h.esc(p.tag)}</span><b>${h.pad(i + 1)}</b>`)}
    <div class="in"><h3>${h.esc(p.title)}</h3><span class="d">${h.esc(p.date)} · ${h.esc(p.place)}</span><p>${h.esc(p.summary)}</p>${h.list(p.points.slice(0, 3), 'gl')}<span class="more">${p.images.length} images in this album</span></div>
  </article>`).join('')}
</div>
<div class="wrap">
  <section id="photos"><div class="sh"><div><span class="k">Photo gallery</span><h2>Moments from the work.</h2></div></div>
    <div class="wall">${C.photos.map((id) => { const r = h.ratio(id); return h.zoom(id, r < 0.85 ? 'tall' : r > 1.6 ? 'wide' : '', '', 'photos'); }).join('')}</div>
  </section>

  <div class="glass end" id="contact"><span class="k">Contact</span><h2>Let’s <span class="grad">work together.</span></h2><p>${h.esc(C.thanks)}</p>
    <div class="cta"><a class="btn" href="${h.mail()}">${C.email}</a><a class="btn g" href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div></div>
</div>`;
