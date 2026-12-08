const VERSION = "c4a-v27";
const SHELL = [
  "./", "./index.html", "./manifest.webmanifest",
  "./css/primitives.css", "./css/tokens.css", "./css/base.css", "./css/layout.css",
  "./css/components.css", "./css/selfevopi.css", "./css/views.css", "./css/motion.css",
  "./assets/fonts/fraunces-latin.woff2", "./assets/fonts/archivo-latin.woff2", "./assets/icon.svg",
  "./assets/og-image.png", "./assets/selfevopi-mark.svg", "./assets/selfevopi-mark-white.svg",
  "./js/app.js", "./js/theme-boot.js", "./js/sw-register.js", "./js/art.js",
  "./js/core/data.js", "./js/core/dom.js", "./js/core/format.js", "./js/core/store.js",
  "./js/engine/prompt.js", "./js/engine/recommend.js",
  "./js/ui/cards.js", "./js/ui/dialog.js", "./js/ui/particles.js", "./js/ui/parts.js", "./js/ui/reveal.js", "./js/ui/selfevopi.js",
  "./js/views/inicio.js", "./js/views/aprender.js", "./js/views/glossario.js", "./js/views/tipos.js",
  "./js/views/catalogo.js", "./js/views/encontrar.js", "./js/views/cursos.js", "./js/views/ia.js",
  "./js/views/sobre.js", "./js/views/naoEncontrado.js",
  "./data/resumo.json", "./data/catalogo.json", "./data/glossario.json", "./data/modulos.json", "./data/cursos.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(VERSION).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request).then((hit) => hit || caches.match("./index.html")))
  );
});
