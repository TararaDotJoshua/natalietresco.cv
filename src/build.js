#!/usr/bin/env node
// Generates the portfolio as a single static page: site/index.html.
// Usage: node src/build.js
const fs = require('fs');
const path = require('path');
const C = require('./content');
const dims = require('./images.json');

// OUT + EAGER are only used to render review screenshots; the normal build writes into site/.
const ROOT = process.env.OUT || path.join(__dirname, '..', 'site');
const URL = 'https://natalietresco.cv/'; // the live address, used for link previews
const EAGER = !!process.env.EAGER;
const SMALL = 640; // width of the copies in assets/img/sm, made by prep-images.sh
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Helpers handed to every design
const h = {
  esc,
  src: (id) => `assets/img/${id}.jpg`,
  alt: (id) => esc(C.images[id] || ''),
  // plain image
  // srcset/sizes attributes: a 640px copy for phones and thumbnails, the full image otherwise
  srcset(id, sizes = '100vw') {
    const [w] = dims[id] || [1];
    return w > SMALL ? `srcset="assets/img/sm/${id}.jpg ${SMALL}w, assets/img/${id}.jpg ${w}w" sizes="${sizes}"` : '';
  },
  img(id, cls = '', eager = false, sizes) {
    const [w, hh] = dims[id] || [1, 1];
    return `<img src="assets/img/${id}.jpg"${sizes ? ' ' + h.srcset(id, sizes) : ''} alt="${h.alt(id)}" width="${w}" height="${hh}"${cls ? ` class="${cls}"` : ''}${eager ? ' fetchpriority="high"' : EAGER ? '' : ' loading="lazy" decoding="async"'}>`;
  },
  // image that opens in the shared lightbox
  zoom(id, cls = '', inner = '', group = '', sizes) {
    return `<a class="zoom${cls ? ' ' + cls : ''}" href="assets/img/${id}.jpg" data-lb="${group}" data-cap="${h.alt(id)}">${h.img(id, '', false, sizes)}${inner}</a>`;
  },
  // a project's cover image; clicking it pages through every image in that project
  album(p, cls = '', inner = '', shown = 1) {
    const vis = p.images.slice(0, shown).map((id, i) => h.zoom(id, i === 0 ? cls : '', i === 0 ? inner : '', p.id)).join('');
    const rest = p.images.slice(shown).map((id) => `<a hidden href="assets/img/${id}.jpg" data-lb="${p.id}" data-cap="${h.alt(id)}"></a>`).join('');
    return vis + rest;
  },
  cap: (id) => esc(C.captions[id] || ''),
  ratio: (id) => { const [w, hh] = dims[id] || [1, 1]; return w / hh; },
  list: (arr, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`,
  mail: () => `mailto:${C.email}`,
  pad: (n) => String(n).padStart(2, '0'),
};

const d = require('./page');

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
@media(max-width:620px){#lb{padding:12px 12px 84px}#lb img{max-width:100%;max-height:72dvh}#lb p{font-size:13px}#lb .p,#lb .n{top:auto;bottom:calc(16px + env(safe-area-inset-bottom));width:52px;height:52px}#lb .p{left:calc(50% - 64px)}#lb .n{right:calc(50% - 64px)}#lb .x{top:calc(10px + env(safe-area-inset-top));right:10px}}
@media print{#lb{display:none!important}}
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
  var sx=0,sy=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
  lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){if(links.length>1)show(dx<0?i+1:i-1);}else if(dy>90&&dy>Math.abs(dx)*1.5)close();},{passive:true});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
})();
(function(){
  var shot=/[?&]shot/.test(location.search);
  if(shot){[].forEach.call(document.images,function(m){m.loading='eager'});}
  var els=document.querySelectorAll('[data-rv]');if(!els.length)return;
  if(shot||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){io.observe(e)});
})();
`;

function page() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(C.name)}, ${C.suffix} — ${esc(C.role)}</title>
<meta name="description" content="${esc(C.heroLede)}">
<meta name="theme-color" content="${d.palette[0]}">
<link rel="canonical" href="${URL}">
<meta property="og:type" content="website">
<meta property="og:url" content="${URL}">
<meta property="og:title" content="${esc(C.name)}, ${C.suffix} — ${esc(C.role)}">
<meta property="og:description" content="${esc(C.heroLede)}">
<meta property="og:image" content="${URL}assets/img/headshot.jpg">
<meta name="twitter:card" content="summary">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${d.fonts}" rel="stylesheet">
<style>${BASE_CSS}${d.css}</style>
<noscript><style>[data-rv]{opacity:1!important;transform:none!important}</style></noscript>
</head>
<body>
${d.html(C, h)}
<script>${BASE_JS}${d.js || ''}</script>
</body>
</html>
`;
}

fs.mkdirSync(ROOT, { recursive: true });
fs.writeFileSync(path.join(ROOT, 'index.html'), page());
console.log(`built ${path.join(ROOT, 'index.html')}`);
