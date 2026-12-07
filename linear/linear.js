'use strict';

const $=(s,p=document)=>p.querySelector(s);
const $$=(s,p=document)=>[...p.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Ikon: subset Lucide Icons (https://lucide.dev, Lisensi ISC) — SVG inline 24x24 stroke 2 rounded,
   selaras design system KIRARA. Disimpan lokal (tanpa CDN) agar tetap jalan offline di smartboard. */
const icons={
 arrow:'<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />',
 back:'<path d="m12 19-7-7 7-7" /> <path d="M19 12H5" />',
 book:'<path d="M12 5v16" /> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
 bot:'<path d="M12 8V4H8" /> <rect width="16" height="12" x="4" y="8" rx="2" /> <path d="M2 14h2" /> <path d="M20 14h2" /> <path d="M15 13v2" /> <path d="M9 13v2" />',
 check:'<path d="M20 6 9 17l-5-5" />',
 circlecheck:'<path d="M21.801 10A10 10 0 1 1 17 3.335" /> <path d="m9 11 3 3L22 4" />',
 clock:'<circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" />',
 close:'<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',
 expand:'<path d="M8 3H5a2 2 0 0 0-2 2v3" /> <path d="M21 8V5a2 2 0 0 0-2-2h-3" /> <path d="M3 16v3a2 2 0 0 0 2 2h3" /> <path d="M16 21h3a2 2 0 0 0 2-2v-3" />',
 flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />',
 help:'<circle cx="12" cy="12" r="10" /> <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /> <path d="M12 17h.01" />',
 home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
 info:'<circle cx="12" cy="12" r="10" /> <path d="M12 16v-4" /> <path d="M12 8h.01" />',
 lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" />',
 pause:'<rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" />',
 pin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />',
 play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',
 quiz:'<path d="M13 5h8" /> <path d="M13 12h8" /> <path d="M13 19h8" /> <path d="m3 17 2 2 4-4" /> <path d="m3 7 2 2 4-4" />',
 refresh:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" />',
 sound:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />',
 soundOff:'<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /> <path d="m16.5 14.5 5-5" /> <path d="m16.5 9.5 5 5" />',
 star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',
 timer:'<line x1="10" x2="14" y1="2" y2="2" /> <line x1="12" x2="15" y1="14" y2="11" /> <circle cx="12" cy="14" r="8" />',
 trophy:'<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /> <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /> <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /> <path d="M4 22h16" /> <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /> <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />',
 user:'<circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" />',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <path d="M16 3.128a4 4 0 0 1 0 7.744" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <circle cx="9" cy="7" r="4" />',
};
const icon=name=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.info}</svg>`;
const dims={logo:[165,127],sakera:[311,315],marlena:[231,230],'potre-koneng':[368,206],'ke-lesap':[365,206],cakraningrat:[768,432],jokotole:[369,206]};
const img=(name,alt,cls='od-media')=>{const d=dims[name]||[640,360];return `<img src="assets/${name}.png" alt="${esc(alt)}" width="${d[0]}" height="${d[1]}" class="${cls}" loading="lazy">`;};
const button=(action,text,cls='btn-secondary',ic='',extra='')=>`<button type="button" class="btn ${cls}" data-action="${action}" ${extra}>${ic?icon(ic):''}<span>${text}</span></button>`;
const badge=(text,cls='',ic='')=>`<span class="badge ${cls}">${ic?icon(ic):''}${text}</span>`;
const notice=(text,cls='',ic='info')=>`<div class="notice ${cls}">${icon(ic)}<p>${text}</p></div>`;
const progress=(value,label,right='')=>`<div class="progress-container"><div class="progress-label"><span>${label}</span><strong>${right||value+'%'}</strong></div><progress class="progress-track" max="100" value="${value}" aria-label="${esc(label)}">${value}%</progress></div>`;
const guide=(who,text,slim=false)=>`<div class="guide ${slim?'slim':''}">${img(who,who==='sakera'?'Sakera, pemandu belajar':'Marlena, sahabat membaca')}<div class="od-field"><strong>${who==='sakera'?'Kak Sakera':'Kak Marlena'}</strong><p>${text}</p></div></div>`;
const pageHeading=(title,subtitle,action='')=>`<div class="page-heading"><div><h1>${title}</h1>${subtitle?`<p>${subtitle}</p>`:''}</div>${action}</div>`;
const time=n=>`${Math.floor(n/60).toString().padStart(2,'0')}:${(Math.round(n%60)).toString().padStart(2,'0')}`;
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
const escapeRegExp=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

/* Konten dari dokumen sumber: Segmen Cerita.docx + Bank_Soal_Kuis KIRARA.docx (linear/content.js) */
const STORIES=(window.KIRARA_CONTENT?.stories||[]);
const STORY_DESC={
 'ke-lesap':'Pemuda dari Bangkalan yang berani membela rakyat dari penindasan upeti.',
 'potre-koneng':'Putri Sumenep yang sabar, adil, dan bijaksana menjaga kedamaian keraton.',
 'cakraningrat':'Adipati Madura barat yang memimpin dengan amanah, keadilan, dan musyawarah.',
 'jokotole':'Ksatria sakti putra Potre Koneng yang rendah hati, dermawan, dan membela keadilan dengan cemeti sakti serta kuda bersayap Si Giga.'
};
const story=()=>STORIES.find(s=>s.id===lin.story)||STORIES[0];
const questions=()=>story().questions||[];
const DIFFS={
 mudah:{label:'Mudah',seconds:30,botAcc:.55,botDelay:[10,20],desc:'Waktu lebih panjang: 30 detik tiap soal.'},
 sedang:{label:'Sedang',seconds:20,botAcc:.75,botDelay:[7,14],desc:'Waktu seimbang: 20 detik tiap soal.'},
 sulit:{label:'Sulit',seconds:12,botAcc:.9,botDelay:[3.5,7],desc:'Tantangan cepat: 12 detik tiap soal. Robot makin sigap!'}
};
const MODES={
 individu:{label:'Mode Individu',icon:'user',desc:'Kerjakan 10 soal sendiri satu per satu, kumpulkan poin sebanyak-banyaknya.'},
 bot:{label:'VS Robot (AI)',icon:'bot',desc:'Adu cepat dan tepat melawan robot. Jawaban benar memberi poin plus bonus kecepatan.'},
 race:{label:'VS Pemain Lain',icon:'users',desc:'Balapan estafet dua tim: Tim Biru dan Tim Merah menjawab soal berbeda secara bersamaan. Poin tertinggi menang!'}
};

const STORAGE='kirara.linear.v2';
const freshSetup=()=>({mode:'individu',difficulty:'sedang'});
const defaults=()=>({version:2,name:'',story:'',stage:'',segIndex:0,segReached:0,readDone:false,audioOn:true,setup:freshSetup(),quizRun:null,lastResult:null});
let lin=defaults(),storageAvailable=true;
try{
 const saved=JSON.parse(localStorage.getItem(STORAGE)||'null');
 if(saved?.version===2)lin={...defaults(),...saved,setup:{...freshSetup(),...saved.setup}};
}catch(e){storageAvailable=false;}
if(lin.story&&!STORIES.some(s=>s.id===lin.story)){lin.story='';lin.readDone=false;lin.segIndex=0;lin.segReached=0;lin.quizRun=null;}
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(lin));storageAvailable=true;return true;}catch(e){storageAvailable=false;return false;}}
function resultPoints(r){if(!r)return 0;if(r.mode==='race')return Math.max(r.teams.biru.score,r.teams.merah.score);if(r.mode==='bot')return r.playerScore;return r.score||0;}
const points=()=>(lin.readDone?50:0)+resultPoints(lin.lastResult);

const STAGES=[['welcome','Nama','user'],['pilih','Pilih Cerita','book'],['baca','Baca Cerita','book'],['mode','Mode Kuis','quiz'],['kuis','Kuis','quiz'],['hasil','Hasil','trophy']];
const BACK_MAP={pilih:'welcome',baca:'pilih',mode:'baca',kuis:'mode',hasil:'mode'};
function deriveStage(){
 if(!lin.name)return 'welcome';
 if(lin.quizRun)return 'kuis';
 if(lin.story&&lin.readDone&&lin.lastResult)return 'hasil';
 if(lin.story&&lin.readDone)return 'mode';
 if(lin.story)return 'baca';
 return 'pilih';
}
let stage=['welcome','pilih','baca','mode','kuis','hasil'].includes(lin.stage)?lin.stage:deriveStage();
/* validasi prasyarat tahap tersimpan */
if(stage==='pilih'&&!lin.name)stage='welcome';
if(stage==='baca'&&!lin.story)stage=deriveStage();
if(stage==='mode'&&!(lin.story&&lin.readDone))stage=deriveStage();
if(stage==='kuis'&&!lin.quizRun)stage=deriveStage();
if(stage==='hasil'&&!lin.lastResult)stage=deriveStage();
if(stage==='welcome'&&lin.name&&lin.stage!=='welcome')stage=deriveStage();

let toastTimeout,dialogReturn,speaking=false;
function toast(message){const node=$('#toast');node.innerHTML=`${icon('info')}<span>${esc(message)}</span>`;clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>node.replaceChildren(),6500);}
function modal(title,body,actions=''){dialogReturn=document.activeElement;const d=$('#modal');d.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${esc(title)}</h2>${button('close-modal','Tutup','btn-ghost icon-button','close','aria-label="Tutup dialog"')}</div><div class="dialog-body">${body}</div>${actions?`<div class="dialog-actions">${actions}</div>`:''}`;d.showModal();const f=$('input,textarea,button',d);f?.focus();}
function closeModal(){const d=$('#modal');if(d.open)d.close();}
$('#modal').addEventListener('close',()=>{if(dialogReturn?.isConnected)dialogReturn.focus();});

