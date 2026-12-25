/* PUBLIC SYNTHETIC DEMO ONLY. No live backend or production credentials. Data resets at reload. */
;
function assert(x,m){if(!x)throw Error(m||"Demo assertion");}assert.equal=(a,b,m)=>assert(a===b,m);
;
/* SHA-256 / HMAC adapter for the DEMO worker. Not production authentication. */
function demoSha256(bytes){
 const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
 const H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
 const p=new Uint8Array(Math.ceil((bytes.length+9)/64)*64);p.set(bytes);p[bytes.length]=128;
 const dv=new DataView(p.buffer);dv.setUint32(p.length-8,Math.floor(bytes.length*8/4294967296));dv.setUint32(p.length-4,bytes.length*8);
 const ro=(v,n)=>(v>>>n)|(v<<(32-n));const w=new Uint32Array(64);
 for(let i=0;i<p.length;i+=64){
  for(let j=0;j<16;j++)w[j]=dv.getUint32(i+j*4);
  for(let j=16;j<64;j++){const a=w[j-15],b=w[j-2];w[j]=(w[j-16]+(ro(a,7)^ro(a,18)^(a>>>3))+w[j-7]+(ro(b,17)^ro(b,19)^(b>>>10)))>>>0}
  let [a,b,c,d,e,f,g,h]=H;
  for(let j=0;j<64;j++){const t1=(h+(ro(e,6)^ro(e,11)^ro(e,25))+((e&f)^(~e&g))+K[j]+w[j])>>>0,t2=((ro(a,2)^ro(a,13)^ro(a,22))+((a&b)^(a&c)^(b&c)))>>>0;h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0}
  [a,b,c,d,e,f,g,h].forEach((v,j)=>H[j]=(H[j]+v)>>>0)
 }
 const out=new Uint8Array(32),view=new DataView(out.buffer);H.forEach((v,i)=>view.setUint32(i*4,v));return out;
}
function demoHmac(v,k){
 const te=new TextEncoder(),message=te.encode(v);let key=te.encode(k);if(key.length>64)key=demoSha256(key);
 const inner=new Uint8Array(64+message.length),outer=new Uint8Array(96);
 for(let i=0;i<64;i++){inner[i]=(key[i]||0)^54;outer[i]=(key[i]||0)^92}
 inner.set(message,64);outer.set(demoSha256(inner),64);return Array.from(demoSha256(outer),x=>x>127?x-256:x);
}

;
class Range {
 constructor(sheet,row,col,rows,cols){Object.assign(this,{sheet,row,col,rows,cols});}
 getValues(){return Array.from({length:this.rows},(_,i)=>Array.from({length:this.cols},(_,j)=>this.sheet.cells[this.row+i-1]?.[this.col+j-1]??''))}
 setValues(v){assert.equal(v.length,this.rows);assert.equal(v[0].length,this.cols);for(let i=0;i<this.rows;i++)for(let j=0;j<this.cols;j++){const r=this.row+i-1,c=this.col+j-1;this.sheet.cells[r]||=[];this.sheet.cells[r][c]=v[i][j]}return this}
 setBackground(){return this}setFontColor(){return this}setFontWeight(){return this}setWrap(){return this}setNumberFormat(){return this}setNumberFormats(){return this}
}
class Sheet{
 constructor(name){this.name=name;this.cells=[];this.maxRows=1000;this.maxCols=26}
 getName(){return this.name}getLastRow(){return this.cells.length}getLastColumn(){return Math.max(0,...this.cells.map(r=>r.length))}getMaxColumns(){return this.maxCols}getMaxRows(){return this.maxRows}getRange(...a){return new Range(this,...a)}insertColumnsAfter(_,n){this.maxCols+=n}insertRowsAfter(_,n){this.maxRows+=n}setFrozenRows(){}setColumnWidths(){}setColumnWidth(){}
}
const sheets=new Map(),props=new Map();let locked=false;
const MockDate=Date;
const ss={getId:()=> 'fake-ss',getSheetByName:n=>sheets.get(n),insertSheet:n=>{assert(!sheets.has(n));const s=new Sheet(n);sheets.set(n,s);return s},setSpreadsheetTimeZone(tz){this.timezone=tz}};
const services={Date:MockDate,SpreadsheetApp:{getActiveSpreadsheet:()=>ss,openById:id=>{assert.equal(id,'fake-ss');return ss},flush(){}},PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k),setProperties:o=>Object.entries(o).forEach(([k,v])=>props.set(k,v)),deleteProperty:k=>props.delete(k)})},LockService:{getScriptLock:()=>({waitLock(){assert(!locked);locked=true},tryLock(){assert(!locked);locked=true;return true},releaseLock(){assert(locked);locked=false}})},Utilities:{getUuid:()=>crypto.randomUUID(),computeHmacSha256Signature:(v,k)=>demoHmac(v,k),Charset:{UTF_8:'UTF_8'},formatDate:d=>new Date(d.getTime()+7*3600000).toISOString().slice(0,10)},console:{log(){},error(){}}};

;
const {SpreadsheetApp,PropertiesService,LockService,Utilities}=services;
;
/**
 * MuKi - Fase 1: Google Sheets database foundation.
 * Tempel di Apps Script yang terikat ke Google Sheets kosong.
 * Jalankan initializeMuKi_ dari editor. Jangan deploy sebagai web app pada fase ini.
 * Tidak menciptakan akun/PIN demo dan tidak menghapus data.
 */
const MUKI_SCHEMA_VERSION = '1';
const MUKI_TIMEZONE = 'Asia/Jakarta';

// Kolom pertama selalu primary key. Referensi antar-sheet adalah IDs, bukan nomor baris.
const MUKI_SCHEMA = {
  Settings: ['SettingKey','Value','Description'],
  Schools: ['SchoolId','SchoolName','IsActive','SortOrder'],
  Students: ['StudentId','Username','FullName','Gender','BirthDate','SchoolId','Grade','Email','Phone','FamilyCodeRequested','GuardianConsentAt','Status','RegisteredAt','ApprovedAt','ApprovedBy','RejectReason','UpdatedAt'],
  Guardians: ['GuardianId','FullName','Phone','Email','FamilyCode','Status','CreatedAt','UpdatedAt'],
  StudentGuardians: ['MappingId','StudentId','GuardianId','Relationship','IsVerified','VerifiedAt','VerifiedBy','CreatedAt','RevokedAt'],
  Admins: ['AdminId','Username','FullName','Email','IsActive','CreatedAt','UpdatedAt'],
  Credentials: ['CredentialId','ActorType','ActorId','SecretHash','Salt','Algorithm','WorkFactor','IsActive','ChangedAt','CredentialVersion'],
  ActivationTokens: ['ActivationId','ActorType','ActorId','Purpose','TokenHash','Salt','ExpiresAt','UsedAt','FailedAttempts','IssuedBy','CreatedAt','RevokedAt'],
  AuthSessions: ['SessionId','ActorType','ActorId','StudentContextId','ParentSessionId','TokenHash','CredentialVersion','CreatedAt','LastSeenAt','ExpiresAt','RevokedAt'],
  LoginAttempts: ['AttemptKey','ActorType','WindowStart','FailedCount','LockedUntil','UpdatedAt'],
  Programs: ['ProgramId','ProgramName','Description','PeriodType','StartDate','EndDate','WeekdaysOnly','SchoolId','Status','ActiveCatalogVersionId','Icon','CreatedAt','UpdatedAt'],
  CatalogVersions: ['CatalogVersionId','ProgramId','VersionNo','Status','CreatedAt','CreatedBy','PublishedAt'],
  Categories: ['CategoryId','CatalogVersionId','CategoryName','SortOrder','IsActive'],
  Subcategories: ['SubcategoryId','CategoryId','SubcategoryName','Weight','Color','Icon','SortOrder','IsActive'],
  Tasks: ['TaskId','SubcategoryId','TaskName','InputType','Weight','TargetMode','TargetMinutes','SortOrder','IsActive'],
  JournalHeaders: ['JournalId','StudentId','ProgramId','JournalDate','CatalogVersionId','Status','IsHoliday','CreatedAt','UpdatedAt','SubmittedAt','VerifiedAt','VerifiedBy','Points','Stars','VersionNo'],
  JournalTasks: ['JournalTaskId','JournalId','TaskId','IsChecked','TargetMinutesSnapshot','Decision','DecisionAt','DecisionBy','UpdatedAt'],
  JournalSessions: ['SessionId','JournalTaskId','Minutes','Note','CreatedAt','IsDeleted'],
  PointLedger: ['LedgerId','IdempotencyKey','StudentId','EventType','SourceId','PointDelta','CreatedAt','CreatedBy'],
  RewardCatalog: ['RewardId','RewardName','Unit','QuantityPerStep','CostPerStep','WeeklyCap','MaxStepsPerRedeem','Description','IsActive','SortOrder'],
  Vouchers: ['VoucherId','StudentId','RewardId','RewardNameSnapshot','UnitSnapshot','Quantity','PointCost','Status','RedeemedAt','ProcessedAt','ProcessedBy','RedeemRequestKey'],
  QuizQuestions: ['QuestionId','Category','GradeMin','GradeMax','QuestionText','OptionsJson','CorrectOption','ImageAssetKey','Explanation','IsActive'],
  QuizAttempts: ['AttemptId','VoucherId','StudentId','StartedAt','FinishedAt','CorrectCount','QuestionCount','Status'],
  QuizAnswers: ['AnswerId','AttemptId','QuestionId','QuestionSnapshotJson','OptionsSnapshotJson','SelectedOption','IsCorrect','AnsweredAt'],
  EvaluationAspects: ['AspectId','AspectText','SortOrder','IsActive'],
  EvaluationHeaders: ['EvaluationId','StudentId','ProgramId','PeriodKey','PeriodStart','PeriodEnd','GuardianId','Status','PositiveNotes','ImprovementNotes','CreatedAt','UpdatedAt','SubmittedAt','VersionNo'],
  EvaluationDetails: ['EvaluationDetailId','EvaluationId','AspectId','AspectTextSnapshot','Rating','UpdatedAt'],
  AuditLog: ['AuditId','EventAt','ActorType','ActorId','Action','EntityType','EntityId','RequestId','Result','Summary']
};

// Semua master dari prototype. Program periode tetap belum aktif hingga tanggal aktual ditentukan.
const MUKI_PROGRAMS = [
  ['school','Program Libur Sekolah','Jurnal kegiatan selama liburan sekolah.','FIXED',true,'calendar'],
  ['ramadhan','Program Ramadhan','Kebiasaan baik dan ibadah di bulan Ramadhan.','FIXED',false,'moon'],
  ['home','Program Harian di Rumah','Bangun kebiasaan baik setiap hari di rumah.','MONTHLY',false,'home']
];
const MUKI_SCHOOLS = [
  ['school-albina','SDIT Al-Bina',true,1],
  ['school-annajah','SDIT Annajah',true,2],
  ['school-sahabati','SDIT Sahabat Ilmu',true,3]
];
const MUKI_CATEGORY_TEMPLATES = [
  ['faith',"Ibadah & Al-Qur'an"],['character','Akhlak & Kemandirian']
];
const MUKI_SUBCATEGORY_TEMPLATES = [
  ['ibadah','faith','Ibadah Harian',50,'green','sun'],
  ['akhlak','character','Akhlak dan Bakti',30,'coral','heart'],
  ['murajaah','faith',"Murajaah Al-Qur'an",20,'purple','book']
];
const MUKI_TASK_TEMPLATES = [
  [
    "subuh",
    "ibadah",
    "Shalat Subuh",
    3,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "zuhur",
    "ibadah",
    "Shalat Zuhur",
    3,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "asar",
    "ibadah",
    "Shalat Asar",
    3,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "magrib",
    "ibadah",
    "Shalat Magrib",
    3,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "isya",
    "ibadah",
    "Shalat Isya",
    3,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "dzpagi",
    "ibadah",
    "Dzikir pagi",
    2,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "dzpetang",
    "ibadah",
    "Dzikir petang",
    2,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "quran",
    "ibadah",
    "Membaca Al-Qur'an",
    2,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "dhuha",
    "ibadah",
    "Shalat Dhuha (sunnah)",
    1,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "doa",
    "ibadah",
    "Membaca doa harian",
    1,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "tidur",
    "akhlak",
    "Merapikan tempat tidur",
    1,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "sapu",
    "akhlak",
    "Menyapu atau mengepel",
    1,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "piring",
    "akhlak",
    "Mencuci piring sendiri",
    1,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "sepatu",
    "akhlak",
    "Merapikan sepatu/barang",
    1,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "makanan",
    "akhlak",
    "Membantu menyiapkan makanan",
    1,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "minum",
    "akhlak",
    "Mengambilkan minum orang tua",
    2,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "pijat",
    "akhlak",
    "Memijat pundak Ayah/Bunda",
    2,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "adik",
    "akhlak",
    "Membantu adik/anggota keluarga",
    2,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "sopan",
    "akhlak",
    "Berbicara sopan dan lembut",
    3,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "lisan",
    "akhlak",
    "Menjaga lisan, tidak berbohong",
    3,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "izin",
    "akhlak",
    "Meminta izin saat akan bermain",
    2,
    "CHECK",
    "NONE",
    ""
  ],
  [
    "murajaah",
    "murajaah",
    "Murajaah Al-Qur'an",
    1,
    "DURATION",
    "GRADE",
    ""
  ]
];
const MUKI_REWARDS = [
  ['tv','Jatah Menonton','menit',30,100,180,2,'Waktu menonton bersama izin Ayah/Bunda.',true,1],
  ['saku','Uang Jajan','rupiah',5000,100,20000,2,'Voucher uang jajan yang bisa ditukarkan kepada wali.',true,2],
  ['quiz','Game Kuis','ronde',1,20,7,1,'Buka satu ronde Kuis Bintang dan uji pengetahuanmu.',true,3]
];
const MUKI_ASPECTS = [
  [
    "a1",
    "Menjaga shalat lima waktu"
  ],
  [
    "a2",
    "Membaca dan murajaah Al-Qur'an"
  ],
  [
    "a3",
    "Disiplin bangun dan tidur"
  ],
  [
    "a4",
    "Mandiri merawat diri dan barang"
  ],
  [
    "a5",
    "Membantu pekerjaan rumah"
  ],
  [
    "a6",
    "Sopan dan hormat kepada orang tua"
  ],
  [
    "a7",
    "Jujur dan bertanggung jawab"
  ],
  [
    "a8",
    "Menjaga lisan dan perilaku"
  ],
  [
    "a9",
    "Bijak menggunakan gawai"
  ]
];

/**
 * Jalankan dari editor, pada spreadsheet kosong/khusus MuKi.
 * Menggunakan kunci script dan operasi batch; tidak mereset tabel lama.
 */
function initializeMuKi_() {
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Buka Apps Script melalui Extensions > Apps Script pada Google Sheets MuKi.');
  const lock=LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const props=PropertiesService.getScriptProperties();
    const bound=props.getProperty('MUKI_SPREADSHEET_ID');
    if (bound && bound!==ss.getId()) throw new Error('Project ini sudah terikat ke spreadsheet lain.');
    const storedVersion=props.getProperty('MUKI_SCHEMA_VERSION');
    if (storedVersion && storedVersion!==MUKI_SCHEMA_VERSION) throw new Error('Versi schema berbeda; lakukan migration terlebih dahulu.');
    // Pemeriksaan sebelum membuat/mengubah sheet.
    for (const [name,columns] of Object.entries(MUKI_SCHEMA)) {
      const sheet=ss.getSheetByName(name);
      if (sheet && sheet.getLastRow()>0) assertHeaders_(sheet,columns);
    }
    ss.setSpreadsheetTimeZone(MUKI_TIMEZONE);
    const created=[];
    for (const [name,columns] of Object.entries(MUKI_SCHEMA)) {
      let sheet=ss.getSheetByName(name);
      if (!sheet) { sheet=ss.insertSheet(name); created.push(name); }
      if (sheet.getMaxColumns()<columns.length) sheet.insertColumnsAfter(sheet.getMaxColumns(),columns.length-sheet.getMaxColumns());
      if (!sheet.getLastRow()) {
        sheet.getRange(1,1,1,columns.length).setValues([columns]);
        sheet.getRange(1,1,1,columns.length).setBackground('#166b50').setFontColor('#ffffff').setFontWeight('bold').setWrap(true);
        sheet.setFrozenRows(1);
        sheet.setColumnWidths(1,columns.length,145);
        sheet.setColumnWidth(1,210);
      }
      formatDataColumns_(sheet,columns);
    }
    const added={};
    const seed=buildSeedRows_();
    for (const [name,rows] of Object.entries(seed)) added[name]=insertMissingSeedRows_(ss.getSheetByName(name),MUKI_SCHEMA[name],rows);
    SpreadsheetApp.flush();
    const result=validateSpreadsheet_(ss);
    if (!result.ok) throw new Error('Pemeriksaan dasar gagal: '+result.errors.join('; '));
    props.setProperties({'MUKI_SPREADSHEET_ID':ss.getId(),'MUKI_SCHEMA_VERSION':MUKI_SCHEMA_VERSION},false);
    console.log(JSON.stringify({ok:true,sheetCount:Object.keys(MUKI_SCHEMA).length,created,seedRowsAdded:added},null,2));
    return {ok:true,sheetCount:Object.keys(MUKI_SCHEMA).length,created,seedRowsAdded:added};
  } finally {
    lock.releaseLock();
  }
}

function buildSeedRows_() {
  const now=new Date().toISOString();
  const rows={
    Settings:[
      ['SchemaVersion',MUKI_SCHEMA_VERSION,'Versi struktur database'],
      ['TimeZone',MUKI_TIMEZONE,'Zona waktu untuk tanggal jurnal dan reward'],
      ['DailyMaxPoints',100,'Poin maksimal untuk satu jurnal terverifikasi'],
      ['StarThresholds','25,50,65,80,90','Ambang 1 sampai 5 bintang sebelum pembulatan'],
      ['GuardianPinDigits',6,'Jumlah digit PIN pribadi orang tua'],
      ['StudentPinDigits',6,'Jumlah digit PIN siswa'],
      ['GuardianActivationMinutes',15,'Masa berlaku kode aktivasi wali (rencana)'],
      ['GuardianIdleMinutes',5,'Timeout ruang orang tua (rencana; dapat disesuaikan)']
    ],
    Schools:MUKI_SCHOOLS,
    Programs:[],CatalogVersions:[],Categories:[],Subcategories:[],Tasks:[],
    RewardCatalog:MUKI_REWARDS,
    EvaluationAspects:MUKI_ASPECTS.map((a,i)=>[a[0],a[1],i+1,true])
  };
  for (const [id,name,desc,period,weekdaysOnly,icon] of MUKI_PROGRAMS) {
    const versionId=id+'-v1';
    rows.Programs.push([id,name,desc,period,'','',weekdaysOnly,'','DRAFT',versionId,icon,now,now]);
    rows.CatalogVersions.push([versionId,id,1,'PUBLISHED',now,'SYSTEM',now]);
    MUKI_CATEGORY_TEMPLATES.forEach(([cid,label],i)=>rows.Categories.push([versionId+'-'+cid,versionId,label,i+1,true]));
    MUKI_SUBCATEGORY_TEMPLATES.forEach(([sid,cid,label,weight,color,icon],i)=>rows.Subcategories.push([versionId+'-'+sid,versionId+'-'+cid,label,weight,color,icon,i+1,true]));
    MUKI_TASK_TEMPLATES.forEach(([tid,sid,label,weight,type,targetMode,targetMinutes],i)=>rows.Tasks.push([versionId+'-'+tid,versionId+'-'+sid,label,type,weight,targetMode,targetMinutes,i+1,true]));
  }
  return rows;
}

function assertHeaders_(sheet,columns) {
  if (sheet.getLastColumn()!==columns.length) throw new Error('Header sheet '+sheet.getName()+' tidak sesuai. Tidak ada migrasi otomatis.');
  const actual=sheet.getRange(1,1,1,columns.length).getValues()[0];
  if (actual.some((v,i)=>String(v)!==columns[i])) throw new Error('Header sheet '+sheet.getName()+' berbeda. Backup dan periksa dahulu.');
}

function formatDataColumns_(sheet,columns) {
  // ID, username, nomor HP, kode keluarga dan tanggal ISO harus berupa text,
  // bukan angka/tanggal yang dikonversi otomatis oleh locale spreadsheet.
  const textColumns=columns.map((name,i)=>[name,i+1]).filter(([name])=>
    /(?:Id|Key|Date|At|Until|Hash|Salt|Email|Phone|Username|Code|Token|Json|VersionId)$/.test(name)
    || ['Value','Gender','Status','SecretHash','Purpose','ActorType','Decision','Rating','PeriodKey','SchoolId','ImageAssetKey','Description'].includes(name)
  );
  for (const [,col] of textColumns) sheet.getRange(2,col,Math.max(1,sheet.getMaxRows()-1),1).setNumberFormat('@');
}

function insertMissingSeedRows_(sheet,columns,rows) {
  if (!rows.length) return 0;
  const last=sheet.getLastRow();
  const existing=new Set(last>1?sheet.getRange(2,1,last-1,1).getValues().map(r=>String(r[0])):[]);
  const pending=rows.filter(r=>!existing.has(String(r[0])));
  if (!pending.length) return 0;
  const required=last+pending.length;
  if (required>sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(),required-sheet.getMaxRows());
  const values=pending.map(r=>{if(r.length!==columns.length)throw new Error('Seed kolom tidak sesuai: '+sheet.getName());return r;});
  sheet.getRange(last+1,1,values.length,columns.length).setValues(values);
  return values.length;
}

/** Validasi schema, primary key, dan FK master katalog. Jalankan dari editor. */
function validateMuKi_() {
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Spreadsheet MuKi tidak ditemukan.');
  const result=validateSpreadsheet_(ss);
  console.log(JSON.stringify(result,null,2));
  if (!result.ok) throw new Error('Validasi gagal. Lihat Execution log.');
  return result;
}

function validateSpreadsheet_(ss) {
  const errors=[],counts={},sets={},data={};
  for (const [name,columns] of Object.entries(MUKI_SCHEMA)) {
    const sheet=ss.getSheetByName(name);
    if(!sheet||!sheet.getLastRow()){errors.push('Sheet/header tidak tersedia: '+name);continue;}
    try{assertHeaders_(sheet,columns)}catch(e){errors.push(e.message);continue;}
    const n=sheet.getLastRow()-1;
    const records=n?sheet.getRange(2,1,n,columns.length).getValues():[];
    data[name]=records.map(row=>Object.fromEntries(columns.map((column,i)=>[column,row[i]])));
    const ids=new Set();records.forEach((r,i)=>{const id=String(r[0]).trim();if(!id)errors.push(name+' baris '+(i+2)+': primary key kosong');else if(ids.has(id))errors.push(name+' baris '+(i+2)+': primary key duplikat');ids.add(id);});
    counts[name]=records.length;sets[name]=ids;
  }
  const fk=(source,column,target,optional=false)=>{
    if(!data[source]||!sets[target])return;
    data[source].forEach((r,i)=>{const val=String(r[column]).trim();if(optional&&!val)return;if(!sets[target].has(val))errors.push(source+' baris '+(i+2)+': '+column+' tidak ditemukan di '+target);});
  };
  fk('Programs','SchoolId','Schools',true);
  fk('Programs','ActiveCatalogVersionId','CatalogVersions');
  fk('CatalogVersions','ProgramId','Programs');
  fk('Categories','CatalogVersionId','CatalogVersions');
  fk('Subcategories','CategoryId','Categories');
  fk('Tasks','SubcategoryId','Subcategories');
  fk('Students','SchoolId','Schools');
  fk('StudentGuardians','StudentId','Students');fk('StudentGuardians','GuardianId','Guardians');
  fk('JournalHeaders','StudentId','Students');fk('JournalHeaders','ProgramId','Programs');fk('JournalHeaders','CatalogVersionId','CatalogVersions');
  fk('JournalTasks','JournalId','JournalHeaders');fk('JournalTasks','TaskId','Tasks');
  fk('JournalSessions','JournalTaskId','JournalTasks');
  fk('PointLedger','StudentId','Students');fk('Vouchers','StudentId','Students');fk('Vouchers','RewardId','RewardCatalog');
  fk('QuizAttempts','StudentId','Students');fk('QuizAttempts','VoucherId','Vouchers');
  fk('QuizAnswers','AttemptId','QuizAttempts');fk('QuizAnswers','QuestionId','QuizQuestions');
  fk('EvaluationHeaders','StudentId','Students');fk('EvaluationHeaders','ProgramId','Programs');fk('EvaluationHeaders','GuardianId','Guardians');
  fk('EvaluationDetails','EvaluationId','EvaluationHeaders');fk('EvaluationDetails','AspectId','EvaluationAspects');
  const unique=(source,columns)=>{
    const keys=new Set();(data[source]||[]).forEach((r,i)=>{const k=JSON.stringify(columns.map(c=>String(r[c]).trim().toLowerCase()));if(keys.has(k))errors.push(source+' baris '+(i+2)+': kunci kombinasi duplikat ('+columns.join(', ')+')');keys.add(k);});
  };
  unique('Students',['Username']);unique('Admins',['Username']);unique('StudentGuardians',['StudentId','GuardianId']);
  unique('JournalHeaders',['StudentId','ProgramId','JournalDate']);unique('JournalTasks',['JournalId','TaskId']);
  unique('PointLedger',['IdempotencyKey']);unique('Vouchers',['RedeemRequestKey']);unique('EvaluationHeaders',['StudentId','ProgramId','PeriodKey']);
  unique('EvaluationDetails',['EvaluationId','AspectId']);unique('QuizAnswers',['AttemptId','QuestionId']);
  (data.Guardians||[]).forEach((r,i)=>{if(!String(r.Phone).trim()||!String(r.Email).trim())errors.push('Guardians baris '+(i+2)+': Phone dan Email wajib');});
  // Cross-reference: katalog yang aktif harus milik program itu sendiri.
  const versionToProgram=new Map((data.CatalogVersions||[]).map(r=>[String(r.CatalogVersionId),String(r.ProgramId)]));
  (data.Programs||[]).forEach((r,i)=>{if(versionToProgram.get(String(r.ActiveCatalogVersionId))!==String(r.ProgramId))errors.push('Programs baris '+(i+2)+': katalog bukan milik program ini');});
  (data.JournalHeaders||[]).forEach((r,i)=>{if(versionToProgram.get(String(r.CatalogVersionId))!==String(r.ProgramId))errors.push('JournalHeaders baris '+(i+2)+': versi katalog tidak sesuai program');});
  return {ok:errors.length===0,schemaVersion:MUKI_SCHEMA_VERSION,tableCount:Object.keys(MUKI_SCHEMA).length,counts,errors};
}

;
/*
 Copyright (c) 2012 Nevins Bartolomeo <nevins.bartolomeo@gmail.com>
 Copyright (c) 2012 Shane Girish <shaneGirish@gmail.com>
 Copyright (c) 2014 Daniel Wirtz <dcode@dcode.io>

 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
 notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
 notice, this list of conditions and the following disclaimer in the
 documentation and/or other materials provided with the distribution.
 3. The name of the author may not be used to endorse or promote products
 derived from this software without specific prior written permission.

 THIS SOFTWARE IS PROVIDED BY THE AUTHOR ``AS IS'' AND ANY EXPRESS OR
 IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
 OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
 IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT,
 INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
 NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF
 THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */

