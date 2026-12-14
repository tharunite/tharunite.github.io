/* Tharun Kumar · portfolio behaviour, no dependencies */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ticker ---------- */

  var tickerItems = [
    'Python', 'NumPy', 'FastAPI', 'Docker', 'SQLite', 'scikit-learn',
    'faster-whisper', 'CTranslate2 int8', 'Socrata API', 'recall@10',
    'macro-F1', 'WER', 'p99', 'bootstrap CI'
  ];

  function buildTicker() {
    var track = document.getElementById('ticker');
    if (!track) return;
    var row = tickerItems.map(function (t) { return '<span>' + t + '</span>'; }).join('');
    track.innerHTML = row + row;
  }

  /* ---------- projects ---------- */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function sparkHTML(spark) {
    if (!spark || !spark.values || !spark.values.length) return '';
    var max = Math.max.apply(null, spark.values) || 1;
    var min = Math.min.apply(null, spark.values);
    var useLog = max / Math.max(min, 1e-9) > 40;
    var bars = spark.values.map(function (v, i) {
      var frac = useLog
        ? Math.log(1 + v) / Math.log(1 + max)
        : v / max;
      var h = Math.max(3, Math.round(frac * 40));
      var label = (spark.labels && spark.labels[i]) || '';
      return '<b class="' + (i === spark.highlight ? 'on' : '') + '" style="height:' + h + 'px" title="' +
        esc(label + ': ' + v + (spark.unit ? ' ' + spark.unit : '')) + '"></b>';
    }).join('');
    return '<div class="spark" role="img" aria-label="' +
      esc(spark.unit + ' by configuration: ' + spark.values.join(', ')) + '">' + bars +
      '<span class="spark-unit">' + esc(spark.unit || '') + '</span></div>';
  }

  var NEXT_TILE =
    '<article class="card next" data-reveal style="--i:2">' +
      '<div class="card-top"><span class="idx">next</span><span class="cat">In the queue</span></div>' +
      '<h3 class="card-title">Three more being built</h3>' +
      '<p class="card-what">A char-level transformer written from scratch, retrieval-augmented generation with a real retrieval evaluation, and a serving benchmark. Each one lands in this grid with its numbers the day it is public.</p>' +
      '<ul class="queue">' +
        '<li><span class="q-dot" aria-hidden="true"></span>transformer from scratch</li>' +
        '<li><span class="q-dot" aria-hidden="true"></span>RAG with retrieval eval</li>' +
        '<li><span class="q-dot" aria-hidden="true"></span>serving benchmark</li>' +
      '</ul>' +
    '</article>';

  function cardHTML(p, i) {
    var n = String(i + 1).padStart(2, '0');
    var stack = (p.stack || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    return '' +
      '<article class="card" data-reveal data-cat="' + esc(p.category) + '" style="--i:' + (i % 4) + '">' +
        '<div class="card-top"><span class="idx">' + n + '</span><span class="cat">' + esc(p.category) + '</span></div>' +
        '<h3 class="card-title"><a href="' + esc(p.repo) + '">' + esc(p.name) + '</a></h3>' +
        '<p class="card-what">' + esc(p.what) + '</p>' +
        '<div class="result">' +
          '<p class="result-value">' + esc(p.result.value) + '</p>' +
          '<p class="result-label">' + esc(p.result.label) + '</p>' +
          '<p class="result-detail">' + esc(p.result.detail) + '</p>' +
        '</div>' +
        sparkHTML(p.spark) +
        '<div class="card-foot">' +
          '<ul class="stack">' + stack + '</ul>' +
          '<a class="repo-link" href="' + esc(p.repo) + '">repo <span aria-hidden="true">↗</span></a>' +
        '</div>' +
      '</article>';
  }

  function buildFilters(projects) {
    var host = document.getElementById('filters');
    if (!host) return;
    var cats = [];
    projects.forEach(function (p) {
      if (cats.indexOf(p.category) === -1) cats.push(p.category);
    });
    var all = ['All'].concat(cats);
    host.innerHTML = all.map(function (c) {
      var n = c === 'All' ? projects.length : projects.filter(function (p) { return p.category === c; }).length;
      return '<button class="filter" type="button" data-cat="' + esc(c) + '" aria-pressed="' +
        (c === 'All' ? 'true' : 'false') + '">' + esc(c) +
        '<span class="count">' + n + '</span></button>';
    }).join('');

    host.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn) return;
      var cat = btn.getAttribute('data-cat');
      Array.prototype.forEach.call(host.querySelectorAll('.filter'), function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      var shown = 0;
      Array.prototype.forEach.call(document.querySelectorAll('.card'), function (card) {
        if (card.classList.contains('next')) return;
        var match = cat === 'All' || card.getAttribute('data-cat') === cat;
        card.hidden = !match;
        if (match) shown++;
      });
      var status = document.getElementById('filter-status');
      if (status) status.textContent = shown + ' projects shown' + (cat === 'All' ? '' : ' in ' + cat);
    });
  }

  function revealAll() {
    var els = document.querySelectorAll('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  }

  function countUp(el, to, ms) {
    if (reduceMotion) { el.textContent = String(to); return; }
    var start = performance.now();
    function frame(now) {
      var t = Math.min(1, (now - start) / ms);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(to * eased));
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    // safety: never leave the number short if frames are throttled
    setTimeout(function () { el.textContent = String(to); }, ms + 500);
  }

  function setCount(n) {
    var el = document.getElementById('fact-count');
    if (!el) return;
    el.setAttribute('data-count', String(n));
    countUp(el, n, 900);
  }

  function cardGlow() {
    if (reduceMotion) return;
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.card');
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  function loadProjects() {
    var host = document.getElementById('projects');
    if (!host) return;
    fetch('data/projects.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        var projects = (data && data.projects) || [];
        host.innerHTML = projects.map(cardHTML).join('') + NEXT_TILE;
        buildFilters(projects);
        revealAll();
        setCount(projects.length);
      })
      .catch(function () {
        host.innerHTML = '<p class="load-error">The project list did not load. Everything is on ' +
          '<a href="https://github.com/tharunite">github.com/tharunite</a>.</p>';
        setCount(7);
      });
  }

  /* ---------- header progress + clock ---------- */

  function progress() {
    var bar = document.getElementById('progress');
    if (!bar) return;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = 'scaleX(' + p + ')';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function clock() {
    var el = document.getElementById('clock');
    if (!el) return;
    function tick() {
      try {
        el.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
        }).format(new Date());
      } catch (err) {
        el.textContent = '';
      }
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- hero: gradient descent on Himmelblau ---------- */

  function initLoss() {
    var field = document.getElementById('loss-field');
    var path = document.getElementById('loss-path');
    var readout = document.getElementById('readout');
    if (!field || !path || !field.getContext) return;

    var fctx = field.getContext('2d');
    var pctx = path.getContext('2d');
    var D = 5.2;              // domain: -D..D
    var W = 0, H = 0, dpr = 1;

    function f(x, y) {
      var a = x * x + y - 11;
      var b = x + y * y - 7;
      return a * a + b * b;
    }
    function grad(x, y) {
      var a = x * x + y - 11;
      var b = x + y * y - 7;
      return [4 * x * a + 2 * b, 2 * a + 4 * y * b];
    }

    function size() {
      var r = field.getBoundingClientRect();
      if (!r.width) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      [field, path].forEach(function (c) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
        c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
      });
      drawField();
      if (reduceMotion) drawPath(route.length - 1);
    }

    function drawField() {
      fctx.clearRect(0, 0, W, H);
      var size = 10;
      fctx.font = size + 'px "JetBrains Mono", ui-monospace, monospace';
      fctx.textAlign = 'center';
      fctx.textBaseline = 'middle';
      var cols = Math.max(2, Math.floor(W / size));
      var rows = Math.max(2, Math.floor(H / size));
      var ox = (W - cols * size) / 2 + size / 2;
      var oy = (H - rows * size) / 2 + size / 2;
      var chars = '·:-=+*#%@';
      var maxF = f(D, D) || 1;
      for (var j = 0; j < rows; j++) {
        for (var i = 0; i < cols; i++) {
          var x = -D + (2 * D) * (i / (cols - 1));
          var y = D - (2 * D) * (j / (rows - 1));
          var t = Math.pow(Math.min(1, Math.log(1 + f(x, y)) / Math.log(601)), 0.7);
          var idx = Math.round((1 - t) * (chars.length - 1));
          fctx.fillStyle = 'rgba(200, 210, 192, ' + (0.05 + (1 - t) * 0.55).toFixed(3) + ')';
          fctx.fillText(chars.charAt(idx), ox + i * size, oy + j * size);
        }
      }
    }

    // one descent route, restarted with a new start point each loop
    var route = [];
    var step = 0;
    var holdUntil = 0;
    var ending = false;

    function buildRoute() {
      var x = (Math.random() * 2 - 1) * (D - 1.4);
      var y = (Math.random() * 2 - 1) * (D - 1.4);
      var pts = [{ x: x, y: y, f: f(x, y) }];
      var lr = 0.008;
      for (var k = 0; k < 260; k++) {
        var g = grad(x, y);
        var mag = Math.hypot(g[0], g[1]);
        if (mag < 0.004) break;
        var nx = x - lr * g[0];
        var ny = y - lr * g[1];
        if (Math.abs(nx) > D || Math.abs(ny) > D) break;
        x = nx; y = ny;
        pts.push({ x: x, y: y, f: f(x, y) });
      }
      route = pts;
      step = 0;
      holdUntil = 0;
      ending = false;
    }

    function toPx(p) {
      return [((p.x + D) / (2 * D)) * W, ((D - p.y) / (2 * D)) * H];
    }

    function drawPath(upto) {
      pctx.clearRect(0, 0, W, H);
      if (route.length < 2) return;
      var last = Math.min(upto, route.length - 1);
      pctx.lineWidth = 1.6;
      pctx.strokeStyle = 'rgba(201, 242, 77, 0.85)';
      pctx.lineJoin = 'round';
      pctx.beginPath();
      for (var i = 0; i <= last; i++) {
        var q = toPx(route[i]);
        if (i === 0) pctx.moveTo(q[0], q[1]);
        else pctx.lineTo(q[0], q[1]);
      }
      pctx.stroke();

      var head = toPx(route[last]);
      pctx.beginPath();
      pctx.arc(head[0], head[1], 4.2, 0, Math.PI * 2);
      pctx.fillStyle = '#c9f24d';
      pctx.shadowColor = 'rgba(201, 242, 77, 0.9)';
      pctx.shadowBlur = 12;
      pctx.fill();
      pctx.shadowBlur = 0;

      var start = toPx(route[0]);
      pctx.beginPath();
      pctx.arc(start[0], start[1], 2, 0, Math.PI * 2);
      pctx.fillStyle = 'rgba(236, 238, 233, 0.55)';
      pctx.fill();
    }

    var lastText = 0;
    var ending = false;
    function loop(now) {
      if (!route.length) buildRoute();
      if (ending) {
        if (now > holdUntil) { buildRoute(); ending = false; }
      } else {
        step += 1.6;
        if (step >= route.length - 1) {
          step = route.length - 1;
          holdUntil = now + 1600;
          ending = true;
        }
      }
      drawPath(Math.floor(step));
      if (now - lastText > 110 && readout) {
        var p = route[Math.min(Math.floor(step), route.length - 1)];
        readout.textContent = 'iter ' + Math.min(Math.floor(step), route.length - 1) +
          ' · f = ' + p.f.toFixed(p.f < 10 ? 2 : 0);
        lastText = now;
      }
      requestAnimationFrame(loop);
    }

    size();
    window.addEventListener('resize', size);

    if (reduceMotion) {
      // one static descent, no animation loop
      buildRoute();
      drawPath(route.length - 1);
      var end = route[route.length - 1];
      if (readout) readout.textContent = 'f = ' + end.f.toFixed(2);
    } else {
      buildRoute();
      requestAnimationFrame(loop);
    }
  }

  /* ---------- boot ---------- */

  buildTicker();
  loadProjects();
  progress();
  clock();
  initLoss();
  cardGlow();
  revealAll();

  // if anything above the fold never got observed, show it anyway
  setTimeout(function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-reveal]:not(.in)'), function (el) {
      el.classList.add('in');
    });
  }, 2600);
})();
