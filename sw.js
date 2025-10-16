const CACHE_NAME = 'kimia-agar-cache-v1';
// لیست فایل‌های ضروری برای اجرای اولیه بازی
const urlsToCache = [
  './کیمیاآگر.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// رویداد نصب: فایل‌های ضروری را در حافظه پنهان (Cache) ذخیره می‌کند
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache opened');
        return cache.addAll(urlsToCache);
      })
  );
});

// رویداد واکشی (Fetch): درخواست‌ها را مدیریت می‌کند
// ابتدا سعی می‌کند از کش پاسخ دهد، اگر نبود به سراغ شبکه می‌رود
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // اگر پاسخ در کش موجود بود، آن را برمی‌گرداند
        if (response) {
          return response;
        }
        // در غیر این صورت، درخواست را از طریق شبکه ارسال می‌کند
        return fetch(event.request);
      })
  );
});