/**
 * @license bcrypt.js (c) 2013 Daniel Wirtz <dcode@dcode.io>
 * Released under the Apache License, Version 2.0
 * see: https://github.com/dcodeIO/bcrypt.js for details
 */
var MuKiBcrypt = (function() {
    "use strict";

    /**
     * bcrypt namespace.
     * @type {Object.<string,*>}
     */
    var bcrypt = {};

    /**
     * The random implementation to use as a fallback.
     * @type {?function(number):!Array.<number>}
     * @inner
     */
    var randomFallback = null;

    /**
     * Generates cryptographically secure random bytes.
     * @function
     * @param {number} len Bytes length
     * @returns {!Array.<number>} Random bytes
     * @throws {Error} If no random implementation is available
     * @inner
     */
    function random(len) {
        /* node */ if (typeof module !== 'undefined' && module && module['exports'])
            try {
                return require("crypto")['randomBytes'](len);
            } catch (e) {}
        /* WCA */ try {
            var a; (self['crypto']||self['msCrypto'])['getRandomValues'](a = new Uint32Array(len));
            return Array.prototype.slice.call(a);
        } catch (e) {}
        /* fallback */ if (!randomFallback)
            throw Error("Neither WebCryptoAPI nor a crypto module is available. Use bcrypt.setRandomFallback to set an alternative");
        return randomFallback(len);
    }

    // Test if any secure randomness source is available
    var randomAvailable = false;
    try {
        random(1);
        randomAvailable = true;
    } catch (e) {}

    // Default fallback, if any
    randomFallback = null;
    /**
     * Sets the pseudo random number generator to use as a fallback if neither node's `crypto` module nor the Web Crypto
     *  API is available. Please note: It is highly important that the PRNG used is cryptographically secure and that it
     *  is seeded properly!
     * @param {?function(number):!Array.<number>} random Function taking the number of bytes to generate as its
     *  sole argument, returning the corresponding array of cryptographically secure random byte values.
     * @see http://nodejs.org/api/crypto.html
     * @see http://www.w3.org/TR/WebCryptoAPI/
     */
    bcrypt.setRandomFallback = function(random) {
        randomFallback = random;
    };

    /**
     * Synchronously generates a salt.
     * @param {number=} rounds Number of rounds to use, defaults to 10 if omitted
     * @param {number=} seed_length Not supported.
     * @returns {string} Resulting salt
     * @throws {Error} If a random fallback is required but not set
     * @expose
     */
    bcrypt.genSaltSync = function(rounds, seed_length) {
        rounds = rounds || GENSALT_DEFAULT_LOG2_ROUNDS;
        if (typeof rounds !== 'number')
            throw Error("Illegal arguments: "+(typeof rounds)+", "+(typeof seed_length));
        if (rounds < 4)
            rounds = 4;
        else if (rounds > 31)
            rounds = 31;
        var salt = [];
        salt.push("$2a$");
        if (rounds < 10)
            salt.push("0");
        salt.push(rounds.toString());
        salt.push('$');
        salt.push(base64_encode(random(BCRYPT_SALT_LEN), BCRYPT_SALT_LEN)); // May throw
        return salt.join('');
    };

    /**
     * Asynchronously generates a salt.
     * @param {(number|function(Error, string=))=} rounds Number of rounds to use, defaults to 10 if omitted
     * @param {(number|function(Error, string=))=} seed_length Not supported.
     * @param {function(Error, string=)=} callback Callback receiving the error, if any, and the resulting salt
     * @returns {!Promise} If `callback` has been omitted
     * @throws {Error} If `callback` is present but not a function
     * @expose
     */
    bcrypt.genSalt = function(rounds, seed_length, callback) {
        if (typeof seed_length === 'function')
            callback = seed_length,
            seed_length = undefined; // Not supported.
        if (typeof rounds === 'function')
            callback = rounds,
            rounds = undefined;
        if (typeof rounds === 'undefined')
            rounds = GENSALT_DEFAULT_LOG2_ROUNDS;
        else if (typeof rounds !== 'number')
            throw Error("illegal arguments: "+(typeof rounds));

        function _async(callback) {
            nextTick(function() { // Pretty thin, but salting is fast enough
                try {
                    callback(null, bcrypt.genSaltSync(rounds));
                } catch (err) {
                    callback(err);
                }
            });
        }

        if (callback) {
            if (typeof callback !== 'function')
                throw Error("Illegal callback: "+typeof(callback));
            _async(callback);
        } else
            return new Promise(function(resolve, reject) {
                _async(function(err, res) {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve(res);
                });
            });
    };

    /**
     * Synchronously generates a hash for the given string.
     * @param {string} s String to hash
     * @param {(number|string)=} salt Salt length to generate or salt to use, default to 10
     * @returns {string} Resulting hash
     * @expose
     */
    bcrypt.hashSync = function(s, salt) {
        if (typeof salt === 'undefined')
            salt = GENSALT_DEFAULT_LOG2_ROUNDS;
        if (typeof salt === 'number')
            salt = bcrypt.genSaltSync(salt);
        if (typeof s !== 'string' || typeof salt !== 'string')
            throw Error("Illegal arguments: "+(typeof s)+', '+(typeof salt));
        return _hash(s, salt);
    };

    /**
     * Asynchronously generates a hash for the given string.
     * @param {string} s String to hash
     * @param {number|string} salt Salt length to generate or salt to use
     * @param {function(Error, string=)=} callback Callback receiving the error, if any, and the resulting hash
     * @param {function(number)=} progressCallback Callback successively called with the percentage of rounds completed
     *  (0.0 - 1.0), maximally once per `MAX_EXECUTION_TIME = 100` ms.
     * @returns {!Promise} If `callback` has been omitted
     * @throws {Error} If `callback` is present but not a function
     * @expose
     */
    bcrypt.hash = function(s, salt, callback, progressCallback) {

        function _async(callback) {
            if (typeof s === 'string' && typeof salt === 'number')
                bcrypt.genSalt(salt, function(err, salt) {
                    _hash(s, salt, callback, progressCallback);
                });
            else if (typeof s === 'string' && typeof salt === 'string')
                _hash(s, salt, callback, progressCallback);
            else
                nextTick(callback.bind(this, Error("Illegal arguments: "+(typeof s)+', '+(typeof salt))));
        }

        if (callback) {
            if (typeof callback !== 'function')
                throw Error("Illegal callback: "+typeof(callback));
            _async(callback);
        } else
            return new Promise(function(resolve, reject) {
                _async(function(err, res) {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve(res);
                });
            });
    };

    /**
     * Compares two strings of the same length in constant time.
     * @param {string} known Must be of the correct length
     * @param {string} unknown Must be the same length as `known`
     * @returns {boolean}
     * @inner
     */
    function safeStringCompare(known, unknown) {
        var right = 0,
            wrong = 0;
        for (var i=0, k=known.length; i<k; ++i) {
            if (known.charCodeAt(i) === unknown.charCodeAt(i))
                ++right;
            else
                ++wrong;
        }
        // Prevent removal of unused variables (never true, actually)
        if (right < 0)
            return false;
        return wrong === 0;
    }

    /**
     * Synchronously tests a string against a hash.
     * @param {string} s String to compare
     * @param {string} hash Hash to test against
     * @returns {boolean} true if matching, otherwise false
     * @throws {Error} If an argument is illegal
     * @expose
     */
    bcrypt.compareSync = function(s, hash) {
        if (typeof s !== "string" || typeof hash !== "string")
            throw Error("Illegal arguments: "+(typeof s)+', '+(typeof hash));
        if (hash.length !== 60)
            return false;
        return safeStringCompare(bcrypt.hashSync(s, hash.substr(0, hash.length-31)), hash);
    };

    /**
     * Asynchronously compares the given data against the given hash.
     * @param {string} s Data to compare
     * @param {string} hash Data to be compared to
     * @param {function(Error, boolean)=} callback Callback receiving the error, if any, otherwise the result
     * @param {function(number)=} progressCallback Callback successively called with the percentage of rounds completed
     *  (0.0 - 1.0), maximally once per `MAX_EXECUTION_TIME = 100` ms.
     * @returns {!Promise} If `callback` has been omitted
     * @throws {Error} If `callback` is present but not a function
     * @expose
     */
    bcrypt.compare = function(s, hash, callback, progressCallback) {

        function _async(callback) {
            if (typeof s !== "string" || typeof hash !== "string") {
                nextTick(callback.bind(this, Error("Illegal arguments: "+(typeof s)+', '+(typeof hash))));
                return;
            }
            if (hash.length !== 60) {
                nextTick(callback.bind(this, null, false));
                return;
            }
            bcrypt.hash(s, hash.substr(0, 29), function(err, comp) {
                if (err)
                    callback(err);
                else
                    callback(null, safeStringCompare(comp, hash));
            }, progressCallback);
        }

        if (callback) {
            if (typeof callback !== 'function')
                throw Error("Illegal callback: "+typeof(callback));
            _async(callback);
        } else
            return new Promise(function(resolve, reject) {
                _async(function(err, res) {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve(res);
                });
            });
    };

    /**
     * Gets the number of rounds used to encrypt the specified hash.
     * @param {string} hash Hash to extract the used number of rounds from
     * @returns {number} Number of rounds used
     * @throws {Error} If `hash` is not a string
     * @expose
     */
    bcrypt.getRounds = function(hash) {
        if (typeof hash !== "string")
            throw Error("Illegal arguments: "+(typeof hash));
        return parseInt(hash.split("$")[2], 10);
    };

    /**
     * Gets the salt portion from a hash. Does not validate the hash.
     * @param {string} hash Hash to extract the salt from
     * @returns {string} Extracted salt part
     * @throws {Error} If `hash` is not a string or otherwise invalid
     * @expose
     */
    bcrypt.getSalt = function(hash) {
        if (typeof hash !== 'string')
            throw Error("Illegal arguments: "+(typeof hash));
        if (hash.length !== 60)
            throw Error("Illegal hash length: "+hash.length+" != 60");
        return hash.substring(0, 29);
    };

    /**
     * Continues with the callback on the next tick.
     * @function
     * @param {function(...[*])} callback Callback to execute
     * @inner
     */
    var nextTick = typeof process !== 'undefined' && process && typeof process.nextTick === 'function'
        ? (typeof setImmediate === 'function' ? setImmediate : process.nextTick)
        : (typeof setTimeout === "function" ? setTimeout : function(){ throw new Error("Async bcrypt unavailable; use sync methods"); });

    /**
     * Converts a JavaScript string to UTF8 bytes.
     * @param {string} str String
     * @returns {!Array.<number>} UTF8 bytes
     * @inner
     */
    function stringToBytes(str) {
        var out = [],
            i = 0;
        utfx.encodeUTF16toUTF8(function() {
            if (i >= str.length) return null;
            return str.charCodeAt(i++);
        }, function(b) {
            out.push(b);
        });
        return out;
    }

    // A base64 implementation for the bcrypt algorithm. This is partly non-standard.

    /**
     * bcrypt's own non-standard base64 dictionary.
     * @type {!Array.<string>}
     * @const
     * @inner
     **/
    var BASE64_CODE = "./ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split('');

    /**
     * @type {!Array.<number>}
     * @const
     * @inner
     **/
    var BASE64_INDEX = [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
        -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
        -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0,
        1, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, -1, -1, -1, -1, -1, -1,
        -1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20, 21, 22, 23, 24, 25, 26, 27, -1, -1, -1, -1, -1, -1, 28, 29, 30,
        31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, -1, -1, -1, -1, -1];

    /**
     * @type {!function(...number):string}
     * @inner
     */
    var stringFromCharCode = String.fromCharCode;

    /**
     * Encodes a byte array to base64 with up to len bytes of input.
     * @param {!Array.<number>} b Byte array
     * @param {number} len Maximum input length
     * @returns {string}
     * @inner
     */
    function base64_encode(b, len) {
        var off = 0,
            rs = [],
            c1, c2;
        if (len <= 0 || len > b.length)
            throw Error("Illegal len: "+len);
        while (off < len) {
            c1 = b[off++] & 0xff;
            rs.push(BASE64_CODE[(c1 >> 2) & 0x3f]);
            c1 = (c1 & 0x03) << 4;
            if (off >= len) {
                rs.push(BASE64_CODE[c1 & 0x3f]);
                break;
            }
            c2 = b[off++] & 0xff;
            c1 |= (c2 >> 4) & 0x0f;
            rs.push(BASE64_CODE[c1 & 0x3f]);
            c1 = (c2 & 0x0f) << 2;
            if (off >= len) {
                rs.push(BASE64_CODE[c1 & 0x3f]);
                break;
            }
            c2 = b[off++] & 0xff;
            c1 |= (c2 >> 6) & 0x03;
            rs.push(BASE64_CODE[c1 & 0x3f]);
            rs.push(BASE64_CODE[c2 & 0x3f]);
        }
        return rs.join('');
    }

    /**
     * Decodes a base64 encoded string to up to len bytes of output.
     * @param {string} s String to decode
     * @param {number} len Maximum output length
     * @returns {!Array.<number>}
     * @inner
     */
    function base64_decode(s, len) {
        var off = 0,
            slen = s.length,
            olen = 0,
            rs = [],
            c1, c2, c3, c4, o, code;
        if (len <= 0)
            throw Error("Illegal len: "+len);
        while (off < slen - 1 && olen < len) {
            code = s.charCodeAt(off++);
            c1 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            code = s.charCodeAt(off++);
            c2 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            if (c1 == -1 || c2 == -1)
                break;
            o = (c1 << 2) >>> 0;
            o |= (c2 & 0x30) >> 4;
            rs.push(stringFromCharCode(o));
            if (++olen >= len || off >= slen)
                break;
            code = s.charCodeAt(off++);
            c3 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            if (c3 == -1)
                break;
            o = ((c2 & 0x0f) << 4) >>> 0;
            o |= (c3 & 0x3c) >> 2;
            rs.push(stringFromCharCode(o));
            if (++olen >= len || off >= slen)
                break;
            code = s.charCodeAt(off++);
            c4 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            o = ((c3 & 0x03) << 6) >>> 0;
            o |= c4;
            rs.push(stringFromCharCode(o));
            ++olen;
        }
        var res = [];
        for (off = 0; off<olen; off++)
            res.push(rs[off].charCodeAt(0));
        return res;
    }

    /**
     * utfx-embeddable (c) 2014 Daniel Wirtz <dcode@dcode.io>
     * Released under the Apache License, Version 2.0
     * see: https://github.com/dcodeIO/utfx for details
     */
    var utfx = function() {
        "use strict";

        /**
         * utfx namespace.
         * @inner
         * @type {!Object.<string,*>}
         */
        var utfx = {};

        /**
         * Maximum valid code point.
         * @type {number}
         * @const
         */
        utfx.MAX_CODEPOINT = 0x10FFFF;

        /**
         * Encodes UTF8 code points to UTF8 bytes.
         * @param {(!function():number|null) | number} src Code points source, either as a function returning the next code point
         *  respectively `null` if there are no more code points left or a single numeric code point.
         * @param {!function(number)} dst Bytes destination as a function successively called with the next byte
         */
        utfx.encodeUTF8 = function(src, dst) {
            var cp = null;
            if (typeof src === 'number')
                cp = src,
                src = function() { return null; };
            while (cp !== null || (cp = src()) !== null) {
                if (cp < 0x80)
                    dst(cp&0x7F);
                else if (cp < 0x800)
                    dst(((cp>>6)&0x1F)|0xC0),
                    dst((cp&0x3F)|0x80);
                else if (cp < 0x10000)
                    dst(((cp>>12)&0x0F)|0xE0),
                    dst(((cp>>6)&0x3F)|0x80),
                    dst((cp&0x3F)|0x80);
                else
                    dst(((cp>>18)&0x07)|0xF0),
                    dst(((cp>>12)&0x3F)|0x80),
                    dst(((cp>>6)&0x3F)|0x80),
                    dst((cp&0x3F)|0x80);
                cp = null;
            }
        };

        /**
         * Decodes UTF8 bytes to UTF8 code points.
         * @param {!function():number|null} src Bytes source as a function returning the next byte respectively `null` if there
         *  are no more bytes left.
         * @param {!function(number)} dst Code points destination as a function successively called with each decoded code point.
         * @throws {RangeError} If a starting byte is invalid in UTF8
         * @throws {Error} If the last sequence is truncated. Has an array property `bytes` holding the
         *  remaining bytes.
         */
        utfx.decodeUTF8 = function(src, dst) {
            var a, b, c, d, fail = function(b) {
                b = b.slice(0, b.indexOf(null));
                var err = Error(b.toString());
                err.name = "TruncatedError";
                err['bytes'] = b;
                throw err;
            };
            while ((a = src()) !== null) {
                if ((a&0x80) === 0)
                    dst(a);
                else if ((a&0xE0) === 0xC0)
                    ((b = src()) === null) && fail([a, b]),
                    dst(((a&0x1F)<<6) | (b&0x3F));
                else if ((a&0xF0) === 0xE0)
                    ((b=src()) === null || (c=src()) === null) && fail([a, b, c]),
                    dst(((a&0x0F)<<12) | ((b&0x3F)<<6) | (c&0x3F));
                else if ((a&0xF8) === 0xF0)
                    ((b=src()) === null || (c=src()) === null || (d=src()) === null) && fail([a, b, c ,d]),
                    dst(((a&0x07)<<18) | ((b&0x3F)<<12) | ((c&0x3F)<<6) | (d&0x3F));
                else throw RangeError("Illegal starting byte: "+a);
            }
        };

        /**
         * Converts UTF16 characters to UTF8 code points.
         * @param {!function():number|null} src Characters source as a function returning the next char code respectively
         *  `null` if there are no more characters left.
         * @param {!function(number)} dst Code points destination as a function successively called with each converted code
         *  point.
         */
        utfx.UTF16toUTF8 = function(src, dst) {
            var c1, c2 = null;
            while (true) {
                if ((c1 = c2 !== null ? c2 : src()) === null)
                    break;
                if (c1 >= 0xD800 && c1 <= 0xDFFF) {
                    if ((c2 = src()) !== null) {
                        if (c2 >= 0xDC00 && c2 <= 0xDFFF) {
                            dst((c1-0xD800)*0x400+c2-0xDC00+0x10000);
                            c2 = null; continue;
                        }
                    }
                }
                dst(c1);
            }
            if (c2 !== null) dst(c2);
        };

        /**
         * Converts UTF8 code points to UTF16 characters.
         * @param {(!function():number|null) | number} src Code points source, either as a function returning the next code point
         *  respectively `null` if there are no more code points left or a single numeric code point.
         * @param {!function(number)} dst Characters destination as a function successively called with each converted char code.
         * @throws {RangeError} If a code point is out of range
         */
        utfx.UTF8toUTF16 = function(src, dst) {
            var cp = null;
            if (typeof src === 'number')
                cp = src, src = function() { return null; };
            while (cp !== null || (cp = src()) !== null) {
                if (cp <= 0xFFFF)
                    dst(cp);
                else
                    cp -= 0x10000,
                    dst((cp>>10)+0xD800),
                    dst((cp%0x400)+0xDC00);
                cp = null;
            }
        };

        /**
         * Converts and encodes UTF16 characters to UTF8 bytes.
         * @param {!function():number|null} src Characters source as a function returning the next char code respectively `null`
         *  if there are no more characters left.
         * @param {!function(number)} dst Bytes destination as a function successively called with the next byte.
         */
        utfx.encodeUTF16toUTF8 = function(src, dst) {
            utfx.UTF16toUTF8(src, function(cp) {
                utfx.encodeUTF8(cp, dst);
            });
        };

        /**
         * Decodes and converts UTF8 bytes to UTF16 characters.
         * @param {!function():number|null} src Bytes source as a function returning the next byte respectively `null` if there
         *  are no more bytes left.
         * @param {!function(number)} dst Characters destination as a function successively called with each converted char code.
         * @throws {RangeError} If a starting byte is invalid in UTF8
         * @throws {Error} If the last sequence is truncated. Has an array property `bytes` holding the remaining bytes.
         */
        utfx.decodeUTF8toUTF16 = function(src, dst) {
            utfx.decodeUTF8(src, function(cp) {
                utfx.UTF8toUTF16(cp, dst);
            });
        };

        /**
         * Calculates the byte length of an UTF8 code point.
         * @param {number} cp UTF8 code point
         * @returns {number} Byte length
         */
        utfx.calculateCodePoint = function(cp) {
            return (cp < 0x80) ? 1 : (cp < 0x800) ? 2 : (cp < 0x10000) ? 3 : 4;
        };

        /**
         * Calculates the number of UTF8 bytes required to store UTF8 code points.
         * @param {(!function():number|null)} src Code points source as a function returning the next code point respectively
         *  `null` if there are no more code points left.
         * @returns {number} The number of UTF8 bytes required
         */
        utfx.calculateUTF8 = function(src) {
            var cp, l=0;
            while ((cp = src()) !== null)
                l += utfx.calculateCodePoint(cp);
            return l;
        };

        /**
         * Calculates the number of UTF8 code points respectively UTF8 bytes required to store UTF16 char codes.
         * @param {(!function():number|null)} src Characters source as a function returning the next char code respectively
         *  `null` if there are no more characters left.
         * @returns {!Array.<number>} The number of UTF8 code points at index 0 and the number of UTF8 bytes required at index 1.
         */
        utfx.calculateUTF16asUTF8 = function(src) {
            var n=0, l=0;
            utfx.UTF16toUTF8(src, function(cp) {
                ++n; l += utfx.calculateCodePoint(cp);
            });
            return [n,l];
        };

        return utfx;
    }();

    Date.now = Date.now || function() { return +new Date; };

    /**
     * @type {number}
     * @const
     * @inner
     */
    var BCRYPT_SALT_LEN = 16;

    /**
     * @type {number}
     * @const
     * @inner
     */
    var GENSALT_DEFAULT_LOG2_ROUNDS = 10;

    /**
     * @type {number}
     * @const
     * @inner
     */
    var BLOWFISH_NUM_ROUNDS = 16;

    /**
     * @type {number}
     * @const
     * @inner
     */
    var MAX_EXECUTION_TIME = 100;

    /**
     * @type {Array.<number>}
     * @const
     * @inner
     */
    var P_ORIG = [
        0x243f6a88, 0x85a308d3, 0x13198a2e, 0x03707344, 0xa4093822,
        0x299f31d0, 0x082efa98, 0xec4e6c89, 0x452821e6, 0x38d01377,
        0xbe5466cf, 0x34e90c6c, 0xc0ac29b7, 0xc97c50dd, 0x3f84d5b5,
        0xb5470917, 0x9216d5d9, 0x8979fb1b
    ];

    /**
     * @type {Array.<number>}
     * @const
     * @inner
     */
    var S_ORIG = [
        0xd1310ba6, 0x98dfb5ac, 0x2ffd72db, 0xd01adfb7, 0xb8e1afed,
        0x6a267e96, 0xba7c9045, 0xf12c7f99, 0x24a19947, 0xb3916cf7,
        0x0801f2e2, 0x858efc16, 0x636920d8, 0x71574e69, 0xa458fea3,
        0xf4933d7e, 0x0d95748f, 0x728eb658, 0x718bcd58, 0x82154aee,
        0x7b54a41d, 0xc25a59b5, 0x9c30d539, 0x2af26013, 0xc5d1b023,
        0x286085f0, 0xca417918, 0xb8db38ef, 0x8e79dcb0, 0x603a180e,
        0x6c9e0e8b, 0xb01e8a3e, 0xd71577c1, 0xbd314b27, 0x78af2fda,
        0x55605c60, 0xe65525f3, 0xaa55ab94, 0x57489862, 0x63e81440,
        0x55ca396a, 0x2aab10b6, 0xb4cc5c34, 0x1141e8ce, 0xa15486af,
        0x7c72e993, 0xb3ee1411, 0x636fbc2a, 0x2ba9c55d, 0x741831f6,
        0xce5c3e16, 0x9b87931e, 0xafd6ba33, 0x6c24cf5c, 0x7a325381,
        0x28958677, 0x3b8f4898, 0x6b4bb9af, 0xc4bfe81b, 0x66282193,
        0x61d809cc, 0xfb21a991, 0x487cac60, 0x5dec8032, 0xef845d5d,
        0xe98575b1, 0xdc262302, 0xeb651b88, 0x23893e81, 0xd396acc5,
        0x0f6d6ff3, 0x83f44239, 0x2e0b4482, 0xa4842004, 0x69c8f04a,
        0x9e1f9b5e, 0x21c66842, 0xf6e96c9a, 0x670c9c61, 0xabd388f0,
        0x6a51a0d2, 0xd8542f68, 0x960fa728, 0xab5133a3, 0x6eef0b6c,
        0x137a3be4, 0xba3bf050, 0x7efb2a98, 0xa1f1651d, 0x39af0176,
        0x66ca593e, 0x82430e88, 0x8cee8619, 0x456f9fb4, 0x7d84a5c3,
        0x3b8b5ebe, 0xe06f75d8, 0x85c12073, 0x401a449f, 0x56c16aa6,
        0x4ed3aa62, 0x363f7706, 0x1bfedf72, 0x429b023d, 0x37d0d724,
        0xd00a1248, 0xdb0fead3, 0x49f1c09b, 0x075372c9, 0x80991b7b,
        0x25d479d8, 0xf6e8def7, 0xe3fe501a, 0xb6794c3b, 0x976ce0bd,
        0x04c006ba, 0xc1a94fb6, 0x409f60c4, 0x5e5c9ec2, 0x196a2463,
        0x68fb6faf, 0x3e6c53b5, 0x1339b2eb, 0x3b52ec6f, 0x6dfc511f,
        0x9b30952c, 0xcc814544, 0xaf5ebd09, 0xbee3d004, 0xde334afd,
        0x660f2807, 0x192e4bb3, 0xc0cba857, 0x45c8740f, 0xd20b5f39,
        0xb9d3fbdb, 0x5579c0bd, 0x1a60320a, 0xd6a100c6, 0x402c7279,
        0x679f25fe, 0xfb1fa3cc, 0x8ea5e9f8, 0xdb3222f8, 0x3c7516df,
        0xfd616b15, 0x2f501ec8, 0xad0552ab, 0x323db5fa, 0xfd238760,
        0x53317b48, 0x3e00df82, 0x9e5c57bb, 0xca6f8ca0, 0x1a87562e,
        0xdf1769db, 0xd542a8f6, 0x287effc3, 0xac6732c6, 0x8c4f5573,
        0x695b27b0, 0xbbca58c8, 0xe1ffa35d, 0xb8f011a0, 0x10fa3d98,
        0xfd2183b8, 0x4afcb56c, 0x2dd1d35b, 0x9a53e479, 0xb6f84565,
        0xd28e49bc, 0x4bfb9790, 0xe1ddf2da, 0xa4cb7e33, 0x62fb1341,
        0xcee4c6e8, 0xef20cada, 0x36774c01, 0xd07e9efe, 0x2bf11fb4,
        0x95dbda4d, 0xae909198, 0xeaad8e71, 0x6b93d5a0, 0xd08ed1d0,
        0xafc725e0, 0x8e3c5b2f, 0x8e7594b7, 0x8ff6e2fb, 0xf2122b64,
        0x8888b812, 0x900df01c, 0x4fad5ea0, 0x688fc31c, 0xd1cff191,
        0xb3a8c1ad, 0x2f2f2218, 0xbe0e1777, 0xea752dfe, 0x8b021fa1,
        0xe5a0cc0f, 0xb56f74e8, 0x18acf3d6, 0xce89e299, 0xb4a84fe0,
        0xfd13e0b7, 0x7cc43b81, 0xd2ada8d9, 0x165fa266, 0x80957705,
        0x93cc7314, 0x211a1477, 0xe6ad2065, 0x77b5fa86, 0xc75442f5,
        0xfb9d35cf, 0xebcdaf0c, 0x7b3e89a0, 0xd6411bd3, 0xae1e7e49,
        0x00250e2d, 0x2071b35e, 0x226800bb, 0x57b8e0af, 0x2464369b,
        0xf009b91e, 0x5563911d, 0x59dfa6aa, 0x78c14389, 0xd95a537f,
        0x207d5ba2, 0x02e5b9c5, 0x83260376, 0x6295cfa9, 0x11c81968,
        0x4e734a41, 0xb3472dca, 0x7b14a94a, 0x1b510052, 0x9a532915,
        0xd60f573f, 0xbc9bc6e4, 0x2b60a476, 0x81e67400, 0x08ba6fb5,
        0x571be91f, 0xf296ec6b, 0x2a0dd915, 0xb6636521, 0xe7b9f9b6,
        0xff34052e, 0xc5855664, 0x53b02d5d, 0xa99f8fa1, 0x08ba4799,
        0x6e85076a, 0x4b7a70e9, 0xb5b32944, 0xdb75092e, 0xc4192623,
        0xad6ea6b0, 0x49a7df7d, 0x9cee60b8, 0x8fedb266, 0xecaa8c71,
        0x699a17ff, 0x5664526c, 0xc2b19ee1, 0x193602a5, 0x75094c29,
        0xa0591340, 0xe4183a3e, 0x3f54989a, 0x5b429d65, 0x6b8fe4d6,
        0x99f73fd6, 0xa1d29c07, 0xefe830f5, 0x4d2d38e6, 0xf0255dc1,
        0x4cdd2086, 0x8470eb26, 0x6382e9c6, 0x021ecc5e, 0x09686b3f,
        0x3ebaefc9, 0x3c971814, 0x6b6a70a1, 0x687f3584, 0x52a0e286,
        0xb79c5305, 0xaa500737, 0x3e07841c, 0x7fdeae5c, 0x8e7d44ec,
        0x5716f2b8, 0xb03ada37, 0xf0500c0d, 0xf01c1f04, 0x0200b3ff,
        0xae0cf51a, 0x3cb574b2, 0x25837a58, 0xdc0921bd, 0xd19113f9,
        0x7ca92ff6, 0x94324773, 0x22f54701, 0x3ae5e581, 0x37c2dadc,
        0xc8b57634, 0x9af3dda7, 0xa9446146, 0x0fd0030e, 0xecc8c73e,
        0xa4751e41, 0xe238cd99, 0x3bea0e2f, 0x3280bba1, 0x183eb331,
        0x4e548b38, 0x4f6db908, 0x6f420d03, 0xf60a04bf, 0x2cb81290,
        0x24977c79, 0x5679b072, 0xbcaf89af, 0xde9a771f, 0xd9930810,
        0xb38bae12, 0xdccf3f2e, 0x5512721f, 0x2e6b7124, 0x501adde6,
        0x9f84cd87, 0x7a584718, 0x7408da17, 0xbc9f9abc, 0xe94b7d8c,
        0xec7aec3a, 0xdb851dfa, 0x63094366, 0xc464c3d2, 0xef1c1847,
        0x3215d908, 0xdd433b37, 0x24c2ba16, 0x12a14d43, 0x2a65c451,
        0x50940002, 0x133ae4dd, 0x71dff89e, 0x10314e55, 0x81ac77d6,
        0x5f11199b, 0x043556f1, 0xd7a3c76b, 0x3c11183b, 0x5924a509,
        0xf28fe6ed, 0x97f1fbfa, 0x9ebabf2c, 0x1e153c6e, 0x86e34570,
        0xeae96fb1, 0x860e5e0a, 0x5a3e2ab3, 0x771fe71c, 0x4e3d06fa,
        0x2965dcb9, 0x99e71d0f, 0x803e89d6, 0x5266c825, 0x2e4cc978,
        0x9c10b36a, 0xc6150eba, 0x94e2ea78, 0xa5fc3c53, 0x1e0a2df4,
        0xf2f74ea7, 0x361d2b3d, 0x1939260f, 0x19c27960, 0x5223a708,
        0xf71312b6, 0xebadfe6e, 0xeac31f66, 0xe3bc4595, 0xa67bc883,
        0xb17f37d1, 0x018cff28, 0xc332ddef, 0xbe6c5aa5, 0x65582185,
        0x68ab9802, 0xeecea50f, 0xdb2f953b, 0x2aef7dad, 0x5b6e2f84,
        0x1521b628, 0x29076170, 0xecdd4775, 0x619f1510, 0x13cca830,
        0xeb61bd96, 0x0334fe1e, 0xaa0363cf, 0xb5735c90, 0x4c70a239,
        0xd59e9e0b, 0xcbaade14, 0xeecc86bc, 0x60622ca7, 0x9cab5cab,
        0xb2f3846e, 0x648b1eaf, 0x19bdf0ca, 0xa02369b9, 0x655abb50,
        0x40685a32, 0x3c2ab4b3, 0x319ee9d5, 0xc021b8f7, 0x9b540b19,
        0x875fa099, 0x95f7997e, 0x623d7da8, 0xf837889a, 0x97e32d77,
        0x11ed935f, 0x16681281, 0x0e358829, 0xc7e61fd6, 0x96dedfa1,
        0x7858ba99, 0x57f584a5, 0x1b227263, 0x9b83c3ff, 0x1ac24696,
        0xcdb30aeb, 0x532e3054, 0x8fd948e4, 0x6dbc3128, 0x58ebf2ef,
        0x34c6ffea, 0xfe28ed61, 0xee7c3c73, 0x5d4a14d9, 0xe864b7e3,
        0x42105d14, 0x203e13e0, 0x45eee2b6, 0xa3aaabea, 0xdb6c4f15,
        0xfacb4fd0, 0xc742f442, 0xef6abbb5, 0x654f3b1d, 0x41cd2105,
        0xd81e799e, 0x86854dc7, 0xe44b476a, 0x3d816250, 0xcf62a1f2,
        0x5b8d2646, 0xfc8883a0, 0xc1c7b6a3, 0x7f1524c3, 0x69cb7492,
        0x47848a0b, 0x5692b285, 0x095bbf00, 0xad19489d, 0x1462b174,
        0x23820e00, 0x58428d2a, 0x0c55f5ea, 0x1dadf43e, 0x233f7061,
        0x3372f092, 0x8d937e41, 0xd65fecf1, 0x6c223bdb, 0x7cde3759,
        0xcbee7460, 0x4085f2a7, 0xce77326e, 0xa6078084, 0x19f8509e,
        0xe8efd855, 0x61d99735, 0xa969a7aa, 0xc50c06c2, 0x5a04abfc,
        0x800bcadc, 0x9e447a2e, 0xc3453484, 0xfdd56705, 0x0e1e9ec9,
        0xdb73dbd3, 0x105588cd, 0x675fda79, 0xe3674340, 0xc5c43465,
        0x713e38d8, 0x3d28f89e, 0xf16dff20, 0x153e21e7, 0x8fb03d4a,
        0xe6e39f2b, 0xdb83adf7, 0xe93d5a68, 0x948140f7, 0xf64c261c,
        0x94692934, 0x411520f7, 0x7602d4f7, 0xbcf46b2e, 0xd4a20068,
        0xd4082471, 0x3320f46a, 0x43b7d4b7, 0x500061af, 0x1e39f62e,
        0x97244546, 0x14214f74, 0xbf8b8840, 0x4d95fc1d, 0x96b591af,
        0x70f4ddd3, 0x66a02f45, 0xbfbc09ec, 0x03bd9785, 0x7fac6dd0,
        0x31cb8504, 0x96eb27b3, 0x55fd3941, 0xda2547e6, 0xabca0a9a,
        0x28507825, 0x530429f4, 0x0a2c86da, 0xe9b66dfb, 0x68dc1462,
        0xd7486900, 0x680ec0a4, 0x27a18dee, 0x4f3ffea2, 0xe887ad8c,
        0xb58ce006, 0x7af4d6b6, 0xaace1e7c, 0xd3375fec, 0xce78a399,
        0x406b2a42, 0x20fe9e35, 0xd9f385b9, 0xee39d7ab, 0x3b124e8b,
        0x1dc9faf7, 0x4b6d1856, 0x26a36631, 0xeae397b2, 0x3a6efa74,
        0xdd5b4332, 0x6841e7f7, 0xca7820fb, 0xfb0af54e, 0xd8feb397,
        0x454056ac, 0xba489527, 0x55533a3a, 0x20838d87, 0xfe6ba9b7,
        0xd096954b, 0x55a867bc, 0xa1159a58, 0xcca92963, 0x99e1db33,
        0xa62a4a56, 0x3f3125f9, 0x5ef47e1c, 0x9029317c, 0xfdf8e802,
        0x04272f70, 0x80bb155c, 0x05282ce3, 0x95c11548, 0xe4c66d22,
        0x48c1133f, 0xc70f86dc, 0x07f9c9ee, 0x41041f0f, 0x404779a4,
        0x5d886e17, 0x325f51eb, 0xd59bc0d1, 0xf2bcc18f, 0x41113564,
        0x257b7834, 0x602a9c60, 0xdff8e8a3, 0x1f636c1b, 0x0e12b4c2,
        0x02e1329e, 0xaf664fd1, 0xcad18115, 0x6b2395e0, 0x333e92e1,
        0x3b240b62, 0xeebeb922, 0x85b2a20e, 0xe6ba0d99, 0xde720c8c,
        0x2da2f728, 0xd0127845, 0x95b794fd, 0x647d0862, 0xe7ccf5f0,
        0x5449a36f, 0x877d48fa, 0xc39dfd27, 0xf33e8d1e, 0x0a476341,
        0x992eff74, 0x3a6f6eab, 0xf4f8fd37, 0xa812dc60, 0xa1ebddf8,
        0x991be14c, 0xdb6e6b0d, 0xc67b5510, 0x6d672c37, 0x2765d43b,
        0xdcd0e804, 0xf1290dc7, 0xcc00ffa3, 0xb5390f92, 0x690fed0b,
        0x667b9ffb, 0xcedb7d9c, 0xa091cf0b, 0xd9155ea3, 0xbb132f88,
        0x515bad24, 0x7b9479bf, 0x763bd6eb, 0x37392eb3, 0xcc115979,
        0x8026e297, 0xf42e312d, 0x6842ada7, 0xc66a2b3b, 0x12754ccc,
        0x782ef11c, 0x6a124237, 0xb79251e7, 0x06a1bbe6, 0x4bfb6350,
        0x1a6b1018, 0x11caedfa, 0x3d25bdd8, 0xe2e1c3c9, 0x44421659,
        0x0a121386, 0xd90cec6e, 0xd5abea2a, 0x64af674e, 0xda86a85f,
        0xbebfe988, 0x64e4c3fe, 0x9dbc8057, 0xf0f7c086, 0x60787bf8,
        0x6003604d, 0xd1fd8346, 0xf6381fb0, 0x7745ae04, 0xd736fccc,
        0x83426b33, 0xf01eab71, 0xb0804187, 0x3c005e5f, 0x77a057be,
        0xbde8ae24, 0x55464299, 0xbf582e61, 0x4e58f48f, 0xf2ddfda2,
        0xf474ef38, 0x8789bdc2, 0x5366f9c3, 0xc8b38e74, 0xb475f255,
        0x46fcd9b9, 0x7aeb2661, 0x8b1ddf84, 0x846a0e79, 0x915f95e2,
        0x466e598e, 0x20b45770, 0x8cd55591, 0xc902de4c, 0xb90bace1,
        0xbb8205d0, 0x11a86248, 0x7574a99e, 0xb77f19b6, 0xe0a9dc09,
        0x662d09a1, 0xc4324633, 0xe85a1f02, 0x09f0be8c, 0x4a99a025,
        0x1d6efe10, 0x1ab93d1d, 0x0ba5a4df, 0xa186f20f, 0x2868f169,
        0xdcb7da83, 0x573906fe, 0xa1e2ce9b, 0x4fcd7f52, 0x50115e01,
        0xa70683fa, 0xa002b5c4, 0x0de6d027, 0x9af88c27, 0x773f8641,
        0xc3604c06, 0x61a806b5, 0xf0177a28, 0xc0f586e0, 0x006058aa,
        0x30dc7d62, 0x11e69ed7, 0x2338ea63, 0x53c2dd94, 0xc2c21634,
        0xbbcbee56, 0x90bcb6de, 0xebfc7da1, 0xce591d76, 0x6f05e409,
        0x4b7c0188, 0x39720a3d, 0x7c927c24, 0x86e3725f, 0x724d9db9,
        0x1ac15bb4, 0xd39eb8fc, 0xed545578, 0x08fca5b5, 0xd83d7cd3,
        0x4dad0fc4, 0x1e50ef5e, 0xb161e6f8, 0xa28514d9, 0x6c51133c,
        0x6fd5c7e7, 0x56e14ec4, 0x362abfce, 0xddc6c837, 0xd79a3234,
        0x92638212, 0x670efa8e, 0x406000e0, 0x3a39ce37, 0xd3faf5cf,
        0xabc27737, 0x5ac52d1b, 0x5cb0679e, 0x4fa33742, 0xd3822740,
        0x99bc9bbe, 0xd5118e9d, 0xbf0f7315, 0xd62d1c7e, 0xc700c47b,
        0xb78c1b6b, 0x21a19045, 0xb26eb1be, 0x6a366eb4, 0x5748ab2f,
        0xbc946e79, 0xc6a376d2, 0x6549c2c8, 0x530ff8ee, 0x468dde7d,
        0xd5730a1d, 0x4cd04dc6, 0x2939bbdb, 0xa9ba4650, 0xac9526e8,
        0xbe5ee304, 0xa1fad5f0, 0x6a2d519a, 0x63ef8ce2, 0x9a86ee22,
        0xc089c2b8, 0x43242ef6, 0xa51e03aa, 0x9cf2d0a4, 0x83c061ba,
        0x9be96a4d, 0x8fe51550, 0xba645bd6, 0x2826a2f9, 0xa73a3ae1,
        0x4ba99586, 0xef5562e9, 0xc72fefd3, 0xf752f7da, 0x3f046f69,
        0x77fa0a59, 0x80e4a915, 0x87b08601, 0x9b09e6ad, 0x3b3ee593,
        0xe990fd5a, 0x9e34d797, 0x2cf0b7d9, 0x022b8b51, 0x96d5ac3a,
        0x017da67d, 0xd1cf3ed6, 0x7c7d2d28, 0x1f9f25cf, 0xadf2b89b,
        0x5ad6b472, 0x5a88f54c, 0xe029ac71, 0xe019a5e6, 0x47b0acfd,
        0xed93fa9b, 0xe8d3c48d, 0x283b57cc, 0xf8d56629, 0x79132e28,
        0x785f0191, 0xed756055, 0xf7960e44, 0xe3d35e8c, 0x15056dd4,
        0x88f46dba, 0x03a16125, 0x0564f0bd, 0xc3eb9e15, 0x3c9057a2,
        0x97271aec, 0xa93a072a, 0x1b3f6d9b, 0x1e6321f5, 0xf59c66fb,
        0x26dcf319, 0x7533d928, 0xb155fdf5, 0x03563482, 0x8aba3cbb,
        0x28517711, 0xc20ad9f8, 0xabcc5167, 0xccad925f, 0x4de81751,
        0x3830dc8e, 0x379d5862, 0x9320f991, 0xea7a90c2, 0xfb3e7bce,
        0x5121ce64, 0x774fbe32, 0xa8b6e37e, 0xc3293d46, 0x48de5369,
        0x6413e680, 0xa2ae0810, 0xdd6db224, 0x69852dfd, 0x09072166,
        0xb39a460a, 0x6445c0dd, 0x586cdecf, 0x1c20c8ae, 0x5bbef7dd,
        0x1b588d40, 0xccd2017f, 0x6bb4e3bb, 0xdda26a7e, 0x3a59ff45,
        0x3e350a44, 0xbcb4cdd5, 0x72eacea8, 0xfa6484bb, 0x8d6612ae,
        0xbf3c6f47, 0xd29be463, 0x542f5d9e, 0xaec2771b, 0xf64e6370,
        0x740e0d8d, 0xe75b1357, 0xf8721671, 0xaf537d5d, 0x4040cb08,
        0x4eb4e2cc, 0x34d2466a, 0x0115af84, 0xe1b00428, 0x95983a1d,
        0x06b89fb4, 0xce6ea048, 0x6f3f3b82, 0x3520ab82, 0x011a1d4b,
        0x277227f8, 0x611560b1, 0xe7933fdc, 0xbb3a792b, 0x344525bd,
        0xa08839e1, 0x51ce794b, 0x2f32c9b7, 0xa01fbac9, 0xe01cc87e,
        0xbcc7d1f6, 0xcf0111c3, 0xa1e8aac7, 0x1a908749, 0xd44fbd9a,
        0xd0dadecb, 0xd50ada38, 0x0339c32a, 0xc6913667, 0x8df9317c,
        0xe0b12b4f, 0xf79e59b7, 0x43f5bb3a, 0xf2d519ff, 0x27d9459c,
        0xbf97222c, 0x15e6fc2a, 0x0f91fc71, 0x9b941525, 0xfae59361,
        0xceb69ceb, 0xc2a86459, 0x12baa8d1, 0xb6c1075e, 0xe3056a0c,
        0x10d25065, 0xcb03a442, 0xe0ec6e0e, 0x1698db3b, 0x4c98a0be,
        0x3278e964, 0x9f1f9532, 0xe0d392df, 0xd3a0342b, 0x8971f21e,
        0x1b0a7441, 0x4ba3348c, 0xc5be7120, 0xc37632d8, 0xdf359f8d,
        0x9b992f2e, 0xe60b6f47, 0x0fe3f11d, 0xe54cda54, 0x1edad891,
        0xce6279cf, 0xcd3e7e6f, 0x1618b166, 0xfd2c1d05, 0x848fd2c5,
        0xf6fb2299, 0xf523f357, 0xa6327623, 0x93a83531, 0x56cccd02,
        0xacf08162, 0x5a75ebb5, 0x6e163697, 0x88d273cc, 0xde966292,
        0x81b949d0, 0x4c50901b, 0x71c65614, 0xe6c6c7bd, 0x327a140a,
        0x45e1d006, 0xc3f27b9a, 0xc9aa53fd, 0x62a80f00, 0xbb25bfe2,
        0x35bdd2f6, 0x71126905, 0xb2040222, 0xb6cbcf7c, 0xcd769c2b,
        0x53113ec0, 0x1640e3d3, 0x38abbd60, 0x2547adf0, 0xba38209c,
        0xf746ce76, 0x77afa1c5, 0x20756060, 0x85cbfe4e, 0x8ae88dd8,
        0x7aaaf9b0, 0x4cf9aa7e, 0x1948c25c, 0x02fb8a8c, 0x01c36ae4,
        0xd6ebe1f9, 0x90d4f869, 0xa65cdea0, 0x3f09252d, 0xc208e69f,
        0xb74e6132, 0xce77e25b, 0x578fdfe3, 0x3ac372e6
    ];

    /**
     * @type {Array.<number>}
     * @const
     * @inner
     */
    var C_ORIG = [
        0x4f727068, 0x65616e42, 0x65686f6c, 0x64657253, 0x63727944,
        0x6f756274
    ];

    /**
     * @param {Array.<number>} lr
     * @param {number} off
     * @param {Array.<number>} P
     * @param {Array.<number>} S
     * @returns {Array.<number>}
     * @inner
     */
    function _encipher(lr, off, P, S) { // This is our bottleneck: 1714/1905 ticks / 90% - see profile.txt
        var n,
            l = lr[off],
            r = lr[off + 1];

        l ^= P[0];

        /*
        for (var i=0, k=BLOWFISH_NUM_ROUNDS-2; i<=k;)
            // Feistel substitution on left word
            n  = S[l >>> 24],
            n += S[0x100 | ((l >> 16) & 0xff)],
            n ^= S[0x200 | ((l >> 8) & 0xff)],
            n += S[0x300 | (l & 0xff)],
            r ^= n ^ P[++i],
            // Feistel substitution on right word
            n  = S[r >>> 24],
            n += S[0x100 | ((r >> 16) & 0xff)],
            n ^= S[0x200 | ((r >> 8) & 0xff)],
            n += S[0x300 | (r & 0xff)],
            l ^= n ^ P[++i];
        */

        //The following is an unrolled version of the above loop.
        //Iteration 0
        n  = S[l >>> 24];
        n += S[0x100 | ((l >> 16) & 0xff)];
        n ^= S[0x200 | ((l >> 8) & 0xff)];
        n += S[0x300 | (l & 0xff)];
        r ^= n ^ P[1];
        n  = S[r >>> 24];
        n += S[0x100 | ((r >> 16) & 0xff)];
        n ^= S[0x200 | ((r >> 8) & 0xff)];
        n += S[0x300 | (r & 0xff)];
        l ^= n ^ P[2];
        //Iteration 1
        n  = S[l >>> 24];
        n += S[0x100 | ((l >> 16) & 0xff)];
        n ^= S[0x200 | ((l >> 8) & 0xff)];
        n += S[0x300 | (l & 0xff)];
        r ^= n ^ P[3];
        n  = S[r >>> 24];
        n += S[0x100 | ((r >> 16) & 0xff)];
        n ^= S[0x200 | ((r >> 8) & 0xff)];
        n += S[0x300 | (r & 0xff)];
        l ^= n ^ P[4];
        //Iteration 2
        n  = S[l >>> 24];
        n += S[0x100 | ((l >> 16) & 0xff)];
        n ^= S[0x200 | ((l >> 8) & 0xff)];
        n += S[0x300 | (l & 0xff)];
        r ^= n ^ P[5];
        n  = S[r >>> 24];
        n += S[0x100 | ((r >> 16) & 0xff)];
        n ^= S[0x200 | ((r >> 8) & 0xff)];
        n += S[0x300 | (r & 0xff)];
        l ^= n ^ P[6];
        //Iteration 3
        n  = S[l >>> 24];
        n += S[0x100 | ((l >> 16) & 0xff)];
        n ^= S[0x200 | ((l >> 8) & 0xff)];
        n += S[0x300 | (l & 0xff)];
        r ^= n ^ P[7];
        n  = S[r >>> 24];
        n += S[0x100 | ((r >> 16) & 0xff)];
        n ^= S[0x200 | ((r >> 8) & 0xff)];
        n += S[0x300 | (r & 0xff)];
        l ^= n ^ P[8];
        //Iteration 4
        n  = S[l >>> 24];
        n += S[0x100 | ((l >> 16) & 0xff)];
        n ^= S[0x200 | ((l >> 8) & 0xff)];
        n += S[0x300 | (l & 0xff)];
        r ^= n ^ P[9];
        n  = S[r >>> 24];
        n += S[0x100 | ((r >> 16) & 0xff)];
        n ^= S[0x200 | ((r >> 8) & 0xff)];
        n += S[0x300 | (r & 0xff)];
        l ^= n ^ P[10];
        //Iteration 5
        n  = S[l >>> 24];
        n += S[0x100 | ((l >> 16) & 0xff)];
        n ^= S[0x200 | ((l >> 8) & 0xff)];
        n += S[0x300 | (l & 0xff)];
        r ^= n ^ P[11];
        n  = S[r >>> 24];
        n += S[0x100 | ((r >> 16) & 0xff)];
        n ^= S[0x200 | ((r >> 8) & 0xff)];
        n += S[0x300 | (r & 0xff)];
        l ^= n ^ P[12];
        //Iteration 6
        n  = S[l >>> 24];
        n += S[0x100 | ((l >> 16) & 0xff)];
        n ^= S[0x200 | ((l >> 8) & 0xff)];
        n += S[0x300 | (l & 0xff)];
        r ^= n ^ P[13];
        n  = S[r >>> 24];
        n += S[0x100 | ((r >> 16) & 0xff)];
        n ^= S[0x200 | ((r >> 8) & 0xff)];
        n += S[0x300 | (r & 0xff)];
        l ^= n ^ P[14];
        //Iteration 7
        n  = S[l >>> 24];
        n += S[0x100 | ((l >> 16) & 0xff)];
        n ^= S[0x200 | ((l >> 8) & 0xff)];
        n += S[0x300 | (l & 0xff)];
        r ^= n ^ P[15];
        n  = S[r >>> 24];
        n += S[0x100 | ((r >> 16) & 0xff)];
        n ^= S[0x200 | ((r >> 8) & 0xff)];
        n += S[0x300 | (r & 0xff)];
        l ^= n ^ P[16];

        lr[off] = r ^ P[BLOWFISH_NUM_ROUNDS + 1];
        lr[off + 1] = l;
        return lr;
    }

    /**
     * @param {Array.<number>} data
     * @param {number} offp
     * @returns {{key: number, offp: number}}
     * @inner
     */
    function _streamtoword(data, offp) {
        for (var i = 0, word = 0; i < 4; ++i)
            word = (word << 8) | (data[offp] & 0xff),
            offp = (offp + 1) % data.length;
        return { key: word, offp: offp };
    }

    /**
     * @param {Array.<number>} key
     * @param {Array.<number>} P
     * @param {Array.<number>} S
     * @inner
     */
    function _key(key, P, S) {
        var offset = 0,
            lr = [0, 0],
            plen = P.length,
            slen = S.length,
            sw;
        for (var i = 0; i < plen; i++)
            sw = _streamtoword(key, offset),
            offset = sw.offp,
            P[i] = P[i] ^ sw.key;
        for (i = 0; i < plen; i += 2)
            lr = _encipher(lr, 0, P, S),
            P[i] = lr[0],
            P[i + 1] = lr[1];
        for (i = 0; i < slen; i += 2)
            lr = _encipher(lr, 0, P, S),
            S[i] = lr[0],
            S[i + 1] = lr[1];
    }

    /**
     * Expensive key schedule Blowfish.
     * @param {Array.<number>} data
     * @param {Array.<number>} key
     * @param {Array.<number>} P
     * @param {Array.<number>} S
     * @inner
     */
    function _ekskey(data, key, P, S) {
        var offp = 0,
            lr = [0, 0],
            plen = P.length,
            slen = S.length,
            sw;
        for (var i = 0; i < plen; i++)
            sw = _streamtoword(key, offp),
            offp = sw.offp,
            P[i] = P[i] ^ sw.key;
        offp = 0;
        for (i = 0; i < plen; i += 2)
            sw = _streamtoword(data, offp),
            offp = sw.offp,
            lr[0] ^= sw.key,
            sw = _streamtoword(data, offp),
            offp = sw.offp,
            lr[1] ^= sw.key,
            lr = _encipher(lr, 0, P, S),
            P[i] = lr[0],
            P[i + 1] = lr[1];
        for (i = 0; i < slen; i += 2)
            sw = _streamtoword(data, offp),
            offp = sw.offp,
            lr[0] ^= sw.key,
            sw = _streamtoword(data, offp),
            offp = sw.offp,
            lr[1] ^= sw.key,
            lr = _encipher(lr, 0, P, S),
            S[i] = lr[0],
            S[i + 1] = lr[1];
    }

    /**
     * Internaly crypts a string.
     * @param {Array.<number>} b Bytes to crypt
     * @param {Array.<number>} salt Salt bytes to use
     * @param {number} rounds Number of rounds
     * @param {function(Error, Array.<number>=)=} callback Callback receiving the error, if any, and the resulting bytes. If
     *  omitted, the operation will be performed synchronously.
     *  @param {function(number)=} progressCallback Callback called with the current progress
     * @returns {!Array.<number>|undefined} Resulting bytes if callback has been omitted, otherwise `undefined`
     * @inner
     */
    function _crypt(b, salt, rounds, callback, progressCallback) {
        var cdata = C_ORIG.slice(),
            clen = cdata.length,
            err;

        // Validate
        if (rounds < 4 || rounds > 31) {
            err = Error("Illegal number of rounds (4-31): "+rounds);
            if (callback) {
                nextTick(callback.bind(this, err));
                return;
            } else
                throw err;
        }
        if (salt.length !== BCRYPT_SALT_LEN) {
            err =Error("Illegal salt length: "+salt.length+" != "+BCRYPT_SALT_LEN);
            if (callback) {
                nextTick(callback.bind(this, err));
                return;
            } else
                throw err;
        }
        rounds = (1 << rounds) >>> 0;

        var P, S, i = 0, j;

        //Use typed arrays when available - huge speedup!
        if (Int32Array) {
            P = new Int32Array(P_ORIG);
            S = new Int32Array(S_ORIG);
        } else {
            P = P_ORIG.slice();
            S = S_ORIG.slice();
        }

        _ekskey(salt, b, P, S);

        /**
         * Calcualtes the next round.
         * @returns {Array.<number>|undefined} Resulting array if callback has been omitted, otherwise `undefined`
         * @inner
         */
        function next() {
            if (progressCallback)
                progressCallback(i / rounds);
            if (i < rounds) {
                var start = Date.now();
                for (; i < rounds;) {
                    i = i + 1;
                    _key(b, P, S);
                    _key(salt, P, S);
                    if (Date.now() - start > MAX_EXECUTION_TIME)
                        break;
                }
            } else {
                for (i = 0; i < 64; i++)
                    for (j = 0; j < (clen >> 1); j++)
                        _encipher(cdata, j << 1, P, S);
                var ret = [];
                for (i = 0; i < clen; i++)
                    ret.push(((cdata[i] >> 24) & 0xff) >>> 0),
                    ret.push(((cdata[i] >> 16) & 0xff) >>> 0),
                    ret.push(((cdata[i] >> 8) & 0xff) >>> 0),
                    ret.push((cdata[i] & 0xff) >>> 0);
                if (callback) {
                    callback(null, ret);
                    return;
                } else
                    return ret;
            }
            if (callback)
                nextTick(next);
        }

        // Async
        if (typeof callback !== 'undefined') {
            next();

            // Sync
        } else {
            var res;
            while (true)
                if (typeof(res = next()) !== 'undefined')
                    return res || [];
        }
    }

    /**
     * Internally hashes a string.
     * @param {string} s String to hash
     * @param {?string} salt Salt to use, actually never null
     * @param {function(Error, string=)=} callback Callback receiving the error, if any, and the resulting hash. If omitted,
     *  hashing is perormed synchronously.
     *  @param {function(number)=} progressCallback Callback called with the current progress
     * @returns {string|undefined} Resulting hash if callback has been omitted, otherwise `undefined`
     * @inner
     */
    function _hash(s, salt, callback, progressCallback) {
        var err;
        if (typeof s !== 'string' || typeof salt !== 'string') {
            err = Error("Invalid string / salt: Not a string");
            if (callback) {
                nextTick(callback.bind(this, err));
                return;
            }
            else
                throw err;
        }

        // Validate the salt
        var minor, offset;
        if (salt.charAt(0) !== '$' || salt.charAt(1) !== '2') {
            err = Error("Invalid salt version: "+salt.substring(0,2));
            if (callback) {
                nextTick(callback.bind(this, err));
                return;
            }
            else
                throw err;
        }
        if (salt.charAt(2) === '$')
            minor = String.fromCharCode(0),
            offset = 3;
        else {
            minor = salt.charAt(2);
            if ((minor !== 'a' && minor !== 'b' && minor !== 'y') || salt.charAt(3) !== '$') {
                err = Error("Invalid salt revision: "+salt.substring(2,4));
                if (callback) {
                    nextTick(callback.bind(this, err));
                    return;
                } else
                    throw err;
            }
            offset = 4;
        }

        // Extract number of rounds
        if (salt.charAt(offset + 2) > '$') {
            err = Error("Missing salt rounds");
            if (callback) {
                nextTick(callback.bind(this, err));
                return;
            } else
                throw err;
        }
        var r1 = parseInt(salt.substring(offset, offset + 1), 10) * 10,
            r2 = parseInt(salt.substring(offset + 1, offset + 2), 10),
            rounds = r1 + r2,
            real_salt = salt.substring(offset + 3, offset + 25);
        s += minor >= 'a' ? "\x00" : "";

        var passwordb = stringToBytes(s),
            saltb = base64_decode(real_salt, BCRYPT_SALT_LEN);

        /**
         * Finishes hashing.
         * @param {Array.<number>} bytes Byte array
         * @returns {string}
         * @inner
         */
        function finish(bytes) {
            var res = [];
            res.push("$2");
            if (minor >= 'a')
                res.push(minor);
            res.push("$");
            if (rounds < 10)
                res.push("0");
            res.push(rounds.toString());
            res.push("$");
            res.push(base64_encode(saltb, saltb.length));
            res.push(base64_encode(bytes, C_ORIG.length * 4 - 1));
            return res.join('');
        }

        // Sync
        if (typeof callback == 'undefined')
            return finish(_crypt(passwordb, saltb, rounds));

        // Async
        else {
            _crypt(passwordb, saltb, rounds, function(err, bytes) {
                if (err)
                    callback(err, null);
                else
                    callback(null, finish(bytes));
            }, progressCallback);
        }
    }

    /**
     * Encodes a byte array to base64 with up to len bytes of input, using the custom bcrypt alphabet.
     * @function
     * @param {!Array.<number>} b Byte array
     * @param {number} len Maximum input length
     * @returns {string}
     * @expose
     */
    bcrypt.encodeBase64 = base64_encode;

    /**
     * Decodes a base64 encoded string to up to len bytes of output, using the custom bcrypt alphabet.
     * @function
     * @param {string} s String to decode
     * @param {number} len Maximum output length
     * @returns {!Array.<number>}
     * @expose
     */
    bcrypt.decodeBase64 = base64_decode;

    return bcrypt;
})();

