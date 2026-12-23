/* 宝宝启蒙小课堂 · Service Worker
 *
 * 缓存策略：
 *  - 安装时预缓存核心文件（index.html / manifest / 图标）、66 张学习插画与 254 段语音，单个文件失败不影响整体安装；
 *  - 页面导航（打开页面）：网络优先，3.5 秒内无响应或断网时使用缓存，联网后自动更新缓存；
 *  - 其他同源静态资源：缓存优先，同时在后台更新。
 *
 * 发布新版本时如改动了图标 / 插画等静态文件，请把 VERSION 加 1（例如 v4 → v5）。
 */
const VERSION = 'baby-learn-v5';
const CACHE = VERSION;

const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './illustrations/webp/apple.webp',
  './illustrations/webp/aunt.webp',
  './illustrations/webp/banana.webp',
  './illustrations/webp/bear.webp',
  './illustrations/webp/bed.webp',
  './illustrations/webp/bike.webp',
  './illustrations/webp/bird.webp',
  './illustrations/webp/book.webp',
  './illustrations/webp/box.webp',
  './illustrations/webp/cake.webp',
  './illustrations/webp/car.webp',
  './illustrations/webp/cat.webp',
  './illustrations/webp/cloud.webp',
  './illustrations/webp/cookie.webp',
  './illustrations/webp/crown.webp',
  './illustrations/webp/cup.webp',
  './illustrations/webp/dad.webp',
  './illustrations/webp/deer.webp',
  './illustrations/webp/dog.webp',
  './illustrations/webp/duck.webp',
  './illustrations/webp/egg.webp',
  './illustrations/webp/eye.webp',
  './illustrations/webp/fish.webp',
  './illustrations/webp/flower.webp',
  './illustrations/webp/grapes.webp',
  './illustrations/webp/grass.webp',
  './illustrations/webp/hand.webp',
  './illustrations/webp/heart-red.webp',
  './illustrations/webp/heart-yellow.webp',
  './illustrations/webp/hen.webp',
  './illustrations/webp/icecream.webp',
  './illustrations/webp/juice.webp',
  './illustrations/webp/kite.webp',
  './illustrations/webp/lamp.webp',
  './illustrations/webp/lion.webp',
  './illustrations/webp/meat.webp',
  './illustrations/webp/milk.webp',
  './illustrations/webp/moon.webp',
  './illustrations/webp/nose.webp',
  './illustrations/webp/orange.webp',
  './illustrations/webp/panda.webp',
  './illustrations/webp/pants.webp',
  './illustrations/webp/penguin.webp',
  './illustrations/webp/phone.webp',
  './illustrations/webp/pizza.webp',
  './illustrations/webp/plane.webp',
  './illustrations/webp/plate.webp',
  './illustrations/webp/rabbit.webp',
  './illustrations/webp/rooster.webp',
  './illustrations/webp/shirt.webp',
  './illustrations/webp/shoe.webp',
  './illustrations/webp/soccer.webp',
  './illustrations/webp/star.webp',
  './illustrations/webp/sun.webp',
  './illustrations/webp/swan.webp',
  './illustrations/webp/table.webp',
  './illustrations/webp/teddy.webp',
  './illustrations/webp/top-hat.webp',
  './illustrations/webp/tree.webp',
  './illustrations/webp/turtle.webp',
  './illustrations/webp/umbrella.webp',
  './illustrations/webp/van.webp',
  './illustrations/webp/water.webp',
  './illustrations/webp/watermelon.webp',
  './illustrations/webp/xylophone.webp',
  './illustrations/webp/zebra.webp',
  /* 129 段离线语音（男童中文 + 英文童声） */
  './audio/colors/black.mp3',
  './audio/colors/blue.mp3',
  './audio/colors/green.mp3',
  './audio/colors/orange.mp3',
  './audio/colors/pink.mp3',
  './audio/colors/purple.mp3',
  './audio/colors/red.mp3',
  './audio/colors/white.mp3',
  './audio/colors/yellow.mp3',
  './audio/letters/a.mp3',
  './audio/letters/b.mp3',
  './audio/letters/c.mp3',
  './audio/letters/d.mp3',
  './audio/letters/e.mp3',
  './audio/letters/f.mp3',
  './audio/letters/g.mp3',
  './audio/letters/h.mp3',
  './audio/letters/i.mp3',
  './audio/letters/j.mp3',
  './audio/letters/k.mp3',
  './audio/letters/l.mp3',
  './audio/letters/m.mp3',
  './audio/letters/n.mp3',
  './audio/letters/o.mp3',
  './audio/letters/p.mp3',
  './audio/letters/q.mp3',
  './audio/letters/r.mp3',
  './audio/letters/s.mp3',
  './audio/letters/t.mp3',
  './audio/letters/u.mp3',
  './audio/letters/v.mp3',
  './audio/letters/w.mp3',
  './audio/letters/x.mp3',
  './audio/letters/y.mp3',
  './audio/letters/z.mp3',
  './audio/numbers/0.mp3',
  './audio/numbers/1.mp3',
  './audio/numbers/2.mp3',
  './audio/numbers/3.mp3',
  './audio/numbers/4.mp3',
  './audio/numbers/5.mp3',
  './audio/numbers/6.mp3',
  './audio/numbers/7.mp3',
  './audio/numbers/8.mp3',
  './audio/numbers/9.mp3',
  './audio/pinyin/a.mp3',
  './audio/pinyin/a-word.mp3',
  './audio/pinyin/b.mp3',
  './audio/pinyin/b-word.mp3',
  './audio/pinyin/c.mp3',
  './audio/pinyin/c-word.mp3',
  './audio/pinyin/d.mp3',
  './audio/pinyin/d-word.mp3',
  './audio/pinyin/e.mp3',
  './audio/pinyin/e-word.mp3',
  './audio/pinyin/f.mp3',
  './audio/pinyin/f-word.mp3',
  './audio/pinyin/g.mp3',
  './audio/pinyin/g-word.mp3',
  './audio/pinyin/h.mp3',
  './audio/pinyin/h-word.mp3',
  './audio/pinyin/i.mp3',
  './audio/pinyin/i-word.mp3',
  './audio/pinyin/j.mp3',
  './audio/pinyin/j-word.mp3',
  './audio/pinyin/k.mp3',
  './audio/pinyin/k-word.mp3',
  './audio/pinyin/l.mp3',
  './audio/pinyin/l-word.mp3',
  './audio/pinyin/m.mp3',
  './audio/pinyin/m-word.mp3',
  './audio/pinyin/n.mp3',
  './audio/pinyin/n-word.mp3',
  './audio/pinyin/o.mp3',
  './audio/pinyin/o-word.mp3',
  './audio/pinyin/p.mp3',
  './audio/pinyin/p-word.mp3',
  './audio/pinyin/q.mp3',
  './audio/pinyin/q-word.mp3',
  './audio/pinyin/r.mp3',
  './audio/pinyin/r-word.mp3',
  './audio/pinyin/s.mp3',
  './audio/pinyin/s-word.mp3',
  './audio/pinyin/t.mp3',
  './audio/pinyin/t-word.mp3',
  './audio/pinyin/u.mp3',
  './audio/pinyin/u-word.mp3',
  './audio/pinyin/v.mp3',
  './audio/pinyin/v-word.mp3',
  './audio/pinyin/w.mp3',
  './audio/pinyin/w-word.mp3',
  './audio/pinyin/x.mp3',
  './audio/pinyin/x-word.mp3',
  './audio/pinyin/y.mp3',
  './audio/pinyin/y-word.mp3',
  './audio/pinyin/z.mp3',
  './audio/pinyin/z-word.mp3',
  './audio/shapes/circle.mp3',
  './audio/shapes/heart.mp3',
  './audio/shapes/rect.mp3',
  './audio/shapes/square.mp3',
  './audio/shapes/star.mp3',
  './audio/shapes/triangle.mp3',
  './audio/words/apple-en.mp3',
  './audio/words/apple-zh.mp3',
  './audio/words/ball-en.mp3',
  './audio/words/ball-zh.mp3',
  './audio/words/banana-en.mp3',
  './audio/words/banana-zh.mp3',
  './audio/words/bear-en.mp3',
  './audio/words/bear-zh.mp3',
  './audio/words/bed-en.mp3',
  './audio/words/bed-zh.mp3',
  './audio/words/bike-en.mp3',
  './audio/words/bike-zh.mp3',
  './audio/words/bird-en.mp3',
  './audio/words/bird-zh.mp3',
  './audio/words/book-en.mp3',
  './audio/words/book-zh.mp3',
  './audio/words/cake-en.mp3',
  './audio/words/cake-zh.mp3',
  './audio/words/car-en.mp3',
  './audio/words/car-zh.mp3',
  './audio/words/cat-en.mp3',
  './audio/words/cat-zh.mp3',
  './audio/words/cup-en.mp3',
  './audio/words/cup-zh.mp3',
  './audio/words/dog-en.mp3',
  './audio/words/dog-zh.mp3',
  './audio/words/duck-en.mp3',
  './audio/words/duck-zh.mp3',
  './audio/words/eye-en.mp3',
  './audio/words/eye-zh.mp3',
  './audio/words/fish-en.mp3',
  './audio/words/fish-zh.mp3',
  './audio/words/flower-en.mp3',
  './audio/words/flower-zh.mp3',
  './audio/words/hand-en.mp3',
  './audio/words/hand-zh.mp3',
  './audio/words/hat-en.mp3',
  './audio/words/hat-zh.mp3',
  './audio/words/milk-en.mp3',
  './audio/words/milk-zh.mp3',
  './audio/words/moon-en.mp3',
  './audio/words/moon-zh.mp3',
  './audio/words/shoe-en.mp3',
  './audio/words/shoe-zh.mp3',
  './audio/words/star-en.mp3',
  './audio/words/star-zh.mp3',
  './audio/words/sun-en.mp3',
  './audio/words/sun-zh.mp3',
  './audio/words/tree-en.mp3',
  './audio/words/tree-zh.mp3',
  './audio/words/water-en.mp3',
  './audio/words/water-zh.mp3',
  /* 首页问候与日期播报：99 段 */
  './audio/greeting/greet-morning.mp3',
  './audio/greeting/greet-forenoon.mp3',
  './audio/greeting/greet-afternoon.mp3',
  './audio/greeting/greet-evening.mp3',
  './audio/greeting/today.mp3',
  './audio/greeting/year.mp3',
  './audio/greeting/lunar.mp3',
  './audio/greeting/leap.mp3',
  './audio/greeting/lunar-month-1.mp3',
  './audio/greeting/num-0.mp3',
  './audio/greeting/num-1.mp3',
  './audio/greeting/num-2.mp3',
  './audio/greeting/num-3.mp3',
  './audio/greeting/num-4.mp3',
  './audio/greeting/num-5.mp3',
  './audio/greeting/num-6.mp3',
  './audio/greeting/num-7.mp3',
  './audio/greeting/num-8.mp3',
  './audio/greeting/num-9.mp3',
  './audio/greeting/month-1.mp3',
  './audio/greeting/month-2.mp3',
  './audio/greeting/month-3.mp3',
  './audio/greeting/month-4.mp3',
  './audio/greeting/month-5.mp3',
  './audio/greeting/month-6.mp3',
  './audio/greeting/month-7.mp3',
  './audio/greeting/month-8.mp3',
  './audio/greeting/month-9.mp3',
  './audio/greeting/month-10.mp3',
  './audio/greeting/month-11.mp3',
  './audio/greeting/month-12.mp3',
  './audio/greeting/day-1.mp3',
  './audio/greeting/day-2.mp3',
  './audio/greeting/day-3.mp3',
  './audio/greeting/day-4.mp3',
  './audio/greeting/day-5.mp3',
  './audio/greeting/day-6.mp3',
  './audio/greeting/day-7.mp3',
  './audio/greeting/day-8.mp3',
  './audio/greeting/day-9.mp3',
  './audio/greeting/day-10.mp3',
  './audio/greeting/day-11.mp3',
  './audio/greeting/day-12.mp3',
  './audio/greeting/day-13.mp3',
  './audio/greeting/day-14.mp3',
  './audio/greeting/day-15.mp3',
  './audio/greeting/day-16.mp3',
  './audio/greeting/day-17.mp3',
  './audio/greeting/day-18.mp3',
  './audio/greeting/day-19.mp3',
  './audio/greeting/day-20.mp3',
  './audio/greeting/day-21.mp3',
  './audio/greeting/day-22.mp3',
  './audio/greeting/day-23.mp3',
  './audio/greeting/day-24.mp3',
  './audio/greeting/day-25.mp3',
  './audio/greeting/day-26.mp3',
  './audio/greeting/day-27.mp3',
  './audio/greeting/day-28.mp3',
  './audio/greeting/day-29.mp3',
  './audio/greeting/day-30.mp3',
  './audio/greeting/day-31.mp3',
  './audio/greeting/lunar-day-1.mp3',
  './audio/greeting/lunar-day-2.mp3',
  './audio/greeting/lunar-day-3.mp3',
  './audio/greeting/lunar-day-4.mp3',
  './audio/greeting/lunar-day-5.mp3',
  './audio/greeting/lunar-day-6.mp3',
  './audio/greeting/lunar-day-7.mp3',
  './audio/greeting/lunar-day-8.mp3',
  './audio/greeting/lunar-day-9.mp3',
  './audio/greeting/lunar-day-10.mp3',
  './audio/greeting/lunar-day-11.mp3',
  './audio/greeting/lunar-day-12.mp3',
  './audio/greeting/lunar-day-13.mp3',
  './audio/greeting/lunar-day-14.mp3',
  './audio/greeting/lunar-day-15.mp3',
  './audio/greeting/lunar-day-16.mp3',
  './audio/greeting/lunar-day-17.mp3',
  './audio/greeting/lunar-day-18.mp3',
  './audio/greeting/lunar-day-19.mp3',
  './audio/greeting/lunar-day-20.mp3',
  './audio/greeting/lunar-day-21.mp3',
  './audio/greeting/lunar-day-22.mp3',
  './audio/greeting/lunar-day-23.mp3',
  './audio/greeting/lunar-day-24.mp3',
  './audio/greeting/lunar-day-25.mp3',
  './audio/greeting/lunar-day-26.mp3',
  './audio/greeting/lunar-day-27.mp3',
  './audio/greeting/lunar-day-28.mp3',
  './audio/greeting/lunar-day-29.mp3',
  './audio/greeting/lunar-day-30.mp3',
  './audio/greeting/week-1.mp3',
  './audio/greeting/week-2.mp3',
  './audio/greeting/week-3.mp3',
  './audio/greeting/week-4.mp3',
  './audio/greeting/week-5.mp3',
  './audio/greeting/week-6.mp3',
  './audio/greeting/week-7.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res && res.ok) await cache.put(url, res);
      } catch (err) { /* 离线或单个文件缺失时跳过 */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req));
  } else {
    event.respondWith(staleWhileRevalidate(req));
  }
});

function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(req).then(
      (res) => { clearTimeout(timer); resolve(res); },
      (err) => { clearTimeout(timer); reject(err); }
    );
  });
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetchWithTimeout(req, 3500);
    if (fresh && fresh.ok) {
      cache.put('./index.html', fresh.clone()).catch(() => {});
      cache.put(req, fresh.clone()).catch(() => {});
    }
    return fresh;
  } catch (err) {
    const cached =
      (await cache.match(req, { ignoreSearch: true })) ||
      (await cache.match('./index.html')) ||
      (await cache.match('./'));
    if (cached) return cached;
    return new Response('暂时没有网络，请联网后再打开一次。', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(req, { ignoreSearch: true });
  const network = fetch(req).then((res) => {
    if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  }).catch(() => null);
  if (cached) return cached;
  const fresh = await network;
  return fresh || new Response('', { status: 504, statusText: 'Offline' });
}
