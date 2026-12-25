/* MuKi public demo: the worker holds synthetic state in RAM, not a real backend. */
(() => {
 'use strict';
 let worker, sequence=0, failed=false;
 const pending=new Map();
 function fail(message){failed=true;for(const p of pending.values()){clearTimeout(p.timer);p.reject(new Error(message))}pending.clear();if(worker)worker.terminate()}
 function start(){
  worker=new Worker(new URL('./demo-worker.js?v=6.1.2',location.href));
  worker.onmessage=({data})=>{const p=pending.get(data.id);if(!p)return;pending.delete(data.id);clearTimeout(p.timer);p.resolve(data.result)};
  worker.onerror=()=>fail('Demo tidak dapat dimuat. Muat ulang halaman.');
  worker.onmessageerror=()=>fail('Respons demo tidak dapat dibaca. Muat ulang halaman.');
 }
 window.MuKiDemo={call(action,payload={}){return new Promise((resolve,reject)=>{
  if(failed){reject(new Error('Muat ulang halaman untuk mengulang demo.'));return}
  try{if(!worker)start();const id=++sequence;const timer=setTimeout(()=>fail('Demo terlalu lama merespons. Muat ulang halaman.'),30000);pending.set(id,{resolve,reject,timer});worker.postMessage({id,action,payload})}catch(e){fail('Demo gagal berjalan. Muat ulang halaman.');reject(e)}
 })}};
})();