;
/** MuKi Fase 5 — autentikasi, jurnal, verifikasi & reward.
 * Tambahkan ke project bound yang sama dengan Setup.gs. Semua helper private.
 * Hanya doGet dan mukiRpc adalah entry point web app.
 * Sebelum deploy, hapus semua wrapper setup/bootstrap sementara tanpa underscore.
 */
const MUKI_AUTH = { KDF_COST:4, ADMIN_HOURS:1, STUDENT_HOURS:8, PARENT_IDLE_MIN:5, PARENT_MAX_MIN:30, ACTIVATION_MIN:15 };
class MukiError_ extends Error {
  constructor(code,message,errors={}){super(message);this.code=code;this.errors=errors;}
}
function fail_(code,message,errors={}) {throw new MukiError_(code,message,errors);}
function bad_(message,errors={}) {fail_('VALIDATION',message,errors);}
function now_(){return new Date().toISOString();}
function future_(minutes){return new Date(Date.now()+minutes*60000).toISOString();}
function clean_(v){return typeof v==='string'?v.trim():'';}
function bool_(v){return v===true||v==='TRUE'||v===1;}
function validDate_(v){if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===v;}
function today_(){return Utilities.formatDate(new Date(),MUKI_TIMEZONE,'yyyy-MM-dd');}
function safeText_(v,min,max){return v.length>=min&&v.length<=max&&!/^[=+\-@]|[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(v);}
function emailValid_(v){return safeText_(v,3,120)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}
function username_(v){return clean_(v).toLowerCase();}
function usernameValid_(v){return /^[a-z][a-z0-9._]{2,23}$/.test(v);}
function phone_(v){let p=clean_(v).replace(/[\s()\.\-]/g,'');if(p.startsWith('+'))p=p.slice(1);else if(p.startsWith('0'))p='62'+p.slice(1);return /^[1-9]\d{7,14}$/.test(p)?p:'';}
function pinValid_(v){return typeof v==='string'&&/^\d{6}$/.test(v);}
function id_(prefix){return prefix+'-'+Utilities.getUuid().replace(/-/g,'');}
function props_(){return PropertiesService.getScriptProperties();}
let MUKI_RPC_PEPPER_=null; // request-local only; reset in finally
function pepper_(){if(MUKI_RPC_PEPPER_!==null)return MUKI_RPC_PEPPER_;const p=props_().getProperty('MUKI_AUTH_PEPPER')||'';if(!/^[a-f0-9]{64}$/i.test(p))fail_('SETUP_REQUIRED','Pengelola belum menyelesaikan konfigurasi akses MuKi.');return p;}
function hmac_(label,value){return Utilities.computeHmacSha256Signature(label+'\0'+String(value),pepper_(),Utilities.Charset.UTF_8).map(x=>(x+256)%256);}
function hex_(bytes){return bytes.map(n=>n.toString(16).padStart(2,'0')).join('');}
function secureBytes_(len){
  const result=[];while(result.length<len){result.push(...hmac_('random-v1',Utilities.getUuid()+'|'+Utilities.getUuid()+'|'+Date.now()));}
  return result.slice(0,len);
}
function randomPin_(){for(let i=0;i<50;i++){const b=secureBytes_(3),n=(b[0]<<16)|(b[1]<<8)|b[2];if(n<16000000){const pin=String(n%1000000).padStart(6,'0');if(!/^([0-9])\1{5}$/.test(pin)&&!['123456','654321','012345','123123','111222','000000'].includes(pin))return pin;}}throw new Error('Random PIN failed');}
function equal_(a,b){a=String(a);b=String(b);let v=a.length^b.length;const n=Math.max(a.length,b.length);for(let i=0;i<n;i++)v|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0);return v===0;}
function db_(){const id=props_().getProperty('MUKI_SPREADSHEET_ID');if(!id||props_().getProperty('MUKI_SCHEMA_VERSION')!=='1')fail_('SETUP_REQUIRED','Database MuKi belum diinisialisasi.');return SpreadsheetApp.openById(id);}
class MukiStore_ {
  constructor(metrics){
    this.ss=db_();this.cache=Object.create(null);this.dirty=false;
    this.metrics=metrics||{readRanges:0,cellsRead:0,writeRanges:0,rowsWritten:0,lockMs:0};
  }
  sheetInfo_(name){
    if(!Object.prototype.hasOwnProperty.call(MUKI_SCHEMA,name))throw new Error('Unknown table');
    const sh=this.ss.getSheetByName(name),cols=MUKI_SCHEMA[name];
    if(!sh)throw new Error('Muki schema incomplete: '+name);
    if(sh.getLastColumn()!==cols.length)throw new Error('Header sheet '+name+' tidak sesuai. Tidak ada migrasi otomatis.');
    return {sh,cols,lastRow:sh.getLastRow()};
  }
  read_(sh,row,col,n,w){
    this.metrics.readRanges++;this.metrics.cellsRead+=n*w;
    return sh.getRange(row,col,n,w).getValues();
  }
  checkHeader_(name,cols,header){
    if(header.some((v,i)=>String(v)!==cols[i]))throw new Error('Header sheet '+name+' berbeda. Backup dan periksa dahulu.');
  }
  table(name){
    if(this.cache[name])return this.cache[name];
    const {sh,cols,lastRow}=this.sheetInfo_(name);
    // Header and data in one read; schema verification is still strict on every request.
    const raw=this.read_(sh,1,1,Math.max(lastRow,1),cols.length);
    this.checkHeader_(name,cols,raw[0]);
    const rows=raw.slice(1).map((x,i)=>{
      const row=Object.fromEntries(cols.map((c,j)=>[c,x[j] instanceof Date?x[j].toISOString():x[j]]));
      Object.defineProperty(row,'_row',{value:i+2,writable:true,enumerable:false});return row;
    });
    return this.cache[name]={sh,cols,rows,nextRow:lastRow+1,maxRows:null};
  }
  all(name){return this.table(name).rows;}
  find(name,id){const t=this.table(name);return t.rows.find(r=>String(r[t.cols[0]])===String(id));}
  values_(cols,record){
    return cols.map(c=>{const v=record[c]??'';if(typeof v==='string'&&/^[=+\-@\t\r]/.test(v))throw new Error('Unsafe spreadsheet input');return v;});
  }
  writeRange_(t,first,values){
    const last=first+values.length-1;
    this.dirty=true;
    if(t.maxRows===null)t.maxRows=t.sh.getMaxRows();
    if(last>t.maxRows){t.sh.insertRowsAfter(t.maxRows,last-t.maxRows);t.maxRows=last;}
    const range=t.sh.getRange(first,1,values.length,t.cols.length);
    range.setNumberFormats(values.map(row=>row.map(v=>typeof v==='string'?'@':'General')));
    range.setValues(values);
    this.metrics.writeRanges++;this.metrics.rowsWritten+=values.length;
  }
  write(name,patch){
    const t=this.table(name),pk=t.cols[0],key=patch[pk];
    if(!key)throw new Error('Missing key');let old=t.rows.find(r=>r[pk]===key);
    const record={...(old||{}),...patch},values=this.values_(t.cols,record);
    const row=old?old._row:t.nextRow;
    this.writeRange_(t,row,[values]);
    if(old)Object.assign(old,record);else{old=record;Object.defineProperty(old,'_row',{value:row,enumerable:false});t.rows.push(old);t.nextRow=row+1;}
    return old;
  }
  patchBatch(name,patches){
    if(!patches.length)return;
    const t=this.table(name),pk=t.cols[0],byId=new Map(t.rows.map(r=>[r[pk],r])),seen=new Set();
    const changes=patches.map(p=>{const old=byId.get(p[pk]);if(!old||seen.has(p[pk]))throw new Error('Invalid batch patch');seen.add(p[pk]);const row={...old,...p};return {old,row,values:this.values_(t.cols,row)};}).sort((a,b)=>a.old._row-b.old._row);
    for(let i=0;i<changes.length;){let j=i+1;while(j<changes.length&&changes[j].old._row===changes[j-1].old._row+1)j++;
      const batch=changes.slice(i,j);this.writeRange_(t,batch[0].old._row,batch.map(x=>x.values));batch.forEach(x=>Object.assign(x.old,x.row));i=j;}
  }
  appendBatch(name,records){
    if(!records.length)return;
    const t=this.table(name),pk=t.cols[0],keys=new Set(t.rows.map(r=>r[pk]));
    const values=records.map(r=>{if(!r[pk]||keys.has(r[pk]))throw new Error('Duplicate catalog key');keys.add(r[pk]);return this.values_(t.cols,r);});
    const first=t.nextRow;this.writeRange_(t,first,values);
    records.forEach((r,i)=>{Object.defineProperty(r,'_row',{value:first+i,writable:true,enumerable:false});t.rows.push(r);});
    t.nextRow=first+records.length;
  }
  appendAudit(record){
    // Audit is append-only. Avoid loading the entire history into memory on each action.
    if(this.cache.AuditLog){this.write('AuditLog',record);return;}
    if(!this.auditCursor){
      const {sh,cols,lastRow}=this.sheetInfo_('AuditLog');
      this.checkHeader_('AuditLog',cols,this.read_(sh,1,1,1,cols.length)[0]);
      this.auditCursor={sh,cols,nextRow:lastRow+1,maxRows:null};
    }
    const t=this.auditCursor;this.writeRange_(t,t.nextRow,[this.values_(t.cols,record)]);t.nextRow++;
  }
}
function locked_(fn,metrics){
  const l=LockService.getScriptLock(),start=Date.now();let db;
  if(!l.tryLock(20000)){if(metrics)metrics.lockMs=Date.now()-start;fail_('BUSY','Sistem sedang sibuk. Coba lagi sebentar.');}
  if(metrics)metrics.lockMs=Date.now()-start;
  try{db=new MukiStore_(metrics);return fn(db);}
  finally{try{if(db?.dirty)SpreadsheetApp.flush();}finally{l.releaseLock();}}
}
function audit_(db,actor,actorId,action,type,entityId,result='OK'){
  db.appendAudit({AuditId:id_('audit'),EventAt:now_(),ActorType:actor,ActorId:actorId||'',Action:action,EntityType:type,EntityId:entityId||'',RequestId:id_('req'),Result:result,Summary:''});
}
function bcrypt_(){if(typeof MuKiBcrypt==='undefined')throw new Error('Bcrypt.gs missing');MuKiBcrypt.setRandomFallback(secureBytes_);return MuKiBcrypt;}
function prehash_(type,actor,secret){return hex_(hmac_('credential-v1',type+'|'+actor+'|'+secret));}
function credential_(db,type,id){return db.all('Credentials').find(r=>r.ActorType===type&&r.ActorId===id);}
function setSecret_(db,type,id,secret){
  const prior=credential_(db,type,id),b=bcrypt_(),salt=b.genSaltSync(MUKI_AUTH.KDF_COST),hash=b.hashSync(prehash_(type,id,secret),salt);
  return db.write('Credentials',{CredentialId:prior?.CredentialId||id_('cred'),ActorType:type,ActorId:id,SecretHash:hash,Salt:salt,Algorithm:'BCRYPT-HMAC-SHA256-V1',WorkFactor:MUKI_AUTH.KDF_COST,IsActive:true,ChangedAt:now_(),CredentialVersion:Number(prior?.CredentialVersion||0)+1});
}
function checkSecret_(db,type,id,secret){
  const c=credential_(db,type,id);if(!c||!bool_(c.IsActive)||c.Algorithm!=='BCRYPT-HMAC-SHA256-V1')return false;
  try{return bcrypt_().compareSync(prehash_(type,id,secret),c.SecretHash);}catch(e){return false;}
}
function revokeActor_(db,type,id){
  for(const r of db.all('AuthSessions'))if(!r.RevokedAt&&(r.ActorType===type&&r.ActorId===id||type==='STUDENT'&&r.StudentContextId===id))db.write('AuthSessions',{SessionId:r.SessionId,RevokedAt:now_()});
}
function activeActor_(db,type,id){
  if(type==='ADMIN')return !!db.all('Admins').find(r=>r.AdminId===id&&bool_(r.IsActive));
  if(type==='STUDENT')return db.find('Students',id)?.Status==='ACTIVE';
  if(type==='GUARDIAN')return db.find('Guardians',id)?.Status==='ACTIVE';
  return false;
}
function linked_(db,kid,guardian){return db.all('StudentGuardians').some(r=>r.StudentId===kid&&r.GuardianId===guardian&&bool_(r.IsVerified)&&!r.RevokedAt)&&activeActor_(db,'STUDENT',kid)&&activeActor_(db,'GUARDIAN',guardian);}
function newSession_(db,type,actor,student='',parentSession=''){
  const c=credential_(db,type,actor);if(!c||!bool_(c.IsActive))fail_('AUTH','Akses belum aktif.');
  const sid=id_('ses'),secret=hex_(secureBytes_(32)), token=sid+'.'+secret;
  db.write('AuthSessions',{SessionId:sid,ActorType:type,ActorId:actor,StudentContextId:student||'',ParentSessionId:parentSession||'',TokenHash:hex_(hmac_('session-v1',token)),CredentialVersion:c.CredentialVersion,CreatedAt:now_(),LastSeenAt:now_(),ExpiresAt:future_(type==='ADMIN'?MUKI_AUTH.ADMIN_HOURS*60:type==='STUDENT'?MUKI_AUTH.STUDENT_HOURS*60:MUKI_AUTH.PARENT_MAX_MIN),RevokedAt:''});
  return token;
}
function readSession_(db,token,type){
  if(typeof token!=='string'||!/^ses-[a-f0-9]{32}\.[a-f0-9]{64}$/.test(token))fail_('AUTH','Sesi tidak valid. Silakan masuk kembali.');
  const s=db.find('AuthSessions',token.split('.')[0]);
  if(!s||s.ActorType!==type||s.RevokedAt||!(Date.parse(s.ExpiresAt)>Date.now())||!equal_(s.TokenHash,hex_(hmac_('session-v1',token)))||!activeActor_(db,type,s.ActorId))fail_('AUTH','Sesi berakhir. Silakan masuk kembali.');
  const c=credential_(db,type,s.ActorId);
  if(!c||!bool_(c.IsActive)||String(c.CredentialVersion)!==String(s.CredentialVersion))fail_('AUTH','Akses berubah. Silakan masuk kembali.');
  if(type==='GUARDIAN'&&(!(Date.now()-Date.parse(s.LastSeenAt)<=MUKI_AUTH.PARENT_IDLE_MIN*60000)||!linked_(db,s.StudentContextId,s.ActorId)))fail_('PARENT_AUTH','Sesi wali berakhir. Masukkan PIN lagi.');
  return s;
}
function requireGuardian_(db,studentToken,guardianToken){
  const kid=readSession_(db,studentToken,'STUDENT');let g;try{g=readSession_(db,guardianToken,'GUARDIAN')}catch(e){if(e instanceof MukiError_&&e.code==='AUTH')fail_('PARENT_AUTH','Sesi wali berakhir. Masukkan PIN lagi.');throw e;}
  if(g.ParentSessionId!==kid.SessionId||g.StudentContextId!==kid.ActorId)fail_('PARENT_AUTH','Akses wali tidak sesuai dengan sesi siswa.');
  db.write('AuthSessions',{SessionId:g.SessionId,LastSeenAt:now_()});return g;
}
// Persist throttling under ScriptLock; identifier is keyed hash, not username.
// Global budget protects against arbitrary username/registration spam; rate limits are pilot controls, not a WAF.
function bucket_(db,type,name,global=false){return 'rate-'+hex_(hmac_('rate-v1',type+'|'+(global?'GLOBAL':name))).slice(0,40);}
function consume_(db,type,name,max,minutes,global=false){
  const key=bucket_(db,type,name,global),r=db.find('LoginAttempts',key);
  if(r&&r.LockedUntil&&Date.parse(r.LockedUntil)>Date.now())fail_('RATE_LIMIT','Terlalu banyak percobaan. Coba lagi beberapa menit.');
  const fresh=!r||Date.now()-Date.parse(r.WindowStart)>=minutes*60000;
  const n=fresh?1:Number(r.FailedCount||0)+1;
  if(n>max){db.write('LoginAttempts',{AttemptKey:key,ActorType:type,WindowStart:!fresh?r.WindowStart:now_(),FailedCount:n,LockedUntil:future_(minutes),UpdatedAt:now_()});fail_('RATE_LIMIT','Terlalu banyak percobaan. Coba lagi beberapa menit.');}
  db.write('LoginAttempts',{AttemptKey:key,ActorType:type,WindowStart:fresh?now_():r.WindowStart,FailedCount:n,LockedUntil:'',UpdatedAt:now_()});return key;
}
function resetBucket_(db,key){if(db.find('LoginAttempts',key))db.write('LoginAttempts',{AttemptKey:key,FailedCount:0,WindowStart:now_(),LockedUntil:'',UpdatedAt:now_()});}
function schools_(db){return db.all('Schools').filter(r=>bool_(r.IsActive)).sort((a,b)=>Number(a.SortOrder)-Number(b.SortOrder)).map(r=>({id:r.SchoolId,name:r.SchoolName}));}
function schoolByName_(db,name){return schools_(db).find(s=>s.name===name||s.id===name);}
function guardianPinState_(db,gid){const c=credential_(db,'GUARDIAN',gid);if(c&&bool_(c.IsActive))return 'active';const a=activeActivation_(db,gid);return a?'activation':'inactive';}
function activeActivation_(db,gid){return db.all('ActivationTokens').filter(a=>a.ActorType==='GUARDIAN'&&a.ActorId===gid&&a.Purpose==='GUARDIAN_PIN'&&!a.UsedAt&&!a.RevokedAt&&Number(a.FailedAttempts)<5&&Date.parse(a.ExpiresAt)>Date.now()).sort((a,b)=>String(b.CreatedAt).localeCompare(String(a.CreatedAt)))[0];}
function mapRows_(db,kid,verified=false){return db.all('StudentGuardians').filter(m=>m.StudentId===kid&&!m.RevokedAt&&(!verified||bool_(m.IsVerified)));}
function studentDto_(db,k,admin=false){
  const sc=db.find('Schools',k.SchoolId),maps=mapRows_(db,k.StudentId,!admin);
  const d={id:k.StudentId,username:k.Username,name:k.FullName,gender:k.Gender,birth:String(k.BirthDate),school:sc?.SchoolName||'',status:String(k.Status).toLowerCase(),parentIds:maps.map(m=>m.GuardianId),relationVerified:maps.length>0&&maps.every(m=>bool_(m.IsVerified)),registeredAt:String(k.RegisteredAt||''),reason:admin?k.RejectReason||'':''};
  if(admin){d.email=k.Email||'';d.phone=k.Phone?'+'+String(k.Phone).replace(/^\+/,''):'';d.parentCode=k.FamilyCodeRequested||'';}return d;
}
function guardianDto_(db,p,admin=false){const d={id:p.GuardianId,name:p.FullName,pinState:guardianPinState_(db,p.GuardianId)};if(admin){d.phone=p.Phone?'+'+String(p.Phone).replace(/^\+/,''):'';d.email=p.Email||'';d.code=p.FamilyCode||'';}return d;}
function studentContext_(db,kid){
  const k=db.find('Students',kid);const guardians=mapRows_(db,kid,true).filter(m=>linked_(db,kid,m.GuardianId)).map(m=>guardianDto_(db,db.find('Guardians',m.GuardianId)));
  const programs=studentPrograms_(db,k);
  return {kid:studentDto_(db,k),guardians,programs};
}
function adminState_(db,includePrograms=true){const state={kids:db.all('Students').map(k=>studentDto_(db,k,true)),parents:db.all('Guardians').filter(x=>x.Status==='ACTIVE').map(p=>guardianDto_(db,p,true)),schools:schools_(db)};if(includePrograms)state.programs=programSummaries_(db);return state;}
function registerStudent_(db,v){
  consume_(db,'REGISTER','',60,60,true);
  const n=clean_(v.name),u=username_(v.username),school=schoolByName_(db,clean_(v.school)),birth=clean_(v.birth),gen=clean_(v.gender),email=clean_(v.email),rawPhone=clean_(v.phone),ph=rawPhone?phone_(rawPhone):'',err={};
  if(!safeText_(n,2,100))err.name='Isi nama Kids 2–100 karakter.';
  if(!['L','P'].includes(gen))err.gender='Pilih jenis kelamin.';
  if(!validDate_(birth)||birth<'1900-01-01'||birth>today_())err.birth='Pilih tanggal lahir yang valid.';
  if(!school)err.school='Pilih sekolah dari daftar.';
  if(email&&!emailValid_(email))err.email='Email tidak valid.';
  if(rawPhone&&!ph)err.phone='Nomor HP tidak valid.';
  if(!usernameValid_(u))err.username='Username 3–24 karakter, dimulai huruf; huruf kecil, angka, titik, underscore.';
  if(db.all('Students').some(k=>String(k.Username).toLowerCase()===u))err.username='Username tidak tersedia. Pilih username lain.';
  if(v.guardianConsent!==true)err.consent='Persetujuan orang tua/wali wajib.';
  if(!['code','later'].includes(v.mapping))err.parentCode='Pilih cara menghubungkan wali.';
  const code=v.mapping==='code'?clean_(v.parentCode).toUpperCase():'';
  if(v.mapping==='code'&&!/^[A-Z0-9][A-Z0-9-]{3,29}$/.test(code))err.parentCode='Kode keluarga 4–30 huruf/angka/tanda -.';
  if(Object.keys(err).length)bad_('Periksa isian pendaftaran.',err);
  const k=db.write('Students',{StudentId:id_('student'),Username:u,FullName:n,Gender:gen,BirthDate:birth,SchoolId:school.id,Email:email,Phone:ph,FamilyCodeRequested:code,GuardianConsentAt:now_(),Status:'PENDING',RegisteredAt:now_(),UpdatedAt:now_()});
  audit_(db,'PUBLIC','','REGISTER','STUDENT',k.StudentId);
  return {kid:{id:k.StudentId,username:u,name:n,status:'pending'}};
}
function login_(db,v){
  const type=v.kind==='admin'?'ADMIN':v.kind==='kids'?'STUDENT':'';
  const u=username_(v.username),secret=typeof v.secret==='string'?v.secret:'';
  if(!type||!usernameValid_(u)||type==='STUDENT'&&!pinValid_(secret)||type==='ADMIN'&&(secret.length<14||secret.length>128))fail_('AUTH','Username atau kredensial tidak sesuai.');
  consume_(db,'LOGIN_'+type,'',120,10,true);
  const bucket=consume_(db,'LOGIN_'+type,u,5,15);
  const r=(type==='ADMIN'?db.all('Admins'):db.all('Students')).find(k=>String(k.Username).toLowerCase()===u);
  const id=r?(type==='ADMIN'?r.AdminId:r.StudentId):'';
  if(!r||!activeActor_(db,type,id)||!checkSecret_(db,type,id,secret))fail_('AUTH','Username atau kredensial tidak sesuai, atau akun belum aktif.');
  resetBucket_(db,bucket);
  const token=newSession_(db,type,id);
  audit_(db,type,id,'LOGIN',type,id);
  return type==='ADMIN'?{token,role:'admin',admin:{id,name:r.FullName,username:r.Username},state:adminState_(db)}:{token,role:'kids',...studentContext_(db,id)};
}
function saveGuardian_(db,admin,v){
  const name=clean_(v.name),email=clean_(v.email),phone=phone_(v.phone),code=clean_(v.code).toUpperCase(),id=clean_(v.id),old=id?db.find('Guardians',id):null,errors={};
  if(id&&!old)bad_('Wali tidak ditemukan.');
  if(!safeText_(name,2,100))errors.name='Nama wali wajib diisi (2–100 karakter).';
  if(!phone)errors.phone='Nomor HP wajib dan harus valid.';
  if(!emailValid_(email))errors.email='Email wajib dan harus valid.';
  if(!/^[A-Z0-9][A-Z0-9-]{3,29}$/.test(code)||db.all('Guardians').some(p=>p.GuardianId!==id&&p.FamilyCode===code))errors.code='Kode keluarga tidak valid atau telah digunakan.';
  if(Object.keys(errors).length)bad_('Periksa data wali.',errors);
  const p=db.write('Guardians',{GuardianId:id||id_('guardian'),FullName:name,Phone:phone,Email:email,FamilyCode:code,Status:'ACTIVE',CreatedAt:old?.CreatedAt||now_(),UpdatedAt:now_()});
  audit_(db,'ADMIN',admin.ActorId,old?'GUARDIAN_EDIT':'GUARDIAN_CREATE','GUARDIAN',p.GuardianId);
  return {parent:guardianDto_(db,p,true),state:adminState_(db,false)};
}
function mappingValues_(db,v,requireVerified){
  const kid=db.find('Students',clean_(v.kidId));if(!kid||kid.Status!=='PENDING')bad_('Pendaftaran tidak lagi menunggu persetujuan.');
  const school=schoolByName_(db,clean_(v.school));if(!school)bad_('Pilih sekolah yang valid.');
  if(!Array.isArray(v.parentIds)||v.parentIds.length>10||v.parentIds.some(x=>typeof x!=='string'))bad_('Mapping wali tidak valid.');
  const ids=[...new Set(v.parentIds)],verified=v.verified===true;
  if(requireVerified&&(!ids.length||!verified))bad_('Pilih minimal satu wali dan centang verifikasi hubungan.');
  for(const id of ids){const p=db.find('Guardians',id);if(!p||p.Status!=='ACTIVE'||!phone_(String(p.Phone))||!emailValid_(String(p.Email)))bad_('Pastikan wali aktif dan kontaknya lengkap.');}
  return {kid,school,ids,verified:verified&&ids.length>0};
}
function persistMapping_(db,admin,m){
  const existing=db.all('StudentGuardians').filter(r=>r.StudentId===m.kid.StudentId);
  for(const e of existing)if(!m.ids.includes(e.GuardianId)&&!e.RevokedAt)db.write('StudentGuardians',{MappingId:e.MappingId,IsVerified:false,VerifiedAt:'',VerifiedBy:'',RevokedAt:now_()});
  for(const id of m.ids){const e=existing.find(x=>x.GuardianId===id);db.write('StudentGuardians',{MappingId:e?.MappingId||id_('map'),StudentId:m.kid.StudentId,GuardianId:id,Relationship:e?.Relationship||'WALI',IsVerified:m.verified,VerifiedAt:m.verified?now_():'',VerifiedBy:m.verified?admin.ActorId:'',CreatedAt:e?.CreatedAt||now_(),RevokedAt:''});}
  db.write('Students',{StudentId:m.kid.StudentId,SchoolId:m.school.id,UpdatedAt:now_()});
}
function saveMappingService_(db,a,v,approve){
  const m=mappingValues_(db,v,approve);
  if(!approve){persistMapping_(db,a,m);audit_(db,'ADMIN',a.ActorId,'SAVE_MAPPING','STUDENT',m.kid.StudentId);return {state:adminState_(db,false)};}
  // PIN dibuat oleh server, tidak disimpan di kolom Students maupun draft.
  let pin;do{pin=randomPin_()}while(m.ids.some(id=>checkSecret_(db,'GUARDIAN',id,pin)));setSecret_(db,'STUDENT',m.kid.StudentId,pin);persistMapping_(db,a,m);
  db.write('Students',{StudentId:m.kid.StudentId,Status:'ACTIVE',ApprovedAt:now_(),ApprovedBy:a.ActorId,RejectReason:'',UpdatedAt:now_()});
  audit_(db,'ADMIN',a.ActorId,'APPROVE','STUDENT',m.kid.StudentId);
  return {receipt:{kid:studentDto_(db,m.kid,true),pin,guardians:m.ids.map(id=>guardianDto_(db,db.find('Guardians',id),true))},state:adminState_(db,false)};
}
function rejectStudent_(db,a,v){const k=db.find('Students',clean_(v.kidId)),reason=clean_(v.reason);if(!k||k.Status!=='PENDING')bad_('Pendaftaran tidak dapat ditolak.');if(!safeText_(reason,3,300))bad_('Isi alasan penolakan 3–300 karakter.');db.write('Students',{StudentId:k.StudentId,Status:'REJECTED',RejectReason:reason,UpdatedAt:now_()});audit_(db,'ADMIN',a.ActorId,'REJECT','STUDENT',k.StudentId);return {state:adminState_(db,false)};}
function editSchool_(db,a,v){const k=db.find('Students',clean_(v.kidId)),s=schoolByName_(db,clean_(v.school));if(!k||!['ACTIVE','PENDING'].includes(k.Status)||!s)bad_('Siswa atau sekolah tidak valid.');if(db.all('JournalHeaders').some(r=>r.StudentId===k.StudentId))bad_('Siswa sudah memiliki jurnal. Koreksi sekolah perlu ditinjau terpisah.');db.write('Students',{StudentId:k.StudentId,SchoolId:s.id,UpdatedAt:now_()});audit_(db,'ADMIN',a.ActorId,'EDIT_SCHOOL','STUDENT',k.StudentId);return {state:adminState_(db,false)};}
function resetStudent_(db,a,v){
  const k=db.find('Students',clean_(v.kidId));if(!k||k.Status!=='ACTIVE')bad_('Reset hanya untuk siswa aktif.');
  const guardians=mapRows_(db,k.StudentId,true).filter(m=>linked_(db,k.StudentId,m.GuardianId)).map(m=>db.find('Guardians',m.GuardianId)).filter(p=>phone_(String(p.Phone))&&emailValid_(String(p.Email)));
  if(!guardians.length)bad_('Wali terverifikasi dengan kontak lengkap wajib tersedia.');
  let pin;do{pin=randomPin_()}while(checkSecret_(db,'STUDENT',k.StudentId,pin)||guardians.some(g=>checkSecret_(db,'GUARDIAN',g.GuardianId,pin)));
  setSecret_(db,'STUDENT',k.StudentId,pin);revokeActor_(db,'STUDENT',k.StudentId);
  audit_(db,'ADMIN',a.ActorId,'RESET_PIN','STUDENT',k.StudentId);
  return {receipt:{kid:studentDto_(db,k,true),pin,guardians:guardians.map(g=>guardianDto_(db,g,true))},state:adminState_(db,false)};
}
function issueGuardian_(db,a,v){
  const p=db.find('Guardians',clean_(v.id));if(!p||p.Status!=='ACTIVE'||!phone_(String(p.Phone))||!emailValid_(String(p.Email)))bad_('Wali aktif dan kontak lengkap diperlukan.');
  if(!db.all('StudentGuardians').some(m=>m.GuardianId===p.GuardianId&&linked_(db,m.StudentId,p.GuardianId)))bad_('Hubungkan wali dengan minimal satu siswa aktif terlebih dahulu.');
  const code=randomPin_(),salt=hex_(secureBytes_(16)),aid=id_('activation');
  for(const old of db.all('ActivationTokens'))if(old.ActorType==='GUARDIAN'&&old.ActorId===p.GuardianId&&!old.UsedAt&&!old.RevokedAt)db.write('ActivationTokens',{ActivationId:old.ActivationId,RevokedAt:now_()});
  const c=credential_(db,'GUARDIAN',p.GuardianId);if(c)db.write('Credentials',{CredentialId:c.CredentialId,IsActive:false,CredentialVersion:Number(c.CredentialVersion)+1,ChangedAt:now_()});
  revokeActor_(db,'GUARDIAN',p.GuardianId);
  const expiresAt=future_(MUKI_AUTH.ACTIVATION_MIN);
  db.write('ActivationTokens',{ActivationId:aid,ActorType:'GUARDIAN',ActorId:p.GuardianId,Purpose:'GUARDIAN_PIN',TokenHash:hex_(hmac_('activate-v1',aid+'|'+salt+'|'+code)),Salt:salt,ExpiresAt:expiresAt,FailedAttempts:0,IssuedBy:a.ActorId,CreatedAt:now_()});
  audit_(db,'ADMIN',a.ActorId,'ISSUE_ACTIVATION','GUARDIAN',p.GuardianId);
  return {activation:{guardian:guardianDto_(db,p,true),code,expiresAt},state:adminState_(db,false)};
}
function guardianEnter_(db,k,v,activate){
  const gid=clean_(v.guardianId);if(!linked_(db,k.ActorId,gid))fail_('PARENT_AUTH','Wali tidak terhubung dengan siswa ini.');
  consume_(db,'PARENT','',100,10,true);const bucket=consume_(db,'PARENT',gid,5,15);
  const p=db.find('Guardians',gid);
  if(activate){
    const code=typeof v.code==='string'?v.code:'',pin=typeof v.pin==='string'?v.pin:'',confirm=typeof v.confirm==='string'?v.confirm:'',t=activeActivation_(db,gid);
    if(!t||!pinValid_(code)||!equal_(t.TokenHash,hex_(hmac_('activate-v1',t.ActivationId+'|'+t.Salt+'|'+code)))){
      if(t){const n=Number(t.FailedAttempts)+1;db.write('ActivationTokens',{ActivationId:t.ActivationId,FailedAttempts:n,RevokedAt:n>=5?now_():''});}
      fail_('PARENT_AUTH','Kode aktivasi salah, kedaluwarsa, atau telah digunakan.');
    }
    if(!pinValid_(pin)||pin!==confirm||pin===code||/^([0-9])\1{5}$/.test(pin)||['123456','654321','012345','123123'].includes(pin))bad_('Buat PIN 6 digit berbeda dari kode aktivasi; hindari angka berulang/berurutan.');
    const linkedKids=db.all('StudentGuardians').filter(m=>m.GuardianId===gid&&bool_(m.IsVerified)&&!m.RevokedAt).map(m=>m.StudentId);
    if(linkedKids.some(id=>checkSecret_(db,'STUDENT',id,pin)))bad_('PIN wali harus berbeda dari PIN setiap anak yang terhubung.');
    setSecret_(db,'GUARDIAN',gid,pin);db.write('ActivationTokens',{ActivationId:t.ActivationId,UsedAt:now_()});audit_(db,'GUARDIAN',gid,'ACTIVATE_PIN','GUARDIAN',gid);
  }else if(!pinValid_(v.pin)||!checkSecret_(db,'GUARDIAN',gid,v.pin))fail_('PARENT_AUTH','PIN wali tidak sesuai atau belum aktif.');
  resetBucket_(db,bucket);
  // Hanya satu akses wali aktif dalam satu sesi siswa yang sama.
  for(const s of db.all('AuthSessions'))if(s.ActorType==='GUARDIAN'&&s.ParentSessionId===k.SessionId&&!s.RevokedAt)db.write('AuthSessions',{SessionId:s.SessionId,RevokedAt:now_()});
  const parentToken=newSession_(db,'GUARDIAN',gid,k.ActorId,k.SessionId);
  audit_(db,'GUARDIAN',gid,'ENTER_PARENT','STUDENT',k.ActorId);
  return {parentToken,guardian:guardianDto_(db,p),kid:studentDto_(db,db.find('Students',k.ActorId)),idleMinutes:MUKI_AUTH.PARENT_IDLE_MIN,inbox:parentJournalInbox_(db,k.ActorId)};
}
function logout_(db,v){
  const type=v.kind==='admin'?'ADMIN':'STUDENT';const s=readSession_(db,v.token,type);
  db.write('AuthSessions',{SessionId:s.SessionId,RevokedAt:now_()});
  for(const r of db.all('AuthSessions'))if(r.ParentSessionId===s.SessionId&&!r.RevokedAt)db.write('AuthSessions',{SessionId:r.SessionId,RevokedAt:now_()});
  audit_(db,type,s.ActorId,'LOGOUT',type,s.ActorId);return {};
}
function deploymentSafe_(){
  if(typeof runSetup==='function'||typeof runValidation==='function'||typeof runBootstrap==='function')fail_('SETUP_REQUIRED','Hapus wrapper runSetup, runValidation, dan runBootstrap sebelum menggunakan web app.');
  return pepper_();
}
function doGet(){
  try{deploymentSafe_()}catch(e){return HtmlService.createHtmlOutput('<h2>Setup MuKi belum selesai</h2><p>Pengelola perlu menyelesaikan bootstrap dan menghapus wrapper setup sebelum deploy.</p>').setTitle('MuKi — Setup');}
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('MuKi — Muslim Kids').addMetaTag('viewport','width=device-width, initial-scale=1');
}
function mukiRpc(action,v){
  const started=Date.now(),metrics={readRanges:0,cellsRead:0,writeRanges:0,rowsWritten:0,lockMs:0};
  const label=typeof action==='string'&&/^[a-zA-Z]{1,40}$/.test(action)?action:'invalid';let status='ERROR';
  try{
    MUKI_RPC_PEPPER_=deploymentSafe_();
    if(typeof action!=='string'||!v||typeof v!=='object'||Array.isArray(v)||JSON.stringify(v).length>(['journalSave','journalSubmit','parentReviewSave','parentVerify'].includes(action)?120000:12000))bad_('Permintaan tidak valid.');
    return locked_(db=>{
      let data;
      switch(action){
        case 'schools':data={schools:schools_(db)};break;
        case 'register':data=registerStudent_(db,v);break;
        case 'login':data=login_(db,v);break;
        case 'logout':data=logout_(db,v);break;
        case 'studentContext':{const k=readSession_(db,v.token,'STUDENT');data=studentContext_(db,k.ActorId);break;}
        case 'journalOpen':case 'journalSave':case 'journalSubmit':{const a=readSession_(db,v.token,'STUDENT'),k=db.find('Students',a.ActorId);data=action==='journalOpen'?journalOpen_(db,k,v):journalSave_(db,k,v,action==='journalSubmit');break;}
        case 'parentInbox':case 'parentJournal':case 'parentReviewSave':case 'parentVerify':case 'parentRewardOpen':case 'parentVoucherResolve':{
          const g=requireGuardian_(db,v.token,v.parentToken);
          switch(action){case 'parentInbox':data={inbox:parentJournalInbox_(db,g.StudentContextId)};break;case 'parentJournal':data=p5ReviewDetail_(db,g,v);break;case 'parentReviewSave':case 'parentVerify':data=p5ReviewSave_(db,g,v,action==='parentVerify');break;case 'parentRewardOpen':data={wallet:p5Wallet_(db,g.StudentContextId)};break;case 'parentVoucherResolve':data=p5ResolveVoucher_(db,g,v);break;}break;
        }
        case 'rewardOpen':case 'rewardRedeem':case 'rewardResume':case 'quizStart':case 'quizFinish':{
          const k=readSession_(db,v.token,'STUDENT');
          switch(action){case 'rewardOpen':data={wallet:p5Wallet_(db,k.ActorId)};break;case 'rewardRedeem':data=p5Redeem_(db,k,v);break;case 'rewardResume':data=p5ResumeRedeem_(db,k,v);break;case 'quizStart':data=p5QuizStart_(db,k,v);break;case 'quizFinish':data=p5QuizFinish_(db,k,v);break;}break;
        }
        case 'studentProgram':{const k=readSession_(db,v.token,'STUDENT');data=studentProgramDetail_(db,db.find('Students',k.ActorId),v);break;}
        case 'programSave':case 'catalogGet':case 'catalogRevise':case 'catalogSave':case 'programPublish':case 'programClose':{const a=readSession_(db,v.token,'ADMIN');data=programAction_(db,a,action,v);break;}
        case 'parentEnter':case 'parentActivate':{const k=readSession_(db,v.token,'STUDENT');data=guardianEnter_(db,k,v,action==='parentActivate');break;}
        case 'parentSession':{const g=requireGuardian_(db,v.token,v.parentToken);data={guardian:guardianDto_(db,db.find('Guardians',g.ActorId)),kid:studentDto_(db,db.find('Students',g.StudentContextId))};break;}
        case 'parentExit':{const k=readSession_(db,v.token,'STUDENT');const g=readSession_(db,v.parentToken,'GUARDIAN');if(g.ParentSessionId!==k.SessionId||g.StudentContextId!==k.ActorId)fail_('PARENT_AUTH','Akses wali tidak sesuai.');db.write('AuthSessions',{SessionId:g.SessionId,RevokedAt:now_()});data={};break;}
        case 'adminState':case 'saveGuardian':case 'saveMapping':case 'approveStudent':case 'rejectStudent':case 'editSchool':case 'resetStudentPin':case 'issueGuardianActivation':{
          const a=readSession_(db,v.token,'ADMIN');
          switch(action){
            case 'adminState':{
              data={state:adminState_(db)};
              if(v.programId){
                const p=db.find('Programs',clean_(v.programId));
                if(p)data.catalog=catalogDetail_(db,p,'');
              }
              break;
            }
            case 'saveGuardian':data=saveGuardian_(db,a,v);break;
            case 'saveMapping':case 'approveStudent':data=saveMappingService_(db,a,v,action==='approveStudent');break;
            case 'rejectStudent':data=rejectStudent_(db,a,v);break;
            case 'editSchool':data=editSchool_(db,a,v);break;
            case 'resetStudentPin':data=resetStudent_(db,a,v);break;
            case 'issueGuardianActivation':data=issueGuardian_(db,a,v);break;
          }break;
        }
        default:fail_('NOT_FOUND','Aksi tidak tersedia.');
      }
      status='OK';return {ok:true,...data};
    },metrics);
  }catch(e){
    status=e instanceof MukiError_?e.code:'SERVER_ERROR';
    // Never log request, password, PIN, session token, personal data or raw exception payload.
    if(e instanceof MukiError_)return {ok:false,code:e.code,message:e.message,errors:e.errors};
    console.error('MuKi RPC internal failure. Action: '+(typeof action==='string'&&/^[a-zA-Z]{1,40}$/.test(action)?action:'invalid'));
    return {ok:false,code:'SERVER_ERROR',message:'Terjadi kesalahan server. Hubungi pengelola.'};
  }finally{
    MUKI_RPC_PEPPER_=null;
    // Safe performance counters only: never include request content, IDs, PIN, tokens or personal data.
    console.log('MuKi PERF action='+label+' status='+status+' elapsedMs='+(Date.now()-started)+' lockMs='+metrics.lockMs+' readRanges='+metrics.readRanges+' cellsRead='+metrics.cellsRead+' writeRanges='+metrics.writeRanges+' rowsWritten='+metrics.rowsWritten);
  }
}
/** Bootstrap khusus pemilik script: jalankan melalui wrapper sementara, HAPUS sebelum Deploy. */
function bootstrapAdmin_(){
  const p=props_(),password=p.getProperty('MUKI_BOOTSTRAP_PASSWORD')||'',username=username_(p.getProperty('MUKI_BOOTSTRAP_USERNAME')||'admin');
  if(!usernameValid_(username))throw new Error('Username admin tidak valid.');
  if(password.length<14||password.length>128)throw new Error('Set MUKI_BOOTSTRAP_PASSWORD: password unik minimal 14 karakter, maksimal 128.');
  pepper_();
  const result=locked_(db=>{
    const users=db.all('Admins');if(users.some(a=>bool_(a.IsActive)))throw new Error('Admin aktif sudah tersedia. Bootstrap tidak boleh diulang.');
    let a=users.find(x=>x.Username===username);
    const aid=a?.AdminId||id_('admin');setSecret_(db,'ADMIN',aid,password);
    db.write('Admins',{AdminId:aid,Username:username,FullName:'Administrator MuKi',Email:'',IsActive:true,CreatedAt:a?.CreatedAt||now_(),UpdatedAt:now_()});
    audit_(db,'SYSTEM','','BOOTSTRAP_ADMIN','ADMIN',aid);return {ok:true,username};
  });
  p.deleteProperty('MUKI_BOOTSTRAP_PASSWORD');console.log('Admin berhasil dibuat. Username: '+result.username+'. Hapus wrapper bootstrap sebelum deploy.');return result;
}

