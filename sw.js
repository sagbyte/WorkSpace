const C='workspace-order-1.1.1';
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json'])).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method==='POST'&&u.searchParams.has('share')){e.respondWith((async()=>{const f=await r.formData(),c=await caches.open('share');let i=0;
for(const x of f.getAll('media'))await c.put(registration.scope+'shared/'+i++,new Response(x,{headers:{'x-name':x.name,'content-type':x.type}}));
return Response.redirect('./?shared=1',303)})());return}
if(r.method==='GET')e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put(r,k));return x}).catch(()=>caches.match('./'))))});
