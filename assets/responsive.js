/* All screens: hide the top bars while scrolling down, show them again on scrolling up. */
(function () {
  var last = window.scrollY;
  function update() {
    var y = Math.max(0, window.scrollY);
    var cls = document.body.classList;
    var tabs = document.getElementById('tabs');
    /* the category row is only hidden once it is stuck to the top, never while it sits in the page */
    if (tabs) {
      var s = getComputedStyle(tabs);
      tabs.classList.toggle('stuck', s.position === 'sticky' && tabs.getBoundingClientRect().top <= parseFloat(s.top) + 2);
    }
    if (y < 90) { cls.remove('barhide'); last = y; return; }
    if (Math.abs(y - last) < 8) return;
    cls.toggle('barhide', y > last);
    last = y;
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
})();
