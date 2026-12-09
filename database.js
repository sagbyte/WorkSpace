/* WORKSPACE X - native IndexedDB persistence */
const DB_NAME="workspace_x_db", DB_VERSION=1;
let dbPromise;
function openDB(){
 if(dbPromise)return dbPromise;
 dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open(DB_NAME,DB_VERSION);
  req.onupgradeneeded=()=>{
   const db=req.result;
   if(!db.objectStoreNames.contains("projects")){const s=db.createObjectStore("projects",{keyPath:"id"});s.createIndex("status","status");s.createIndex("category","category");s.createIndex("updatedAt","updatedAt");}
   if(!db.objectStoreNames.contains("counters"))db.createObjectStore("counters",{keyPath:"category"});
   if(!db.objectStoreNames.contains("settings"))db.createObjectStore("settings",{keyPath:"key"});
  };
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
 return dbPromise;
}
async function storeTx(store,mode,work){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(store,mode),s=tx.objectStore(store);let result;try{result=work(s,tx)}catch(e){reject(e);return}tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Database operation cancelled"));});}
async function getAllProjects(){const db=await openDB();return new Promise((res,rej)=>{const r=db.transaction("projects").objectStore("projects").getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error);});}
async function getProject(id){const db=await openDB();return new Promise((res,rej)=>{const r=db.transaction("projects").objectStore("projects").get(id);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function saveProject(p){return storeTx("projects","readwrite",s=>s.put(p));}
async function removeProject(id){return storeTx("projects","readwrite",s=>s.delete(id));}
async function nextSerial(category,prefix){
 const db=await openDB();return new Promise((resolve,reject)=>{
  const tx=db.transaction(["counters","projects"],"readwrite"),counters=tx.objectStore("counters"),projects=tx.objectStore("projects");
  const counterReq=counters.get(category),projectsReq=projects.getAll();let serial;
  tx.oncomplete=()=>resolve(serial);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Serial allocation cancelled"));
  let counterReady=false,projectsReady=false,counterValue=0,projectMax=0;
  const finish=()=>{if(!counterReady||!projectsReady)return;const n=Math.max(counterValue,projectMax)+1;counters.put({category,value:n});serial=`${prefix}-${String(n).padStart(3,"0")}`;};
  counterReq.onsuccess=()=>{counterValue=counterReq.result?.value||0;counterReady=true;finish()};
  projectsReq.onsuccess=()=>{for(const p of projectsReq.result||[]){if(p.category===category&&typeof p.serial==="string"&&p.serial.startsWith(prefix+"-")){const n=Number(p.serial.slice(prefix.length+1));if(Number.isFinite(n))projectMax=Math.max(projectMax,n)}}projectsReady=true;finish()};
 });
}
async function getCounters(){const db=await openDB();return new Promise((res,rej)=>{const r=db.transaction("counters").objectStore("counters").getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error);});}
async function putSetting(key,value){return storeTx("settings","readwrite",s=>s.put({key,value}));}
async function getSetting(key){const db=await openDB();return new Promise((res,rej)=>{const r=db.transaction("settings").objectStore("settings").get(key);r.onsuccess=()=>res(r.result?.value);r.onerror=()=>rej(r.error);});}
