/* MisiBaik report layout — A4, generated in application memory; no external service.
 * Browser loads the locally bundled pdf-lib only when report is requested. */
(function(root){
 'use strict';
 const W=595.28,H=841.89,M=42,CW=W-2*M;
 const NAMES=['Perlu bimbingan','Mulai berkembang','Cukup baik','Baik','Sangat baik'];
 const clean=t=>String(t??'').normalize('NFC').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g,'').replace(/\r\n?/g,'\n');
 const num=n=>new Intl.NumberFormat('id-ID',{maximumFractionDigits:1}).format(Number(n)||0);
 const pct=(n,d)=>d?Math.max(0,Math.min(100,Math.round(100*n/d))):0;
 const date=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(clean(s));return m?m[3]+' '+['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][Number(m[2])-1]+' '+m[1]:clean(s)||'—';};
 const slug=t=>clean(t).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'_').replace(/^_+|_+$/g,'').slice(0,50);
 const filename=r=>'Raport_MisiBaik_'+(slug(r.student.name)||slug(r.student.username)||'Siswa')+'_'+(slug(r.program.name)||'Program')+'_'+(r.program.end||'')+'.pdf';
 async function build(r,lib,options={}){
  if(!r?.student||!r?.program||!r?.summary||!r?.evaluation||!lib?.PDFDocument)throw Error('Data raport tidak lengkap.');
  const {PDFDocument,StandardFonts,rgb}=lib,doc=await PDFDocument.create();
  const regular=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);
  const palette={ink:rgb(.09,.23,.18),muted:rgb(.32,.41,.36),green:rgb(.09,.46,.34),pale:rgb(.92,.96,.92),line:rgb(.84,.89,.85),amber:rgb(.70,.49,.12),amberPale:rgb(.99,.96,.88),white:rgb(1,1,1),track:rgb(.92,.94,.92)};
  const fontSet=new Map([[regular,new Set(regular.getCharacterSet())],[bold,new Set(bold.getCharacterSet())]]);
  const supported=(t,f)=>[...t].every(ch=>fontSet.get(f).has(ch.codePointAt(0)));
  let canvas=null,ctx=null;
  function context(size,f){
    if(!canvas){if(typeof document==='undefined')throw Error('Font Unicode memerlukan browser.');canvas=document.createElement('canvas');ctx=canvas.getContext('2d');}
    ctx.font=(f===bold?'700 ':'400 ')+size+'px Arial, sans-serif';return ctx;
  }
  function width(t,size,f=regular){return supported(t,f)?f.widthOfTextAtSize(t,size):context(size,f).measureText(t).width;}
  function wrap(t,max,size,f=regular){
    const lines=[];
    for(const paragraph of clean(t).split('\n')){
      if(!paragraph.trim()){lines.push('');continue;}
      let line='';
      for(const word of paragraph.trim().split(/\s+/)){
        const candidate=line?line+' '+word:word;
        if(width(candidate,size,f)<=max){line=candidate;continue;}
        if(line)lines.push(line);line='';
        if(width(word,size,f)<=max){line=word;continue;}
        for(const ch of [...word]){if(line&&width(line+ch,size,f)>max){lines.push(line);line='';}line+=ch;}
      }
      lines.push(line);
    }
    return lines.length?lines:[''];
  }
  let page=null,y=0,section='Ringkasan program';
  let icon=null;try{if(options.logo)icon=await doc.embedPng(options.logo);}catch{}
  function rect(x,y,width,height,color,borderColor=null){page.drawRectangle({x,y,width,height,color,...(borderColor?{borderColor,borderWidth:.7}:{})});}
  async function line(t,x,y,size=11,f=regular,color=palette.ink){
    t=clean(t).replace(/\n/g,' ');if(!t)return;
    if(supported(t,f)){page.drawText(t,{x,y,size,font:f,color});return;}
    // Rare non-WinAnsi lines use browser raster glyphs, preserving Unicode and bidi text.
    const w=width(t,size,f),scale=3,pad=2,height=size*1.7;
    canvas.width=Math.ceil((w+pad*2)*scale);canvas.height=Math.ceil(height*scale);
    const c=context(size,f);c.scale(scale,scale);c.font=(f===bold?'700 ':'400 ')+size+'px Arial, sans-serif';c.textBaseline='alphabetic';
    c.fillStyle='rgb('+[color.red,color.green,color.blue].map(x=>Math.round(x*255)).join(',')+')';
    c.fillText(t,pad,size*1.2);
    const image=await doc.embedPng(canvas.toDataURL('image/png'));
    page.drawImage(image,{x:x-pad,y:y-height+size*1.2,width:canvas.width/scale,height:canvas.height/scale});
  }
  async function multi(lines,x,top,size=11,f=regular,color=palette.ink,lh=size*1.38){
    for(let i=0;i<lines.length;i++)await line(lines[i],x,top-size-i*lh,size,f,color);
    return top-lines.length*lh;
  }
  async function newPage(part){
    section=part||section;page=doc.addPage([W,H]);rect(0,H-9,W,9,palette.green);
    if(icon)page.drawImage(icon,{x:M,y:H-64,width:34,height:34});
    await line('MisiBaik',M+(icon?43:0),H-48,22,bold,palette.green);
    await line('RAPORT PROGRAM PEMBIASAAN',M,H-82,10,bold,palette.muted);
    const sec=wrap(section,CW,20,bold);y=await multi(sec,M,H-96,20,bold,palette.ink,24);y-=12;
    page.drawLine({start:{x:M,y},end:{x:W-M,y},thickness:.8,color:palette.line});y-=17;
  }
  async function ensure(height,part){if(y-height<52)await newPage(part||section);}
  async function title(t){await ensure(34);await line(t,M,y-15,15,bold);y-=26;}
  async function paragraph(t,size=10,color=palette.muted){
    const lines=wrap(t,CW,size,regular);
    for(const l of lines){await ensure(size*1.4);await line(l,M,y-size,size,regular,color);y-=size*1.4;}y-=8;
  }
  async function identity(){
    const pairs=[['Nama siswa',r.student.name],['Username','@'+r.student.username],['Sekolah',r.student.school],['Program',r.program.name],['Periode',date(r.program.start)+' - '+date(r.program.end)]];
    const lh=15,label=84,inner=CW-24-label;
    const entries=pairs.map(([k,v])=>({k,lines:wrap(v,inner,11,bold)})),height=18+entries.reduce((sum,e)=>sum+Math.max(1,e.lines.length)*lh+5,0);
    await ensure(height+15);
    rect(M,y-height,CW,height,palette.pale);
    let yy=y-12;
    for(const e of entries){await line(e.k,M+12,yy-11,10,regular,palette.muted);await multi(e.lines,M+12+label,yy,11,bold,palette.ink,lh);yy-=e.lines.length*lh+5;}
    y-=height+17;
  }
  await newPage('Ringkasan pencapaian');
  await identity();
  const s=r.summary,categories=Array.isArray(r.categories)?r.categories:[],days=Number(s.days)||0,verified=Number(s.verified)||0,pending=Number(s.pending)||0;
  await title('Hasil program');
  const stats=[['Hari jadwal',num(days)],['Terverifikasi',num(verified)],['Menunggu verifikasi',num(pending)],['Belum dikirim',num(s.notSubmitted)],['Poin diperoleh',num(s.points)],['Rata-rata bintang',verified?num(s.averageStars)+' / 5':'—']];
  const gap=8,cell=(CW-2*gap)/3,cellH=55;
  await ensure(2*cellH+gap+30);
  for(let i=0;i<stats.length;i++){
    const x=M+(i%3)*(cell+gap),top=y-Math.floor(i/3)*(cellH+gap);
    rect(x,top-cellH,cell,cellH,i===2?palette.amberPale:palette.white,palette.line);
    await line(stats[i][0],x+10,top-15,9,regular,palette.muted);await line(stats[i][1],x+10,top-39,19,bold,i===2?palette.amber:palette.green);
  }
  y-=2*cellH+gap+16;
  await title('Konsistensi pengiriman jurnal');
  await ensure(52);
  await line(num(verified+pending)+' dari '+num(days)+' hari dikirim ('+pct(verified+pending,days)+'%)',M,y-11,11,bold);y-=19;
  rect(M,y-9,CW,9,palette.track);
  if(days){const a=Math.min(1,verified/days),b=Math.min(1-a,pending/days);if(a>0)rect(M,y-9,CW*a,9,palette.green);if(b>0)rect(M+CW*a,y-9,CW*b,9,palette.amber);}
  y-=18;
  await paragraph('Hijau: terverifikasi. Kuning: menunggu. Hari belum dikirim mencakup libur yang ditandai sendiri. '+(r.program.weekdaysOnly?'Sabtu dan Minggu otomatis tidak dihitung. ':'')+'Poin adalah total poin program sebelum penukaran reward.',9);
  await title('Capaian per kategori');
  if(!categories.length)await paragraph('Belum ada aktivitas yang telah diverifikasi.');
  else {
    const colName=CW-144;
    async function catHead(){rect(M,y-22,CW,22,palette.pale);await line('Kategori',M+8,y-15,9,bold);await line('Disetujui / total',M+colName,y-15,9,bold);await line('%',W-M-29,y-15,9,bold);y-=22;}
    await ensure(22+35);await catHead();
    for(const c of categories){
      const lines=wrap(c.name,colName-16,10,bold),height=Math.max(34,lines.length*14+20);
      if(y-height<56){await newPage('Capaian per kategori (lanjutan)');await catHead();}
      await multi(lines,M+8,y-7,10,bold,palette.ink,14);
      await line(num(c.accepted)+' / '+num(c.total),M+colName,y-16,10,regular);const rate=pct(c.accepted,c.total);
      await line(rate+'%',W-M-43,y-16,10,bold,palette.green);
      const barW=Math.max(60,colName-20);rect(M+8,y-height+7,barW,4,palette.track);if(rate)rect(M+8,y-height+7,barW*rate/100,4,palette.green);
      page.drawLine({start:{x:M,y:y-height},end:{x:W-M,y:y-height},color:palette.line,thickness:.5});y-=height;
    }y-=8;
    await paragraph('Jumlah aktivitas yang disetujui dibandingkan seluruh aktivitas pada jurnal terverifikasi. Ini bukan nilai bobot poin.',9);
  }
  const evaluation=r.evaluation;
  if(evaluation.status==='SUBMITTED'){
    await newPage('Evaluasi orang tua / wali');
    // Repeat name and program on every evaluation report; text wraps rather than truncates.
    await paragraph(r.student.name+'  |  '+r.program.name,11,palette.ink);
    await paragraph('Skala 1–5: 1 = Perlu bimbingan, 5 = Sangat baik. Penilaian ini berasal dari evaluasi final orang tua/wali.',10);
    const labelWidth=CW-150;
    async function evalHead(){rect(M,y-23,CW,23,palette.pale);await line('Aspek kebiasaan',M+8,y-15,10,bold);await line('Penilaian',M+labelWidth,y-15,10,bold);y-=23;}
    await ensure(23+42);await evalHead();
    for(const a of evaluation.aspects||[]){
      const lines=wrap(a.text,labelWidth-15,10,regular),n=Number(a.rating),val=n>=1&&n<=5?n+' / 5 - '+NAMES[n-1]:'Belum dinilai',vals=wrap(val,CW-labelWidth-8,10,bold),height=Math.max(29,Math.max(lines.length,vals.length)*14+12);
      if(y-height<55){await newPage('Evaluasi orang tua / wali (lanjutan)');await evalHead();}
      await multi(lines,M+8,y-5,10,regular,palette.ink,14);await multi(vals,M+labelWidth,y-5,10,bold,palette.green,14);
      page.drawLine({start:{x:M,y:y-height},end:{x:W-M,y:y-height},color:palette.line,thickness:.5});y-=height;
    }y-=12;
    async function notes(heading,text){
      const lines=wrap(heading,CW,15,bold);await ensure(lines.length*20+30);y=await multi(lines,M,y,15,bold,palette.ink,20);y-=6;await paragraph(clean(text).trim()||'Tidak ada catatan.',11,palette.ink);
    }
    await notes(evaluation.positiveLabel||'Hal baik yang sudah berkembang',evaluation.positive);
    await notes(evaluation.improvementLabel||'Hal yang perlu ditingkatkan',evaluation.improvement);
    await paragraph('Dievaluasi oleh: '+(evaluation.guardian||'Orang tua / wali')+'  |  '+date(evaluation.submittedAt),9);
  }else{
    await ensure(72);await title('Evaluasi orang tua / wali');await paragraph('Evaluasi akhir belum final. Penilaian dan catatan draf tidak dicantumkan. Cetak kembali raport setelah evaluasi disubmit.',11,palette.ink);
  }
  if(pending>0)await paragraph('Catatan: '+num(pending)+' jurnal masih menunggu verifikasi; poin dapat bertambah setelah verifikasi.',10,palette.amber);
  await paragraph('Raport ini adalah ringkasan pembiasaan berdasarkan data yang tercatat saat dicetak, bukan rapor akademik sekolah.',9);
  const pages=doc.getPages(),stamp=clean(r.generatedAt)+' WIB';
  for(let i=0;i<pages.length;i++){page=pages[i];page.drawLine({start:{x:M,y:39},end:{x:W-M,y:39},color:palette.line,thickness:.7});await line('MisiBaik  |  Dokumen pribadi  |  '+stamp,M,25,8,regular,palette.muted);const p=(i+1)+' / '+pages.length;await line(p,W-M-width(p,8),25,8,regular,palette.muted);}
  doc.setTitle('Raport Program Pembiasaan - MisiBaik');doc.setCreator('MisiBaik');doc.setSubject('Ringkasan pencapaian program');
  return doc.save();
 }
 root.MisiBaikReport=Object.freeze({build,filename});
 if(typeof module!=='undefined'&&module.exports)module.exports=root.MisiBaikReport;
})(typeof globalThis!=='undefined'?globalThis:window);
