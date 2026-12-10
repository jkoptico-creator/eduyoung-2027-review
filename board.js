// Review board interactions: lightbox, clip controls (nothing autoplays), synchronised playback per concept.
(function () {
  var lb = document.getElementById('lb');
  document.addEventListener('click', function (e) {
    var s = e.target.closest('.shot');
    if (s) {
      lb.querySelector('img').src = s.dataset.full;
      lb.querySelector('img').alt = s.dataset.cap || '';
      lb.querySelector('.lbcap').textContent = (s.dataset.ev ? '[' + s.dataset.ev + '] ' : '') + (s.dataset.cap || '');
      lb.querySelector('.lbopen').href = s.dataset.full;
      lb.showModal();
      return;
    }
    var b = e.target.closest('.vc button');
    if (b) {
      var v = document.getElementById(b.parentNode.dataset.for);
      if (!v) return;
      var a = b.dataset.a;
      if (a === 'play') v.play();
      else if (a === 'pause') v.pause();
      else if (a === 'replay') { v.currentTime = 0; v.play(); }
      else if (a === 'slow') { v.playbackRate = v.playbackRate === 1 ? 0.5 : 1; b.textContent = v.playbackRate === 1 ? '0.5×' : '1×'; }
      return;
    }
    var sp = e.target.closest('.syncplay, .syncstop');
    if (sp) {
      var vids = document.querySelectorAll('.motion[data-group="' + sp.dataset.group + '"] video');
      vids.forEach(function (v) { if (sp.classList.contains('syncplay')) { v.currentTime = 0; v.play(); } else v.pause(); });
    }
  });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  document.querySelectorAll('video').forEach(function (v) {
    var t = document.querySelector('.vc[data-for="' + v.id + '"] .t');
    v.addEventListener('timeupdate', function () { if (t) t.textContent = v.currentTime.toFixed(1) + ' / ' + (v.duration || 0).toFixed(1) + ' s'; });
    v.addEventListener('loadedmetadata', function () { if (t) t.textContent = '0.0 / ' + v.duration.toFixed(1) + ' s'; });
  });
  // pause clips that scroll out of view so the board never plays competing animations unseen
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) en.target.pause(); }); });
    document.querySelectorAll('video').forEach(function (v) { io.observe(v); });
  }
})();
