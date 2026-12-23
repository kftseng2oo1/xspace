// 更新檔案時把版本號加一
var CACHE = 'xspace-v16';
var FILES = ['./', './index.html', './three.min.js', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
// 解說語音
FILES = FILES.concat('85go2f,327ksz,1w392yq,pofcss,husg7e,15rpq1f,1x6ztp6,ax8oa6,1dbzjbf,btefgn,wcfht3,s4fw2r,1g493i0,111b1zr,1gka9yq,1kqjfu8,1f2gjfi,1m70n8y,vlk5yj,ljt9uv,3t04,3t07,3t06,3t01,3t00,3t03,3t02,3t0d,3t0c,3qgk8'.split(',').map(function (k) { return './voice/' + k + '.mp3'; }));
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  // 同網域還有其他 App，只清除自己的舊快取
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('xspace-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { // 頁面優先抓最新版，離線才用快取
    e.respondWith(fetch(e.request).then(function (r) {
      if (r.ok) { var c = r.clone(); caches.open(CACHE).then(function (x) { x.put('./index.html', c); }); }
      return r;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(function (c) { return c.match(e.request); }).then(function (r) { return r || fetch(e.request); }));
});
