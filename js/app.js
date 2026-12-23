{
const D = window.PORTFOLIO, P = D.profile;
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hue = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) % 360; };

/* ---------- media ---------- */
function media(m, cls = '') {
  if (!m) return '';
  const h = `style="--h:${hue(m.src || m.youtube)}"`;
  if (m.youtube) return `<div class="m yt ${cls}" ${h}><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.youtube)}" title="${esc(m.caption)}" allowfullscreen loading="lazy"></iframe></div>`;
  if (m.type === 'video') return `<div class="m missing ${cls}" ${h}><video src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ''} playsinline preload="metadata" ${m.loop ? 'muted loop autoplay' : 'controls'}></video></div>`;
  return `<div class="m missing ${cls}" ${h}><img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy" data-zoom data-cap="${esc(m.caption)}"></div>`;
}
const fig = m => `<figure>${media(m)}${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}</figure>`;
const ok = e => { const t = e.target; if (t.tagName === 'IMG' || t.tagName === 'VIDEO') t.closest('.m')?.classList.remove('missing'); };
document.addEventListener('load', ok, true);
document.addEventListener('loadeddata', ok, true);
// Media whose file doesn't exist yet is removed; style.css collapses any container left empty.
document.addEventListener('error', e => {
  const t = e.target, m = (t.tagName === 'IMG' || t.tagName === 'VIDEO') && t.closest('.m');
  if (m) (m.closest('figure') || m).remove();
}, true);
const chips = a => `<div class="chips">${(a || []).map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>`;

/* ---------- views ---------- */
function home() {
  return `
  <section class="band hero"><div class="wrap">
    <h1>${esc(P.name)}<span>${esc(P.role)}</span></h1>
    <p class="intro">${esc(P.intro)}</p>
    <div class="cta"><a class="btn pri" href="#engines">See the engines</a><a class="btn" href="#games">Games</a><a class="btn" href="${esc(P.resume)}" target="_blank" rel="noopener">Résumé</a></div>
    <div class="cap" id="cap" aria-label="A small path tracer running in your browser, split into G-buffer views"><canvas></canvas></div>
  </div></section>

  <section class="band" id="engines" style="background:var(--bg2)"><div class="wrap">
    <div class="sh"><h2>Engines</h2><p>Rendering and engine systems, broken down feature by feature.</p></div>
    <div class="engines">${D.engines.map(e => `
      <article class="eng" style="background:var(--bg)">
        <a href="#${e.id}" aria-label="${esc(e.name)}">${media(e.hero)}</a>
        <div class="bd">
          <div class="meta"><span>${esc(e.period)}</span><span>${esc(e.role)}</span></div>
          <h3><a href="#${e.id}" style="text-decoration:none">${esc(e.name)}</a></h3>
          <p>${esc(e.tagline)}</p>
          ${chips(e.stack)}
          <ul class="feat-list">${e.features.map(f => `<li><a href="#${e.id}-${f.id}">${esc(f.title)}</a></li>`).join('')}</ul>
          <a class="btn go" href="#${e.id}">Explore ${esc(e.short || e.name)}</a>
        </div>
      </article>`).join('')}
    </div>
  </div></section>

  <section class="band" id="games"><div class="wrap">
    <div class="sh"><h2>Games</h2><p>Team and solo game projects.</p></div>
    <div class="games">${D.games.map(g => `
      <a class="gcard" href="#${g.id}">
        ${media({ type: 'image', src: g.cover, caption: g.title })}
        <div class="meta"><span>${esc(g.period)}</span><span>${esc(g.role)}</span>${g.engine ? `<span>${esc(g.engine)}</span>` : ''}</div>
        <h3>${esc(g.title)}</h3><p>${esc(g.tagline)}</p>
      </a>`).join('')}
    </div>
  </div></section>

  <section class="band" id="about" style="background:var(--bg2)"><div class="wrap about">
    <div><h2 style="margin-bottom:24px">About</h2>${P.about.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <aside class="contact">
      <h3>Contact</h3>
      <div><span class="dim">Email</span><br><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></div>
      <div><span class="dim">Based in</span><br>${esc(P.location)}</div>
      ${P.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}
      <a class="btn pri" href="${esc(P.resume)}" target="_blank" rel="noopener" style="justify-self:start">Download résumé</a>
    </aside>
  </div></section>`;
}

