const DB='opo-tools-v1';
function open(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore('works',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function run(mode,fn){const db=await open();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('works',mode);const r=fn(tx.objectStore('works'));tx.oncomplete=()=>resolve(r.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}finally{db.close();}}
export const saveWork=w=>run('readwrite',s=>s.put({id:w.assignment.id,work:w,updatedAt:new Date().toISOString()}));
export const getWorks=()=>run('readonly',s=>s.getAll());
export const deleteWork=id=>run('readwrite',s=>s.delete(id));
export const clearWorks=()=>run('readwrite',s=>s.clear());
