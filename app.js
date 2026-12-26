
(()=>{'use strict';const $=s=>document.querySelector(s),root=$('#app'),overlay=$('#overlays');
const ASSET={logo:'assets/logo-misibaik.svg',boy:'assets/musa-salam.webp',girl:'assets/girl.webp'};
const icons={
 user:'<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 lock:'<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
 eyeoff:'<path d="M3 3l18 18M10.5 10.5a2.1 2.1 0 002.9 2.9M9.9 5.2A10 10 0 0112 5c6.5 0 10 7 10 7a15 15 0 01-2.4 3.2M6.1 6.1C3.4 8.2 2 12 2 12s3.5 7 10 7a9 9 0 004.3-.9"/>',
 arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>',
 back:'<path d="M19 12H5m7 7-7-7 7-7"/>',
 star:'<path d="M12 2l3 6.2 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2L5.9 21l1.2-6.8-4.9-4.8 6.8-1L12 2z"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 circlecheck:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 alert:'<path d="M12 3 2 21h20L12 3zM12 10v4m0 3h.01"/>',
 shield:'<path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10z"/><path d="m9 12 2 2 4-4"/>',
 refresh:'<path d="M20 7v5h-5M4 17v-5h5M20 12a8 8 0 0 0-13-6M4 12a8 8 0 0 0 13 6"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 4a4 4 0 0 1 0 8m6 9v-2a4 4 0 0 0-3-3.9"/><circle cx="9" cy="8" r="4"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 logout:'<path d="M10 17l5-5-5-5m5 5H3M15 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 chat:'<path d="M20 11.5a8 8 0 0 1-8.5 8 8.2 8.2 0 0 1-4-.9L3 20l1.4-4.3a8 8 0 1 1 15.6-4.2z"/><path d="M8 10h8m-8 3h5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2"/>',
 moon:'<path d="M20 14a8.5 8.5 0 0 1-10-10 8.5 8.5 0 1 0 10 10z"/><path d="M17 3v6m-3-3h6"/>',
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
 heart:'<path d="M20.5 5.7a5 5 0 0 0-7.1 0L12 7.1l-1.4-1.4a5 5 0 0 0-7.1 7.1L12 21l8.5-8.2a5 5 0 0 0 0-7.1z"/>',
 book:'<path d="M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2zm0 0v15"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-5 0-7-5-3-5 2 0 3 3 3 5zm0 0c5 0 7-5 3-5-2 0-3 3-3 5z"/>',
 tv:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="m8 3 4 3 4-3M8 21h8"/>',
 wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 8h18m-5 5h5"/><circle cx="16" cy="15" r="1"/>',
 game:'<path d="M7 7h10a5 5 0 0 1 4 4l1 5a2.5 2.5 0 0 1-4 2l-3-3H9l-3 3a2.5 2.5 0 0 1-4-2l1-5a5 5 0 0 1 4-4zM6 12h5M8.5 9.5v5M16 11h.01M19 13h.01"/>',
 chart:'<path d="M3 3v18h18M8 16v-4m5 4V7m5 9v-7"/>',
 clipboard:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6m-6 4h6"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>'  ,
 volume:'<path d="M3 9v6h4l5 4V5L7 9H3zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 volumeoff:'<path d="M3 9v6h4l5 4V5L7 9H3zm13 0 5 6m0-6-5 6"/>' 
};
const ico=(n,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${icons[n]||icons.info}</svg>`;
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const statusLabel=k=>({active:'Aktif',pending:'Menunggu persetujuan',rejected:'Ditolak'}[k]||k);
const badge=status=>`<span class="status ${esc(status)}"><span class="status-dot"></span>${statusLabel(status)}</span>`;
const fmtDate=d=>{if(!d)return'—';try{return new Intl.DateTimeFormat('id-ID',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(d.length===10?d+'T12:00:00':d))}catch{return d}};
const avatar=g=>g==='P'?ASSET.girl:ASSET.boy;

const TRING_SRC='assets/tring.mp3';
function toast(msg){const el=$('#toast');el.innerHTML=ico('info')+'<span>'+esc(msg)+'</span>';el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,4200)}
function note(message,type=''){return`<div class="note ${type}" role="${type==='error'?'alert':'status'}">${ico(type==='error'||type==='warning'?'alert':type==='success'?'circlecheck':'info')}<p>${esc(message)}</p></div>`}
function hero(admin=false){return`<aside class="hero" aria-label="MisiBaik"><div class="hero-content"><div class="hero-tag">${ico('star')} MisiBaik</div><h1>${admin?'Kelola akses Kids':'Kebaikan kecil,<br>setiap hari.'}</h1><p>${admin?'Verifikasi pendaftaran, hubungkan orang tua, dan aktifkan akun Kids.':'Teman bertumbuh, beribadah, dan membangun kebiasaan baik.'}</p></div><div class="mascot-group" aria-label="Musa dan Kiki"><div class="characters"><figure class="mascot"><img src="${ASSET.boy}" alt="Musa, maskot laki-laki"></figure><figure class="mascot"><img src="${ASSET.girl}" alt="Kiki, maskot perempuan"></figure></div></div></aside>`}
function shell(content,opts={}){return header()+`<main class="shell ${opts.admin?'admin-login':''}">${hero(opts.admin)}<section class="form-side"><div class="form-inner ${opts.wide?'wide':''}">${content}</div></section></main>`+footer()}
function steps(n){return`<nav class="steps" aria-label="Langkah registrasi"><div class="step ${n===1?'active':'done'}"><span class="stage-dot">${n===1?'1':ico('check','style="width:14px;height:14px"')}</span> Identitas Kids</div><span class="step-line"></span><div class="step ${n===2?'active':''}"><span class="stage-dot">2</span> Orang tua / wali</div></nav>`}
function fieldError(n){return`<span class="err" data-error="${n}" aria-live="polite"></span>`}

function login(){const admin=authKind==='admin';return shell(`${admin?`<button class="back" data-act="kids-login">${ico('back')} Kembali ke login Kids</button>`:''}<p class="eyebrow">${admin?'Akses administrator':'Assalamu’alaikum'}</p><h2 class="title">${admin?'Masuk sebagai Admin':'Selamat datang, Kids!'}</h2><p class="subtitle">${admin?'Kelola pendaftaran dan akun Kids.':'Masukkan username dan PIN yang sudah disetujui admin.'}</p>
<form id="loginForm" class="form" novalidate><div id="loginError" aria-live="polite"></div>
<div class="field"><label for="loginUser">Username</label><div class="input-wrap"><span class="leading">${ico('user')}</span><input id="loginUser" name="username" autocomplete="username" maxlength="24" autocapitalize="none" spellcheck="false" placeholder="Masukkan username" required></div></div>
<div class="field"><label for="loginPin">${admin?'Password':'PIN'}</label><div class="input-wrap"><span class="leading">${ico('lock')}</span><input id="loginPin" name="pin" type="password" inputmode="${admin?'text':'numeric'}" maxlength="${admin?128:6}" autocomplete="current-password" placeholder="${admin?'Masukkan password admin':'6 digit PIN'}" required><button class="tail" data-act="toggle-pin" data-target="loginPin" type="button" aria-label="Tampilkan PIN">${ico('eye')}</button></div></div>
<button class="btn btn-primary block" type="button" data-act="submit-form">Masuk ${ico('arrow')}</button></form>
${admin?'':`<p class="register-link">Belum punya akun? <button class="link" data-act="register">Daftar Kids</button></p>`}
<div class="pwa-install-row"><button class="btn btn-secondary" data-act="pwa-install" type="button">${ico('plus')} Pasang MisiBaik di HP</button></div><div class="demo-box"><button class="link" type="button" data-act="${admin?'kids-login':'admin-login'}">${ico('shield')} ${admin?'Kembali ke login siswa':'Masuk sebagai administrator'}</button></div>`,{admin})}

function reg1(){return shell(`<div class="reg-form"><button class="back" data-act="kids-login">${ico('back')} Kembali ke login</button>${steps(1)}<h2 class="title">Daftar Kids</h2><p class="subtitle">Lengkapi data untuk mendaftar.</p>
<form id="identityForm" class="form" novalidate><div class="form-error-summary" role="alert"></div>
<div class="field"><label for="kidName">Nama Kids <span class="req">*</span></label><input id="kidName" name="name" maxlength="100" placeholder="Nama lengkap atau nama panggilan" value="${esc(draft.name)}" autocomplete="name" required>${fieldError('name')}</div>
<div class="field"><span class="field-label" id="genderLabel">Jenis kelamin <span class="req">*</span></span><div class="choices" role="group" aria-labelledby="genderLabel"><label class="choice"><input type="radio" name="gender" value="L" ${draft.gender==='L'?'checked':''}><img src="${ASSET.boy}" alt=""><span class="choice-text">Laki-laki</span></label><label class="choice"><input type="radio" name="gender" value="P" ${draft.gender==='P'?'checked':''}><img src="${ASSET.girl}" alt=""><span class="choice-text">Perempuan</span></label></div>${fieldError('gender')}</div>
<div class="field"><label for="kidBirth">Tanggal lahir <span class="req">*</span></label><input id="kidBirth" name="birth" type="date" min="1900-01-01" max="${C.today()}" value="${esc(draft.birth)}" required>${fieldError('birth')}</div>
<div class="field"><label for="kidSchool">Sekolah <span class="req">*</span></label><select id="kidSchool" class="school-required-select" name="school" required>${schoolOptions(draft.school,{placeholder:true})}</select>${fieldError('school')}</div>
<div class="two-cols"><div class="field"><label for="kidEmail">Email <span class="optional">(opsional)</span></label><input id="kidEmail" name="email" type="email" maxlength="120" autocomplete="email" value="${esc(draft.email)}" placeholder="contoh@email.com">${fieldError('email')}</div><div class="field"><label for="kidPhone">No. HP <span class="optional">(opsional)</span></label><input id="kidPhone" name="phone" inputmode="tel" autocomplete="tel" maxlength="24" value="${esc(draft.phone)}" placeholder="08xxxxxxxxxx">${fieldError('phone')}</div></div>
<div class="field"><div class="field-label-row"><label for="kidUsername">Username <span class="req">*</span></label><span class="optional">Saran otomatis</span></div><div class="username-input"><input id="kidUsername" name="username" maxlength="24" autocapitalize="none" spellcheck="false" value="${esc(draft.username)}" placeholder="Terisi dari nama Kids"><button class="btn btn-secondary" type="button" data-act="suggest">${ico('refresh')} Saran lain</button></div><div id="availability" class="availability"></div><p class="hint">Username bisa disesuaikan selama tersedia. Tidak memakai tanggal lahir.</p>${fieldError('username')}</div>
${note('PIN 6 digit akan dibuat oleh server saat admin menyetujui akun.')}
<button class="btn btn-primary block" type="button" data-act="submit-form">Lanjutkan ${ico('arrow')}</button></form></div>`,{wide:true})}

function reg2(){return shell(`<div class="reg-form"><button class="back" data-act="reg-back">${ico('back')} Kembali ke identitas</button>${steps(2)}<h2 class="title">Hubungkan keluarga</h2><p class="subtitle">Akun Kids akan diaktifkan setelah admin memeriksa identitas dan mapping wali.</p>
<div class="reg-summary"><img src="${avatar(draft.gender)}" alt=""><div><strong>${esc(draft.name)}</strong><div class="small">@${esc(draft.username)} · ${esc(draft.school)}</div></div><button class="link" style="margin-left:auto;font-size:12px" data-act="reg-back">Ubah</button></div>
<form class="form" id="mappingForm" style="margin-top:18px" novalidate><div class="form-error-summary" role="alert"></div>
<label class="parent-choice"><input type="radio" name="mapping" value="code" ${draft.mapping==='code'?'checked':''}><div><strong>Saya memiliki kode keluarga</strong><p>Gunakan kode dari orang tua/wali. Admin tetap memverifikasi hubungan.</p></div></label>
<div id="codeWrap" class="field" ${draft.mapping==='code'?'':'hidden'}><label for="parentCode">Kode keluarga <span class="req">*</span></label><input name="parentCode" id="parentCode" maxlength="30" placeholder="Contoh: KELUARGA-01" value="${esc(draft.parentCode)}" autocapitalize="characters" spellcheck="false">${fieldError('parentCode')}<p class="hint">Kode tidak memberikan akses langsung. Hubungan hanya aktif setelah verifikasi admin.</p></div>
<label class="parent-choice"><input type="radio" name="mapping" value="later" ${draft.mapping==='later'?'checked':''}><div><strong>Admin bantu hubungkan</strong><p>Belum punya kode? Kirim pendaftaran sekarang, admin menghubungkan wali sebelum aktivasi.</p></div></label>
<label class="check-row"><input type="checkbox" name="guardianConsent" ${draft.guardianConsent?'checked':''}> <span>Saya orang tua/wali atau sedang mendampingi pendaftaran anak dan menyetujui pengajuan akun.</span></label>${fieldError('consent')}
<button class="btn btn-primary block" type="button" data-act="submit-form">Kirim pendaftaran ${ico('arrow')}</button>
<p class="hint" style="text-align:center">Username dan PIN baru dapat digunakan setelah akun aktif.</p></form></div>`,{wide:true})}

function registered(){let k=data.kids.find(k=>k.id===registeredId);if(!k){view='login';return login()}return shell(`<div class="success-state"><div class="success-round">${ico('check')}</div><h2 class="title">Pendaftaran terkirim!</h2><p class="subtitle">Alhamdulillah, ${esc(k.name)} sudah terdaftar. Tunggu admin menyetujui akun sebelum mulai mengisi jurnal.</p><div class="credential"><div class="row"><div><div class="label">Username</div><div class="value">${esc(k.username)}</div></div><button class="btn btn-light btn-sm" data-act="copy-username" data-id="${esc(k.id)}">${ico('copy')} Salin</button></div><div class="row"><span class="label">Status akun</span>${badge(k.status)}</div></div><div class="timeline"><div class="timeline-item"><span class="bullet">${ico('check')}</span><div><strong>Pendaftaran diterima</strong>Identitas akun dan username tercatat.</div></div><div class="timeline-item pending"><span class="bullet">2</span><div><strong>Verifikasi admin & mapping wali</strong>Admin memeriksa identitas, orang tua dan PIN.</div></div><div class="timeline-item pending"><span class="bullet">3</span><div><strong>Akun aktif</strong>Admin menyampaikan username dan PIN kepada orang tua/wali.</div></div></div><button class="btn btn-primary block" data-act="kids-login">Kembali ke login ${ico('arrow')}</button></div>`)}

const schoolName=k=>C.SCHOOLS.includes(k?.school)?k.school:'Belum diisi';
function schoolOptions(value,{all=false,unassigned=false,placeholder=false}={}){return (placeholder?`<option value="" ${!C.SCHOOLS.includes(value)?'selected':''} disabled>Pilih sekolah</option>`:'')+(all?`<option value="all" ${value==='all'?'selected':''}>Semua sekolah</option>`:'')+C.SCHOOLS.map(s=>`<option value="${esc(s)}" ${s===value?'selected':''}>${esc(s)}</option>`).join('')+(unassigned?`<option value="unassigned" ${value==='unassigned'?'selected':''}>Belum diisi</option>`:'')}
const matchesSchool=(k,v)=>v==='all'||v==='unassigned'&&!C.SCHOOLS.includes(k.school)||k.school===v;

// Bound the number of records rendered in the DOM; filter the authorized
// in-memory dataset first, then paginate. No new RPCs for search/page.
const MB_PAGE_SIZE=10;
const mbListPages=Object.create(null);
let mbParentSearch='',mbMonitorSearch='',mbMonitorStatus='all',mbJournalStatus='all';
function mbPage(key,rows,size=MB_PAGE_SIZE){
 const total=rows.length,pages=Math.max(1,Math.ceil(total/size));
 const page=Math.max(1,Math.min(pages,Number(mbListPages[key])||1));
 mbListPages[key]=page;
 return {key,total,pages,page,from:total?(page-1)*size+1:0,to:Math.min(total,page*size),rows:rows.slice((page-1)*size,page*size)};
}
function mbPageSummary(p){return `<div class="mb-list-count" role="status">${p.total?`Menampilkan <b>${p.from}–${p.to}</b> dari <b>${p.total}</b> data`:'0 data sesuai filter'}</div>`;}
function mbPager(p){
 return p.pages>1?`<nav class="mb-pager" aria-label="Halaman daftar"><button type="button" class="btn btn-secondary btn-sm" data-act="mb-list-page" data-list="${esc(p.key)}" data-id="${p.page-1}" ${p.page<=1?'disabled':''} aria-label="Halaman sebelumnya">${ico('back')} <span>Sebelumnya</span></button><div class="mb-page-number"><b>${p.page}</b> / ${p.pages}</div><button type="button" class="btn btn-secondary btn-sm" data-act="mb-list-page" data-list="${esc(p.key)}" data-id="${p.page+1}" ${p.page>=p.pages?'disabled':''} aria-label="Halaman berikutnya"><span>Berikutnya</span> ${ico('arrow')}</button></nav>`:'';
}
function mbListReset(){for(const k of Object.keys(mbListPages))delete mbListPages[k];mbParentSearch='';mbMonitorSearch='';mbMonitorStatus='all';mbJournalStatus='all';}
function mbSearchBox(id,value,placeholder){return `<div class="input-wrap mb-search"><span class="leading">${ico('search')}</span><input id="${id}" type="search" aria-label="${esc(placeholder)}" placeholder="${esc(placeholder)}" value="${esc(value)}"></div>`;}
function mbUpdateList(key,scroll=false){
 const views={kids:['#kidTable',kidTable],parents:['#mb-parent-list',mbParentRows],monitor:['#mb-monitor-list',mbMonitorRows],mapping:['#mb-map-list',mbMapRows],journals:['#mb-journal-list',mbJournalRows]};
 if(!views[key])return;
 const [id,fn]=views[key],el=$(id);if(!el)return;
 el.innerHTML=fn();
 if(key==='mapping'){mbMappingCount();if(scroll)el.scrollIntoView?.({block:'nearest'});}
 else if(scroll)el.scrollIntoView?.({block:'start'});
}
function mbMappingSummary(){const ids=currentDrawer?.parents||[],names=ids.slice(0,3).map(id=>data.parents.find(p=>p.id===id)?.name).filter(Boolean);return ids.length+' wali dipilih'+(names.length?' · '+names.join(', ')+(ids.length>3?' +'+(ids.length-3)+' lainnya':''):'');}
function mbMappingCount(){const el=$('#mb-map-count');if(el&&currentDrawer)el.textContent=mbMappingSummary();}
function mbMapRows(){
 if(!currentDrawer)return '';
 const q=(currentDrawer.mapSearch||'').trim().toLowerCase();
 const rows=[...data.parents].filter(p=>!q||[p.name,p.phone,p.email,p.code].join(' ').toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name)||a.id.localeCompare(b.id));
 const p=mbPage('mapping',rows);
 return mbPageSummary(p)+(p.rows.length?p.rows.map(p=>`<div class="parent-map-row"><label class="parentcheck"><input type="checkbox" name="parentMap" value="${esc(p.id)}" ${currentDrawer.parents.includes(p.id)?'checked':''}><div><strong>${esc(p.name)}</strong><span class="meta">HP: ${esc(p.phone||'Belum diisi')}</span><span class="meta">Email: ${esc(p.email||'Belum diisi')}</span><span class="meta">Kode: ${esc(p.code)}</span>${!C.contactComplete(p)?'<span class="contact-missing">Lengkapi kontak wali</span>':''}</div></label><button class="table-action" type="button" data-act="edit-parent-drawer" data-id="${esc(p.id)}">Ubah</button></div>`).join(''):'<div class="empty">Tidak ada wali sesuai pencarian.</div>')+mbPager(p);
}

function kidTable(){const q=filters.search.trim().toLowerCase(), rows=[...data.kids].sort((a,b)=>(a.status==='pending'?0:1)-(b.status==='pending'?0:1)||b.registeredAt.localeCompare(a.registeredAt)).filter(k=>(filters.status==='all'||k.status===filters.status)&&matchesSchool(k,kidSchoolFilter)&&(!q||(k.name+' '+k.username+' '+schoolName(k)).toLowerCase().includes(q)));const page=mbPage('kids',rows);return mbPageSummary(page)+(page.rows.length?`<div class="table-wrap muki-records record-kids"><table class="grid-table"><thead><tr><th>Kids</th><th>Username</th><th>Sekolah</th><th>Mapping wali</th><th>Status</th><th>Action</th></tr></thead><tbody>${page.rows.map(k=>`<tr><td data-label="Siswa"><div class="kid-cell"><div class="avatar"><img src="${avatar(k.gender)}" alt=""></div><div><b>${esc(k.name)}</b><span class="mb-mobile-user">@${esc(k.username)}</span><span class="meta mb-desktop-detail">${fmtDate(k.birth)} · ${k.gender==='L'?'Laki-laki':'Perempuan'}</span></div></div></td><td data-label="Username">@${esc(k.username)}</td><td data-label="Sekolah"><span class="${C.SCHOOLS.includes(k.school)?'':'contact-missing'}">${esc(schoolName(k))}</span></td><td data-label="Wali terhubung">${k.parentIds.length?`<span class="meta">${esc(data.parents.filter(p=>k.parentIds.includes(p.id)).map(p=>p.name).join(', '))}</span>`:k.parentCode?`<span class="meta">Kode: ${esc(k.parentCode)}</span>`:'<span class="meta">Belum dimapping</span>'}</td><td data-label="Status">${badge(k.status)}</td><td data-label="Action"><div class="ad-kid-actions"><button class="table-action" data-act="review" data-id="${esc(k.id)}">${k.status==='pending'?'Periksa':'Lihat'}</button>${k.status==='active'?`<button class="table-action ad-reset-inline" data-act="ad-kid-reset" data-id="${esc(k.id)}">${ico('refresh')} Reset PIN</button>`:''}</div></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Tidak ada akun sesuai filter.</div>')+mbPager(page)}

function renderDrawer(){if(!currentDrawer)return;const k=data.kids.find(x=>x.id===currentDrawer.id);if(!k)return;const editable=k.status==='pending', m=data.parents.find(p=>p.code===k.parentCode);overlay.innerHTML=`<div class="drawer-back" id="drawerBackdrop"><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle"><div class="drawer-head"><div><p class="eyebrow">Detail akun</p><h2 id="drawerTitle">${esc(k.name)}</h2><div style="margin-top:6px">${badge(k.status)}</div></div><button class="iconbutton" data-act="close-drawer" aria-label="Tutup detail">${ico('x')}</button></div>
<dl class="drawer-grid" style="margin:0"><div class="datum"><dt>Username</dt><dd>@${esc(k.username)}</dd></div><div class="datum"><dt>Jenis kelamin</dt><dd>${k.gender==='L'?'Laki-laki':'Perempuan'}</dd></div><div class="datum"><dt>Tanggal lahir</dt><dd>${fmtDate(k.birth)}</dd></div><div class="datum"><dt>Tanggal daftar</dt><dd>${fmtDate(k.registeredAt)}</dd></div><div class="datum"><dt>Email</dt><dd>${esc(k.email||'—')}</dd></div><div class="datum"><dt>No. HP</dt><dd>${esc(k.phone||'—')}</dd></div></dl>
<div class="card-section"><h3>Sekolah</h3>${['active','pending'].includes(k.status)?`<div class="field ad-school-field"><label for="adminKidSchool">Sekolah siswa <span class="req">*</span></label><select id="adminKidSchool">${schoolOptions(currentDrawer.school,{placeholder:true})}</select>${k.status==='active'?`<button class="btn btn-secondary btn-sm" data-act="ad-school-save">${ico('check')} Simpan sekolah</button>`:''}</div>`:`<p>${esc(schoolName(k))}</p>`}</div>
<div class="card-section"><h3>Mapping orang tua / wali</h3>${k.parentCode?note(m?'Kode keluarga cocok dengan '+m.name+'. Verifikasi hubungan terlebih dahulu.':'Kode keluarga tidak ditemukan. Pilih wali yang benar secara manual.',m?'':'warning'):note('Pendaftar meminta admin membantu menghubungkan wali.')}${editable?`<div class="hint">Pilih minimal satu wali dan pastikan hubungan benar.</div>${mbSearchBox('mb-map-search',currentDrawer.mapSearch||'','Cari nama, HP atau kode keluarga')}<div id="mb-map-count" class="mb-selected-count">${esc(mbMappingSummary())}</div><div id="mb-map-list">${mbMapRows()}</div><button class="btn btn-secondary btn-sm" type="button" data-act="add-parent-drawer">${ico('plus')} Tambah wali</button><label class="check-row"><input id="verifyRelation" type="checkbox" ${currentDrawer.verified?'checked':''}> Saya telah memverifikasi identitas Kids dan hubungan orang tua/wali.</label>`:`<p class="hint">${esc(data.parents.filter(p=>k.parentIds.includes(p.id)).map(p=>p.name).join(', ')||'Belum terhubung')}${k.relationVerified?' · Terverifikasi':''}</p>`}</div>
${editable?`<div class="card-section"><h3>PIN akses Kids</h3><div class="hint">PIN enam digit akan dibuat otomatis oleh server setelah persetujuan. PIN tidak disimpan di draf.</div></div><div id="reviewError"></div><div class="sticky-actions"><button class="btn btn-danger" data-act="reject-open">Tolak</button><button class="btn btn-secondary" data-act="save-mapping">Simpan draf</button><button class="btn btn-primary" data-act="approve">${ico('check')} Setujui akun</button></div>`:k.status==='active'?`<div class="card-section"><h3>Akun sudah aktif</h3><p class="hint">PIN lama tidak dapat ditampilkan. Reset PIN bila diperlukan.</p><button class="btn btn-secondary block" style="margin-top:12px" data-act="ad-kid-reset" data-id="${esc(k.id)}">${ico('refresh')} Reset PIN siswa</button></div>`:`<div class="card-section"><h3>Alasan penolakan</h3><p>${esc(k.reason||'—')}</p></div>`}</aside></div>`;const back=$('#drawerBackdrop');back.addEventListener('click',e=>{if(e.target===back)closeDrawer()});mukiViewport();mukiSyncAccess()}


function captureDrawer(){if(!currentDrawer)return;const school=$('#adminKidSchool');if(school&&C.SCHOOLS.includes(school.value))currentDrawer.school=school.value;const ver=$('#verifyRelation');if(ver)currentDrawer.verified=ver.checked;const list=[...overlay.querySelectorAll('input[name=parentMap]')];if(list.length){const selected=new Set(currentDrawer.parents);for(const el of list){if(el.checked)selected.add(el.value);else selected.delete(el.value)}currentDrawer.parents=[...selected]}mbMappingCount()}
function reviewError(msg){const el=$('#reviewError');if(el){el.innerHTML=note(msg,'error');el.scrollIntoView({behavior:'smooth',block:'nearest'})}else toast(msg)}

function openParentModal(fromDrawer=false,parentId=''){if(fromDrawer)captureDrawer();const p=parentId?data.parents.find(x=>x.id===parentId):null;if(parentId&&!p)return;showModal(`<h3>${p?'Ubah':'Tambah'} orang tua / wali</h3><p>Nomor HP dan email wajib diisi. Setelah disimpan, admin dapat menyiapkan kode aktivasi. Wali membuat PIN pribadi saat membuka menu orang tua di akun anak.</p><form id="newParentForm" class="form" data-from-drawer="${fromDrawer?'1':'0'}" data-parent-id="${esc(parentId)}" novalidate><div id="parentError" class="form-error-summary" role="alert"></div>
<div class="field"><label for="newParentName">Nama wali <span class="req">*</span></label><input id="newParentName" name="name" maxlength="100" value="${esc(p?.name||'')}" required placeholder="Nama orang tua atau wali">${fieldError('name')}</div>
<div class="field"><label for="newParentPhone">Nomor HP / WhatsApp <span class="req">*</span></label><input id="newParentPhone" name="phone" type="tel" autocomplete="tel" maxlength="25" value="${esc(p?.phone||'')}" required placeholder="08xxxxxxxxxx"><span class="hint">Gunakan nomor WhatsApp aktif, format lokal atau internasional.</span>${fieldError('phone')}</div>
<div class="field"><label for="newParentEmail">Email <span class="req">*</span></label><input id="newParentEmail" name="email" type="email" autocomplete="email" maxlength="120" value="${esc(p?.email||'')}" required placeholder="nama@example.com">${fieldError('email')}</div>
<div class="field"><label for="newParentCode">Kode keluarga <span class="req">*</span></label><input id="newParentCode" name="code" value="${esc(p?.code||'MISIBAIK-'+C.randomPin().slice(0,5))}" maxlength="30" required>${fieldError('code')}</div>
<div class="actions"><button class="btn btn-secondary" type="button" data-act="close-modal">Batal</button><button class="btn btn-primary" type="button" data-act="submit-form">Simpan wali</button></div></form>`)}

function gatePinField(id,name,label,autocomplete='off'){
 return `<div class="field"><label for="${id}">${label}</label><input class="gate-pin-input gate-pin-visible" id="${id}" name="${name}" type="password" inputmode="numeric" pattern="[0-9]{6}" minlength="6" maxlength="6" autocomplete="${autocomplete}" placeholder="●●●●●●" required></div>`
}

function captureIdentity(){let f=$('#identityForm');if(!f)return;for(const k of ['name','gender','birth','school','email','phone','username']){const el=f.elements.namedItem(k);draft[k]=el?.value||''}draft.username=C.normalized(draft.username)}
function captureMapping(){const f=$('#mappingForm');if(!f)return;draft.mapping=f.elements.namedItem('mapping').value;draft.parentCode=f.elements.namedItem('parentCode').value;draft.guardianConsent=f.elements.namedItem('guardianConsent').checked}
function setErrors(form,errors){const summary=form.querySelector('.form-error-summary');if(summary)summary.innerHTML=Object.keys(errors).length?note('Periksa kembali: '+Object.values(errors)[0],'error'):'';form.querySelectorAll('[data-error]').forEach(e=>e.textContent='');form.querySelectorAll('.invalid').forEach(e=>{e.classList.remove('invalid');e.removeAttribute('aria-invalid')});let first=null;for(const [key,msg] of Object.entries(errors)){const e=form.querySelector('[data-error="'+key+'"]');if(e)e.textContent=msg;const input=form.querySelector('[name="'+key+'"]');if(input){input.classList.add('invalid');input.setAttribute('aria-invalid','true');if(!first)first=input}}if(first)first.focus()}
let authKind='kids',view='login',session=null,parentAccess=null,adminTab='dashboard',draft=blankDraft(),registeredId=null,currentDrawer=null,receiptSecret='',busy=false,toastTimer,guardianTimer,filters={search:'',status:'all'},kidSchoolFilter='all';
let data={kids:[],parents:[],programs:[],schools:[]},schoolList=[],soundEnabled=true,tringAudio=null;
const C={
 get SCHOOLS(){return schoolList.map(s=>s.name)},today:()=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(x=>parts.find(p=>p.type===x).value).join('-')},
 normalized:v=>String(v||'').trim().toLowerCase(),
 validUser:v=>/^[a-z][a-z0-9._]{2,23}$/.test(v),contactComplete:p=>!!p?.phone&&!!p?.email,
 parentPinState:p=>p?.pinState||'inactive',
 randomPin:()=>String(Math.floor(100000+Math.random()*900000)), // only non-secret family code suggestion
};
function blankDraft(){return {name:'',gender:'',birth:'',school:'',email:'',phone:'',username:'',manualUsername:false,mapping:'later',parentCode:'',guardianConsent:false}}
function suggest(name){let n=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,'').trim().split(/\s+/)[0];if(!n||! /^[a-z]/.test(n))n='kids';if(n.length<3)n+='kids';return n.slice(0,18)+String(Math.floor(10+Math.random()*90))}
function tring(){if(!soundEnabled||typeof Audio==='undefined')return;try{if(!tringAudio){tringAudio=new Audio(TRING_SRC);tringAudio.preload='auto';tringAudio.volume=.6}tringAudio.currentTime=0;tringAudio.play()?.catch(()=>{})}catch{}}
let mukiAudioContext=null,mukiLastTone=0;
function sfx(k){if(k==='star'||k==='tring'){tring();return}if(!soundEnabled||!['tick','undo','pin'].includes(k)||Date.now()-mukiLastTone<45)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const a=mukiAudioContext||(mukiAudioContext=new AC());mukiLastTone=Date.now();if(a.state==='suspended')a.resume()?.catch(()=>{});const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=k==='tick'?920:k==='undo'?360:560;g.gain.setValueAtTime(.045,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.075);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.085);o.onended=()=>{o.disconnect();g.disconnect()}}catch{}}
function soundControl(){return `<button class="sound-toggle ${soundEnabled?'':'muted'}" type="button" data-act="toggle-sound" aria-label="${soundEnabled?'Matikan suara':'Aktifkan suara'}" aria-pressed="${soundEnabled}">${ico(soundEnabled?'volume':'volumeoff')}</button>`}
function pwaGuardianAccess(){
 if(session?.role!=='kids'||parentAccess||view==='quiz')return '';
 return `<div class="pwa-guardian-access"><button type="button" class="pwa-guardian-button" data-act="pwa-parent"><span class="pwa-guardian-icon">${ico('lock')}</span><span class="pwa-guardian-label"><b>Ruang Orang Tua</b><small>Akses khusus dengan PIN wali</small></span><span class="pwa-guardian-arrow">${ico('chevron')}</span></button></div>`;
}
function header(){return `<header class="top pwa-top"><div class="brand"><img src="${ASSET.logo}" alt="MisiBaik"></div>${session?`<div class="header-actions"><span class="top-note"><span class="dot"></span> ${esc(session.role==='admin'?'Admin':parentAccess?'Ruang Orang Tua':session.kid?.name||'Kids')}</span><button aria-label="${parentAccess?'Kembali ke siswa':'Keluar'}" class="btn btn-secondary btn-sm pwa-head-action" data-act="${parentAccess?'parent-return':'logout'}">${ico(parentAccess?'back':'logout')} <span>${parentAccess?'Ke siswa':'Keluar'}</span></button></div>`:'<span class="top-note"><span class="dot"></span> MisiBaik DEV</span>'}${soundControl()}</header>`+pwaGuardianAccess()}
function pwaTabs(){
 if(session?.role==='admin'&&view==='admin')return adminBottomTabs();
 if(session?.role!=='kids'||view==='quiz')return '';
 const tabs=parentAccess?[['parent','clipboard','Jurnal','p5-parent-home'],['parent-dashboard','chart','Capaian','mb-dashboard'],['parent-vouchers','gift','Voucher','p5-parent-vouchers'],['parent-evaluation','book','Evaluasi','mb-evaluations']]:[['welcome','home','Beranda','pwa-home'],['journal','calendar','Jurnal','pwa-journal'],['reward','gift','Reward','p5-reward-open'],['parent','shield','Orang Tua','pwa-parent']];
 return `<nav class="pwa-tabbar" aria-label="Navigasi utama">${tabs.map(([page,icon,label,act])=>{const active=view===page||page==='journal'&&view==='programs'||page==='parent'&&view==='parent-review'||page==='parent-evaluation'&&view==='parent-evaluation-form';return `<button type="button" data-act="${act}" class="${active?'on':''}" aria-current="${active?'page':'false'}"><span>${ico(icon)}</span><b>${label}</b></button>`}).join('')}</nav>`
}
function footer(){return '<footer class="footer pwa-footer">MisiBaik · PWA UAT 6.2.3</footer>'+pwaTabs()}
async function rpc(action,payload={}){
 return window.MisiBaikApi.call(action,payload);
}
function payload(v={}){return {...v,token:session?.token||''}}
// One processing card for server operations. Brief minimum visual time in fast DEV responses; no fake completion percentage.
let mukiLoaderTimer=null,mukiLongTimer=null,mukiWaitTimer=null,mukiLoaderEpoch=0;
const MUKI_MIN_LOADING_MS=0;
let mukiLastRpcEnd=0,pwaNavTimer=null,pwaFxTimer=null;
const MUKI_LOADING_COPY={
 adminEvalTemplateGet:['Membuka lembar evaluasi','Memuat konfigurasi program.'],
 adminEvalTemplateSave:['Menyimpan lembar evaluasi','Menyiapkan aspek penilaian program.'],
 parentProgramReport:['Menyiapkan raport PDF','Memuat hasil pencapaian program anak.'],
 adminProgramReport:['Menyiapkan raport PDF','Memuat hasil pencapaian siswa.'],
 parentDashboard:['Memuat pencapaian','Menyiapkan ringkasan jurnal anak.'],
 parentEvaluations:['Membuka evaluasi','Memeriksa periode program.'],
 parentEvaluationOpen:['Membuka lembar evaluasi','Menyiapkan penilaian kebiasaan anak.'],
 parentEvaluationSave:['Menyimpan draf evaluasi','Catatan dapat dilanjutkan nanti.'],
 parentEvaluationSubmit:['Mengirim evaluasi','Menyimpan penilaian final.'],
 adminMonitoring:['Memuat monitoring program','Menyiapkan pencapaian dan evaluasi siswa.'],
 adminEvaluationDetail:['Membuka evaluasi final','Memuat penilaian wali.'],
 schools:['Menyiapkan MisiBaik','Memuat daftar sekolah.'],
 login:['Bentar ya, MisiBaik siap menemanimu!','Memeriksa akses akun.'],
 register:['Menyiapkan akun Kids','Menyimpan pendaftaranmu.'],
 studentContext:['Menyiapkan halamanmu','Memuat informasi akun dan program.'],
 journalOpen:['Ayo isi jurnalmu!','Memuat kalender dan aktivitas.'],
 journalSave:['Menyimpan drafmu','MisiBaik sedang menyimpan aktivitasmu.'],
 journalSubmit:['Mengirim jurnalmu','Jurnal sedang dikirim ke ruang orang tua.'],
 parentInbox:['Memuat jurnal anak','Memeriksa jurnal yang telah dikirim.'],
 parentJournal:['Membuka jurnal anak','Memuat rincian aktivitas.'],
 studentProgram:['Ayo lihat kegiatanmu!','MisiBaik sedang membuka daftar aktivitas.'],
 parentReviewSave:['Menyimpan pemeriksaan','Pilihan verifikasi sedang disimpan.'],
 parentVerify:['Menyelesaikan verifikasi','MisiBaik menghitung dan menambahkan poin yang sah.'],
 rewardOpen:['Membuka reward','Memuat saldo poin dan voucher.'],
 rewardRedeem:['Menukar poin','Menyiapkan voucher rewardmu.'],
 rewardResume:['Menyelesaikan penukaran','Memeriksa voucher yang masih diproses.'],
 parentRewardOpen:['Membuka voucher anak','Memuat saldo dan riwayat penukaran.'],
 parentVoucherResolve:['Memproses voucher','Menyimpan status reward.'],
 quizStart:['Menyiapkan Kuis Bintang','Memilih soal sesuai tingkatmu.'],
 quizFinish:['Mengoreksi jawaban','Menghitung hasil kuismu.'],
 parentEnter:['Membuka ruang orang tua','Memeriksa PIN pribadi wali.'],
 parentActivate:['Mengaktifkan PIN wali','Menyiapkan akses orang tua dengan aman.'],
 parentExit:['Kembali ke halaman Kids','Menutup akses wali.'],
 parentSession:['Memeriksa akses wali','Memastikan sesi masih aktif.'],
 adminState:['Memuat data MisiBaik','Memuat data dari server.'],
 saveGuardian:['Menyimpan data wali','Mohon tunggu, data sedang disimpan.'],
 saveMapping:['Menyimpan hubungan keluarga','Memperbarui mapping siswa dan wali.'],
 approveStudent:['Mengaktifkan akun Kids','Menyimpan persetujuan dan menyiapkan PIN.'],
 rejectStudent:['Memproses pendaftaran','Memperbarui status akun.'],
 editSchool:['Memperbarui sekolah','Menyimpan perubahan data siswa.'],
 resetStudentPin:['Menyiapkan PIN baru','Memperbarui pengamanan akun siswa.'],
 issueGuardianActivation:['Menyiapkan akses wali','Membuat kode aktivasi PIN.'],
 programSave:['Menyimpan program','Menyiapkan pengaturan dan katalog program.'],
 catalogGet:['Membuka katalog aktivitas','Memuat kategori, subkategori, dan task.'],
 catalogRevise:['Menyiapkan draf revisi','Menyalin katalog tanpa mengubah versi terbit.'],
 catalogSave:['Menyimpan aktivitas','Memperbarui katalog.'],
 programPublish:['Memublikasikan program','Memvalidasi katalog dan menyiapkan akses siswa.'],
 programClose:['Menutup program','Menyimpan status tanpa menghapus riwayat.'],
 logout:['Sampai jumpa, Kids!','Menutup sesi dengan aman.']
};
const MUKI_READ_ACTIONS=new Set(['schools','studentContext','studentProgram','journalOpen','parentInbox','parentJournal','rewardOpen','parentRewardOpen','adminState','catalogGet','parentDashboard','parentEvaluations','parentEvaluationOpen','adminMonitoring','adminEvaluationDetail','parentProgramReport','adminProgramReport','adminEvalTemplateGet']);
function loaderView(){
 return `<img class="muki-load-logo" src="${ASSET.logo}" alt="MisiBaik">
 <div class="muki-load-scene" aria-hidden="true"><span class="muki-load-spark s1">✦</span><span class="muki-load-spark s2">✧</span><span class="muki-load-spark s3">✦</span><img class="muki-load-character boy" src="${ASSET.boy}" alt=""><img class="muki-load-character girl" src="${ASSET.girl}" alt=""></div>
 <h2 class="muki-load-title" id="mukiLoadTitle"></h2><p class="muki-load-sub" id="mukiLoadSub"></p>
 <div class="muki-load-track" role="progressbar" aria-label="Sedang diproses"><span></span></div><p class="muki-load-note" id="mukiLoadNote" role="status" aria-live="polite">Mohon tunggu sebentar…</p>`;
}
const MUKI_PAGE_COPY={welcome:'Membuka beranda',programs:'Memilih program',journal:'Membuka jurnal',reward:'Membuka reward',parent:'Membuka ruang orang tua','parent-review':'Membuka pemeriksaan','parent-vouchers':'Membuka voucher',admin:'Membuka menu admin',login:'Membuka halaman masuk',reg1:'Menyiapkan pendaftaran',reg2:'Menghubungkan keluarga',registered:'Pendaftaran Kids',quiz:'Menyiapkan kuis'};
function pwaHideNav(){
 if(pwaNavTimer!==null)clearTimeout(pwaNavTimer);pwaNavTimer=null;
 const layer=$('#pwaNavLoading');if(layer)layer.hidden=true;
}
// Local page rendering is immediate; only genuine API requests show the loader.
function pwaShowNav(){pwaHideNav();}
let mukiModalOpen=false,mukiExitConfirmation=false,mukiModalReturn=null,mukiLoaderReady=false,mukiLoaderVisible=false,mukiLoaderReturn=null;
let mukiLockedY=null,mukiVvHeight='',mukiVvTop='';
function mukiFocus(el){if(!el)return;try{el.focus({preventScroll:true})}catch{try{el.focus()}catch{}}}
function mukiPageY(){return Math.max(0,Number(window.scrollY??window.pageYOffset??document.scrollingElement?.scrollTop??0)||0)}
function mukiScrollTo(y){if(typeof window.scrollTo==='function')window.scrollTo(0,Math.max(0,y))}
function mukiSyncAccess(){
 const modal=mukiModalOpen?$('#mukiModal'):null,layer=mukiModalOpen?$('#mukiModalLayer'):null;
 const loaderLayer=mukiLoaderVisible?$('#mukiLoadingLayer'):null,drawer=currentDrawer?$('#drawerBackdrop'):null;
 if(mukiModalOpen&&(!modal||!layer)){mukiModalOpen=false;mukiExitConfirmation=false;mukiModalReturn=null}
 if(mukiLoaderVisible&&(!loaderLayer||loaderLayer.hidden))mukiLoaderVisible=false;
 const modalVisible=mukiModalOpen&&!!modal&&!!layer,loaderVisible=mukiLoaderVisible&&!!loaderLayer,drawerVisible=!!drawer,locked=modalVisible||loaderVisible||drawerVisible;
 if(locked&&mukiLockedY===null)mukiLockedY=mukiPageY();
 root.inert=locked;
 if(drawer)drawer.inert=modalVisible||loaderVisible;
 if(modal)modal.inert=busy||loaderVisible;
 document.body.classList.toggle('muki-modal-active',modalVisible);
 document.body.classList.toggle('muki-loading-active',loaderVisible);
 document.body.classList.toggle('muki-drawer-active',drawerVisible);
 document.documentElement?.classList?.toggle('muki-scroll-locked',locked);
 // Drawer used to set an inline overflow:hidden independently. Keep one owner for all locks.
 if(document.body.style.overflow)document.body.style.overflow='';
 if(!locked&&mukiLockedY!==null){const y=mukiLockedY;mukiLockedY=null;mukiScrollTo(y)}
}
function mukiKeepFocusedVisible(){
 const el=document.activeElement;
 if(!el||!['INPUT','TEXTAREA','SELECT'].includes(el.tagName))return;
 const sc=el.closest?.('#mukiModalLayer,.drawer');if(!sc||typeof el.getBoundingClientRect!=='function')return;
 const a=el.getBoundingClientRect(),b=sc.getBoundingClientRect(),pad=16;
 if(a.bottom>b.bottom-pad)sc.scrollTop+=a.bottom-b.bottom+pad;
 else if(a.top<b.top+pad)sc.scrollTop-=b.top-a.top+pad;
}
function mukiViewport(){
 const st=document.documentElement?.style,v=window.visualViewport;if(!st)return;
 // Only update when viewport values actually change (avoid layout work on ordinary swipe).
 const h=v&&v.height>0?Math.round(v.height)+'px':'',t=v&&v.height>0?Math.max(0,Math.round(v.offsetTop))+'px':'';
 const heightChanged=h!==mukiVvHeight;
 if(heightChanged){mukiVvHeight=h;if(h)st.setProperty('--muki-vv-height',h);else st.removeProperty('--muki-vv-height')}
 if(t!==mukiVvTop){mukiVvTop=t;if(t)st.setProperty('--muki-vv-top',t);else st.removeProperty('--muki-vv-top')}
 if(heightChanged&&(mukiModalOpen||currentDrawer))mukiKeepFocusedVisible();
}
function setBusy(on,action=''){
 busy=on;const loader=$('#mukiLoading'),layer=$('#mukiLoadingLayer'),bar=$('#busy-bar');
 document.body.classList.toggle('rpc-busy',on);root.setAttribute('aria-busy',String(on));
 const epoch=++mukiLoaderEpoch;
 if(mukiLoaderTimer!==null)clearTimeout(mukiLoaderTimer);if(mukiLongTimer!==null)clearTimeout(mukiLongTimer);if(mukiWaitTimer!==null)clearTimeout(mukiWaitTimer);
 mukiLoaderTimer=mukiLongTimer=mukiWaitTimer=null;
 if(!on){
  mukiLastRpcEnd=Date.now();
  if(bar)bar.hidden=true;if(layer)layer.hidden=true;if(loader)loader.removeAttribute('open');
  mukiLoaderVisible=false;mukiSyncAccess();const prior=mukiLoaderReturn;mukiLoaderReturn=null;
  // Restore to the containing panel, never force the mobile keyboard open.
  if(mukiModalOpen)mukiFocus($('#mukiModal'));else if(prior?.isConnected&&prior.tagName==='BUTTON')mukiFocus(prior);
  return;
 }
 pwaHideNav();mukiLoaderReturn=document.activeElement;document.activeElement?.blur();if(bar)bar.hidden=true;mukiSyncAccess();
 const copy=action==='login'&&authKind==='admin'?['Memeriksa akses administrator','Menyiapkan dashboard MisiBaik dengan aman.']:MUKI_LOADING_COPY[action]||['Sedang diproses','MisiBaik sedang menyiapkan permintaanmu.'];
 function show(){
   if(!busy||epoch!==mukiLoaderEpoch)return;
   try{
    if(!loader||!layer)throw new Error('Missing loading layer');
    if(!mukiLoaderReady){loader.innerHTML=loaderView();mukiLoaderReady=true}
    $('#mukiLoadTitle').textContent=copy[0];$('#mukiLoadSub').textContent=copy[1];$('#mukiLoadNote').textContent='Mohon tunggu sebentar…';
    mukiViewport();loader.setAttribute('open','');layer.hidden=false;mukiLoaderVisible=true;mukiSyncAccess();mukiFocus(loader);
   }catch{if(layer)layer.hidden=true;if(loader)loader.removeAttribute('open');mukiLoaderVisible=false;mukiSyncAccess();if(bar){bar.textContent=copy[0]+' · '+copy[1];bar.hidden=false}}
 }
 show();
 mukiLongTimer=setTimeout(()=>{if(busy&&epoch===mukiLoaderEpoch){const note=$('#mukiLoadNote');if(note)note.textContent='Koneksi membutuhkan sedikit waktu. MisiBaik masih bekerja, ya.';}},6500);
 mukiWaitTimer=setTimeout(()=>{if(busy&&epoch===mukiLoaderEpoch){const msg=$('#mukiLoadNote');if(msg)msg.textContent='Masih diproses. Jangan kirim ulang atau menutup halaman terlebih dahulu.';}},16000);
}
async function request(action,args={},opts={}){
 if(busy)return null;
 const started=Date.now();
 if(!MUKI_READ_ACTIONS.has(action)){journalSnapshots.clear();walletAt=0;}
 setBusy(true,action);
 try{
  const r=await rpc(action,args);
  if(!r?.ok){
    if(opts.parent&&r?.code==='PARENT_AUTH'){p5ParentClear();parentAccess=null;clearTimeout(guardianTimer);closeModal();nav('welcome');toast('Sesi orang tua berakhir. Masukkan PIN kembali.');return null}
    if(r?.code==='AUTH'&&opts.protected){localLogout();toast(r.message);return null}
    if(r?.code==='RATE_LIMIT')toast(r.message);
    if(opts.error)opts.error(r||{message:'Respons server tidak valid.'});else toast(r?.message||'Terjadi kesalahan.');
    return null;
  }
  return r;
 }catch(e){if(opts.error)opts.error({message:e.message});else toast(e.message);return null}
 finally{const remaining=MUKI_MIN_LOADING_MS-(Date.now()-started);if(remaining>0)await new Promise(resolve=>setTimeout(resolve,remaining));setBusy(false);if(typeof console.info==='function')console.info('MisiBaik RPC '+action+' roundTripMs='+(Date.now()-started));}
}
function applyAdmin(st){data={kids:st.kids,parents:st.parents,schools:st.schools,programs:Array.isArray(st.programs)?st.programs:(data.programs||[])};schoolList=st.schools}
function applyStudent(r){journalSnapshots.clear();if(r.wallet)setStudentWallet(r.wallet);data={kids:[r.kid],parents:r.guardians,programs:r.programs||[],schools:schoolList};session.kid=r.kid}
function localLogout(){disableExitWarning();mbListReset();mbAdmin=null;journalSnapshots.clear();walletAt=0;p5ClearAll();journalState=null;journalDirty=false;journalPending=null;catalogState=null;catalogProgramId='';programFilter='ALL';clearTimeout(guardianTimer);parentAccess=null;session=null;data={kids:[],parents:[],programs:[],schools:schoolList};receiptSecret='';draft=blankDraft();registeredId=null;currentDrawer=null;filters={search:'',status:'all'};kidSchoolFilter='all';closeDrawer();view='login';authKind='kids';render()}
async function logout(){if(!session){localLogout();return}const old=session;localLogout();await request('logout',{kind:old.role,token:old.token});toast('Sesi pada perangkat ini telah ditutup.')}
function confirmLogout(){
 if(!session||busy||(mukiModalOpen&&mukiExitConfirmation))return;
 const unsaved=journalDirty||mbDirty||p5ReviewDirty||p5Quiz?.status==='PLAYING'&&p5QuizPicks.some(Number.isInteger);
 confirm_('Keluar dari MisiBaik?',unsaved?'Ada perubahan atau jawaban yang belum disimpan. Jika keluar, perubahan tersebut akan hilang. Kamu perlu masuk kembali.':'Kamu akan kembali ke halaman masuk. Jurnal yang sudah disimpan tetap aman.','logout-confirm','','Ya, keluar');
 mukiExitConfirmation=true;
}
// Back guard: create the paired history entries only from a user action.
// On Back, restore the EXISTING forward entry. Never pushState in popstate:
// Chromium may mark all same-document entries skippable after a traversal.
const BACK_KEY='misibaikBackGuard';
const BACK_INSTANCE=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
let backRestoring=false,backRestoreTimer=null;
function backEntry(state,slot){return state?.[BACK_KEY]===slot&&state?.misibaikBackInstance===BACK_INSTANCE;}
function finishBackRestore(){
 backRestoring=false;if(backRestoreTimer!==null)clearTimeout(backRestoreTimer);backRestoreTimer=null;
}
function armBackGuard(){
 const h=window.history;if(!h?.pushState||!h?.replaceState||backRestoring)return;
 try{
  if(backEntry(h.state,1))return;
  h.replaceState({...h.state,[BACK_KEY]:0,misibaikBackInstance:BACK_INSTANCE},'');
  h.pushState({[BACK_KEY]:1,misibaikBackInstance:BACK_INSTANCE},'');
 }catch{} // Native unload warning still protects authenticated navigation where supported.
}
function backProtected(){return !!session||view!=='login'||authKind!=='kids'||busy||mukiModalOpen||!!currentDrawer;}
function warnBeforeUnload(e){
 if(!session)return;
 e.preventDefault();e.returnValue='';
}
function enableExitWarning(){window.addEventListener?.('beforeunload',warnBeforeUnload);}
function disableExitWarning(){window.removeEventListener?.('beforeunload',warnBeforeUnload);}
function handleAppBack(){
 if(busy){toast('Tunggu proses selesai terlebih dahulu, ya.');return}
 if(mukiModalOpen){if(!mukiExitConfirmation)closeModal();return}
 if(currentDrawer){closeDrawer();return}
 if(parentAccess){
   if(view==='parent-evaluation-form')return p5GuardReview(()=>mbOpenEvals());
   if(['parent-review','parent-vouchers','parent-dashboard','parent-evaluation'].includes(view))return p5GuardReview(()=>{p5Review=null;p5ReviewDirty=false;nav('parent')});
   return p5GuardReview(()=>parentReturn());
 }
 if(session?.role==='admin'){
   if(adminTab!=='dashboard'){adminTab=adminTab==='catalog'?'programs':'dashboard';render();return}
   return confirmLogout();
 }
 if(session?.role==='kids'){
   if(view==='quiz')return p5QuizBack();
   if(view==='journal')return j4Guard(()=>{journalState=null;journalDirty=false;nav('programs')});
   if(view==='programs'||view==='reward')return pwaToHome();
   return confirmLogout();
 }
 if(view==='reg2'){captureMapping();nav('reg1');return}
 if(view==='reg1'){captureIdentity();confirm_('Batalkan pendaftaran?','Isian yang belum dikirim akan hilang.','registration-exit-confirm','','Ya, batalkan');return}
 if(view==='registered'||authKind==='admin'){draft=blankDraft();authKind='kids';nav('login');return}
}
window.addEventListener?.('popstate',()=>{
 const h=window.history;
 // Returning forward is internal bookkeeping, not a second Back action.
 if(backEntry(h?.state,1)){finishBackRestore();return;}
 if(!backProtected()){finishBackRestore();return;}
 if(!backEntry(h?.state,0)||backRestoring)return;
 // Restore the pre-existing entry without creating a new one. The UI response
 // is synchronous, even though history.forward() completes asynchronously.
 backRestoring=true;
 backRestoreTimer=setTimeout(finishBackRestore,1200);
 try{h.forward();}catch{finishBackRestore();}
 handleAppBack();
});

function nav(to){const changed=view!==to;if(changed){const fx=$('#mukiTaskFX');if(fx)fx.hidden=true;if(pwaFxTimer!==null){clearTimeout(pwaFxTimer);pwaFxTimer=null}}closeDrawer();view=to;render();if(changed)pwaShowNav(to)}
function render(scroll=true){
 const y=scroll?0:mukiPageY();
 document.body.dataset.page=view;document.body.dataset.role=parentAccess?'guardian':session?.role||'guest';
 root.innerHTML=view==='reg1'?reg1():view==='reg2'?reg2():view==='registered'?registered():view==='admin'&&session?.role==='admin'?adminPanel():view==='welcome'&&session?.role==='kids'?studentHome():view==='programs'&&session?.role==='kids'?pwaPrograms():view==='journal'&&session?.role==='kids'&&journalState?journalHome():view==='parent'&&parentAccess?parentHome5():view==='parent-review'&&parentAccess&&p5Review?p5ReviewHome():view==='parent-vouchers'&&parentAccess&&p5ParentWallet?parentVoucherHome5():view==='parent-dashboard'&&parentAccess&&mbDash?mbDashboardPage():view==='parent-evaluation'&&parentAccess&&mbEvals?mbEvaluationPage():view==='parent-evaluation-form'&&parentAccess&&mbEval?mbEvaluationForm():view==='reward'&&session?.role==='kids'&&!parentAccess&&p5Wallet?rewardHome5():view==='quiz'&&session?.role==='kids'&&!parentAccess&&p5QuizVoucher?quizHome5():login();
 if(view==='reg1')updateAvailability();
 // InnerHTML replacement can reset scroll anchoring on mobile even without navigation.
 if(mukiLockedY===null)mukiScrollTo(y);
 else if(scroll)mukiLockedY=0;
}
function formErrors(f,r){const errors=r.errors||{},keys=Object.keys(errors);if(keys.length)setErrors(f,errors);else{const e=f.querySelector('.form-error-summary')||f.querySelector('[role=alert]');if(e)e.innerHTML=note(r.message,'error');else toast(r.message)}}
function updateAvailability(){const el=$('#availability');if(!el)return;const v=draft.username;if(!v){el.innerHTML='';return}const ok=C.validUser(v);el.className='availability'+(ok?'':' bad');el.innerHTML=ico(ok?'circlecheck':'alert')+esc(ok?'Format valid · ketersediaan diperiksa saat submit':'Format username belum valid')}
function validateStep1(){const e={};if(draft.name.trim().length<2)e.name='Isi nama Kids.';if(!['P','L'].includes(draft.gender))e.gender='Pilih jenis kelamin.';if(!draft.birth||draft.birth>C.today())e.birth='Pilih tanggal lahir valid.';if(!C.SCHOOLS.includes(draft.school))e.school='Pilih sekolah.';if(!C.validUser(draft.username))e.username='Username minimal 3 karakter, dimulai huruf.';if(draft.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email))e.email='Email tidak valid.';return e}
async function loginWith(f){const user=f.elements.namedItem('username').value.trim().toLowerCase(),secret=f.elements.namedItem('pin').value,kind=authKind;
 const err=$('#loginError');err.innerHTML='';
 if(!user||!secret){err.innerHTML=note('Isi username dan '+(kind==='admin'?'password':'PIN')+'.','error');return}
 armBackGuard();
 const r=await request('login',{kind,username:user,secret},{error:e=>err.innerHTML=note(e.message,'error')});f.elements.namedItem('pin').value='';if(!r)return;
 session={role:r.role,token:r.token,admin:r.admin,kid:r.kid};enableExitWarning();sfx('star');
 if(r.role==='admin'){applyAdmin(r.state);adminTab='dashboard';nav('admin')}else{applyStudent(r);nav('welcome')}
}
const ADMIN_PRIMARY=[['dashboard','chart','Dashboard'],['kids','users','Siswa'],['parents','user','Orang Tua'],['more','more','Lainnya']];
const ADMIN_OTHER=[['programs','calendar','Program','Kelola program kegiatan siswa'],['catalog','book','Kategori & Task','Atur kategori, subkategori dan aktivitas'],['evaluation','clipboard','Evaluasi','Monitoring pencapaian dan evaluasi final']];
function adminPendingCount(){return data.kids.filter(k=>k.status==='pending').length;}
function adminBottomTabs(){
 const pending=adminPendingCount();
 return `<nav class="pwa-tabbar pwa-admin-tabbar" aria-label="Navigasi admin">${ADMIN_PRIMARY.map(([id,ic,label])=>{
  const active=adminTab===id||id==='more'&&['programs','catalog','evaluation'].includes(adminTab);
  return `<button type="button" data-act="admin-tab" data-tab="${id}" class="${active?'on':''}" aria-current="${active?'page':'false'}"${id==='kids'&&pending?' aria-label="Siswa, '+pending+' pendaftaran menunggu"':''}><span class="pwa-admin-icon">${ico(ic)}${id==='kids'&&pending?`<i class="pwa-admin-badge" aria-hidden="true">${pending>99?'99+':pending}</i>`:''}</span><b>${label}</b></button>`;
 }).join('')}</nav>`;
}
function adminMorePanel(){
 return `<section class="ad-more-panel"><div class="ad-heading"><div><h2>Menu lainnya</h2><p>Kelola program dan aktivitas MisiBaik.</p></div></div><div class="ad-more-list">${ADMIN_OTHER.map(([id,ic,label,desc],i)=>{
  const unavailable=false;
  return `<button type="button" class="ad-more-item ${unavailable?'unavailable':''}" ${unavailable?'disabled aria-disabled="true"':`data-act="admin-tab" data-tab="${id}"`}><span class="ad-more-icon tone-${i}">${ico(ic)}</span><span class="ad-more-text"><b>${label}</b><small>${desc}</small></span>${unavailable?'':`<span class="ad-more-arrow">${ico('arrow')}</span>`}</button>`;
 }).join('')}</div></section>`;
}
function adminTabs(){const tabs=[['dashboard','chart','Dashboard'],['kids','users','Siswa'],['parents','user','Orang tua / wali'],['programs','calendar','Program'],['catalog','book','Kategori & Task']];return `<nav class="admin-nav" aria-label="Menu administrator">${tabs.map(([id,ic,t])=>`<button class="${adminTab===id?'on':''}" data-act="admin-tab" data-tab="${id}" aria-current="${adminTab===id?'page':'false'}">${ico(ic)} <span>${t}</span>${id==='kids'&&data.kids.some(k=>k.status==='pending')?`<span class="admin-nav-count">${data.kids.filter(k=>k.status==='pending').length}</span>`:''}</button>`).join('')}<button type="button" data-act="admin-tab" data-tab="evaluation" class="${adminTab==='evaluation'?'on':''}">${ico('clipboard')} Evaluasi</button></nav>`}
function adminDashboard(){
 const active=data.kids.filter(k=>k.status==='active'),pending=data.kids.filter(k=>k.status==='pending'),rejected=data.kids.filter(k=>k.status==='rejected'),mapped=active.filter(k=>k.relationVerified);
 const kpis=[['users','Siswa aktif',active.length,'Akun yang dapat masuk','active','green'],['clock','Pendaftaran baru',pending.length,'Menunggu verifikasi','pending','amber'],['user','Wali terdaftar',data.parents.length,'Master orang tua / wali','parents','purple'],['circlecheck','Siswa terhubung',mapped.length,'Wali terverifikasi','active','green'],['alert','Ditolak',rejected.length,'Pendaftaran ditolak','rejected','amber']];
 return `<div class="ad-heading"><div><p class="eyebrow">Ringkasan operasional</p><h2>Dashboard MisiBaik</h2><p>Ringkasan data akun terdaftar.</p></div></div><div class="ad-kpis">${kpis.map(([ic,label,n,sub,act,tone])=>`<button class="ad-kpi ${tone}" data-act="admin-kpi" data-id="${act}"><div class="ad-kpi-head"><span>${label}</span><span class="ad-kpi-icon">${ico(ic)}</span></div><b>${n}</b><div class="ad-kpi-foot"><span>${sub}</span>${ico('arrow')}</div></button>`).join('')}</div>
 <section class="admin-card ad-card"><div class="ad-section-head"><div><h2>Perlu tindakan admin</h2><p>Pendaftaran belum disetujui.</p></div><button class="btn btn-secondary btn-sm" data-act="admin-kpi" data-id="pending">Lihat semua ${ico('arrow')}</button></div>${pending.length?pending.slice(0,10).map(k=>`<div class="ad-pending-row"><div class="avatar"><img src="${avatar(k.gender)}" alt=""></div><div><b>${esc(k.name)}</b><span class="meta">${esc(k.school)} · ${fmtDate(k.registeredAt)}</span></div><button class="table-action" data-act="review" data-id="${esc(k.id)}">Periksa</button></div>`).join(''):'<div class="ach-empty">Tidak ada pendaftaran menunggu.</div>'}</section>`
}
function parentPinBadge(p){const st=p.pinState;return `<span class="status ${st==='active'?'active':st==='activation'?'pending':'neutral'}"><span class="status-dot"></span>${st==='active'?'PIN aktif':st==='activation'?'Menunggu aktivasi':'Belum aktif'}</span>`}
function mbParentRows(){
 const q=mbParentSearch.trim().toLowerCase(),rows=[...data.parents].filter(p=>!q||[p.name,p.phone,p.email,p.code].join(' ').toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name)),page=mbPage('parents',rows);
 return mbPageSummary(page)+`<div class="table-wrap muki-records record-parents"><table class="grid-table parent-master-table"><thead><tr><th>Nama wali</th><th>Nomor HP</th><th>Email</th><th>Kode keluarga</th><th>Anak terhubung</th><th>PIN wali</th><th>Action</th></tr></thead><tbody>${page.rows.map(p=>`<tr><td data-label="Nama wali"><b>${esc(p.name)}</b></td><td data-label="Nomor HP">${esc(p.phone)}</td><td data-label="Email">${esc(p.email)}</td><td data-label="Kode keluarga"><code>${esc(p.code)}</code> <button class="link" data-act="copy-code" data-id="${esc(p.id)}">Salin</button></td><td data-label="Anak terhubung">${esc(data.kids.filter(k=>k.parentIds.includes(p.id)&&k.relationVerified).map(k=>k.name).join(', ')||'—')}</td><td data-label="PIN wali">${parentPinBadge(p)}</td><td data-label="Action"><div class="parent-pin-actions"><button class="table-action" data-act="edit-parent" data-id="${esc(p.id)}">Ubah</button><button class="table-action" data-act="admin-parent-activation" data-id="${esc(p.id)}">${p.pinState==='active'?'Reset PIN':'Aktivasi PIN'}</button></div></td></tr>`).join('')||'<tr><td colspan="7" class="empty">Tidak ada wali sesuai pencarian.</td></tr>'}</tbody></table></div>`+mbPager(page);
}
function parentsList(){return `<section class="admin-card mb-directory"><div class="toolbar mb-section-head"><h2>Master orang tua / wali</h2><button class="btn btn-primary btn-sm" data-act="add-parent">${ico('plus')} Tambah wali</button></div><div class="mb-directory-filter">${mbSearchBox('mb-parent-search',mbParentSearch,'Cari nama, HP, email atau kode')}</div><div id="mb-parent-list">${mbParentRows()}</div></section>`}
function adminPanel(){return header()+`<main class="admin-shell"><div class="admin-head"><div><p class="eyebrow">Administrator</p><h1>Admin MisiBaik</h1></div>${adminTab==='evaluation'?'':`<button class="btn btn-secondary btn-sm mb-refresh" aria-label="Muat ulang data admin" data-act="admin-refresh">${ico('refresh')} <span>Muat ulang</span></button>`}</div>${adminTabs()}${adminTab==='dashboard'?adminDashboard()+p3DashboardPrograms()+`<section class="admin-card mb-block"><h2>Monitoring program</h2><p>Lihat pencapaian jurnal dan evaluasi akhir siswa.</p><button class="btn btn-primary" data-act="mb-admin">Lihat monitoring ${ico('arrow')}</button></section>`:adminTab==='evaluation'?mbAdminPanel():adminTab==='more'?adminMorePanel():adminTab==='programs'?programsPanel():adminTab==='catalog'?catalogPanel():adminTab==='kids'?`<section class="admin-card mb-directory"><div class="toolbar mb-section-head"><h2>Daftar siswa</h2></div><div class="filters mb-directory-filter"><div class="input-wrap"><span class="leading">${ico('search')}</span><input type="search" id="search" aria-label="Cari nama atau username" placeholder="Cari nama atau username" value="${esc(filters.search)}"></div><select id="kidSchoolFilter" aria-label="Filter sekolah">${schoolOptions(kidSchoolFilter,{all:true})}</select><select id="statusFilter"><option value="all" ${filters.status==='all'?'selected':''}>Semua status</option><option value="pending" ${filters.status==='pending'?'selected':''}>Menunggu</option><option value="active" ${filters.status==='active'?'selected':''}>Aktif</option><option value="rejected" ${filters.status==='rejected'?'selected':''}>Ditolak</option></select></div><div id="kidTable">${kidTable()}</div></section>`:parentsList()}<p class="hint" style="margin-top:14px">Fase 6.2.3 · Jurnal, reward, evaluasi dan raport PDF.</p></main>`+footer()}
function pwaProgramList(){return (data.programs||[]).map((p,i)=>`<button class="pwa-program" data-act="student-program" data-id="${esc(p.id)}"><span class="pwa-program-symbol tone-${i%3}">${ico(p.icon)}</span><span class="pwa-program-text"><b>${esc(p.name)}</b><small>${esc(p3Period(p))} · ${p.weekend?'Senin–Jumat':'Setiap hari'}</small></span><span class="pwa-chevron">${ico('chevron')}</span></button>`).join('')||note('Belum ada program aktif.')}
function pwaPrograms(){return header()+`<main class="j-shell pwa-home"><div class="pwa-page-title"><div><p class="eyebrow">MisiBaik</p><h1>Pilih program</h1><p>Pilih jurnal kegiatanmu hari ini.</p></div><button class="sound-toggle" data-act="student-refresh" aria-label="Muat ulang program">${ico('refresh')}</button></div><div class="pwa-program-list">${pwaProgramList()}</div></main>`+footer()}
function studentHome(){
 const k=session.kid,w=p5Wallet,first=(data.programs||[])[0];
 return header()+`<main class="j-shell pwa-home"><div class="pwa-greeting"><div><p>Assalamu’alaikum,</p><h1>${esc(k.name.split(' ')[0])}!</h1><span>${esc(k.school)}</span></div><img class="pwa-home-avatar" src="${avatar(k.gender)}" alt=""></div>
 <section class="pwa-balance"><div class="pwa-wallet-bg"></div><div><span class="pwa-wallet-label">${ico('star')} Saldo poin kamu</span><strong>${w?p5Num(w.balance):'—'} <small>poin</small></strong><p>Ayo kumpulkan kebaikan hari ini!</p></div><img src="assets/icon-192.png" alt="" class="pwa-wallet-emblem"></section>
 <section class="pwa-today"><div class="pwa-today-top"><span class="pwa-today-icon">${ico('calendar')}</span><div><small>${esc(j4Date(C.today()))}</small><h2>Jurnal hari ini</h2></div></div><p>${first?'Pilih program dan isi aktivitas baikmu.':'Belum ada program aktif.'}</p><button class="btn btn-primary block" data-act="pwa-journal">Buka jurnal ${ico('arrow')}</button></section>
 <div class="pwa-two"><button class="pwa-shortcut reward" data-act="p5-reward-open"><span>${ico('gift')}</span><b>Reward</b><small>Tukar poinmu</small>${ico('chevron')}</button><button class="pwa-shortcut quiz" data-act="pwa-quiz-reward"><span>${ico('game')}</span><b>Kuis Bintang</b><small>Belajar sambil bermain</small>${ico('chevron')}</button></div>
 <div class="pwa-section-heading"><h2>Programmu</h2><button class="link" data-act="student-refresh">Muat ulang ${ico('refresh')}</button></div><div class="pwa-program-list">${pwaProgramList()}</div>
 <div class="pwa-app-settings"><button data-act="pwa-install" class="link">${ico('plus')} Pasang aplikasi</button><span>·</span><span>MisiBaik</span></div></main>`+footer()
}
function pwaToHome(){if(view==='journal')return j4Guard(()=>{journalState=null;journalDirty=false;nav('welcome')});nav('welcome')}
function pwaToJournal(){if(view==='journal')return;nav('programs')}
function pwaParentGate(){if(view==='journal')return j4Guard(()=>{journalState=null;journalDirty=false;nav('welcome');openParentGate()});openParentGate()}
async function pwaInstall(){
 const status=await window.MisiBaikPWA.install();if(status==='accepted'||status==='dismissed')return;if(status==='installed'){toast('MisiBaik sudah dipasang.');return}
 const insecure=!window.MisiBaikPWA.secure();
 showModal(`<div class="pwa-install-help"><img src="assets/icon-192.png" alt="MisiBaik"><h3>Pasang MisiBaik di HP</h3><p>${insecure?'Instalasi PWA memerlukan HTTPS yang terpercaya atau localhost.':'Akses langsung dari ikon MisiBaik di layar utama.'}</p><div><b>Android (Chrome)</b><p>Ketuk menu ⋮ → Instal aplikasi / Tambahkan ke layar utama.</p></div><div><b>iPhone (Safari)</b><p>Ketuk Bagikan → Tambahkan ke Layar Utama.</p></div><button class="btn btn-primary block" data-act="close-modal">Mengerti</button></div>`);
}
let mbReportUrl='',mbPdfLoad=null,mbTemplate=null;
function mbClearReport(){if(mbReportUrl){URL.revokeObjectURL(mbReportUrl);mbReportUrl='';}}
function showModal(content,extraClass=''){
 mbClearReport();
 mukiExitConfirmation=false;
 const previous=mukiModalOpen?mukiModalReturn:document.activeElement;
 const old=$('#mukiModalLayer');if(old)old.remove();
 receiptSecret='';
 overlay.insertAdjacentHTML('beforeend',`<div id="mukiModalLayer" class="muki-layer"><section id="mukiModal" class="modal ${esc(extraClass)}" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="mukiModalTitle">${content}</section></div>`);
 const d=$('#mukiModal'),heading=d.querySelector?.('h3,h2');if(heading)heading.id='mukiModalTitle';else d.setAttribute('aria-label','Dialog MisiBaik');
 mukiModalOpen=true;mukiModalReturn=previous;mukiViewport();mukiFocus(d);mukiSyncAccess();return d;
}
function closeModal(restore=true){
 mbClearReport();mbTemplate=null;
 receiptSecret='';const prior=mukiModalReturn;const layer=$('#mukiModalLayer');if(layer)layer.remove();
 mukiModalOpen=false;mukiExitConfirmation=false;mukiModalReturn=null;mukiSyncAccess();if(restore&&prior?.isConnected)mukiFocus(prior);
}
function closeDrawer(){closeModal(false);receiptSecret='';currentDrawer=null;overlay.innerHTML='';mukiSyncAccess()}
function openDrawer(id){const k=data.kids.find(x=>x.id===id);if(!k)return;const matched=data.parents.find(p=>p.code===k.parentCode);mbListPages.mapping=1;currentDrawer={id,parents:[...k.parentIds],school:k.school,verified:k.relationVerified,mapSearch:''};if(!currentDrawer.parents.length&&matched){currentDrawer.parents=[matched.id];currentDrawer.verified=false}renderDrawer()}
function showReceipt(r,reset=false){closeDrawer();render(false);
 const k=r.kid,secret=r.pin;
 const deliveries=r.guardians.map(p=>delivery_(p,'MisiBaik — '+(reset?'Reset PIN siswa':'Akun siswa aktif'),`Assalamu’alaikum ${p.name},\n\nAkun MisiBaik ${k.name} ${reset?'memiliki PIN baru':'telah aktif'}.\nUsername: ${k.username}\nPIN: [tempel PIN dari konfirmasi admin]\n\nMohon simpan akses secara pribadi.`)).join('');
 const d=showModal(`<div class="success-round">${ico('check')}</div><h3>${reset?'PIN siswa berhasil direset':'Akun Kids aktif'}</h3><p>PIN dibuat oleh server dan hanya ditampilkan kali ini.</p><div class="credential"><div class="row"><div><div class="label">Username</div><div class="value">${esc(k.username)}</div></div></div><div class="row"><div><div class="label">PIN</div><div class="value">${esc(secret)}</div></div><button class="btn btn-light btn-sm" data-act="copy-secret">${ico('copy')} Salin PIN</button></div></div><h4>Kirim akses kepada wali</h4><div class="delivery-list">${deliveries}</div><p class="delivery-help">Salin PIN, buka WhatsApp atau email, lalu tempel PIN sendiri. PIN tidak disertakan dalam URL.</p><button class="btn btn-primary block" data-act="close-modal">Selesai</button>`);d.classList.add('delivery-modal');receiptSecret=secret;sfx('star')
}
function delivery_(p,subject,msg){const phone=String(p.phone||'').replace(/\D/g,''),mail=String(p.email||''),wa='https://wa.me/'+phone+'?text='+encodeURIComponent(msg),em='mailto:'+encodeURIComponent(mail).replace(/%40/g,'@')+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg);
 return `<div class="delivery-card"><strong>${esc(p.name)}</strong><div class="meta">${esc(p.phone)} · ${esc(mail)}</div><div class="delivery-channel"><a class="btn btn-whatsapp" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">${ico('chat')} WhatsApp</a><a class="btn btn-secondary" href="${esc(em)}" target="_blank" rel="noopener noreferrer">${ico('mail')} Email</a></div></div>`;
}
function showActivation(r){render(false);const p=r.guardian,d=showModal(`<h3>Kode aktivasi PIN wali</h3><p>Serahkan secara privat. Kode berlaku 15 menit dan hanya sekali pakai.</p><div class="credential"><div class="row"><div><div class="label">Kode aktivasi</div><div class="value">${esc(r.code)}</div></div><button class="btn btn-light" data-act="copy-secret">${ico('copy')} Salin kode</button></div></div><div class="delivery-list">${delivery_(p,'MisiBaik — Aktivasi PIN wali',`Assalamu’alaikum ${p.name},\nBuka Ruang Orang Tua di akun anak. Kode aktivasi: [tempel kode]. Buat PIN pribadi yang tidak diketahui anak.`)}</div><p class="hint">Salin kode ke draf secara manual. Jangan berikan kode kepada anak.</p><button class="btn btn-primary block" data-act="close-modal">Selesai</button>`);d.classList.add('delivery-modal');receiptSecret=r.code;sfx('star')}
function confirm_(title,body,act,id,label){showModal(`<h3>${esc(title)}</h3><p>${esc(body)}</p><div class="actions"><button class="btn btn-secondary" data-act="close-modal">Batal</button><button class="btn btn-primary" data-act="${act}" data-id="${esc(id)}">${esc(label)}</button></div>`)}
async function adminRefresh(){const programId=adminTab==='catalog'?catalogProgramId:'';
 const r=await request('adminState',payload(programId?{programId}:{}),{protected:true});
 if(r){applyAdmin(r.state);if(programId){catalogState=r.catalog||null;catalogProgramId=r.catalog?programId:'';}render(false);toast('Data berhasil dimuat.')}
}
async function studentRefresh(openGate=false){
 journalSnapshots.clear();walletAt=0;
 const selected=openGate?$('#gateParent')?.value||'':'';
 const r=await request('studentContext',payload(),{protected:true,error:openGate?e=>{const err=$('#gateError');if(err)err.innerHTML=note(e.message,'error');else toast(e.message)}:undefined});
 if(r){applyStudent(r);render(false);if(openGate)openParentGate(selected);else toast('Data telah dimuat ulang.')}
}
function openParentGate(id=''){
 if(!session||session.role!=='kids'||parentAccess)return;
 const list=data.parents||[],refresh=`<button class="gate-refresh" type="button" data-act="p-gate-refresh">${ico('refresh')} Perbarui data wali</button><p class="gate-refresh-copy">Jika mapping atau PIN baru diubah admin, perbarui data terlebih dahulu.</p>`;
 if(!list.length){showModal(`<button class="gate-close" data-act="close-modal" aria-label="Tutup" type="button">${ico('x')}</button><div class="gate-head"><div class="gate-icon">${ico('lock')}</div><h3>Belum ada wali terhubung</h3><p>Hubungi admin untuk memastikan mapping telah terverifikasi.</p></div><div id="gateError" role="alert"></div>${refresh}<button class="btn btn-primary block" data-act="close-modal">Tutup</button>`,'parent-gate-modal');return}
 const p=list.find(x=>x.id===id)||list.find(x=>x.pinState==='active')||list[0],st=p.pinState;
 showModal(`<button class="gate-close" data-act="close-modal" aria-label="Tutup" type="button">${ico('x')}</button><div class="gate-head"><div class="gate-icon">${ico('lock')}</div><h3>${st==='activation'?'Aktivasi PIN orang tua':'Ruang orang tua'}</h3><p>${st==='activation'?'Gunakan kode aktivasi dari admin, kemudian buat PIN pribadi.':'Masukkan PIN pribadi wali, bukan PIN siswa.'}</p></div><div class="gate-kid">${ico('user')} Akun siswa: <b>${esc(session.kid.name)}</b></div><form id="parentGateForm" class="form" data-state="${esc(st)}" novalidate><div class="field"><label for="gateParent">Orang tua / wali</label><select id="gateParent" name="guardianId">${list.map(x=>`<option value="${esc(x.id)}" ${x.id===p.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div id="gateError" role="alert"></div>${st==='active'?gatePinField('gatePin','pin','PIN orang tua · 6 angka'):st==='activation'?gatePinField('gateActivation','code','Kode aktivasi · 6 angka')+gatePinField('gateNewPin','pin','PIN pribadi baru · 6 angka','new-password')+gatePinField('gateConfirmPin','confirm','Konfirmasi PIN','new-password'):note('PIN wali belum aktif. Hubungi admin untuk mendapatkan kode aktivasi.','warning')}<div class="gate-actions ${st==='inactive'?'single':''}"><button class="btn btn-secondary" type="button" data-act="close-modal">Batal</button>${['active','activation'].includes(st)?`<button class="btn btn-primary" type="submit">${ico('lock')} ${st==='active'?'Masuk wali':'Aktifkan PIN'}</button>`:''}</div></form>${refresh}`,'parent-gate-modal')
}
async function parentEnter(f){
 const v=Object.fromEntries(new FormData(f)),st=f.dataset.state,action=st==='activation'?'parentActivate':'parentEnter',err=$('#gateError');
 if(err)err.innerHTML='';if(!['active','activation'].includes(st))return;
 if(!/^\d{6}$/.test(v.pin||'')||st==='activation'&&(!/^\d{6}$/.test(v.code||'')||v.pin!==v.confirm)){if(err)err.innerHTML=note('Masukkan 6 angka pada setiap PIN/kode dan pastikan konfirmasi PIN sama.','error');return}
 const r=await request(action,payload(v),{protected:true,error:e=>{if(err)err.innerHTML=note(e.message,'error')}});if(!r)return;
 data.parents=(data.parents||[]).map(x=>x.id===v.guardianId?{...x,...r.guardian,pinState:'active'}:x);
 parentAccess={token:r.parentToken,guardian:r.guardian,inbox:r.inbox};guardianIdle=r.idleMinutes;guardianDeadline=Date.now()+30*60000;sfx('star');nav('parent');j4GuardianTimer()
}
async function parentReturn(timeout=false){if(!parentAccess)return;const token=parentAccess.token;p5ParentClear();parentAccess=null;clearTimeout(guardianTimer);closeModal();nav('welcome');await request('parentExit',payload({parentToken:token}),{error:()=>{}});if(timeout)toast('Sesi orang tua berakhir.')}
async function guardianSave(f){const v=Object.fromEntries(new FormData(f)),from=f.dataset.fromDrawer==='1',id=f.dataset.parentId||'';const r=await request('saveGuardian',payload({...v,id}),{protected:true,error:e=>formErrors(f,e)});if(!r)return;applyAdmin(r.state);closeModal();if(from&&currentDrawer){if(!id&&!currentDrawer.parents.includes(r.parent.id))currentDrawer.parents.push(r.parent.id);currentDrawer.verified=false;renderDrawer()}else render(false);toast('Data wali tersimpan.');sfx('tring')}
async function mappingSave(approve){captureDrawer();const q=currentDrawer;if(!q)return;const args={kidId:q.id,parentIds:q.parents,verified:q.verified,school:q.school};const r=await request(approve?'approveStudent':'saveMapping',payload(args),{protected:true,error:e=>reviewError(e.message)});if(!r)return;applyAdmin(r.state);if(approve)showReceipt(r.receipt);else{render(false);renderDrawer();toast('Draf mapping tersimpan.');sfx('tring')}}
async function perform(action,id){const r=await request(action,payload({id,kidId:id}),{protected:true});if(!r)return;applyAdmin(r.state);if(action==='resetStudentPin')showReceipt(r.receipt,true);else if(action==='issueGuardianActivation')showActivation(r.activation)}
async function copyText(t){if(!t)return;try{await navigator.clipboard.writeText(t);toast('Disalin.')}catch{const e=document.createElement('textarea');e.value=t;($('#mukiModal')||document.body).appendChild(e);e.select();try{if(document.execCommand('copy'))toast('Disalin.');else toast('Salin secara manual.')}finally{e.remove()}}}
async function handleForm(f){if(!f||busy)return;
 if(f.id==='jSessionForm'){j4SessionSave(f);return}
 if(f.id==='programForm'){await saveProgramForm(f);return}
 if(f.id==='catalogItemForm'){await saveCatalogForm(f);return}
 if(f.id==='loginForm'){await loginWith(f);return}
 if(f.id==='identityForm'){captureIdentity();const e=validateStep1();if(Object.keys(e).length){setErrors(f,e);return}nav('reg2');return}
 if(f.id==='mappingForm'){captureMapping();if(!draft.guardianConsent){setErrors(f,{consent:'Persetujuan orang tua/wali wajib.'});return}
  const r=await request('register',{...draft},{error:e=>{const ks=Object.keys(e.errors||{});if(ks.some(x=>['name','gender','birth','school','email','phone','username'].includes(x))){nav('reg1');formErrors($('#identityForm'),e)}else formErrors(f,e)}});if(!r)return;data.kids=[r.kid];registeredId=r.kid.id;draft=blankDraft();nav('registered');sfx('star');return}
 if(f.id==='newParentForm'){await guardianSave(f);return}
 if(f.id==='parentGateForm'){await parentEnter(f);return}
 if(f.id==='rejectForm'){const reason=f.elements.namedItem('reason').value,q=currentDrawer;if(!q)return;const r=await request('rejectStudent',payload({kidId:q.id,reason}),{protected:true,error:e=>formErrors(f,e)});if(r){applyAdmin(r.state);closeDrawer();render(false);toast('Pendaftaran ditolak.')}return}
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,id=b.dataset.id;if(busy){e.preventDefault();return}e.preventDefault();
 if(session||view!=='login'||['register','admin-login'].includes(a))armBackGuard();
 switch(a){
 case 'toggle-sound':soundEnabled=!soundEnabled;b.innerHTML=ico(soundEnabled?'volume':'volumeoff');b.setAttribute('aria-pressed',String(soundEnabled));b.classList.toggle('muted',!soundEnabled);break;
 case 'kids-login':data.kids=[];draft=blankDraft();registeredId=null;authKind='kids';nav('login');break;
 case 'admin-login':authKind='admin';nav('login');break;
 case 'register':await openRegistration();break;
 case 'reg-back':captureMapping();nav('reg1');break;
 case 'submit-form':await handleForm(b.closest('form'));break;
 case 'suggest':captureIdentity();draft.username=suggest(draft.name);draft.manualUsername=false;$('#kidUsername').value=draft.username;updateAvailability();break;
 case 'toggle-pin':{const x=document.getElementById(b.dataset.target);x.type=x.type==='password'?'text':'password';b.innerHTML=ico(x.type==='password'?'eye':'eyeoff');break}
 case 'logout':confirmLogout();break;
 case 'logout-confirm':closeModal();await logout();break;
 case 'registration-exit-confirm':closeModal();draft=blankDraft();authKind='kids';nav('login');break;
 case 'admin-tab':if(b.dataset.tab==='evaluation'){await mbOpenAdmin(mbAdmin?.programId||'');break;}if(session?.role==='admin'&&['dashboard','kids','parents','programs','catalog','more'].includes(b.dataset.tab)){const changed=adminTab!==b.dataset.tab;adminTab=b.dataset.tab;closeDrawer();render();if(changed){sfx('tick');pwaShowNav('admin',adminTab==='more'?'Membuka menu lainnya':'Membuka menu admin');}}break;
 case 'admin-kpi':if(id==='parents'){adminTab='parents';mbParentSearch='';mbListPages.parents=1;}else{adminTab='kids';filters={search:'',status:id};kidSchoolFilter='all';mbListPages.kids=1;}render(false);pwaShowNav('admin','Membuka data akun');break;
 case 'mb-list-page':{const key=b.dataset.list;if(key==='mapping')captureDrawer();mbListPages[key]=Number(id)||1;if(key==='programs'){render(false);document.querySelector('.record-programs')?.scrollIntoView?.({block:'start'});}else if(['voucherActive','voucherHistory'].includes(key)){render(false);document.getElementById('mb-'+key)?.scrollIntoView?.({block:'start'});}else mbUpdateList(key,true);sfx('tick');break;}
 case 'admin-refresh':if(adminTab==='evaluation')await mbOpenAdmin(mbAdmin?.programId||'');else await adminRefresh();break;
 case 'catalog-program-list':adminTab='programs';render(false);pwaShowNav('admin','Membuka program');break;
 case 'program-new':openProgramForm();break;
 case 'program-edit':openProgramForm(id);break;
 case 'mb-template-open':await mbOpenTemplate(id);break;
 case 'mb-template-add':mbTemplateChange('add');break;
 case 'mb-template-up':mbTemplateChange('up',id);break;
 case 'mb-template-down':mbTemplateChange('down',id);break;
 case 'mb-template-remove':mbTemplateChange('remove',id);break;
 case 'mb-template-default':mbTemplateChange('default');break;
 case 'mb-template-save':await mbSaveTemplate();break;
 case 'catalog-open':await loadCatalog(id);break;
 case 'cat-new':openCatalogItem('category');break;
 case 'cat-edit':openCatalogItem('category',id);break;
 case 'sub-new':openCatalogItem('subcategory','',id);break;
 case 'sub-edit':openCatalogItem('subcategory',id);break;
 case 'task-new':openCatalogItem('task','',id);break;
 case 'task-edit':openCatalogItem('task',id);break;
 case 'catalog-revise':confirm_('Buat draf revisi?','Katalog terbit tetap tersedia. Salinan draf dapat diubah tanpa mengubah versi sebelumnya.','catalog-revise-confirm',id,'Buat draf');break;
 case 'catalog-revise-confirm':closeModal();await p3Mutation('catalogRevise',id);break;
 case 'program-publish':confirm_('Publikasikan program?','Program tersedia untuk siswa sekolah yang ditentukan. Pastikan lembar evaluasi sudah sesuai (default digunakan jika belum disesuaikan). Perubahan katalog berikutnya memerlukan versi draf baru.','program-publish-confirm',id,'Publikasikan');break;
 case 'program-publish-confirm':closeModal();await p3Mutation('programPublish',id);break;
 case 'program-close':confirm_('Tutup program?','Program tidak lagi muncul pada daftar siswa. Riwayat katalog tetap disimpan. Penutupan tidak dapat dibatalkan melalui menu ini.','program-close-confirm',id,'Tutup program');break;
 case 'program-close-confirm':closeModal();await p3Mutation('programClose',id);break;
 case 'pwa-install':await pwaInstall();break;
 case 'pwa-home':await pwaToHome();break;
 case 'pwa-journal':pwaToJournal();break;
 case 'pwa-parent':await pwaParentGate();break;
 case 'pwa-quiz-reward':await p5RewardOpen();document.querySelector('.p5-reward-card [data-id=quiz]')?.closest('.p5-reward-card')?.scrollIntoView({block:'start',behavior:'smooth'});break;
 case 'student-program':await j4Open(id);break;
 case 'j-sub':if(journalExpanded.has(id))journalExpanded.delete(id);else journalExpanded.add(id);render(false);break;
 case 'j-day':if(journalState.journal.date!==id)await j4Guard(()=>j4Open(journalState.program.id,id));break;
 case 'j-month':await j4MonthMove(Number(id));break;
 case 'j-home':await j4Guard(()=>{journalState=null;journalDirty=false;nav('programs')});break;
 case 'j-reload':await j4Guard(()=>j4Open(journalState.program.id,journalState.journal.date,true));break;
 case 'j-parent':await j4Guard(()=>{journalState=null;journalDirty=false;nav('welcome');openParentGate()});break;
 case 'j-discard':{const fn=journalPending;journalPending=null;closeModal();if(fn)await fn();break}
 case 'j-check':j4Toggle(id,b);break;
 case 'j-holiday':j4Holiday();break;
 case 'j-holiday-confirm':j4HolidayConfirm();break;
 case 'j-session-add':j4SessionForm(id);break;
 case 'j-session-edit':j4SessionForm(id,Number(b.dataset.index));break;
 case 'j-session-delete':j4SessionDelete(id,Number(b.dataset.index));break;
 case 'j-save':await j4Save(false);break;
 case 'j-submit':confirm_('Kirim jurnal ke orang tua?','Setelah dikirim, jurnal tidak dapat diubah. Poin baru diberikan setelah verifikasi orang tua.','j-submit-confirm','','Ya, submit');break;
 case 'j-submit-confirm':await j4Save(true);break;
 case 'p-inbox-refresh':await j4ParentRead();break;
 case 'p-journal':await j4ParentRead(id);break;
 case 'mb-dashboard':await p5GuardReview(()=>mbOpenDash(id||mbDash?.programId||''));break;
 case 'mb-evaluations':await p5GuardReview(()=>mbOpenEvals());break;
 case 'mb-report-parent':await mbOpenReport(true,id);break;
 case 'mb-report-admin':await mbOpenReport(false,id);break;
 case 'mb-eval-open':await p5GuardReview(()=>mbOpenEval(id));break;
 case 'mb-rate':if(mbEval?.editable){const a=mbEval.aspects.find(a=>a.id===id);if(a){a.rating=Number(b.dataset.val);mbDirty=true;sfx('tick');render(false)}}break;
 case 'mb-eval-save':await mbSaveEval(false);break;
 case 'mb-eval-confirm':confirm_('Submit evaluasi?','Setelah dikirim, evaluasi tidak dapat diubah.','mb-eval-submit','','Ya, submit');break;
 case 'mb-eval-submit':await mbSaveEval(true);break;
 case 'mb-admin':await mbOpenAdmin(id||mbAdmin?.programId||'');break;
 case 'mb-admin-detail':await mbAdminDetail(id);break;
 case 'p5-parent-home':await p5GuardReview(()=>{p5Review=null;p5ReviewDirty=false;nav('parent')});break;
 case 'p5-parent-vouchers':await p5GuardReview(()=>p5RewardOpen(true));break;
 case 'p5-discard':{const fn=p5Pending;p5Pending=null;p5ReviewDirty=false;mbDirty=false;closeModal();if(fn)await fn();break}
 case 'p5-decision':p5ReviewDecision(id,b.dataset.val);break;
 case 'p5-approve-sub':p5ApproveSub(id);break;
 case 'p5-approve-all':p5ApproveSub();break;
 case 'p5-review-save':await p5ReviewSave(false);break;
 case 'p5-verify-open':confirm_('Submit verifikasi?','Seluruh keputusan akan dikunci. Poin dihitung dari kegiatan yang sesuai dan bobot katalog.','p5-verify-confirm','','Ya, submit verifikasi');break;
 case 'p5-verify-confirm':await p5ReviewSave(true);break;
 case 'p5-reward-open':if(view==='journal')await j4Guard(()=>p5RewardOpen());else await p5RewardOpen();break;
 case 'p5-reward-refresh':await p5RewardOpen(false,true);break;
 case 'p5-reward-back':nav('welcome');break;
 case 'p5-reward-parent':openParentGate();break;
 case 'p5-redeem-open':p5RedeemOpen(id,Number(b.dataset.index));break;
 case 'p5-redeem-cancel':if(!p5RedeemIntent?.sent)p5RedeemIntent=null;closeModal();break;
 case 'p5-redeem-confirm':await p5RedeemConfirm();break;
 case 'p5-reward-resume':await p5RewardResume(id);break;
 case 'p5-voucher-open':confirm_(b.dataset.val==='CANCELLED'?'Batalkan voucher?':'Voucher telah digunakan? ',b.dataset.val==='CANCELLED'?'Poin akan dikembalikan jika voucher belum digunakan.':'Pastikan reward sudah diberikan kepada anak.','p5-voucher-'+b.dataset.val,id,b.dataset.val==='CANCELLED'?'Ya, batalkan':'Ya, sudah digunakan');break;
 case 'p5-voucher-USED':await p5ResolveVoucher(id,'USED');break;
 case 'p5-voucher-CANCELLED':await p5ResolveVoucher(id,'CANCELLED');break;
 case 'p5-quiz-open':await p5QuizOpen(id);break;
 case 'p5-quiz-topic':if(P5_TOPICS[id]){p5QuizTopic=id;render(false)}break;
 case 'p5-quiz-start':await p5QuizStart();break;
 case 'p5-quiz-pick':if(p5Quiz?.status==='PLAYING'){p5QuizPicks[p5QuizIndex]=Number(b.dataset.index);sfx('tick');render(false)}break;
 case 'p5-quiz-prev':if(p5QuizIndex>0){p5QuizIndex--;render(true)}break;
 case 'p5-quiz-next':if(Number.isInteger(p5QuizPicks[p5QuizIndex])&&p5QuizIndex<p5Quiz.total-1){p5QuizIndex++;sfx('tick');render(true)}break;
 case 'p5-quiz-finish':await p5QuizFinish();break;
 case 'p5-quiz-back':p5QuizBack();break;
 case 'p5-quiz-back-confirm':closeModal();p5Quiz=null;p5QuizPicks=[];nav('reward');break;
 case 'student-refresh':await studentRefresh();break;
 case 'review':openDrawer(id);break;
 case 'close-drawer':closeDrawer();break;
 case 'close-modal':closeModal();break;
 case 'add-parent':openParentModal(false);break;
 case 'add-parent-drawer':openParentModal(true);break;
 case 'edit-parent':openParentModal(false,id);break;
 case 'edit-parent-drawer':openParentModal(true,id);break;
 case 'save-mapping':await mappingSave(false);break;
 case 'approve':captureDrawer();if(!currentDrawer?.verified||!currentDrawer.parents.length){reviewError('Pilih wali dan centang verifikasi.');break}confirm_('Setujui akun siswa?','Server akan membuat PIN siswa dan mengaktifkan akun. PIN hanya muncul satu kali.','approve-confirm',currentDrawer.id,'Setujui');break;
 case 'approve-confirm':closeModal();await mappingSave(true);break;
 case 'reject-open':showModal(`<h3>Tolak pendaftaran?</h3><form id="rejectForm" class="form"><div class="form-error-summary" role="alert"></div><div class="field"><label>Alasan penolakan</label><textarea name="reason" rows="3" maxlength="300" required></textarea></div><div class="actions"><button type="button" class="btn btn-secondary" data-act="close-modal">Batal</button><button type="button" class="btn btn-danger" data-act="submit-form">Tolak</button></div></form>`);break;
 case 'ad-school-save':captureDrawer();{const r=await request('editSchool',payload({kidId:currentDrawer.id,school:currentDrawer.school}),{protected:true,error:e=>reviewError(e.message)});if(r){applyAdmin(r.state);render(false);renderDrawer();toast('Sekolah diperbarui.')}}break;
 case 'ad-kid-reset':confirm_('Reset PIN siswa?','PIN lama dan sesi aktif dibatalkan. PIN baru hanya ditampilkan sekali.','reset-confirm',id,'Reset PIN');break;
 case 'reset-confirm':await perform('resetStudentPin',id);break;
 case 'admin-parent-activation':confirm_('Siapkan / reset PIN wali?','Kode aktivasi berlaku 15 menit. PIN wali lama (jika ada) langsung dinonaktifkan; wali membuat PIN baru secara pribadi.','activation-confirm',id,'Buat kode');break;
 case 'activation-confirm':await perform('issueGuardianActivation',id);break;
 case 'copy-code':await copyText(data.parents.find(x=>x.id===id)?.code);break;
 case 'copy-secret':await copyText(receiptSecret);break;
 case 'copy-username':await copyText(data.kids.find(x=>x.id===id)?.username);break;
 case 'p-open':openParentGate();break;
 case 'p-gate-refresh':await studentRefresh(true);break;
 case 'parent-return':await p5GuardReview(()=>parentReturn());break;
 }
});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='kidName'){draft.name=t.value;if(!draft.manualUsername){draft.username=suggest(t.value);$('#kidUsername').value=draft.username;updateAvailability()}}if(t.id==='kidUsername'){draft.manualUsername=true;draft.username=t.value.toLowerCase();t.value=draft.username;updateAvailability()}if(t.id==='search'){filters.search=t.value;mbListPages.kids=1;mbUpdateList('kids')}if(t.id==='mb-parent-search'){mbParentSearch=t.value;mbListPages.parents=1;mbUpdateList('parents')}if(t.id==='mb-monitor-search'){mbMonitorSearch=t.value;mbListPages.monitor=1;mbUpdateList('monitor')}if(t.id==='mb-map-search'&&currentDrawer){captureDrawer();currentDrawer.mapSearch=t.value;mbListPages.mapping=1;mbUpdateList('mapping')}if(t.id==='loginPin'&&authKind==='kids'||t.classList.contains('gate-pin-input')){t.value=t.value.replace(/\D/g,'').slice(0,6);sfx('pin')}});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='mb-monitor-status'){mbMonitorStatus=t.value;mbListPages.monitor=1;mbUpdateList('monitor');return}if(t.id==='mb-journal-status'){mbJournalStatus=t.value;mbListPages.journals=1;mbUpdateList('journals');return}if(t.id==='programFilter'){programFilter=t.value;mbListPages.programs=1;render(false);return}
 if(t.id==='catalogProgram'){await loadCatalog(t.value);return}
 if(t.id==='catalogVersion'){await loadCatalog(catalogProgramId,t.value);return}
 if(t.id==='p3-inputType'){$('#p3-target-fields').hidden=t.value==='CHECK';return}
 if(t.id==='p3-targetMode'){$('#p3-target-minutes').hidden=t.value==='GRADE';return}
 if(t.name==='mapping'){$('#codeWrap').hidden=t.value!=='code';captureMapping()}if(t.id==='statusFilter'||t.id==='kidSchoolFilter'){if(t.id==='statusFilter')filters.status=t.value;else kidSchoolFilter=t.value;mbListPages.kids=1;mbUpdateList('kids')}if(t.name==='parentMap'&&currentDrawer){const ver=$('#verifyRelation');if(ver)ver.checked=false;captureDrawer()}if(t.id==='verifyRelation'||t.id==='adminKidSchool')captureDrawer();if(t.id==='gateParent')openParentGate(t.value)});
document.addEventListener('submit',e=>{if(e.target.matches('form')){e.preventDefault();handleForm(e.target)}});
document.addEventListener('keydown',e=>{
 if(busy&&(e.key==='Escape'||mukiLoaderVisible&&e.key==='Tab')){e.preventDefault();return}
 if(mukiModalOpen&&e.key==='Escape'){e.preventDefault();closeModal();return}
 if(mukiModalOpen&&e.key==='Tab'){
  const modal=$('#mukiModal'),targets=Array.from(modal?.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')||[]).filter(el=>!el.hidden&&el.tabIndex!==-1&&el.getClientRects().length);
  const first=targets[0],last=targets[targets.length-1];
  if(!first){e.preventDefault();mukiFocus(modal);return}
  if(e.shiftKey&&(document.activeElement===first||document.activeElement===modal)){e.preventDefault();mukiFocus(last);return}
  if(!e.shiftKey&&document.activeElement===last){e.preventDefault();mukiFocus(first);return}
 }
 if(e.key==='Enter'&&e.target.closest('form')&&!e.target.matches('textarea,button,select,input[type=radio],input[type=checkbox]')){e.preventDefault();handleForm(e.target.closest('form'))}});
// Phase 3 UI — server data, all reads and writes via mukiRpc.
let catalogState=null,programFilter='ALL',catalogProgramId='';
const P3_LABEL={DRAFT:'Draf',ACTIVE:'Aktif',UPCOMING:'Akan datang',RUNNING:'Berjalan',ENDED:'Periode selesai',CLOSED:'Ditutup',PUBLISHED:'Publikasi'};
const P3_ICONS={calendar:'Kalender',moon:'Bulan',home:'Rumah',sun:'Matahari',heart:'Hati',book:'Buku',star:'Bintang',check:'Centang'};
const P3_COLORS={green:'Hijau',coral:'Jingga',purple:'Ungu',blue:'Biru',amber:'Kuning'};
function p3Status(p){const s=p.phase||p.status;return `<span class="status ${['RUNNING','ACTIVE','PUBLISHED'].includes(s)?'active':['DRAFT','UPCOMING'].includes(s)?'pending':'neutral'}"><span class="status-dot"></span>${esc(P3_LABEL[s]||s)}</span>`;}
function p3Period(p){return p.start?(p.start+(p.end?' – '+p.end:' · Berulang bulanan')):'Belum ditentukan';}
function p3Options(items,current){return items.map(([value,label])=>`<option value="${esc(value)}" ${value===current?'selected':''}>${esc(label)}</option>`).join('');}
function p3Button(label,act,id='',extra='',primary=false){return `<button type="button" class="btn ${primary?'btn-primary':'btn-secondary'} btn-sm" data-act="${act}" data-id="${esc(id)}" ${extra}>${label}</button>`;}
function programsPanel(){
 const all=data.programs||[],rows=all.filter(p=>programFilter==='ALL'||p.status===programFilter),page=mbPage('programs',rows),list=page.rows;
 return `<section class="admin-card"><div class="toolbar"><div><h2>Master Program</h2><p class="hint">Atur periode, aktivitas, dan lembar evaluasi setiap program.</p></div>${p3Button(ico('plus')+' Tambah program','program-new','','',true)}</div>
 <div class="p3-summary"><div><small>Total program</small><strong>${all.length}</strong></div><div><small>Aktif</small><strong>${all.filter(p=>p.status==='ACTIVE').length}</strong></div><div><small>Draf</small><strong>${all.filter(p=>p.status==='DRAFT').length}</strong></div><div><small>Ditutup</small><strong>${all.filter(p=>p.status==='CLOSED').length}</strong></div></div>
 <div class="p3-filter"><label for="programFilter">Status program</label><select id="programFilter">${p3Options([['ALL','Semua status'],['DRAFT','Draf'],['ACTIVE','Aktif'],['CLOSED','Ditutup']],programFilter)}</select></div>
 ${mbPageSummary(page)}<div class="table-wrap muki-records record-programs"><table class="grid-table p3-program-table"><thead><tr><th>Program</th><th>Periode & jadwal</th><th>Sekolah</th><th>Katalog</th><th>Status</th><th>Action</th></tr></thead><tbody>${list.map(p=>`<tr><td data-label="Program"><div class="p3-program-name"><span class="p3-symbol">${ico(p.icon)}</span><div><b>${esc(p.name)}</b><small>${p.periodType==='MONTHLY'?'Bulanan':'Periode tetap'}</small></div></div></td><td data-label="Periode & jadwal">${esc(p3Period(p))}<small class="meta">${p.weekend?'Senin–Jumat':'Setiap hari'}</small></td><td data-label="Sekolah">${esc(p.school)}</td><td data-label="Katalog">${p.version?'v'+p.version.number+' terbit':'Belum terbit'}${p.draft?`<small class="meta">Draf v${p.draft.number}</small>`:''}</td><td data-label="Status">${p3Status(p)}</td><td data-label="Action"><div class="p3-actions">${p.status!=='CLOSED'?p3Button('Ubah','program-edit',p.id):''}${p3Button('Katalog','catalog-open',p.id)}${p3Button('Lembar evaluasi','mb-template-open',p.id)}${p.status==='ACTIVE'?p3Button('Tutup','program-close',p.id):''}</div></td></tr>`).join('')||'<tr><td colspan="6" class="empty">Belum ada program pada status ini.</td></tr>'}</tbody></table></div>${mbPager(page)}
 </section>`;
}
function p3DashboardPrograms(){
 const list=data.programs||[];return `<section class="admin-card ad-card"><div class="ad-section-head"><div><h2>Program pembiasaan</h2><p>Ringkasan status program.</p></div>${p3Button('Kelola program '+ico('arrow'),'catalog-program-list')}</div><div class="p3-summary"><div><small>Berjalan</small><strong>${list.filter(p=>p.phase==='RUNNING').length}</strong></div><div><small>Akan datang</small><strong>${list.filter(p=>p.phase==='UPCOMING').length}</strong></div><div><small>Draf</small><strong>${list.filter(p=>p.status==='DRAFT').length}</strong></div><div><small>Periode selesai</small><strong>${list.filter(p=>p.phase==='ENDED'||p.status==='CLOSED').length}</strong></div></div></section>`;
}
function p3Field(label,name,body,extra=''){return `<div class="field ${extra}"><label for="p3-${name}">${label}</label>${body}</div>`;}
function p3Input(name,value,type='text',extra=''){return `<input id="p3-${name}" name="${name}" type="${type}" value="${esc(value)}" ${extra}>`;}
function p3Select(name,items,value,extra=''){return `<select id="p3-${name}" name="${name}" ${extra}>${p3Options(items,value)}</select>`;}
function p3FormActions(label='Simpan'){return `<div class="actions"><button type="button" class="btn btn-secondary" data-act="close-modal">Batal</button><button type="submit" class="btn btn-primary" data-act="submit-form">${label}</button></div>`;}
function openProgramForm(id=''){
 const p=(data.programs||[]).find(x=>x.id===id)||{name:'',desc:'',periodType:'FIXED',start:'',end:'',schoolId:'',weekend:true,icon:'calendar'},locked=!!p.hasJournals;
 const d=showModal(`<h3>${id?'Ubah program':'Tambah program'}</h3><form id="programForm" class="form" data-id="${esc(id)}"><div class="form-error-summary" role="alert"></div>
 ${p3Field('Nama program *','name',p3Input('name',p.name,'text','required maxlength="100"'))}
 ${p3Field('Deskripsi','desc',`<textarea id="p3-desc" name="desc" rows="3" maxlength="400">${esc(p.desc)}</textarea>`)}
 ${locked?note('Periode, jadwal dan sekolah tidak dapat diubah setelah jurnal tercatat.','warning'):''}
 <div class="p3-fields">${p3Field('Tipe periode *','periodType',p3Select('periodType',[['FIXED','Periode tetap'],['MONTHLY','Bulanan berulang']],p.periodType,locked?'disabled':''))}
 ${p3Field('Ikon','icon',p3Select('icon',Object.entries(P3_ICONS),p.icon))}
 ${p3Field('Tanggal mulai','start',p3Input('start',p.start,'date',locked?'disabled':''))}
 ${p3Field('Tanggal selesai','end',p3Input('end',p.end,'date',locked?'disabled':''))}
 ${p3Field('Sasaran sekolah','schoolId',p3Select('schoolId',[['','Semua sekolah'],...(data.schools||[]).map(s=>[s.id,s.name])],p.schoolId,locked?'disabled':''))}
 ${p3Field('Hari aktif','weekend',p3Select('weekend',[['true','Senin–Jumat (Sabtu & Minggu libur)'],['false','Setiap hari']],String(p.weekend),locked?'disabled':''))}</div>
 <p class="hint">Tanggal mulai wajib saat publikasi. Periode tetap memerlukan tanggal selesai; periode bulanan boleh berlanjut tanpa tanggal akhir.</p>
 ${!id?p3Field('Template katalog (opsional)','templateId',p3Select('templateId',[['','Mulai dari katalog kosong'],...(data.programs||[]).filter(x=>x.version).map(x=>[x.id,x.name+' · v'+x.version.number])],'')):''}
 ${p3FormActions(id?'Simpan perubahan':'Simpan program draf')}</form>`);
 d.classList.add('p3-modal');
}
async function saveProgramForm(f){
 const v=Object.fromEntries(new FormData(f)),id=f.dataset.id||'',p=(data.programs||[]).find(x=>x.id===id);
 if(p?.hasJournals){Object.assign(v,{periodType:p.periodType,start:p.start,end:p.end,schoolId:p.schoolId,weekend:String(p.weekend)});}
 const openCatalog=!id||adminTab==='catalog';
 const r=await request('programSave',payload({...v,id,weekend:v.weekend==='true',openCatalog}),{protected:true,error:e=>formErrors(f,e)});if(!r)return;
 data.programs=r.programs;closeModal();
 if(openCatalog&&r.catalog){catalogState=r.catalog;catalogProgramId=r.program.id;adminTab='catalog';}
 else if(openCatalog){catalogState=null;catalogProgramId='';adminTab='programs';}
 render(false);toast(id?'Program tersimpan.':'Program tersimpan. Atur aktivitas dan lembar evaluasi sebelum publikasi.');sfx('tring');
}
function catalogPanel(){
 const all=data.programs||[],q=catalogState,p=q?.program;
 const choose=`<div class="p3-catalog-select"><div><label for="catalogProgram">Program</label><select id="catalogProgram"><option value="">Pilih program</option>${p3Options(all.map(x=>[x.id,x.name]),catalogProgramId)}</select></div>${q?`<div><label for="catalogVersion">Versi katalog</label><select id="catalogVersion">${p3Options(q.versions.map(x=>[x.id,'v'+x.number+' · '+P3_LABEL[x.status]]),q.version.id)}</select></div>`:''}</div>`;
 if(!q)return `<section class="admin-card"><div class="toolbar"><h2>Kategori & Task</h2>${p3Button('Master program','catalog-program-list')}</div>${choose}<div class="p3-empty">Pilih program untuk melihat struktur kategori, subkategori dan task.</div></section>`;
 const editable=q.editable,preferred=q.version.id===p.catalogId,allowPublish=preferred&&p.status!=='CLOSED'&&(editable||p.status==='DRAFT'||!!p.pendingPublication),allowRevise=p.status!=='CLOSED'&&!p.draft&&!p.pendingPublication&&q.version.id===p.version?.id;
 return `<section class="admin-card"><div class="toolbar"><div><h2>Kategori & Task</h2><p class="hint">Kelola hirarki aktivitas dan bobot poin per program.</p></div>${p3Button('Master program','catalog-program-list')}</div>${choose}
 <div class="p3-catalog-head"><div><div class="p3-title">${esc(p.name)} ${p3Status(p)}</div><p class="hint">Versi ${q.version.number} · ${editable?'Dapat diedit':'Hanya baca'} ${p.version?'· Versi terbit v'+p.version.number:''}</p></div><div class="p3-actions">${p.status!=='CLOSED'?p3Button('Ubah program','program-edit',p.id):''}${p3Button('Lembar evaluasi','mb-template-open',p.id)}${allowRevise?p3Button(ico('copy')+' Buat draf revisi','catalog-revise',p.id):''}${allowPublish?p3Button(ico('check')+' Publikasikan','program-publish',p.id,'',true):''}</div></div>
 <div class="p3-summary"><div><small>Kategori</small><strong>${q.tree.filter(c=>c.active).length}</strong></div><div><small>Task aktif efektif</small><strong>${q.count}</strong></div><div class="${q.weight===100?'p3-good':'p3-warning'}"><small>Total bobot subkategori</small><strong>${q.weight}% / 100%</strong></div></div>
 ${q.issues.length?`<div class="p3-issues" role="status"><b>Validasi publikasi</b><ul>${q.issues.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:note('Katalog siap dipublikasikan. Total bobot aktif 100%.','success')}
 ${p.pendingPublication?note('Publikasi sebelumnya belum selesai. Pilih versi terbaru dan publikasikan kembali.','warning'):''}
 ${!editable&&p.status!=='CLOSED'&&!p.pendingPublication?note(p.draft?'Pilih versi draf untuk mengubah isi.':'Katalog terbit tidak bisa diubah. Buat draf revisi untuk menambah atau mengedit aktivitas.'):''}
 <div class="toolbar p3-tree-toolbar"><h3>Struktur aktivitas</h3>${editable?p3Button(ico('plus')+' Tambah kategori','cat-new','','',true):''}</div>
 ${q.tree.map(c=>catalogCategory(c,editable)).join('')||'<div class="p3-empty">Belum ada kategori. Tambahkan kategori pertama.</div>'}</section>`;
}
function p3StateLabel(active){return active?'':'<span class="p3-inactive">Nonaktif</span>';}
function catalogCategory(c,edit){return `<details class="p3-cat ${c.active?'':'p3-disabled'}" open><summary><span class="p3-symbol">${ico('book')}</span><span class="p3-grow"><small>KATEGORI · ${c.order}</small><b>${esc(c.name)}</b></span>${p3StateLabel(c.active)}<span class="p3-chevron">${ico('chevron')}</span></summary><div class="p3-cat-body"><div class="p3-section-actions"><span>${c.subcategories.length} subkategori</span><div class="p3-actions">${edit?p3Button('Ubah kategori','cat-edit',c.id)+p3Button(ico('plus')+' Tambah subkategori','sub-new',c.id,'',true):''}</div></div>${c.subcategories.map(s=>catalogSub(s,c,edit)).join('')||'<div class="p3-empty">Belum ada subkategori.</div>'}</div></details>`;}
function catalogSub(s,c,edit){return `<details class="p3-sub ${s.active?'':'p3-disabled'}" open><summary><span class="p3-symbol p3-color-${esc(s.color)}">${ico(s.icon)}</span><span class="p3-grow"><small>SUBKATEGORI · ${s.order}</small><b>${esc(s.name)}</b></span><span class="p3-weight">${s.weight}%</span>${p3StateLabel(s.active)}<span class="p3-chevron">${ico('chevron')}</span></summary><div class="p3-sub-body"><div class="p3-section-actions"><span>${s.tasks.length} task</span><div class="p3-actions">${edit?p3Button('Ubah subkategori','sub-edit',s.id)+p3Button(ico('plus')+' Tambah task','task-new',s.id,'',true):''}</div></div><div class="table-wrap muki-records record-tasks"><table class="grid-table p3-task-table"><thead><tr><th>Urut</th><th>Task</th><th>Tipe input</th><th>Bobot</th><th>Status</th>${edit?'<th>Action</th>':''}</tr></thead><tbody>${s.tasks.map(t=>`<tr class="${t.active?'':'p3-disabled'}"><td data-label="Urutan">${t.order}</td><td data-label="Task"><b>${esc(t.name)}</b></td><td data-label="Tipe input">${t.inputType==='CHECK'?'Checklist':t.targetMode==='GRADE'?'Durasi · sesuai kelas':'Durasi · '+t.targetMinutes+' menit'}</td><td data-label="Bobot">${t.weight}</td><td data-label="Status">${t.active?'<span class="status active">Aktif</span>':'<span class="status neutral">Nonaktif</span>'}</td>${edit?`<td data-label="Action">${p3Button('Ubah','task-edit',t.id)}</td>`:''}</tr>`).join('')||`<tr><td colspan="${edit?6:5}" class="empty">Belum ada task.</td></tr>`}</tbody></table></div></div></details>`;}
function findCatalogItem(kind,id){
 const q=catalogState;if(!q)return null;
 for(const c of q.tree){if(kind==='category'&&c.id===id)return {item:c,parent:q.version.id};for(const s of c.subcategories){if(kind==='subcategory'&&s.id===id)return {item:s,parent:c.id};for(const t of s.tasks)if(kind==='task'&&t.id===id)return {item:t,parent:s.id};}}return null;
}
function openCatalogItem(kind,id='',parent=''){
 const q=catalogState;if(!q?.editable)return;
 const found=id?findCatalogItem(kind,id):null;if(id&&!found)return;
 const item=found?.item||{name:'',weight:kind==='subcategory'?10:1,order:1,active:true,color:'green',icon:'book',inputType:'CHECK',targetMode:'FIXED',targetMinutes:10};const parentId=found?.parent||parent||q.version.id;
 const label={category:'kategori',subcategory:'subkategori',task:'task'}[kind];
 if(!id){const siblings=kind==='category'?q.tree:kind==='subcategory'?findCatalogItem('category',parentId)?.item.subcategories:findCatalogItem('subcategory',parentId)?.item.tasks;item.order=Math.max(0,...(siblings||[]).map(x=>x.order))+1;}
 const d=showModal(`<h3>${id?'Ubah ':'Tambah '}${label}</h3><p>${esc(q.program.name)} · Draf v${q.version.number}</p><form class="form" id="catalogItemForm" data-kind="${kind}" data-id="${esc(id)}" data-parent="${esc(parentId)}"><div class="form-error-summary" role="alert"></div>
 ${p3Field('Nama '+label+' *','name',p3Input('name',item.name,'text','required maxlength="120"'))}
 <div class="p3-fields">${p3Field('Urutan *','order',p3Input('order',item.order,'number','min="1" max="9999" required'))}
 ${kind!=='category'?p3Field(kind==='subcategory'?'Bobot subkategori (%) *':'Bobot relatif task *','weight',p3Input('weight',item.weight,'number','min="1" max="100" required')):''}
 ${kind==='subcategory'?p3Field('Warna','color',p3Select('color',Object.entries(P3_COLORS),item.color))+p3Field('Ikon','icon',p3Select('icon',Object.entries(P3_ICONS),item.icon)):''}
 ${p3Field('Status','active',p3Select('active',[['true','Aktif'],['false','Nonaktif']],String(item.active)))}</div>
 ${kind==='task'?`<div class="p3-fields">${p3Field('Tipe input','inputType',p3Select('inputType',[['CHECK','Checklist'],['DURATION','Durasi (menit)']],item.inputType))}</div><div id="p3-target-fields" class="p3-fields" ${item.inputType==='CHECK'?'hidden':''}>${p3Field('Mode target','targetMode',p3Select('targetMode',[['FIXED','Menit tetap'],['GRADE','Sesuai kelas']],item.targetMode==='GRADE'?'GRADE':'FIXED'))}<div id="p3-target-minutes" ${item.targetMode==='GRADE'?'hidden':''}>${p3Field('Target menit','targetMinutes',p3Input('targetMinutes',item.targetMinutes??10,'number','min="1" max="1440"'))}</div></div>`:''}
 ${kind==='subcategory'?'<p class="hint">Jumlah bobot semua subkategori aktif pada kategori aktif harus 100% saat publikasi.</p>':kind==='task'?'<p class="hint">Bobot task adalah bobot relatif di dalam subkategorinya. Target sesuai kelas akan diterapkan pada fase jurnal.</p>':''}
 ${p3FormActions()}</form>`);d.classList.add('p3-modal');
}
async function saveCatalogForm(f){
 const q=catalogState;if(!q?.editable)return;const v=Object.fromEntries(new FormData(f));
 const r=await request('catalogSave',payload({...v,active:v.active==='true',programId:q.program.id,versionId:q.version.id,kind:f.dataset.kind,id:f.dataset.id,parentId:f.dataset.parent}),{protected:true,error:e=>formErrors(f,e)});if(!r)return;
 catalogState=r.catalog;closeModal();render(false);toast('Item katalog tersimpan.');sfx('tring');
}
async function loadCatalog(id,vid=''){
 if(!id){catalogProgramId='';catalogState=null;adminTab='catalog';render(false);return}
 const r=await request('catalogGet',payload({programId:id,versionId:vid}),{protected:true});if(!r)return;
 catalogState=r.catalog;catalogProgramId=id;adminTab='catalog';closeDrawer();render(false);
}
async function p3Mutation(action,id){
 const q=catalogState;const r=await request(action,payload({programId:id,versionId:q?.version.id||''}),{protected:true});if(!r)return;
 if(r.programs)data.programs=r.programs;if(r.catalog){catalogState=r.catalog;catalogProgramId=id;adminTab='catalog';}
 else{catalogState=null;catalogProgramId='';adminTab='programs';}
 closeModal();render(false);sfx('star');toast(action==='programClose'?'Program ditutup.':action==='programPublish'?'Program berhasil dipublikasikan.':'Draf revisi berhasil dibuat.');
}
function p3StudentCards(){
 return (data.programs||[]).map(p=>`<button class="program-card" data-act="student-program" data-id="${esc(p.id)}"><div class="program-symbol">${ico(p.icon)}</div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="program-foot"><span class="program-chip">${p.weekend?'Senin–Jumat':'Setiap hari'}</span><small>${esc(P3_LABEL[p.phase]||'Aktif')}</small></div><div class="p3-card-date">${esc(p3Period(p))}</div><span class="p3-preview-link">Buka jurnal ${ico('arrow')}</span></button>`).join('');
}
// Phase 4: journal editor, calendar and parent inbox.
let journalState=null,journalDirty=false,journalExpanded=new Set(),journalPending=null,journalFlash='',guardianIdle=5,guardianDeadline=0;
const J4_STATUS={EMPTY:'Belum diisi',FUTURE:'Belum tiba',OUTSIDE:'Di luar program',HOLIDAY:'Libur',DRAFT:'Draf',SUBMITTED:'Menunggu verifikasi',VERIFIED:'Terverifikasi'};
function j4Date(d){return new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'))}
function j4Month(d){return new Intl.DateTimeFormat('id-ID',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'-01T00:00:00Z'))}
function j4Tasks(tree){return tree.flatMap(c=>c.subcategories.flatMap(s=>s.tasks))}
function j4Total(t){return t.sessions.reduce((n,s)=>n+s.minutes,0)}
function j4Done(t){return t.inputType==='CHECK'?t.checked:j4Total(t)>=t.targetMinutes}
function j4Activity(t){return t.checked||t.sessions.length>0}
function j4Badge(status){return '<span class="j4-chip j4-'+esc(status.toLowerCase())+'">'+esc(J4_STATUS[status]||status)+'</span>'}
function j4Task(t,edit){
 const done=j4Done(t),total=j4Total(t),flash=journalFlash===t.id?' j4-pop':'',decision=t.decision?p5DecisionLabel(t.decision):'';
 if(t.inputType==='CHECK')return `<button type="button" class="j4-task ${done?'j4-done':''}${flash}" data-act="j-check" data-id="${esc(t.id)}" aria-pressed="${t.checked}" ${edit?'':'disabled'}><span class="j4-check">${t.checked?ico('check'):''}</span><span class="j4-taskname">${esc(t.name)}</span>${decision|| (done?'<span class="j4-spark">✦</span>':'')}</button>`;
 return `<div class="j4-duration ${done?'j4-done':''}${flash}"><div class="j4-duration-head"><div><b>${esc(t.name)}</b><small>${total} / ${t.targetMinutes} menit</small>${decision}</div>${edit?`<button class="btn btn-secondary btn-sm" data-act="j-session-add" data-id="${esc(t.id)}">${ico('plus')} Tambah sesi</button>`:''}</div><div class="j4-progress"><i style="width:${Math.min(100,total/t.targetMinutes*100)}%"></i></div>${t.sessions.map((s,i)=>`<div class="j4-session"><span><b>${s.minutes} menit</b>${s.note?' · '+esc(s.note):''}</span>${edit?`<span class="j4-session-actions"><button class="btn btn-light btn-sm" data-act="j-session-edit" data-id="${esc(t.id)}" data-index="${i}">Ubah</button><button class="btn btn-light btn-sm" data-act="j-session-delete" data-id="${esc(t.id)}" data-index="${i}">Hapus</button></span>`:''}</div>`).join('')}</div>`;
}
function j4Tree(tree,edit,parent=false){
 return tree.map(c=>`<section class="j4-category"><h3>${esc(c.name)}</h3>${c.subcategories.map(s=>{const count=s.tasks.filter(j4Done).length,open=parent||journalExpanded.has(s.id);return `<section class="j4-sub"><button class="j4-sub-head" data-act="j-sub" data-id="${esc(s.id)}" aria-expanded="${open}" ${parent?'disabled':''}><span class="p3-symbol p3-color-${esc(s.color)}">${ico(s.icon)}</span><span class="j4-grow"><b>${esc(s.name)}</b><small>${count} dari ${s.tasks.length} aktivitas selesai</small></span><span class="j4-count">${count}/${s.tasks.length}</span>${parent?'':ico('chevron')}</button>${open?`<div class="j4-tasks">${s.tasks.map(t=>j4Task(t,edit)).join('')}</div>`:''}</section>`}).join('')}</section>`).join('');
}
function j4DisplayDay(d,j){return d.date!==j.date?d.status:j.holiday?'HOLIDAY':d.status==='HOLIDAY'&&!j.autoHoliday?'DRAFT':d.status}
function j4Calendar(q){
 const cal=q.calendar,j=q.journal,first=new Date(cal.month+'-01T00:00:00Z').getUTCDay(),pad=(first+6)%7;
 return `<section class="j-card j4-calendar"><div class="j4-cal-head"><button class="btn btn-secondary btn-sm" data-act="j-month" data-id="-1" aria-label="Bulan sebelumnya" ${cal.month<=cal.firstMonth?'disabled':''}>‹</button><h3>${esc(j4Month(cal.month))}</h3><button class="btn btn-secondary btn-sm" data-act="j-month" data-id="1" aria-label="Bulan berikutnya" ${cal.month>=cal.lastMonth?'disabled':''}>›</button></div><div class="j4-days">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x=>`<span class="j4-week">${x}</span>`).join('')}${'<span></span>'.repeat(pad)}${cal.days.map(d=>`<button data-act="j-day" data-id="${d.date}" class="j4-day j4-day-${j4DisplayDay(d,j).toLowerCase()} ${d.date===j.date?'j4-selected':''}" title="${esc(j4Date(d.date)+' · '+(J4_STATUS[j4DisplayDay(d,j)]||d.status))}" aria-label="${esc(j4Date(d.date)+' '+(J4_STATUS[j4DisplayDay(d,j)]||d.status))}" aria-pressed="${d.date===j.date}" ${d.selectable?'':'disabled'}>${Number(d.date.slice(-2))}<i></i></button>`).join('')}</div><div class="j4-legend"><span><i class="j4-dot holiday"></i>Libur</span><span><i class="j4-dot draft"></i>Draf</span><span><i class="j4-dot submitted"></i>Dikirim</span><span><i class="j4-dot verified"></i>Terverifikasi</span></div><p class="hint">${q.program.weekend?'Sabtu dan Minggu otomatis libur.':'Program berjalan setiap hari.'}</p></section>`;
}
function journalHome(){
 const q=journalState,j=q.journal,tasks=j4Tasks(j.tree),n=tasks.filter(j4Done).length,active=tasks.some(j4Activity),holiday=j.holiday||j.autoHoliday,stat=j.holiday?'HOLIDAY':j.status==='HOLIDAY'&&!j.autoHoliday?'DRAFT':j.status;
 return header()+`<main class="j-shell j4-shell"><nav class="student-nav j4-nav"><button class="btn btn-secondary" data-act="j-home">${ico('back')} Pilih program</button><button class="btn btn-secondary" data-act="j-reload">${ico('refresh')} Muat ulang</button><button class="btn btn-secondary" data-act="p5-reward-open">${ico('gift')} Reward</button></nav><div class="j4-banner"><div><p class="eyebrow">MisiBaik</p><h1>${esc(q.program.name)}</h1><p>${esc(p3Period(q.program))} · ${q.program.weekend?'Senin–Jumat':'Setiap hari'}</p></div><img src="${avatar(session.kid.gender)}" alt=""></div><div class="j4-layout"><aside>${j4Calendar(q)}</aside><section class="j-card j4-editor"><div class="j4-title"><div><p class="eyebrow">Jurnal harian</p><h2>${esc(j4Date(j.date))}</h2></div>${j4Badge(stat)}</div>${journalDirty?'<div class="j4-unsaved">Ada perubahan yang belum disimpan.</div>':''}
 ${j.autoHoliday?'<div class="j4-empty"><span>☀</span><h3>Hari libur!</h3><p>Hari ini tidak perlu mengisi jurnal.</p></div>':j.status==='FUTURE'?'<div class="j4-empty"><span>◷</span><h3>Hari belum tiba</h3><p>Jurnal dapat diisi pada tanggalnya atau setelahnya.</p></div>':`${j.editable?`<div class="j4-holiday-option"><div><b>Tandai hari libur</b><small>Jika hari libur, jurnal tidak dikirim untuk verifikasi.</small></div><button class="btn btn-secondary btn-sm ${j.holiday?'j4-red':''}" data-act="j-holiday">${j.holiday?'Batalkan libur':'Tandai libur'}</button></div>`:''}${holiday?'<div class="j4-empty"><span>☀</span><h3>Hari ditandai libur</h3><p>Simpan draf agar kalender berwarna merah setelah dibuka kembali.</p></div>':`<div class="j4-activity-progress"><div><strong>${n} dari ${tasks.length} aktivitas selesai</strong><small>${j.status==='SUBMITTED'?'Sudah dikirim kepada wali.':'Isi aktivitasmu hari ini, ya!'}</small></div><span>${tasks.length?Math.round(n/tasks.length*100):0}%</span></div><div class="j4-progress"><i style="width:${tasks.length?n/tasks.length*100:0}%"></i></div>${j4Tree(j.tree,j.editable)}`}`}${j.editable?`<div class="j4-save"><p>${j.holiday?'Simpan status libur.':'Draf dapat diubah. Setelah dikirim, jurnal tidak dapat diubah.'}</p><div><button class="btn btn-secondary" data-act="j-save">${ico('clipboard')} Simpan draf</button><button class="btn btn-primary" data-act="j-submit" ${j.holiday||!active?'disabled':''}>${ico('check')} Submit jurnal</button></div></div>`:j.status==='SUBMITTED'?note('Jurnal sudah dikirim. Poin belum diberikan sampai orang tua menyelesaikan verifikasi.','success'):j.status==='VERIFIED'?note('Jurnal terverifikasi · '+j.points+' poin · '+j.stars+' bintang.','success'):''}</section></div></main>`+footer();
}
function j4Apply(r){journalState={program:r.program,calendar:r.calendar,journal:r.journal};journalDirty=false;journalFlash='';const first=r.journal.tree[0]?.subcategories[0];journalExpanded=new Set(first?[first.id]:[]);}
const journalSnapshots=new Map(), SNAPSHOT_TTL=30000;
let walletAt=0;
const cloneSnapshot=x=>JSON.parse(JSON.stringify(x));
function journalSnapshotKey(id,date){return JSON.stringify([id,date||C.today()]);}
function rememberJournal(r,id,date){
 const snap={at:Date.now(),data:cloneSnapshot(r)};
 for(const key of new Set([journalSnapshotKey(id,date),journalSnapshotKey(id,r.journal.date)])){journalSnapshots.delete(key);journalSnapshots.set(key,snap);}
 while(journalSnapshots.size>6)journalSnapshots.delete(journalSnapshots.keys().next().value);
}
function setStudentWallet(w){p5Wallet=w;walletAt=Date.now();}
async function j4Open(id,date='',force=false){
 if(!session||session.role!=='kids'||parentAccess)return;
 const key=journalSnapshotKey(id,date),cached=journalSnapshots.get(key);
 if(!force&&cached&&Date.now()-cached.at<SNAPSHOT_TTL){j4Apply(cloneSnapshot(cached.data));nav('journal');return}
 if(force)journalSnapshots.clear();
 const r=await request('journalOpen',payload({programId:id,date}),{protected:true});
 if(r){rememberJournal(r,id,date);j4Apply(r);nav('journal')}
}
function j4Guard(fn){if(!journalDirty){return fn()}journalPending=fn;confirm_('Perubahan belum disimpan','Jika dilanjutkan, perubahan yang belum disimpan akan hilang. Simpan draf terlebih dahulu jika ingin menyimpannya.','j-discard','','Lanjutkan tanpa simpan')}
function j4MonthMove(n){const q=journalState;const a=q.calendar.month.split('-').map(Number),d=new Date(Date.UTC(a[0],a[1]-1+n,1)).toISOString().slice(0,7);const date=d===q.calendar.firstMonth&&q.program.start.startsWith(d)?q.program.start:d+'-01';return j4Guard(()=>j4Open(q.program.id,date))}
function j4TaskFind(id){return j4Tasks(journalState.journal.tree).find(t=>t.id===id)}
function j4Change(id){journalDirty=true;journalFlash=id||'';render(false);journalFlash=''}
function pwaTaskOrigin(btn){
 const r=btn?.getBoundingClientRect?.(),w=window.innerWidth||390,h=window.innerHeight||740;
 return {x:Math.round(Math.max(70,Math.min(w-70,r?r.left+r.width/2:w/2))),y:Math.round(Math.max(92,Math.min(h-115,r?r.top+r.height/2:h/2)))};
}
function pwaTaskFeedback(pos,adding){
 const el=$('#mukiTaskFX');if(!el)return;
 if(pwaFxTimer!==null)clearTimeout(pwaFxTimer);
 const stars=adding?Array.from({length:10},(_,i)=>{
  const rad=i*Math.PI*2/10,d=48+(i%3)*13;return `<span class="muki-fx-star tone-${i%3}" style="--dx:${Math.round(Math.cos(rad)*d)}px;--dy:${Math.round(Math.sin(rad)*d)}px;--dxmid:${Math.round(Math.cos(rad)*d*.82)}px;--dymid:${Math.round(Math.sin(rad)*d*.82)}px;--rot:${i%2?70:-55}deg;--delay:${i%3*28}ms">${i%2?'✦':'★'}</span>`;
 }).join(''):'';
 el.innerHTML=`<div class="muki-fx-origin ${adding?'success':'undo'}" style="--x:${pos.x}px;--y:${pos.y}px">${stars}<span class="muki-fx-label">${adding?'✦ Alhamdulillah!':'↶ Centang dibatalkan'}</span></div>`;
 el.hidden=false;
 pwaFxTimer=setTimeout(()=>{el.hidden=true;el.innerHTML='';pwaFxTimer=null},adding?1050:700);
}
function j4Toggle(id,btn){
 const j=journalState?.journal,t=j&&j4TaskFind(id);if(!j?.editable||j.holiday||!t||t.inputType!=='CHECK')return;
 const pos=pwaTaskOrigin(btn);t.checked=!t.checked;sfx(t.checked?'tick':'undo');j4Change(id);pwaTaskFeedback(pos,t.checked);
}
function j4Holiday(){const j=journalState.journal;if(!j.editable)return;if(j.holiday){j.holiday=false;j4Change();sfx('undo');return}if(j4Tasks(j.tree).some(j4Activity)){confirm_('Tandai hari libur?','Aktivitas pada tanggal ini akan dikosongkan jika disimpan.','j-holiday-confirm','','Tandai libur');return}j4HolidayConfirm()}
function j4HolidayConfirm(){const j=journalState.journal;for(const t of j4Tasks(j.tree)){t.checked=false;t.sessions=[]}j.holiday=true;closeModal();sfx('tick');j4Change()}
function j4SessionForm(id,index=-1){const j=journalState.journal,t=j4TaskFind(id);if(!j.editable||j.holiday||!t||t.inputType!=='DURATION')return;const s=t.sessions[index];showModal(`<h3>${s?'Ubah':'Tambah'} sesi</h3><p>${esc(t.name)} · Target ${t.targetMinutes} menit</p><form id="jSessionForm" class="form" data-id="${esc(id)}" data-index="${index}"><div class="form-error-summary" role="alert"></div><div class="field"><label>Durasi (menit)</label><input type="number" name="minutes" min="1" max="1440" value="${s?s.minutes:''}" required></div><div class="field"><label>Catatan (opsional)</label><textarea name="note" maxlength="120" rows="2">${esc(s?.note||'')}</textarea></div><div class="actions"><button type="button" class="btn btn-secondary" data-act="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan sesi</button></div></form>`)}
function j4SessionSave(f){const t=j4TaskFind(f.dataset.id),index=Number(f.dataset.index),v=Object.fromEntries(new FormData(f)),minutes=Number(v.minutes),note=String(v.note||'').trim();if(!t||!journalState.journal.editable||journalState.journal.holiday)return;if(!Number.isInteger(minutes)||minutes<1||minutes>1440||note.length>120||/^[=+\-@]/.test(note)||t.sessions.reduce((n,s,i)=>n+(i===index?0:s.minutes),0)+minutes>1440||index<0&&(t.sessions.length>=12||j4Tasks(journalState.journal.tree).reduce((n,x)=>n+x.sessions.length,0)>=60)){formErrors(f,{message:'Isi menit 1–1440 dan catatan valid; maksimal 12 sesi per aktivitas dan 60 per hari.'});return}const s={id:t.sessions[index]?.id||'',minutes,note};if(index<0)t.sessions.push(s);else t.sessions[index]=s;closeModal();sfx('tick');j4Change(t.id)}
function j4SessionDelete(id,index){const t=j4TaskFind(id);if(t&&journalState.journal.editable&&t.sessions[index]){t.sessions.splice(index,1);sfx('undo');j4Change(id)}}
async function j4Save(submit){const q=journalState,j=q.journal;if(!j.editable)return;closeModal();const entries=j.holiday?[]:j4Tasks(j.tree).filter(j4Activity).map(t=>({taskId:t.id,checked:t.checked,sessions:t.sessions.map(s=>({...s}))}));const r=await request(submit?'journalSubmit':'journalSave',payload({programId:q.program.id,date:j.date,revision:j.revision,catalogVersionId:j.catalogVersionId,holiday:j.holiday,entries}),{protected:true});if(r){const expanded=journalExpanded;rememberJournal(r,q.program.id,j.date);j4Apply(r);journalExpanded=expanded;render(false);sfx(submit?'star':'tring');toast(submit?'Alhamdulillah! Jurnal dikirim ke orang tua.':'Draf berhasil disimpan.');}}
function j4GuardianTimer(){clearTimeout(guardianTimer);const ms=Math.min(guardianIdle*60000,Math.max(0,guardianDeadline-Date.now()));guardianTimer=setTimeout(()=>parentReturn(true),ms)}
// Phase 5: local review editor, verified points, reward wallet, and one-round quiz.
let p5Review=null,p5ReviewDirty=false,p5Pending=null,p5Wallet=null,p5ParentWallet=null,p5RedeemIntent=null,p5Quiz=null,p5QuizVoucher=null,p5QuizTopic='acak',p5QuizPicks=[],p5QuizIndex=0;
const P5_TOPICS={acak:'Acak semua',quran:"Al-Qur’an & Hadits",fikih:'Fikih',sejarah:'Sejarah & kisah nabi',matematika:'Matematika',logika:'Logika matematika',sains:'Sains',umum:'Pengetahuan umum'};
const P5_VSTATUS={PENDING:'Sedang diproses',READY:'Siap digunakan',PLAYING:'Sedang dimainkan',USED:'Sudah digunakan',CANCELLING:'Dalam pembatalan',CANCELLED:'Dibatalkan'};
function p5Num(n){return new Intl.NumberFormat('id-ID').format(Number(n)||0)}
function p5Amount(unit,n){return unit==='rupiah'?'Rp'+p5Num(n):p5Num(n)+' '+unit}
function p5Stars(n){const x=Math.min(5,Math.max(0,Number(n)||0));return `<span class="p5-stars" aria-label="${x} dari 5 bintang">${'★'.repeat(x)}<span>${'☆'.repeat(5-x)}</span></span>`}
function p5DecisionLabel(d){return d==='YES'?'<span class="p5-decision ok">✓ Sesuai</span>':d==='NO'?'<span class="p5-decision no">Tidak sesuai</span>':''}
function p5ParentClear(){mbListPages.journals=1;mbListPages.voucherActive=1;mbListPages.voucherHistory=1;mbJournalStatus='all';mbDash=null;mbEvals=null;mbEval=null;mbDirty=false;p5Review=null;p5ReviewDirty=false;p5ParentWallet=null;p5Pending=null}
function p5ClearAll(){p5ParentClear();walletAt=0;p5Wallet=null;p5RedeemIntent=null;p5Quiz=null;p5QuizVoucher=null;p5QuizPicks=[];p5QuizIndex=0}
function p5GuardReview(fn){if(mbDirty){p5Pending=fn;confirm_('Evaluasi belum disimpan','Perubahan akan hilang jika dilanjutkan.','p5-discard','','Lanjut tanpa simpan');return;}if(!p5ReviewDirty)return fn();p5Pending=fn;confirm_('Pemeriksaan belum disimpan','Simpan pemeriksaan terlebih dahulu agar pilihan tidak hilang.','p5-discard','','Lanjut tanpa simpan')}
function p5ParentNav(active){return `<nav class="p5-nav mb-parent-nav">${[['journal','clipboard','Jurnal','p5-parent-home'],['dashboard','chart','Pencapaian','mb-dashboard'],['vouchers','gift','Voucher','p5-parent-vouchers'],['evaluation','book','Evaluasi','mb-evaluations']].map(([id,icon,label,act])=>`<button class="btn ${active===id?'btn-primary':'btn-secondary'}" data-act="${act}">${ico(icon)} ${label}</button>`).join('')}</nav>`}
function p5Stats(inbox){return `<section class="p5-stats"><div><small>Jurnal terverifikasi</small><strong>${p5Num(inbox.verified)}</strong></div><div><small>Menunggu verifikasi</small><strong class="p5-warn">${p5Num(inbox.pending)}</strong></div><div><small>Total poin diraih</small><strong>${p5Num(inbox.earned)}</strong></div><div><small>Rata-rata bintang</small><strong>${p5Num(inbox.averageStars)} <span class="p5-gold">★</span></strong></div></section>`}
function parentHome5(){
 const k=session.kid,g=parentAccess.guardian,inbox=parentAccess.inbox||{balance:0,pending:0,journals:[]};
 return header()+`<main class="j-shell j4-parent"><div class="j4-parent-intro"><div class="j4-greeting"><p class="eyebrow">Ruang orang tua</p><h1>Assalamu’alaikum, ${esc(g.name)}!</h1><p>Jurnal dan perkembangan ${esc(k.name)}.</p></div><div class="j4-balance"><span class="j4-point-icon">${ico('star')}</span><div><small>Saldo poin anak</small><strong>${p5Num(inbox.balance)} <small>poin</small></strong><span>Setelah penukaran reward</span></div></div></div><section class="j-card j4-parent-profile"><div class="j4-child"><img src="${avatar(k.gender)}" alt=""><div><h3>${esc(k.name)}</h3><p>@${esc(k.username)} · ${esc(k.school)}</p></div></div><div class="j4-secure">${ico('shield')} <div><b>Akses wali terverifikasi</b><small>Sesi terkunci setelah 5 menit tanpa akses.</small></div></div></section>${p5Stats(inbox)}<section class="j-card j4-inbox"><div class="j4-title"><div><h2>Jurnal anak</h2><p>${Number(inbox.pending)||0} jurnal menunggu verifikasi</p></div><button class="btn btn-secondary btn-sm mb-refresh" aria-label="Muat ulang jurnal" data-act="p-inbox-refresh">${ico('refresh')} <span>Muat ulang</span></button></div><div class="mb-journal-filter"><select id="mb-journal-status" aria-label="Filter status jurnal">${p3Options([['all','Semua jurnal'],['SUBMITTED','Menunggu verifikasi'],['VERIFIED','Terverifikasi']],mbJournalStatus)}</select></div><div id="mb-journal-list">${mbJournalRows()}</div><p class="hint">Jurnal menunggu ditampilkan lebih dulu. Riwayat terverifikasi maksimal 100 terbaru.</p></section></main>`+footer();
}
function mbJournalRows(){
 const inbox=parentAccess?.inbox||{journals:[]};
 const rows=inbox.journals.filter(h=>mbJournalStatus==='all'||h.status===mbJournalStatus),page=mbPage('journals',rows);
 return mbPageSummary(page)+(page.rows.length?`<div class="j4-inbox-list">${page.rows.map(h=>`<div class="j4-inbox-row"><div class="j4-inbox-date"><b>${Number(h.date.slice(-2))}</b><small>${esc(j4Month(h.date.slice(0,7)))}</small></div><div class="j4-grow"><b>${esc(h.program)}</b><small>${esc(j4Date(h.date))}</small>${h.status==='VERIFIED'?`<small class="p5-earned">${p5Num(h.points)} poin · ${p5Stars(h.stars)}</small>`:''}<div class="mb-journal-badge">${j4Badge(h.status)}</div></div><button class="btn ${h.status==='SUBMITTED'?'btn-primary':'btn-secondary'} btn-sm" data-act="p-journal" data-id="${esc(h.id)}">${h.status==='SUBMITTED'?'Verifikasi':'Lihat jurnal'} ${ico('arrow')}</button></div>`).join('')}</div>`:'<div class="j4-empty"><span>✦</span><h3>Tidak ada jurnal pada filter ini</h3><p>Jurnal muncul setelah anak menekan Submit. Draf bersifat privat.</p></div>')+mbPager(page);
}
function p5ReviewRow(t,editable){
 const claim=j4Activity(t),dec=t.decision||'',dur=t.inputType==='DURATION';
 return `<div class="p5-review-row"><div class="p5-task-info"><b>${esc(t.name)}</b><small>${dur?`${j4Total(t)} / ${t.targetMinutes} menit`:claim?'Dicentang anak':'Tidak diisi'}</small>${dur&&t.sessions.length?`<div class="p5-session-list">${t.sessions.map(x=>`<small>${x.minutes} menit${x.note?' · '+esc(x.note):''}</small>`).join('')}</div>`:''}</div>${claim?(editable?`<div class="p5-review-choices"><button class="p5-choice yes ${dec==='YES'?'on':''}" data-act="p5-decision" data-id="${esc(t.id)}" data-val="YES" aria-pressed="${dec==='YES'}">✓ Sesuai</button><button class="p5-choice no ${dec==='NO'?'on':''}" data-act="p5-decision" data-id="${esc(t.id)}" data-val="NO" aria-pressed="${dec==='NO'}">Tidak sesuai</button></div>`:p5DecisionLabel(dec)):'<span class="p5-decision">Tidak dinilai</span>'}</div>`;
}
function p5ReviewHome(){
 const j=p5Review,edit=j.status==='SUBMITTED',claims=j4Tasks(j.tree).filter(j4Activity),reviewed=claims.filter(t=>['YES','NO'].includes(t.decision)).length,ready=claims.length>0&&reviewed===claims.length;
 return header()+`<main class="j-shell p5-review"><button class="btn btn-secondary" data-act="p5-parent-home">${ico('back')} Kembali ke daftar jurnal</button><div class="p5-review-title"><div><p class="eyebrow">Pemeriksaan jurnal</p><h1>${esc(session.kid.name)}</h1><p>${esc(j.program)} · ${esc(j4Date(j.date))}</p></div>${j4Badge(j.status)}</div><section class="j-card p5-review-progress"><div><small>${edit?'Kegiatan diperiksa':'Hasil verifikasi'}</small><h2>${edit?reviewed+' / '+claims.length+' kegiatan':p5Num(j.points)+' poin'}</h2><p>${edit?'Poin diberikan setelah semua keputusan disubmit.':p5Stars(j.stars)}</p></div>${edit?`<button class="btn btn-secondary" data-act="p5-approve-all" ${ready?'disabled':''}>${ico('check')} Setujui semua sisa</button>`:''}<div class="j4-progress p5-full"><i style="width:${claims.length?100*reviewed/claims.length:0}%"></i></div></section>${edit&&p5ReviewDirty?'<div class="j4-unsaved">Pemeriksaan belum disimpan.</div>':''}
 ${j.tree.map(c=>`<section class="p5-review-category"><h3>${esc(c.name)}</h3>${c.subcategories.map(s=>{const tasks=s.tasks.filter(j4Activity),n=tasks.filter(t=>['YES','NO'].includes(t.decision)).length;return `<section class="j-card p5-subcard"><div class="p5-subheader"><span class="p3-symbol p3-color-${esc(s.color)}">${ico(s.icon)}</span><div class="j4-grow"><h3>${esc(s.name)}</h3><small>${n}/${tasks.length} kegiatan diperiksa</small></div>${edit&&n<tasks.length?`<button class="btn btn-secondary btn-sm p5-approve" data-act="p5-approve-sub" data-id="${esc(s.id)}">${ico('check')} ${n?'Setujui sisa':'Setujui semua'}</button>`:`<span class="p5-decision ok">${tasks.length?'Selesai':'Tidak ada isian'}</span>`}</div><div class="p5-subbody">${s.tasks.map(t=>p5ReviewRow(t,edit)).join('')}</div></section>`}).join('')}</section>`).join('')}
 ${edit?`<section class="j-card p5-final"><div><h3>Finalisasi pemeriksaan</h3><p>${ready?'Semua aktivitas sudah diperiksa. Submit untuk memberi poin.':'Periksa semua aktivitas yang diisi anak terlebih dahulu.'}</p><small>Simpan pemeriksaan untuk melanjutkan nanti. Sesi wali terkunci setelah 5 menit tanpa akses.</small></div><div class="p5-actions"><button class="btn btn-secondary" data-act="p5-review-save" ${p5ReviewDirty?'':'disabled'}>Simpan pemeriksaan</button><button class="btn btn-primary" data-act="p5-verify-open" ${ready?'':'disabled'}>${ico('check')} Submit verifikasi</button></div></section>`:'<section class="j-card p5-final"><div><h3>Alhamdulillah, verifikasi selesai!</h3><p>Poin sudah masuk ke saldo reward anak.</p></div><button class="btn btn-primary" data-act="p5-parent-home">Kembali ke daftar jurnal</button></section>'}</main>`+footer();
}
function p5ReviewDecision(id,val){if(!p5Review||p5Review.status!=='SUBMITTED'||!['YES','NO'].includes(val))return;const t=j4Tasks(p5Review.tree).find(t=>t.id===id&&j4Activity(t));if(!t)return;t.decision=val;p5ReviewDirty=true;sfx(val==='YES'?'tick':'undo');render(false)}
function p5ApproveSub(id=''){if(!p5Review||p5Review.status!=='SUBMITTED')return;const all=p5Review.tree.flatMap(c=>c.subcategories),subs=id?all.filter(s=>s.id===id):all;let n=0;for(const s of subs)for(const t of s.tasks)if(j4Activity(t)&&!['YES','NO'].includes(t.decision)){t.decision='YES';n++}if(n){p5ReviewDirty=true;sfx('tick');render(false)}}
async function p5ReviewSave(finalize){if(!parentAccess||!p5Review)return;closeModal();const j=p5Review,decisions=j4Tasks(j.tree).filter(t=>j4Activity(t)&&['YES','NO'].includes(t.decision)).map(t=>({taskId:t.id,decision:t.decision}));const r=await request(finalize?'parentVerify':'parentReviewSave',payload({parentToken:parentAccess.token,journalId:j.id,revision:j.revision,decisions}),{protected:true,parent:true});if(!r||!parentAccess)return;p5Review=r.journal;p5ReviewDirty=false;parentAccess.inbox=r.inbox;if(p5Wallet)Object.assign(p5Wallet,{balance:r.inbox.balance,earned:r.inbox.earned,spent:r.inbox.spent});j4GuardianTimer();sfx(finalize?'star':'tring');render(false);toast(finalize?'Verifikasi selesai. '+p5Num(r.journal.points)+' poin ditambahkan.':'Pemeriksaan tersimpan.')}
async function j4ParentRead(id=''){
 if(!parentAccess)return;
 const r=await request(id?'parentJournal':'parentInbox',payload({parentToken:parentAccess.token,...(id?{journalId:id}:{})}),{protected:true,parent:true});
 if(!r||!parentAccess)return;j4GuardianTimer();if(!id){parentAccess.inbox=r.inbox;render(false);return}
 p5Review=r.journal;p5ReviewDirty=false;nav('parent-review')
}
function p5WalletHeader(w,parent=false){return `<section class="p5-wallet"><div><div class="p5-wallet-label">${ico('star')} Saldo poin ${parent?'anak':'kamu'}</div><strong>${p5Num(w.balance)} <small>poin</small></strong><p>${parent?'Poin dari jurnal yang telah diverifikasi.':'Tukar kebaikanmu dengan reward favorit!'}</p></div><div class="p5-wallet-metrics"><div><small>Total diraih</small><b>${p5Num(w.earned)}</b></div><div><small>Sudah ditukar</small><b>${p5Num(w.spent)}</b></div></div></section>`}
function p5RewardSymbol(id){return id==='tv'?'📺':id==='saku'?'👛':id==='quiz'?'🎮':'🎁'}
function p5RewardCard(r,w){
 return `<section class="j-card p5-reward-card"><div class="p5-reward-head"><span class="p5-r-icon p5-${esc(r.id)}">${p5RewardSymbol(r.id)}</span><div><h3>${esc(r.name)}</h3><small>${p5Num(r.cost)} poin = ${esc(p5Amount(r.unit,r.quantityPerStep))}</small></div></div><p>${esc(r.desc)}</p><div class="p5-quota"><small>Jatah pekan ini</small><b>${esc(p5Amount(r.unit,r.used))} / ${esc(p5Amount(r.unit,r.cap))}</b></div><div class="j4-progress"><i style="width:${Math.min(100,r.used*100/r.cap)}%"></i></div><div class="p5-reward-steps">${Array.from({length:r.maxSteps},(_,i)=>i+1).filter(n=>r.id!=='quiz'||n===1).map(n=>`<button class="p5-redeem-btn" data-act="p5-redeem-open" data-id="${esc(r.id)}" data-index="${n}" ${w.balance<r.cost*n||r.remaining<r.quantityPerStep*n?'disabled':''}><b>Tukar ${esc(p5Amount(r.unit,r.quantityPerStep*n))}</b><small>${p5Num(r.cost*n)} poin</small></button>`).join('')}</div><p class="hint">${r.remaining<r.quantityPerStep?'Jatah pekan ini sudah habis.':w.balance<r.cost?'Butuh '+p5Num(r.cost-w.balance)+' poin lagi.':r.id==='quiz'?'Satu voucher untuk satu ronde · hingga 10 soal.':'Gunakan voucher bersama orang tua.'}</p></section>`;
}
function p5VoucherCard(v,parent=false){
 const status=P5_VSTATUS[v.status]||v.status,quiz=v.rewardId==='quiz',code=v.id.slice(-10).toUpperCase();
 const actions=parent?(v.status==='READY'?`${quiz?'':`<button class="btn btn-primary btn-sm" data-act="p5-voucher-open" data-id="${esc(v.id)}" data-val="USED">Sudah digunakan</button>`}<button class="btn btn-secondary btn-sm" data-act="p5-voucher-open" data-id="${esc(v.id)}" data-val="CANCELLED">Batalkan</button>`:v.status==='CANCELLING'?`<button class="btn btn-secondary btn-sm" data-act="p5-voucher-open" data-id="${esc(v.id)}" data-val="CANCELLED">Selesaikan pembatalan</button>`:''):(v.status==='PENDING'?`<button class="btn btn-primary btn-sm" data-act="p5-reward-resume" data-id="${esc(v.id)}">Selesaikan penukaran</button>`:quiz&&['READY','PLAYING','USED'].includes(v.status)?`<button class="btn ${v.status==='USED'?'btn-secondary':'btn-primary'} btn-sm" data-act="p5-quiz-open" data-id="${esc(v.id)}">${v.status==='READY'?'Main kuis':v.status==='PLAYING'?'Lanjutkan kuis':'Lihat hasil'}</button>`:'');
 return `<article class="p5-voucher"><div class="p5-v-icon">${p5RewardSymbol(v.rewardId)}</div><div class="j4-grow"><b>${esc(v.name)} · ${esc(p5Amount(v.unit,v.quantity))}</b><small>MK-${esc(code)} · ${esc(v.date)} · ${p5Num(v.cost)} poin</small></div><span class="p5-v-status v-${esc(v.status.toLowerCase())}">${esc(status)}</span>${actions?`<div class="p5-v-actions">${actions}</div>`:''}</article>`;
}
function p5VoucherList(w,parent){
 const active=w.vouchers.filter(x=>!['USED','CANCELLED'].includes(x.status)),history=w.vouchers.filter(x=>['USED','CANCELLED'].includes(x.status));
 const sections=[['Voucher aktif',active,'voucherActive','Belum ada voucher aktif.'],['Riwayat voucher',history,'voucherHistory','Belum ada riwayat voucher.']];
 return sections.map(([title,rows,key,empty])=>{
   const page=parent?mbPage(key,rows):null,visible=page?page.rows:rows;
   return `<section class="j-card p5-vouchers" id="${parent?'mb-'+key:''}"><h2>${title} <span class="p5-mini-count">${rows.length}</span></h2>${page?mbPageSummary(page):''}${visible.length?visible.map(v=>p5VoucherCard(v,parent)).join(''):`<div class="p5-empty">${empty}</div>`}${page?mbPager(page):''}</section>`;
 }).join('');
}
function rewardHome5(){const w=p5Wallet;return header()+`<main class="j-shell"><nav class="p5-nav"><button class="btn btn-secondary" data-act="p5-reward-back">${ico('back')} Jurnal</button><button class="btn btn-secondary" data-act="p5-reward-refresh">${ico('refresh')} Muat ulang</button></nav>${p5WalletHeader(w)}<div class="p5-section-head"><div><h2>Pilih reward favoritmu</h2><p>Pekan ${esc(w.week.start)} – ${esc(w.week.end)}</p></div></div><div class="p5-reward-grid">${w.rewards.map(r=>p5RewardCard(r,w)).join('')||note('Belum ada reward aktif.')}</div>${p5VoucherList(w,false)}</main>`+footer()}
function parentVoucherHome5(){const w=p5ParentWallet;return header()+`<main class="j-shell"><div class="p5-review-title"><div><p class="eyebrow">Ruang orang tua</p><h1>Voucher ${esc(session.kid.name)}</h1><p>Konfirmasi reward setelah diberikan kepada anak, atau batalkan voucher yang belum digunakan.</p></div><button class="btn btn-secondary btn-sm mb-refresh" aria-label="Muat ulang voucher" data-act="p5-parent-vouchers">${ico('refresh')} <span>Muat ulang</span></button></div>${p5WalletHeader(w,true)}${p5VoucherList(w,true)}</main>`+footer()}
async function p5RewardOpen(parent=false,force=false){
 if(!session||session.role!=='kids')return;
 if(!parent&&!parentAccess&&!force&&!p5RedeemIntent?.sent&&p5Wallet&&walletAt&&Date.now()-walletAt<SNAPSHOT_TTL){
  if(view==='journal'){journalState=null;journalDirty=false}nav('reward');return;
 }
 const r=await request(parent?'parentRewardOpen':'rewardOpen',payload(parent?{parentToken:parentAccess?.token}:{}),{protected:true,parent});
 if(!r)return;if(parent){if(!parentAccess)return;p5ParentWallet=r.wallet;j4GuardianTimer();nav('parent-vouchers')}else{if(view==='journal'){journalState=null;journalDirty=false}setStudentWallet(r.wallet);if(p5RedeemIntent&&r.wallet.vouchers.some(v=>v.clientKey===p5RedeemIntent.key))p5RedeemIntent=null;nav('reward')}
}
function p5ClientKey(){try{if(window.crypto?.randomUUID)return window.crypto.randomUUID()}catch{}return 'redeem-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2)}
function p5RedeemOpen(id,steps){
 const r=p5Wallet?.rewards.find(x=>x.id===id);if(!r||!Number.isInteger(steps)||steps<1||steps>r.maxSteps)return;
 if(p5RedeemIntent&&!p5RedeemIntent.sent&&(p5RedeemIntent.id!==id||p5RedeemIntent.steps!==steps))p5RedeemIntent=null;
 if(p5RedeemIntent&&(p5RedeemIntent.id!==id||p5RedeemIntent.steps!==steps)){toast('Periksa hasil penukaran sebelumnya melalui Muat ulang, lalu ulangi penukaran yang sama bila belum tercatat.');return}
 p5RedeemIntent=p5RedeemIntent||{id,steps,key:p5ClientKey()};
 showModal(`<h3>Tukar poin?</h3><p>Reward yang akan kamu dapatkan:</p><div class="p5-confirm-reward"><span>${p5RewardSymbol(id)}</span><div><b>${esc(r.name)}</b><strong>${esc(p5Amount(r.unit,r.quantityPerStep*steps))}</strong><small>${p5Num(r.cost*steps)} poin akan dikurangi.</small></div></div><div class="actions"><button class="btn btn-secondary" data-act="p5-redeem-cancel">Batal</button><button class="btn btn-primary" data-act="p5-redeem-confirm">Ya, tukar</button></div>`)
}
async function p5RedeemConfirm(){const x=p5RedeemIntent;if(!x)return;closeModal();x.sent=true;const r=await request('rewardRedeem',payload({rewardId:x.id,steps:x.steps,requestKey:x.key}),{protected:true,error:e=>{if(['VALIDATION','NOT_FOUND'].includes(e.code))p5RedeemIntent=null;toast(e.message||'Periksa hasil penukaran sebelum mengulang.')}});if(!r)return;p5RedeemIntent=null;setStudentWallet(r.wallet);render(false);sfx('star');toast('Voucher berhasil ditukar!')}
async function p5RewardResume(id){const r=await request('rewardResume',payload({voucherId:id}),{protected:true});if(r){setStudentWallet(r.wallet);render(false);sfx('star');toast('Voucher siap digunakan.')}}
async function p5ResolveVoucher(id,action){closeModal();const r=await request('parentVoucherResolve',payload({parentToken:parentAccess?.token,voucherId:id,action}),{protected:true,parent:true});if(!r||!parentAccess)return;p5ParentWallet=r.wallet;setStudentWallet(r.wallet);if(parentAccess.inbox)Object.assign(parentAccess.inbox,{balance:r.wallet.balance,earned:r.wallet.earned,spent:r.wallet.spent,readyVouchers:r.wallet.readyVouchers});j4GuardianTimer();render(false);sfx('star');toast(action==='CANCELLED'?'Voucher dibatalkan. Poin dikembalikan.':'Voucher ditandai sudah digunakan.')}
function p5QuizVisual(v){if(!v?.groups?.length)return '';return `<div class="p5-math-visual" aria-label="Ilustrasi soal">${v.groups.map((g,i)=>`${i&&v.between?`<span class="p5-operator">${esc(v.between)}</span>`:''}<div class="p5-math-group"><div class="p5-math-tokens">${g.tokens.map(t=>`<span>${esc(t)}</span>`).join('')}</div><small>${esc(g.label)}</small></div>`).join('')}</div>`}
function quizHome5(){
 let body='';
 if(!p5Quiz){body=`<div class="p5-quiz-center"><span class="p5-quiz-emblem">🎮</span><h1>Kuis Bintang</h1><p>Pilih topik untuk memulai satu ronde sesuai tingkatmu. Sampai 10 soal pilihan ganda.</p></div><div class="p5-topic-grid">${Object.entries(P5_TOPICS).map(([id,name])=>`<button class="p5-topic ${p5QuizTopic===id?'on':''}" data-act="p5-quiz-topic" data-id="${id}" aria-pressed="${p5QuizTopic===id}">${esc(name)}</button>`).join('')}</div><button class="btn btn-primary block" data-act="p5-quiz-start">Mulai main ${ico('arrow')}</button>`}
 else if(p5Quiz.status==='FINISHED'){const q=p5Quiz;body=`<div class="p5-quiz-center"><span class="p5-quiz-emblem">🏆</span><h1>Alhamdulillah!</h1><p>Kamu menyelesaikan Kuis Bintang.</p><strong class="p5-quiz-score">${q.correctCount}/${q.total}</strong><p>Jawaban benar · voucher sudah digunakan</p></div><h3>Pembahasan jawaban</h3><div class="p5-quiz-review">${q.questions.map((x,i)=>`<div><b>${i+1}. ${esc(x.text)}</b>${p5QuizVisual(x.visual)}<small>Jawaban kamu: ${esc(x.options[x.selected]||'—')}</small><small class="${x.correct?'p5-correct':'p5-wrong'}">${x.correct?'✓ Benar':'Jawaban benar: '+esc(x.options[x.correctIndex]||'—')}</small>${x.explanation?`<p>${esc(x.explanation)}</p>`:''}</div>`).join('')}</div><button class="btn btn-primary block" data-act="p5-quiz-back">Kembali ke reward</button>`}
 else{const q=p5Quiz,x=q.questions[p5QuizIndex],selected=p5QuizPicks[p5QuizIndex];body=`<div class="p5-quiz-meta"><span>Soal ${p5QuizIndex+1} dari ${q.total}</span><span>${esc(P5_TOPICS[x.category]||x.category)}</span></div><div class="j4-progress"><i style="width:${100*p5QuizPicks.filter(Number.isInteger).length/q.total}%"></i></div><h2 class="p5-question">${esc(x.text)}</h2>${p5QuizVisual(x.visual)}<div class="p5-options">${x.options.map((o,i)=>`<button class="p5-option ${selected===i?'on':''}" data-act="p5-quiz-pick" data-index="${i}" aria-pressed="${selected===i}"><b>${String.fromCharCode(65+i)}</b><span>${esc(o)}</span></button>`).join('')}</div><div class="p5-quiz-actions"><button class="btn btn-secondary" data-act="p5-quiz-prev" ${p5QuizIndex===0?'disabled':''}>Sebelumnya</button><button class="btn btn-primary" data-act="${p5QuizIndex===q.total-1?'p5-quiz-finish':'p5-quiz-next'}" ${Number.isInteger(selected)?'':'disabled'}>${p5QuizIndex===q.total-1?'Selesaikan kuis':'Berikutnya'} ${ico('arrow')}</button></div><p class="hint">Jawaban dikoreksi setelah semua soal selesai.</p>`}
 return header()+`<main class="j-shell p5-quiz"><button class="btn btn-secondary" data-act="p5-quiz-back">${ico('back')} Kembali ke reward</button><section class="j-card p5-quiz-card">${body}</section></main>`+footer()
}
async function p5QuizOpen(id){const v=p5Wallet?.vouchers.find(x=>x.id===id);if(!v||v.rewardId!=='quiz')return;p5QuizVoucher=id;p5Quiz=null;p5QuizPicks=[];p5QuizIndex=0;p5QuizTopic='acak';if(v.status==='READY')nav('quiz');else await p5QuizStart()}
async function p5QuizStart(){const r=await request('quizStart',payload({voucherId:p5QuizVoucher,topic:p5QuizTopic}),{protected:true});if(!r)return;p5Quiz=r.quiz;p5QuizPicks=[];p5QuizIndex=0;if(r.wallet)setStudentWallet(r.wallet);else if(p5Wallet){const v=p5Wallet.vouchers.find(x=>x.id===p5QuizVoucher);if(v)v.status='PLAYING'}nav('quiz');sfx('star')}
async function p5QuizFinish(){if(!p5Quiz||p5QuizPicks.filter(Number.isInteger).length!==p5Quiz.total)return;const r=await request('quizFinish',payload({voucherId:p5Quiz.voucherId,attemptId:p5Quiz.attemptId,picks:p5QuizPicks}),{protected:true});if(!r)return;p5Quiz=r.quiz;setStudentWallet(r.wallet);render(true);sfx('star')}
function p5QuizBack(){if(p5Quiz?.status==='PLAYING'&&p5QuizPicks.some(Number.isInteger)){confirm_('Kembali ke reward?','Jawaban belum dikirim. Kamu dapat melanjutkan voucher, tetapi jawaban ronde ini perlu diisi kembali.','p5-quiz-back-confirm','','Kembali');return}p5Quiz=null;p5QuizPicks=[];nav('reward')}

async function openRegistration(){if(!schoolList.length){const r=await request('schools',{});if(!r)return;schoolList=r.schools||[];data.schools=schoolList;if(!schoolList.length){toast('Daftar sekolah belum tersedia. Hubungi admin.');return}}draft=blankDraft();nav('reg1')}
let mbDash=null,mbEvals=null,mbEval=null,mbDirty=false,mbAdmin=null;
const mbRatingNames=['Perlu bimbingan','Mulai berkembang','Cukup baik','Baik','Sangat baik'];
function mbProgramSelect(r,act){return `<section class="j-card mb-filter"><div><label for="mb-program">Program</label><select id="mb-program" data-mb-action="${act}">${r.programs.map(p=>`<option value="${esc(p.id)}" ${r.programId===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div><button class="btn btn-secondary btn-sm mb-refresh" aria-label="Muat ulang program" data-act="${act}" data-id="${esc(r.programId)}">${ico('refresh')} <span>Muat ulang</span></button></section>`;}
function mbKpis(items){return `<div class="mb-kpis">${items.map(([label,val,desc])=>`<div class="j-card mb-kpi"><small>${esc(label)}</small><strong>${esc(val)}</strong><span>${esc(desc)}</span></div>`).join('')}</div>`;}
function mbBadge(status){return status==='SUBMITTED'?'<span class="status active">Final</span>':status==='DRAFT'?'<span class="status pending">Draf</span>':'<span class="status neutral">Belum diisi</span>';}
async function mbParentCall(action,extra={}){if(!parentAccess)return null;const r=await request(action,payload({parentToken:parentAccess.token,...extra}),{protected:true,parent:true});if(r&&parentAccess){j4GuardianTimer();return r;}return null;}
async function mbOpenDash(id=''){const r=await mbParentCall('parentDashboard',{programId:id});if(r){mbDash=r;nav('parent-dashboard');}}
function mbDashboardPage(){
 const r=mbDash,s=r.summary,p=r.programs.find(x=>x.id===r.programId);
 return header()+`<main class="j-shell mb-page"><div class="mb-title"><p class="eyebrow">Pencapaian anak</p><h1>Perjalanan kebaikan</h1><p>${esc(session.kid.name)} · ${esc(session.kid.school)}</p></div>${!p?note('Belum ada program tersedia.'):`${mbProgramSelect(r,'mb-dashboard')}${p.evaluationOpen?`<div class="mb-report-actions"><button class="btn btn-secondary" data-act="mb-report-parent" data-id="${esc(p.id)}">Cetak raport PDF</button></div>`:''}${mbKpis([['Jurnal terverifikasi',s.verified,'Hari disetujui wali'],['Menunggu verifikasi',s.pending,'Jurnal sudah dikirim'],['Poin program',p5Num(s.points),'Sebelum ditukar reward'],['Rata-rata bintang',s.verified?s.averageStars+' / 5':'—','Jurnal terverifikasi']])}<section class="j-card mb-block"><h2>Konsistensi jurnal</h2><p>${s.verified+s.pending} dari ${s.days} hari program telah dikirim.</p><div class="mb-progress"><i style="width:${s.days?Math.min(100,100*(s.verified+s.pending)/s.days):0}%"></i></div><div class="mb-legend"><span>● ${s.verified} terverifikasi</span><span>● ${s.pending} menunggu</span><span>${s.notSubmitted} belum dikirim</span></div><small>Hari dihitung sampai hari ini, tanpa libur akhir pekan otomatis. Libur yang ditandai sendiri termasuk hari belum dikirim. Draf tidak ditampilkan.</small></section><section class="j-card mb-block"><h2>Aktivitas per kategori</h2><p>Aktivitas disetujui dari seluruh aktivitas pada jurnal terverifikasi; bukan nilai bobot poin.</p>${r.categories.length?r.categories.map(c=>`<div class="mb-cat"><div><b>${esc(c.name)}</b><span>${c.accepted}/${c.total}</span></div><div class="mb-progress"><i style="width:${c.total?100*c.accepted/c.total:0}%"></i></div></div>`).join(''):note('Belum ada aktivitas terverifikasi.')}</section><section class="j-card mb-block"><h2>Perkembangan poin</h2><p>Maksimal 7 jurnal terverifikasi terakhir.</p>${r.recent.length?`<div class="mb-trend">${r.recent.map(h=>`<div><b>${h.points}</b><div class="mb-bar-track"><i style="height:${Math.max(3,100*h.points/Math.max(1,...r.recent.map(x=>x.points)))}%"></i></div><small>${esc(h.date.slice(5).split('-').reverse().join('/'))}</small></div>`).join('')}</div>`:note('Belum ada poin.')}</section>`}</main>`+footer();
}
async function mbOpenEvals(){const r=await mbParentCall('parentEvaluations');if(r){mbEvals=r;nav('parent-evaluation');}}
function mbEvaluationPage(){return header()+`<main class="j-shell mb-page"><div class="mb-title"><p class="eyebrow">Ruang orang tua</p><h1>Lembar evaluasi</h1><p>Catat perkembangan dan kebiasaan baik anak setelah program berakhir.</p></div><div class="mb-list">${mbEvals.programs.map(p=>`<section class="j-card mb-program-card"><div><h3>${esc(p.name)}</h3><p>${esc(p3Period(p))}</p></div>${p.evaluationOpen?mbBadge(p.evaluationStatus):'<span class="status neutral">Terkunci</span>'}<p>${p.evaluationOpen?'Evaluasi akhir program tersedia.':p.end?'Dibuka setelah '+esc(p.end)+'.':'Program belum memiliki tanggal akhir.'}</p><div class="mb-report-actions"><button class="btn ${p.evaluationOpen?'btn-primary':'btn-secondary'}" data-act="mb-eval-open" data-id="${esc(p.id)}" ${p.evaluationOpen?'':'disabled'}>${ico(p.evaluationOpen?'clipboard':'lock')} ${p.evaluationOpen?(p.evaluationStatus==='SUBMITTED'?'Lihat evaluasi':p.evaluationStatus==='DRAFT'?'Lanjutkan evaluasi':'Isi evaluasi'):'Belum tersedia'}</button>${p.evaluationOpen?`<button class="btn btn-secondary" data-act="mb-report-parent" data-id="${esc(p.id)}">Raport PDF</button>`:''}</div></section>`).join('')||note('Belum ada program tersedia.')}</div></main>`+footer();}
async function mbOpenEval(id){const r=await mbParentCall('parentEvaluationOpen',{programId:id});if(r){mbEval=r.evaluation;mbDirty=false;nav('parent-evaluation-form');}}
function mbFormContent(e,editable){
 const filled=e.aspects.filter(a=>Number.isInteger(a.rating)).length;
 return `<section class="j-card mb-block"><div class="mb-form-head"><h2>Penilaian kebiasaan anak</h2><span>${filled}/${e.aspects.length}</span></div><div class="mb-progress"><i style="width:${e.aspects.length?100*filled/e.aspects.length:0}%"></i></div><p>1 = Perlu bimbingan · 5 = Sangat baik</p>${e.aspects.map(a=>`<div class="mb-aspect"><b>${esc(a.text)}</b><div class="mb-rating" role="group" aria-label="${esc(a.text)}">${mbRatingNames.map((name,i)=>`<button type="button" class="${a.rating===i+1?'on':''}" aria-label="${i+1} – ${name}" aria-pressed="${a.rating===i+1}" data-act="mb-rate" data-id="${esc(a.id)}" data-val="${i+1}" ${editable?'':'disabled'}>${i+1}</button>`).join('')}</div><small>${a.rating?mbRatingNames[a.rating-1]:'Belum dinilai'}</small></div>`).join('')}</section><section class="j-card mb-block"><h2>Catatan orang tua</h2><label for="mb-positive">${esc(e.positiveLabel||'Hal baik yang sudah berkembang')}</label><textarea id="mb-positive" maxlength="500" placeholder="Tuliskan catatan…" ${editable?'':'readonly'}>${esc(e.positive)}</textarea><label for="mb-improvement">${esc(e.improvementLabel||'Hal yang perlu ditingkatkan')}</label><textarea id="mb-improvement" maxlength="500" placeholder="Tuliskan catatan…" ${editable?'':'readonly'}>${esc(e.improvement)}</textarea></section>`;
}
function mbEvaluationForm(){const e=mbEval;return header()+`<main class="j-shell mb-page"><button class="btn btn-secondary" data-act="mb-evaluations">${ico('back')} Kembali ke evaluasi</button><div class="mb-title"><h1>${esc(e.program.name)}</h1><p>${esc(session.kid.name)} · ${esc(p3Period(e.program))}</p>${mbBadge(e.status)}</div>${e.editable?'':note(e.status==='SUBMITTED'?'Evaluasi telah dikirim dan tidak dapat diubah.':'Evaluasi dikelola oleh wali yang memulai draf.','warning')}${e.guardian?`<p class="hint">Diisi oleh ${esc(e.guardian)}</p>`:''}${mbFormContent(e,e.editable)}${e.editable?`<div class="j-card mb-actions"><p>Simpan draf untuk dilanjutkan lain waktu. Submit mengunci hasil evaluasi.</p><div class="actions"><button class="btn btn-secondary" data-act="mb-eval-save">Simpan draf</button><button class="btn btn-primary" data-act="mb-eval-confirm" ${e.aspects.length&&e.aspects.every(a=>Number.isInteger(a.rating))?'':'disabled'}>Submit evaluasi</button></div></div>`:''}</main>`+footer();}
async function mbSaveEval(submit){const e=mbEval;if(!e?.editable)return;closeModal();const r=await mbParentCall(submit?'parentEvaluationSubmit':'parentEvaluationSave',{programId:e.program.id,revision:e.revision,templateRevision:e.templateRevision,ratings:e.aspects.map(a=>({id:a.id,rating:a.rating})),positive:e.positive,improvement:e.improvement});if(r){mbEval=r.evaluation;mbDirty=false;sfx(submit?'star':'tick');toast(submit?'Evaluasi berhasil dikirim.':'Draf evaluasi tersimpan.');render(false);}}
async function mbOpenAdmin(id=''){const r=await request('adminMonitoring',payload({programId:id}),{protected:true});if(r&&session?.role==='admin'){if(mbAdmin?.programId!==r.programId){mbListPages.monitor=1;mbMonitorSearch='';mbMonitorStatus='all';}mbAdmin=r;adminTab='evaluation';render();}}
function mbAdminPanel(){const r=mbAdmin;if(!r)return note('Silakan muat ulang monitoring.');const s=r.summary,p=r.programs.find(x=>x.id===r.programId);return `<div class="mb-title"><p class="eyebrow">Monitoring program</p><h2>Evaluasi & pencapaian siswa</h2><p>Ringkasan jurnal dan evaluasi final per program.</p></div>${!s?note('Belum ada program terbit.'):`${mbProgramSelect(r,'mb-admin')}${mbKpis([['Siswa sasaran',s.students,'Akun aktif sesuai sekolah'],['Siswa berpartisipasi',s.participants,'Pernah mengirim jurnal'],['Jurnal terverifikasi',s.verified,'Seluruh siswa sasaran'],['Evaluasi final',s.evaluated+' / '+s.students,p.evaluationOpen?'Program telah berakhir':'Evaluasi belum dibuka']])}<section class="j-card mb-block"><h2>Daftar pencapaian</h2><p>${s.pending} jurnal menunggu verifikasi · ${p.evaluationOpen?'Evaluasi sudah dibuka':'Evaluasi belum dibuka'}</p><div class="mb-directory-filter mb-monitor-filter">${mbSearchBox('mb-monitor-search',mbMonitorSearch,'Cari nama atau sekolah')}<select id="mb-monitor-status" aria-label="Status evaluasi">${p3Options([['all','Semua status'],['SUBMITTED','Evaluasi final'],['NEW','Belum final']],mbMonitorStatus)}</select></div><div id="mb-monitor-list">${mbMonitorRows()}</div></section>`}`;}
function mbMonitorRows(){
 const r=mbAdmin;if(!r?.summary)return '';
 const p=r.programs.find(x=>x.id===r.programId),q=mbMonitorSearch.trim().toLowerCase(),page=mbPage('monitor',r.students.filter(k=>(!q||[k.name,k.school].join(' ').toLowerCase().includes(q))&&(mbMonitorStatus==='all'||(mbMonitorStatus==='SUBMITTED'?k.evaluation==='SUBMITTED':k.evaluation!=='SUBMITTED'))));
 return mbPageSummary(page)+`<div class="mb-list">${page.rows.map(k=>`<div class="mb-student"><div><h3>${esc(k.name)}</h3><small>${esc(k.school)}</small></div>${p.evaluationOpen?mbBadge(k.evaluation):'<span class="status neutral">Terkunci</span>'}<div class="mb-student-metrics"><span><b>${k.verified}</b> terverifikasi</span><span><b>${k.pending}</b> menunggu</span><span><b>${p5Num(k.points)}</b> poin</span></div>${p.evaluationOpen?`<div class="mb-report-actions">${k.evaluation==='SUBMITTED'?'<button class="btn btn-secondary btn-sm" data-act="mb-admin-detail" data-id="'+esc(k.id)+'">Lihat evaluasi</button>':''}<button class="btn btn-secondary btn-sm" data-act="mb-report-admin" data-id="${esc(k.id)}">Raport PDF</button></div>`:''}</div>`).join('')||note('Tidak ada siswa sasaran.')}</div>`+mbPager(page);
}
async function mbAdminDetail(id){const r=await request('adminEvaluationDetail',payload({programId:mbAdmin.programId,studentId:id}),{protected:true});if(r){const e=r.evaluation;showModal(`<h3>${esc(e.student)}</h3><p>${esc(e.program.name)} · ${esc(e.guardian)}</p>${mbFormContent(e,false)}<div class="actions"><button class="btn btn-primary" data-act="close-modal">Tutup</button></div>`);}}

document.addEventListener('input',e=>{if(mbEval?.editable&&['mb-positive','mb-improvement'].includes(e.target.id)){mbEval[e.target.id==='mb-positive'?'positive':'improvement']=e.target.value;mbDirty=true;}});
document.addEventListener('change',e=>{if(e.target.id==='mb-program'){const id=e.target.value;if(e.target.dataset.mbAction==='mb-admin')mbOpenAdmin(id);else p5GuardReview(()=>mbOpenDash(id));}});
document.addEventListener('focusin',e=>{if(mukiModalOpen||currentDrawer)mukiKeepFocusedVisible()});
window.visualViewport?.addEventListener('resize',mukiViewport);window.visualViewport?.addEventListener('scroll',mukiViewport);window.addEventListener?.('resize',mukiViewport);mukiViewport();
render();


// Admin program-specific evaluation builder, kept in memory until Save.
async function mbOpenTemplate(id){
 if(session?.role!=='admin')return;
 const token=session.token,r=await request('adminEvalTemplateGet',payload({programId:id}),{protected:true});
 if(!r?.template||session?.token!==token)return;
 mbTemplate={...r.template,items:r.template.aspects.map(a=>a.text)};
 mbTemplateModal();
}
function mbTemplateRows(){
 const t=mbTemplate;if(!t)return '';
 return t.items.map((text,i)=>`<div class="mb-template-item"><div class="mb-template-item-head"><label for="mb-template-aspect-${i}">Aspek ${i+1}</label>${t.locked?'':`<div class="mb-template-controls"><button type="button" class="btn btn-secondary btn-sm" aria-label="Naikkan aspek ${i+1}" data-act="mb-template-up" data-id="${i}" ${i===0?'disabled':''}>↑</button><button type="button" class="btn btn-secondary btn-sm" aria-label="Turunkan aspek ${i+1}" data-act="mb-template-down" data-id="${i}" ${i===t.items.length-1?'disabled':''}>↓</button><button type="button" class="btn btn-secondary btn-sm mb-template-remove" aria-label="Hapus aspek ${i+1}" data-act="mb-template-remove" data-id="${i}" ${t.items.length===1?'disabled':''}>${ico('x')}</button></div>`}</div><textarea id="mb-template-aspect-${i}" data-template-index="${i}" rows="2" maxlength="160" placeholder="Contoh: Melaksanakan shalat tepat waktu" ${t.locked?'readonly':''}>${esc(text)}</textarea></div>`).join('');
}
function mbTemplateModal(){
 const t=mbTemplate;if(!t)return;
 showModal(`<h3>Lembar evaluasi program</h3><p><b>${esc(t.program.name)}</b></p><div class="mb-template-status"><span class="status ${t.source==='CUSTOM'?'active':'neutral'}">${t.source==='CUSTOM'?'Template program':'Template standar'}</span>${t.locked?'<span class="status neutral">Terkunci</span>':''}</div>${t.locked?note('Sudah ada evaluasi siswa. Isi lembar dikunci agar semua siswa dinilai dengan aspek yang sama.','warning'):'<p class="hint">Susun aspek khusus program ini. Setelah evaluasi pertama tersimpan, perubahan dikunci.</p>'}<div class="toolbar mb-template-toolbar"><div><h4>Aspek penilaian</h4><small>Skala 1–5 · ${t.items.length} aspek</small></div>${t.locked?'':p3Button(ico('plus')+' Tambah aspek','mb-template-add','','',true)}</div><div id="mb-template-rows">${mbTemplateRows()}</div><div class="mb-template-notes"><h4>Pertanyaan catatan wali</h4><label for="mb-template-positive">Catatan pertama</label><input id="mb-template-positive" maxlength="120" value="${esc(t.positiveLabel)}" ${t.locked?'readonly':''}><label for="mb-template-improvement">Catatan kedua</label><input id="mb-template-improvement" maxlength="120" value="${esc(t.improvementLabel)}" ${t.locked?'readonly':''}></div><div id="mb-template-error" role="alert"></div>${t.locked?'<button class="btn btn-secondary block" data-act="close-modal">Tutup</button>':`<button type="button" class="btn btn-secondary block" data-act="mb-template-default">Gunakan template standar</button><div class="actions"><button class="btn btn-secondary" data-act="close-modal">Batal</button><button class="btn btn-primary" data-act="mb-template-save">Simpan evaluasi</button></div>`}`,'mb-template-modal');
}
function mbTemplateChange(kind,id=''){
 const t=mbTemplate;if(!t||t.locked)return;
 const i=Number(id);
 if(kind==='add'){if(t.items.length>=30){toast('Maksimal 30 aspek.');return;}t.items.push('');}
 else if(kind==='default'){t.items=t.defaults.aspects.map(a=>a.text);t.positiveLabel=t.defaults.positiveLabel;t.improvementLabel=t.defaults.improvementLabel;}
 else if(!Number.isInteger(i)||i<0||i>=t.items.length)return;
 else if(kind==='remove'&&t.items.length>1)t.items.splice(i,1);
 else if(kind==='up'&&i>0)[t.items[i-1],t.items[i]]=[t.items[i],t.items[i-1]];
 else if(kind==='down'&&i<t.items.length-1)[t.items[i+1],t.items[i]]=[t.items[i],t.items[i+1]];
 mbTemplateModal();sfx('tick');
 if(kind==='add')document.getElementById('mb-template-aspect-'+(t.items.length-1))?.focus?.();
}
document.addEventListener('input',e=>{
 const t=mbTemplate,x=e.target;if(!t||t.locked)return;
 if(x.id?.startsWith('mb-template-aspect-')){const i=Number(x.id.slice('mb-template-aspect-'.length));if(Number.isInteger(i)&&i>=0&&i<t.items.length)t.items[i]=x.value;}
 else if(x.id==='mb-template-positive')t.positiveLabel=x.value;
 else if(x.id==='mb-template-improvement')t.improvementLabel=x.value;
});
async function mbSaveTemplate(){
 const t=mbTemplate;if(!t||t.locked||session?.role!=='admin')return;
 const err=msg=>{const x=$('#mb-template-error');if(x){x.innerHTML=note(msg,'error');x.scrollIntoView?.({block:'nearest'});}};
 const aspects=t.items.map(x=>x.trim());
 if(aspects.some(x=>x.length<2)||t.positiveLabel.trim().length<2||t.improvementLabel.trim().length<2){err('Isi semua aspek dan kedua pertanyaan catatan.');return;}
 if(new Set(aspects.map(x=>x.toLowerCase().replace(/\s+/g,' '))).size!==aspects.length){err('Aspek penilaian tidak boleh duplikat.');return;}
 const r=await request('adminEvalTemplateSave',payload({programId:t.program.id,revision:t.revision,aspects,positiveLabel:t.positiveLabel.trim(),improvementLabel:t.improvementLabel.trim()}),{protected:true,error:e=>err(e.message)});
 if(r){closeModal();toast('Lembar evaluasi program tersimpan.');sfx('tring');}
}
// Download generated in memory from the authenticated report endpoint; never cached.
function mbLoadPdfLib(){
 if(window.PDFLib)return Promise.resolve(window.PDFLib);
 if(!mbPdfLoad)mbPdfLoad=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='./vendor/pdf-lib.bundle.js?v=6.2.3';
  script.onload=()=>window.PDFLib?resolve(window.PDFLib):reject(Error('Modul PDF tidak tersedia.'));
  script.onerror=()=>{script.remove();reject(Error('Modul PDF gagal dimuat. Periksa koneksi internet.'));};
  document.head.appendChild(script);
 }).catch(e=>{mbPdfLoad=null;throw e;});
 return mbPdfLoad;
}
async function mbOpenReport(parent,id){
 if(busy||!session||(parent?!parentAccess:session.role!=='admin'||!mbAdmin?.programId))return;
 const token=session.token,g=parent?parentAccess.token:'',programId=parent?id:mbAdmin.programId;
 const same=()=>session?.token===token&&(parent?parentAccess?.token===g:session?.role==='admin');
 const action=parent?'parentProgramReport':'adminProgramReport';
 const r=parent?await mbParentCall(action,{programId}):await request(action,payload({programId,studentId:id}),{protected:true});
 if(!r?.report||!same())return;
 let bytes;
 setBusy(true,action);
 try{
  const lib=await mbLoadPdfLib();
  const logo=await fetch('./assets/icon-192.png').then(x=>x.ok?x.arrayBuffer():null).catch(()=>null);
  bytes=await window.MisiBaikReport.build(r.report,lib,{logo});
 }catch(e){if(same())toast('Raport gagal dibuat. '+(e.message||'Silakan coba lagi.'));}
 finally{setBusy(false);}
 if(!bytes||!same())return;
 const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
 const name=window.MisiBaikReport.filename(r.report);
 showModal(`<div class="success-round">${ico('check')}</div><h3>Raport siap dicetak</h3><p>${esc(r.report.student.name)} · ${esc(r.report.program.name)}</p>${r.report.evaluation.status!=='SUBMITTED'?note('Evaluasi wali belum final. Raport memuat data pencapaian saat ini.','warning'):''}<div class="mb-report-actions"><a class="btn btn-primary" href="${esc(url)}" download="${esc(name)}">Unduh PDF</a><a class="btn btn-secondary" href="${esc(url)}" target="_blank" rel="noopener">Buka PDF</a></div><p class="hint">Buka PDF untuk mencetak atau menyimpan melalui penampil PDF HP. Raport berisi data pribadi anak.</p><button class="btn btn-secondary block" data-act="close-modal">Tutup</button>`,'mb-report-ready');
 mbReportUrl=url;sfx('star');
}

})();
