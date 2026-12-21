// 10 — Passport: a nod to her Roadshow Passport. ID page, ink stamps, perforated tickets, postage-stamp photos.
exports.name = 'Passport';
exports.blurb = 'A nod to her Roadshow Passport. An ID-page introduction, an itinerary of roles, ticket-stub projects with ink stamps, and postage-stamp photos.';
exports.mood = ['Clever', 'Conceptual', 'Memorable'];
exports.palette = ['#3f1d7a', '#7c4ddb', '#efe9dc', '#d9cdf0', '#c2410c'];
exports.type = 'DM Serif Display + DM Mono';
exports.fonts = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap';

exports.css = `
:root{--ink:#3f1d7a;--v:#7c4ddb;--paper:#efe9dc;--card:#faf6ec;--lil:#d9cdf0;--red:#c2410c;--txt:#2c2140;--line:#3f1d7a40;--mono:'DM Mono',ui-monospace,monospace;--serif:'DM Serif Display',Georgia,serif}
body{background:var(--paper);background-image:repeating-linear-gradient(45deg,#3f1d7a09 0 2px,transparent 2px 9px);color:var(--txt);font:400 16px/1.6 'DM Sans',system-ui,sans-serif;overflow-x:hidden}
.wrap{max-width:1180px;margin:0 auto;padding:0 clamp(16px,3.5vw,40px)}
.m{font:400 12px/1.4 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink)}
h1,h2,h3{font-family:var(--serif);font-weight:400;line-height:1;color:var(--ink)}
.top{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1px dashed var(--line)}
.top nav{display:flex;gap:6px}.top a{text-decoration:none;padding:6px 10px;border:1px solid transparent;border-radius:4px}.top a:hover{border-color:var(--ink);background:var(--card)}
.id{margin:clamp(26px,5vw,60px) 0;background:var(--card);border:2px solid var(--ink);border-radius:22px;position:relative;overflow:hidden;box-shadow:0 30px 50px -34px #3f1d7a}
.id .band{background:var(--ink);color:#fff;display:flex;justify-content:space-between;padding:12px clamp(18px,3vw,34px)}.id .band .m{color:#fff}
.id .body{display:grid;grid-template-columns:300px 1fr;gap:clamp(22px,4vw,54px);padding:clamp(22px,4vw,44px) clamp(18px,3vw,34px)}
.id .pic{position:relative}.id .pic img{width:100%;aspect-ratio:4/5;object-fit:cover;border:1px solid var(--ink);filter:saturate(.9)}
.id h1{font-size:clamp(50px,7.6vw,108px);letter-spacing:-.01em}.id h1 em{color:var(--v)}
.fields{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 22px;margin-top:24px}
.f{border-bottom:1px solid var(--line);padding-bottom:6px}.f span{display:block;font:400 10.5px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--v)}.f b{font:500 15px/1.35 var(--mono);color:var(--txt)}
.f.w{grid-column:1/-1}.f.w b{font:400 17px/1.5 'DM Sans'}
.mrz{font:400 clamp(11px,1.5vw,17px)/1.5 var(--mono);letter-spacing:.14em;padding:14px clamp(18px,3vw,34px);border-top:1px dashed var(--line);white-space:nowrap;overflow:hidden;color:var(--ink);opacity:.75}
.ink{position:absolute;border:3px double currentColor;border-radius:50%;display:grid;place-items:center;text-align:center;font:500 11px/1.25 var(--mono);letter-spacing:.1em;text-transform:uppercase;opacity:.82;mix-blend-mode:multiply;pointer-events:none}
.ink b{display:block;font:400 22px/1 var(--serif);letter-spacing:0;text-transform:none}
.id .ink{width:128px;height:128px;right:clamp(14px,3vw,40px);top:70px;color:var(--red);transform:rotate(-14deg)}
.visas{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.visa{background:var(--card);border:1.5px dashed var(--ink);border-radius:10px;padding:18px}.visa b{font:400 clamp(38px,4.6vw,60px)/1 var(--serif);color:var(--ink);display:block}
.note{display:grid;grid-template-columns:1fr 1fr;gap:clamp(22px,4vw,54px);margin-top:clamp(30px,5vw,56px);align-items:start}
.note blockquote{font:italic 400 clamp(22px,2.4vw,31px)/1.25 var(--serif);color:var(--ink)}.note p+p{margin-top:1em}
section{padding:clamp(56px,8vw,104px) 0 0}
.sh{display:flex;justify-content:space-between;align-items:end;gap:20px;border-bottom:2px solid var(--ink);padding-bottom:12px;margin-bottom:26px}.sh h2{font-size:clamp(40px,6vw,84px)}
.itin{background:var(--card);border:2px solid var(--ink);border-radius:14px;overflow:hidden}
.leg{display:grid;grid-template-columns:170px 1fr 120px;gap:22px;padding:22px clamp(16px,2.6vw,30px);border-top:1px dashed var(--line);align-items:start}.leg:first-child{border-top:0;background:#ede4fb}
.leg time{font:500 14px/1.3 var(--mono);color:var(--ink)}.leg time small{display:block;font-size:10.5px;letter-spacing:.14em;color:var(--v);text-transform:uppercase}
.leg b{font:400 clamp(22px,2.4vw,29px)/1.1 var(--serif);color:var(--ink);display:block}.leg i{font:400 12px var(--mono);letter-spacing:.08em;text-transform:uppercase;font-style:normal;display:block;margin:6px 0 8px}
.leg p{font-size:15.5px}.leg li{font-size:15px;padding:3px 0 3px 22px;position:relative}.leg li::before{content:'✈';position:absolute;left:0;font-size:12px;top:6px;color:var(--v)}
.leg .st{justify-self:end;font:500 11px var(--mono);letter-spacing:.12em;text-transform:uppercase;border:1.5px solid var(--ink);border-radius:4px;padding:5px 8px;transform:rotate(3deg);color:var(--ink);white-space:nowrap}
.leg:first-child .st{color:var(--red);border-color:var(--red)}
.docs{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:18px}
.doc{background:var(--card);border:1.5px solid var(--ink);border-radius:10px;padding:18px}.doc h3{font-size:24px;margin-bottom:8px}.doc li{font-size:14px;padding:7px 0;border-top:1px dashed var(--line);line-height:1.45}.doc li b{display:block}
.tix{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.tk{display:grid;grid-template-columns:210px 1fr;background:var(--card);border-radius:14px;position:relative;filter:drop-shadow(0 16px 18px #3f1d7a33);transition:transform .25s}.tk:hover{transform:translateY(-4px) rotate(-.3deg)}
.tk .cover{display:block;position:relative;border-radius:14px 0 0 14px;overflow:hidden;border-right:2px dashed var(--paper)}.tk .cover img{width:100%;height:100%;object-fit:cover;min-height:230px}
.tk .cover span{position:absolute;left:8px;bottom:8px;background:var(--ink);color:#fff;font:400 11px var(--mono);letter-spacing:.1em;padding:4px 7px;border-radius:3px}
.tk::before,.tk::after{content:'';position:absolute;left:198px;width:24px;height:24px;border-radius:50%;background:var(--paper);z-index:2}.tk::before{top:-12px}.tk::after{bottom:-12px}
.tk .in{padding:18px 20px 18px 24px;position:relative;overflow:hidden}
.tk .row{display:flex;justify-content:space-between;gap:10px}.tk h3{font-size:clamp(24px,2.5vw,31px);margin:8px 0 6px;max-width:15ch}.tk p{font-size:14.5px}
.tk details{margin-top:8px;border-top:1px dashed var(--line);padding-top:8px}.tk summary{cursor:pointer;font:500 11.5px var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--ink)}.tk details li{font-size:14px;padding:3px 0 3px 22px;position:relative}.tk details li::before{content:'✈';position:absolute;left:0;font-size:12px;top:6px;color:var(--v)}
.tk .ink{width:86px;height:86px;right:12px;bottom:12px;color:var(--v);transform:rotate(12deg);font-size:9px}.tk:nth-child(3n) .ink{color:var(--red);transform:rotate(-10deg)}.tk:nth-child(3n+1) .ink{color:#0f766e;transform:rotate(6deg)}.tk .ink b{font-size:17px}
.bar{height:26px;margin-top:12px;background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 5px,var(--ink) 5px 6px,transparent 6px 10px,var(--ink) 10px 13px,transparent 13px 15px);opacity:.75;max-width:200px}
.stamps{display:grid;grid-template-columns:repeat(5,1fr);gap:22px 18px}
.ps{display:block;padding:14px 14px 9px;transition:transform .25s;filter:drop-shadow(0 8px 10px #3f1d7a33);background:radial-gradient(circle at 50% 0,var(--paper) 5px,#0000 5.5px) 0 0/18px 9px round no-repeat,radial-gradient(circle at 50% 100%,var(--paper) 5px,#0000 5.5px) 0 100%/18px 9px round no-repeat,radial-gradient(circle at 0 50%,var(--paper) 5px,#0000 5.5px) 0 0/9px 18px no-repeat round,radial-gradient(circle at 100% 50%,var(--paper) 5px,#0000 5.5px) 100% 0/9px 18px no-repeat round,var(--card)}
.ps:nth-child(4n+1){transform:rotate(-2deg)}.ps:nth-child(4n+3){transform:rotate(1.6deg)}.ps:hover{transform:scale(1.05) rotate(0)}
.ps img{width:100%;aspect-ratio:4/5;object-fit:cover}.ps span{display:flex;justify-content:space-between;font:400 10.5px var(--mono);letter-spacing:.08em;text-transform:uppercase;padding-top:6px;color:var(--ink)}
.bp{margin:clamp(56px,8vw,104px) 0 120px;background:var(--ink);color:#fff;border-radius:18px;display:grid;grid-template-columns:1fr 300px;overflow:hidden}
.bp .l{padding:clamp(26px,4vw,50px)}.bp h2{color:#fff;font-size:clamp(40px,6vw,84px)}.bp h2 em{color:#c9b3f5}.bp .m{color:#c9b3f5}.bp p{margin-top:14px;max-width:52ch;opacity:.9}
.bp .r{border-left:2px dashed #ffffff66;padding:clamp(26px,4vw,40px);display:flex;flex-direction:column;gap:14px;justify-content:center;background:#4c2590}
.bp a{display:block;font:500 14px var(--mono);border:1px solid #fff;border-radius:6px;padding:12px;text-decoration:none;text-align:center;word-break:break-word}.bp a:hover{background:#fff;color:var(--ink)}
[data-rv]{opacity:0;transform:translateY(18px);transition:opacity .7s,transform .7s}[data-rv].in{opacity:1;transform:none}
@media(max-width:900px){.id .body,.note,.tix,.bp{grid-template-columns:1fr}.id .pic{max-width:260px}.fields{grid-template-columns:1fr 1fr}.visas,.docs{grid-template-columns:1fr 1fr}.leg{grid-template-columns:1fr;gap:6px}.leg .st{justify-self:start}.stamps{grid-template-columns:repeat(2,1fr)}.top nav{display:none}.bp .r{border-left:0;border-top:2px dashed #ffffff66}.id .ink{display:none}}
@media(max-width:560px){.tk{grid-template-columns:1fr}.tk .cover{border-radius:14px 14px 0 0;border-right:0}.tk::before,.tk::after{display:none}}
`;