/* ---------------- Suara (Web Speech / voice-over) ---------------- */
function updateVoiceButtons(){
 $$('.js-voice-label').forEach(el=>{el.textContent=speaking?'Berhenti Memutar':`Dengarkan Segmen ${lin.segIndex+1}`;});
 $$('[data-action="voice-toggle"]').forEach(b=>{const ic=$('.icon',b);if(ic)ic.outerHTML=icon(speaking?'pause':'play');});
}
function stopSpeak(){try{if('speechSynthesis' in window)speechSynthesis.cancel();}catch(e){} speaking=false;updateVoiceButtons();}
function speakSegment(){
 if(!lin.audioOn){toast('Audio sedang OFF. Nyalakan tombol suara di bar atas untuk mendengarkan.');return;}
 if(!('speechSynthesis' in window)){toast('Suara narasi tidak tersedia di perangkat/browser ini. Tetap bisa membaca teksnya ya.');return;}
 stopSpeak();
 const seg=story().segments[lin.segIndex];if(!seg)return;
 try{
  const u=new SpeechSynthesisUtterance(`${seg.title}. ${seg.text}`);
  u.lang='id-ID';u.rate=.92;u.pitch=1;
  const voices=speechSynthesis.getVoices();
  const voice=voices.find(v=>/^id/i.test(v.lang))||voices.find(v=>/indonesia/i.test(v.name));
  if(voice)u.voice=voice;
  u.onend=u.onerror=()=>{speaking=false;updateVoiceButtons();};
  speaking=true;updateVoiceButtons();
  speechSynthesis.speak(u);
 }catch(e){speaking=false;updateVoiceButtons();toast('Suara narasi tidak dapat diputar di perangkat ini.');}
}
function maybeSpeak(){if(lin.audioOn&&stage==='baca')speakSegment();}

