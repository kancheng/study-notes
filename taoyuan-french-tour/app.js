'use strict';
const $=s=>document.querySelector(s);
let current='fr', sequence=0, toastTimer;
const allLangs=Object.keys(LANGS);
const ui={
 fr:{all:"Tout écouter",copy:"Copier le texte",stop:"Arrêter",speed:"Vitesse",map:"Voir sur la carte",source:"Source historique",photo:"Photo",listen:"Écouter",copyOne:"Copier",hint:"Écoutez chaque phrase et répétez-la.",copied:"Texte copié."},
 ja:{all:"すべて再生",copy:"文章をコピー",stop:"停止",speed:"速度",map:"地図で見る",source:"歴史資料",photo:"写真",listen:"再生",copyOne:"コピー",hint:"一文ずつ聞いて、声に出して練習しましょう。",copied:"コピーしました。"},
 de:{all:"Alles anhören",copy:"Text kopieren",stop:"Stopp",speed:"Tempo",map:"Karte öffnen",source:"Historische Quelle",photo:"Foto",listen:"Anhören",copyOne:"Kopieren",hint:"Höre jeden Satz an und sprich ihn nach.",copied:"Text kopiert."},
 zh:{all:"全部朗讀",copy:"複製全文",stop:"停止",speed:"語速",map:"查看地圖",source:"歷史資料",photo:"照片",listen:"朗讀",copyOne:"複製",hint:"逐句聆聽、開口跟讀。",copied:"已複製文字。"},
 en:{all:"Play all",copy:"Copy text",stop:"Stop",speed:"Speed",map:"View on map",source:"Historical source",photo:"Photo",listen:"Listen",copyOne:"Copy",hint:"Listen to each sentence and repeat it aloud.",copied:"Text copied."}
};
const activeLang=()=>current==='all'?'fr':current;
const message=s=>{const t=$('#toast');t.textContent=s;t.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('visible'),2500)};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(action,label,section,ri='',lang='')=>`<button class="iconbtn" data-action="${action}" data-section="${section}" data-row="${ri}" data-lang="${lang}" title="${esc(label)}" aria-label="${esc(label)}">${action==='speak'?'▶':'▱'}</button>`;
function render(){
 const l=activeLang(),u=ui[l],langs=current==='all'?allLangs:[l];
 document.documentElement.lang=l==='zh'?'zh-Hant':l;
 $('#title').textContent=titles[l];$('#subtitle').textContent=subtitles[l];
 $('#languages').innerHTML=[...allLangs,'all'].map(k=>`<button type="button" data-language="${k}" aria-pressed="${current===k}">${k==='all'?'Toutes · 全部':LANGS[k].name}</button>`).join('');
 $('#jump').innerHTML=sections.filter(s=>s.image).map(s=>`<a href="#${s.id}">${esc(s.title[l])} ↗</a>`).join('');
 $('#playAll').textContent='▶　'+u.all;$('#stop').textContent='■ '+u.stop;$('#copyAll').textContent='▱ '+u.copy;$('.speed').firstChild.textContent=u.speed+' ';
 $('#notice').textContent=current==='all'?'Écoutez chaque langue séparément. La lecture complète est en français.':u.hint;
 $('#lesson').innerHTML=sections.map(s=>`<article class="lesson-card" id="${s.id}">
 <div class="section-header"><h2>${esc(s.title[l])}</h2><div class="section-actions"><button data-action="sectionPlay" data-section="${s.id}">▶ ${u.listen}</button><button data-action="sectionCopy" data-section="${s.id}">▱ ${u.copyOne}</button></div></div>
 ${s.image?`<div class="location-grid"><figure><img src="${s.image}" alt="${esc(s.place)}" loading="lazy"><figcaption>${u.photo} : <a href="${s.photoUrl}" target="_blank" rel="noopener">${esc(s.credit)}</a></figcaption></figure><div><p class="place">${esc(s.place)}</p><p class="address">${esc(s.address)}</p><div class="place-links"><a href="${s.map}" target="_blank" rel="noopener">↗ ${u.map}</a><a href="${s.source}" target="_blank" rel="noopener">↗ ${u.source}</a></div></div></div>`:''}
 <div class="sentences">${s.rows.map((r,i)=>`<div class="sentence"><span class="num">${String(i+1).padStart(2,'0')}</span><div>${langs.map(k=>`<div class="translation" id="t-${s.id}-${i}-${k}"><div>${current==='all'?`<span class="lang-label">${LANGS[k].name}</span>`:''}<p class="phrase" lang="${k==='zh'?'zh-Hant':k}">${esc(rowText(r,k))}</p>${k==='ja'?`<p class="kana" lang="ja">${esc(r[2])}</p><p class="romaji">${esc(r[3])}</p>`:''}</div><div class="row-actions">${btn('speak',u.listen+' · '+LANGS[k].name,s.id,i,k)}${btn('copy',u.copyOne+' · '+LANGS[k].name,s.id,i,k)}</div></div>`).join('')}</div></div>`).join('')}</div></article>`).join('');
}
function stop(){
 sequence++; if('speechSynthesis' in window) speechSynthesis.cancel();
 document.querySelectorAll('.playing').forEach(el=>el.classList.remove('playing'));
}
function makeQueue(secs,lang){return secs.flatMap(s=>s.rows.map((r,i)=>({text:rowText(r,lang),lang,id:`t-${s.id}-${i}-${lang}`})));}
function play(queue){
 stop();const token=sequence;
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){message('La synthèse vocale n’est pas disponible / Speech unavailable.');return;}
 function next(i){
  if(token!==sequence||i>=queue.length)return;
  const q=queue[i],voiceCode=LANGS[q.lang].voice,voices=speechSynthesis.getVoices();
  const voice=voices.find(v=>v.lang.replace('_','-').toLowerCase()===voiceCode.toLowerCase())||voices.find(v=>v.lang.slice(0,2).toLowerCase()===voiceCode.slice(0,2));
  if(voices.length&&!voice){message('Voix indisponible · '+LANGS[q.lang].name+' / Install a voice for this language.');return;}
  const u=new SpeechSynthesisUtterance(q.text);u.lang=voiceCode;if(voice)u.voice=voice;u.rate=Number($('#speed').value);
  const el=document.getElementById(q.id);u.onstart=()=>{if(token===sequence)el?.classList.add('playing')};
  u.onend=()=>{el?.classList.remove('playing');if(token===sequence)next(i+1)};
  u.onerror=e=>{el?.classList.remove('playing');if(token===sequence&&e.error!=='canceled'&&e.error!=='interrupted')message('Lecture indisponible · '+LANGS[q.lang].name+' / Check browser voices.')};
  speechSynthesis.speak(u);
 }
 next(0);
}
function singleText(r,l){return l==='ja'?[r[1],r[2],r[3]].join('\n'):rowText(r,l);}
function fullText(secs){
 if(current!=='all')return secs.map(s=>s.rows.map(r=>singleText(r,current)).join('\n')).join('\n\n');
 return secs.map(s=>s.rows.map(r=>allLangs.map(l=>LANGS[l].name+': '+singleText(r,l)).join('\n')).join('\n\n')).join('\n\n────────\n\n');
}
async function copy(str){
 try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(str);}
 catch{const t=document.createElement('textarea');t.value=str;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();if(!ok){message('Copie indisponible / Copy unavailable.');return;}}
 message(ui[activeLang()].copied);
}
$('#languages').addEventListener('click',e=>{const b=e.target.closest('button[data-language]');if(!b)return;stop();current=b.dataset.language;render();});
$('#lesson').addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b)return;const s=sections.find(x=>x.id===b.dataset.section);const a=b.dataset.action;
 if(a==='sectionPlay')play(makeQueue([s],activeLang()));
 if(a==='sectionCopy')copy(fullText([s]));
 if(a==='speak')play([{lang:b.dataset.lang,text:rowText(s.rows[Number(b.dataset.row)],b.dataset.lang),id:`t-${s.id}-${b.dataset.row}-${b.dataset.lang}`}]);
 if(a==='copy')copy(singleText(s.rows[Number(b.dataset.row)],b.dataset.lang));
});
$('#playAll').addEventListener('click',()=>play(makeQueue(sections,activeLang())));
$('#stop').addEventListener('click',stop);$('#copyAll').addEventListener('click',()=>copy(fullText(sections)));
let theme='light';try{theme=localStorage.getItem('taoyuan-theme')||'light'}catch{}
function applyTheme(){document.documentElement.dataset.theme=theme;$('#themeLabel').textContent=theme==='dark'?'Clair':'Sombre';$('#theme').setAttribute('aria-label',theme==='dark'?'Mode clair':'Mode sombre');$('#theme').firstElementChild.textContent=theme==='dark'?'☀':'☾';try{localStorage.setItem('taoyuan-theme',theme)}catch{}}
$('#theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';applyTheme();});
window.addEventListener('scroll',()=>{$('#toTop').hidden=window.scrollY<300},{passive:true});
$('#toTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
window.addEventListener('pagehide',stop);
if('speechSynthesis' in window) speechSynthesis.getVoices();
applyTheme();render();