exports.html = (C, h) => `
<div class="wrap">
  <header class="top m"><span>Passport № NT-2026</span><nav><a href="#intro">01 Holder</a><a href="#experience">02 Itinerary</a><a href="#projects">03 Stamps</a><a href="#photos">04 Photos</a></nav><a href="#contact">Contact →</a></header>
  <div id="intro">
    <div class="id">
      <div class="band"><span class="m">Portfolio · Violence Prevention Education</span><span class="m">Type P · 2026</span></div>
      <div class="body">
        <div class="pic">${h.img('headshot', '', true)}</div>
        <div><span class="m">Surname / Given name</span><h1>Tresco, <em>Natalie</em></h1>
          <div class="fields">
            <div class="f"><span>Occupation</span><b>${C.role}</b></div>
            <div class="f"><span>Issuing authority</span><b>${C.orgShort}</b></div>
            <div class="f"><span>Credentials</span><b>M.S., B.S. magna cum laude</b></div>
            <div class="f w"><span>Purpose of travel</span><b>${h.esc(C.intro)}</b></div>
          </div></div>
      </div>
      <div class="mrz" aria-hidden="true">P&lt;NTP&lt;TRESCO&lt;&lt;NATALIE&lt;&lt;MS&lt;&lt;VIOLENCE&lt;PREVENTION&lt;EDUCATOR&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br>NU2025BS&lt;&lt;NU2026MS&lt;&lt;OVPE&lt;&lt;AVDA&lt;&lt;RESPECT&lt;EMPATHY&lt;CONSENT&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
      <span class="ink">Admitted<b>Educator</b>Est. 2026</span>
    </div>
    <div class="visas">${C.stats.map((s) => `<div class="visa"><b>${s[0]}</b><span class="m">${h.esc(s[1])}</span></div>`).join('')}</div>
    <div class="note"><blockquote data-rv>“${h.esc(C.quote)}”</blockquote><div>${C.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}</div></div>
  </div>

  <section id="experience"><div class="sh"><h2>Itinerary</h2><span class="m">Experience · most recent first</span></div>
    <div class="itin">${C.experience.map((e, i) => `<div class="leg"><time><small>${i === 0 ? 'Current stop' : 'Stop ' + h.pad(C.experience.length - i)}</small>${e.dates}</time><div><b>${h.esc(e.role)}</b><i>${h.esc(e.org)}</i><p>${h.esc(e.text)}</p>${e.points ? h.list(e.points) : ''}</div><span class="st">${i === 0 ? 'Boarding' : 'Stamped'}</span></div>`).join('')}</div>
    <div class="docs">
      <div class="doc"><h3>Education</h3><ul>${C.education.map((e) => `<li><b>${h.esc(e.degree)}</b>${e.school}, ${e.year} · ${h.esc(e.note)}</li>`).join('')}</ul></div>
      <div class="doc"><h3>Honors</h3><ul>${C.honors.map((x) => `<li><b>${h.esc(x[0])}</b>${h.esc(x[1])}</li>`).join('')}</ul></div>
      <div class="doc"><h3>Certifications</h3><ul>${C.training.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul></div>
      <div class="doc"><h3>Skills</h3><ul><li>${C.skills.join(' · ')}</li></ul></div>
    </div>
  </section>

  <section id="projects"><div class="sh"><h2>Stamps collected</h2><span class="m">${C.projects.length} projects · select a photo to open its album</span></div>
    <div class="tix">${C.projects.map((p, i) => `<article class="tk" data-rv>
      ${h.album(p, 'cover', `<span>${p.images.length} photos</span>`)}
      <div class="in"><span class="ink">Visited<b>${h.esc(p.year)}</b>№ ${h.pad(i + 1)}</span>
        <div class="row"><span class="m">${h.esc(p.tag)}</span></div><h3>${h.esc(p.title)}</h3><span class="m" style="color:var(--v)">${h.esc(p.date)}</span><p style="margin-top:8px">${h.esc(p.summary)}</p>
        <details><summary>Role on this trip</summary>${h.list(p.points)}</details><div class="bar" aria-hidden="true"></div></div></article>`).join('')}</div>
  </section>

  <section id="photos"><div class="sh"><h2>Photo sheet</h2><span class="m">Postcards from the work</span></div>
    <div class="stamps">${C.photos.map((id, i) => `<a class="ps zoom" href="${h.src(id)}" data-lb="photos" data-cap="${h.alt(id)}">${h.img(id)}<span><i style="font-style:normal">${h.cap(id)}</i><b>${h.pad(i + 1)}</b></span></a>`).join('')}</div>
  </section>

  <div class="bp" id="contact"><div class="l"><span class="m">Boarding pass · next destination</span><h2>Your <em>inbox.</em></h2><p>${h.esc(C.thanks)}</p></div>
    <div class="r"><span class="m">Passenger: ${C.name}, ${C.suffix}</span><a href="${h.mail()}">${C.email}</a><a href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div></div>
</div>`;
