/* 刷题页离线兜底：网络优先，失败或网关异常（502/403）时回退缓存。
   改本文件内容后请升级 CACHE 版本号，浏览器才会更新缓存。 */
var CACHE = 'cx-quiz-shell-v1';

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // 预热失败（例如网关要求 sharecode）不影响注册；首次成功访问后 fetch 事件会自动缓存
      return Promise.all(['./', './index.html'].map(function (u) {
        return fetch(u).then(function (r) { if (r && r.ok) return c.put(u, r.clone()); })
          .catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function fromCache(req) {
  return caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    if (req.mode === 'navigate') {
      return caches.match('./index.html', { ignoreSearch: true }).then(function (x) {
        return x || caches.match('./', { ignoreSearch: true });
      });
    }
    return null;
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { return c.put(req, copy); }).catch(function () {});
        return res;
      }
      return fromCache(req).then(function (hit) { return hit || res; });
    }).catch(function () {
      return fromCache(req).then(function (hit) {
        return hit || new Response('暂时无法连接，且本机没有缓存页面', {
          status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      });
    })
  );
});