function engine(e) {
  return `
  <section class="band"><div class="wrap">
    <a class="back" href="#engines">← All engines</a>
    <div class="dhead">
      <div class="meta"><span>${esc(e.period)}</span><span>${esc(e.role)}</span></div>
      <h1>${esc(e.name)}</h1>
      <p class="tag">${esc(e.tagline)}</p>
      ${chips(e.stack)}
      ${e.repo ? `<a class="btn" href="${esc(e.repo)}" target="_blank" rel="noopener" style="justify-self:start">Source code</a>` : ''}
    </div>
    ${media(e.hero, 'dhero')}
    <p class="lead">${esc(e.summary)}</p>
    <nav class="fnav" aria-label="Features">${e.features.map(f => `<a href="#${e.id}-${f.id}">${esc(f.title)}</a>`).join('')}</nav>
    <div>${e.features.map(f => `
      <article class="feat" id="${e.id}-${f.id}">
        <div class="ftx">
          <h2 style="font-size:clamp(26px,3vw,36px)">${esc(f.title)}</h2>
          <p>${esc(f.summary)}</p>
          ${f.details?.length ? `<ul>${f.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
          ${chips(f.tags)}
        </div>
        <div class="fmed" data-group>
          ${f.media[0] ? fig(f.media[0]) : ''}
          ${f.media.length > 1 ? `<div class="thumbs">${f.media.slice(1).map(fig).join('')}</div>` : ''}
        </div>
      </article>`).join('')}
    </div>
    ${pn(D.engines, e, 'engine')}
  </div></section>`;
}

function game(g) {
  const facts = [['Year', g.period], ['Role', g.role], ['Team', g.team], ['Engine', g.engineId ? `<a href="#${g.engineId}">${esc(g.engine)}</a>` : esc(g.engine)]].filter(f => f[1]);
  return `
  <section class="band"><div class="wrap">
    <a class="back" href="#games">← All games</a>
    <div class="dhead"><h1>${esc(g.title)}</h1><p class="tag">${esc(g.tagline)}</p></div>
    ${media(g.video, 'dhero')}
    <div class="gdet">
      <div>
        <p class="lead">${esc(g.summary)}</p>
        ${g.contributions?.length ? `<h3 style="margin:28px 0 12px">What I built</h3><ul>${g.contributions.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      </div>
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${k === 'Engine' ? v : esc(v)}</dd></div>`).join('')}
        ${(g.links || []).map(l => `<div><dt>Link</dt><dd><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></dd></div>`).join('')}
      </dl>
    </div>
    ${g.images?.length ? `<section class="shots"><h2 style="font-size:28px;margin-bottom:20px">Screenshots</h2><div class="gallery" data-group>${g.images.map(fig).join('')}</div></section>` : ''}
    ${pn(D.games, g, 'game')}
  </div></section>`;
}

function pn(list, cur) {
  const i = list.indexOf(cur), prev = list[i - 1], next = list[i + 1];
  const name = x => x.name || x.title;
  return `<div class="pn">${prev ? `<a class="btn" href="#${prev.id}">← ${esc(name(prev))}</a>` : '<span></span>'}${next ? `<a class="btn" href="#${next.id}">${esc(name(next))} →</a>` : ''}</div>`;
}

/* ---------- routing (plain #name hashes) ---------- */
let view = null;
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const eng = D.engines.find(e => e.id === h || h.startsWith(e.id + '-') && e.features.some(f => `${e.id}-${f.id}` === h));
  const gm = D.games.find(g => g.id === h);
  let key, html;
  if (eng) { key = 'e:' + eng.id; html = () => engine(eng); }
  else if (gm) { key = 'g:' + gm.id; html = () => game(gm); }
  else { key = 'home'; html = home; }
  if (key !== view) {
    view = key; app.innerHTML = html(); window.scrollTo(0, 0);
    document.title = (eng ? eng.name : gm ? gm.title : 'Portfolio') + ' · ' + P.name;
    if (key === 'home') heroRender();
  }
  const el = h && document.getElementById(h);
  if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
}
addEventListener('hashchange', route);
document.getElementById('yr').textContent = new Date().getFullYear();
document.getElementById('nav-resume').href = P.resume;
document.getElementById('foot-links').innerHTML = [{ label: P.email, url: 'mailto:' + P.email }, ...P.links].map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join('');

/* ---------- lightbox ---------- */
const lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
let group = [], gi = 0;
const show = i => { gi = (i + group.length) % group.length; lbImg.src = group[gi].src; lbCap.textContent = group[gi].dataset.cap || ''; };
app.addEventListener('click', e => {
  const img = e.target.closest('img[data-zoom]');
  if (!img || img.closest('.missing') || img.closest('a')) return;
  group = [...(img.closest('[data-group]') || app).querySelectorAll('.m:not(.missing) img[data-zoom]')];
  show(group.indexOf(img)); lb.hidden = false; lb.querySelector('.lb-x').focus();
});
lb.addEventListener('click', e => {
  if (e.target.closest('.lb-p')) show(gi - 1);
  else if (e.target.closest('.lb-n')) show(gi + 1);
  else if (e.target === lb || e.target.closest('.lb-x')) lb.hidden = true;
});
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lb.hidden = true;
  if (e.key === 'ArrowLeft') show(gi - 1);
  if (e.key === 'ArrowRight') show(gi + 1);
});

/* ---------- hero: a tiny path tracer, split into G-buffer views ---------- */
function heroRender() {
  const box = document.getElementById('cap'); if (!box) return;
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  const S = [ // spheres: center xyz, radius, albedo rgb
    [-5.2, .8, -.6, .8, .55, .6, 1], [-3.3, .55, .5, .55, .86, .83, .77], [-1.7, .95, -1.2, .95, .95, .33, .28],
    [.3, .6, .4, .6, .86, .83, .77], [2.1, 1.05, -1, 1.05, .55, .6, 1], [3.6, .45, .9, .45, .95, .33, .28], [5.2, .85, -.2, .85, .86, .83, .77]];
  const SPLIT = [0, .16, .32, .48, 1], NAMES = ['albedo', 'normals', 'depth', 'lit'];
  const sun = norm([-.55, 1, .45]), SUN = [2.6, 2.35, 2.05], SKY = [.32, .36, .45];
  let W, H, hit, acc, spp = 0, raf, sppLbl;
  function norm(v) { const l = Math.hypot(...v); return v.map(x => x / l); }
  function trace(o, d, any) { // returns [t, nx,ny,nz, r,g,b] or null
    let best = null, bt = 1e9;
    for (const s of S) {
      const ox = o[0] - s[0], oy = o[1] - s[1], oz = o[2] - s[2];
      const b = ox * d[0] + oy * d[1] + oz * d[2], c = ox * ox + oy * oy + oz * oz - s[3] * s[3], disc = b * b - c;
      if (disc < 0) continue;
      let t = -b - Math.sqrt(disc); if (t < 1e-3) t = -b + Math.sqrt(disc);
      if (t > 1e-3 && t < bt) { if (any) return true; bt = t; const p = [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t]; best = [t, (p[0] - s[0]) / s[3], (p[1] - s[1]) / s[3], (p[2] - s[2]) / s[3], s[4], s[5], s[6]]; }
    }
    if (!any && d[1] < 0) { const t = -o[1] / d[1]; if (t > 1e-3 && t < bt) { const x = o[0] + d[0] * t, z = o[2] + d[2] * t, k = (Math.floor(x * .7) + Math.floor(z * .7)) & 1 ? .42 : .3; best = [t, 0, 1, 0, k, k, k * 1.04]; } }
    return any ? false : best;
  }
  function setup() {
    const r = box.getBoundingClientRect(); if (!r.width) return;
    W = Math.min(820, Math.round(r.width * .7)); H = Math.round(W * r.height / r.width);
    cv.width = W; cv.height = H; hit = new Array(W * H); acc = new Float32Array(W * H * 3); spp = 0;
    const eye = [0, 2.6, 9.2], fwd = norm([0, -2.05, -9.2]), right = norm([-fwd[2], 0, fwd[0]]), up = [right[1] * fwd[2] - right[2] * fwd[1], right[2] * fwd[0] - right[0] * fwd[2], right[0] * fwd[1] - right[1] * fwd[0]];
    const f = .72, img = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const u = (2 * x / W - 1) * f, v = (1 - 2 * y / H) * f * H / W;
      const d = norm([fwd[0] + u * right[0] + v * up[0], fwd[1] + u * right[1] + v * up[1], fwd[2] + u * right[2] + v * up[2]]);
      const h = trace(eye, d), i = y * W + x, fx = x / W;
      if (h) h.push(eye[0] + d[0] * h[0], eye[1] + d[1] * h[0], eye[2] + d[2] * h[0]);
      hit[i] = h;
      let c = [.05, .052, .06];
      if (h) {
        if (fx < SPLIT[1]) c = [h[4], h[5], h[6]];
        else if (fx < SPLIT[2]) c = [h[1] * .5 + .5, h[2] * .5 + .5, h[3] * .5 + .5];
        else if (fx < SPLIT[3]) { const g = Math.max(0, 1 - (h[0] - 4) / 9); c = [g, g, g]; }
        else c = [0, 0, 0];
      } else if (fx >= SPLIT[3]) c = [.07, .075, .09];
      img.data.set([c[0] * 255, c[1] * 255, c[2] * 255, 255], i * 4);
    }
    ctx.putImageData(img, 0, 0);
    box.querySelectorAll('.lbl,.div').forEach(n => n.remove());
    NAMES.forEach((n, k) => {
      const l = document.createElement('span'); l.className = 'lbl'; l.textContent = box.clientWidth < 600 && k < 3 ? n[0].toUpperCase() : n;
      l.style.left = `calc(${SPLIT[k] * 100}% + 10px)`; box.append(l); if (n === 'lit') sppLbl = l;
      if (k) { const dv = document.createElement('span'); dv.className = 'div'; dv.style.left = SPLIT[k] * 100 + '%'; box.append(dv); }
    });
  }
  function sample() { // one sample per lit pixel: jittered sun (soft shadows) + cosine sky (AO)
    const x0 = Math.ceil(SPLIT[3] * W), img = ctx.getImageData(x0, 0, W - x0, H), w = W - x0;
    spp++;
    for (let y = 0; y < H; y++) for (let x = x0; x < W; x++) {
      const i = y * W + x, h = hit[i], o = (y * w + x - x0) * 4;
      let r = .07, g = .075, b = .09;
      if (h) {
        const p = [h[7] + h[1] * 1e-3, h[8] + h[2] * 1e-3, h[9] + h[3] * 1e-3], n = [h[1], h[2], h[3]];
        const l = norm([sun[0] + (Math.random() - .5) * .18, sun[1] + (Math.random() - .5) * .18, sun[2] + (Math.random() - .5) * .18]);
        const nl = Math.max(0, n[0] * l[0] + n[1] * l[1] + n[2] * l[2]), vis = nl > 0 && !trace(p, l, true) ? nl : 0;
        const a = Math.random() * 6.2832, rr = Math.sqrt(Math.random()), z = Math.sqrt(1 - rr * rr);
        const t = Math.abs(n[0]) > .9 ? [0, 1, 0] : [1, 0, 0], u = norm([n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]]), v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
        const sd = [u[0] * Math.cos(a) * rr + v[0] * Math.sin(a) * rr + n[0] * z, u[1] * Math.cos(a) * rr + v[1] * Math.sin(a) * rr + n[1] * z, u[2] * Math.cos(a) * rr + v[2] * Math.sin(a) * rr + n[2] * z];
        const sky = trace(p, sd, true) ? 0 : 1;
        r = h[4] * (SUN[0] * vis + SKY[0] * sky); g = h[5] * (SUN[1] * vis + SKY[1] * sky); b = h[6] * (SUN[2] * vis + SKY[2] * sky);
      }
      acc[i * 3] += r; acc[i * 3 + 1] += g; acc[i * 3 + 2] += b;
      const tm = c => 255 * Math.pow((c / spp) / (1 + c / spp), 1 / 2.2);
      img.data[o] = tm(acc[i * 3]); img.data[o + 1] = tm(acc[i * 3 + 1]); img.data[o + 2] = tm(acc[i * 3 + 2]); img.data[o + 3] = 255;
    }
    ctx.putImageData(img, x0, 0);
    if (sppLbl) sppLbl.textContent = `lit · ${spp} spp`;
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop() { if (!cv.isConnected) return; sample(); if (spp < 384) raf = requestAnimationFrame(loop); }
  function start() { cancelAnimationFrame(raf); setup(); if (!W) return; if (still) { for (let k = 0; k < 48; k++) sample(); } else loop(); }
  let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(start, 150); }).observe(box);
}

route();
}
