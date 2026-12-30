// アプリとして入れたとき、電波がなくても動くようにする。
// つながるときは新しいファイルを使うので、data.js などを直せばそのまま反映される。
const CACHE = 'kanjikakerukun-v1';
const FILES = [
  './', 'data.js', 'words.js', 'strokes.js', 'fonts/KleeOne-SemiBold.woff2',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png',
];
const WAIT = 4000; // 電波が弱いとき、保存してある分に切りかえるまでの時間（ミリ秒）

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))));
});

self.addEventListener('activate', e => {
  // 同じ住所（github.io）の別アプリの分は消さない
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('kanjikakerukun-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const key = request.mode === 'navigate' ? './' : request;
  const saved = caches.open(CACHE).then(c => c.match(key));
  const network = fetch(request.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  e.respondWith((async () => {
    const slow = new Promise(r => setTimeout(r, WAIT)).then(() => saved).then(hit => hit || network);
    try { return await Promise.race([network, slow]); }
    catch { return (await saved) || Response.error(); }
  })());
});
