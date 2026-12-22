/* =====================================================
   AYUSH JUYAL PORTFOLIO — script.js
   ===================================================== */

/* ---- Scroll Progress Bar ---- */
const scrollProgress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  if (scrollProgress) scrollProgress.style.width = pct + '%';
}, { passive: true });

/* ---- Custom Cursor ---- */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
const hasFinePointer = window.matchMedia('(pointer:fine)').matches;

if (cursor && cursorFollower && hasFinePointer) {
  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  }, { passive: true });

  const animateCursor = () => {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  const hoverEls = 'a, button, .project-card, .stat-card, .timeline-card, .skill-group, .contact-link';
  document.querySelectorAll(hoverEls).forEach(el => {
    el.addEventListener('mouseenter', () => cursorFollower.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorFollower.classList.remove('hover'));
  });
}

/* ---- Navbar scroll + active link ---- */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  document.querySelectorAll('section[id]').forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 220) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
}, { passive: true });

/* ---- Mobile Menu ---- */
const hamburger        = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('nav-links');

function closeMobileMenu() {
  if (!navLinksContainer || !hamburger) return;
  navLinksContainer.classList.remove('mobile-open');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}

hamburger?.addEventListener('click', () => {
  const isOpen = navLinksContainer.classList.toggle('mobile-open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.querySelectorAll('span').forEach((s, i) => {
    if (isOpen) {
      if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
      if (i === 1) s.style.opacity   = '0';
      if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      s.style.transform = ''; s.style.opacity = '';
    }
  });
});

navLinksContainer?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

/* ---- Neural Network Canvas ---- */
(function initCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const NODE_COUNT   = 55;
  const CONNECT_DIST = 145;
  const SPEED        = 0.28;
  let W, H, nodes = [];
  let mouse = { x: -9999, y: -9999 };
  let raf;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    createNodes();
  }

  function createNodes() {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * SPEED,
      vy: (Math.random() - 0.5) * SPEED,
      r:  Math.random() * 1.4 + 0.8,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;

      const dx = mouse.x - n.x, dy = mouse.y - n.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 120) { n.vx -= dx * 0.00007; n.vy -= dy * 0.00007; }
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d  = Math.hypot(dx, dy);
        if (d < CONNECT_DIST) {
          const alpha = (1 - d / CONNECT_DIST) * 0.22;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,212,255,0.55)';
      ctx.fill();
    });

    raf = requestAnimationFrame(draw);
  }

  const resizeObserver = new ResizeObserver(() => resize());
  resizeObserver.observe(canvas.parentElement || document.body);

  window.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }, { passive: true });

  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); }
    else { raf = requestAnimationFrame(draw); }
  });

  resize();
  draw();
})();

/* ---- Typewriter ---- */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const texts = [
    'AI Engineer & Knowledge Graphs',
    'LLM Evaluation Specialist',
    'RAG Pipeline Builder',
    'M.Sc. Data Science @ TU BS',
    'Explainable AI Developer',
    'VR/MR + AI Researcher',
  ];

  let textIdx = 0, charIdx = 0, deleting = false, waiting = false;

  function type() {
    if (waiting) return;
    const current = texts[textIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        waiting = true;
        setTimeout(() => { waiting = false; deleting = true; type(); }, 2400);
        return;
      }
      setTimeout(type, 68);
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        textIdx  = (textIdx + 1) % texts.length;
      }
      setTimeout(type, 38);
    }
  }

  setTimeout(type, 600);
})();

/* ---- IntersectionObserver for scroll animations ---- */
const animObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '[data-animate], .timeline-item, .project-card, .skill-group, .contact-info, .contact-form'
).forEach(el => animObserver.observe(el));

