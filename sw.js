const P='workspace-order-',C=P+'1.7.0-c';
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json'].map(u=>new Request(u,{cache:'reload'}))).then(()=>Promise.allSettled(['icon-192.png','icon-512.png','maskable-192.png','maskable-512.png'].map(u=>c.add(u))))).then(()=>skipWaiting())));
// remove older versions, otherwise the old app keeps being served after an update
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(P)&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method==='POST'&&u.searchParams.has('share')){e.respondWith((async()=>{const f=await r.formData(),c=await caches.open('share');let i=0;
for(const x of f.getAll('media'))await c.put(registration.scope+'shared/'+i++,new Response(x,{headers:{'x-name':encodeURIComponent(x.name),'content-type':x.type}}));
return Response.redirect('./?shared=1',303)})());return}
if(r.method==='GET'&&u.origin===location.origin)e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>c.match('./')))))});
