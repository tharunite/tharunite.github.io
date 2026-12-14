/* Tharun Kumar · renders the work list from data/projects.json */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function cardHTML(p, i) {
    return '' +
      '<article class="card" data-reveal style="transition-delay:' + (i * 40) + 'ms">' +
        '<div class="card-head">' +
          '<h3 class="card-title"><a href="' + esc(p.repo) + '">' + esc(p.name) + '</a></h3>' +
          '<a class="card-link" href="' + esc(p.repo) + '">repo <span aria-hidden="true">↗</span></a>' +
        '</div>' +
        '<p class="card-line">' + esc(p.line) + '</p>' +
        '<div class="card-meta">' +
          '<p class="card-number">' + esc(p.number) + '</p>' +
          '<p class="card-stack">' + esc(p.stack) + '</p>' +
        '</div>' +
      '</article>';
  }

  function reveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  }

  var host = document.getElementById('projects');
  if (!host) return;

  fetch('data/projects.json', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (data) {
      host.innerHTML = (data.projects || []).map(cardHTML).join('');
      reveal();
    })
    .catch(function () {
      host.innerHTML = '<p class="queue">The list did not load. Everything is on ' +
        '<a href="https://github.com/tharunite">github.com/tharunite</a>.</p>';
    });

  reveal();
})();
