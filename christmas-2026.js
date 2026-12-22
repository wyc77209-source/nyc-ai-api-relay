/* christmas-2026.js — festive banner + interactive Christmas tree + gentle snowfall.
   Zero dependencies, no network calls, no deals/prices. Active only until 2026-12-26 23:59:59 ET.
   Dismiss with × (remembered for the browser session). Styles live in a Shadow DOM so the host site is untouched. */
(function () {
  'use strict';
  if (window.__xmas2026) return;
  window.__xmas2026 = true;
  var END = Date.parse('2026-12-26T23:59:59-05:00');
  var q = location.search || '';
  var force = /[?&]xmas=1\b/.test(q);
  if (!force && Date.now() > END) return;
  var KEY = 'xmas2026-dismissed';
  try { if (!force && sessionStorage.getItem(KEY) === '1') return; } catch (e) {}

  var lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
  var zh = lang.indexOf('zh') === 0;
  var T = zh
    ? { banner: '\uD83C\uDF84 圣诞快乐 Merry Christmas！点右下角圣诞树点亮惊喜 ✨',
        bannerShort: '\uD83C\uDF84 圣诞快乐！点右下角圣诞树 ✨',
        tip: '点我点亮 \u2728', close: '关闭圣诞装饰', tree: '点亮圣诞树',
        wishes: ['\uD83C\uDF84 圣诞快乐，Merry Christmas！愿你今天被温柔以待 ✨', '\uD83C\uDF81 祝你圣诞快乐！平安喜乐，好运连连 \uD83C\uDF1F', '❄️ Happy Holidays！愿新的一年闪闪发光 ✨'] }
    : { banner: '\uD83C\uDF84 Merry Christmas · 圣诞快乐！Tap the tree at bottom right ✨',
        bannerShort: '\uD83C\uDF84 Merry Christmas! Tap the tree ✨',
        tip: 'Light me up \u2728', close: 'Close Christmas decorations', tree: 'Light up the Christmas tree',
        wishes: ['\uD83C\uDF84 Merry Christmas · 圣诞快乐！Wishing you a warm and joyful holiday ✨', '\uD83C\uDF81 Happy Holidays! Peace, joy and good luck to you \uD83C\uDF1F', '❄️ Season\'s greetings！愿新的一年闪闪发光 ✨'] };

  function treeSVG(cls) {
    var orn = [['50','46','#e63946'],['40','66','#ffd166'],['61','64','#4cc9f0'],['50','80','#f72585'],
               ['33','88','#ffd166'],['67','88','#e63946'],['42','100','#4cc9f0'],['58','102','#ffd166'],['50','66','#ffffff']];
    var s = '<svg class="' + cls + '" viewBox="0 0 100 130" aria-hidden="true" focusable="false">';
    s += '<rect x="44" y="112" width="12" height="12" rx="2" fill="#7a4a22"/>';
    s += '<polygon points="50,8 20,52 80,52" fill="#1f7a3f"/><polygon points="50,28 14,80 86,80" fill="#238b46"/><polygon points="50,52 8,112 92,112" fill="#2aa352"/>';
    s += '<polygon points="50,8 36,30 44,30 50,20 56,30 64,30" fill="#2fb85d" opacity=".55"/>';
    s += '<path d="M50,0 l2.6,5.6 6.1,.7 -4.5,4.2 1.2,6 -5.4,-3 -5.4,3 1.2,-6 -4.5,-4.2 6.1,-.7z" class="star" fill="#ffe066"/>';
    for (var i = 0; i < orn.length; i++) s += '<circle class="orn" cx="' + orn[i][0] + '" cy="' + orn[i][1] + '" r="3.6" fill="' + orn[i][2] + '" style="animation-delay:' + (i * 0.18) + 's"/>';
    s += '<rect x="8" y="116" width="16" height="12" rx="2" fill="#e63946"/><rect x="15" y="116" width="2.5" height="12" fill="#ffe066"/>';
    s += '<rect x="76" y="118" width="16" height="10" rx="2" fill="#4cc9f0"/><rect x="83" y="118" width="2.5" height="10" fill="#ffffff"/>';
    return s + '</svg>';
  }

  var css = ''
    + ':host{all:initial;display:block}'
    + '*{box-sizing:border-box}'
    + '.bar{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:6px 44px 6px 12px;'
    + 'background:linear-gradient(90deg,#0f5132 0%,#1b7a43 35%,#b3122b 100%);color:#fff;font:600 14px/1.3 system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;'
    + 'box-shadow:0 2px 8px rgba(0,0,0,.18);overflow:hidden}'
    + '.bar .mini{width:26px;height:32px;flex:none}'
    + '.txt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 2px rgba(0,0,0,.25)}'
    + '.txt .s{display:none}'
    + '@media (max-width:520px){.bar{font-size:13px;padding-left:8px}.txt .l{display:none}.txt .s{display:inline}}'
    + '.lights{position:absolute;left:0;right:0;bottom:0;height:5px;display:flex;justify-content:space-around;pointer-events:none}'
    + '.lights i{width:5px;height:5px;border-radius:50%;background:#ffe066;box-shadow:0 0 6px #ffe066;animation:tw 1.6s infinite alternate}'
    + '.lights i:nth-child(3n){background:#ff6b81;box-shadow:0 0 6px #ff6b81;animation-delay:.4s}'
    + '.lights i:nth-child(3n+1){background:#9be7ff;box-shadow:0 0 6px #9be7ff;animation-delay:.8s}'
    + '@keyframes tw{from{opacity:.35}to{opacity:1}}'
    + '.x{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font:700 18px/28px system-ui;cursor:pointer;padding:0}'
    + '.x:hover{background:rgba(255,255,255,.32)}'
    + '.fab{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:8;width:72px;height:84px;border:0;padding:6px;border-radius:20px;cursor:pointer;'
    + 'background:radial-gradient(circle at 50% 30%,#ffffff 0%,#fff7e6 60%,#ffe8c2 100%);box-shadow:0 6px 18px rgba(0,0,0,.22),0 0 0 3px #c8202f;transition:transform .2s}'
    + '.fab:hover{transform:translateY(-2px) scale(1.04)}.fab:active{transform:scale(.96)}'
    + '.fab svg{width:100%;height:100%;display:block}'
    + '.fab .tip{position:absolute;right:0;top:-26px;white-space:nowrap;background:#0f5132;color:#fff;font:600 12px/1 system-ui,-apple-system,"PingFang SC",sans-serif;padding:6px 8px;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,.2)}'
    + '.star{filter:drop-shadow(0 0 2px #ffd166)}'
    + '.lit .orn{animation:glow 1s ease-in-out infinite alternate}'
    + '.lit .star{filter:drop-shadow(0 0 6px #ffe066) drop-shadow(0 0 10px #fff3b0)}'
    + '@keyframes glow{from{opacity:.55}to{opacity:1;filter:drop-shadow(0 0 4px #fff)}}'
    + '.orn{animation:tw 2.2s infinite alternate}'
    + '.fx{position:fixed;inset:0;pointer-events:none;z-index:7;overflow:hidden}'
    + '.fx span{position:absolute;top:-30px;animation:fall linear forwards;will-change:transform,opacity}'
    + '@keyframes fall{0%{transform:translate3d(0,0,0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translate3d(var(--dx),105vh,0) rotate(360deg);opacity:.2}}'
    + '.toast{position:fixed;left:50%;bottom:calc(110px + env(safe-area-inset-bottom,0px));transform:translate(-50%,12px);z-index:8;max-width:min(90vw,420px);'
    + 'background:#fff;color:#0f5132;border:2px solid #c8202f;border-radius:14px;padding:10px 16px;font:600 15px/1.4 system-ui,-apple-system,"PingFang SC",sans-serif;text-align:center;'
    + 'box-shadow:0 8px 24px rgba(0,0,0,.2);opacity:0;transition:opacity .3s,transform .3s;pointer-events:none}'
    + '.toast.on{opacity:1;transform:translate(-50%,0)}'
    + '@media (prefers-reduced-motion:reduce){.lights i,.orn,.lit .orn{animation:none}.fx{display:none}.fab,.toast{transition:none}}';

  function start() {
    if (!document.body || document.getElementById('xmas2026-root')) return;
    var host = document.createElement('div');
    host.id = 'xmas2026-root';
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var lights = '';
    for (var i = 0; i < 28; i++) lights += '<i></i>';
    root.innerHTML = '<style>' + css + '</style>'
      + '<div class="bar" role="region" aria-label="Christmas">' + treeSVG('mini')
      + '<span class="txt"><span class="l">' + T.banner + '</span><span class="s">' + T.bannerShort + '</span></span>'
      + '<button class="x" type="button" aria-label="' + T.close + '" title="' + T.close + '">\u00d7</button>'
      + '<div class="lights" aria-hidden="true">' + lights + '</div></div>'
      + '<button class="fab" type="button" aria-label="' + T.tree + '"><span class="tip">' + T.tip + '</span>' + treeSVG('tree') + '</button>'
      + '<div class="fx" aria-hidden="true"></div>'
      + '<div class="toast" role="status" aria-live="polite"></div>';
    document.body.insertBefore(host, document.body.firstChild);

    var $ = function (s) { return root.querySelector(s); };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fab = $('.fab'), toast = $('.toast'), fx = $('.fx'), tree = $('.fab .tree'), n = 0, toastTimer;

    $('.x').addEventListener('click', function () {
      host.remove();
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    });

    function burst() {
      if (reduce) return;
      var glyphs = ['\u2744\uFE0F', '\u2745', '\u2728', '\uD83C\uDF1F', '\uD83C\uDF81'];
      for (var k = 0; k < 26; k++) {
        var p = document.createElement('span');
        p.textContent = glyphs[k % glyphs.length];
        p.style.left = Math.random() * 100 + 'vw';
        p.style.fontSize = 12 + Math.random() * 16 + 'px';
        p.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
        p.style.animationDuration = 2.6 + Math.random() * 2.2 + 's';
        p.style.animationDelay = Math.random() * 0.6 + 's';
        fx.appendChild(p);
        (function (el) { setTimeout(function () { el.remove(); }, 6000); })(p);
      }
    }

    // Keep the tree from covering the host site's buttons: lift it until it overlaps no visible control.
    function overlaps() {
      var f = fab.getBoundingClientRect();
      var els = document.querySelectorAll('button,a,input,textarea,select,summary,[onclick],[role="button"]');
      for (var i = 0; i < els.length; i++) {
        var el = els[i]; if (host.contains(el)) continue;
        var r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
        var cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
        if (r.left < f.right && r.right > f.left && r.top < f.bottom + 30 && r.bottom > f.top) return true;
      }
      return false;
    }
    function place() {
      var b = 14, max = Math.max(14, window.innerHeight - fab.offsetHeight - 80);
      fab.style.bottom = 'calc(14px + env(safe-area-inset-bottom,0px))';
      while (b < max && overlaps()) { b += 8; fab.style.bottom = 'calc(' + b + 'px + env(safe-area-inset-bottom,0px))'; }
    }
    var placeTimer;
    function placeSoon() { clearTimeout(placeTimer); placeTimer = setTimeout(place, 120); }
    place(); setTimeout(place, 800);
    window.addEventListener('resize', placeSoon);
    window.addEventListener('scroll', placeSoon, { passive: true });
    document.addEventListener('click', placeSoon, true);

    fab.addEventListener('click', function () {
      tree.classList.add('lit');
      var tip = $('.fab .tip'); if (tip) tip.remove();
      burst();
      toast.textContent = T.wishes[n++ % T.wishes.length];
      toast.classList.add('on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove('on'); }, 3800);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