/* ---------------- Bar atas ---------------- */
function topBar(){
 const idx=STAGES.findIndex(s=>s[0]===stage);
 const done={welcome:!!lin.name,pilih:!!lin.story,baca:lin.readDone,mode:!!lin.lastResult||!!lin.quizRun,kuis:!!lin.lastResult};
 const backTarget=BACK_MAP[stage];
 return `${backTarget?`<button type="button" class="btn btn-ghost lin-back" data-action="lin-back" aria-label="Kembali ke tahap ${STAGES.find(s=>s[0]===backTarget)[1]}">${icon('back')}<span>${STAGES.find(s=>s[0]===backTarget)[1]}</span></button>`:''}<span class="lin-brand"><img src="assets/logo.png" alt="Logo KIRARA">KIRARA</span>
 <ol class="lin-steps" aria-label="Tahap petualangan">${STAGES.map(([id,label],i)=>`<li class="lin-step ${i===idx?'current':done[id]?'done':''}" ${i===idx?'aria-current="step"':''}><span class="lin-step-num">${done[id]&&i!==idx?icon('check'):i+1}</span>${label}</li>`).join('')}</ol>
 <div class="lin-top-actions">
  <button type="button" class="lin-icon-btn ${lin.audioOn?'is-on':''}" data-action="toggle-audio" aria-pressed="${lin.audioOn}" aria-label="${lin.audioOn?'Audio ON, ketuk untuk mematikan':'Audio OFF, ketuk untuk menyalakan'}" title="Suara ON/OFF">${icon(lin.audioOn?'sound':'soundOff')}</button>
  <button type="button" class="lin-icon-btn" data-action="toggle-fullscreen" aria-label="Layar penuh" title="Layar penuh">${icon('expand')}</button>
  <button type="button" class="lin-icon-btn" data-action="lin-home" aria-label="Ke halaman awal" title="Halaman awal">${icon('home')}</button>
  <span class="lin-points" aria-label="Poin budaya terkumpul">${icon('star')}<span>${points().toLocaleString('id-ID')}</span></span>
 </div>`;
}

/* ---------------- Tahap: Nama ---------------- */
function welcomeStage(){
 return `<section class="lin-welcome"><img class="scene-background" src="assets/kirara-village-background.png" width="1556" height="1011" alt="" decoding="async">
 <div class="lin-welcome-inner">
  <figure class="scene-companion scene-sakera">${img('sakera','Sakera menyambut petualangan belajarmu')}<figcaption class="od-field"><strong>Sakera</strong><span>Sahabat belajarmu</span></figcaption></figure>
  <div class="lin-welcome-card"><img class="lin-logo" src="assets/logo.png" alt="Logo KIRARA" width="165" height="127"><h1>Kisah dari Madura.<br><span class="primary-text">Petualangan untukmu.</span></h1>
  <form id="lin-form" class="od-stack gap-6" novalidate>
   <div class="field"><label for="lin-name">Nama panggilan kamu <span class="scene-required">(wajib diisi)</span></label><input id="lin-name" name="name" class="input" autocomplete="given-name" maxlength="40" placeholder="Contoh: Budi" value="${esc(lin.name)}" required minlength="2" aria-describedby="lin-name-hint lin-name-error"><p id="lin-name-hint" class="small muted">Isi minimal 2 huruf, lalu tekan Mulai Petualangan.</p><p id="lin-name-error" class="field-error" aria-live="polite"></p></div>
   <button class="btn btn-primary wide" type="button" data-action="lin-start"><span>Mulai Petualangan</span>${icon('arrow')}</button>
  </form></div>
  <figure class="scene-companion scene-marlena">${img('marlena','Marlena menyambut petualangan belajarmu')}<figcaption class="od-field"><strong>Marlena</strong><span>Sahabat membaca</span></figcaption></figure>
 </div></section>`;
}

/* ---------------- Tahap: Pilih Cerita ---------------- */
function pilihStage(){
 const s=story();
 return `<section class="lin-pilih"><div class="lin-pilih-wrap">
 ${pageHeading('Pilih ceritamu, mulai petualangan.',`Halo ${esc(lin.name)}, pilih bebas salah satu kisah rakyat Madura. Setiap cerita dibaca dalam 6 segmen pendek, ada kamus pop-up dan narasi suara.`,badge(lin.story?'Kisah terpilih · '+esc(s.title):STORIES.length+' kisah tersedia','terra','book'))}
 <div class="od-grid story-grid">${STORIES.map(x=>{const chosen=lin.story===x.id;return `<article class="card story-card ${chosen?'is-chosen':''}"><div class="story-media">${img(x.cardImage,x.title)}</div><div class="story-body"><div class="story-meta"><span>${icon('pin')}${esc(x.origin)}</span><span>${icon('clock')}${x.minutes} menit · 6 segmen</span></div><h2>${esc(x.title)}</h2><p><strong>${esc(x.subtitle)}.</strong> ${esc(STORY_DESC[x.id]||x.theme||'')}</p><div class="story-meta"><span class="story-reward">${icon('star')}+50 Poin Budaya</span></div>${button('lin-pilih-story',chosen?'Baca Ulang Kisah Ini':'Pilih Kisah Ini',chosen?'btn-secondary':'btn-primary','book',`data-id="${x.id}"`)}</div></article>`;}).join('')}</div>
 <div class="mt-6">${guide('sakera',lin.story?'Kamu sudah memilih. Tekan tombol untuk membaca ulang atau ganti kisah.':'Pilih cerita paling menarik menurutmu! Ketuk kata bergaris bawah saat membaca untuk melihat artinya di Kamus Pop-Up.')}</div>
 </div></section>`;
}

