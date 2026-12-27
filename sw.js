/**
 * Lets the website open without internet and be installed like an app.
 * vite.config.ts fills in the lists below when it builds the website version.
 */
const VERSION = 'fb716f75c7e5';
const BASE = '/pauseframe/';
const APP_FILES = ["/pauseframe/assets/App-CxWB6PxT.js","/pauseframe/assets/App-a924T2Bg.css","/pauseframe/assets/index-B-50CZIu.js","/pauseframe/assets/index-YIpftjnl.css","/pauseframe/assets/jsx-runtime-BOSqy7ms.js","/pauseframe/assets/myCarousels-BDKWjIZM.js","/pauseframe/assets/myCarousels-BgOokLIp.js","/pauseframe/assets/photoStore-C9yexZql.js","/pauseframe/favicon.svg","/pauseframe/icon-180.png","/pauseframe/icon-192.png","/pauseframe/icon-512.png","/pauseframe/icon-maskable.png","/pauseframe/","/pauseframe/logo.svg","/pauseframe/manifest.webmanifest"];
const PHOTO_FILES = ["/pauseframe/carousel-samples/beauty-1.jpg","/pauseframe/carousel-samples/beauty-2.jpg","/pauseframe/carousel-samples/beauty-3.jpg","/pauseframe/carousel-samples/business-1.jpg","/pauseframe/carousel-samples/business-2.jpg","/pauseframe/carousel-samples/business-3.jpg","/pauseframe/carousel-samples/demo-1.jpg","/pauseframe/carousel-samples/demo-10.jpg","/pauseframe/carousel-samples/demo-11.jpg","/pauseframe/carousel-samples/demo-12.jpg","/pauseframe/carousel-samples/demo-2.jpg","/pauseframe/carousel-samples/demo-3.jpg","/pauseframe/carousel-samples/demo-4.jpg","/pauseframe/carousel-samples/demo-5.jpg","/pauseframe/carousel-samples/demo-6.jpg","/pauseframe/carousel-samples/demo-7.jpg","/pauseframe/carousel-samples/demo-8.jpg","/pauseframe/carousel-samples/demo-9.jpg","/pauseframe/carousel-samples/fashion-1.jpg","/pauseframe/carousel-samples/fashion-2.jpg","/pauseframe/carousel-samples/fitness-1.jpg","/pauseframe/carousel-samples/fitness-2.jpg","/pauseframe/carousel-samples/food-1.jpg","/pauseframe/carousel-samples/food-2.jpg","/pauseframe/carousel-samples/food-3.jpg","/pauseframe/carousel-samples/interior-1.jpg","/pauseframe/carousel-samples/interior-2.jpg","/pauseframe/carousel-samples/nature-1.jpg","/pauseframe/carousel-samples/nature-2.jpg","/pauseframe/carousel-samples/nature-3.jpg","/pauseframe/carousel-samples/party-1.jpg","/pauseframe/carousel-samples/party-2.jpg","/pauseframe/carousel-samples/party-3.jpg","/pauseframe/carousel-samples/people-01.jpg","/pauseframe/carousel-samples/people-02.jpg","/pauseframe/carousel-samples/people-03.jpg","/pauseframe/carousel-samples/people-04.jpg","/pauseframe/carousel-samples/people-05.jpg","/pauseframe/carousel-samples/people-06.jpg","/pauseframe/carousel-samples/people-07.jpg","/pauseframe/carousel-samples/people-08.jpg","/pauseframe/carousel-samples/people-09.jpg","/pauseframe/carousel-samples/people-10.jpg","/pauseframe/carousel-samples/people-11.jpg","/pauseframe/carousel-samples/people-12.jpg","/pauseframe/carousel-samples/people-13.jpg","/pauseframe/carousel-samples/people-14.jpg","/pauseframe/carousel-samples/people-15.jpg","/pauseframe/carousel-samples/people-16.jpg","/pauseframe/carousel-samples/pet-1.jpg","/pauseframe/carousel-samples/pet-2.jpg","/pauseframe/carousel-samples/sample-1.jpg","/pauseframe/carousel-samples/sample-10.jpg","/pauseframe/carousel-samples/sample-11.jpg","/pauseframe/carousel-samples/sample-12.jpg","/pauseframe/carousel-samples/sample-2.jpg","/pauseframe/carousel-samples/sample-3.jpg","/pauseframe/carousel-samples/sample-4.jpg","/pauseframe/carousel-samples/sample-5.jpg","/pauseframe/carousel-samples/sample-6.jpg","/pauseframe/carousel-samples/sample-7.jpg","/pauseframe/carousel-samples/sample-8.jpg","/pauseframe/carousel-samples/sample-9.jpg","/pauseframe/carousel-samples/travel-1.jpg","/pauseframe/carousel-samples/travel-2.jpg","/pauseframe/carousel-samples/travel-3.jpg","/pauseframe/carousel-samples/wedding-1.jpg","/pauseframe/carousel-samples/wedding-2.jpg","/pauseframe/carousel-samples/wedding-3.jpg"];
const FONT_SHEETS = ["https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Caveat:wght@500;600;700&family=DM+Serif+Display&family=Dancing+Script:wght@600;700&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Manrope:wght@400;500;600;700;800&family=Pacifico&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&family=Rozha+One&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap","https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Newsreader:ital,wght@0,500;0,600;0,700;1,500&family=Oswald:wght@500;600;700&family=Syne:wght@600;700;800&display=swap","https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&display=swap"];

