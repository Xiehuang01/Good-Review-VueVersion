(function () {
  var files = __FILES__;
  var base = '/Good-Review-VueVersion/images/wallpapers/';
  var ua = navigator.userAgent;
  var format = 'jpg';
  var m;
  if (!/CriOS|FxiOS|EdgiOS/.test(ua) && (m = ua.match(/(?:Chrome|Chromium)\/(\d+)/))) {
    format = +m[1] >= 85 ? 'avif' : 'webp';
  } else if ((m = ua.match(/Firefox\/(\d+)/)) && !/FxiOS/.test(ua)) {
    format = +m[1] >= 93 ? 'avif' : (+m[1] >= 65 ? 'webp' : 'jpg');
  } else {
    var ios = ua.match(/(?:iPhone|iPad|iPod).*OS (\d+)[_ .](\d+)/);
    var safari = ua.match(/Version\/(\d+)(?:\.(\d+))?.*Safari/);
    var v = ios ? (+ios[1] + (+ios[2]) / 100) : safari ? (+safari[1] + (+(safari[2] || 0)) / 100) : 0;
    if (v >= 16.4) format = 'avif';
    else if (v >= 14) format = 'webp';
  }
  var custom = false;
  try { custom = !!localStorage.getItem('background-image'); } catch (e) {}
  var index = custom ? null : Math.floor(Math.random() * files.length);
  var size = window.matchMedia('(max-width: 1023.98px)').matches ? 'mobile' : 'desktop';
  var initialUrl = null;
  if (index !== null) {
    initialUrl = format === 'jpg' ? base + files[index] : base + 'optimized/' + files[index].replace(/\.jpg$/, '') + '-' + size + '.' + format;
    var link = document.createElement('link');
    link.id = 'current-wallpaper-preload';
    link.rel = 'preload';
    link.as = 'image';
    link.href = initialUrl;
    link.setAttribute('fetchpriority', 'high');
    if (format !== 'jpg') link.type = 'image/' + format;
    document.head.appendChild(link);
  }
  window.__grWallpaper = { index: index, initialUrl: initialUrl, size: size, format: format };
})();
