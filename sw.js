// Guarda la app entera en el móvil para abrirla sin conexión. tools/web.mjs rellena la versión y la lista de archivos.
const BASE = '/hierro-web/';
const CACHE = 'hierro-66aa1759cfeb';
const FILES = ["_expo/static/js/web/entry-a09d936ef28304ac106f0b71a8ecc62c.js", "assets/assets/fonts/Archivo_400Regular.2a090e6093b26aa1cc35e899393ca6ad.ttf", "assets/assets/fonts/Archivo_500Medium.3bd73ab34a70fb017c3e139e1c4057ae.ttf", "assets/assets/fonts/Archivo_600SemiBold.68850ad2114e2b7fb5edc12aa4bdda68.ttf", "assets/assets/fonts/Archivo_700Bold.05670a2716518402b517d63a9e8d3413.ttf", "assets/assets/fonts/BigShoulders_700Bold.9108072b786389ff1b55eb4c574b0093.ttf", "assets/assets/fonts/BigShoulders_800ExtraBold.49a0f0b6b0a9d04e32b6428a0cdb5802.ttf", "assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "favicon.ico", "img/icono-180.png", "img/icono-192.png", "img/icono-512-recortable.png", "img/icono-512.png", "", "manifest.webmanifest"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(BASE + f, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  const clean = async () => {
    for (const k of await caches.keys()) if (k.startsWith('hierro-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  };
  e.waitUntil(clean());
});

// La app decide cuándo se estrena la versión nueva
self.addEventListener('message', (e) => {
  if (e.data === 'ya') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  const url = new URL(r.url);
  if (r.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  const saved = async () => {
    const c = await caches.open(CACHE);
    // Todas las pantallas son la misma página
    return (await c.match(r.mode === 'navigate' ? BASE : r, { ignoreSearch: true })) ?? fetch(r);
  };
  e.respondWith(saved());
});