const APP = `pauseframe-app-${VERSION}`;
const PHOTOS = 'pauseframe-photos-f6152eede48c';
const FONTS = 'pauseframe-fonts-1';
const SLOW_NETWORK = 4000;

const isFont = (url) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com';
const isPhoto = (url) => url.origin === location.origin && url.pathname.startsWith(`${BASE}carousel-samples/`);

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(APP);
      // Files in /assets/ get a new name when they change, so the browser's own copy is always right.
      await cache.addAll(APP_FILES.map((path) => new Request(path, { cache: path.startsWith(`${BASE}assets/`) ? 'default' : 'reload' })));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter((name) => (name.startsWith('pauseframe-') || name.startsWith('thumbstop-')) && ![APP, PHOTOS, FONTS].includes(name));
      await Promise.all(old.map((name) => caches.delete(name)));
      await self.clients.claim();
    })()
  );
});

/** Saved copy first, then the network. Google Fonts answers differ per kind of request, but the files are the same. */
const savedFirst = async (cacheName, url) => {
  const cache = await caches.open(cacheName);
  const saved = await cache.match(url, { ignoreVary: true });
  if (saved) return saved;
  // Always "cors": the download reads the same fonts, and it may not read an opaque copy.
  const response = await fetch(url, { mode: 'cors', credentials: 'omit' });
  if (response.ok) await cache.put(url, response.clone()).catch(() => {});
  return response;
};

/** The newest page when there is internet. The saved page matches the saved files, so it is never replaced here. */
const openPage = async (request) => {
  const network = fetch(request).catch(() => null);
  const slow = new Promise((resolve) => setTimeout(resolve, SLOW_NETWORK, null));
  const fresh = await Promise.race([network, slow]);
  if (fresh?.ok) return fresh;
  const cache = await caches.open(APP);
  return (await cache.match(BASE)) || (await network) || Response.error();
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const own = url.origin === location.origin;
  if (request.mode === 'navigate') {
    if (own && (url.pathname === BASE || (BASE !== '/' && url.pathname === `${BASE}index.html`))) event.respondWith(openPage(request));
  } else if (own && APP_FILES.includes(url.pathname)) {
    event.respondWith(savedFirst(APP, url.origin + url.pathname));
  } else if (isPhoto(url)) {
    event.respondWith(savedFirst(PHOTOS, url.origin + url.pathname));
  } else if (isFont(url)) {
    event.respondWith(savedFirst(FONTS, url.href));
  }
});

/** The basic Latin file of every font, so designs look right offline. Other alphabets are saved when used. */
const saveFonts = async () => {
  for (const sheet of FONT_SHEETS) {
    const css = await (await savedFirst(FONTS, sheet)).text();
    const latin = css.split('/* ').filter((part) => part.startsWith('latin */')).join('');
    const files = new Set([...latin.matchAll(/url\((https:[^)]+)\)/g)].map((match) => match[1]));
    await Promise.all([...files].map((file) => savedFirst(FONTS, file).catch(() => {})));
  }
};

/** A few at a time, so the app stays quick while the photos (about 22 MB) are saved. */
const saveAllPhotos = async () => {
  const left = PHOTO_FILES.map((path) => location.origin + path);
  const next = async () => {
    for (let url = left.shift(); url; url = left.shift()) await savedFirst(PHOTOS, url).catch(() => {});
  };
  await Promise.all([next(), next(), next()]);
};

/** The page sends what it loaded before this worker was ready. An installed app also saves every sample photo. */
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'keep') return;
  const seen = event.data.urls.map((href) => new URL(href));
  event.waitUntil(
    Promise.allSettled([
      saveFonts(),
      event.data.everything && saveAllPhotos(),
      ...seen.filter(isPhoto).map((url) => savedFirst(PHOTOS, url.origin + url.pathname)),
      ...seen.filter(isFont).map((url) => savedFirst(FONTS, url.href)),
    ])
  );
});