/* ---------------- Tahap: Baca Cerita (bersegmen) ---------------- */
function vocabEntry(storyObj,term){
 const key=Object.keys(storyObj.vocab||{}).find(k=>k.toLowerCase()===String(term).toLowerCase());
 return key?storyObj.vocab[key]:null;
}
function segmentHTML(storyObj,seg){
 const terms=[...new Set(seg.vocab||[])].sort((a,b)=>b.length-a.length).filter(t=>vocabEntry(storyObj,t));
 if(!terms.length)return `<p>${esc(seg.text)}</p>`;
 const re=new RegExp('('+terms.map(escapeRegExp).join('|')+')','gi');
 const parts=seg.text.split(re);
 const lower=new Set(terms.map(t=>t.toLowerCase()));
 return `<p>${parts.map(part=>{
   if(lower.has(part.toLowerCase()))return `<button type="button" class="vocab-word" data-action="vocab-open" data-term="${esc(part)}" aria-label="Lihat arti kata ${esc(part)}">${esc(part)}</button>`;
   return esc(part);
 }).join('')}</p>`;
}
function bacaStage(){
 const s=story(),seg=s.segments[lin.segIndex],total=s.segments.length,last=lin.segIndex===total-1;
 return `<section class="lin-baca"><div class="lin-baca-wrap">
 <div class="reader-layout">
  <aside>
   <figure class="reader-figure">${img(seg.image||s.readerImage,`Ilustrasi ${s.title} segmen ${lin.segIndex+1}: ${seg.title}`)}<figcaption><strong>${esc(s.title)}</strong> · ${esc(s.origin)}<span class="visual-note">Visual segmen ini: ${esc(seg.visual)}</span></figcaption></figure>
   <div class="card voice-card">
    <div class="od-row gap-4">${icon('sound')}<div class="od-field"><strong>Dengarkan cerita</strong><span class="small muted">Narasi suara segmen ini</span></div>
    <button type="button" class="audio-switch ${lin.audioOn?'is-on':''}" data-action="toggle-audio" aria-pressed="${lin.audioOn}" aria-label="Suara ${lin.audioOn?'aktif':'tidak aktif'}, ketuk untuk ${lin.audioOn?'mematikan':'menyalakan'}"><span class="switch-knob"></span><span class="switch-label">${lin.audioOn?'ON':'OFF'}</span></button></div>
    <button type="button" class="btn btn-primary wide voice-play" data-action="voice-toggle">${icon(speaking?'pause':'play')}<span class="js-voice-label">${speaking?'Berhenti Memutar':`Dengarkan Segmen ${lin.segIndex+1}`}</span></button>
    <p class="small muted">Tips: ketuk kata yang <strong>tebal bergaris bawah</strong> untuk membuka Kamus Pop-Up.</p>
   </div>
  </aside>
  <section class="card reader-copy" data-scroll-key="copy">
   <div class="od-cluster between">${badge(`${s.title} · Segmen ${lin.segIndex+1} dari ${total}`,'terra','book')}<span class="small muted od-row">${icon('clock')}±${s.minutes} menit untuk semua segmen</span></div>
   <div class="seg-dots" role="group" aria-label="Navigasi segmen">${s.segments.map((x,i)=>`<button type="button" class="seg-dot ${i===lin.segIndex?'current':''} ${i<lin.segReached?'done':''}" data-action="seg-goto" data-index="${i}" ${i>lin.segReached?'disabled':''} aria-label="Segmen ${i+1}: ${esc(x.title)}${i>lin.segReached?' (terkunci)':''}" ${i===lin.segIndex?'aria-current="step"':''}>${i<lin.segReached&&i!==lin.segIndex?icon('check'):i+1}</button>`).join('')}</div>
   <h1>${esc(seg.title)}</h1>
   <article class="seg-article">${segmentHTML(s,seg)}</article>
   ${guide('marlena','Baca pelan-pelan ya. Kalau ada kata yang belum kamu tahu artinya, ketuk kata bergaris bawahnya.')}
  </section>
 </div>
 <div class="lin-reader-footer">
  ${lin.segIndex>0?button('seg-prev','Segmen Sebelumnya','btn-secondary','back'):button('lin-back','Pilih Cerita','btn-secondary','back')}
  <div class="reading-progress">${progress(Math.round((lin.segIndex+1)/total*100),`Segmen ${lin.segIndex+1} dari ${total}`,last?'Terakhir':'Berlanjut')}</div>
  ${last?button('seg-finish','Selesai Membaca · Buka Kuis','btn-primary','quiz'):button('seg-next','Segmen Berikutnya','btn-primary','arrow')}
 </div>
 </div></section>`;
}

/* ---------------- Tahap: Mode Kuis ---------------- */
function modeStage(){
 const su=lin.setup,d=DIFFS[su.difficulty];
 return `<section class="lin-mode" data-scroll-key="section"><div class="lin-mode-wrap">
 ${pageHeading('Kuis Evaluasi Akhir',`${esc(lin.name)}, cerita sudah selesai dibaca. Kuis kini terbuka — pilih cara bermainmu, lalu atur tingkat kesulitan.`,badge('Kuis terbuka','green','circlecheck'))}
 <div class="mode-grid">${Object.entries(MODES).map(([id,m])=>`<button type="button" class="mode-card ${su.mode===id?'is-selected':''}" data-action="mode-select" data-id="${id}" aria-pressed="${su.mode===id}"><span class="mode-icon">${icon(m.icon)}</span><span class="od-field"><strong>${esc(m.label)}</strong><span>${esc(m.desc)}</span></span><span class="mode-check">${su.mode===id?icon('check'):''}</span></button>`).join('')}</div>
 <section class="lin-config" aria-label="Konfigurasi kuis">
  <div class="config-head"><h2>KONFIGURASI</h2><span class="config-head-icons">${icon('sound')}${icon('expand')}${icon('home')}</span></div>
  <p class="config-label">Mode Permainan</p>
  <div class="cfg-selected" aria-live="polite">${esc(MODES[su.mode].label)}</div>
  <p class="config-label">Tingkat Kesulitan</p>
  <div class="cfg-row">${Object.entries(DIFFS).map(([id,x])=>`<button type="button" class="cfg-btn ${su.difficulty===id?'is-selected':''}" data-action="diff-select" data-id="${id}" aria-pressed="${su.difficulty===id}">${esc(x.label)}</button>`).join('')}</div>
  <p class="config-note">${icon('timer')}<span>${esc(d.desc)}${su.mode==='bot'?' Robot menjawab '+Math.round(DIFFS[su.difficulty].botAcc*100)+'% tepat dan bergerak otomatis.':''}${su.mode==='race'?' Kedua tim menjawab bersamaan, 5 soal untuk tiap tim.':''} Jawaban benar = 100 poin + bonus kecepatan.</span></p>
  <button type="button" class="btn btn-primary cfg-start" data-action="quiz-start">${icon('play')}<span>Mulai Kuis · ${esc(MODES[su.mode].label)}</span></button>
 </section>
 <div class="lin-mode-footer">${button('lin-back','Kembali ke Cerita','btn-secondary stage-back','back')}${guide('sakera','Ingat-ingat lagi isi cerita tadi ya. Tidak apa-apa kalau keliru, yang penting berani mencoba!',true)}</div>
 </div></section>`;
}