;
/** MuKi Fase 3 — master program + immutable catalog versions. Private helpers only.
 * Requires existing schema v1 and Backend.gs Fase 3. No migration/bootstrap.
 * All actions run inside the authenticated mukiRpc + ScriptLock.
 */
const MUKI_CATALOG_COLORS=['green','coral','purple','blue','amber'];
const MUKI_CATALOG_ICONS=['calendar','moon','home','sun','heart','book','star','check'];
const MUKI_CATALOG_CAP={category:30,subcategory:100,task:300};
function programRow_(db,id){
  const p=db.find('Programs',clean_(id));
  if(!p)fail_('NOT_FOUND','Program tidak ditemukan.');
  return p;
}
function programVersions_(db,p){
  return db.all('CatalogVersions').filter(x=>x.ProgramId===p.ProgramId).sort((a,b)=>Number(b.VersionNo)-Number(a.VersionNo));
}
function programPointer_(db,p){
  const v=db.find('CatalogVersions',p.ActiveCatalogVersionId);
  return v&&v.ProgramId===p.ProgramId?v:null;
}
function draftVersion_(db,p){return programVersions_(db,p).find(v=>v.Status==='DRAFT');}
// Recovery if publication reached the immutable version but updating the program pointer was interrupted.
function pendingPublished_(db,p){
  const pointer=programPointer_(db,p),latest=programVersions_(db,p).find(v=>v.Status==='PUBLISHED');
  return pointer&&latest&&Number(latest.VersionNo)>Number(pointer.VersionNo)?latest:null;
}
function versionDto_(v){
  return {id:v.CatalogVersionId,number:Number(v.VersionNo),status:v.Status,createdAt:String(v.CreatedAt||''),publishedAt:String(v.PublishedAt||'')};
}
function programPhase_(p,day){
  if(p.Status==='CLOSED')return 'CLOSED';
  if(p.Status!=='ACTIVE')return 'DRAFT';
  if(p.StartDate&&String(p.StartDate)>day)return 'UPCOMING';
  if(p.EndDate&&String(p.EndDate)<day)return 'ENDED';
  return 'RUNNING';
}
function programDto_(db,p,admin=false,day=today_()){
  const pointer=programPointer_(db,p),phase=programPhase_(p,day);
  const dto={id:p.ProgramId,name:p.ProgramName,desc:p.Description||'',periodType:p.PeriodType,start:String(p.StartDate||''),end:String(p.EndDate||''),weekend:bool_(p.WeekdaysOnly),icon:p.Icon,schoolId:p.SchoolId||'',school:db.find('Schools',p.SchoolId)?.SchoolName||'Semua sekolah',status:p.Status,phase,version:pointer?.Status==='PUBLISHED'?versionDto_(pointer):null};
  if(admin){
    const draft=draftVersion_(db,p);
    dto.draft=draft?versionDto_(draft):null;
    const pending=pendingPublished_(db,p);dto.pendingPublication=pending?versionDto_(pending):null;
    dto.catalogId=draft?.CatalogVersionId||pending?.CatalogVersionId||pointer?.CatalogVersionId||'';
    dto.hasJournals=db.all('JournalHeaders').some(j=>j.ProgramId===p.ProgramId);
  }
  return dto;
}
function programSummaries_(db){const day=today_();return db.all('Programs').map(p=>programDto_(db,p,true,day));}
function programForStudent_(db,p,k){
  return p.Status==='ACTIVE'&&(!p.SchoolId||p.SchoolId===k.SchoolId)&&programPointer_(db,p)?.Status==='PUBLISHED';
}
function studentPrograms_(db,k){const day=today_();return db.all('Programs').filter(p=>programForStudent_(db,p,k)).map(p=>programDto_(db,p,false,day));}
function sortCatalog_(a,b){return Number(a.SortOrder)-Number(b.SortOrder)||String(Object.values(a)[0]).localeCompare(String(Object.values(b)[0]));}
function catalogRows_(db,vid){
  const cats=db.all('Categories').filter(c=>c.CatalogVersionId===vid).sort(sortCatalog_);
  const catIds=new Set(cats.map(c=>c.CategoryId));
  const subs=db.all('Subcategories').filter(s=>catIds.has(s.CategoryId)).sort(sortCatalog_);
  const subIds=new Set(subs.map(s=>s.SubcategoryId));
  const tasks=db.all('Tasks').filter(t=>subIds.has(t.SubcategoryId)).sort(sortCatalog_);
  return {cats,subs,tasks};
}
function catalogTree_(db,vid,onlyActive=false){
  const {cats,subs,tasks}=catalogRows_(db,vid);
  const included=r=>!onlyActive||bool_(r.IsActive);
  return cats.filter(included).map(c=>({id:c.CategoryId,name:c.CategoryName,order:Number(c.SortOrder),active:bool_(c.IsActive),subcategories:subs.filter(s=>s.CategoryId===c.CategoryId&&included(s)).map(s=>({id:s.SubcategoryId,name:s.SubcategoryName,weight:Number(s.Weight),color:s.Color,icon:s.Icon,order:Number(s.SortOrder),active:bool_(s.IsActive),tasks:tasks.filter(t=>t.SubcategoryId===s.SubcategoryId&&included(t)).map(t=>({id:t.TaskId,name:t.TaskName,inputType:t.InputType,weight:Number(t.Weight),targetMode:t.TargetMode,targetMinutes:t.TargetMinutes===''?null:Number(t.TargetMinutes),order:Number(t.SortOrder),active:bool_(t.IsActive)}))}))}));
}
function catalogIssues_(db,vid){
  const tree=catalogTree_(db,vid,true),issues=[];let weight=0,count=0;
  if(!tree.length)issues.push('Minimal satu kategori aktif.');
  for(const c of tree){
    if(!c.subcategories.length)issues.push('Kategori '+c.name+' belum memiliki subkategori aktif.');
    for(const s of c.subcategories){
      weight+=s.weight;
      if(!Number.isInteger(s.weight)||s.weight<1||s.weight>100)issues.push('Bobot subkategori '+s.name+' tidak valid.');
      if(!s.tasks.length)issues.push('Subkategori '+s.name+' belum memiliki task aktif.');
      for(const t of s.tasks){
        count++;
        if(!Number.isInteger(t.weight)||t.weight<1||t.weight>100||!['CHECK','DURATION'].includes(t.inputType))issues.push('Konfigurasi task '+t.name+' tidak valid.');
        if(t.inputType==='DURATION'&&!(t.targetMode==='GRADE'||t.targetMode==='FIXED'&&Number.isInteger(t.targetMinutes)&&t.targetMinutes>=1&&t.targetMinutes<=1440))issues.push('Target durasi '+t.name+' tidak valid.');
      }
    }
  }
  if(weight!==100)issues.push('Total bobot subkategori aktif harus 100%. Saat ini '+weight+'%.');
  return {issues,weight,count};
}
function catalogDetail_(db,p,requestedId){
  const versions=programVersions_(db,p),draft=draftVersion_(db,p),pointer=programPointer_(db,p);
  const picked=requestedId?versions.find(v=>v.CatalogVersionId===requestedId):draft||pendingPublished_(db,p)||pointer;
  if(!picked||!['PUBLISHED','DRAFT'].includes(picked.Status))fail_('NOT_FOUND','Versi katalog tidak tersedia.');
  const check=catalogIssues_(db,picked.CatalogVersionId);
  return {program:programDto_(db,p,true),version:versionDto_(picked),versions:versions.filter(v=>['PUBLISHED','DRAFT'].includes(v.Status)).map(versionDto_),tree:catalogTree_(db,picked.CatalogVersionId),editable:p.Status!=='CLOSED'&&picked.Status==='DRAFT',...check};
}
function catalogInt_(value,min,max,label){
  if((typeof value!=='number'&&typeof value!=='string')||String(value).trim()==='')bad_(label+' wajib diisi.');
  const n=Number(value);if(!Number.isInteger(n)||n<min||n>max)bad_(label+' harus bilangan bulat '+min+'–'+max+'.');return n;
}
function catalogName_(v,label,max=100){const n=clean_(v);if(!safeText_(n,2,max))bad_(label+' harus 2–'+max+' karakter dan tidak boleh berupa formula.');return n;}
function programData_(db,v,requireDates){
  const name=catalogName_(v.name,'Nama program'),desc=clean_(v.desc),period=clean_(v.periodType),start=clean_(v.start),end=clean_(v.end),school=clean_(v.schoolId),icon=clean_(v.icon);
  if(desc&&!safeText_(desc,1,400))bad_('Deskripsi tidak valid (maksimal 400 karakter).');
  if(!['FIXED','MONTHLY'].includes(period))bad_('Pilih tipe periode.');
  if(start&&!validDate_(start)||end&&!validDate_(end)||end&&!start||start&&end&&start>end)bad_('Periode tanggal tidak valid.');
  if(requireDates&&(!start||period==='FIXED'&&!end))bad_('Tanggal mulai wajib; program periode tetap juga wajib memiliki tanggal selesai.');
  if(school&&!schools_(db).some(s=>s.id===school))bad_('Sekolah tidak tersedia.');
  if(typeof v.weekend!=='boolean')bad_('Pilih jadwal hari aktif.');
  if(!MUKI_CATALOG_ICONS.includes(icon))bad_('Pilih ikon program.');
  return {ProgramName:name,Description:desc,PeriodType:period,StartDate:start,EndDate:end,WeekdaysOnly:v.weekend,SchoolId:school,Icon:icon};
}
function programDataFromRow_(p){return {name:p.ProgramName,desc:p.Description,periodType:p.PeriodType,start:String(p.StartDate||''),end:String(p.EndDate||''),schoolId:p.SchoolId||'',weekend:bool_(p.WeekdaysOnly),icon:p.Icon};}
function batchCatalogInsert_(db,name,records){db.appendBatch(name,records);}
function copyCatalogRows_(db,sourceId,destId){
  const {cats,subs,tasks}=catalogRows_(db,sourceId),cm=new Map(),sm=new Map();
  if(cats.length>MUKI_CATALOG_CAP.category||subs.length>MUKI_CATALOG_CAP.subcategory||tasks.length>MUKI_CATALOG_CAP.task)bad_('Katalog sumber melampaui batas DEV.');
  const cc=cats.map(r=>{const id=id_('cat');cm.set(r.CategoryId,id);return {...r,CategoryId:id,CatalogVersionId:destId};});
  const sc=subs.map(r=>{const id=id_('sub');sm.set(r.SubcategoryId,id);return {...r,SubcategoryId:id,CategoryId:cm.get(r.CategoryId)};});
  const tc=tasks.map(r=>({...r,TaskId:id_('task'),SubcategoryId:sm.get(r.SubcategoryId)}));
  batchCatalogInsert_(db,'Categories',cc);batchCatalogInsert_(db,'Subcategories',sc);batchCatalogInsert_(db,'Tasks',tc);
}
function programSave_(db,a,v){
  const p=v.id?programRow_(db,v.id):null;
  if(p?.Status==='CLOSED')bad_('Program yang sudah ditutup tidak dapat diubah.');
  const patch=programData_(db,v,p?.Status==='ACTIVE');
  if(db.all('Programs').some(x=>x.ProgramId!==p?.ProgramId&&String(x.ProgramName).toLowerCase()===patch.ProgramName.toLowerCase()))bad_('Nama program sudah digunakan.');
  if(p){
    if(db.all('JournalHeaders').some(j=>j.ProgramId===p.ProgramId)&&['PeriodType','StartDate','EndDate','WeekdaysOnly','SchoolId'].some(k=>String(p[k])!==String(patch[k])))bad_('Periode, sekolah dan jadwal dikunci karena jurnal sudah ada.');
    db.write('Programs',{ProgramId:p.ProgramId,...patch,UpdatedAt:now_()});
    audit_(db,'ADMIN',a.ActorId,'UPDATE_PROGRAM','PROGRAM',p.ProgramId);
    return {program:programDto_(db,p,true),programs:programSummaries_(db),...(v.openCatalog===true?{catalog:catalogDetail_(db,p,'')}:{})};
  }
  let source=null;
  if(v.templateId){const q=programRow_(db,v.templateId);source=programPointer_(db,q);if(!source||source.Status!=='PUBLISHED')bad_('Template belum memiliki katalog publikasi.');}
  if(db.all('Programs').length>=100)bad_('Batas 100 program DEV tercapai.');
  const pid=id_('program'),vid=id_('catalog'),time=now_();
  const created=db.write('Programs',{ProgramId:pid,...patch,Status:'DRAFT',ActiveCatalogVersionId:vid,CreatedAt:time,UpdatedAt:time});
  db.write('CatalogVersions',{CatalogVersionId:vid,ProgramId:pid,VersionNo:1,Status:'BUILDING',CreatedAt:time,CreatedBy:a.ActorId,PublishedAt:''});
  if(source)copyCatalogRows_(db,source.CatalogVersionId,vid);
  db.write('CatalogVersions',{CatalogVersionId:vid,Status:'DRAFT'});
  audit_(db,'ADMIN',a.ActorId,'CREATE_PROGRAM','PROGRAM',pid);
  return {program:programDto_(db,created,true),programs:programSummaries_(db),...(v.openCatalog===true?{catalog:catalogDetail_(db,created,'')}:{})};
}
function catalogRevise_(db,a,v){
  const p=programRow_(db,v.programId);if(p.Status==='CLOSED')bad_('Program ditutup.');
  const draft=draftVersion_(db,p);if(draft)return {catalog:catalogDetail_(db,p,draft.CatalogVersionId)};
  const source=programPointer_(db,p);
  if(pendingPublished_(db,p))bad_('Selesaikan publikasi versi terbaru sebelum membuat revisi.');
  // BUILDING is not exposed. A failed clone never overwrites the published source.
  if(!source||source.Status!=='PUBLISHED')bad_('Katalog belum siap. Hubungi pengelola.');
  if(source.CatalogVersionId!==v.versionId)bad_('Muat ulang katalog sebelum membuat revisi.');
  const versions=programVersions_(db,p);if(versions.length>=30)bad_('Batas 30 versi DEV tercapai.');
  const vid=id_('catalog');
  db.write('CatalogVersions',{CatalogVersionId:vid,ProgramId:p.ProgramId,VersionNo:Math.max(...versions.map(x=>Number(x.VersionNo)),0)+1,Status:'BUILDING',CreatedAt:now_(),CreatedBy:a.ActorId,PublishedAt:''});
  copyCatalogRows_(db,source.CatalogVersionId,vid);
  db.write('CatalogVersions',{CatalogVersionId:vid,Status:'DRAFT'});
  audit_(db,'ADMIN',a.ActorId,'CREATE_CATALOG_REVISION','CATALOG',vid);
  return {catalog:catalogDetail_(db,p,vid),programs:programSummaries_(db)};
}
function catalogSave_(db,a,v){
  const p=programRow_(db,v.programId),draft=draftVersion_(db,p);
  if(p.Status==='CLOSED'||!draft||draft.CatalogVersionId!==v.versionId)bad_('Hanya katalog draf terkini yang dapat diubah.');
  const vid=draft.CatalogVersionId,rows=catalogRows_(db,vid),kind=v.kind;
  if(!['category','subcategory','task'].includes(kind))bad_('Jenis katalog tidak valid.');
  const cfg={category:['Categories','CategoryId','CategoryName',rows.cats,'CatalogVersionId'],subcategory:['Subcategories','SubcategoryId','SubcategoryName',rows.subs,'CategoryId'],task:['Tasks','TaskId','TaskName',rows.tasks,'SubcategoryId']}[kind];
  const [table,pk,nameCol,items,parentCol]=cfg,parentId=kind==='category'?vid:clean_(v.parentId),old=v.id?items.find(r=>r[pk]===v.id):null;
  if(v.id&&!old)bad_('Item tidak ada pada versi draf ini.');
  if(kind==='subcategory'&&!rows.cats.some(c=>c.CategoryId===parentId)||kind==='task'&&!rows.subs.some(s=>s.SubcategoryId===parentId))bad_('Induk katalog tidak valid.');
  if(old&&old[parentCol]!==parentId)bad_('Induk item tidak dapat diganti.');
  if(!old&&items.length>=MUKI_CATALOG_CAP[kind])bad_('Jumlah item katalog melampaui batas DEV.');
  const name=catalogName_(v.name,kind==='task'?'Nama task':kind==='subcategory'?'Nama subkategori':'Nama kategori',120);
  if(items.some(r=>r[pk]!==old?.[pk]&&r[parentCol]===parentId&&String(r[nameCol]).toLowerCase()===name.toLowerCase()))bad_('Nama sudah digunakan pada induk yang sama.');
  if(typeof v.active!=='boolean')bad_('Pilih status aktif.');
  const patch={[pk]:old?.[pk]||id_(({category:'cat',subcategory:'sub',task:'task'})[kind]),[parentCol]:parentId,[nameCol]:name,SortOrder:catalogInt_(v.order,1,9999,'Urutan'),IsActive:v.active};
  if(kind!=='category')patch.Weight=catalogInt_(v.weight,1,100,'Bobot');
  if(kind==='subcategory'){
    if(!MUKI_CATALOG_COLORS.includes(v.color)||!MUKI_CATALOG_ICONS.includes(v.icon))bad_('Pilih warna dan ikon subkategori.');
    patch.Color=v.color;patch.Icon=v.icon;
  }
  if(kind==='task'){
    if(!['CHECK','DURATION'].includes(v.inputType))bad_('Tipe input tidak valid.');
    patch.InputType=v.inputType;patch.TargetMode='NONE';patch.TargetMinutes='';
    if(v.inputType==='DURATION'){
      if(!['GRADE','FIXED'].includes(v.targetMode))bad_('Pilih mode target durasi.');
      patch.TargetMode=v.targetMode;if(v.targetMode==='FIXED')patch.TargetMinutes=catalogInt_(v.targetMinutes,1,1440,'Target menit');
    }
  }
  db.write(table,patch);audit_(db,'ADMIN',a.ActorId,old?'UPDATE_CATALOG_ITEM':'CREATE_CATALOG_ITEM',kind.toUpperCase(),patch[pk]);
  return {catalog:catalogDetail_(db,p,vid)};
}
function programPublish_(db,a,v){
  const p=programRow_(db,v.programId);if(p.Status==='CLOSED')bad_('Program ditutup.');
  programData_(db,programDataFromRow_(p),true);
  const picked=draftVersion_(db,p)||pendingPublished_(db,p)||programPointer_(db,p);
  if(!picked||picked.CatalogVersionId!==v.versionId||!['DRAFT','PUBLISHED'].includes(picked.Status))bad_('Versi katalog berubah. Muat ulang.');
  const check=catalogIssues_(db,picked.CatalogVersionId);if(check.issues.length)bad_(check.issues.slice(0,4).join(' '));
  // Publish content first, update pointer + ACTIVE last; historical rows remain immutable.
  if(picked.Status==='DRAFT')db.write('CatalogVersions',{CatalogVersionId:picked.CatalogVersionId,Status:'PUBLISHED',PublishedAt:now_()});
  db.write('Programs',{ProgramId:p.ProgramId,Status:'ACTIVE',ActiveCatalogVersionId:picked.CatalogVersionId,UpdatedAt:now_()});
  audit_(db,'ADMIN',a.ActorId,'PUBLISH_PROGRAM','PROGRAM',p.ProgramId);
  return {catalog:catalogDetail_(db,p,picked.CatalogVersionId),programs:programSummaries_(db)};
}
function programClose_(db,a,v){
  const p=programRow_(db,v.programId);if(p.Status!=='ACTIVE')bad_('Hanya program aktif yang dapat ditutup.');
  db.write('Programs',{ProgramId:p.ProgramId,Status:'CLOSED',UpdatedAt:now_()});
  audit_(db,'ADMIN',a.ActorId,'CLOSE_PROGRAM','PROGRAM',p.ProgramId);
  return {programs:programSummaries_(db)};
}
function programAction_(db,a,action,v){
  switch(action){
    case 'programSave':return programSave_(db,a,v);
    case 'catalogGet':return {catalog:catalogDetail_(db,programRow_(db,v.programId),clean_(v.versionId))};
    case 'catalogRevise':return catalogRevise_(db,a,v);
    case 'catalogSave':return catalogSave_(db,a,v);
    case 'programPublish':return programPublish_(db,a,v);
    case 'programClose':return programClose_(db,a,v);
    default:fail_('NOT_FOUND','Aksi program tidak tersedia.');
  }
}
function studentProgramDetail_(db,k,v){
  const p=programRow_(db,v.programId);
  if(!programForStudent_(db,p,k))fail_('NOT_FOUND','Program tidak tersedia untuk siswa.');
  const pointer=programPointer_(db,p);
  return {program:programDto_(db,p),tree:catalogTree_(db,pointer.CatalogVersionId,true)};
}

