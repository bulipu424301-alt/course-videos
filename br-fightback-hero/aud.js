/* 說明會頁：點身分卡片 → 卡片下方打開「你的 AI 員工小組」結果卡；按「看你的完整方案」才捲到該身分的圖卡 */
(function () {
  var Y = '#FFD52E';
  function navOffset() {
    /* 算出所有釘在畫面上方的列（網站選單＋課程簡介／課程要點那條）總共多高 */
    var all = document.querySelectorAll('body *'), bottom = 0;
    for (var i = 0; i < all.length; i++) {
      var cs = getComputedStyle(all[i]);
      if (!/fixed|sticky/.test(cs.position) || cs.top === 'auto') continue;
      var h = all[i].getBoundingClientRect().height, t = parseFloat(cs.top) || 0;
      if (h > 0 && h < 200 && t < 200 && all[i].getBoundingClientRect().width > 200) bottom = Math.max(bottom, t + h);
    }
    return 14 + (bottom || 70);
  }
  function scrollToEl(el, extra) {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - navOffset() - (extra || 0), behavior: 'smooth' });
  }
  /* Teachify 有時會把 style 的空格拿掉（outline-offset:21px），頁面上的 CSS 動畫和這段程式都是認「有空格」的寫法，
     這裡統一改回有空格的寫法，讓整頁的動畫和身分卡片都能對到 */
  function normalizeStyles() {
    var els = document.querySelectorAll('main [style]');
    for (var i = 0; i < els.length; i++) {
      var s = els[i].getAttribute('style') || '';
      if (/:[^ \/]/.test(s.replace(/https?:\/\//g, ''))) els[i].setAttribute('style', els[i].style.cssText);
    }
  }
  function setup() {
    if (!/\/courses\/aibusiness/.test(location.pathname)) return;
    normalizeStyles();
    var root = document.querySelector('div[style*="outline-offset: 26px"]');
    if (!root || root.getAttribute('data-aud2')) return;
    var cards = Array.prototype.slice.call(root.querySelectorAll('div[style*="outline-offset: 21px"]'));
    var results = Array.prototype.slice.call(root.querySelectorAll('div[style*="outline-offset: 22px"]'));
    if (cards.length < 3 || results.length < 3) return;
    var imgs = Array.prototype.slice.call(document.querySelectorAll('img[alt^="族群："]'));
    function panelFor(card) {
      var t = card.textContent, key = /個人品牌|小品牌/.test(t) ? '個人品牌' : (/企業老闆/.test(t) ? '企業老闆' : '上班族');
      for (var i = 0; i < imgs.length; i++) {
        if (imgs[i].alt.indexOf('族群：' + key) === 0 || (key === '個人品牌' && imgs[i].alt.indexOf('族群：小型品牌') === 0)) {
          return imgs[i].closest('div[style*="1080px"]') || imgs[i];
        }
      }
      return null;
    }
    root.setAttribute('data-aud2', '1');
    var tap = root.querySelector('div[style*="outline-offset: 25px"]');
    function goCircle(card) {
      var kids = card.children;
      for (var i = kids.length - 1; i >= 0; i--) { if (/[›✓]/.test(kids[i].textContent)) return kids[i]; }
      return null;
    }
    function paint(card, on) {
      card.style.borderColor = on ? Y : '#3a3a40';
      card.style.background = on ? '#2a2716' : '#1d1d21';
      var g = goCircle(card);
      if (g) { g.style.background = on ? Y : 'transparent'; g.style.color = on ? '#111111' : Y; g.innerHTML = on ? '✓' : '›'; }
    }
    function closeAll() {
      for (var i = 0; i < cards.length; i++) { paint(cards[i], false); results[i].style.display = 'none'; }
    }
    cards.forEach(function (card, i) {
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      function open() {
        var wasOpen = results[i].style.display === 'block';
        closeAll();
        if (tap) tap.style.display = 'none';
        if (wasOpen) return;
        results[i].style.display = 'block';
        paint(card, true);
        scrollToEl(card, 4);
      }
      card.addEventListener('click', open);
      card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      var btn = results[i].querySelector('div[style*="outline-offset: 23px"]');
      var sw = results[i].querySelector('div[style*="outline-offset: 24px"]');
      if (btn) btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var p = panelFor(card);
        if (!p) return;
        scrollToEl(p, 0);
        /* 到了之後，圖卡外框黃光閃兩下 */
        var img = p.querySelector('img') || p;
        img.style.outlineOffset = '-5px';
        [700, 1050, 1400, 1750].forEach(function (t, k) {
          setTimeout(function () { img.style.outline = k % 2 === 0 ? '5px solid #FFD52E' : 'none'; }, t);
        });
      });
      if (sw) sw.addEventListener('click', function (e) {
        e.stopPropagation();
        closeAll();
        scrollToEl(root, 0);
      });
    });
  }
  setup();
  var n = 0, iv = setInterval(function () { setup(); if (++n > 40) clearInterval(iv); }, 500);
})();
