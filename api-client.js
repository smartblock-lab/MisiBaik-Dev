(() => {
 'use strict';
 window.MisiBaikApi=Object.freeze({
 async call(action,payload={}){
  const url=window.MisiBaikConfig?.apiUrl||'';
  if(!/^https:\/\/[a-z0-9.-]+\.workers\.dev\/rpc$/i.test(url)||/replace-me/i.test(url))throw new Error('Alamat API MisiBaik belum dikonfigurasi oleh pengelola.');
  if(navigator.onLine===false)throw new Error('Koneksi internet terputus. Sambungkan internet lalu coba kembali.');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),75000);
  try{
   const send=()=>fetch(url,{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,payload}),signal:controller.signal});
   let result=await (await send()).json();
   // Retry once ONLY on an explicit pre-lock rejection, never on timeout/network/server failures.
   if(result?.ok===false&&result.code==='BUSY'&&result.retryable===true){
    const note=document.getElementById?.('mukiLoadNote');if(note)note.textContent='Sistem sedang antre. MisiBaik mencoba kembali satu kali…';
    await new Promise(resolve=>setTimeout(resolve,800+Math.floor(Math.random()*500)));
    if(!controller.signal.aborted)result=await (await send()).json();
   }
   if(typeof result?.ok!=='boolean')throw new Error('INVALID_RESPONSE');
   // Only normalize system error copy; never rewrite successful data or family codes.
   if(!result.ok&&typeof result.message==='string')result.message=result.message.replace(/\bMuKi\b/gi,'MisiBaik');
   return result;
  }catch(e){
   throw new Error('Koneksi ke server gagal atau terlalu lama. Jika sedang menyimpan, muat ulang data sebelum mencoba lagi.');
  }finally{clearTimeout(timer);}
 }
 });
})();
