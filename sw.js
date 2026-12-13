// Имя и версия кэша. При любом обновлении игр или стилей меняйте v1 -> v2, v3 и т.д.
const CACHE = 'umnoezh-v2';

// Список файлов, которые сохраняются в память устройства сразу при установке PWA
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './SmHe.css',
  './SmHeGAMES.js',
  './SmHeROUNDS.js',
  './SmHeROUNDS2.js',
  './SmHeTASK.js',
  './SmHe.js',
  './manifest.json',
  './offline.html',
  './icons/icon.svg'
  // TODO: Когда создадите PNG-иконки, раскомментируйте две строки ниже и обновите CACHE до 'umnoezh-v2':
  // './icons/icon-192.png',
  // './icons/icon-512.png'
];

// 1. Установка Service Worker: скачиваем и кэшируем все базовые файлы приложения
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => {
        console.log('[SW] Кэшируем файлы приложения');
        return cache.addAll(PRECACHE_ASSETS);
      })
      // Активируем новый SW сразу, не дожидаясь закрытия всех вкладок
      .then(() => self.skipWaiting())
  );
});

// 2. Активация: удаляем устаревшие версии кэша от предыдущих релизов
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE)
            .map((name) => {
              console.log('[SW] Удаляем старый кэш:', name);
              return caches.delete(name);
            })
        );
      })
      // Берём под управление все открытые страницы сайта
      .then(() => self.clients.claim())
  );
});

// 3. Перехват сетевых запросов
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Игнорируем не-GET запросы
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Не кэшируем внешние домены (шрифты, аналитику и т.п.) — работаем только со своим доменом
  if (url.origin !== self.location.origin) return;

  // Стратегия А: Навигационные запросы (переход по страницам HTML) -> Network-First
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          // Если сеть есть — обновляем копию страницы в кэше и отдаём свежую версию
          const responseClone = networkResponse.clone();
          caches.open(CACHE).then((cache) => cache.put(request, responseClone));
          return networkResponse;
        })
        .catch(async () => {
          // Если интернета нет — ищем запрошенную страницу в кэше
          const cachedPage = await caches.match(request);
          if (cachedPage) return cachedPage;

          // Если в кэше её нет, пробуем отдать главную страницу или заглушку offline.html
          const mainPage = await caches.match('./index.html');
          return mainPage || caches.match('./offline.html');
        })
    );
    return;
  }

  // Стратегия Б: Статика (CSS, JS, картинки) -> Stale-While-Revalidate
  // Мгновенно отдаём из кэша, а в фоне тихо скачиваем обновление на будущее
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const networkFetch = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          // Ошибку сети при фоновом обновлении игнорируем — кэш уже отдан
        });

      return cachedResponse || networkFetch;
    })
  );
});
