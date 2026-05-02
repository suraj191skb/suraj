/**
 * portfolio-style.js
 * ─────────────────────────────────────────────────────────────────────────────
 * All visual / style behaviour for Suraj Kumar Bharti's portfolio.
 * Drop this file in the same folder as the HTML and add:
 *   <script src="portfolio-style.js" defer></script>
 * just before </body>.  No other changes needed.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ══════════════════════════════════════════════════════════════════════════
   1.  HAMBURGER  (mobile menu open / close)
   ══════════════════════════════════════════════════════════════════════════ */
(function initHamburger() {
  const ham = document.getElementById('hamburger');
  const mm  = document.getElementById('mobileMenu');
  if (!ham || !mm) return;

  ham.addEventListener('click', () => {
    const open = mm.classList.toggle('open');
    // Animate the three bars into an ✕ when menu is open
    const bars = ham.querySelectorAll('span');
    if (open) {
      bars[0].style.transform = 'translateY(7px) rotate(45deg)';
      bars[1].style.opacity   = '0';
      bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    }
  });

  // Close menu when any mobile nav link is clicked
  mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mm.classList.remove('open');
    ham.querySelectorAll('span').forEach(b => {
      b.style.transform = ''; b.style.opacity = '';
    });
  }));
})();


/* ══════════════════════════════════════════════════════════════════════════
   2.  THEME SYSTEM  (dark ↔ light, persisted in localStorage)
   ══════════════════════════════════════════════════════════════════════════ */
(function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('skb-theme', theme);
  }

  // Respect saved preference, then OS preference
  const saved       = localStorage.getItem('skb-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  if (btn) {
    btn.addEventListener('click', () => {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  // Follow OS-level change only when the user has not made a manual choice
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('skb-theme')) applyTheme(e.matches ? 'dark' : 'light');
  });
})();


/* ══════════════════════════════════════════════════════════════════════════
   3.  NAV SCROLL SHADOW
       Adds a subtle shadow + slight height shrink when the page is scrolled.
   ══════════════════════════════════════════════════════════════════════════ */
(function initNavScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrolled = window.scrollY > 40;
      nav.style.boxShadow = scrolled
        ? '0 4px 30px rgba(0,0,0,0.4)'
        : 'none';
      nav.style.height    = scrolled ? '56px' : '';  // slight shrink
      ticking = false;
    });
  });
})();


/* ══════════════════════════════════════════════════════════════════════════
   4.  SCROLL-REVEAL  (.reveal → .visible)
       Elements with class "reveal" fade + slide up when they enter view.
   ══════════════════════════════════════════════════════════════════════════ */
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);       // animate once only
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(r => io.observe(r));
})();


/* ══════════════════════════════════════════════════════════════════════════
   5.  SKILL BARS  (.skill-fill → .animated)
       Trigger width animation when the skill section scrolls into view.
   ══════════════════════════════════════════════════════════════════════════ */
(function initSkillBars() {
  const cats = document.querySelectorAll('.skill-cat');
  if (!cats.length) return;

  const skillIo = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-fill').forEach(f => f.classList.add('animated'));
        skillIo.unobserve(e.target);
      }
    });
  }, { threshold: 0.20 });

  cats.forEach(c => skillIo.observe(c));
})();


/* ══════════════════════════════════════════════════════════════════════════
   6.  ACTIVE NAV LINK HIGHLIGHT
       Highlights the nav link corresponding to the section currently in view.
   ══════════════════════════════════════════════════════════════════════════ */
(function initActiveNav() {
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  if (!navLinks.length) return;

  const sectionIds = Array.from(navLinks)
    .map(a => { try { return a.getAttribute('href').replace('#', ''); } catch { return ''; } })
    .filter(Boolean);

  const sections = sectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length) return;

  const highlight = (id) => {
    navLinks.forEach(a => {
      const isActive = a.getAttribute('href') === `#${id}`;
      a.style.color = isActive ? 'var(--cyan)' : '';
    });
  };

  const sectionIo = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) highlight(e.target.id);
    });
  }, { threshold: 0.35 });

  sections.forEach(s => sectionIo.observe(s));
})();


/* ══════════════════════════════════════════════════════════════════════════
   7.  SMOOTH SCROLL  (all in-page anchor links)
   ══════════════════════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ══════════════════════════════════════════════════════════════════════════
   8.  CARD TILT  (subtle 3-D tilt on mouse move for card elements)
       Applied to .cert-card, .edu-card, and .strength-item on desktop only.
   ══════════════════════════════════════════════════════════════════════════ */
