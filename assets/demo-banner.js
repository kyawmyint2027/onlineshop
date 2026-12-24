/* Sample website running banner (English / မြန်မာ / 한국어) */
(function () {
  function start() {
    var T = {
      my: 'လုပ်ငန်းရှင်များအတွက် နမူနာ Website ဖြစ်ပါသည် · သင့်လုပ်ငန်းအတွက်လည်း ဤကဲ့သို့ ဖန်တီးပေးပါသည်',
      en: 'Sample website for business owners · We can build one like this for your business',
      ko: '사업자를 위한 샘플 웹사이트입니다 · 사장님의 가게에도 이런 홈페이지를 만들어 드립니다'
    };
    var H = 34;
    var style = document.createElement('style');
    style.textContent =
      '#demoBar{position:fixed;top:0;left:0;right:0;height:' + H + 'px;overflow:hidden;z-index:60;' +
      'background:#c9a25e;color:#1d1410;font-size:14px;font-weight:600;line-height:' + H + 'px;white-space:nowrap}' +
      '#demoBar div{display:inline-flex;animation:demoRun 30s linear infinite}' +
      '#demoBar span{padding-right:64px}' +
      '#hdr{top:' + H + 'px!important}' +
      'html,body{overflow-x:clip}' +
      '@keyframes demoRun{to{transform:translateX(-50%)}}';
    document.head.appendChild(style);

    var bar = document.createElement('div');
    bar.id = 'demoBar';
    var track = document.createElement('div');
    bar.appendChild(track);
    document.body.prepend(bar);

    var sel = document.getElementById('lang');
    function render() {
      var lang = (sel && sel.value) || document.documentElement.lang;
      var text = T[lang] || T.en;
      track.innerHTML = ('<span>★ ' + text + '</span>').repeat(12);
    }
    if (sel) sel.addEventListener('change', render);
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    render();

    /* Keep sticky bars (category tabs, memory form) below the pushed-down header */
    var hdr = document.getElementById('hdr');
    function fixSticky() {
      if (!hdr) return;
      document.querySelectorAll('#tabs, .memForm').forEach(function (el) {
        el.style.top = '';
        if (getComputedStyle(el).position === 'sticky') {
          el.style.top = (hdr.offsetHeight + H) + 'px';
        }
      });
    }
    window.addEventListener('resize', fixSticky);
    window.addEventListener('load', fixSticky);
    if (hdr && window.ResizeObserver) new ResizeObserver(fixSticky).observe(hdr);
    fixSticky();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
