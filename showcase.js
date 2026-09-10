/* ──────────────────────────────────────────────────────────────
   showcase.js — login-page hero. Cross-fades through screenshots
   of the portal, with manual prev/next controls.
   Self-contained: touches nothing in app.js. Delete this file and
   its <script> tag to remove the showcase entirely.
   ────────────────────────────────────────────────────────────── */
(function () {
  var SHOTS = [
    ['images/01-dashboard.png',          'Stock levels, category split and recent activity at a glance'],
    ['images/02-inventory.png',          'Inventory grouped by price tier, searchable, editable inline'],
    ['images/08-year-tracker.png',       'Closing stock for every month of the year, side by side'],
    ['images/03-suppliers.png',          'Ordering starts with the supplier and what they stock'],
    ['images/04-order-email.png',        'The order email drafted and ready to send'],
    ['images/06-consumption-detail.png', 'Opening and closing counts for a single function'],
    ['images/07-consumption-sheet.png',  'The printed consumption sheet, costed per line'],
    ['images/05-order-history.png',      'Every order kept, re-openable and re-printable']
  ];

  var HOLD = 4200;

  function init() {
    var frame = document.getElementById('scFrame');
    var cap   = document.getElementById('scCap');
    var dots  = document.getElementById('scDots');
    if (!frame) return;

    var imgs = SHOTS.map(function (s, idx) {
      var el = document.createElement('img');
      el.src = s[0];
      el.alt = s[1];
      if (idx === 0) { el.className = 'on'; } else { el.loading = 'lazy'; }
      frame.appendChild(el);
      return el;
    });

    var i = 0;
    if (cap) cap.textContent = SHOTS[0][1];
    if (imgs.length < 2) return;

    // dots
    var dotEls = [];
    if (dots) {
      SHOTS.forEach(function (s, idx) {
        var d = document.createElement('button');
        d.type = 'button';
        d.className = 'sc-dot' + (idx === 0 ? ' on' : '');
        d.setAttribute('aria-label', 'Show screen ' + (idx + 1) + ' of ' + SHOTS.length);
        d.addEventListener('click', function () { go(idx); });
        dots.appendChild(d);
        dotEls.push(d);
      });
    }

    function show(n) {
      imgs[i].classList.remove('on');
      if (dotEls[i]) dotEls[i].classList.remove('on');
      i = (n + imgs.length) % imgs.length;
      imgs[i].classList.add('on');
      if (dotEls[i]) dotEls[i].classList.add('on');
      if (cap) cap.textContent = SHOTS[i][1];
    }

    // autoplay, restarted whenever the viewer takes control
    var timer = null;
    function play() {
      stop();
      timer = setInterval(function () {
        if (!document.hidden) show(i + 1);
      }, HOLD);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function go(n) { show(n); play(); }

    // prev / next
    [['prev', '‹', -1], ['next', '›', 1]].forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sc-arrow sc-' + b[0];
      btn.innerHTML = b[1];
      btn.setAttribute('aria-label', b[0] === 'prev' ? 'Previous screen' : 'Next screen');
      btn.addEventListener('click', function () { go(i + b[2]); });
      frame.appendChild(btn);
    });

    // arrow keys when the hero has focus
    frame.setAttribute('tabindex', '0');
    frame.setAttribute('role', 'group');
    frame.setAttribute('aria-label', 'Screenshots of the portal');
    frame.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft')  { e.preventDefault(); go(i - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    });

    // pause while the pointer is over the hero
    frame.addEventListener('mouseenter', stop);
    frame.addEventListener('mouseleave', play);

    var reduced = window.matchMedia &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) play();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
