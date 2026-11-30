const CACHE_NAME = 'se151060-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './js/data-store.js',
  './js/calculators.js',
  './js/app.js',
  './data/exam-insights.js',
  './data/topics/t01-intro-sdlc.js',
  './data/topics/t02-requirements-quality.js',
  './data/topics/t03-uml-diagrams.js',
  './data/topics/t04-architecture-cloud.js',
  './data/topics/t05-dev-models-agile.js',
  './data/topics/t06-risks-estimation.js',
  './data/topics/t07-dfd.js',
  './data/topics/t08-scheduling-pert.js',
  './data/topics/t09-devops-docker.js',
  './data/topics/t10-testing-selenium.js',
  './data/topics/t11-ai-sdlc.js',
  './data/questions/q01-core-uml-dfd.js',
  './data/questions/q02-arch-models-risks.js',
  './data/questions/q03-calc-scheduling.js',
  './data/questions/q04-devops-testing-ai.js',
  './data/questions/q05-true-false-traps.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
