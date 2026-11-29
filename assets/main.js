/* LHOUEI AMION — LED Board
   Open-source libraries, self-hosted: GSAP (power-on moment) and Lenis (smooth scroll). */
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Smooth scroll */
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({ lerp: 0.12 });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -64 });
      });
    });
  }

  /* The board: channels switch what's playing; each clip hands off to the next when it ends */
  const board = document.querySelector('[data-board]');
  if (board) {
    const video = board.querySelector('video');
    const title = board.querySelector('[data-now-title]');
    const meta = board.querySelector('[data-now-meta]');
    const link = board.querySelector('[data-now-link]');
    const buttons = [...board.querySelectorAll('.channel')];
    let current = 0;

    const tune = (i, autoplay = true) => {
      current = (i + buttons.length) % buttons.length;
      const b = buttons[current];
      buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      if (video.getAttribute('src') !== b.dataset.src) video.src = b.dataset.src;
      title.textContent = b.dataset.title;
      meta.textContent = b.dataset.meta;
      link.href = b.dataset.href;
      if (autoplay && !reduceMotion) video.play().catch(() => {});
      if (window.gsap && !reduceMotion) {
        gsap.fromTo(board.querySelector('.screen'), { filter: 'brightness(2.2) saturate(0)' },
          { filter: 'brightness(1) saturate(1)', duration: 0.5, ease: 'expo.out' });
      }
    };
    buttons.forEach((b, i) => b.addEventListener('click', () => tune(i)));
    video.addEventListener('ended', () => tune(current + 1));
    tune(0, false);
    /* The reel plays only while it is on screen */
    if (!reduceMotion && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => e.isIntersecting ? video.play().catch(() => {}) : video.pause(), { threshold: 0.35 }).observe(video);
    }
  }

  /* The one orchestrated moment: the board powers on and Lhouei scans in, line by line */
  const hero = document.querySelector('.hero');
  if (hero && window.gsap && !reduceMotion) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from(hero.querySelector('.screen'), { clipPath: 'inset(49.5% 0 49.5% 0)', duration: 0.9 })
      .addLabel('scan', '-=0.25')
      .from(hero.querySelector('.portrait'), { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'steps(24)' }, 'scan')
      .from(hero.querySelector('.portrait'), { filter: 'brightness(2.4) saturate(0)', duration: 1.6 }, 'scan')
      .from('.hero-copy > *', { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.55)
      .from('.hero + .ribbon', { opacity: 0, duration: 0.5 }, '-=0.5');
  }

  /* Lineup panels: play on hover (mouse) or while on screen (touch) */
  const panels = document.querySelectorAll('.panel');
  if (finePointer) {
    panels.forEach(p => {
      const v = p.querySelector('video'); if (!v) return;
      const play = () => v.play().catch(() => {});
      const stop = () => v.pause();
      p.addEventListener('mouseenter', play); p.addEventListener('focus', play);
      p.addEventListener('mouseleave', stop); p.addEventListener('blur', stop);
    });
  } else if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause());
    }, { threshold: 0.6 });
    panels.forEach(p => { const v = p.querySelector('video'); if (v) io.observe(v); });
  }

  /* Contact form → Formspree */
  const form = document.getElementById('contact-form');
  if (form) {
    const status = document.getElementById('form-status');
    const btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      btn.disabled = true; btn.textContent = 'Sending…';
      status.className = 'form-status'; status.textContent = '';
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        if (!res.ok) throw new Error();
        form.reset();
        status.className = 'form-status ok';
        status.textContent = 'Message sent. I’ll get back to you soon.';
      } catch {
        status.className = 'form-status err';
        status.textContent = 'Message not sent. Check your connection and try again, or email me directly.';
      }
      btn.disabled = false; btn.textContent = 'Send message';
    });
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