/* ---------------- Kuis: mesin permainan ---------------- */
const totalRounds=run=>run.mode==='race'?5:10;
function qAt(run,actor){
 const qs=questions();
 if(run.mode==='race')return qs[actor==='biru'?run.order[run.pos]:run.order[run.pos+5]];
 return qs[run.order[run.pos]];
}
function prepareBot(run){
 const q=qAt(run,'player'),d=DIFFS[run.difficulty];
 let ans;if(Math.random()<d.botAcc)ans=q.correct;else{do{ans=Math.floor(Math.random()*4);}while(ans===q.correct);}
 const delay=+(d.botDelay[0]+Math.random()*(d.botDelay[1]-d.botDelay[0])).toFixed(1);
 run.bot={answer:ans,delay,correct:ans===q.correct};
}
function freshRun(){
 const run={mode:lin.setup.mode,difficulty:lin.setup.difficulty,seconds:DIFFS[lin.setup.difficulty].seconds,
  order:shuffle(questions().map((_,i)=>i)),pos:0,phase:'answer',scored:false,startedAt:Date.now(),
  answer:null,timedOut:false,used:0,score:0,correctCount:0,bot:null,botScore:0,botCorrect:0,
  answers:{biru:null,merah:null},outs:{biru:false,merah:false},usedBy:{biru:0,merah:0},scores:{biru:0,merah:0},corrects:{biru:0,merah:0}};
 if(run.mode==='bot')prepareBot(run);
 return run;
}
function startQuiz(){
 stopSpeak();stopQuizClock();
 lin.quizRun=freshRun();lin.lastResult=null;persist();
 goStage('kuis');
 toast('Kuis dimulai. Semangat, '+lin.name+'!');
}
function botPoints(run){return run.bot&&run.bot.correct?100+Math.max(0,Math.round((run.seconds-run.bot.delay)*2)):0;}
function ptsFor(run,ok,used){return ok?100+Math.max(0,Math.round((run.seconds-used)*2)):0;}
function finalizeRound(run){
 if(run.scored)return;run.scored=true;run.phase='reveal';
 if(run.mode==='race'){
  ['biru','merah'].forEach(actor=>{const q=qAt(run,actor),ok=run.answers[actor]===q.correct;run.scores[actor]+=ptsFor(run,ok,run.usedBy[actor]);if(ok)run.corrects[actor]++;});
 }else{
  const q=qAt(run,'player'),ok=run.answer===q.correct;
  run.score+=ptsFor(run,ok,run.used);if(ok)run.correctCount++;
  if(run.mode==='bot'){run.botScore+=botPoints(run);if(run.bot.correct)run.botCorrect++;}
 }
}
function buildResult(run){
 const base={mode:run.mode,difficulty:run.difficulty,storyId:lin.story,elapsed:Math.round((Date.now()-run.startedAt)/1000)};
 if(run.mode==='race'){
  const b=run.scores.biru,m=run.scores.merah;
  return {...base,teams:{biru:{score:b,correct:run.corrects.biru},merah:{score:m,correct:run.corrects.merah}},winner:b>m?'biru':m>b?'merah':'seri',total:5};
 }
 if(run.mode==='bot')return {...base,playerScore:run.score,botScore:run.botScore,correct:run.correctCount,botCorrect:run.botCorrect,total:10};
 return {...base,score:run.score,correct:run.correctCount,total:10};
}
function finishQuiz(){
 const run=lin.quizRun;if(!run)return;
 lin.lastResult=buildResult(run);lin.quizRun=null;stopQuizClock();persist();goStage('hasil');
}
function nextRound(){
 const run=lin.quizRun;if(!run||run.phase!=='reveal')return;
 if(run.pos>=totalRounds(run)-1){finishQuiz();return;}
 run.pos++;run.phase='answer';run.scored=false;run.answer=null;run.timedOut=false;run.used=0;
 run.answers={biru:null,merah:null};run.outs={biru:false,merah:false};run.usedBy={biru:0,merah:0};
 if(run.mode==='bot')prepareBot(run);
 quizDeadlines={};persist();render();
}

/* timer kuis */
let quizTimer=null,quizDeadlines={};
function stopQuizClock(){if(quizTimer)clearInterval(quizTimer);quizTimer=null;quizDeadlines={};}
function remainingFor(run,actor){const dl=quizDeadlines[actor];return dl?Math.max(0,(dl-Date.now())/1000):run.seconds;}
function tickQuiz(){
 const run=lin.quizRun;if(!run||run.phase!=='answer'||stage!=='kuis'){stopQuizClock();return;}
 const actors=run.mode==='race'?['biru','merah']:['player'];
 let changed=false;
 actors.forEach(actor=>{
  const answered=run.mode==='race'?run.answers[actor]!==null:run.answer!==null;
  const rem=remainingFor(run,actor);
  const num=$(`[data-timer-for="${actor}"]`),bar=$(`[data-timer-bar-for="${actor}"]`);
  if(num)num.textContent=String(Math.ceil(rem));
  if(bar){bar.style.width=(rem/run.seconds*100)+'%';bar.classList.toggle('is-low',rem<=5);}
  if(!answered&&rem<=0){
   changed=true;
   if(run.mode==='race'){run.answers[actor]=-1;run.outs[actor]=true;run.usedBy[actor]=run.seconds;}
   else{run.answer=-1;run.timedOut=true;run.used=run.seconds;}
  }
 });
 if(changed){
  const done=run.mode==='race'?['biru','merah'].every(a=>run.answers[a]!==null):run.answer!==null;
  if(done)finalizeRound(run);
  persist();render({quiet:true});
 }
}
function startQuizClock(){
 if(quizTimer)clearInterval(quizTimer);quizTimer=null;
 const run=lin.quizRun;if(stage!=='kuis'||!run||run.phase!=='answer')return;
 const actors=run.mode==='race'?['biru','merah']:['player'];
 actors.forEach(actor=>{
  const answered=run.mode==='race'?run.answers[actor]!==null:run.answer!==null;
  if(!answered&&!quizDeadlines[actor])quizDeadlines[actor]=Date.now()+run.seconds*1000;
 });
 quizTimer=setInterval(tickQuiz,100);
}
function answerQuiz(actor,index){
 const run=lin.quizRun;if(!run||run.phase!=='answer')return;
 const used=Math.min(run.seconds,Math.max(0,Math.round(run.seconds-remainingFor(run,actor))));
 if(run.mode==='race'){
  if(run.answers[actor]!==null)return;
  run.answers[actor]=index;run.usedBy[actor]=used;
  if(['biru','merah'].every(a=>run.answers[a]!==null))finalizeRound(run);
 }else{
  if(run.answer!==null)return;
  run.answer=index;run.used=used;finalizeRound(run);
 }
 persist();render({quiet:true});
}

