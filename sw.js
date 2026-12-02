var C="veenix-shell-1";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);if(r.method!="GET"||u.origin!=location.origin)return;
e.respondWith(fetch(r).then(function(n){var c=n.clone();caches.open(C).then(function(x){x.put(r,c)});return n}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("./")||caches.match("index.html")})}))});
