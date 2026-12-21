// Chooser page: one card per design direction.
module.exports = (C, designs, h) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${C.name} — Portfolio design directions</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*,*::before,*::after{box-sizing:border-box}
body{margin:0;background:#f6f1fb;color:#24102e;font:400 16px/1.55 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:1280px;margin:0 auto;padding:0 clamp(20px,4vw,48px)}
header{padding:clamp(48px,8vw,96px) 0 clamp(28px,4vw,48px)}
header p.k{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#7a3fd1;font-weight:600;margin:0 0 14px}
h1{font:300 clamp(40px,6vw,84px)/1 Fraunces,Georgia,serif;letter-spacing:-.03em;margin:0 0 18px;color:#3d1459}
h1 em{color:#8e5bd0}
header p{max-width:62ch;margin:0;font-size:18px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:26px;padding-bottom:90px}
a.card{display:flex;flex-direction:column;background:#fff;border-radius:18px;overflow:hidden;text-decoration:none;color:inherit;box-shadow:0 1px 0 #3d145914,0 12px 34px -18px #3d145955;transition:transform .25s,box-shadow .25s}
a.card:hover{transform:translateY(-4px);box-shadow:0 1px 0 #3d145914,0 26px 50px -20px #3d145988}
a.card:focus-visible{outline:3px solid #8e5bd0;outline-offset:3px}
.shot{aspect-ratio:16/10;background:#e7dbf7;overflow:hidden;border-bottom:1px solid #3d145914}
.shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.shot .ph{width:100%;height:100%;display:flex}.shot .ph i{flex:1}
.body{padding:20px 22px 22px;display:flex;flex-direction:column;gap:10px;flex:1}
.body .n{font:500 13px/1 Inter;letter-spacing:.14em;color:#7a3fd1}
.body h2{font:400 28px/1.1 Fraunces,Georgia,serif;letter-spacing:-.02em;margin:0;color:#3d1459}
.body p{margin:0;font-size:15px;color:#4b3a59}
.meta{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:auto;padding-top:12px}
.sw{display:flex}.sw i{width:22px;height:22px;border-radius:50%;margin-left:-6px;border:2px solid #fff;box-shadow:0 0 0 1px #3d145922}.sw i:first-child{margin-left:0}
.tags{display:flex;gap:6px;flex-wrap:wrap}.tags span{font-size:12px;padding:3px 9px;border-radius:99px;background:#f1e9fb;color:#4a1a6b}
.type{font-size:12px;color:#6b5a78}
footer{border-top:1px solid #3d14591f;padding:26px 0 60px;font-size:14px;color:#6b5a78}
</style>
</head>
<body>
<div class="wrap">
<header>
  <p class="k">Portfolio · ${designs.length} design directions</p>
  <h1>${C.name}, <em>${C.suffix}</em></h1>
  <p>Ten ways to present the same portfolio — same words, same photos, ten different personalities, all built around purple. Open any card to see the full site; use the pill at the bottom of each page to flip between directions.</p>
</header>
<main class="grid">
${designs.map((d, i) => `<a class="card" href="${d.slug}/">
  <div class="shot"><img src="assets/previews/${d.slug}.jpg" alt="Preview of the ${h.esc(d.name)} direction" loading="lazy" onerror="this.outerHTML='<div class=ph>${d.palette.map((c) => `<i style=background:${c}></i>`).join('')}</div>'"></div>
  <div class="body">
    <span class="n">${h.pad(i + 1)}</span>
    <h2>${h.esc(d.name)}</h2>
    <p>${h.esc(d.blurb)}</p>
    <div class="tags">${d.mood.map((m) => `<span>${h.esc(m)}</span>`).join('')}</div>
    <div class="meta"><div class="sw">${d.palette.map((c) => `<i style="background:${c}"></i>`).join('')}</div><span class="type">${h.esc(d.type)}</span></div>
  </div>
</a>`).join('\n')}
</main>
<footer>Content is shared across every direction (site/src/content.js). Rebuild with <code>node site/src/build.js</code>.</footer>
</div>
</body>
</html>
`;
