// Yılbaşı kar efekti — 2027-01-01'de otomatik kapanır, elle kaldırmaya gerek yok.
(function () {
  try {
    if (new Date() >= new Date('2027-01-01T00:00:00')) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var st = document.createElement('style');
    st.textContent =
      '#ts-kar{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden}' +
      '.ts-tane{position:absolute;top:-10vh;color:#fff;text-shadow:0 0 3px rgba(0,0,0,.25);' +
      'user-select:none;will-change:transform;animation:ts-kar-dusus linear infinite}' +
      '@keyframes ts-kar-dusus{from{transform:translateY(0) translateX(0)}' +
      'to{transform:translateY(110vh) translateX(var(--ts-x,20px))}}';
    document.head.appendChild(st);
    var kat = document.createElement('div');
    kat.id = 'ts-kar';
    document.body.appendChild(kat);
    var ADET = window.innerWidth < 640 ? 22 : 38;
    for (var i = 0; i < ADET; i++) {
      var t = document.createElement('span');
      t.className = 'ts-tane';
      t.textContent = '❅';
      var boy = 10 + Math.random() * 14;
      t.style.left = (Math.random() * 100) + 'vw';
      t.style.fontSize = boy + 'px';
      t.style.opacity = (0.45 + Math.random() * 0.45).toFixed(2);
      t.style.setProperty('--ts-x', (Math.random() * 60 - 30) + 'px');
      t.style.animationDuration = (9 + Math.random() * 10) + 's';
      t.style.animationDelay = (-Math.random() * 18) + 's';
      kat.appendChild(t);
    }
  } catch (e) { /* kar düşmezse site yine çalışsın */ }
})();
