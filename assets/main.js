/* LOWWW — shared site script
   Libraries (self-hosted, open source): GSAP for the intro, Lenis for smooth scroll. */
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Smooth scroll (Lenis) — skipped for people who turn motion off */
  if (window.Lenis && !reduceMotion) {
    const lenis = new Lenis({ lerp: 0.12 });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    // Make in-page links (#work, #contact) use the smooth scroll too
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72 });
      });
    });
  }

  /* The one orchestrated moment: headline lines rise in on load (GSAP) */
  const lines = document.querySelectorAll('.hero h1 .line > span, .project-head h1 .line > span');
  if (window.gsap && lines.length && !reduceMotion) {
    gsap.from(lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay: 0.1 });
    gsap.from('.hero-meta, .gallery, .project-head .lede, .project-video', {
      opacity: 0, y: 16, duration: 0.9, ease: 'power3.out', delay: 0.55, stagger: 0.08
    });
  }

  /* Gallery videos: play on hover (mouse) or while on screen (touch) */
  const pieces = document.querySelectorAll('.piece');
  if (finePointer) {
    pieces.forEach(p => {
      const v = p.querySelector('video');
      if (!v) return;
      const play = () => v.play().catch(() => {});
      const stop = () => { v.pause(); };
      p.addEventListener('mouseenter', play);
      p.addEventListener('focus', play);
      p.addEventListener('mouseleave', stop);
      p.addEventListener('blur', stop);
    });
  } else if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause());
    }, { threshold: 0.6 });
    pieces.forEach(p => { const v = p.querySelector('video'); if (v) io.observe(v); });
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

  /* Footer year */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
