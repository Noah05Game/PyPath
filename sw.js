/* PyPath service worker — app-shell precache + runtime cache for CDN assets (Pyodide, CodeMirror) */

const CACHE_VERSION = "pypath-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./js/app.js",
  "./js/router.js",
  "./js/components.js",
  "./js/markdown.js",
  "./js/grader.js",
  "./js/pyodide-runner.js",
  "./js/storage.js",
  "./data/courses.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function isCdnAsset(url) {
  return url.hostname === "cdn.jsdelivr.net" || url.hostname === "cdnjs.cloudflare.com";
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;

  // Cache-first for large, versioned CDN assets (Pyodide runtime, CodeMirror) — they never change per version.
  if (isCdnAsset(url)) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((resp) => {
          if (resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        }).catch(() => cached);
      })
    );
    return;
  }

  // Network-first for same-origin app files, so updates are picked up, with cache fallback when offline.
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request).then((resp) => {
        const clone = resp.clone();
        caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, clone));
        return resp;
      }).catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  // Everything else (e.g. AI grading API calls to pollinations.ai): always go to network, never cache.
});
