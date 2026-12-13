{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* reveal */
const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.rv,.el').forEach(el => ro.observe(el));

/* progress + nav state */
const prog = $('#prog'), nav = $('.nav');
const onScroll = () => {
  const h = document.documentElement, max = h.scrollHeight - innerHeight;
  if (prog) prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  if (nav) nav.classList.toggle('scrolled', scrollY > 40);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* active link indicator */
const links = $$('.links a'), ind = $('.ind');
const place = a => { if (!ind || !a) return; ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; ind.style.opacity = 1; };
if (links.length) {
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); place(links.find(a => a.hash === '#' + e.target.id)); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const t = $(a.hash); if (t) so.observe(t); });
}

/* mobile menu */
const ovl = $('.ovl'), mb = $('.menu-btn');
if (ovl && mb) {
  const set = o => { ovl.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : ''; mb.setAttribute('aria-expanded', o); };
  mb.addEventListener('click', () => set(true));
  $('.x', ovl).addEventListener('click', () => set(false));
  $$('a', ovl).forEach(a => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}

/* hero video: sound, floating speaker while scrolling */
const stage = $('.stage'), vid = stage && $('video', stage), snd = $('.snd'), hero = $('.hero');
if (vid) {
  let closed = false;
  const ui = () => snd.classList.toggle('on', !vid.muted);
  vid.muted = false;
  vid.play().catch(() => { vid.muted = true; vid.play().catch(() => {}); }).finally(ui);
  const unlock = () => { if (vid.muted && !closed) { vid.muted = false; vid.play().catch(() => {}); ui(); } off(); };
  const off = () => ['pointerdown', 'keydown', 'touchend'].forEach(t => removeEventListener(t, unlock));
  ['pointerdown', 'keydown', 'touchend'].forEach(t => addEventListener(t, unlock, { once: true }));
  snd.addEventListener('click', e => { e.stopPropagation(); vid.muted = !vid.muted; if (!vid.muted) vid.play(); ui(); });
  $('.cls', stage).addEventListener('click', () => { closed = true; vid.pause(); stage.classList.remove('float'); stage.hidden = true; });
  new IntersectionObserver(([e]) => {
    if (closed) return;
    const inHero = e.intersectionRatio >= 0.35;
    stage.classList.toggle('float', !inHero);
  }, { threshold: [0, .35, .6] }).observe(hero);
}

/* ID card: pendulum swing + flip */
const sw = $('.swing'), idc = $('.idc');
if (sw && idc) {
  let a = 0, v = 0, lastX = null, t0 = performance.now();
  const flip = () => { const f = idc.classList.toggle('flip'); idc.setAttribute('aria-pressed', f); };
  idc.addEventListener('click', flip);
  idc.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  if (matchMedia('(hover:hover)').matches) { idc.addEventListener('mouseenter', () => idc.classList.add('flip')); idc.addEventListener('mouseleave', () => idc.classList.remove('flip')); }
  addEventListener('pointermove', e => { if (lastX !== null) v += Math.max(-1.2, Math.min(1.2, (e.clientX - lastX) * 0.02)); lastX = e.clientX; }, { passive: true });
  if (!RM) {
    const loop = now => { const t = (now - t0) / 1000; v += -a * 0.02; v *= 0.94; a += v; const idle = Math.sin(t * 1.3) * 1.2; sw.style.transform = `rotate(${(a + idle).toFixed(2)}deg)`; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
}

/* skills */
const EL = window.SKILLS || [], det = $('.insp');
if (det) {
  const show = i => {
    const s = EL[i]; $$('.el').forEach(b => b.classList.toggle('sel', +b.dataset.i === i));
    const lg = $('.logo', det); lg.replaceWith(lg.cloneNode(false)); const L = $('.logo', det);
    if (s.logo) { const im = new Image(); im.src = 'assets/logos/' + s.logo + '.svg'; im.alt = ''; L.append(im); } else { L.innerHTML = s.svg; }
    $('h3', det).textContent = s.name; $('.fam', det).textContent = s.fam; $('.desc', det).textContent = s.desc; $('.used span', det).textContent = s.used;
  };
  $$('.el').forEach(b => { b.addEventListener('mouseenter', () => show(+b.dataset.i)); b.addEventListener('focus', () => show(+b.dataset.i)); b.addEventListener('click', () => show(+b.dataset.i)); });
  $$('#skills .chip').forEach(c => c.addEventListener('click', () => {
    $$('#skills .chip').forEach(o => { o.classList.toggle('on', o === c); o.setAttribute('aria-pressed', o === c); });
    const f = c.dataset.f; $$('.el').forEach(b => b.classList.toggle('dim', f !== 'all' && b.dataset.f !== f));
  }));
  show(0);
}

/* work accordion */
const pns = $$('.pn');
const openP = p => pns.forEach(o => { const on = o === p; o.classList.toggle('open', on); o.setAttribute('aria-expanded', on); });
pns.forEach(p => {
  p.addEventListener('click', () => openP(p));
  p.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === p) { e.preventDefault(); openP(p); } });
  if (matchMedia('(hover:hover) and (min-width:901px)').matches) p.addEventListener('mouseenter', () => openP(p));
});

