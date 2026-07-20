/* Barbieria 88 — Milano Niguarda
   Plumbing canonico (PLUMBING_V 2) + codice-firma del sito.
   Il codice-firma sta SOTTO il marcatore di fine plumbing e si registra
   comunque SUBITO allo script load, mai dentro setTimeout o l'intro. */

(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) root.classList.add('reduced-motion');

  /* ══════════ CONFIG PER-SITO ══════════ */
  var SITE = {
    slug: 'barbieria88',
    whatsapp: {
      number: '393515858701',
      message: 'Buongiorno! Vorrei prenotare un appuntamento da Barbieria 88.',
      ids: ['ctaPrenota', 'heroWhatsapp', 'doveWhatsapp', 'barWhatsapp'],
    },
    /* Mar–Sab 10:00–19:00 · domenica e lunedì chiuso.
       Fonti concordanti: scheda Treatwell del salone e scheda Google
       («Apre mar alle ore 10»). ⚠️ Alcune directory di terze parti
       riportano ancora l'orario spezzato 09:30–12:00 / 13:00–19:00 del
       vecchio sito: da confermare col titolare prima del pitch. */
    hours: {
      0: [], 1: [],
      2: [['10:00', '19:00']],
      3: [['10:00', '19:00']],
      4: [['10:00', '19:00']],
      5: [['10:00', '19:00']],
      6: [['10:00', '19:00']],
    },
    hoursStatusId: 'orarioStato',
    hoursTableSelector: '[data-day]',
    todayClass: 'is-today',
    introId: 'intro',
    introDuration: 2100,
    revealSelector: '.reveal',
    inViewClass: 'in-view',
    breakpointMenu: 960,
    EN: {
      'nav.storia': 'The house', 'nav.sale': 'The two rooms', 'nav.servizi': 'Services',
      'nav.voci': 'Reviews', 'nav.dove': 'Find us',
      'cta.prenota': 'Book', 'a.lang': 'Change language', 'a.menu': 'Open the menu',
      'a.chiudi': 'Close', 'a.zoomSala': 'Enlarge the photo of the cutting room',
      'a.zoomIngresso': 'Enlarge the photo of the entrance', 'a.zoomFacciata': 'Enlarge the photo of the shopfront',
      'alt.sala': 'The cutting room at Barbieria 88: petrol green walls, two emerald leather barber chairs, mirrors with geometric frames and fluted wall lights',
      'alt.sala2': 'The two emerald leather barber chairs in front of the mirrors',
      'alt.ingresso': 'The entrance of Barbieria 88: golden fan-patterned Deco wallpaper, green leather sofa and charcoal counter',
      'alt.ingresso2': 'The entrance with golden fan-patterned wallpaper and the green leather sofa',
      'alt.facciata': 'The shopfront of Barbieria 88 at Via Monte Rotondo 3, with the BARBIERIA sign and the N°88 roundel',
      'hero.kicker': 'Milan · Niguarda · at number 88',
      'hero.l1': 'Not your usual', 'hero.l2': 'barber',
      'hero.lead': 'A salon designed in 1930s style, where beard and hair are cut to measure — and where behind the second door the care of face and body carries on.',
      'hero.cta1': 'Message on WhatsApp', 'hero.cta2': 'The two rooms',
      'hero.rec': 'from 1,331 Treatwell reviews',
      'hero.soglia': 'Via Monte Rotondo 3 — the door in the middle',
      'storia.occhiello': 'The idea', 'storia.h': 'A day hotel,<br>a hundred years on',
      'storia.p1': 'In the 1920s the entrepreneur Cobianchi gave the people of Milan a place to stop and take care of themselves in the middle of the day. Barbieria 88 starts from there: a salon furnished and conceived in 1930s style, where you go back to having your beard and hair done by a barber, the way it once was.',
      'storia.p2': 'The project was born from the collaboration between <strong>Andrea and Nicola</strong>. In the chair the barber is <strong>Amatore</strong>, with thirty years of the trade behind him; the care of face and body is in the hands of <strong>Alessandra</strong>.',
      'storia.s1': 'the idea of the Milanese day hotels', 'storia.s2': 'the style of the furnishings, two rooms',
      'storia.s3': "Amatore's years of the trade",
      'sale.occhiello': 'Behind the glass', 'sale.h': 'Two rooms, one single care',
      'sale.uno.h': 'The cutting room',
      'sale.uno.p': 'Two chairs, mirrors with mosaic frames, the wall lights. This is where the tailored cut happens: scissors, razor or clipper, built around the features of your face and not from a catalogue. And the beard looked after properly.',
      'sale.uno.chi': 'barber · 5.0 from 830 reviews',
      'sale.due.h': 'The care room',
      'sale.due.p': 'The second door, the one almost nobody knows exists. Face and body treatments, for women and men: massages, manicure and pedicure, hair removal. Working with the Luxina Cella Milano and Lakshimi lines.',
      'sale.due.chi': 'beautician · 5.0 from 52 reviews',
      'muro.h': '1,331 people have already had their say',
      'muro.p': "The salon's average on Treatwell, where every review comes from an appointment that was actually booked. Amatore alone has 830 of them with a full score.",
      'servizi.occhiello': 'What happens here', 'servizi.h': 'From the beard to the hands',
      'servizi.c1.h': 'Barbering', 'servizi.c1.a': 'Tailored haircut',
      'servizi.c1.b': 'Beard shaping with scissors', 'servizi.c1.c': 'Traditional razor shave',
      'servizi.c1.d': 'Clipper finishing', 'servizi.c1.e': 'Hair care and treatments',
      'servizi.c2.h': 'Face and body', 'servizi.c2.a': 'Face treatments, women and men',
      'servizi.c2.b': 'Body treatments', 'servizi.c2.c': 'Massages',
      'servizi.c2.d': 'Manicure and pedicure', 'servizi.c2.e': 'Hair removal',
      'servizi.nota': 'The current price list is available in the shop or by phone: they prefer to quote the right price for the right service, rather than a tariff that goes out of date.',
      'voci.occhiello': 'What customers say', 'voci.h': 'Five, exactly as they were written',
      'prenota.h': 'The slot is held with a message',
      'prenota.p': 'A call or a WhatsApp to the same number. Saturday is the day that fills up first.',
      'prenota.wa': 'Message on WhatsApp',
      'dove.occhiello': 'Getting here', 'dove.h': 'Via Monte Rotondo 3',
      'dove.p': 'Niguarda, Milan. The Via Monte Rotondo bus stop is a few steps from the door.',
      'g.lun': 'Monday', 'g.mar': 'Tuesday', 'g.mer': 'Wednesday', 'g.gio': 'Thursday',
      'g.ven': 'Friday', 'g.sab': 'Saturday', 'g.dom': 'Sunday',
      'g.chiuso': 'closed', 'g.chiuso2': 'closed',
      'faq.h': 'Questions we often get',
      'faq.q1': 'Do I need an appointment?',
      'faq.a1': 'It is recommended: much of the work is by appointment and Saturday slots fill up first. A call or a WhatsApp message to 351 585 8701 is enough.',
      'faq.q2': 'Do you offer services for women too?',
      'faq.a2': 'Yes. Besides barbering, the second room takes care of face and body for women and men: beauty treatments, massages, manicure and pedicure, hair removal.',
      'faq.q3': 'What is a tailored cut?',
      'faq.a3': 'It is a shaping done with scissors, razor or clipper, built around the features of each individual face rather than a catalogue style.',
      'faq.q4': 'Which products do you use?',
      'faq.a4': 'The salon works with the Luxina Cella Milano and Lakshimi lines.',
      'faq.q5': 'When are you open?',
      'faq.a5': 'Tuesday to Saturday, 10:00 to 19:00. Closed Sunday and Monday.',
      'foot.desc': 'barber and body care', 'foot.orari': 'Tuesday to Saturday, 10:00 – 19:00',
      'foot.demo': 'Demonstration website made by Bespoke Studio using public data and photographs of the business.',
      'bar.chiama': 'Call', 'bar.wa': 'WhatsApp', 'bar.dove': 'Find us',
    },
  };
  /* ═════════════════════════════════════ */

  /* ---------- WhatsApp wiring ---------- */
  if (SITE.whatsapp.number) {
    var waHref = 'https://wa.me/' + SITE.whatsapp.number + '?text=' +
      encodeURIComponent(SITE.whatsapp.message);
    SITE.whatsapp.ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.href = waHref; el.target = '_blank'; el.rel = 'noopener'; }
    });
  }

  /* ---------- GSAP: registrazione IMMEDIATA + reveal + watchdog ---------- */
  var hasGsap = typeof gsap !== 'undefined';
  var hasST = hasGsap && typeof ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  function showAllReveals() {
    var els = document.querySelectorAll(SITE.revealSelector);
    els.forEach(function (el) { el.classList.add(SITE.inViewClass); });
    if (hasGsap) {
      if (hasST) {
        els.forEach(function (el) {
          ScrollTrigger.getAll().forEach(function (st) {
            if (st.trigger === el && !st.progress) st.kill();
          });
        });
      }
      gsap.set(els, { opacity: 1, y: 0, x: 0 });
    }
  }
  setTimeout(function () { if (!hasGsap || reducedMotion) showAllReveals(); }, 1500);

  if (hasGsap && !reducedMotion) {
    gsap.utils.toArray(SITE.revealSelector).forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 28 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  } else {
    if ('IntersectionObserver' in window && !reducedMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add(SITE.inViewClass); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(SITE.revealSelector).forEach(function (el) { io.observe(el); });
    } else {
      showAllReveals();
    }
  }

  /* ---------- intro skippabile ---------- */
  var intro = document.getElementById(SITE.introId);
  var heroEntrance = function () { if (window.bespokeHeroEntrance) window.bespokeHeroEntrance(); };
  function hideIntro() {
    if (!intro) return;
    var el = intro; intro = null;
    el.classList.add('hide');
    setTimeout(function () { el.remove(); }, 700);
    heroEntrance();
  }
  function killIntroNow() {
    if (!intro) return;
    var el = intro; intro = null;
    el.remove();
    heroEntrance();
  }
  if (reducedMotion || !intro) {
    if (intro) { intro.remove(); intro = null; }
    heroEntrance();
  } else {
    setTimeout(hideIntro, SITE.introDuration);
    setTimeout(hideIntro, 6000);
    intro.addEventListener('click', hideIntro);
  }

  /* ---------- burger menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('mainNav');
  if (burger && nav) {
    var lastFocus = null;
    var closeNav = function () {
      nav.classList.remove('nav-open');
      burger.setAttribute('aria-expanded', 'false');
      if (lastFocus) { lastFocus.focus(); lastFocus = null; }
    };
    var openNav = function () {
      killIntroNow();
      lastFocus = document.activeElement;
      nav.classList.add('nav-open');
      burger.setAttribute('aria-expanded', 'true');
      var first = nav.querySelector('a, button');
      if (first) first.focus();
    };
    burger.addEventListener('click', function () {
      nav.classList.contains('nav-open') ? closeNav() : openNav();
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('nav-open')) closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > SITE.breakpointMenu) closeNav();
    });
  }

  /* ---------- lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');
  if (lightbox && lightboxImg) {
    var opener = null;
    var openLb = function (src, alt) {
      lightboxImg.src = src; lightboxImg.alt = alt || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    };
    var closeLb = function () {
      lightbox.hidden = true; lightboxImg.src = '';
      document.body.style.overflow = '';
      if (opener) { opener.focus(); opener = null; }
    };
    document.querySelectorAll('[data-full]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opener = btn;
        var img = btn.querySelector('img');
        openLb(btn.getAttribute('data-full'), img ? img.alt : '');
      });
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) closeLb();
    });
  }

  /* ---------- orari dinamici Europe/Rome ---------- */
  function romeNow() {
    try {
      var f = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
      });
      var p = f.formatToParts(new Date());
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var get = function (t) { return p.find(function (x) { return x.type === t; }).value; };
      return { day: map[get('weekday')], mins: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }
  var toMin = function (hm) {
    var a = hm.split(':');
    return parseInt(a[0], 10) * 60 + parseInt(a[1], 10);
  };
  var fmt = function (m) {
    m = m % 1440;
    return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2);
  };
  var DAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function hoursState() {
    var now = romeNow();
    var wins = SITE.hours[now.day] || [];
    for (var i = 0; i < wins.length; i++) {
      var s = toMin(wins[i][0]), e = toMin(wins[i][1]);
      if (now.mins >= s && now.mins < Math.min(e, 1440)) {
        return { open: true, day: now.day, closesAt: fmt(e) };
      }
    }
    var prev = (now.day + 6) % 7;
    var pw = SITE.hours[prev] || [];
    for (var j = 0; j < pw.length; j++) {
      var pe = toMin(pw[j][1]);
      if (pe > 1440 && now.mins < pe - 1440) {
        return { open: true, day: prev, closesAt: fmt(pe) };
      }
    }
    for (var k = 0; k < wins.length; k++) {
      if (now.mins < toMin(wins[k][0])) {
        return { open: false, day: now.day, opensToday: fmt(toMin(wins[k][0])) };
      }
    }
    for (var d = 1; d <= 7; d++) {
      var nd = (now.day + d) % 7;
      var nw = SITE.hours[nd] || [];
      if (nw.length) return { open: false, day: now.day, opensDay: nd, opensAt: fmt(toMin(nw[0][0])) };
    }
    return { open: false, day: now.day };
  }

  function renderHours() {
    var el = document.getElementById(SITE.hoursStatusId);
    var st = hoursState();
    document.querySelectorAll(SITE.hoursTableSelector).forEach(function (row) {
      row.classList.toggle(SITE.todayClass,
        parseInt(row.getAttribute('data-day'), 10) === st.day);
    });
    if (!el) return;
    var en = root.lang === 'en';
    var txt;
    if (st.open) {
      txt = (en ? 'Open now' : 'Aperto ora') + ' · ' + (en ? 'closes at ' : 'chiude alle ') + st.closesAt;
    } else if (st.opensToday) {
      txt = (en ? 'Closed · opens today at ' : 'Chiuso · apre oggi alle ') + st.opensToday;
    } else if (st.opensAt !== undefined) {
      txt = (en ? 'Closed · opens ' + DAYS_EN[st.opensDay] + ' at ' : 'Chiuso · apre ' + DAYS_IT[st.opensDay] + ' alle ') + st.opensAt;
    } else {
      txt = en ? 'Closed' : 'Chiuso';
    }
    el.textContent = txt;
  }
  renderHours();
  setInterval(renderHours, 60000);

  /* ---------- i18n overlay ---------- */
  var originals = {};
  var I18N_ATTRS = [
    ['data-i18n', null],
    ['data-i18n-aria', 'aria-label'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-placeholder', 'placeholder'],
    ['data-i18n-title', 'title'],
  ];
  function setLang(lang) {
    root.lang = lang === 'en' ? 'en' : 'it';
    I18N_ATTRS.forEach(function (pair) {
      var dattr = pair[0], target = pair[1];
      if (!originals[dattr]) originals[dattr] = {};
      document.querySelectorAll('[' + dattr + ']').forEach(function (el) {
        var key = el.getAttribute(dattr);
        var store = originals[dattr];
        if (!(key in store)) store[key] = target ? el.getAttribute(target) : el.innerHTML;
        var val = lang === 'en' && SITE.EN[key] !== undefined ? SITE.EN[key] : store[key];
        if (target) el.setAttribute(target, val); else el.innerHTML = val;
      });
    });
    renderHours();
    var lt = document.getElementById('langToggle');
    if (lt) lt.textContent = lang === 'en' ? 'IT' : 'EN';
    try { localStorage.setItem(SITE.slug + '-lang', lang); } catch (e) {}
  }
  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      setLang(root.lang === 'en' ? 'it' : 'en');
    });
  }
  try {
    if (localStorage.getItem(SITE.slug + '-lang') === 'en') setLang('en');
  } catch (e) {}

  /* ---------- action-bar mobile ---------- */
  var actionBar = document.getElementById('actionBar');
  if (actionBar) {
    var onScroll = function () {
      actionBar.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ══════════ FINE PLUMBING — codice-firma di Barbieria 88 ══════════
     Due gesti, entrambi presi dal negozio vero:
     1. LE TRE ANTE — l'hero è la facciata (vetrina | porta | vetrina):
        le ante laterali si scostano verso l'esterno e la porta centrale
        sale, come se il negozio si aprisse. Gli elementi coinvolti NON
        hanno classe .reveal: due animazioni sulla stessa opacità = flash
        (regola anti-flash del 18/7).
     2. IL FILO — la linea liberty che scorre accanto alla storia si
        disegna sullo scroll. Lo stato nascosto (stroke-dashoffset) è nel
        CSS, quindi senza GSAP resterebbe invisibile: rete di sicurezza
        obbligatoria nel ramo senza-GSAP.                                */

  var filo = document.querySelector('.filo-draw');

  if (hasGsap && !reducedMotion) {
    // 1 · le tre ante — registrata SUBITO, eseguita a fine intro
    window.bespokeHeroEntrance = function () {
      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.vetrina__insegna', { opacity: 0, y: -18, duration: .7 })
        .from('.insegna__testo', { opacity: 0, letterSpacing: '.5em', duration: .8 }, '-=.45')
        .from('.anta--sx', { opacity: 0, xPercent: -7, duration: .9 }, '-=.5')
        .from('.anta--dx', { opacity: 0, xPercent: 7, duration: .9 }, '<')
        .from('.anta--porta', { opacity: 0, y: 26, duration: .85 }, '-=.62')
        .from('.hero__title .line', { opacity: 0, y: 20, stagger: .1, duration: .6 }, '-=.5')
        .from('.hero__lead, .hero__cta, .hero__nota', { opacity: 0, y: 14, stagger: .08, duration: .5 }, '-=.35')
        .from('.vetrina__soglia', { opacity: 0, duration: .6 }, '-=.3');
    };

    // 2 · il filo che si disegna accanto alla storia
    if (filo && hasST) {
      gsap.to(filo, {
        strokeDashoffset: 0, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: '.storia', start: 'top 72%', end: 'bottom 62%', scrub: .6 },
      });
    }
  } else {
    // rete di sicurezza: senza GSAP (o in reduced-motion) il filo deve
    // comunque essere visibile, altrimenti resta nascosto per sempre.
    if (filo) filo.style.strokeDashoffset = '0';
  }
})();
