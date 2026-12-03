/* OPO Tools: explicit local snapshots, isolated by published portal path. No network. */
(()=>{'use strict';
const root=new URL('../',document.currentScript.src).pathname;
const prefix='opo-tools:work:1:'+root+':';
const catalog={T01:'tools/emotion-journal.html',T02:'tools/notice-the-good.html',T03:'lessons/time-use-grade9.html',T04:'tools/motivation-survey.html',T05:'tools/what-matters.html',T07:'tools/admission-calculator.html',T08:'tools/learning-techniques.html',T09:'tools/concentration.html',T10:'tools/exam-planner.html',T11:'tools/my-learning.html',T13:'tools/application-planner.html',T14:'tools/admissions-statistics.html',T15:'tools/career-explorer.html',T16:'tools/tet-toolkit.html',T17:'tools/future-pathways.html',T18:'tools/budget-simulator.html',T19:'tools/salary-tax.html',T20:'tools/my-first-home.html',T22:'tools/spending-diary.html'};
const privateIds=new Set(['T01','T02','T03','T04','T05','T22']);
const toolGrades={T01:[7,8,9],T02:[7,8,9],T03:[7,9],T04:[7,8,9],T05:[7,9],T07:[8,9],T08:[7,9],T09:[7,9],T10:[7,8,9],T11:[7,8,9],T13:[9],T14:[8,9],T15:[8,9],T16:[8,9],T17:[7,8,9],T18:[9],T19:[8,9],T20:[9],T22:[9]};
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const safe=(v,depth=0)=>{if(depth>32)throw Error('depth');if(v===null||typeof v==='boolean')return;if(typeof v==='number'){if(!Number.isFinite(v))throw Error('number');return}if(typeof v==='string'){if(v.length>1000000)throw Error('text');return}if(typeof v!=='object')throw Error('type');if(Array.isArray(v)){if(v.length>10000)throw Error('array');v.forEach(x=>safe(x,depth+1));return}if(Object.getPrototypeOf(v)!==Object.prototype&&Object.getPrototypeOf(v)!==null)throw Error('object');for(let [k,x] of Object.entries(v)){if(['__proto__','prototype','constructor'].includes(k))throw Error('key');safe(x,depth+1)}};
function validate(r){if(!r||r.version!==1||!Object.hasOwn(catalog,r.tool)||typeof r.id!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(r.id)||!toolGrades[r.tool].includes(r.grade)||typeof r.label!=='string'||r.label.length>100||typeof r.updated!=='string'||!Number.isFinite(Date.parse(r.updated))||!['fi','en','both'].includes(r.lang)||!r.payload||typeof r.payload!=='object'||Array.isArray(r.payload))throw Error('invalid snapshot');safe(r.payload);if(JSON.stringify(r).length>2000000)throw Error('too large');return {version:1,id:r.id,tool:r.tool,grade:r.grade,label:r.label,updated:r.updated,lang:r.lang,payload:r.payload};}
function list(){let a=[];for(let i=0;i<localStorage.length;i++){let k=localStorage.key(i);if(k?.startsWith(prefix)){try{let r=validate(JSON.parse(localStorage.getItem(k)));if(k===prefix+r.id)a.push(r)}catch{}}}return a.sort((a,b)=>b.updated.localeCompare(a.updated));}
function get(id){let raw=localStorage.getItem(prefix+id);return raw?validate(JSON.parse(raw)):null}
function put(r){r=validate(r);localStorage.setItem(prefix+r.id,JSON.stringify(r));return r;}
function remove(id){localStorage.removeItem(prefix+id)}
function clear(){for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k?.startsWith(prefix))localStorage.removeItem(k)}}
function href(r,lang,theme){const url=new URL(root+catalog[r.tool],location.origin==='null'?location.href:location.origin);url.search=new URLSearchParams({grade:String(r.grade),lang,theme,work:r.id});return url.href;}
function download(data,name){const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
window.OPOWork={catalog,toolGrades,privateIds,uid,validate,list,get,put,remove,clear,href,download,root};
})();
