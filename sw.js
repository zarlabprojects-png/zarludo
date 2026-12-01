const K='ludo51',OK=['https://cdnjs.cloudflare.com','https://fonts.googleapis.com','https://fonts.gstatic.com'],
F=['./','index.html','style.css','boot.js','sounds.js','app.js','manifest.json','icon.svg','icon-192.png','icon-512.png','developer.jpg','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@800&family=Hind+Siliguri:wght@500;700&display=swap'];
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))))};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=K).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
self.onfetch=e=>{const r=e.request,u=new URL(r.url);
if(r.method!='GET'||(u.origin!=location.origin&&!OK.includes(u.origin))||u.pathname.startsWith('/ws/'))return;
e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{const n=fetch(r).then(x=>{if(x.ok||x.type=='opaque'){const c=x.clone();caches.open(K).then(h=>h.put(r,c))}return x}).catch(()=>m||(r.mode=='navigate'?caches.match('./'):Response.error()));if(m){e.waitUntil(n.catch(()=>{}));return m}return n}))};