/* ---------------- Kuis: tampilan ---------------- */
function timerHTML(actor,seconds){
 return `<div class="quiz-timer"><span class="timer-num">${icon('timer')}<strong data-timer-for="${actor}">${seconds}</strong><small>detik</small></span><div class="timer-track"><div class="timer-fill" data-timer-bar-for="${actor}" style="width:100%"></div></div></div>`;
}
function optionsHTML(q,actor,selected,revealed,locked){
 return `<div class="quiz-options ${actor==='biru'||actor==='merah'?'race-options':''}" role="group" aria-label="Pilihan jawaban">${q.options.map((a,i)=>`<button type="button" class="quiz-option ${selected===i?'selected':''} ${revealed?(i===q.correct?'correct':selected===i?'wrong':''):''}" data-action="quiz-answer" data-actor="${actor}" data-index="${i}" aria-pressed="${selected===i}" ${(revealed||locked||selected!==null)?'disabled':''}><span class="option-key">${'ABCD'[i]}</span><span class="od-fill">${esc(a)}</span>${revealed&&i===q.correct?icon('circlecheck'):revealed&&selected===i?icon('close'):''}</button>`).join('')}</div>`;
}
function singleKuisStage(){
 const run=lin.quizRun,q=qAt(run,'player'),revealed=run.phase==='reveal',isBot=run.mode==='bot';
 const correct=run.answer===q.correct;
 const versus=isBot?`<div class="card quiz-versus">
   <div class="versus-side"><span>KAMU</span><strong>${run.score}</strong><small>${run.correctCount} jawaban benar</small></div>
   <div class="versus-mid">VS</div>
   <div class="versus-side bot"><span>ROBOT</span><strong>${run.botScore}</strong><small>${revealed?`Menjawab “${esc(q.options[run.bot.answer])}” · ${run.bot.correct?'Benar':'Salah'} · ${run.bot.delay} detik · +${botPoints(run)} poin`:'Robot sedang berpikir…'}</small><div class="bot-bar ${revealed?'is-done':''}"><i style="width:${revealed?Math.min(100,run.bot.delay/run.seconds*100):0}%"></i></div></div>
  </div>`:'';
 const aside=isBot?'':`<aside class="quiz-guide card">${img('sakera','Sakera mendampingi kuis')}<div class="od-stack gap-4 wide"><h2>Kamu pasti bisa!</h2><p>Ingat kembali kisah ${esc(story().title)} yang baru kamu baca.</p>${progress(Math.round(run.pos/10*100),'Pertanyaan',(run.pos+1)+' dari 10')}<p class="quiz-live-score">${icon('star')} Skor sementara <strong>${run.score}</strong></p></div></aside>`;
 return `<section class="lin-kuis"><div class="quiz-wrap">
 ${versus}
 <div class="quiz-single-grid${isBot?' is-versus':''}">${aside}
  <section class="card quiz-main">
   <div class="od-cluster between">${badge(`${MODES[run.mode].label} · ${DIFFS[run.difficulty].label}`,'gold','quiz')}${timerHTML('player',run.seconds)}</div>
   <p class="small muted mt-4">Soal ${run.pos+1} dari 10 · ${esc(q.level)}</p>
   <h2 class="quiz-question">${esc(q.question)}</h2>
   ${optionsHTML(q,'player',run.answer,revealed,false)}
   <div class="mt-6" role="status">${revealed?notice((run.timedOut?'Waktu habis! ':correct?'Benar! +'+ptsFor(run,true,run.used)+' poin. ':'Belum tepat. Jawaban yang benar: '+esc(q.options[q.correct])+'. ')+`<strong>Pembahasan:</strong> ${esc(q.explanation)}`,correct?'success':'error',correct?'circlecheck':'info'):''}</div>
   <div class="quiz-actions">${button('lin-back','Sebelumnya','btn-secondary stage-back','back')}${revealed?button('quiz-next-round',run.pos>=9?'Lihat Hasil':'Soal Berikutnya','btn-primary','arrow'):''}</div>
  </section>
 </div></div></section>`;
}
function racePanel(run,actor,label,cls){
 const q=qAt(run,actor),selected=run.answers[actor],revealed=run.phase==='reveal',locked=selected!==null;
 const ok=selected===q.correct;
 return `<section class="card race-panel ${cls}" aria-label="Panel ${label}">
  <header class="race-head"><span class="race-team">${label}</span><strong class="race-score">${run.scores[actor]}</strong></header>
  ${revealed||locked?`<p class="race-locked">${icon('circlecheck')}<span>${locked?(run.outs[actor]?'Waktu habis':ok?'Terjawab benar':'Terjawab'):'Menunggu…'}</span></p>`:timerHTML(actor,run.seconds)}
  <p class="small muted">Soal tim · ${esc(q.level)}</p>
  <h2 class="race-question">${esc(q.question)}</h2>
  ${optionsHTML(q,actor,selected,revealed,locked)}
  ${revealed?`<p class="race-explain" role="status">${icon(ok?'circlecheck':'info')}<span><strong>${run.outs[actor]?'Waktu habis. ':ok?'Benar! ':''}Kunci: ${esc(q.options[q.correct])}.</strong> ${esc(q.explanation)}</span></p>`:''}
 </section>`;
}
function raceKuisStage(){
 const run=lin.quizRun,revealed=run.phase==='reveal';
 return `<section class="lin-kuis"><div class="quiz-wrap">
 <div class="race-scoreboard">
  <div class="race-chip biru"><span>TIM BIRU</span><strong>${run.scores.biru}</strong></div>
  <div class="race-round">BALAPAN ESTAFET<br><small>Ronde ${run.pos+1} dari 5 · ${DIFFS[run.difficulty].label}</small></div>
  <div class="race-chip merah"><span>TIM MERAH</span><strong>${run.scores.merah}</strong></div>
 </div>
 <div class="race-grid">${racePanel(run,'biru','TIM BIRU','is-biru')}${racePanel(run,'merah','TIM MERAH','is-merah')}</div>
 <div class="quiz-actions race-actions">${button('lin-back','Sebelumnya','btn-secondary stage-back','back')}${revealed?button('quiz-next-round',run.pos>=4?'Lihat Hasil':'Ronde Berikutnya','btn-primary','arrow'):''}</div>
 </div></section>`;
}
function kuisStage(){
 const run=lin.quizRun;
 if(!run)return modeStage();
 return run.mode==='race'?raceKuisStage():singleKuisStage();
}

