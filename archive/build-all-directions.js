#!/usr/bin/env node
// Generates one static page per design direction plus the chooser index.
// Usage: node site/src/build.js
const fs = require('fs');
const path = require('path');
const C = require('./content');
const dims = require('./images.json');

// OUT + EAGER are only used to render review screenshots; the normal build writes into site/.
const ROOT = process.env.OUT || path.join(__dirname, '..');
const EAGER = !!process.env.EAGER;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Helpers handed to every design
const h = {
  esc,
  src: (id) => `../assets/img/${id}.jpg`,
  alt: (id) => esc(C.images[id] || ''),
  // plain image
  img(id, cls = '', eager = false) {
    const [w, hh] = dims[id] || [1, 1];
    return `<img src="../assets/img/${id}.jpg" alt="${h.alt(id)}" width="${w}" height="${hh}"${cls ? ` class="${cls}"` : ''}${eager ? ' fetchpriority="high"' : EAGER ? '' : ' loading="lazy" decoding="async"'}>`;
  },
  // image that opens in the shared lightbox
  zoom(id, cls = '', inner = '', group = '') {
    return `<a class="zoom${cls ? ' ' + cls : ''}" href="../assets/img/${id}.jpg" data-lb="${group}" data-cap="${h.alt(id)}">${h.img(id)}${inner}</a>`;
  },
  // a project's cover image; clicking it pages through every image in that project
  album(p, cls = '', inner = '', shown = 1) {
    const vis = p.images.slice(0, shown).map((id, i) => h.zoom(id, i === 0 ? cls : '', i === 0 ? inner : '', p.id)).join('');
    const rest = p.images.slice(shown).map((id) => `<a hidden href="../assets/img/${id}.jpg" data-lb="${p.id}" data-cap="${h.alt(id)}"></a>`).join('');
    return vis + rest;
  },
  cap: (id) => esc(C.captions[id] || ''),
  ratio: (id) => { const [w, hh] = dims[id] || [1, 1]; return w / hh; },
  list: (arr, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`,
  mail: () => `mailto:${C.email}`,
  pad: (n) => String(n).padStart(2, '0'),
};

const designs = fs.readdirSync(path.join(__dirname, 'designs')).filter((f) => /^\d\d-.*\.js$/.test(f)).sort()
  .map((f) => ({ slug: f.replace(/\.js$/, ''), ...require('./designs/' + f) }));

const BASE_CSS = `
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img{max-width:100%;height:auto;display:block}
a{color:inherit}
h1,h2,h3,h4,p,ul,ol,figure,blockquote{margin:0}
ul{padding:0;list-style:none}
.zoom{display:block;cursor:zoom-in}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
:focus-visible{outline:3px solid #b98cff;outline-offset:3px}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
/* shared lightbox */
#lb{position:fixed;inset:0;z-index:999;display:none;align-items:center;justify-content:center;background:rgba(18,6,32,.93);padding:4vmin;flex-direction:column;gap:14px}
#lb.on{display:flex}
#lb img{max-width:92vw;max-height:82vh;width:auto;height:auto;border-radius:6px;box-shadow:0 20px 80px rgba(0,0,0,.6)}
#lb p{color:#eadcff;font:500 14px/1.4 system-ui,sans-serif;text-align:center;max-width:70ch}
#lb button{position:absolute;background:rgba(255,255,255,.12);color:#fff;border:0;width:46px;height:46px;border-radius:50%;font-size:22px;cursor:pointer}
#lb button:hover{background:rgba(255,255,255,.25)}
#lb .x{top:18px;right:18px}#lb .p{left:18px;top:50%}#lb .n{right:18px;top:50%}
/* direction switcher */
#sw{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:900;display:flex;align-items:center;gap:2px;background:rgba(24,10,40,.88);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:999px;padding:5px;font:600 12px/1 system-ui,-apple-system,sans-serif;color:#fff;box-shadow:0 8px 30px rgba(20,0,50,.35);letter-spacing:.01em;white-space:nowrap}
#sw a{color:#fff;text-decoration:none;padding:9px 13px;border-radius:999px;opacity:.85}
#sw a:hover{background:rgba(255,255,255,.16);opacity:1}
#sw span{padding:0 10px;opacity:.7;font-weight:500}
@media print{#sw,#lb{display:none!important}}
`;

const BASE_JS = `
(function(){
  var all=[].slice.call(document.querySelectorAll('a[data-lb]'));if(!all.length)return;var links=all;
  var lb=document.createElement('div');lb.id='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image viewer');
  lb.innerHTML='<button class="x" aria-label="Close">\\u00d7</button><button class="p" aria-label="Previous image">\\u2039</button><button class="n" aria-label="Next image">\\u203a</button><img alt=""><p></p>';
  document.body.appendChild(lb);var im=lb.querySelector('img'),cp=lb.querySelector('p'),i=0,last=null;
  function show(k){i=(k+links.length)%links.length;im.src=links[i].href;im.alt=links[i].dataset.cap||'';cp.textContent=(links[i].dataset.cap||'')+(links.length>1?'  ·  '+(i+1)+' / '+links.length:'');}
  function open(a){last=document.activeElement;var g=a.dataset.lb||'';links=all.filter(function(x){return (x.dataset.lb||'')===g});var one=links.length<2;lb.querySelector('.p').style.display=lb.querySelector('.n').style.display=one?'none':'';show(links.indexOf(a));lb.classList.add('on');lb.querySelector('.x').focus();document.body.style.overflow='hidden';}
  function close(){lb.classList.remove('on');document.body.style.overflow='';if(last)last.focus();}
  all.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a);});});
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('x'))close();else if(e.target.classList.contains('p'))show(i-1);else if(e.target.classList.contains('n'))show(i+1);});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
})();
(function(){
  var shot=/[?&]shot/.test(location.search);
  if(shot){[].forEach.call(document.images,function(m){m.loading='eager'});var s=document.getElementById('sw');if(s)s.style.display='none';}
  var els=document.querySelectorAll('[data-rv]');if(!els.length)return;
  if(shot||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){io.observe(e)});
})();
`;

function page(d, i) {
  const prev = designs[(i - 1 + designs.length) % designs.length];
  const next = designs[(i + 1) % designs.length];
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(C.name)}, ${C.suffix} — ${esc(C.role)}</title>
<meta name="description" content="${esc(C.intro)}">
<meta name="theme-color" content="${d.palette[0]}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${d.fonts}" rel="stylesheet">
<style>${BASE_CSS}${d.css}</style>
<noscript><style>[data-rv]{opacity:1!important;transform:none!important}</style></noscript>
</head>
<body>
${d.html(C, h)}
<nav id="sw" aria-label="Design directions">
  <a href="../${prev.slug}/" aria-label="Previous direction: ${esc(prev.name)}">←</a>
  <a href="../">All directions</a>
  <span>${h.pad(i + 1)} · ${esc(d.name)}</span>
  <a href="../${next.slug}/" aria-label="Next direction: ${esc(next.name)}">→</a>
</nav>
<script>${BASE_JS}${d.js || ''}</script>
</body>
</html>
`;
}

designs.forEach((d, i) => {
  const dir = path.join(ROOT, d.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(d, i));
});

const indexTpl = require('./index-page');
fs.writeFileSync(path.join(ROOT, 'index.html'), indexTpl(C, designs, h));
console.log(`built ${designs.length} directions → ${ROOT}`);
