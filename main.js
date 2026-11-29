/* Venuelink website interactions (shared by every page) */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Split helpers ---------- */
  function splitWords(el) {
    const frag = document.createDocumentFragment();
    const walk = (node, wrapEm) => {
      node.childNodes.forEach(child => {
        if (child.nodeType === 3) {
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span');
            if (wrapEm) { const em = document.createElement('em'); em.textContent = part; inner.appendChild(em); }
            else inner.textContent = part;
            w.appendChild(inner); frag.appendChild(w);
          });
        } else if (child.nodeName === 'EM') walk(child, true);
        else if (child.nodeName === 'BR') frag.appendChild(document.createElement('br'));
      });
    };
    walk(el, false);
    el.innerHTML = ''; el.appendChild(frag);
    return $$('.w > span', el);
  }
  function splitFill(el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="fw">${w}</span>`).join(' ');
    return $$('.fw', el);
  }

  const splits = $$('.split').map(el => ({ el, words: splitWords(el) }));
  const fills = $$('.fill-text, .quote__text').map(el => ({ el, words: splitFill(el) }));

  /* ---------- Hero composer (home) ---------- */
  const composer = $('.composer');
  const heroMatch = $('#heroMatch');
  const prompt = 'A product launch for 180 guests on 14 Nov 2026. Warm, modern room near the water, under $20,000.';
  let typePrompt = () => {};
  if (composer) {
    const typed = $('.typed', composer);
    const statusText = $('.status-text', composer);
    const miniRings = $('.mini-rings', composer);
    const textarea = $('textarea', composer);
    let timer;
    const runSearch = () => {
      miniRings.classList.remove('is-locked');
      miniRings.classList.add('is-searching');
      statusText.textContent = 'Assist Is Searching Availability';
      if (hasGsap && !reduce && heroMatch) gsap.to(heroMatch, { opacity: .35, y: 10, duration: .4, ease: 'power2.out' });
      setTimeout(() => {
        miniRings.classList.remove('is-searching');
        miniRings.classList.add('is-locked');
        statusText.textContent = 'Matched to Your Date and Budget';
        if (hasGsap && !reduce && heroMatch) {
          gsap.to(heroMatch, { opacity: 1, y: 0, duration: .9, ease: 'expo.out' });
          gsap.fromTo($$('.reasons li', heroMatch), { opacity: 0, x: -8 }, { opacity: 1, x: 0, stagger: .08, duration: .6, ease: 'power3.out' });
        }
      }, 1800);
    };
    typePrompt = () => {
      if (reduce) { typed.textContent = prompt; runSearch(); return; }
      let i = 0; typed.textContent = '';
      clearInterval(timer);
      timer = setInterval(() => {
        typed.textContent = prompt.slice(0, ++i);
        if (i >= prompt.length) { clearInterval(timer); setTimeout(runSearch, 400); }
      }, 28);
    };
    textarea.addEventListener('focus', () => {
      clearInterval(timer);
      if (!composer.classList.contains('is-user')) { composer.classList.add('is-user'); textarea.value = typed.textContent; }
    });
    $('#findBtn')?.addEventListener('click', runSearch);
  }

  setupNav();
  setupMenu();
  setupFilters();

  /* ---------- No GSAP / reduced motion fallback ---------- */
  if (!hasGsap || reduce) {
    document.documentElement.classList.add('no-js');
    $('.loader')?.remove();
    fills.forEach(f => f.words.forEach(w => w.classList.add('is-on')));
    $$('.step').forEach(s => s.classList.add('is-active'));
    typePrompt();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- Page transitions ---------- */
  const loader = $('.loader');
  const isHome = !!$('.hero');
  const firstVisit = (() => { try { const seen = sessionStorage.getItem('vl-intro'); sessionStorage.setItem('vl-intro', '1'); return !seen; } catch (e) { return true; } })();

  $$('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      a.addEventListener('click', e => {
        if (href.length > 1 && $(href)) { e.preventDefault(); lenis ? lenis.scrollTo(href, { offset: -20, duration: 1.4 }) : $(href).scrollIntoView({ behavior: 'smooth' }); }
      });
      return;
    }
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || a.target === '_blank') return;
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      gsap.set(loader, { display: 'grid', yPercent: 100 });
      gsap.set('.ring--l', { x: -60, opacity: 0 }); gsap.set('.ring--r', { x: 60, opacity: 0 });
      gsap.timeline({ onComplete: () => { location.href = a.href; } })
        .to(loader, { yPercent: 0, duration: .7, ease: 'expo.inOut' })
        .to('.ring--l', { x: 17, opacity: 1, duration: .5, ease: 'expo.out' }, .35)
        .to('.ring--r', { x: -17, opacity: 1, duration: .5, ease: 'expo.out' }, .35);
    });
  });
  window.addEventListener('pageshow', e => { if (e.persisted) gsap.set(loader, { display: 'none' }); });

  /* ---------- Intro ---------- */
  const heroSplit = splits.find(s => s.el.closest('.hero, .page-hero'));
  const heroScope = $('.hero') || $('.page-hero');
  if (heroSplit) gsap.set(heroSplit.words, { yPercent: 110 });
  if (heroScope) gsap.set($$('.fade-up, .eyebrow, .page-hero__aside', heroScope), { opacity: 0, y: 24 });
  if (heroMatch) gsap.set(heroMatch, { opacity: 0, y: 60, rotate: 3 });
  gsap.set('.hero .line, .page-hero .line', { scaleX: 0 });

  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  let t0;
  if (isHome && firstVisit) {
    gsap.set('.ring--l', { x: -60, opacity: 0 }); gsap.set('.ring--r', { x: 60, opacity: 0 });
    intro
      .to('.ring--l', { x: 0, opacity: 1, duration: 1.1 }, .1)
      .to('.ring--r', { x: 0, opacity: 1, duration: 1.1 }, .1)
      .to('.ring--l', { x: 17, duration: .5, ease: 'back.out(3)' }, 1.0)
      .to('.ring--r', { x: -17, duration: .5, ease: 'back.out(3)' }, 1.0)
      .to('.loader__rings', { scale: .9, duration: .3, ease: 'power2.in' }, 1.5)
      .to(loader, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 1.7);
    t0 = 2.2;
  } else {
    gsap.set('.ring--l', { x: 17, opacity: 1 }); gsap.set('.ring--r', { x: -17, opacity: 1 });
    intro.to(loader, { yPercent: -100, duration: .9, ease: 'expo.inOut' }, .05);
    t0 = .45;
  }
  intro.set(loader, { display: 'none' });
  if (heroScope) intro.to($$('.eyebrow', heroScope), { opacity: 1, y: 0, duration: 1 }, t0);
  if (heroSplit) intro.to(heroSplit.words, { yPercent: 0, duration: 1.3, stagger: .06 }, t0);
  if (heroScope) intro.to($$('.fade-up, .page-hero__aside', heroScope), { opacity: 1, y: 0, duration: 1.2, stagger: .12 }, t0 + .4);
  if (heroMatch) intro.to(heroMatch, { opacity: 1, y: 0, rotate: 0, duration: 1.6 }, t0 + .5);
  intro.to('.hero .line, .page-hero .line', { scaleX: 1, duration: 2, stagger: .15, ease: 'expo.inOut' }, t0 + .2);
  if (composer) intro.add(typePrompt, t0 + 1);

  // Hero parallax
  if ($('.hero')) {
    gsap.to('.hero__rings', { yPercent: -30, rotate: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__inner', { y: -80, opacity: .3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
  if ($('.page-hero')) {
    gsap.to('.page-hero__rings', { yPercent: -25, rotate: 6, ease: 'none', scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- Generic reveals ---------- */
  // Set the hidden state once, then play a plain tween the first time the
  // trigger is reached. This survives ScrollTrigger refreshes and image loads.
  const revealOnce = (trigger, targets, from, to, start = 'top 85%') => {
    gsap.set(targets, from);
    ScrollTrigger.create({
      trigger, start, once: true,
      onEnter: () => gsap.to(targets, { ...to, overwrite: true, clearProps: 'transform,opacity' })
    });
  };
  splits.filter(s => s !== heroSplit).forEach(({ el, words }) => {
    revealOnce(el, words, { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: .05, ease: 'expo.out' });
  });
  $$('.reveal').forEach(el => {
    revealOnce(el, el, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' }, 'top 92%');
  });
  $$('.reveal-group').forEach(group => {
    revealOnce(group, [...group.children], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, stagger: .08, ease: 'expo.out' }, 'top 88%');
  });

  /* ---------- Scroll fill text ---------- */
  fills.forEach(({ el, words }) => {
    ScrollTrigger.create({
      trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true,
      onUpdate: self => {
        const n = Math.round(self.progress * words.length);
        words.forEach((w, i) => w.classList.toggle('is-on', i < n));
      }
    });
  });

  /* ---------- Pinned scene ---------- */
  if ($('.scene')) {
    const scene = gsap.timeline({ scrollTrigger: { trigger: '.scene', start: 'top top', end: 'bottom bottom', scrub: 1 } });
    scene.from('.scene__title', { scale: .7, opacity: .2, duration: 1, ease: 'power2.out' }, 0);
    const flyFrom = [
      { x: '30vw', y: '30vh', rotate: -8 }, { x: '-25vw', y: '35vh', rotate: 10 },
      { x: '-28vw', y: '-25vh', rotate: -6 }, { x: '25vw', y: '-30vh', rotate: 8 },
      { x: '0vw', y: '45vh', rotate: -4 }, { x: '10vw', y: '-20vh', rotate: 0 }, { x: '-10vw', y: '20vh', rotate: 0 }
    ];
    $$('.fly').forEach((f, i) => scene.from(f, { ...flyFrom[i % flyFrom.length], scale: .4, opacity: 0, duration: 1, ease: 'power3.out' }, .1 + i * .08));
    scene.to('.fly', { y: i => -60 - i * 25, duration: 1, ease: 'none' }, 1.1);
    scene.to('.scene__grid', { scale: 1.08, duration: 2, ease: 'none' }, 0);
  }

  /* ---------- Event-type roll ---------- */
  const rollList = $('.roll__list');
  if (rollList) {
    const rollItems = $$('em', rollList);
    const rollMatch = $('#rollMatch');
    if (rollMatch) gsap.set(rollMatch, { opacity: 0, y: 40 });
    ScrollTrigger.create({
      trigger: '.roll', start: 'top 60%', once: true,
      onEnter: () => {
        const h = rollItems[0].offsetHeight;
        gsap.fromTo(rollList, { y: 0 }, {
          y: -h * (rollItems.length - 1), duration: 3.2, ease: 'power4.out',
          onComplete: () => rollMatch && gsap.to(rollMatch, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' })
        });
      }
    });
  }

  /* ---------- How it works (sticky panels) ---------- */
  const steps = $$('.flow .step');
  const panels = $$('.panel');
  if (steps.length && panels.length) {
    const setStep = i => {
      steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
      panels.forEach((p, k) => p.classList.toggle('is-active', k === i));
    };
    setStep(0);
    ScrollTrigger.matchMedia({
      '(min-width: 1081px)': () => {
        steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: self => self.isActive && setStep(i) }));
        gsap.to('.flow__progress span', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.flow__steps', start: 'top 55%', end: 'bottom 55%', scrub: true } });
      },
      '(max-width: 1080px)': () => steps.forEach(s => s.classList.add('is-active'))
    });
  }

  /* ---------- Rings lock ---------- */
  $$('.lock').forEach(lockEl => {
    const l = $('.lock__ring--l', lockEl), r = $('.lock__ring--r', lockEl);
    gsap.timeline({ scrollTrigger: { trigger: lockEl, start: 'top 85%', end: 'top 30%', scrub: 1 } })
      .fromTo(l, { xPercent: -24 }, { xPercent: 25.4, ease: 'none' }, 0)
      .fromTo(r, { xPercent: 24 }, { xPercent: -25.4, ease: 'none' }, 0)
      .to(r, { borderColor: '#337DFC', ease: 'none' }, .6)
      .from($$('.lock__label', lockEl), { opacity: 0, y: 10, ease: 'none' }, 0);
  });

  /* ---------- Venue stack ---------- */
  const cards = $$('.vcard');
  cards.forEach((card, i) => {
    if (i < cards.length - 1) {
      gsap.to(card, { scale: .95, filter: 'brightness(.82)', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 20%', scrub: true } });
    }
    gsap.fromTo($('img', card), { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 20%', scrub: true } });
  });

  /* ---------- Parallax images ---------- */
  $$('[data-parallax] img').forEach(img => {
    gsap.fromTo(img, { yPercent: -8, scale: 1.15 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- CTA + footer ---------- */
  if ($('.cta')) {
    gsap.fromTo('.cta__rings', { rotate: -10, scale: .9 }, { rotate: 6, scale: 1.05, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.cta .lede, .cta__buttons', { opacity: 0, y: 30, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.cta', start: 'top 60%' } });
  }
  if ($('.footer__word')) gsap.from('.footer__word', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer__word', start: 'top 95%' } });

  window.addEventListener('load', () => ScrollTrigger.refresh());

  /* ---------- Nav theme + hide on scroll ---------- */
  function setupNav() {
    const nav = $('#nav');
    if (!nav) return;
    const sections = $$('[data-theme]');
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const current = sections.find(s => { const r = s.getBoundingClientRect(); return r.top <= 48 && r.bottom > 48; });
      nav.classList.toggle('is-light', current?.dataset.theme === 'light');
      nav.classList.toggle('is-hidden', y > last && y > 400 && !document.body.classList.contains('menu-open'));
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Venue filters ---------- */
  function setupFilters() {
    const btns = $$('.filters button');
    if (!btns.length) return;
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.classList.toggle('is-active', x === b));
      const f = b.dataset.filter;
      const items = $$('.venue');
      items.forEach(v => v.classList.toggle('is-hidden', f !== 'all' && v.dataset.type !== f));
      if (window.gsap && !reduce) gsap.fromTo(items.filter(v => !v.classList.contains('is-hidden')), { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: .05, duration: .6, ease: 'expo.out' });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }));
  }

  /* ---------- Mobile menu ---------- */
  function setupMenu() {
    const btn = $('.nav__burger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    $$('.menu a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
  }
})();