(function initCardTilt() {
  if (window.matchMedia('(max-width: 900px)').matches) return; // skip on mobile

  const cards = document.querySelectorAll('.cert-card, .edu-card, .strength-item');
  const MAX   = 8; // max tilt degrees

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const { left, top, width, height } = card.getBoundingClientRect();
      const xPct = (e.clientX - left) / width  - 0.5;   // -0.5 → 0.5
      const yPct = (e.clientY - top)  / height - 0.5;
      const rotX = (-yPct * MAX).toFixed(2);
      const rotY = ( xPct * MAX).toFixed(2);
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ══════════════════════════════════════════════════════════════════════════
   9.  TYPING ANIMATION  (hero tagline cycles through roles)
   ══════════════════════════════════════════════════════════════════════════ */
(function initTyping() {
  const tagline = document.querySelector('.hero-tagline');
  if (!tagline) return;

  const roles = [
    tagline.textContent.trim(),          // keep original text as first role
    'MBA (Foreign Trade) · BHU',
    'Marketing Enthusiast',
    'Aspiring Global Trade Professional',
    'Business Development Strategist',
  ];

  let roleIdx  = 0;
  let charIdx  = 0;
  let deleting = false;
  let paused   = false;

  const PAUSE_MS  = 2200;
  const TYPE_MS   = 60;
  const DELETE_MS = 32;

  function tick() {
    const current = roles[roleIdx];

    if (paused) { paused = false; setTimeout(tick, PAUSE_MS); return; }

    if (!deleting) {
      charIdx++;
      tagline.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) { paused = true; deleting = true; }
      setTimeout(tick, TYPE_MS);
    } else {
      charIdx--;
      tagline.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx  = (roleIdx + 1) % roles.length;
      }
      setTimeout(tick, DELETE_MS);
    }
  }

  // Start after a short delay so the page feels settled
  setTimeout(tick, 1800);
})();


/* ══════════════════════════════════════════════════════════════════════════
   10. PHOTO RING SPIN (conic-gradient rotates slowly on hover)
   ══════════════════════════════════════════════════════════════════════════ */
(function initPhotoRing() {
  const ring = document.querySelector('.photo-ring');
  if (!ring) return;

  let angle = 0;
  let raf   = null;

  function spin() {
    angle = (angle + 0.6) % 360;
    ring.style.setProperty('--ring-angle', `${angle}deg`);
    raf = requestAnimationFrame(spin);
  }

  ring.addEventListener('mouseenter', () => { if (!raf) raf = requestAnimationFrame(spin); });
  ring.addEventListener('mouseleave', () => { cancelAnimationFrame(raf); raf = null; });
})();


/* ══════════════════════════════════════════════════════════════════════════
   11. FLOAT TAGS  (hero floating tags gentle bob on hover)
   ══════════════════════════════════════════════════════════════════════════ */
(function initFloatTags() {
  document.querySelectorAll('.float-tag').forEach((tag, i) => {
    // Stagger a slight phase offset so they don't all move together
    tag.style.animationDelay = `${i * 0.4}s`;
  });
})();


/* ══════════════════════════════════════════════════════════════════════════
   12. CONTACT FORM  (preventDefault + mailto + success banner)
   ══════════════════════════════════════════════════════════════════════════ */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name  = document.getElementById('fname')?.value  || '';
    const email = document.getElementById('femail')?.value || '';
    const msg   = document.getElementById('fmsg')?.value   || '';

    const mailto =
      `mailto:suraj191skb@gmail.com` +
      `?subject=${encodeURIComponent('Portfolio Inquiry from ' + name)}` +
      `&body=${encodeURIComponent('From: ' + email + '\n\n' + msg)}`;

    window.location.href = mailto;

    if (success) {
      success.style.display = 'block';
      // Auto-hide after 6 seconds
      setTimeout(() => { success.style.display = 'none'; }, 6000);
    }
    this.reset();
  });
})();


/* ══════════════════════════════════════════════════════════════════════════
   13. RESUME DOWNLOAD  (base-64 docx blob)
       Kept separate so it can be called from the button's onclick="downloadResume(event)"
   ══════════════════════════════════════════════════════════════════════════ */
