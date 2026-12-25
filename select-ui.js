/* MuKi themed dropdown. Keeps the native select as the single form value,
   preserves IDs/names/validation/change events, including dynamic dialogs. */
(() => {
 'use strict';
 let sequence=0, opened=null;
 function close(p,focus=false){
  if(!p)return;
  p.menu.hidden=true;p.button.setAttribute('aria-expanded','false');
  if(opened===p)opened=null;
  if(focus&&p.button.isConnected)p.button.focus({preventScroll:true});
 }
 function sync(p){
  const s=p.select,o=s.options[s.selectedIndex];
  p.text.textContent=o?.textContent||'Pilih opsi';
  p.button.disabled=s.disabled;
  p.button.setAttribute('aria-invalid',String(s.classList.contains('invalid')||s.getAttribute('aria-invalid')==='true'));
  p.root.classList.toggle('placeholder',!s.value);
  p.button.setAttribute('aria-label',p.label+' — '+p.text.textContent);
 }
 function open(p,focus=false){
  if(p.select.disabled)return;
  if(opened&&opened!==p)close(opened);
  p.menu.replaceChildren();
  Array.from(p.select.options).forEach((o,i)=>{
   const item=document.createElement('button');item.type='button';item.className='muki-select-option';
   item.setAttribute('role','option');item.setAttribute('aria-selected',String(i===p.select.selectedIndex));
   item.textContent=o.textContent;item.disabled=o.disabled||o.parentElement?.disabled===true;
   if(i===p.select.selectedIndex){const check=document.createElement('span');check.className='muki-select-check';check.textContent='✓';check.setAttribute('aria-hidden','true');item.append(check)}
   item.addEventListener('click',()=>{if(item.disabled)return;const changed=p.select.selectedIndex!==i;p.select.selectedIndex=i;sync(p);close(p,true);if(changed){p.select.dispatchEvent(new Event('input',{bubbles:true}));p.select.dispatchEvent(new Event('change',{bubbles:true}))}});
   p.menu.append(item);
  });
  p.menu.hidden=false;p.button.setAttribute('aria-expanded','true');opened=p;
  if(focus)(p.menu.querySelector('[aria-selected=true]:not(:disabled)')||p.menu.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
 }
 function enhance(s){
  if(s.multiple||s.size>1||s.closest('.muki-select'))return;
  const root=document.createElement('div');root.className='muki-select';
  const id='muki-options-'+(++sequence);
  const label=s.getAttribute('aria-label')||Array.from(s.labels||[]).map(x=>x.textContent.trim()).join(' ')||(s.id==='statusFilter'?'Filter status':'Pilihan');
  const button=document.createElement('button');button.type='button';button.className='muki-select-trigger';
  button.setAttribute('aria-haspopup','listbox');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',id);
  const text=document.createElement('span');text.className='muki-select-value';
  const chevron=document.createElement('span');chevron.className='muki-select-chevron';chevron.setAttribute('aria-hidden','true');
  button.append(text,chevron);
  const menu=document.createElement('div');menu.id=id;menu.className='muki-select-menu';menu.hidden=true;menu.setAttribute('role','listbox');menu.setAttribute('aria-label',label);
  s.before(root);root.append(s,button,menu);s.classList.add('muki-native-select');s.tabIndex=-1;s.setAttribute('aria-hidden','true');
  const p={root,select:s,button,text,menu,label};sync(p);
  s.addEventListener('change',()=>sync(p));s.addEventListener('focus',()=>button.focus({preventScroll:true}));s.addEventListener('invalid',()=>{sync(p);button.focus()});
  button.addEventListener('click',()=>{if(opened===p)close(p);else open(p)});
  root.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&opened===p){e.preventDefault();e.stopPropagation();close(p,true);return}
   if(e.key==='Tab'&&opened===p){close(p,true);return}
   if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   if(opened!==p){open(p,true);return}
   const opts=[...menu.querySelectorAll('button:not(:disabled)')];if(!opts.length)return;
   const i=opts.indexOf(document.activeElement),n=e.key==='Home'?0:e.key==='End'?opts.length-1:e.key==='ArrowDown'?Math.min(i+1,opts.length-1):Math.max(i-1,0);
   opts[n]?.focus();
  });
  const observer=new MutationObserver(()=>sync(p));
  observer.observe(s,{attributes:true,attributeFilter:['class','aria-invalid','disabled'],childList:true,subtree:true});
 }
 function scan(){if(opened&&!opened.root.isConnected)opened=null;document.querySelectorAll('select:not(.muki-native-select)').forEach(enhance)}
 document.addEventListener('pointerdown',e=>{if(opened&&!opened.root.contains(e.target))close(opened)},true);
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
})();