;
/** Fase 4 — jurnal per hari, snapshot katalog, draft & submit; terhubung verifikasi Fase 5. */
function journalDate_(x){return String(x||'').slice(0,10);}
function journalWeekend_(p,date){return bool_(p.WeekdaysOnly)&&[0,6].includes(new Date(date+'T00:00:00Z').getUTCDay());}
function journalProgram_(db,k,id){
  const p=programRow_(db,id);
  if(!programForStudent_(db,p,k))fail_('NOT_FOUND','Program tidak tersedia untuk siswa ini.');
  return p;
}
function journalHeaders_(db,k,p){return db.all('JournalHeaders').filter(h=>h.StudentId===k.StudentId&&h.ProgramId===p.ProgramId);}
function journalBounds_(p){return {start:journalDate_(p.StartDate),end:journalDate_(p.EndDate)||today_()};}
function journalInRange_(p,date){return validDate_(date)&&date>=journalDate_(p.StartDate)&&(!p.EndDate||date<=journalDate_(p.EndDate));}
function journalEditable_(p,date,h){return journalInRange_(p,date)&&date<=today_()&&!journalWeekend_(p,date)&&p.Status==='ACTIVE'&&(!h||h.Status==='DRAFT');}
function journalGrade_(k,date){
  const grade=Number(k.Grade);if(Number.isInteger(grade)&&grade>=1&&grade<=6)return grade;
  const birth=journalDate_(k.BirthDate);if(!validDate_(birth))return 1;
  return Math.max(1,Math.min(6,Number(date.slice(0,4))-Number(birth.slice(0,4))-6));
}
function journalTarget_(t,k,date){return t.inputType==='DURATION'?(t.targetMode==='GRADE'?[15,15,20,20,25,25][journalGrade_(k,date)-1]:t.targetMinutes):0;}
function journalVersion_(db,p,h){
  const v=h?db.find('CatalogVersions',h.CatalogVersionId):programPointer_(db,p);
  if(!v||v.ProgramId!==p.ProgramId||v.Status!=='PUBLISHED')fail_('CONFLICT','Katalog jurnal tidak tersedia. Hubungi admin.');
  return v;
}
function journalTree_(db,p,k,date,h){
  const v=journalVersion_(db,p,h),rows=h?db.all('JournalTasks').filter(t=>t.JournalId===h.JournalId):[],rowMap=new Map(rows.map(r=>[r.TaskId,r])),sessionMap=new Map(),taskIds=new Set(rows.map(r=>r.JournalTaskId));
  if(h)for(const s of db.all('JournalSessions'))if(taskIds.has(s.JournalTaskId)&&!bool_(s.IsDeleted)){if(!sessionMap.has(s.JournalTaskId))sessionMap.set(s.JournalTaskId,[]);sessionMap.get(s.JournalTaskId).push(s);}
  const tree=catalogTree_(db,v.CatalogVersionId,true);
  for(const c of tree)for(const s of c.subcategories)for(const t of s.tasks){
    const r=rowMap.get(t.id);t.targetMinutes=t.inputType==='DURATION'?(r?Number(r.TargetMinutesSnapshot):journalTarget_(t,k,date)):0;
    t.checked=t.inputType==='CHECK'&&!!r&&bool_(r.IsChecked);t.decision=h?.Status==='VERIFIED'||h?.Status==='SUBMITTED'?String(r?.Decision||''):'';
    t.sessions=t.inputType==='DURATION'&&r?(sessionMap.get(r.JournalTaskId)||[]).map(x=>({id:x.SessionId,minutes:Number(x.Minutes),note:String(x.Note||'')})):[];
  }
  return {version:v.CatalogVersionId,tree};
}
function journalStatus_(p,date,h){
  if(!journalInRange_(p,date))return 'OUTSIDE';
  if(journalWeekend_(p,date)||h&&bool_(h.IsHoliday))return 'HOLIDAY';
  if(h)return h.Status;
  return date>today_()?'FUTURE':'EMPTY';
}
function journalOpen_(db,k,v){
  const p=journalProgram_(db,k,v.programId),headers=journalHeaders_(db,k,p),bounds=journalBounds_(p);
  let date=clean_(v.date);
  if(!date)date=today_()<bounds.start?bounds.start:today_()>bounds.end?bounds.end:today_();
  if(!journalInRange_(p,date))bad_('Tanggal berada di luar periode program.');
  const month=date.slice(0,7),num=new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(5,7)),0)).getUTCDate(),map=new Map(headers.map(h=>[journalDate_(h.JournalDate),h])),h=map.get(date);
  const firstMonth=bounds.start.slice(0,7),lastMonth=(p.EndDate?bounds.end:(today_()<bounds.start?bounds.start:today_())).slice(0,7);
  const days=Array.from({length:num},(_,i)=>{const d=month+'-'+String(i+1).padStart(2,'0');return {date:d,status:journalStatus_(p,d,map.get(d)),selectable:journalInRange_(p,d)};});
  const data=journalTree_(db,p,k,date,h);if(h?.Status!=='VERIFIED')for(const t of p5ReviewTasks_(data.tree))t.decision='';
  return {program:programDto_(db,p),calendar:{month,firstMonth,lastMonth,days},journal:{date,status:journalStatus_(p,date,h),holiday:!!h&&bool_(h.IsHoliday),autoHoliday:journalWeekend_(p,date),editable:journalEditable_(p,date,h),revision:h?Number(h.VersionNo):null,catalogVersionId:data.version,tree:data.tree,submittedAt:h?.SubmittedAt||'',points:h?.Status==='VERIFIED'?Number(h.Points||0):null,stars:h?.Status==='VERIFIED'?Number(h.Stars||0):null}};
}
function journalSave_(db,k,v,submit){
  const p=journalProgram_(db,k,v.programId),date=clean_(v.date),headers=journalHeaders_(db,k,p),h=headers.find(x=>journalDate_(x.JournalDate)===date);
  if(!journalEditable_(p,date,h))fail_('CONFLICT','Tanggal tidak dapat diubah (libur rutin, belum tiba, atau sudah dikirim).');
  if(v.revision!==(h?Number(h.VersionNo):null))fail_('CONFLICT','Jurnal telah berubah di perangkat lain. Muat ulang sebelum menyimpan.');
  const data=journalTree_(db,p,k,date,h);
  if(v.catalogVersionId!==data.version)fail_('CONFLICT','Katalog sudah diperbarui. Muat ulang jurnal.');
  if(typeof v.holiday!=='boolean'||!Array.isArray(v.entries)||v.entries.length>300||v.holiday&&(submit||v.entries.length))bad_('Isian jurnal tidak valid.');
  const tasks=data.tree.flatMap(c=>c.subcategories.flatMap(s=>s.tasks)),byId=new Map(tasks.map(t=>[t.id,t])),entries=new Map();let totalSessions=0,hasActivity=false;
  for(const e of v.entries){
    if(!e||typeof e!=='object'||!byId.has(e.taskId)||entries.has(e.taskId))bad_('Task tidak valid.');
    const t=byId.get(e.taskId);if(typeof e.checked!=='boolean'||!Array.isArray(e.sessions)||e.sessions.length>12)bad_('Isian aktivitas tidak valid.');
    if(t.inputType==='CHECK'&&e.sessions.length||t.inputType==='DURATION'&&e.checked)bad_('Tipe input tidak sesuai.');
    const ids=new Set();let sum=0;const ss=e.sessions.map(x=>{
      if(!x||typeof x.id!=='string'||!Number.isInteger(x.minutes)||x.minutes<1||x.minutes>1440||typeof x.note!=='string'||!safeText_(x.note,0,120))bad_('Durasi atau catatan tidak valid.');
      if(x.id&&(ids.has(x.id)||!t.sessions.some(y=>y.id===x.id)))bad_('Sesi aktivitas tidak valid.');
      if(x.id)ids.add(x.id);sum+=x.minutes;totalSessions++;return {id:x.id,minutes:x.minutes,note:x.note.trim()};
    });
    if(sum>1440||totalSessions>60)bad_('Maksimal 1.440 menit per task dan 60 sesi per hari.');
    if(e.checked||ss.length)hasActivity=true;
    entries.set(t.id,{checked:e.checked,sessions:ss});
  }
  if(submit&&!hasActivity)bad_('Isi minimal satu aktivitas sebelum mengirim jurnal.');
  const now=now_(),jid=h?.JournalId||id_('journal');
  // Header tetap draft hingga data tugas dan sesi selesai ditulis. Tidak ada poin di fase ini.
  if(!h)db.write('JournalHeaders',{JournalId:jid,StudentId:k.StudentId,ProgramId:p.ProgramId,JournalDate:date,CatalogVersionId:data.version,Status:'DRAFT',IsHoliday:false,CreatedAt:now,UpdatedAt:now,VersionNo:0});
  const existing=new Map(db.all('JournalTasks').filter(r=>r.JournalId===jid).map(r=>[r.TaskId,r])),newTasks=[],newSessions=[],allSessions=db.all('JournalSessions'),sessionMap=new Map(),sessionById=new Map(),taskIds=new Set([...existing.values()].map(r=>r.JournalTaskId));
  for(const s of allSessions)if(taskIds.has(s.JournalTaskId)&&!bool_(s.IsDeleted)){if(!sessionMap.has(s.JournalTaskId))sessionMap.set(s.JournalTaskId,[]);sessionMap.get(s.JournalTaskId).push(s);sessionById.set(s.SessionId,s);}
  for(const t of tasks){
    const e=entries.get(t.id)||{checked:false,sessions:[]},r=existing.get(t.id),tid=r?.JournalTaskId||id_('jtask');
    if(!r)newTasks.push({JournalTaskId:tid,JournalId:jid,TaskId:t.id,IsChecked:e.checked,TargetMinutesSnapshot:t.targetMinutes,UpdatedAt:now});
    else if(bool_(r.IsChecked)!==e.checked)db.write('JournalTasks',{JournalTaskId:tid,IsChecked:e.checked,UpdatedAt:now});
    const keep=new Set(e.sessions.filter(x=>x.id).map(x=>x.id));
    for(const s of (sessionMap.get(tid)||[]))if(!keep.has(s.SessionId))db.write('JournalSessions',{SessionId:s.SessionId,IsDeleted:true});
    for(const s of e.sessions){
      if(!s.id)newSessions.push({SessionId:id_('jsession'),JournalTaskId:tid,Minutes:s.minutes,Note:s.note,CreatedAt:now,IsDeleted:false});
      else{const old=sessionById.get(s.id);if(Number(old.Minutes)!==s.minutes||String(old.Note||'')!==s.note)db.write('JournalSessions',{SessionId:s.id,Minutes:s.minutes,Note:s.note});}
    }
  }
  db.appendBatch('JournalTasks',newTasks);db.appendBatch('JournalSessions',newSessions);
  // Flush detail writes before exposing submit to guardian.
  SpreadsheetApp.flush();
  db.write('JournalHeaders',{JournalId:jid,IsHoliday:v.holiday,Status:submit?'SUBMITTED':'DRAFT',UpdatedAt:now,SubmittedAt:submit?now:'',VersionNo:Number(h?.VersionNo||0)+1});
  audit_(db,'STUDENT',k.StudentId,submit?'SUBMIT_JOURNAL':'SAVE_DRAFT','JOURNAL',jid);
  return journalOpen_(db,k,{programId:p.ProgramId,date});
}
function parentJournalInbox_(db,studentId){
  const journals=db.all('JournalHeaders').filter(h=>h.StudentId===studentId&&!bool_(h.IsHoliday)&&['SUBMITTED','VERIFIED'].includes(h.Status)).sort((a,b)=>journalDate_(b.JournalDate).localeCompare(journalDate_(a.JournalDate)));
  const stats=p5WalletStats_(db,studentId),pending=journals.filter(h=>h.Status==='SUBMITTED'),verified=journals.filter(h=>h.Status==='VERIFIED');
  const list=[...pending,...verified.slice(0,100)];
  return {...stats,pending:pending.length,journals:list.map(h=>({id:h.JournalId,date:journalDate_(h.JournalDate),program:db.find('Programs',h.ProgramId)?.ProgramName||'Program',status:h.Status,submittedAt:String(h.SubmittedAt||''),points:h.Status==='VERIFIED'?Number(h.Points||0):null,stars:h.Status==='VERIFIED'?Number(h.Stars||0):null}))};
}

