// 오프라인에서도 열리도록 캐시. 온라인이면 항상 새 버전을 먼저 받음.
var C="timetable-v2";
var FILES=["./","index.html","9.html","manifest.webmanifest","manifest9.webmanifest",
  "icon-180.png","icon-192.png","icon-512.png","icon9-180.png","icon9-192.png","icon9-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}));self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}));self.clients.claim();});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html")})}));
});
