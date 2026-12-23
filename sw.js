const CACHE='friday-v6-2026-12-23',ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-512.png']
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 if(event.request.mode==='navigate')event.respondWith(fetch(event.request).then(res=>{if(res.ok){let copy=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy))}return res}).catch(()=>caches.match('./index.html')))
 else if(new URL(event.request.url).origin===location.origin)event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(res=>{let copy=res.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));return res})))
})
self.addEventListener('push',event=>event.waitUntil(self.registration.showNotification('FRIDAY',{body:'มีการแจ้งเตือนค่ะท่าน แตะเพื่อดูตารางงาน',tag:'friday-reminder',icon:'./icon-180.png',badge:'./icon-180.png',data:{url:self.registration.scope}})))
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(clients.openWindow(event.notification.data?.url||self.registration.scope+'?agenda=1'))})