;
/** Fase 5 — guardian-only review, scoring and journal award. */
function p5Claim_(t){return t.inputType==='CHECK'?t.checked:t.sessions.reduce((n,s)=>n+s.minutes,0)>0;}
function p5ReviewTasks_(tree){return tree.flatMap(c=>c.subcategories.flatMap(s=>s.tasks));}
function p5Score_(db,tree,decisions){
  const settings=new Map(db.all('Settings').map(x=>[x.SettingKey,x.Value]));
  const max=Number(settings.get('DailyMaxPoints')),thresholds=String(settings.get('StarThresholds')||'').split(',').map(Number);
  if(!Number.isInteger(max)||max<1||max>1000||thresholds.length!==5||thresholds.some((v,i)=>!Number.isFinite(v)||v<0||v>100||i>0&&v<=thresholds[i-1]))fail_('CONFLICT','Pengaturan poin atau bintang tidak valid. Hubungi admin.');
  let total=0,weight=0;
  for(const c of tree)for(const s of c.subcategories){
    let w=0,n=0;
    for(const t of s.tasks){const tw=Number(t.weight);if(!Number.isFinite(tw)||tw<1)fail_('CONFLICT','Bobot aktivitas tidak valid.');
      let fraction=0;if(decisions.get(t.id)==='YES'&&p5Claim_(t)){if(t.inputType==='CHECK')fraction=1;else{if(!Number.isFinite(t.targetMinutes)||t.targetMinutes<=0)fail_('CONFLICT','Target durasi tidak valid.');fraction=Math.min(1,t.sessions.reduce((a,x)=>a+x.minutes,0)/t.targetMinutes);}}
      w+=tw;n+=tw*fraction;
    }
    const sw=Number(s.weight);if(!Number.isFinite(sw)||sw<1||!w)fail_('CONFLICT','Bobot subkategori tidak valid.');
    total+=sw*n/w;weight+=sw;
  }
  if(!weight)fail_('CONFLICT','Katalog jurnal tidak memiliki aktivitas aktif.');
  const percent=Math.max(0,Math.min(100,100*total/weight));return {points:Math.round(percent*max/100),stars:thresholds.filter(x=>percent+1e-9>=x).length};
}
function p5Journal_(db,g,id){
  const h=db.find('JournalHeaders',clean_(id));
  if(!h||h.StudentId!==g.StudentContextId||bool_(h.IsHoliday)||!['SUBMITTED','VERIFIED'].includes(h.Status))fail_('NOT_FOUND','Jurnal belum tersedia untuk wali.');
  return h;
}
function p5ReviewDetail_(db,g,v){
  const h=p5Journal_(db,g,v.journalId),p=db.find('Programs',h.ProgramId),k=db.find('Students',g.StudentContextId),data=journalTree_(db,p,k,journalDate_(h.JournalDate),h),ts=p5ReviewTasks_(data.tree);
  const claims=ts.filter(p5Claim_),reviewed=claims.filter(t=>['YES','NO'].includes(t.decision)).length;
  return {journal:{id:h.JournalId,date:journalDate_(h.JournalDate),program:p.ProgramName,status:h.Status,revision:Number(h.VersionNo),tree:data.tree,claimed:claims.length,reviewed,points:h.Status==='VERIFIED'?Number(h.Points||0):null,stars:h.Status==='VERIFIED'?Number(h.Stars||0):null,verifiedAt:h.VerifiedAt||''}};
}
function p5ReviewSave_(db,g,v,finalize){
  const h=p5Journal_(db,g,v.journalId);
  // Exact same finalization is idempotent, even after response loss.
  if(h.Status==='VERIFIED'){if(finalize)return {...p5ReviewDetail_(db,g,v),inbox:parentJournalInbox_(db,g.StudentContextId)};fail_('CONFLICT','Jurnal sudah terverifikasi dan tidak dapat diubah.');}
  if(v.revision!==Number(h.VersionNo))fail_('CONFLICT','Jurnal telah diperiksa di perangkat lain. Muat ulang sebelum menyimpan.');
  if(!Array.isArray(v.decisions)||v.decisions.length>300)bad_('Data pemeriksaan tidak valid.');
  const detail=p5ReviewDetail_(db,g,v).journal,ts=p5ReviewTasks_(detail.tree),claims=ts.filter(p5Claim_),claimIds=new Set(claims.map(t=>t.id)),decisions=new Map();
  for(const x of v.decisions){if(!x||!claimIds.has(x.taskId)||!['YES','NO'].includes(x.decision)||decisions.has(x.taskId))bad_('Keputusan pemeriksaan tidak valid.');decisions.set(x.taskId,x.decision);}
  if(finalize&&(!claims.length||claims.some(t=>!decisions.has(t.id))))bad_('Periksa semua kegiatan yang diisi anak sebelum menyelesaikan verifikasi.');
  const score=finalize?p5Score_(db,detail.tree,decisions):null,now=now_(),rows=db.all('JournalTasks').filter(r=>r.JournalId===h.JournalId),byId=new Map(rows.map(r=>[r.TaskId,r])),patches=[];
  for(const t of claims){const r=byId.get(t.id);if(!r)fail_('CONFLICT','Detail jurnal belum lengkap. Hubungi admin.');const decision=decisions.get(t.id)||'';if(String(r.Decision||'')!==decision)patches.push({JournalTaskId:r.JournalTaskId,Decision:decision,DecisionAt:decision?now:'',DecisionBy:decision?g.ActorId:'',UpdatedAt:now});}
  db.patchBatch('JournalTasks',patches);
  if(finalize){
    // Stage award first. It is not spendable until the VERIFIED header has committed.
    // If a failure occurs before header commit, a retry may replace the provisional amount.
    p5Ledger_(db,'journal:'+h.JournalId,h.StudentId,'JOURNAL_EARN',h.JournalId,score.points,g.ActorId,true);
    SpreadsheetApp.flush();
    db.write('JournalHeaders',{JournalId:h.JournalId,Status:'VERIFIED',VerifiedAt:now,VerifiedBy:g.ActorId,Points:score.points,Stars:score.stars,UpdatedAt:now,VersionNo:Number(h.VersionNo)+1});
    audit_(db,'GUARDIAN',g.ActorId,'VERIFY_JOURNAL','JOURNAL',h.JournalId);
  }else{
    db.write('JournalHeaders',{JournalId:h.JournalId,UpdatedAt:now,VersionNo:Number(h.VersionNo)+1});
    audit_(db,'GUARDIAN',g.ActorId,'SAVE_REVIEW','JOURNAL',h.JournalId);
  }
  return {...p5ReviewDetail_(db,g,v),inbox:parentJournalInbox_(db,g.StudentContextId)};
}

