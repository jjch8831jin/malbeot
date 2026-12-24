/* 열 때마다 서버에 새 것이 있는지 물어보고 받습니다. 인터넷이 없을 때만 저장해 둔 것을 씁니다 */
const C='malbeot-2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k.startsWith('malbeot-'))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&!u.search){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
