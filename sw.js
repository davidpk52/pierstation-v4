// V4 always retrieves documents from the network. Keep other installations isolated.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()))
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()))
self.addEventListener("fetch",event=>{
 if(event.request.mode==="navigate"&&event.request.url.startsWith(self.registration.scope))event.respondWith(fetch(event.request,{cache:"no-cache"}))
})