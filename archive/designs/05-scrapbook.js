// 05 — Scrapbook: a bulletin board come to life. Polaroids, washi tape, sticky notes, handwriting.
exports.name = 'Scrapbook';
exports.blurb = 'Her bulletin boards, come to life. Taped polaroids, sticky-note stats, handwritten headings and a corkboard photo wall.';
exports.mood = ['Personal', 'Crafty', 'Playful'];
exports.palette = ['#6a3fb8', '#d9c6f5', '#f6f0e4', '#ffe27a', '#ff9ec4'];
exports.type = 'Caveat + Karla';
exports.fonts = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Karla:wght@400;500;700&display=swap';

exports.css = `
:root{--paper:#f6f0e4;--ink:#2d2140;--purple:#6a3fb8;--lil:#d9c6f5;--yel:#ffe27a;--pink:#ff9ec4;--mint:#b8ecd6;--hand:'Caveat',cursive}
body{background:#e9defa;background-image:radial-gradient(#6a3fb822 1.2px,transparent 1.3px);background-size:22px 22px;color:var(--ink);font:400 16.5px/1.6 Karla,system-ui,sans-serif;overflow-x:hidden}
.wrap{max-width:1160px;margin:0 auto;padding:0 clamp(16px,3.5vw,40px)}
h1,h2,h3,.hand{font-family:var(--hand);font-weight:700;line-height:.95}
.tape{position:absolute;width:110px;height:30px;background-color:#c9a8f2bb;top:-14px;left:50%;transform:translateX(-50%) rotate(-3deg);box-shadow:0 1px 2px #0002;background-image:repeating-linear-gradient(90deg,#fff3 0 6px,transparent 6px 12px);z-index:3}
.tape.y{background-color:#ffe27acc}.tape.p{background-color:#ff9ec4bb}.tape.r{transform:translateX(-50%) rotate(4deg)}
.pol{position:relative;background:#fff;padding:12px 12px 14px;box-shadow:0 2px 3px #0002,0 14px 30px -12px #3b1c6b66;transition:transform .3s;display:block}
.pol img{width:100%;aspect-ratio:1;object-fit:cover;display:block}.pol .cap{display:block;font:500 20px/1.1 var(--hand);text-align:center;padding-top:9px;color:#3d2b5c}
.pol:hover{transform:rotate(0) scale(1.03)!important;z-index:5}
.top{display:flex;justify-content:space-between;align-items:center;padding:20px 0 0;font-weight:700;font-size:14px}
.top b{font:700 30px var(--hand);color:var(--purple)}.top nav{display:flex;gap:6px}.top a{text-decoration:none;padding:6px 12px;border-radius:6px}.top a:hover{background:var(--yel);transform:rotate(-2deg)}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;padding:clamp(34px,6vw,76px) 0}
.hero h1{font-size:clamp(64px,10vw,140px);color:var(--purple)}.hero h1 small{display:block;font-size:.42em;color:var(--ink);transform:rotate(-2deg);transform-origin:left}
.hero p{font-size:19px;max-width:44ch;margin:18px 0 22px}
.hl{background:linear-gradient(transparent 55%,var(--yel) 55%)}
.stickers{display:flex;flex-wrap:wrap;gap:10px}.st{font-weight:700;font-size:13.5px;padding:7px 14px;border-radius:99px;border:2px solid var(--ink);background:#fff;box-shadow:3px 3px 0 var(--ink)}.st:nth-child(2){background:var(--pink);transform:rotate(2deg)}.st:nth-child(3){background:var(--mint);transform:rotate(-2deg)}
.stack{position:relative;height:clamp(360px,44vw,520px)}
.stack .pol{position:absolute}.stack .pol:nth-child(1){left:2%;top:6%;transform:rotate(-6deg);z-index:2;width:60%}.stack .pol:nth-child(2){right:0;top:0;transform:rotate(5deg);width:44%}.stack .pol:nth-child(3){right:6%;bottom:0;transform:rotate(-3deg);width:42%;z-index:3}
.stack .pol:nth-child(1) img{aspect-ratio:4/5}
.notes{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;padding:10px 0 20px}
.note{position:relative;padding:26px 18px 20px;box-shadow:0 2px 2px #0001,0 16px 22px -14px #3b1c6b88}.notes .note b{font:700 58px/1 var(--hand);display:block}.notes .note span{font-size:14.5px;font-weight:500}
.notes .note:nth-child(1){background:var(--yel);transform:rotate(-2.5deg)}.notes .note:nth-child(2){background:var(--pink);transform:rotate(1.5deg)}.notes .note:nth-child(3){background:var(--mint);transform:rotate(-1deg)}.notes .note:nth-child(4){background:var(--lil);transform:rotate(2.5deg)}
section{padding:clamp(46px,7vw,90px) 0 0}
.ttl{display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;margin-bottom:26px}.ttl h2{font-size:clamp(46px,6.5vw,84px);color:var(--purple)}.ttl span{font:500 24px var(--hand);transform:rotate(-2deg)}
.sheet{position:relative;background:var(--paper);padding:clamp(26px,4vw,52px);box-shadow:0 2px 3px #0002,0 24px 44px -24px #3b1c6b77}
.lined{background-image:linear-gradient(#6a3fb81f 1px,transparent 1px);background-size:100% 33px;line-height:33px;background-position:0 8px}
.about{display:grid;grid-template-columns:1.25fr .75fr;gap:36px;align-items:start;margin-top:30px}.about p{margin-bottom:33px;font-size:17px}
.about blockquote{font:700 clamp(26px,2.8vw,34px)/1.12 var(--hand);color:var(--purple);background:#fff;padding:22px;transform:rotate(2deg);box-shadow:0 12px 24px -14px #3b1c6b88;position:relative}
.chk li{padding:0 0 0 30px;position:relative}.chk li::before{content:'✓';position:absolute;left:0;top:-2px;font:700 26px var(--hand);color:var(--purple)}
.cv{display:grid;grid-template-columns:1.4fr 1fr;gap:34px;align-items:start}
.sheet.lined{border-left:3px double #ff9ec4;padding-left:clamp(30px,5vw,64px)}
.job{margin-bottom:33px;line-height:33px;position:relative}.job b{font:700 30px/33px var(--hand);color:var(--purple);display:block}.job i{font-style:normal;font-weight:700;font-size:14.5px}.job p,.job li{font-size:15.5px}
.job .yr{display:inline-block;background:var(--yel);font:700 20px/1 var(--hand);padding:5px 10px;transform:rotate(-3deg);box-shadow:0 3px 5px #0002;white-space:nowrap;margin-bottom:2px}
.side{display:grid;gap:26px}.side h4{font:700 32px var(--hand);margin:0 0 8px}.side li{padding:6px 0;border-bottom:1px dashed #2d214055;font-size:15px}.side li b{display:block}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:40px 30px}
.ic{position:relative;background:#fff;padding:14px 14px 20px;box-shadow:0 2px 3px #0002,0 20px 34px -20px #3b1c6b88}
.ic:nth-child(3n+1){transform:rotate(-1.2deg)}.ic:nth-child(3n+2){transform:rotate(.8deg)}.ic:nth-child(3n){transform:rotate(-.4deg)}
.ic .cover{display:block;position:relative}.ic .cover img{width:100%;aspect-ratio:1;object-fit:cover}
.ic .cover .ct{position:absolute;right:8px;bottom:8px;background:var(--yel);font:700 17px/1 var(--hand);padding:5px 9px;transform:rotate(-3deg)}
.ic h3{font-size:clamp(32px,3vw,40px);color:var(--purple);margin-top:14px}.ic .d{font-weight:700;font-size:13.5px;margin:2px 0 8px}.ic p{font-size:15px}
.ic details{margin-top:8px}.ic summary{cursor:pointer;font:700 22px var(--hand);color:var(--purple)}.ic .chk li{font-size:14.5px;margin-top:6px}
.cork{background:#c9a46a;background-image:radial-gradient(#0000001a 1px,transparent 1.4px),radial-gradient(#ffffff2e 1px,transparent 1.4px);background-size:9px 9px,13px 13px;border:14px solid #7a5230;border-radius:6px;padding:clamp(22px,3vw,40px);box-shadow:inset 0 0 40px #0003,0 24px 44px -24px #3b1c6b}
.wall{display:grid;grid-template-columns:repeat(5,1fr);gap:26px 20px}.wall .pol{padding:8px 8px 10px}.wall .pol::before{content:'';position:absolute;top:-7px;left:50%;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#e9d5ff,#6a3fb8);box-shadow:0 3px 3px #0005;transform:translateX(-50%);z-index:2}
.wall .pol:nth-child(3n+1){transform:rotate(-3deg)}.wall .pol:nth-child(3n+2){transform:rotate(2.5deg)}.wall .pol:nth-child(5n){transform:rotate(-1deg)}.wall .pol .cap{font-size:17px}
.pc{margin:clamp(50px,8vw,100px) auto 110px;max-width:860px;background:#fff;display:grid;grid-template-columns:1.2fr 1fr;box-shadow:0 2px 3px #0002,0 30px 50px -26px #3b1c6b;transform:rotate(-1.2deg);border:10px solid #fff;outline:1px solid #0001}
.pc .l{padding:28px;border-right:2px dashed var(--lil)}.pc h2{font-size:clamp(46px,6vw,72px);color:var(--purple)}.pc .l p{margin-top:10px}
.pc .r{padding:28px;display:flex;flex-direction:column;gap:16px;justify-content:center;position:relative}.pc .r a{display:block;border-bottom:2px solid var(--ink);padding-bottom:6px;text-decoration:none;font-weight:700}.pc .r a:hover{color:var(--purple)}
.stamp{position:absolute;right:18px;top:16px;width:64px;height:76px;background:var(--purple);color:#fff;font:700 26px/76px var(--hand);text-align:center;outline:3px dotted #fff;outline-offset:-6px}
[data-rv]{opacity:0;transition:opacity .7s}[data-rv].in{opacity:1}
@media(max-width:900px){.hero,.about,.cv,.pc{grid-template-columns:1fr}.cards{grid-template-columns:1fr 1fr}.notes{grid-template-columns:1fr 1fr}.wall{grid-template-columns:repeat(2,1fr)}.top nav{display:none}.pc .l{border-right:0;border-bottom:2px dashed var(--lil)}.pc .r{padding-top:100px}}
@media(max-width:560px){.cards{grid-template-columns:1fr}}
`;

