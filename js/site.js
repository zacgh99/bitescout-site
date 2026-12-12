/* ============================================================
   BiteScout — site behaviour
   ============================================================ */

// Nav shadow on scroll
(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;
  function update() {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// Mobile menu
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  function setOpen(open) {
    links.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  toggle.addEventListener('click', function () {
    setOpen(!links.classList.contains('open'));
  });

  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });

  // Tap the scrim to dismiss
  document.addEventListener('click', function (e) {
    if (!links.classList.contains('open')) return;
    if (!links.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });

  // Never leave the menu open when we cross back to the desktop layout
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1000) setOpen(false);
  });
})();

// Mark the current page in the nav
(function () {
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === page && !a.classList.contains('nav-get')) a.classList.add('current');
  });
})();

// Scroll reveal
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (i) { i.classList.add('shown'); });
    return;
  }

  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('shown');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

  items.forEach(function (i) { obs.observe(i); });
})();

// FAQ accordion
(function () {
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function (item) {
    var q = item.querySelector('.faq-q');
    if (!q) return;
    q.setAttribute('aria-expanded', 'false');
    q.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      items.forEach(function (other) {
        other.classList.remove('open');
        var oq = other.querySelector('.faq-q');
        if (oq) oq.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

// How-it-works track switcher (Food lover / Business owner)
(function () {
  var buttons = document.querySelectorAll('.track-btn');
  var tracks = document.querySelectorAll('.track');
  if (!buttons.length || !tracks.length) return;

  function show(name) {
    buttons.forEach(function (b) {
      var on = b.dataset.track === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    tracks.forEach(function (t) {
      t.classList.toggle('active', t.dataset.track === name);
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      show(b.dataset.track);
      history.replaceState(null, '', '#' + b.dataset.track);
    });
  });

  // Deep link support: how-it-works.html#owner
  var hash = window.location.hash.replace('#', '');
  if (hash === 'owner' || hash === 'eater') show(hash);
})();
// Interactive, illustrative discovery preview (not live venue data).
(function(){var buttons=document.querySelectorAll('[data-demo]'), result=document.querySelector('.demo-result');if(!result)return;var copy={all:['Explore your neighbourhood','Discover local food spots on the map'],trucks:['Find food trucks','Explore street food and mobile kitchens'],dessert:['Find dessert spots','Explore sweet treats and local bakers']};buttons.forEach(function(b){b.addEventListener('click',function(){buttons.forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});result.querySelector('strong').textContent=copy[b.dataset.demo][0];result.querySelector('small').textContent=copy[b.dataset.demo][1];});});})();

// Select a real app screenshot; no live venue data is loaded.
(function(){var buttons=document.querySelectorAll('[data-screen]'),panels=document.querySelectorAll('[data-panel]');buttons.forEach(function(button){button.addEventListener('click',function(){buttons.forEach(function(b){b.setAttribute('aria-pressed',String(b===button));});panels.forEach(function(p){p.hidden=p.dataset.panel!==button.dataset.screen;});});});})();
