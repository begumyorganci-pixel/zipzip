const V='zipzip-v5',FILES=['./','index.html','manifest.webmanifest','icon.png','apple-touch-icon.png','icon-192.png','icon-512.png','fonts.css',"baloo-2-latin-500-normal.woff2","baloo-2-latin-700-normal.woff2","baloo-2-latin-800-normal.woff2","baloo-2-latin-ext-500-normal.woff2","baloo-2-latin-ext-700-normal.woff2","baloo-2-latin-ext-800-normal.woff2","nunito-latin-500-normal.woff2","nunito-latin-700-normal.woff2","nunito-latin-800-normal.woff2","nunito-latin-ext-500-normal.woff2","nunito-latin-ext-700-normal.woff2","nunito-latin-ext-800-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const page=r.mode==='navigate'||/\/(index\.html)?$/.test(new URL(r.url).pathname)||/sw\.js$|manifest/.test(r.url);
 if(page){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