/* ---------------- Tahap: Hasil ---------------- */
function hasilStage(){
 const r=lin.lastResult;
 if(!r)return modeStage();
 let headTitle,mainScore,mainLabel,stats,badgesList,guideText;
 const readBadge=`<div class="achievement">${icon('trophy')}<div class="od-field"><strong>Pembaca Tuntas</strong><span class="small">Selesai membaca 6 segmen · +50 poin</span></div></div>`;
 if(r.mode==='race'){
  const win=r.winner==='seri'?'Pertandingan Seri!':r.winner==='biru'?'Tim Biru Menang!':'Tim Merah Menang!';
  headTitle=win;mainScore=`${r.teams.biru.score} <small>—</small> ${r.teams.merah.score}`;mainLabel='Skor Tim Biru — Tim Merah';
  stats=`<div class="od-stat"><strong>${r.teams.biru.correct} / 5</strong><span class="muted small">Benar · Tim Biru</span></div><div class="od-stat"><strong>${r.teams.merah.correct} / 5</strong><span class="muted small">Benar · Tim Merah</span></div><div class="od-stat"><strong>${time(r.elapsed)}</strong><span class="muted small">Durasi balapan</span></div>`;
  badgesList=readBadge+`<div class="achievement">${icon('flag')}<div class="od-field"><strong>${r.winner==='seri'?'Dua Tim Hebat':(r.winner==='biru'?'Tim Biru Juara':'Tim Merah Juara')}</strong><span class="small">Lencana Balapan Estafet</span></div></div>`;
  guideText='Kerja sama tim memang kunci kemenangan. Cerita lain juga bisa dimainkan dengan cara yang sama!';
 }else if(r.mode==='bot'){
  const verdict=r.playerScore>r.botScore?'Kamu Menang Melawan Robot!':r.playerScore<r.botScore?'Robot Lebih Cepat Kali Ini':'Seri Melawan Robot!';
  headTitle=verdict;mainScore=`${r.playerScore} <small>—</small> ${r.botScore}`;mainLabel='Skor Kamu — Skor Robot';
  stats=`<div class="od-stat"><strong>${r.correct} / ${r.total}</strong><span class="muted small">Jawabanmu benar</span></div><div class="od-stat"><strong>${r.botCorrect} / ${r.total}</strong><span class="muted small">Jawaban robot benar</span></div><div class="od-stat"><strong>${time(r.elapsed)}</strong><span class="muted small">Durasi kuis</span></div>`;
  badgesList=readBadge+(r.playerScore>=r.botScore?`<div class="achievement">${icon('trophy')}<div class="od-field"><strong>Penakluk Robot</strong><span class="small">Lencana VS Robot</span></div></div>`:'');
  guideText=r.playerScore>=r.botScore?'Robot kalah cepat darimu. Hebat, Sobat Budaya!':'Jangan menyerah. Baca lagi kisahnya, lalu tantang robot sekali lagi!';
 }else{
  const perfect=r.correct===r.total;
  headTitle=perfect?'Hebat Sakaleh!':'Petualangan Selesai!';
  mainScore=String(r.score);mainLabel='Skor Kuis Individu';
  stats=`<div class="od-stat"><strong>${r.correct} dari ${r.total}</strong><span class="muted small">Jawaban benar</span></div><div class="od-stat"><strong>${DIFFS[r.difficulty].label}</strong><span class="muted small">Tingkat kesulitan</span></div><div class="od-stat"><strong>${time(r.elapsed)}</strong><span class="muted small">Durasi kuis</span></div>`;
  badgesList=readBadge+(perfect?`<div class="achievement">${icon('trophy')}<div class="od-field"><strong>Pembaca Cermat</strong><span class="small">Semua jawaban benar</span></div></div>`:'');
  guideText=perfect?'Kamu menyelesaikan petualangan dengan teliti. Terus kenali kekayaan budaya Madura!':'Tidak apa-apa belum sempurna. Baca kembali segmen ceritanya, lalu coba lagi dengan tenang.';
 }
 return `<section class="lin-hasil"><div class="od-stack gap-6 hasil-wrap">
 ${pageHeading('Hasil Petualangan',`Inilah hasil belajarmu, ${esc(lin.name||'Sobat Budaya')}, dari kisah ${esc(story().title)}.`)}
 <section class="card panel result-layout">
  <div class="result-guide">${img('sakera','Sakera menyemangati hasil belajarmu')}<h2>${esc(headTitle)}</h2><p class="muted">${esc(guideText)}</p></div>
  <div>
   <p class="muted">${esc(mainLabel)}</p><div class="result-score mt-4">${mainScore}</div>
   <div class="result-stats">${stats}</div>
   ${badgesList}
   <div class="points-breakdown">
    <div><span>Membaca tuntas (6 segmen)</span><strong>+50</strong></div>
    <div><span>Skor kuis ${esc(MODES[r.mode].label)}</span><strong>+${resultPoints(r).toLocaleString('id-ID')}</strong></div>
    <div class="points-total"><span>Total Poin Budaya</span><strong>${points().toLocaleString('id-ID')}</strong></div>
   </div>
   <div class="result-actions">${button('quiz-again','Main Lagi Mode Ini','btn-primary','refresh')}${button('lin-to-mode','Ganti Mode Kuis','btn-secondary','quiz')}${button('lin-to-pilih','Pilih Cerita Lain','btn-secondary','book')}</div>
  </div>
 </section></div></section>`;
}

