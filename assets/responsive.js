/* Phone and tablet: hide the top bar while scrolling down, show it again on scrolling up. */
(function () {
  var last = window.scrollY;
  function update() {
    var y = Math.max(0, window.scrollY);
    var cls = document.body.classList;
    if (window.innerWidth > 1024 || y < 90) { cls.remove('barhide'); last = y; return; }
    if (Math.abs(y - last) < 8) return;
    cls.toggle('barhide', y > last);
    last = y;
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
})();
