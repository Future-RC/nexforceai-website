/* ============================================================
   NexForce AI — interactions
   Motion is opt-in: everything renders in its final state first.
   ============================================================ */
(function () {
  'use strict';

  const motionOK = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  /* Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Sticky nav hairline */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Mobile menu */
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    const setOpen = (open) => {
      links.classList.toggle('open', open);
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  /* Count-up helper (text only; final value is already in the HTML) */
  const countUp = (el, to, { delay = 0, duration = 1200, pre = '', suf = '' } = {}) => {
    if (!motionOK) return;
    el.textContent = pre + '0' + suf;
    setTimeout(() => {
      let start = null;
      const step = (ts) => {
        if (start === null) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(to * eased) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
  };

  /* Hero Gantt: plays once on load (~5s), Replay restarts it */
  const app = document.getElementById('ganttDemo');
  const replay = document.getElementById('replay');
  const play = () => {
    if (!app || !motionOK) return;
    app.classList.remove('is-playing');
    void app.offsetWidth; // restart CSS animations
    app.classList.add('is-playing');
    app.querySelectorAll('.app__foot b[data-to]').forEach((b) => {
      countUp(b, Number(b.dataset.to), { delay: 2900, duration: 900, pre: b.dataset.pre || '', suf: b.dataset.suf || '' });
    });
  };
  play();
  if (replay) replay.addEventListener('click', play);

  /* Results band counters, when scrolled into view */
  const nums = document.querySelectorAll('[data-count]');
  if (motionOK && 'IntersectionObserver' in window && nums.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target, Number(entry.target.dataset.count), { duration: 1400 });
        io.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    nums.forEach((n) => io.observe(n));
  }
})();