exports.html = (C, h) => {
  const pol = (id, cap, group = '') => `<a class="pol zoom" href="${h.src(id)}" data-lb="${group}" data-cap="${h.alt(id)}">${h.img(id)}${cap ? `<span class="cap">${cap}</span>` : ''}</a>`;
  return `
<div class="wrap">
  <header class="top"><b>Natalie T.</b><nav><a href="#intro">hello</a><a href="#experience">experience</a><a href="#projects">projects</a><a href="#photos">photos</a><a href="#contact">say hi</a></nav></header>
  <div id="intro">
    <div class="hero">
      <div><h1><small>hi, I’m</small>Natalie Tresco</h1>
        <p>A <span class="hl">violence prevention educator</span> building communities grounded in respect, empathy, consent and healthy relationships — first on campus at Niagara University, now with AVDA.</p>
        <div class="stickers"><span class="st">M.S. Criminal Justice Admin.</span><span class="st">Purple Eagle 💜</span><span class="st">${C.role}</span></div></div>
      <div class="stack">${pol('headshot', h.cap('headshot'), 'intro')}${pol('nat-survivors', h.cap('nat-survivors'), 'intro')}${pol('tbtn-balloons', 'TBTN 2026', 'intro')}</div>
    </div>
    <div class="notes">${C.stats.map((s) => `<div class="note"><span class="tape"></span><b>${s[0]}</b><span>${h.esc(s[1])}</span></div>`).join('')}</div>
    <div class="sheet about"><span class="tape y"></span><div class="lined">${C.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}</div><blockquote><span class="tape p r"></span>“${h.esc(C.quote)}”</blockquote></div>
  </div>

  <section id="experience"><div class="ttl"><h2>experience</h2><span>newest first ↓</span></div>
    <div class="cv"><div class="sheet lined"><span class="tape p"></span>${C.experience.map((e) => `<div class="job"><span class="yr">${e.dates.replace(' — ', '–')}</span><b>${h.esc(e.role)}</b><i>${h.esc(e.org)}</i><p>${h.esc(e.text)}</p>${e.points ? h.list(e.points, 'chk') : ''}</div>`).join('')}</div>
      <div class="side">
        <div class="note" style="background:var(--lil)"><span class="tape y"></span><h4>education</h4><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b>${e.school}, ${e.year} · ${h.esc(e.note)}</li>`).join('')}</ul></div>
        <div class="note" style="background:var(--yel)"><span class="tape"></span><h4>honors</h4><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b>${h.esc(x[1])}</li>`).join('')}</ul></div>
        <div class="note" style="background:var(--mint)"><span class="tape p"></span><h4>certifications</h4><ul>${C.training.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul></div>
        <div class="note" style="background:var(--pink)"><span class="tape y r"></span><h4>skills</h4><p>${C.skills.join(' · ')}</p></div>
      </div></div>
  </section>

  <section id="projects"><div class="ttl"><h2>projects</h2><span>tap a photo to flip through the album</span></div>
    <div class="cards">${C.projects.map((p, i) => `<article class="ic" data-rv><span class="tape ${['', 'y', 'p'][i % 3]}${i % 2 ? ' r' : ''}"></span>
      ${h.album(p, 'cover', `<span class="ct">${p.images.length} pics</span>`)}
      <h3>${h.esc(p.title)}</h3><p class="d">${h.esc(p.date)} · ${h.esc(p.tag)}</p><p>${h.esc(p.summary)}</p>
      <details><summary>what I did</summary>${h.list(p.points, 'chk')}</details></article>`).join('')}</div>
  </section>

  <section id="photos"><div class="ttl"><h2>photo wall</h2><span>the people &amp; moments</span></div>
    <div class="cork"><div class="wall">${C.photos.map((id) => pol(id, h.cap(id), 'photos')).join('')}</div></div>
  </section>

  <div class="pc" id="contact"><div class="l"><h2>say hi!</h2><p>Workshops, partnerships, or a conversation about building safer communities — write me anytime.</p><p class="hand" style="font-size:26px;margin-top:18px;color:var(--purple)">xoxo, Natalie</p></div>
    <div class="r"><span class="stamp">NT</span><a href="${h.mail()}">${C.email}</a><a href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div></div>
</div>`;
};