/* journey filter */
$$('#experience .chip').forEach(c => c.addEventListener('click', () => {
  $$('#experience .chip').forEach(o => { o.classList.toggle('on', o === c); o.setAttribute('aria-pressed', o === c); });
  const j = c.dataset.j; $$('.st').forEach(s => s.classList.toggle('off', j !== 'all' && s.dataset.k !== j));
}));

/* 3D tilt */
if (!RM && matchMedia('(hover:hover)').matches) {
  $$('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg');
      el.style.setProperty('--gx', (x * 100 + 50) + '%'); el.style.setProperty('--gy', (y * 100 + 50) + '%'); el.classList.add('tilting');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.classList.remove('tilting'); });
  });
  /* hero depth parallax */
  const hs = $('.stage-ph'), gh = $('.ghost');
  if (hs) addEventListener('pointermove', e => {
    if (scrollY > innerHeight) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    hs.style.transform = `perspective(1400px) rotateY(${x * 10}deg) rotateX(${-y * 5}deg)`;
    if (gh) gh.style.transform = `translate(calc(-50% + ${-x * 40}px), calc(-46% + ${-y * 20}px))`;
  }, { passive: true });
}

/* timeline spine */
const tl = $('.tl');
if (tl) {
  const sts = $$('.st', tl);
  const upd = () => {
    const r = tl.getBoundingClientRect(), mid = innerHeight * 0.6;
    const p = Math.max(0, Math.min(1, (mid - r.top) / r.height)); tl.style.setProperty('--p', p);
    sts.forEach(s => s.classList.toggle('lit', s.getBoundingClientRect().top < mid));
  };
  addEventListener('scroll', upd, { passive: true }); upd();
}

/* achievements: pinned horizontal travel + count-up */
const pin = $('.pin'), track = $('.track');
if (pin && track) {
  const cards = $$('.ac', track), bar = $('.apb');
  const size = () => { const travel = Math.max(0, track.scrollWidth - innerWidth); pin.style.setProperty('--travel', travel + 'px'); return travel; };
  let travel = size(); addEventListener('resize', () => { travel = size(); });
  const ease = t => 1 - Math.pow(1 - t, 4);
  const count = el => {
    const to = +el.dataset.to, suf = el.dataset.suf || '', dec = (el.dataset.to.split('.')[1] || '').length, t0 = performance.now();
    const fmt = x => (dec ? x.toFixed(dec) : Math.round(x).toLocaleString('en-US')) + suf;
    if (RM) { el.textContent = fmt(to); return; }
    const step = n => { const t = Math.min(1, (n - t0) / 1400); el.textContent = fmt(to * ease(t)); if (t < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const co = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const b = $('.big[data-to]', e.target); if (b) count(b); co.unobserve(e.target); } }), { threshold: .5 });
  cards.forEach(c => co.observe(c));
  const upd = () => {
    const r = pin.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, travel)));
    track.style.transform = `translateX(${-p * travel}px)`; if (bar) bar.style.setProperty('--ap', p);
    const cx = innerWidth / 2; let best = null, bd = 1e9;
    cards.forEach(c => { const b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - cx); if (d < bd) { bd = d; best = c; } });
    cards.forEach(c => { const b = c.getBoundingClientRect(), d = (b.left + b.width / 2 - cx) / innerWidth; c.classList.toggle('near', c === best); if (!RM) c.style.transform = `translateY(${c === best ? -12 : 0}px) rotateY(${Math.max(-28, Math.min(28, -d * 40)).toFixed(1)}deg) scale(${(1 - Math.min(.12, Math.abs(d) * .15)).toFixed(3)})`; });
  };
  addEventListener('scroll', upd, { passive: true }); upd();
}

/* contact: hopping letters + copy */
$$('.ct h2 .ch').forEach(c => c.addEventListener('mouseenter', () => { if (RM) return; c.classList.add('hop'); setTimeout(() => c.classList.remove('hop'), 380); }));
const cp = $('.copy');
if (cp) cp.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(cp.dataset.v); cp.textContent = 'Copied ✓'; } catch { cp.textContent = 'Select and copy'; }
  setTimeout(() => cp.textContent = 'Copy', 2000);
});

/* code viewer */
$$('.cv').forEach(cv => {
  const pre = $('pre', cv), btns = $$('.tabs button[data-f]', cv); let cur = '';
  const load = async b => {
    btns.forEach(o => o.classList.toggle('on', o === b));
    pre.textContent = 'Loading…';
    try { const t = await (await fetch(b.dataset.f)).text(); cur = t; pre.textContent = ''; t.replace(/\n$/, '').split('\n').forEach(l => { const s = document.createElement('span'); s.textContent = l || ' '; pre.append(s); }); }
    catch { pre.textContent = 'This file could not be loaded here. It is in the GitHub repository.'; }
  };
  btns.forEach(b => b.addEventListener('click', () => load(b)));
  const c = $('.cp', cv); if (c) c.addEventListener('click', async () => { try { await navigator.clipboard.writeText(cur); c.textContent = 'Copied ✓'; } catch { c.textContent = 'Copy failed'; } setTimeout(() => c.textContent = 'Copy', 1800); });
  if (btns[0]) load(btns[0]);
});
}