;
/** Fase 5 — point ledger and reward vouchers. All mutations run inside ScriptLock. */
function p5Ledger_(db,key,sid,type,source,delta,actor,replacePending=false){
  if(!Number.isInteger(delta))throw new Error('Invalid ledger delta');
  const rows=db.all('PointLedger').filter(x=>x.IdempotencyKey===key);
  if(rows.length>1)fail_('CONFLICT','Data transaksi poin ganda. Hubungi admin.');
  const row=rows[0];if(row){
    if(row.StudentId!==sid||row.EventType!==type||row.SourceId!==source)fail_('CONFLICT','Data transaksi poin tidak sesuai. Hubungi admin.');
    if(Number(row.PointDelta)!==delta){if(!replacePending)fail_('CONFLICT','Nilai transaksi poin tidak sesuai. Hubungi admin.');db.write('PointLedger',{LedgerId:row.LedgerId,PointDelta:delta,CreatedAt:now_(),CreatedBy:actor});}
    return row;
  }
  return db.write('PointLedger',{LedgerId:id_('ledger'),IdempotencyKey:key,StudentId:sid,EventType:type,SourceId:source,PointDelta:delta,CreatedAt:now_(),CreatedBy:actor});
}
function p5VoucherRows_(db,sid){return db.all('Vouchers').filter(x=>x.StudentId===sid);}
function p5WalletStats_(db,sid){
  const headers=db.all('JournalHeaders').filter(h=>h.StudentId===sid&&h.Status==='VERIFIED'&&!bool_(h.IsHoliday)),verified=new Map(headers.map(h=>[h.JournalId,h])),ledger=db.all('PointLedger').filter(x=>x.StudentId===sid),seen=new Set();let earned=0;
  for(const l of ledger){
    if(l.EventType!=='JOURNAL_EARN'||!verified.has(l.SourceId))continue;
    if(l.IdempotencyKey!=='journal:'+l.SourceId||seen.has(l.SourceId)||Number(l.PointDelta)!==Number(verified.get(l.SourceId).Points)||!Number.isInteger(Number(l.PointDelta))||Number(l.PointDelta)<0)fail_('CONFLICT','Data poin jurnal tidak konsisten. Hubungi admin.');
    seen.add(l.SourceId);earned+=Number(l.PointDelta);
  }
  // Pending and cancelling vouchers reserve their cost. A staged award/refund is never spendable early.
  const vouchers=p5VoucherRows_(db,sid),spent=vouchers.filter(v=>v.Status!=='CANCELLED').reduce((n,v)=>{const c=Number(v.PointCost);if(!Number.isInteger(c)||c<1)fail_('CONFLICT','Data voucher tidak valid. Hubungi admin.');return n+c;},0);
  return {earned,spent,balance:earned-spent,verified:headers.length,averageStars:headers.length?Math.round(10*headers.reduce((a,h)=>a+Number(h.Stars||0),0)/headers.length)/10:0,readyVouchers:vouchers.filter(v=>v.Status==='READY').length};
}
function p5Week_(date=today_()){
  const d=new Date(date+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);
  const start=d.toISOString().slice(0,10);d.setUTCDate(d.getUTCDate()+6);return {start,end:d.toISOString().slice(0,10)};
}
function p5LocalDay_(x){const d=new Date(String(x||''));return isNaN(d)?'':Utilities.formatDate(d,MUKI_TIMEZONE,'yyyy-MM-dd');}
function p5RewardDto_(r,rows,week){
  const step=Number(r.QuantityPerStep),cost=Number(r.CostPerStep),cap=Number(r.WeeklyCap),maxSteps=Number(r.MaxStepsPerRedeem);
  if(![step,cost,cap,maxSteps].every(n=>Number.isSafeInteger(n)&&n>0)||maxSteps>20||step*maxSteps>100000000||cost*maxSteps>100000000)fail_('CONFLICT','Konfigurasi reward tidak valid. Hubungi admin.');
  const used=rows.filter(v=>v.RewardId===r.RewardId&&v.Status!=='CANCELLED'&&p5LocalDay_(v.RedeemedAt)>=week.start&&p5LocalDay_(v.RedeemedAt)<=week.end).reduce((n,v)=>n+Number(v.Quantity||0),0);
  return {id:r.RewardId,name:r.RewardName,unit:r.Unit,quantityPerStep:step,cost,cap,maxSteps,used,remaining:Math.max(0,cap-used),desc:r.Description||''};
}
function p5VoucherDto_(r){return {id:r.VoucherId,rewardId:r.RewardId,name:r.RewardNameSnapshot,unit:r.UnitSnapshot,quantity:Number(r.Quantity),cost:Number(r.PointCost),status:r.Status,redeemedAt:String(r.RedeemedAt||''),date:p5LocalDay_(r.RedeemedAt),processedAt:String(r.ProcessedAt||''),clientKey:String(r.RedeemRequestKey||'').split('|')[1]||''};}
function p5Wallet_(db,sid){
  const rows=p5VoucherRows_(db,sid),week=p5Week_(),stats=p5WalletStats_(db,sid),all=db.all('RewardCatalog').filter(r=>bool_(r.IsActive)).sort((a,b)=>Number(a.SortOrder)-Number(b.SortOrder)).map(r=>p5RewardDto_(r,rows,week));
  // Keep all unresolved vouchers accessible; limit completed history only.
  const sorted=rows.slice().sort((a,b)=>String(b.RedeemedAt).localeCompare(String(a.RedeemedAt))),open=sorted.filter(v=>!['USED','CANCELLED'].includes(v.Status)),history=sorted.filter(v=>['USED','CANCELLED'].includes(v.Status)).slice(0,100);
  return {...stats,week,rewards:all,vouchers:[...open,...history].map(p5VoucherDto_)};
}
function p5OwnVoucher_(db,sid,id){const r=db.find('Vouchers',clean_(id));if(!r||r.StudentId!==sid)fail_('NOT_FOUND','Voucher tidak tersedia.');return r;}
function p5CompleteRedeem_(db,r){
  if(r.Status!=='PENDING')return r;
  p5Ledger_(db,'redeem:'+r.VoucherId,r.StudentId,'REWARD_SPEND',r.VoucherId,-Number(r.PointCost),r.StudentId);
  SpreadsheetApp.flush();db.write('Vouchers',{VoucherId:r.VoucherId,Status:'READY'});
  audit_(db,'STUDENT',r.StudentId,'REDEEM_REWARD','VOUCHER',r.VoucherId);return r;
}
function p5Redeem_(db,k,v){
  const sid=k.ActorId,key=clean_(v.requestKey),rid=clean_(v.rewardId);
  if(!/^[A-Za-z0-9_-]{12,80}$/.test(key)||!Number.isInteger(v.steps)||v.steps<1)bad_('Permintaan penukaran tidak valid.');
  const scoped=sid+'|'+key,rows=p5VoucherRows_(db,sid),prior=rows.find(r=>r.RedeemRequestKey===scoped);
  if(prior){if(prior.RewardId!==rid)fail_('CONFLICT','Kode penukaran telah digunakan.');p5CompleteRedeem_(db,prior);return {voucher:p5VoucherDto_(prior),wallet:p5Wallet_(db,sid)};}
  const r=db.find('RewardCatalog',rid);if(!r||!bool_(r.IsActive))fail_('NOT_FOUND','Reward tidak tersedia.');
  const dto=p5RewardDto_(r,rows,p5Week_()),qty=dto.quantityPerStep*v.steps,cost=dto.cost*v.steps;
  if(v.steps>dto.maxSteps||rid==='quiz'&&v.steps!==1)bad_('Jumlah penukaran melebihi batas.');
  if(qty>dto.remaining)bad_('Jatah reward pekan ini tidak mencukupi.');
  if(p5WalletStats_(db,sid).balance<cost)bad_('Poin belum cukup. Selesaikan dan verifikasi jurnal terlebih dahulu.');
  const voucher=db.write('Vouchers',{VoucherId:id_('voucher'),StudentId:sid,RewardId:rid,RewardNameSnapshot:r.RewardName,UnitSnapshot:r.Unit,Quantity:qty,PointCost:cost,Status:'PENDING',RedeemedAt:now_(),RedeemRequestKey:scoped});
  // Reserve first. Even if debit write fails, the reservation remains and can be resumed.
  SpreadsheetApp.flush();p5CompleteRedeem_(db,voucher);
  return {voucher:p5VoucherDto_(voucher),wallet:p5Wallet_(db,sid)};
}
function p5ResumeRedeem_(db,k,v){const r=p5OwnVoucher_(db,k.ActorId,v.voucherId);if(r.Status!=='PENDING'&&r.Status!=='READY')fail_('CONFLICT','Voucher sudah diproses.');p5CompleteRedeem_(db,r);return {voucher:p5VoucherDto_(r),wallet:p5Wallet_(db,k.ActorId)};}
function p5ResolveVoucher_(db,g,v){
  const r=p5OwnVoucher_(db,g.StudentContextId,v.voucherId),action=v.action;if(!['USED','CANCELLED'].includes(action))bad_('Aksi tidak valid.');
  if(r.Status===action)return {voucher:p5VoucherDto_(r),wallet:p5Wallet_(db,g.StudentContextId)};
  if(r.Status!=='READY'&&!(r.Status==='CANCELLING'&&action==='CANCELLED'))fail_('CONFLICT','Voucher telah digunakan atau tidak tersedia.');
  if(action==='USED'&&r.RewardId==='quiz')bad_('Voucher kuis digunakan ketika siswa menyelesaikan ronde.');
  if(action==='CANCELLED'){
    if(r.Status==='READY'){db.write('Vouchers',{VoucherId:r.VoucherId,Status:'CANCELLING',ProcessedAt:now_(),ProcessedBy:g.ActorId});SpreadsheetApp.flush();}
    p5Ledger_(db,'refund:'+r.VoucherId,r.StudentId,'REWARD_REFUND',r.VoucherId,Number(r.PointCost),String(r.ProcessedBy||g.ActorId));
    SpreadsheetApp.flush();db.write('Vouchers',{VoucherId:r.VoucherId,Status:'CANCELLED'});
  }else db.write('Vouchers',{VoucherId:r.VoucherId,Status:'USED',ProcessedAt:now_(),ProcessedBy:g.ActorId});
  audit_(db,'GUARDIAN',g.ActorId,action==='CANCELLED'?'CANCEL_VOUCHER':'USE_VOUCHER','VOUCHER',r.VoucherId);
  return {voucher:p5VoucherDto_(r),wallet:p5Wallet_(db,g.StudentContextId)};
}

