(() => {
 'use strict';
 let installEvent=null;
 const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const sync=()=>{const el=document.getElementById('pwaConnection');if(el)el.hidden=navigator.onLine;document.documentElement.dataset.standalone=String(standalone());};
 window.addEventListener('online',sync);window.addEventListener('offline',sync);
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;});
 window.addEventListener('appinstalled',()=>{installEvent=null;sync();});
 window.MisiBaikPWA={
  installed:standalone,
  async install(){if(standalone())return 'installed';if(!installEvent)return 'manual';const e=installEvent;installEvent=null;try{await e.prompt();const result=await e.userChoice;return result.outcome||'manual'}catch{return 'manual'}},
  secure:()=>window.isSecureContext
 };
 sync();
 if('serviceWorker' in navigator&&window.isSecureContext&&location.protocol!=='file:'){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>console.warn('MisiBaik shell cache belum aktif.')));
 }
})();
