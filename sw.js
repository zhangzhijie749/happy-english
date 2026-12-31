/**
 * 快乐英语 - Service Worker
 * 支持离线使用
 */

const CACHE_NAME = 'happy-english-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js?v=3',
  '/words.js?v=3',
  '/manifest.json'
];

// 安装时缓存资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
      .catch((err) => {
        console.warn('Cache failed:', err);
      })
  );
  self.skipWaiting();
});

// 激活时清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// 拦截请求，优先使用缓存
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request)
          .then((response) => {
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
            return response;
          })
          .catch(() => {
            // 离线且没有缓存时的回退
            if (event.request.mode === 'navigate') {
              return caches.match('/index.html').then(r => r || new Response('Offline', { status: 503 }));
            }
            return new Response('Not found', { status: 404 });
          });
      })
  );
});
