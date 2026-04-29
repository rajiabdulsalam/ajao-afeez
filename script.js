/* ============================================================
   script.js — Shodipe Pelumi Oluwaseun Portfolio
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV scroll effect ── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ── Mobile overlay menu ── */
  const menuBtn = document.getElementById('menuBtn');
  const overlay = document.getElementById('overlay');
  const overlayClose = document.getElementById('overlayClose');

  menuBtn?.addEventListener('click', () => overlay.classList.add('open'));
  overlayClose?.addEventListener('click', () => overlay.classList.remove('open'));
  overlay?.querySelectorAll('.ol-link').forEach(l =>
    l.addEventListener('click', () => overlay.classList.remove('open'))
  );

  /* ── Scroll Reveal ── */
  const revealEls = document.querySelectorAll('.scroll-reveal');
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })
    .observe ? (() => {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
      revealEls.forEach(el => io.observe(el));
    })() : revealEls.forEach(el => el.classList.add('in'));

  /* ── Skill bars ── */
  const fills = document.querySelectorAll('.sc-fill');
  if (fills.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setTimeout(() => { e.target.style.width = (e.target.dataset.w || 0) + '%'; }, 120);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    fills.forEach(f => io.observe(f));
  }

  /* ── Counters ── */
  document.querySelectorAll('[data-target]').forEach(el => {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const target = +el.dataset.target;
      const dur = 1500;
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 }).observe(el);
  });

  /* ── FAQ ── */
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── Contact Form ── */
  const form    = document.getElementById('contactForm');
  const subBtn  = document.getElementById('subBtn');
  const subIcon = document.getElementById('subIcon');
  const subTxt  = document.getElementById('subTxt');
  const formOk  = document.getElementById('formOk');
  const msgEl   = document.getElementById('msg');
  const ccEl    = document.getElementById('cc');

  msgEl?.addEventListener('input', () => {
    const l = Math.min(msgEl.value.length, 500);
    if (ccEl) ccEl.textContent = l;
    if (msgEl.value.length > 500) msgEl.value = msgEl.value.slice(0, 500);
  });

  const required = [
    { id:'fg-fn',  inp:'fn',  ok: v => v.trim().length > 0 },
    { id:'fg-ln',  inp:'ln',  ok: v => v.trim().length > 0 },
    { id:'fg-em',  inp:'em',  ok: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id:'fg-sub', inp:'sub', ok: v => v !== '' },
    { id:'fg-msg', inp:'msg', ok: v => v.trim().length >= 10 },
  ];

  ['fn','ln','em','sub','msg'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      document.getElementById('fg-' + id)?.classList.remove('error');
    });
  });

  form?.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    required.forEach(({ id, inp, ok }) => {
      const g = document.getElementById(id);
      const el = document.getElementById(inp);
      if (!g || !el) return;
      if (!ok(el.value)) { g.classList.add('error'); valid = false; }
      else g.classList.remove('error');
    });
    if (!valid) return;

    subBtn.classList.add('loading');
    if (subIcon) subIcon.className = 'fa-solid fa-spinner';
    if (subTxt)  subTxt.textContent = 'Sending…';

    setTimeout(() => {
      form.reset();
      if (ccEl) ccEl.textContent = '0';
      subBtn.classList.remove('loading');
      if (subIcon) subIcon.className = 'fa-solid fa-paper-plane';
      if (subTxt)  subTxt.textContent = 'Send Message';
      if (formOk)  { formOk.classList.add('show'); setTimeout(() => formOk.classList.remove('show'), 5500); }
    }, 1600);
  });

  /* ── Smooth anchor scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' }); }
    });
  });

});