/* ---------------- Render ---------------- */
const renders={welcome:welcomeStage,pilih:pilihStage,baca:bacaStage,mode:modeStage,kuis:kuisStage,hasil:hasilStage};
function render(opts={}){
 const quiet=!!opts.quiet;
 let focusKey=null;
 if(quiet){
  const a=document.activeElement;
  if(a?.dataset?.action)focusKey={action:a.dataset.action,id:a.dataset.id,index:a.dataset.index,actor:a.dataset.actor};
 }
 const memo={section:$('.lin-stage>section')?.scrollTop||0,copy:$('[data-scroll-key="copy"]')?.scrollTop||0};
 if(quizTimer)clearInterval(quizTimer);quizTimer=null;
 $('#lin-top').innerHTML=topBar();
 $('#stage').innerHTML=(renders[stage]||welcomeStage)();
 if(quiet){const sec=$('#stage').firstElementChild;if(sec)sec.style.animation='none';}
 document.title=`${(STAGES.find(s=>s[0]===stage)||[])[1]||''} · KIRARA Linear`;
 if(quiet){
  const sec=$('#stage').firstElementChild;if(sec)sec.scrollTop=memo.section;
  const copy=$('[data-scroll-key="copy"]');if(copy)copy.scrollTop=memo.copy;
 }
 if(stage==='kuis')startQuizClock();
 if(quiet&&focusKey){
  const sel=`[data-action="${focusKey.action}"]${focusKey.id?`[data-id="${focusKey.id}"]`:''}${focusKey.index!==undefined?`[data-index="${focusKey.index}"]`:''}${focusKey.actor?`[data-actor="${focusKey.actor}"]`:''}`;
  const el=$(sel);if(el&&!el.disabled){el.focus({preventScroll:true});return;}
 }
 if(!quiet)$('#stage').focus({preventScroll:true});
}
function goStage(next){
 stopSpeak();if(next!=='kuis')stopQuizClock();
 lin.stage=next;persist();stage=next;render();
 if(next==='baca')maybeSpeak();
}

/* ---------------- Aksi ---------------- */
function validName(input,error){const name=input.value.trim(),ok=name.length>=2;input.setAttribute('aria-invalid',String(!ok));error.textContent=ok?'':'Tulis nama panggilan dengan minimal 2 huruf.';return ok;}
function startAdventure(){
 const input=$('#lin-name'),error=$('#lin-name-error');
 if(!validName(input,error)){input.focus();return;}
 lin.name=input.value.trim();persist();
 goStage(lin.story?(lin.readDone?'mode':'baca'):'pilih');
 toast(`Selamat datang, ${lin.name}! Yuk, pilih kisah favoritmu.`);
}
document.addEventListener('submit',e=>{if(e.target.id==='lin-form'){e.preventDefault();startAdventure();}});
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.id==='lin-name'){e.preventDefault();startAdventure();}
 if(e.key==='Escape'&&$('#modal').open)closeModal();
});

document.addEventListener('click',e=>{
 const target=e.target.closest('[data-action]');if(!target||target.disabled)return;
 const action=target.dataset.action,id=target.dataset.id;
 switch(action){
  case 'lin-start':startAdventure();break;
  case 'lin-back':goStage(BACK_MAP[stage]||'welcome');break;
  case 'lin-home':goStage('welcome');toast('Kembali ke halaman awal. Progresmu tetap tersimpan di perangkat ini.');break;
  case 'toggle-audio':{
   lin.audioOn=!lin.audioOn;persist();
   if(!lin.audioOn)stopSpeak();
   render({quiet:true});
   toast(lin.audioOn?'Audio ON. Tekan tombol Dengarkan untuk memutar narasi.':'Audio OFF. Kamu bisa membaca dalam diam.');
   break;}
  case 'toggle-fullscreen':{
   try{
    if(document.fullscreenElement)document.exitFullscreen();
    else{const p=document.documentElement.requestFullscreen?.();if(p&&p.catch)p.catch(()=>toast('Layar penuh tidak tersedia di perangkat ini.'));}
   }catch(err){toast('Layar penuh tidak tersedia di perangkat ini.');}
   break;}
  case 'voice-toggle':if(speaking)stopSpeak();else{speakSegment();}break;
  case 'lin-pilih-story':{
   const changed=lin.story!==id;
   lin.story=id;lin.segIndex=0;lin.segReached=0;lin.readDone=false;lin.quizRun=null;lin.lastResult=null;if(changed)lin.setup=freshSetup();
   persist();goStage('baca');
   toast(`Kisah ${story().title} dipilih. Selamat membaca!`);
   break;}
  case 'seg-next':{
   stopSpeak();
   lin.segIndex=Math.min(story().segments.length-1,lin.segIndex+1);
   lin.segReached=Math.max(lin.segReached,lin.segIndex);persist();render();maybeSpeak();break;}
  case 'seg-prev':{
   stopSpeak();
   lin.segIndex=Math.max(0,lin.segIndex-1);persist();render();maybeSpeak();break;}
  case 'seg-goto':{
   const ix=Number(target.dataset.index);
   if(Number.isNaN(ix)||ix>lin.segReached||ix===lin.segIndex)break;
   stopSpeak();lin.segIndex=ix;persist();render();maybeSpeak();break;}
  case 'seg-finish':{
   lin.readDone=true;lin.segReached=story().segments.length-1;persist();
   goStage('mode');
   toast('Cerita selesai dibaca! Kuis evaluasi kini terbuka.');
   break;}
  case 'vocab-open':{
   const entry=vocabEntry(story(),target.dataset.term);
   if(!entry){toast('Arti kata ini belum tersedia di kamus.');break;}
   modal(entry.term.toLowerCase(),`<p class="vocab-modal-art">${esc(entry.arti)}</p><blockquote class="vocab-modal-example"><strong>Contoh kalimat:</strong> ${esc(entry.contoh)}</blockquote>`,button('close-modal','Mengerti','btn-primary','check'));
   break;}
  case 'mode-select':lin.setup.mode=id;persist();render({quiet:true});break;
  case 'diff-select':lin.setup.difficulty=id;persist();render({quiet:true});break;
  case 'quiz-start':startQuiz();break;
  case 'quiz-answer':answerQuiz(target.dataset.actor||'player',Number(target.dataset.index));break;
  case 'quiz-next-round':nextRound();break;
  case 'quiz-again':{
   if(lin.lastResult){lin.setup.mode=lin.lastResult.mode;lin.setup.difficulty=lin.lastResult.difficulty;}
   startQuiz();break;}
  case 'lin-to-mode':goStage('mode');break;
  case 'lin-to-pilih':goStage('pilih');break;
  case 'close-modal':closeModal();break;
  case 'help':modal('Bantuan KIRARA Linear','<p>Ikuti alurnya: pilih cerita, baca keenam segmennya (boleh dengarkan narasinya dan ketuk kata bergaris bawah untuk Kamus Pop-Up), lalu Kuis terbuka dengan 3 mode: Individu, VS Robot, dan Balapan Estafet dua tim. Gunakan tombol Sebelumnya dan Berikutnya untuk berpindah.</p>');break;
 }
});

if('speechSynthesis' in window){try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{};}catch(e){}}
render();
