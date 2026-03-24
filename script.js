/* ── KAUÃ JHEFFERSON — script.js v2 ── */

// ── CURSOR
const cur = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px';
  cur.style.top  = e.clientY + 'px';
});

// ── NAV SCROLL
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('stuck', window.scrollY > 60);
  highlightNav();
}, { passive: true });

// ── NAV ACTIVE LINK
function highlightNav() {
  const links = document.querySelectorAll('.nav-list a');
  let current = '';
  document.querySelectorAll('section[id]').forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
  });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}

// ── MOBILE DRAWER
const burger    = document.getElementById('burger');
const drawer    = document.getElementById('drawer');
const drawerX   = document.getElementById('drawerClose');
const veil      = document.getElementById('drawerVeil');

function openDrawer() {
  drawer.classList.add('open');
  veil.classList.add('show');
  burger.classList.add('on');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  drawer.classList.remove('open');
  veil.classList.remove('show');
  burger.classList.remove('on');
  document.body.style.overflow = '';
}

burger.addEventListener('click', openDrawer);
drawerX.addEventListener('click', closeDrawer);
veil.addEventListener('click', closeDrawer);
document.querySelectorAll('.dl').forEach(l => l.addEventListener('click', closeDrawer));

// ── SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) {
      e.preventDefault();
      window.scrollTo({ top: t.offsetTop - 74, behavior: 'smooth' });
    }
  });
});

// ── SKILL BARS (ativam quando entram na viewport)
const barObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.querySelectorAll('.bar-fill').forEach(f => {
        f.style.width = f.dataset.w + '%';
      });
      barObs.unobserve(en.target);
    }
  });
}, { threshold: 0.25 });

document.querySelectorAll('.tech-card').forEach(c => barObs.observe(c));

// ── SCROLL REVEAL GERAL
const revObs = new IntersectionObserver(entries => {
  entries.forEach((en, i) => {
    if (en.isIntersecting) {
      en.target.style.transitionDelay = (i % 6) * 0.07 + 's';
      en.target.classList.add('in');
      revObs.unobserve(en.target);
    }
  });
}, { threshold: 0.1 });

[
  '.tech-card',
  '.proj-card',
  '.cc',
  '.sobre-grid',
  '.cv-strip',
  '.hero-available',
].forEach(sel => {
  document.querySelectorAll(sel).forEach(el => {
    el.classList.add('reveal');
    revObs.observe(el);
  });
});

// ── MOUSE GLOW NOS PROJ CARDS
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100) + '%');
  });
});

// ── FOTO: fallback se background-image não carregar
const pImg      = document.getElementById('profileImg');
const pFallback = document.getElementById('pFallback');

if (pImg && pFallback) {
  const bgUrl = pImg.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/, '$1');
  if (bgUrl) {
    const tester = new Image();
    tester.onload  = () => { pImg.style.display = 'block'; pFallback.style.display = 'none'; };
    tester.onerror = () => { pImg.style.display = 'none';  pFallback.style.display = 'flex'; };
    tester.src = bgUrl;
  }
}

console.log('%c Kauã Jhefferson · Portfolio ', 'background:#7c3aed;color:#fff;padding:5px 10px;border-radius:4px;');