;
/** Fase 5 — server-side quiz bank and one redeemable attempt per voucher. */
const P5_QUIZ_BASE_=[
{c:'quran',l:1,q:"Surah pertama dalam Al-Qur'an adalah?",o:['Al-Fatihah','Al-Baqarah','An-Nas','Al-Ikhlas'],e:'Al-Fatihah berarti pembukaan.'},
{c:'quran',l:1,q:"Surah terakhir dalam Al-Qur'an adalah?",o:['An-Nas','Al-Falaq','Al-Ikhlas','Al-Kautsar'],e:'Surah ke-114 adalah An-Nas.'},
{c:'quran',l:1,q:"Berapa jumlah surah dalam Al-Qur'an?",o:['114','99','100','120'],e:"Al-Qur'an memiliki 114 surah."},
{c:'quran',l:1,q:'Surah apa yang dibaca pada setiap rakaat shalat?',o:['Al-Fatihah','Al-Kafirun','Al-Asr','Al-Lahab'],e:'Membaca Al-Fatihah adalah rukun shalat.'},
{c:'quran',l:1,q:'Malaikat yang menyampaikan wahyu kepada para nabi adalah?',o:['Jibril','Mikail','Israfil','Izrail'],e:'Malaikat Jibril membawa wahyu dari Allah.'},
{c:'quran',l:1,q:'Kitab suci umat Islam adalah?',o:["Al-Qur'an",'Taurat','Zabur','Injil'],e:"Al-Qur'an diturunkan kepada Nabi Muhammad ﷺ."},
{c:'quran',l:1,q:'Surah Al-Fil artinya?',o:['Gajah','Sapi','Lebah','Semut'],e:'Al-Fil berarti gajah.'},
{c:'quran',l:1,q:'Surah An-Nahl artinya?',o:['Lebah','Semut','Gajah','Sapi betina'],e:'An-Nahl berarti lebah.'},
{c:'quran',l:2,q:"Surah terpanjang dalam Al-Qur'an adalah?",o:['Al-Baqarah',"Ali 'Imran",'An-Nisa','Yasin'],e:'Al-Baqarah memiliki 286 ayat.'},
{c:'quran',l:2,q:"Berapa jumlah juz dalam Al-Qur'an?",o:['30','20','40','114'],e:"Al-Qur'an terbagi menjadi 30 juz."},
{c:'quran',l:2,q:'Ayat Kursi terdapat dalam surah?',o:['Al-Baqarah','Al-Fatihah',"Ali 'Imran",'Yasin'],e:'Ayat Kursi adalah Al-Baqarah ayat 255.'},
{c:'quran',l:2,q:'Wahyu pertama yang turun kepada Nabi Muhammad ﷺ berupa surah?',o:["Al-'Alaq",'Al-Fatihah','Al-Ikhlas','An-Nas'],e:"Yang pertama turun adalah Al-'Alaq ayat 1 sampai 5."},
{c:'quran',l:2,q:"Al-Qur'an pertama kali diturunkan pada bulan?",o:['Ramadan','Muharram','Rajab','Syawal'],e:"Al-Qur'an mulai turun pada bulan Ramadan."},
{c:'quran',l:2,q:'Surah Al-Ikhlas terdiri dari berapa ayat?',o:['4','3','5','6'],e:'Al-Ikhlas memiliki 4 ayat.'},
{c:'quran',l:2,q:'Dalam hadits, kesucian atau kebersihan adalah sebagian dari ...?',o:['Iman','Ilmu','Harta','Rezeki'],e:'Kebersihan dan kesucian adalah bagian dari iman.'},
{c:'quran',l:3,q:"Menurut hadits, surah Al-Ikhlas setara berapa bagian Al-Qur'an?",o:['Sepertiga','Setengah','Seperempat','Seperlima'],e:"Rasulullah ﷺ bersabda bahwa Al-Ikhlas setara sepertiga Al-Qur'an."},
{c:'quran',l:3,q:"Sebaik-baik kalian adalah yang belajar Al-Qur'an dan ...",o:['Mengajarkannya','Menyimpannya','Menjualnya','Menundanya'],e:'Hadits riwayat Bukhari.'},
{c:'fikih',l:1,q:'Berapa jumlah shalat wajib dalam sehari semalam?',o:['5','3','4','6'],e:'Subuh, Zuhur, Asar, Magrib, dan Isya.'},
{c:'fikih',l:1,q:'Berapa jumlah rukun Islam?',o:['5','4','6','7'],e:'Rukun Islam ada lima.'},
{c:'fikih',l:1,q:'Shalat Magrib terdiri dari berapa rakaat?',o:['3','2','4','5'],e:'Magrib tiga rakaat.'},
{c:'fikih',l:1,q:'Shalat Subuh terdiri dari berapa rakaat?',o:['2','3','4','1'],e:'Subuh dua rakaat.'},
{c:'fikih',l:1,q:'Sebelum shalat, kita harus bersuci dengan?',o:['Berwudhu','Makan','Tidur','Berolahraga'],e:'Wudhu membersihkan diri sebelum shalat.'},
{c:'fikih',l:1,q:'Ibadah haji dilaksanakan di kota?',o:['Makkah','Madinah','Yerusalem','Kairo'],e:"Haji dilaksanakan di Makkah, di sekitar Ka'bah."},
{c:'fikih',l:1,q:'Saat shalat, kita menghadap ke?',o:["Ka'bah",'Timur','Matahari terbit','Masjid Nabawi'],e:"Arah shalat umat Islam adalah Ka'bah."},
{c:'fikih',l:1,q:'Shalat ditutup dengan?',o:['Salam','Takbir','Ruku','Sujud'],e:'Shalat diakhiri dengan salam.'},
{c:'fikih',l:2,q:'Rukun Islam yang pertama adalah?',o:['Syahadat','Shalat','Zakat','Puasa'],e:'Dua kalimat syahadat.'},
{c:'fikih',l:2,q:'Shalat Jumat dikerjakan pada waktu shalat?',o:['Zuhur','Subuh','Asar','Isya'],e:'Shalat Jumat menggantikan Zuhur bagi laki-laki.'},
{c:'fikih',l:2,q:'Berapa kali sunnahnya membasuh anggota wudhu?',o:['3 kali','1 kali','5 kali','7 kali'],e:'Yang wajib satu kali, mengulang sampai tiga kali adalah sunnah.'},
{c:'fikih',l:2,q:'Puasa Ramadan dimulai dari terbit fajar sampai?',o:['Terbenam matahari','Tengah hari','Waktu Asar','Tengah malam'],e:'Berbuka puasa saat matahari terbenam.'},
{c:'fikih',l:2,q:'Manakah yang membatalkan puasa?',o:['Makan dan minum dengan sengaja','Berwudhu','Tidur','Membaca buku'],e:'Makan dan minum dengan sengaja membatalkan puasa.'},
{c:'fikih',l:2,q:'Zakat fitrah dikeluarkan pada bulan?',o:['Ramadan','Rajab','Zulhijah','Muharram'],e:'Zakat fitrah ditunaikan sebelum shalat Idul Fitri.'},
{c:'fikih',l:2,q:'Idul Fitri jatuh pada tanggal 1 bulan?',o:['Syawal','Ramadan','Zulhijah','Muharram'],e:'Idul Fitri adalah 1 Syawal.'},
{c:'fikih',l:3,q:'Besar zakat emas, perak, dan uang yang sudah mencapai nisab dan haul adalah?',o:['2,5%','5%','10%','1%'],e:'Zakat mal sebesar 2,5%.'},
{c:'fikih',l:3,q:'Hari raya Idul Adha jatuh pada tanggal berapa Zulhijah?',o:['10','1','15','20'],e:'Idul Adha adalah 10 Zulhijah.'},
{c:'sejarah',l:1,q:'Nabi Muhammad ﷺ lahir di kota?',o:['Makkah','Madinah','Thaif','Kairo'],e:'Rasulullah ﷺ lahir di Makkah.'},
{c:'sejarah',l:1,q:'Khalifah pertama setelah Rasulullah ﷺ wafat adalah?',o:['Abu Bakar ash-Shiddiq','Umar bin Khattab','Utsman bin Affan','Ali bin Abi Thalib'],e:'Abu Bakar ash-Shiddiq adalah khalifah pertama.'},
{c:'sejarah',l:1,q:'Istri pertama Rasulullah ﷺ bernama?',o:['Khadijah','Aisyah','Hafshah','Maimunah'],e:'Khadijah binti Khuwailid.'},
{c:'sejarah',l:1,q:'Nabi yang membuat kapal besar saat banjir bandang adalah?',o:['Nuh','Musa','Yunus','Daud'],e:'Nabi Nuh membuat bahtera atas perintah Allah.'},
{c:'sejarah',l:1,q:'Nabi yang tidak terbakar oleh api Raja Namrud adalah?',o:['Ibrahim','Ismail','Yusuf','Ayyub'],e:'Allah menjadikan api itu dingin bagi Nabi Ibrahim.'},
{c:'sejarah',l:1,q:'Nabi yang pernah berada di dalam perut ikan besar adalah?',o:['Yunus','Nuh','Musa','Isa'],e:'Nabi Yunus berdoa dan Allah menyelamatkannya.'},
{c:'sejarah',l:1,q:'Nabi terakhir dalam Islam adalah?',o:['Muhammad ﷺ','Isa','Musa','Ibrahim'],e:'Nabi Muhammad ﷺ adalah penutup para nabi.'},
{c:'sejarah',l:2,q:'Khalifah kedua adalah?',o:['Umar bin Khattab','Abu Bakar ash-Shiddiq','Utsman bin Affan','Ali bin Abi Thalib'],e:'Umar bin Khattab bergelar Al-Faruq.'},
{c:'sejarah',l:2,q:'Rasulullah ﷺ dan para sahabat berhijrah dari Makkah ke kota?',o:['Madinah','Thaif','Mesir','Baghdad'],e:'Hijrah ke Madinah terjadi pada tahun 622 Masehi.'},
{c:'sejarah',l:2,q:'Madinah dahulu bernama?',o:['Yatsrib','Thaif','Najran','Hudaibiyah'],e:'Yatsrib berganti nama menjadi Madinah.'},
{c:'sejarah',l:2,q:'Perang Badar terjadi pada bulan?',o:['Ramadan','Syawal','Muharram','Rajab'],e:'Perang Badar terjadi pada 17 Ramadan tahun 2 Hijriah.'},
{c:'sejarah',l:2,q:'Sahabat yang menemani Rasulullah ﷺ berhijrah dan bersembunyi di Gua Tsur adalah?',o:['Abu Bakar','Umar','Ali','Bilal'],e:'Abu Bakar ash-Shiddiq menemani Rasulullah ﷺ.'},
{c:'sejarah',l:2,q:'Masjid pertama yang dibangun Rasulullah ﷺ setelah tiba di Madinah adalah?',o:['Masjid Quba','Masjid Nabawi','Masjidil Aqsha','Masjid Istiqlal'],e:'Masjid Quba dibangun saat Rasulullah ﷺ tiba.'},
{c:'sejarah',l:2,q:'Ayah Rasulullah ﷺ bernama?',o:['Abdullah','Abu Thalib','Abdul Muthalib','Abu Lahab'],e:'Abdullah bin Abdul Muthalib.'},
{c:'sejarah',l:2,q:'Khalifah keempat adalah?',o:['Ali bin Abi Thalib','Utsman bin Affan','Umar bin Khattab','Abu Bakar ash-Shiddiq'],e:'Ali bin Abi Thalib adalah menantu Rasulullah ﷺ.'},
{c:'sejarah',l:3,q:'Kalender Hijriah dihitung mulai dari peristiwa?',o:['Hijrah Nabi ke Madinah','Kelahiran Nabi','Turunnya wahyu pertama','Perang Badar'],e:'Tahun Hijriah dimulai dari hijrah.'},
{c:'sejarah',l:3,q:"Khalifah yang menggandakan mushaf standar Al-Qur'an dan mengirimkannya ke berbagai wilayah adalah?",o:['Utsman bin Affan','Umar bin Khattab','Abu Bakar ash-Shiddiq','Ali bin Abi Thalib'],e:'Dikenal sebagai Mushaf Utsmani.'},
{c:'sejarah',l:3,q:'Pembebasan kota Makkah (Fathu Makkah) terjadi pada tahun?',o:['8 H','1 H','2 H','10 H'],e:'Fathu Makkah terjadi pada bulan Ramadan tahun 8 Hijriah.'},
{c:'sejarah',l:3,q:'Orang pertama yang mengumandangkan adzan di zaman Rasulullah ﷺ adalah?',o:['Bilal bin Rabah','Abu Bakar','Umar','Ali'],e:'Bilal bin Rabah adalah muadzin pertama.'},
{c:'sains',l:1,q:'Planet tempat kita tinggal bernama?',o:['Bumi','Mars','Venus','Jupiter'],e:'Kita tinggal di planet Bumi.'},
{c:'sains',l:1,q:'Hewan yang menghasilkan madu adalah?',o:['Lebah','Semut','Kupu-kupu','Laba-laba'],e:'Lebah mengumpulkan nektar menjadi madu.'},
{c:'sains',l:1,q:'Selain air, tumbuhan membutuhkan apa untuk tumbuh?',o:['Cahaya matahari','Es krim','Plastik','Kaca'],e:'Tumbuhan memakai cahaya matahari untuk membuat makanan.'},
{c:'sains',l:1,q:'Bulan mengelilingi?',o:['Bumi','Matahari','Mars','Bintang'],e:'Bulan adalah satelit alami Bumi.'},
{c:'sains',l:1,q:'Air membeku menjadi es pada suhu?',o:['0 derajat Celcius','50 derajat Celcius','100 derajat Celcius','25 derajat Celcius'],e:'Titik beku air adalah 0 derajat Celcius.'},
{c:'sains',l:1,q:'Manakah hewan yang bisa terbang?',o:['Burung','Ikan','Kucing','Sapi'],e:'Burung memiliki sayap untuk terbang.'},
{c:'sains',l:2,q:'Gas yang kita butuhkan untuk bernapas adalah?',o:['Oksigen','Karbon dioksida','Helium','Hidrogen'],e:'Tubuh memerlukan oksigen.'},
{c:'sains',l:2,q:'Planet yang dijuluki planet merah adalah?',o:['Mars','Venus','Merkurius','Saturnus'],e:'Mars tampak merah karena banyak besi oksida.'},
{c:'sains',l:2,q:'Planet terbesar di tata surya adalah?',o:['Jupiter','Saturnus','Bumi','Neptunus'],e:'Jupiter adalah planet terbesar.'},
{c:'sains',l:2,q:'Matahari termasuk jenis?',o:['Bintang','Planet','Bulan','Komet'],e:'Matahari adalah bintang terdekat dari Bumi.'},
{c:'sains',l:2,q:'Ada berapa planet di tata surya?',o:['8','7','9','10'],e:'Ada delapan planet.'},
{c:'sains',l:2,q:'Hewan menyusui terbesar di dunia adalah?',o:['Paus biru','Gajah','Jerapah','Hiu paus'],e:'Paus biru adalah hewan terbesar yang pernah ada.'},
{c:'sains',l:2,q:'Alat untuk mengukur suhu adalah?',o:['Termometer','Penggaris','Timbangan','Jam'],e:'Termometer mengukur suhu.'},
{c:'sains',l:2,q:'Proses tumbuhan membuat makanan dengan bantuan cahaya matahari disebut?',o:['Fotosintesis','Respirasi','Evaporasi','Metamorfosis'],e:'Foto berarti cahaya, sintesis berarti membuat.'},
{c:'sains',l:3,q:'Zat hijau pada daun disebut?',o:['Klorofil','Kolagen','Protein','Hemoglobin'],e:'Klorofil menangkap cahaya matahari.'},
{c:'sains',l:3,q:'Rumus kimia air adalah?',o:['H2O','CO2','O2','NaCl'],e:'Dua atom hidrogen dan satu atom oksigen.'},
{c:'sains',l:3,q:'Perubahan wujud air menjadi uap disebut?',o:['Menguap','Membeku','Mencair','Mengembun'],e:'Menguap terjadi saat air dipanaskan.'},
{c:'umum',l:1,q:'Lagu kebangsaan Indonesia adalah?',o:['Indonesia Raya','Garuda Pancasila','Halo-Halo Bandung','Rayuan Pulau Kelapa'],e:'Diciptakan oleh W.R. Supratman.'},
{c:'umum',l:1,q:'Hari Kemerdekaan Indonesia diperingati setiap tanggal?',o:['17 Agustus','1 Juni','28 Oktober','10 November'],e:'Proklamasi dibacakan pada 17 Agustus 1945.'},
{c:'umum',l:1,q:'Presiden pertama Indonesia adalah?',o:['Soekarno','Soeharto','B.J. Habibie','Joko Widodo'],e:'Soekarno bersama Mohammad Hatta memproklamasikan kemerdekaan.'},
{c:'umum',l:1,q:'Warna bendera Indonesia adalah?',o:['Merah dan putih','Merah dan biru','Hijau dan putih','Kuning dan merah'],e:'Sang Saka Merah Putih.'},
{c:'umum',l:1,q:'Berapa jumlah hari dalam seminggu?',o:['7','5','6','10'],e:'Senin sampai Ahad.'},
{c:'umum',l:1,q:'Lambang negara Indonesia adalah?',o:['Garuda Pancasila','Singa','Harimau','Naga'],e:'Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika.'},
{c:'umum',l:1,q:'Bulan terakhir dalam setahun kalender Masehi adalah?',o:['Desember','November','Januari','Oktober'],e:'Desember adalah bulan ke-12.'},
{c:'umum',l:2,q:'Benua terbesar di dunia adalah?',o:['Asia','Afrika','Eropa','Australia'],e:'Indonesia terletak di benua Asia.'},
{c:'umum',l:2,q:'Ibu kota negara Jepang adalah?',o:['Tokyo','Seoul','Beijing','Bangkok'],e:'Tokyo adalah ibu kota Jepang.'},
{c:'umum',l:2,q:'Samudra terluas di dunia adalah?',o:['Pasifik','Atlantik','Hindia','Arktik'],e:'Samudra Pasifik paling luas.'},
{c:'umum',l:2,q:'Dasar negara Indonesia adalah?',o:['Pancasila','UUD 1945','Garuda','Bhinneka Tunggal Ika'],e:'Pancasila adalah dasar negara.'},
{c:'umum',l:2,q:'Berapa jumlah sila dalam Pancasila?',o:['5','4','6','7'],e:'Pancasila memiliki lima sila.'},
{c:'umum',l:2,q:'Gunung tertinggi di dunia adalah?',o:['Everest','Bromo','Kilimanjaro','Fuji'],e:'Gunung Everest berada di perbatasan Nepal dan Tibet.'},
{c:'umum',l:3,q:'Ibu kota negara Arab Saudi adalah?',o:['Riyadh','Makkah','Jeddah','Madinah'],e:'Riyadh adalah ibu kota Arab Saudi.'},
{c:'umum',l:3,q:'Bhinneka Tunggal Ika artinya?',o:['Berbeda-beda tetapi tetap satu','Bersatu kita teguh','Maju terus pantang mundur','Satu nusa satu bangsa'],e:'Semboyan persatuan bangsa Indonesia.'}
];
const P5_QUIZ_TOPICS_=['acak','quran','fikih','sejarah','matematika','logika','sains','umum'];
function p5QuizSeed_(){
  const out=P5_QUIZ_BASE_.map((x,i)=>({id:'muki-q-'+String(i+1).padStart(3,'0'),c:x.c,min:2*x.l-1,max:6,q:x.q,o:x.o,e:x.e||'',visual:null}));
  const options=n=>{const a=[n];for(let i=1;a.length<4;i++){a.push(n+i);if(n-i>=0&&a.length<4)a.push(n-i);}return a.slice(0,4).map(String);};
  const tokens=(icon,n,label)=>({tokens:Array(n).fill(icon),label});
  const put=(id,c,min,q,answer,e,visual=null)=>out.push({id:'muki-q-'+id,c,min,max:6,q,o:options(answer),e,visual});
  const things=[['🍎','apel'],['⭐','bintang'],['⚽','bola'],['✏️','pensil'],['🍊','jeruk']];
  for(let i=0;i<20;i++){
    const [icon,name]=things[i%5],a=2+(i%4),b=1+(Math.floor(i/4)%4);
    put('l-add-'+i,'logika',1,'Berapa jumlah '+name+' pada dua kelompok?',a+b,a+' + '+b+' = '+(a+b)+'.',{groups:[tokens(icon,a,'Kelompok A'),tokens(icon,b,'Kelompok B')],between:'+'});
    const n=5+i%5,m=1+i%3;
    put('l-sub-'+i,'logika',1,'Ada '+n+' '+name+'. Jika '+m+' diambil, berapa sisanya?',n-m,n+' − '+m+' = '+(n-m)+'.',{groups:[tokens(icon,n,'Mula-mula'),tokens(icon,m,'Diambil')],between:'−'});
    const step=2+i%4,start=i%5+1,series=[start,start+step,start+2*step,start+3*step];
    put('l-seq-'+i,'logika',i<10?1:3,'Angka berikutnya pada pola ini adalah?',start+4*step,'Setiap langkah bertambah '+step+'.',{groups:[{tokens:[...series.map(String),'?'],label:'Pola angka'}]});
    put('m-add-'+i,'matematika',1,(i+3)+' + '+(b+2)+' = ?',i+3+b+2,'Jumlahkan kedua angka.');
    put('m-mul-'+i,'matematika',3,(i%8+2)+' × '+(b+2)+' = ?',(i%8+2)*(b+2),'Perkalian adalah penjumlahan berulang.');
    put('m-div-'+i,'matematika',5,((i%8+2)*(b+2))+' ÷ '+(b+2)+' = ?',i%8+2,'Bagi jumlah menjadi kelompok yang sama.');
  }
  return out.map(x=>({QuestionId:x.id,Category:x.c,GradeMin:x.min,GradeMax:x.max,QuestionText:x.q,OptionsJson:JSON.stringify(x.o),CorrectOption:0,ImageAssetKey:x.visual?JSON.stringify(x.visual):'',Explanation:x.e,IsActive:true}));
}
function p5EnsureQuizBank_(db){
  const ids=new Set(db.all('QuizQuestions').map(q=>q.QuestionId));const missing=p5QuizSeed_().filter(q=>!ids.has(q.QuestionId));
  if(missing.length)db.appendBatch('QuizQuestions',missing);
}
function p5QuizJson_(x){try{return JSON.parse(String(x||''));}catch{return null;}}
function p5QuizVisual_(raw){
  const x=p5QuizJson_(raw);if(!x||!Array.isArray(x.groups)||!x.groups.length||x.groups.length>4)return null;
  const groups=x.groups.map(g=>({label:String(g.label||'').slice(0,60),tokens:Array.isArray(g.tokens)?g.tokens.slice(0,20).map(t=>String(t).slice(0,12)):[]}));
  return {groups,between:['+','−','×','÷','=',''].includes(x.between)?x.between:''};
}
function p5QuizBank_(db,grade){
  return db.all('QuizQuestions').filter(q=>bool_(q.IsActive)&&Number(q.GradeMin)<=grade&&Number(q.GradeMax)>=grade&&P5_QUIZ_TOPICS_.includes(q.Category)&&q.Category!=='acak').map(q=>{
    const opts=p5QuizJson_(q.OptionsJson),correct=q.CorrectOption===''?-1:Number(q.CorrectOption);
    if(!Array.isArray(opts)||opts.length<2||opts.length>4||opts.some(x=>typeof x!=='string'||x.length<1||x.length>160)||new Set(opts).size!==opts.length||!Number.isInteger(correct)||correct<0||correct>=opts.length||!String(q.QuestionText||'').trim())return null;
    return {id:q.QuestionId,category:q.Category,text:String(q.QuestionText),options:opts,correct,visual:p5QuizVisual_(q.ImageAssetKey),explanation:String(q.Explanation||'')};
  }).filter(Boolean);
}
function p5QuizRank_(seed,id){return hex_(hmac_('quiz-round-v1',seed+'|'+id));}
function p5QuizPick_(db,k,topic,seed){
  const bank=p5QuizBank_(db,journalGrade_(k,today_())),sort=x=>x.map(q=>({q,rank:p5QuizRank_(seed,q.id)})).sort((a,b)=>a.rank.localeCompare(b.rank)).map(x=>x.q);
  if(topic==='matematika')return sort([...sort(bank.filter(x=>x.category==='matematika')).slice(0,5),...sort(bank.filter(x=>x.category==='logika')).slice(0,5)]);
  if(topic==='acak')return sort([...sort(bank.filter(x=>!['matematika','logika'].includes(x.category))).slice(0,7),...sort(bank.filter(x=>x.category==='matematika')).slice(0,1),...sort(bank.filter(x=>x.category==='logika')).slice(0,2)]);
  return sort(bank.filter(x=>x.category===topic)).slice(0,10);
}
function p5QuizRows_(db,attempt){return db.all('QuizAnswers').filter(x=>x.AttemptId===attempt.AttemptId).sort((a,b)=>Number(p5QuizJson_(a.QuestionSnapshotJson)?.order)-Number(p5QuizJson_(b.QuestionSnapshotJson)?.order));}
function p5QuizView_(db,voucher,attempt){
  const finished=attempt.Status==='FINISHED',rows=p5QuizRows_(db,attempt);
  if(rows.length!==Number(attempt.QuestionCount))fail_('CONFLICT','Ronde kuis belum lengkap. Coba lanjutkan kembali.');
  const questions=rows.map(r=>{
    const snap=p5QuizJson_(r.QuestionSnapshotJson),opts=p5QuizJson_(r.OptionsSnapshotJson);
    if(!snap||!Array.isArray(opts))fail_('CONFLICT','Soal kuis tidak valid. Hubungi admin.');
    return {id:r.QuestionId,category:snap.category,text:snap.text,visual:snap.visual,options:opts,...(finished?{correctIndex:snap.correct,selected:Number(r.SelectedOption),correct:bool_(r.IsCorrect),explanation:snap.explanation}: {})};
  });
  return {voucherId:voucher.VoucherId,attemptId:attempt.AttemptId,status:attempt.Status,topic:p5QuizJson_(rows[0]?.QuestionSnapshotJson)?.topic||'acak',questions,correctCount:finished?Number(attempt.CorrectCount):null,total:questions.length};
}
function p5QuizCompleteVoucher_(db,voucher,attempt){
  if(attempt.Status==='FINISHED'&&voucher.Status==='PLAYING')db.write('Vouchers',{VoucherId:voucher.VoucherId,Status:'USED',ProcessedAt:String(attempt.FinishedAt||now_()),ProcessedBy:voucher.StudentId});
}
function p5QuizStart_(db,k,v){
  const voucher=p5OwnVoucher_(db,k.ActorId,v.voucherId);
  if(voucher.RewardId!=='quiz'||!['READY','PLAYING','USED'].includes(voucher.Status))fail_('CONFLICT','Voucher kuis tidak tersedia.');
  const attempts=db.all('QuizAttempts').filter(a=>a.VoucherId===voucher.VoucherId&&a.StudentId===k.ActorId);
  if(attempts.length>1)fail_('CONFLICT','Ronde kuis ganda. Hubungi admin.');
  let attempt=attempts[0];if(attempt?.Status==='FINISHED'){p5QuizCompleteVoucher_(db,voucher,attempt);return {quiz:p5QuizView_(db,voucher,attempt),wallet:p5Wallet_(db,k.ActorId)};}
  if(voucher.Status==='USED')fail_('CONFLICT','Voucher telah digunakan.');
  if(attempt?.Status==='PLAYING')return {quiz:p5QuizView_(db,voucher,attempt)};
  if(attempt&&attempt.Status!=='PREPARING')fail_('CONFLICT','Status kuis tidak valid.');
  const requested=clean_(v.topic)||'acak',existing=attempt?p5QuizRows_(db,attempt):[],topic=p5QuizJson_(existing[0]?.QuestionSnapshotJson)?.topic||requested;
  if(!P5_QUIZ_TOPICS_.includes(topic))bad_('Pilih topik kuis.');
  if(attempt&&existing.length>0&&existing.length===Number(attempt.QuestionCount)){db.write('QuizAttempts',{AttemptId:attempt.AttemptId,Status:'PLAYING'});return {quiz:p5QuizView_(db,voucher,attempt)};}
  p5EnsureQuizBank_(db);
  const student=db.find('Students',k.ActorId),seed=attempt?.AttemptId||id_('quiz'),pick=p5QuizPick_(db,student,topic,seed);
  if(!pick.length)bad_('Belum ada soal aktif untuk topik ini.');
  if(voucher.Status==='READY'){db.write('Vouchers',{VoucherId:voucher.VoucherId,Status:'PLAYING'});SpreadsheetApp.flush();}
  if(!attempt)attempt=db.write('QuizAttempts',{AttemptId:seed,VoucherId:voucher.VoucherId,StudentId:k.ActorId,StartedAt:now_(),QuestionCount:pick.length,Status:'PREPARING'});
  if(existing.length!==Number(attempt.QuestionCount)){
    const expected=Number(attempt.QuestionCount),used=new Set(existing.map(x=>x.QuestionId)),orders=new Set(existing.map(x=>Number(p5QuizJson_(x.QuestionSnapshotJson)?.order))),remaining=pick.filter(q=>!used.has(q.id));
    if(existing.length+remaining.length<expected)fail_('CONFLICT','Bank soal berubah. Hubungi admin untuk melanjutkan ronde.');
    const rows=[];let ri=0;
    for(let i=0;i<expected;i++)if(!orders.has(i)){
      const q=remaining[ri++],indices=q.options.map((_,n)=>n).sort((a,b)=>p5QuizRank_(seed,q.id+'-'+a).localeCompare(p5QuizRank_(seed,q.id+'-'+b))),snap={order:i,topic,category:q.category,text:q.text,visual:q.visual,correct:indices.indexOf(q.correct),explanation:q.explanation};
      rows.push({AnswerId:id_('qanswer'),AttemptId:attempt.AttemptId,QuestionId:q.id,QuestionSnapshotJson:JSON.stringify(snap),OptionsSnapshotJson:JSON.stringify(indices.map(n=>q.options[n]))});
    }
    db.appendBatch('QuizAnswers',rows);
  }
  SpreadsheetApp.flush();db.write('QuizAttempts',{AttemptId:attempt.AttemptId,Status:'PLAYING'});
  audit_(db,'STUDENT',k.ActorId,'START_QUIZ','VOUCHER',voucher.VoucherId);
  return {quiz:p5QuizView_(db,voucher,attempt)};
}
function p5QuizFinish_(db,k,v){
  const voucher=p5OwnVoucher_(db,k.ActorId,v.voucherId),attempt=db.find('QuizAttempts',clean_(v.attemptId));
  if(voucher.RewardId!=='quiz'||!attempt||attempt.StudentId!==k.ActorId||attempt.VoucherId!==voucher.VoucherId)fail_('NOT_FOUND','Ronde kuis tidak tersedia.');
  if(attempt.Status==='FINISHED'){p5QuizCompleteVoucher_(db,voucher,attempt);return {quiz:p5QuizView_(db,voucher,attempt),wallet:p5Wallet_(db,k.ActorId)};}
  if(voucher.Status!=='PLAYING'||attempt.Status!=='PLAYING')fail_('CONFLICT','Ronde kuis belum siap.');
  const rows=p5QuizRows_(db,attempt);
  if(!Array.isArray(v.picks)||v.picks.length!==rows.length||rows.length!==Number(attempt.QuestionCount))bad_('Jawab semua soal terlebih dahulu.');
  let correctCount=0;const now=now_(),patches=rows.map((r,i)=>{
    const snap=p5QuizJson_(r.QuestionSnapshotJson),opts=p5QuizJson_(r.OptionsSnapshotJson),n=v.picks[i];
    if(!Array.isArray(opts)||!snap||!Number.isInteger(n)||n<0||n>=opts.length)bad_('Jawaban tidak valid.');
    const correct=n===Number(snap.correct);if(correct)correctCount++;
    return {AnswerId:r.AnswerId,SelectedOption:n,IsCorrect:correct,AnsweredAt:now};
  });
  db.patchBatch('QuizAnswers',patches);SpreadsheetApp.flush();
  db.write('QuizAttempts',{AttemptId:attempt.AttemptId,CorrectCount:correctCount,FinishedAt:now,Status:'FINISHED'});SpreadsheetApp.flush();
  p5QuizCompleteVoucher_(db,voucher,attempt);audit_(db,'STUDENT',k.ActorId,'FINISH_QUIZ','VOUCHER',voucher.VoucherId);
  return {quiz:p5QuizView_(db,voucher,attempt),wallet:p5Wallet_(db,k.ActorId)};
}

;

const rpc=(action,v={})=>{const r=mukiRpc(action,v);assert(!locked);return JSON.parse(JSON.stringify(r))};
const ok=(a,p)=>{const r=rpc(a,p);assert.equal(r.ok,true,a+': '+JSON.stringify(r));return r};
let seeded=false;
function seedDemo(){
 initializeMuKi_();
 props.set('MUKI_AUTH_PEPPER',Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join(''));
 props.set('MUKI_BOOTSTRAP_PASSWORD','DemoAdmin!62026');
 bootstrapAdmin_();
const ADMIN_PASSWORD='DemoAdmin!62026',STUDENT_PIN='246810',PARENT_PIN='975318';
const date=(offset=0)=>new Date(Date.now()+7*3600000+offset*86400000).toISOString().slice(0,10);
const admin=ok('login',{kind:'admin',username:'admin',secret:ADMIN_PASSWORD}).token;
const programs=ok('adminState',{token:admin}).state.programs;
for(const p of programs){
 const monthly=p.periodType==='MONTHLY';
 ok('programSave',{token:admin,id:p.id,name:p.name,desc:p.desc,periodType:monthly?'MONTHLY':'FIXED',start:date(-28),end:monthly?'':date(28),weekend:p.weekend,schoolId:'',icon:p.icon});
 ok('programPublish',{token:admin,programId:p.id,versionId:p.version.id});
}
const p=ok('saveGuardian',{token:admin,name:'Bunda Demo',phone:'080000000000',email:'wali@example.invalid',code:'DEMO-FAMILY'}).parent;
const child=(name,username,gender)=>ok('register',{name,username,gender,birth:(Number(date().slice(0,4))-9)+'-01-01',school:'SDIT Annajah',mapping:'later',guardianConsent:true}).kid;
const k=child('Aisyah Demo','aisyah.demo','P');child('Hasan Demo','hasan.demo','L');
ok('approveStudent',{token:admin,kidId:k.id,parentIds:[p.id],verified:true,school:'SDIT Annajah'});
// Fixed PIN solely for synthetic account in local in-memory environment.
locked_(db=>setSecret_(db,'STUDENT',k.id,STUDENT_PIN));
const token=ok('login',{kind:'kids',username:k.username,secret:STUDENT_PIN}).token;
const activation=ok('issueGuardianActivation',{token:admin,id:p.id}).activation;
const parentToken=ok('parentActivate',{token,guardianId:p.id,code:activation.code,pin:PARENT_PIN,confirm:PARENT_PIN}).parentToken;
const school=programs.find(x=>x.id==='school');
let count=0;
for(let offset=-12;offset<=-1;offset++){
 const day=date(offset);if([0,6].includes(new Date(day+'T00:00:00Z').getUTCDay()))continue;
 const q=ok('journalOpen',{token,programId:school.id,date:day}).journal;
 const ts=q.tree.flatMap(c=>c.subcategories.flatMap(s=>s.tasks));
 const selected=count<3?ts:ts.slice(0,6);
 const entries=selected.map(t=>({taskId:t.id,checked:t.inputType==='CHECK',sessions:t.inputType==='DURATION'?[{id:'',minutes:t.targetMinutes,note:'Latihan demo'}]:[]}));
 ok('journalSubmit',{token,programId:school.id,date:day,revision:q.revision,catalogVersionId:q.catalogVersionId,holiday:false,entries});
 const inbox=ok('parentInbox',{token,parentToken}).inbox;
 const h=inbox.journals.find(x=>x.date===day);
 const detail=ok('parentJournal',{token,parentToken,journalId:h.id}).journal;
 if(count<3)ok('parentVerify',{token,parentToken,journalId:h.id,revision:detail.revision,decisions:selected.map(t=>({taskId:t.id,decision:'YES'}))});
 if(++count===4)break;
}
ok('parentExit',{token,parentToken});ok('logout',{kind:'kids',token});ok('logout',{kind:'admin',token:admin});

}
self.onmessage=({data})=>{
 const {id,action,payload}=data;
 try{
  if(!seeded){seedDemo();seeded=true;}
  const p=payload||{},r=rpc(action,p);
  if(r.ok&&(action==='login'&&r.role==='kids'||action==='studentContext')){
   const w=rpc('rewardOpen',{token:action==='login'?r.token:p.token});if(w.ok)r.wallet=w.wallet;
  }
  self.postMessage({id,result:r});
 }catch(e){console.error('MuKi demo error:',e.message);self.postMessage({id,result:{ok:false,code:'DEMO',message:'Demo gagal memproses data. Muat ulang halaman.'}});}
};
