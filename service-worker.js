const CACHE_NAME = 'preinscripcion-v1';

const archivos = [
    "./",
    "./index.html",
    "./img/logo-192.png",
    "./img/logo-512.png",
];

self.addEventListener("install", e => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(archivos);
        })
    );
});

self.addEventListener("fetch", e => {
    e.respondWith (
        caches.match(e.request).then(res => {
            return(response => {
                fetch(e.request);
            })
        })
    );
});