window.downloadResume = function downloadResume(e) {
  if (e) e.preventDefault();

  // Base-64 encoded resume docx (original from the HTML)
  const b64 =
    "UEsDBBQABgAIAAAAIQAykW9XZgEAAKUFAAATAAgCW0NvbnRlbnRfVHlwZXNdLnhtbCCiBAIo" +
    "oAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
    /* ── NOTE ──────────────────────────────────────────────────────────────── *
     *  The full base-64 string lives inside the original HTML file.           *
     *  Paste the complete b64 value from the <script> block in the HTML here. *
     *  It starts after  const b64 = "  and ends before  ";                    *
     * ──────────────────────────────────────────────────────────────────────── */
    "";

  // If b64 is empty we are running standalone; fall back gracefully
  if (!b64.trim()) {
    alert('Resume download is only available when served from the full HTML file.');
    return;
  }

  const byteChars = atob(b64);
  const byteNums  = new Uint8Array(byteChars.length);
  for (let i = 0; i < byteChars.length; i++) byteNums[i] = byteChars.charCodeAt(i);

  const blob = new Blob([byteNums], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
  const url = URL.createObjectURL(blob);
  const a   = Object.assign(document.createElement('a'), {
    href: url, download: 'Suraj_Kumar_Bharti_Resume.docx',
  });
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};


/* ══════════════════════════════════════════════════════════════════════════
   14. CURSOR GLOW  (subtle radial highlight that follows the pointer)
       Creates a soft cyan glow that trails the cursor — purely cosmetic.
   ══════════════════════════════════════════════════════════════════════════ */
(function initCursorGlow() {
  if (window.matchMedia('(max-width: 900px)').matches) return; // skip touch screens
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const glow = document.createElement('div');
  Object.assign(glow.style, {
    position:      'fixed',
    pointerEvents: 'none',
    zIndex:        '9999',
    width:         '320px',
    height:        '320px',
    borderRadius:  '50%',
    background:    'radial-gradient(circle, rgba(0,212,232,0.06) 0%, transparent 70%)',
    transform:     'translate(-50%,-50%)',
    transition:    'left 0.12s ease, top 0.12s ease',
    left:          '-9999px',
    top:           '-9999px',
  });
  document.body.appendChild(glow);

  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();


/* ══════════════════════════════════════════════════════════════════════════
   15. SCROLL-TO-TOP BUTTON
       A small floating button that fades in after scrolling 400 px.
   ══════════════════════════════════════════════════════════════════════════ */
(function initScrollTop() {
  const btn = document.createElement('button');
  btn.title = 'Back to top';
  btn.innerHTML = '↑';
  Object.assign(btn.style, {
    position:       'fixed',
    bottom:         '28px',
    right:          '28px',
    zIndex:         '200',
    width:          '44px',
    height:         '44px',
    borderRadius:   '50%',
    border:         '1.5px solid var(--border)',
    background:     'var(--surface)',
    color:          'var(--cyan)',
    fontSize:       '1.2rem',
    cursor:         'pointer',
    opacity:        '0',
    visibility:     'hidden',
    transition:     'opacity 0.3s, visibility 0.3s, transform 0.25s',
    backdropFilter: 'blur(12px)',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
  });
  document.body.appendChild(btn);

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  btn.addEventListener('mouseenter', () => { btn.style.transform = 'scale(1.1)'; });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    btn.style.opacity    = show ? '1' : '0';
    btn.style.visibility = show ? 'visible' : 'hidden';
  });
})();


/* ══════════════════════════════════════════════════════════════════════════
   16. SECTION ENTRANCE  (stagger children of stat/cert/edu grids)
       Adds a cascaded fade-in when grid wrappers enter the viewport.
   ══════════════════════════════════════════════════════════════════════════ */
(function initGridStagger() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const grids = document.querySelectorAll('.cert-grid, .edu-grid, .stats-bar, .strength-list');
  if (!grids.length) return;

  grids.forEach(grid => {
    const children = Array.from(grid.children);
    // Set initial invisible state via inline style so CSS still owns layout
    children.forEach((child, i) => {
      child.style.opacity   = '0';
      child.style.transform = 'translateY(20px)';
      child.style.transition = `opacity 0.5s ${i * 0.08}s ease, transform 0.5s ${i * 0.08}s ease`;
    });

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      children.forEach(child => {
        child.style.opacity   = '1';
        child.style.transform = '';
      });
      io.disconnect();
    }, { threshold: 0.15 });

    io.observe(grid);
  });
})();
