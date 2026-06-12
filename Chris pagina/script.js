/* ============================================================
   DELTARUNE — Script v2
   ============================================================ */

// ── Custom Cursor ──────────────────────────────────────────
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

// ── Detect touch device ───────────────────────────────────
const isTouch = () => window.matchMedia('(max-width: 640px)').matches || navigator.maxTouchPoints > 0;

// ── Hamburger menu ─────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Tap-to-flip character cards on mobile ─────────────────
document.querySelectorAll('.char-card').forEach(card => {
  card.addEventListener('click', () => {
    if (!isTouch()) return;
    card.classList.toggle('flipped');
  });
});

// ── Loading screen ────────────────────────────────────────
(function initLoader() {
  const screen = document.getElementById('loadScreen');
  const fill   = document.getElementById('loadBarFill');
  const dots   = document.getElementById('loadDots');
  let pct = 0;
  const dotSeq = ['', '.', '..', '...'];
  let dotIdx = 0;

  const dotTimer = setInterval(() => {
    dots.textContent = dotSeq[dotIdx++ % dotSeq.length];
  }, 300);

  const barTimer = setInterval(() => {
    pct += Math.random() * 18 + 4;
    if (pct >= 100) { pct = 100; clearInterval(barTimer); clearInterval(dotTimer); }
    fill.style.width = Math.min(pct, 100) + '%';
    if (pct >= 100) {
      setTimeout(() => {
        screen.classList.add('done');
        setTimeout(() => screen.remove(), 500);
      }, 300);
    }
  }, 120);
})();

// ── Heart trail ───────────────────────────────────────────
let lastHeartTime = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastHeartTime < 80) return;
  lastHeartTime = now;
  const h = document.createElement('div');
  h.className   = 'heart-trail';
  h.textContent = '♥';
  h.style.left  = e.clientX + 'px';
  h.style.top   = e.clientY + 'px';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 700);
});

// ── Mute button ───────────────────────────────────────────
const muteBtn = document.getElementById('muteBtn');
let bgMuted = false;
muteBtn.addEventListener('click', () => {
  const bg = document.getElementById('bgMusic');
  bgMuted = !bgMuted;
  bg.muted = bgMuted;
  muteBtn.textContent = bgMuted ? '✕' : '♪';
  muteBtn.classList.toggle('muted', bgMuted);
});

// ── Scroll to top ──────────────────────────────────────────
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Easter egg (type RALSEI) ───────────────────────────────
let easterBuffer = '';
let easterOpen   = false;
const easterEgg  = document.getElementById('easterEgg');

document.addEventListener('keydown', e => {
  if (easterOpen) {
    easterOpen = false;
    easterEgg.classList.remove('active');
    easterBuffer = '';
    const bg = document.getElementById('bgMusic');
    if (bg && !bgMuted) bg.play().catch(() => {});
    return;
  }
  easterBuffer = (easterBuffer + e.key.toUpperCase()).slice(-6);
  if (easterBuffer === 'RALSEI') {
    easterOpen = true;
    easterEgg.classList.add('active');
    easterBuffer = '';
    const bg = document.getElementById('bgMusic');
    if (bg) bg.pause();
  }
});

