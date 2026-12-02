/* 說明會頁：點選身分（上班族／小品牌業主／企業老闆）→ 捲到下面對應的區域 */
(function () {
  var KEYS = ['上班族', '小型品牌業主', '企業老闆'];
  function setup() {
    if (!/\/courses\/aibusiness/.test(location.pathname)) return;
    var imgs = Array.prototype.slice.call(document.querySelectorAll('img[alt^="族群："]'));
    if (imgs.length < 3) return;
    var panels = {};
    imgs.forEach(function (im) {
      var k = im.alt.replace('族群：', '').split('｜')[0];
      var p = im.closest('div[style*="1080px"]');
      if (p) panels[k] = p;
    });
    Array.prototype.slice.call(document.querySelectorAll('div[style*="999px"]')).forEach(function (el) {
      if (el.getAttribute('data-aud-ready')) return;
      var m = el.textContent.trim().match(/^(?:我是)?(上班族|小型品牌業主|小品牌業主|企業老闆)$/);
      if (!m) return;
      var key = m[1] === '小品牌業主' ? '小型品牌業主' : m[1];
      el.setAttribute('data-aud-ready', '1'); el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
      function go() {
        var p = panels[key]; if (!p) return;
        var nav = document.querySelector('header, .navbar, nav');
        var off = 90 + (nav && getComputedStyle(nav).position.match(/fixed|sticky/) ? nav.getBoundingClientRect().height : 0);
        window.scrollTo({ top: p.getBoundingClientRect().top + window.pageYOffset - off, behavior: 'smooth' });
      }
      el.addEventListener('click', go);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      el.addEventListener('mouseenter', function () { el.style.background = '#FFD52E'; el.style.color = '#111111'; el.style.borderColor = '#FFD52E'; });
      el.addEventListener('mouseleave', function () { el.style.background = '#222226'; el.style.color = '#ffffff'; el.style.borderColor = '#3a3a40'; });
    });
  }
  setup();
  var n = 0, iv = setInterval(function () { setup(); if (++n > 40) clearInterval(iv); }, 500);
})();