/* ---- Stats Counter Animation ---- */
function animateCount(card) {
  const countEl = card.querySelector('.count');
  if (!countEl) return;

  const target   = parseInt(card.dataset.count, 10);
  const duration = 1800;

  if (target === 0) { countEl.textContent = '0'; return; }

  const start = performance.now();
  const update = now => {
    const p    = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    countEl.textContent = Math.round(ease * target);
    if (p < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCount(e.target); statsObserver.unobserve(e.target); }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(c => statsObserver.observe(c));

/* ---- Project Card 3D Tilt ---- */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const cx    = rect.width / 2, cy = rect.height / 2;
    const rotX  = -((e.clientY - rect.top  - cy) / cy) * 6;
    const rotY  =  ((e.clientX - rect.left - cx) / cx) * 6;
    card.style.transform =
      `translateY(-8px) perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });

  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ---- Contact Form (Formspree) ---- */
(function initContactForm() {
  const FORM_ID     = 'meorzvzg';
  const ENDPOINT    = `https://formspree.io/f/${FORM_ID}`;
  const THANKS_PAGE = 'thanks.html';

  const form   = document.getElementById('contact-form');
  const status = document.getElementById('cf-status');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (status) { status.textContent = 'Sending…'; status.className = ''; }
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;

    try {
      const res = await fetch(ENDPOINT, {
        method:  'POST',
        body:    new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) { window.location.href = THANKS_PAGE; return; }
      let msg = 'Submission failed';
      try { const j = await res.json(); msg = j?.error || j?.message || msg; } catch { /* ignore */ }
      if (status) { status.textContent = msg; status.className = 'error'; }
    } catch {
      if (status) { status.textContent = 'Network error — please try again.'; status.className = 'error'; }
    } finally {
      if (btn) btn.disabled = false;
    }
  });
})();

/* ---- Smooth scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id     = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* =====================================================
   ENHANCEMENTS
   ===================================================== */

/* ---- Mouse spotlight ---- */
(function initSpotlight() {
  const el = document.getElementById('spotlight');
  if (!el || !hasFinePointer) return;
  let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
  let cx = tx, cy = ty;

  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });

  const moveSpotlight = () => {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    el.style.left = cx + 'px';
    el.style.top  = cy + 'px';
    requestAnimationFrame(moveSpotlight);
  };
  moveSpotlight();
})();

/* ---- Card inner spotlight (CSS var --cx / --cy) ---- */
document.querySelectorAll(
  '.project-card, .stat-card, .skill-group, .timeline-card'
).forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--cx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--cy', (e.clientY - r.top)  + 'px');
  });
});

/* ---- Magnetic buttons ---- */
document.querySelectorAll('.btn-primary, .btn-ghost, .btn-nav').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r  = btn.getBoundingClientRect();
    const x  = (e.clientX - r.left - r.width  / 2) * 0.2;
    const y  = (e.clientY - r.top  - r.height / 2) * 0.2;
    btn.style.transform    = `translate(${x}px, ${y}px)`;
    btn.style.transition   = 'transform 0.1s ease';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform  = 'translate(0,0)';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
  });
});

/* ---- Staggered reveal delays for grids ---- */
document.querySelectorAll('.projects-grid .project-card').forEach((card, i) => {
  card.style.transitionDelay = (i * 80) + 'ms';
});
document.querySelectorAll('.stats-grid .stat-card').forEach((card, i) => {
  card.style.transitionDelay = (i * 100) + 'ms';
});
document.querySelectorAll('.skills-grid .skill-group').forEach((card, i) => {
  card.style.transitionDelay = (i * 70) + 'ms';
});

/* =====================================================
   UX ENHANCEMENTS — Filters, Side Nav, Back-to-Top, Toast
   ===================================================== */

/* ---- Project Filter ---- */
(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns.length) return;

  function filterProjects(category) {
    document.querySelectorAll('.project-card').forEach(card => {
      const matches = category === 'all' || card.dataset.category === category;
      card.classList.toggle('filter-hide', !matches);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProjects(btn.dataset.filter);
    });
  });
})();

/* ---- Side Nav Dots ---- */
(function initSideNav() {
  const dots = document.querySelectorAll('.side-dot');
  if (!dots.length) return;

  function updateSideDots() {
    let current = '';
    document.querySelectorAll('section[id]').forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 320) current = sec.id;
    });
    dots.forEach(d => d.classList.toggle('active', d.getAttribute('href') === '#' + current));
  }

  window.addEventListener('scroll', updateSideDots, { passive: true });
  updateSideDots();
})();

/* ---- Back to Top ---- */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ---- Copy Email + Toast ---- */
(function initCopyEmail() {
  const triggers = document.querySelectorAll('[data-copy]');
  const toast    = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  let timer;

  function showToast(msg) {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  triggers.forEach(el => {
    el.addEventListener('click', async () => {
      const text = el.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Email copied to clipboard!');
      } catch {
        showToast('aayushjuyal0@gmail.com');
      }
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });
})();