// ── Particle Canvas ────────────────────────────────────────
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
class Particle {
  constructor() { this.reset(true); }
  reset(init) {
    this.x    = Math.random() * canvas.width;
    this.y    = init ? Math.random() * canvas.height : canvas.height + 10;
    this.size = Math.random() * 1.5 + .3;
    this.vy   = -(Math.random() * .5 + .2);
    this.vx   = (Math.random() - .5) * .3;
    this.life = 0;
    this.max  = Math.random() * 200 + 100;
    const r   = Math.random();
    this.color = r < .55 ? `255,255,255` : r < .8 ? `77,143,255` : `255,224,51`;
  }
  update() {
    this.x += this.vx; this.y += this.vy; this.life++;
    if (this.life > this.max || this.y < -5) this.reset(false);
  }
  draw() {
    const a = Math.sin((this.life / this.max) * Math.PI) * .35;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${a})`;
    ctx.fill();
  }
}
for (let i = 0; i < 80; i++) particles.push(new Particle());

(function animPart() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animPart);
})();

// ── Splash typewriter ──────────────────────────────────────
const splashLines = [
  'Bienvenido al Mundo Oscuro...',
  'Un capítulo a la vez.',
  '¿Realmente controlas a Kris?',
];
let splashIdx = 0, splashChar = 0, splashDel = false;
const splashEl = document.getElementById('splashMsg');

function tickSplash() {
  const t = splashLines[splashIdx];
  if (!splashDel) {
    splashEl.textContent = t.slice(0, ++splashChar);
    if (splashChar >= t.length) { splashDel = true; setTimeout(tickSplash, 2200); return; }
  } else {
    splashEl.textContent = splashEl.textContent.slice(0, -1);
    if (!splashEl.textContent.length) {
      splashDel = false; splashChar = 0;
      splashIdx = (splashIdx + 1) % splashLines.length;
      setTimeout(tickSplash, 350); return;
    }
  }
  setTimeout(tickSplash, splashDel ? 25 : 55);
}
setTimeout(tickSplash, 1800);

// ── Splash → Main ─────────────────────────────────────────
const splash  = document.getElementById('splash');
const main    = document.getElementById('mainContent');
const navbar  = document.getElementById('navbar');
const footer  = document.getElementById('siteFooter');

function enterSite() {
  // play enter sound
  const enterSound = new Audio('MEDIA/Sonido Entrar/Sonido entrar.mp3');
  enterSound.play().catch(() => {});

  // start background music after enter sound finishes
  const bgMusic = document.getElementById('bgMusic');
  bgMusic.volume = 0.35;
  enterSound.addEventListener('ended', () => bgMusic.play().catch(() => {}));
  // fallback in case ended doesn't fire
  setTimeout(() => { if (bgMusic.paused) bgMusic.play().catch(() => {}); }, 3000);

  // white flash
  const flash = document.getElementById('flashOverlay');
  flash.classList.add('flash');

  setTimeout(() => {
    splash.style.transition = 'opacity .4s ease';
    splash.style.opacity    = '0';
  }, 150);

  setTimeout(() => {
    splash.style.display = 'none';
    main.classList.remove('hidden');
    navbar.classList.remove('hidden');
    footer.classList.remove('hidden');
    requestAnimationFrame(() => {
      navbar.classList.add('visible');
      muteBtn.classList.remove('hidden');
      scrollTopBtn.classList.remove('hidden');
      initReveal();
      startHomeTypewriter();
      initHomeCanvas();
      initBattleMenu();
    });
  }, 700);
}

document.getElementById('enterBtn').addEventListener('click', enterSite);
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && splash.style.display !== 'none') enterSite();
});

// ── Scroll reveal ──────────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right');
  const io  = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
      }
    });
  }, { threshold: .1 });
  els.forEach(el => io.observe(el));
}

// ── Active nav on scroll ───────────────────────────────────
window.addEventListener('scroll', () => {
  checkEncounter();
  updateParallax();
  ['home','characters','chapters','multimedia'].forEach(id => {
    const sec  = document.getElementById(id);
    const link = document.querySelector(`.nav-inner a[href="#${id}"]`);
    if (!sec || !link) return;
    const y = window.scrollY + 150;
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      document.querySelectorAll('.nav-inner a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

// Smooth nav
document.querySelectorAll('.nav-inner a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── Home typewriter ────────────────────────────────────────
const homeLines = [
  'Un mundo oscuro aguarda bajo tu ciudad.',
  'Los héroes han sido elegidos.',
  '¿Pero importa lo que eliges?',
  'Quizás el jugador no eres tú.',
];
let hIdx = 0, hChar = 0, hDel = false;
const homeEl = document.getElementById('homeTypeText');

function startHomeTypewriter() {
  function tick() {
    if (!homeEl) return;
    const t = homeLines[hIdx];
    if (!hDel) {
      homeEl.textContent = t.slice(0, ++hChar);
      if (hChar >= t.length) { hDel = true; setTimeout(tick, 2000); return; }
    } else {
      homeEl.textContent = homeEl.textContent.slice(0, -1);
      if (!homeEl.textContent.length) {
        hDel = false; hChar = 0; hIdx = (hIdx + 1) % homeLines.length;
        setTimeout(tick, 300); return;
      }
    }
    setTimeout(tick, hDel ? 28 : 60);
  }
  setTimeout(tick, 600);
}

// ── Character filter ───────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.char-card').forEach((card, i) => {
      const show = f === 'all' || card.dataset.type === f;
      card.style.transitionDelay = `${i * 0.04}s`;
      if (show) {
        card.style.display   = '';
        card.style.opacity   = '0';
        card.style.transform = 'translateY(16px)';
        requestAnimationFrame(() => {
          card.style.opacity   = '1';
          card.style.transform = 'translateY(0)';
          card.style.transition = 'opacity .3s ease, transform .3s ease';
        });
      } else {
        card.style.opacity   = '0';
        card.style.transform = 'scale(.94)';
        card.style.transition = 'opacity .25s ease, transform .25s ease';
        setTimeout(() => { card.style.display = 'none'; }, 260);
      }
    });
  });
});

// ── Battle encounter on Characters scroll ─────────────────
let encounterFired = false;
function checkEncounter() {
  if (encounterFired) return;
  const sec = document.getElementById('characters');
  if (!sec) return;
  if (window.scrollY + window.innerHeight * .5 >= sec.offsetTop) {
    encounterFired = true;
    const ov  = document.getElementById('encounterOverlay');
    ov.classList.add('active');
    setTimeout(() => ov.classList.remove('active'), 1500);
  }
}

// ── Parallax on chapter images ─────────────────────────────
function updateParallax() {
  document.querySelectorAll('.chap-img').forEach(img => {
    const rect   = img.closest('.chap-item').getBoundingClientRect();
    const center = rect.top + rect.height / 2 - window.innerHeight / 2;
    const shift  = center * 0.06;
    img.style.transform = `translateY(${shift}px) scale(1.08)`;
  });
}

// ── Battle menu cursor ─────────────────────────────────────
function initBattleMenu() {
  const items = document.querySelectorAll('.menu-item');
  if (!items.length) return;
  let idx = 0;
  setInterval(() => {
    items.forEach(el => el.classList.remove('active-item'));
    idx = (idx + 1) % items.length;
    items[idx].classList.add('active-item');
  }, 1400);
}

// ── Home Canvas ───────────────────────────────────────────
function initHomeCanvas() {
  const hc  = document.getElementById('homeCanvas');
  const hct = hc.getContext('2d');

  function resize() {
    hc.width  = hc.offsetWidth;
    hc.height = hc.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // ── Falling triangles (Deltarune symbol) ──
  const tris = Array.from({ length: 18 }, () => ({
    x:     Math.random() * hc.width,
    y:     Math.random() * hc.height,
    size:  Math.random() * 14 + 6,
    speed: Math.random() * .5 + .15,
    drift: (Math.random() - .5) * .3,
    rot:   Math.random() * Math.PI * 2,
    rotV:  (Math.random() - .5) * .012,
    alpha: Math.random() * .18 + .04,
    color: Math.random() < .6 ? '77,143,255' : '255,255,255',
  }));

  // ── Floating pixels ──
  const pixels = Array.from({ length: 60 }, () => ({
    x:     Math.random() * hc.width,
    y:     Math.random() * hc.height,
    sz:    Math.floor(Math.random() * 3) + 1,
    speed: Math.random() * .4 + .1,
    alpha: Math.random() * .25 + .05,
    color: Math.random() < .5 ? '77,143,255' : Math.random() < .5 ? '255,224,51' : '255,255,255',
  }));

  // ── Grid lines ──
  let gridOffset = 0;

  function drawGrid() {
    const spacing = 40;
    hct.strokeStyle = 'rgba(255,255,255,0.03)';
    hct.lineWidth   = 1;
    // vertical
    for (let x = (gridOffset % spacing); x < hc.width; x += spacing) {
      hct.beginPath(); hct.moveTo(x, 0); hct.lineTo(x, hc.height); hct.stroke();
    }
    // horizontal
    for (let y = (gridOffset % spacing); y < hc.height; y += spacing) {
      hct.beginPath(); hct.moveTo(0, y); hct.lineTo(hc.width, y); hct.stroke();
    }
  }

  function drawTri(x, y, size, rot, alpha, color) {
    hct.save();
    hct.translate(x, y);
    hct.rotate(rot);
    hct.beginPath();
    hct.moveTo(0, -size);
    hct.lineTo(size * .866, size * .5);
    hct.lineTo(-size * .866, size * .5);
    hct.closePath();
    hct.strokeStyle = `rgba(${color},${alpha})`;
    hct.lineWidth   = 1;
    hct.stroke();
    hct.restore();
  }

  // ── Pulse rings ──
  const rings = [];
  let ringTimer = 0;

  function spawnRing() {
    rings.push({
      x:     Math.random() * hc.width,
      y:     Math.random() * hc.height,
      r:     0,
      maxR:  Math.random() * 80 + 40,
      alpha: .18,
      color: Math.random() < .6 ? '77,143,255' : '255,255,255',
    });
  }

  function animHome() {
    hct.clearRect(0, 0, hc.width, hc.height);

    // radial glow from center-left
    const grd = hct.createRadialGradient(hc.width * .25, hc.height * .5, 0, hc.width * .25, hc.height * .5, hc.width * .55);
    grd.addColorStop(0,   'rgba(77,143,255,0.06)');
    grd.addColorStop(.5,  'rgba(26,0,60,0.04)');
    grd.addColorStop(1,   'transparent');
    hct.fillStyle = grd;
    hct.fillRect(0, 0, hc.width, hc.height);

    gridOffset = (gridOffset + .15) % 40;
    drawGrid();

    // pixels
    pixels.forEach(p => {
      p.y -= p.speed;
      if (p.y < -4) { p.y = hc.height + 4; p.x = Math.random() * hc.width; }
      hct.fillStyle = `rgba(${p.color},${p.alpha})`;
      hct.fillRect(p.x, p.y, p.sz, p.sz);
    });

    // triangles
    tris.forEach(t => {
      t.y   += t.speed;
      t.x   += t.drift;
      t.rot += t.rotV;
      if (t.y > hc.height + 20) { t.y = -20; t.x = Math.random() * hc.width; }
      if (t.x > hc.width + 20 || t.x < -20) t.drift *= -1;
      drawTri(t.x, t.y, t.size, t.rot, t.alpha, t.color);
    });

    // rings
    ringTimer++;
    if (ringTimer > 90) { spawnRing(); ringTimer = 0; }
    for (let i = rings.length - 1; i >= 0; i--) {
      const rg = rings[i];
      rg.r    += 1.2;
      rg.alpha = .18 * (1 - rg.r / rg.maxR);
      hct.beginPath();
      hct.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
      hct.strokeStyle = `rgba(${rg.color},${rg.alpha})`;
      hct.lineWidth   = 1;
      hct.stroke();
      if (rg.r >= rg.maxR) rings.splice(i, 1);
    }

    requestAnimationFrame(animHome);
  }
  animHome();
}

// ── Audio Player ───────────────────────────────────────────
const audioEl    = document.getElementById('audioEl');
const apTitle    = document.getElementById('apTitle');
const apProgress = document.getElementById('apProgress');
const apCurrent  = document.getElementById('apCurrent');
const apDuration = document.getElementById('apDuration');
const apPlayBtn  = document.getElementById('apPlay');
const apWave     = document.getElementById('apWave');
const apVolume   = document.getElementById('apVolume');

let trackItems   = Array.from(document.querySelectorAll('.track-item'));
let currentIdx   = -1;
let isPlaying    = false;

function fmt(s) {
  if (isNaN(s)) return '0:00';
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

const bgMusic = () => document.getElementById('bgMusic');

function pauseBg()  { const m = bgMusic(); if (m && !m.paused) m.pause(); }
function resumeBg() { const m = bgMusic(); if (m && m.paused && m.currentTime > 0) m.play().catch(() => {}); }

function loadTrack(idx, autoPlay) {
  const item = trackItems[idx];
  if (!item) return;

  // Deactivate old
  trackItems.forEach(t => t.classList.remove('active'));
  item.classList.add('active');

  currentIdx = idx;
  const src   = item.dataset.src;
  const title = item.dataset.title;

  audioEl.src = src;
  audioEl.load();
  apTitle.textContent = title;
  apProgress.style.width = '0%';
  apCurrent.textContent  = '0:00';
  apDuration.textContent = '0:00';
  item.querySelector('.ti-play').textContent = '▶';

  if (autoPlay) {
    audioEl.play().catch(() => {});
    setPlayState(true);
  }
}

function setPlayState(playing) {
  isPlaying = playing;
  apPlayBtn.textContent = playing ? '⏸' : '▶';
  apWave.classList.toggle('playing', playing);
  if (currentIdx >= 0) {
    trackItems[currentIdx].querySelector('.ti-play').textContent = playing ? '⏸' : '▶';
  }
}

// Click track
trackItems.forEach((item, idx) => {
  item.addEventListener('click', () => {
    if (idx === currentIdx) {
      if (isPlaying) { audioEl.pause(); setPlayState(false); }
      else           { audioEl.play().catch(() => {}); setPlayState(true); }
    } else {
      loadTrack(idx, true);
    }
  });
});

// Play/pause button
apPlayBtn.addEventListener('click', () => {
  if (currentIdx < 0) { loadTrack(0, true); return; }
  if (isPlaying) { audioEl.pause(); setPlayState(false); }
  else           { audioEl.play().catch(() => {}); setPlayState(true); }
});

// Prev / Next
document.getElementById('apPrev').addEventListener('click', () => {
  const idx = currentIdx <= 0 ? trackItems.length - 1 : currentIdx - 1;
  loadTrack(idx, true);
});
document.getElementById('apNext').addEventListener('click', () => {
  const idx = (currentIdx + 1) % trackItems.length;
  loadTrack(idx, true);
});

// Time update
audioEl.addEventListener('timeupdate', () => {
  if (!audioEl.duration) return;
  const pct = (audioEl.currentTime / audioEl.duration) * 100;
  apProgress.style.width = pct + '%';
  apCurrent.textContent  = fmt(audioEl.currentTime);
  apDuration.textContent = fmt(audioEl.duration);
});

audioEl.addEventListener('play',  () => { setPlayState(true);  pauseBg(); });
audioEl.addEventListener('pause', () => { setPlayState(false); resumeBg(); });
audioEl.addEventListener('ended', () => {
  const next = (currentIdx + 1) % trackItems.length;
  loadTrack(next, true);
});

// Volume
apVolume.addEventListener('input', () => { audioEl.volume = apVolume.value; });
audioEl.volume = parseFloat(apVolume.value);

// Click progress bar to seek
document.querySelector('.ap-progress-bg').addEventListener('click', e => {
  if (!audioEl.duration) return;
  const rect = e.currentTarget.getBoundingClientRect();
  audioEl.currentTime = ((e.clientX - rect.left) / rect.width) * audioEl.duration;
});
