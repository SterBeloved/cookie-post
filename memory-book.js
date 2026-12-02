(() => {
const home=document.querySelector('#home .home-art');if(!home)return;
const css=document.createElement('style');
css.textContent='#memory-launch{position:absolute;z-index:6;bottom:4%;left:50%;transform:translateX(-50%);background:#fff5e4;color:#624a39;border:1px solid #96795f;border-radius:4px;padding:10px 22px;font:italic 18px Georgia,serif;cursor:pointer;white-space:nowrap}#memory-book{width:min(920px,94vw);max-width:none;max-height:92dvh;box-sizing:border-box;padding:8px;border:0;border-radius:8px;background:#896d56;color:#554737;box-shadow:0 20px 60px #33251d66;overflow:auto;font:16px/1.5 Georgia,serif}#memory-book::backdrop{background:#392c2377;backdrop-filter:blur(3px)}#memory-book *{box-sizing:border-box}#memory-book .mb-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;color:#fff4df}#memory-book .mb-bar strong{font:italic 20px Georgia,serif}#memory-book .mb-spread{display:grid;grid-template-columns:1fr 1fr;min-height:460px;background:#fcf5e6;position:relative;border-radius:4px}#memory-book .mb-spread:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent 47%,#8a79512b 50%,#fff8 51%,transparent 54%)}#memory-book .mb-leaf{padding:30px 36px;min-width:0}#memory-book .mb-leaf+.mb-leaf{border-left:1px solid #d6c8ae}#memory-book h2{font:normal 35px/1.15 Georgia,serif;margin:24px 0 14px;color:#594532}#memory-book p{margin:12px 0;overflow-wrap:anywhere}#memory-book .mb-kicker{font:11px Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;border-bottom:1px solid #d6c8ae;padding-bottom:12px;color:#82725e}#memory-book label{display:block;margin:12px 0 4px;font:14px Georgia,serif}#memory-book input,#memory-book textarea{width:100%;padding:9px;border:1px solid #cbbda2;border-radius:3px;background:#fffaf0;color:#4c4234;font:15px/1.5 Georgia,serif;resize:vertical}#memory-book button{font:14px Georgia,serif;border:1px solid #c0a98a;border-radius:3px;padding:9px 13px;background:#fff8e9;color:#594638;cursor:pointer}#memory-book button:disabled{opacity:.45;cursor:default}#memory-book .mb-note{font:12px/1.6 Arial,sans-serif;color:#766b58}#memory-book .mb-motifs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}#memory-book .mb-motif{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-width:0}#memory-book .mb-motif img{width:52px;height:52px;object-fit:contain}#memory-book .mb-motif[aria-pressed=true]{background:#e4ead6;border-color:#70815a}#memory-book .mb-turn{animation:mb-turn .3s ease-out}@keyframes mb-turn{from{opacity:.45;transform:perspective(1400px) rotateY(-3deg)}to{opacity:1;transform:none}}@media(max-width:650px){#memory-book .mb-spread{grid-template-columns:1fr}#memory-book .mb-spread:after{display:none}#memory-book .mb-leaf{padding:20px}#memory-book .mb-leaf+.mb-leaf{border-left:0;border-top:1px solid #d6c8ae}#memory-book h2{font-size:28px}#memory-launch{font-size:14px}}@media(prefers-reduced-motion:reduce){#memory-book .mb-turn{animation:none}}';
document.head.append(css);
const launch=document.createElement('button');launch.id='memory-launch';launch.type='button';launch.textContent='✧ Memory Creation';home.append(launch);
const dialog=document.createElement('dialog');dialog.id='memory-book';dialog.setAttribute('aria-label','Memory Creation notebook');
dialog.innerHTML='<header class="mb-bar"><strong>Cookie Post · Memory Book</strong><span style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><small id="mb-save-status" role="status" aria-live="polite"></small><button id="mb-new" type="button">New Book</button><button id="mb-close" type="button" aria-label="Close notebook">×</button></span></header><div id="mb-spread" class="mb-spread"></div><footer class="mb-bar"><button id="mb-prev" type="button">‹ Previous</button><span id="mb-position" aria-live="polite"></span><button id="mb-next" type="button">Next ›</button></footer>';
document.body.append(dialog);
const el=id=>document.getElementById(id);
const draft={recipient:'',occasion:'',memory:'',wish:'',keep:'',change:'',motif:''};
let page=0,pending='',activeBrief=null;
let details=[],clarification='',confirmed=false,sourceMemory='';
const events=[];
const STORAGE_KEY='cookie-post-memory-book-v1';
const ARCHIVE='cookie-post-memory-drafts-v2', OWNER='cookie-post-studio-owner-v2', FREE='cookie-post-free-workspace-v2', RESUME='cookie-post-memory-resume-v2';
const editorKeys=['cookie-post-draft-v1','cookie-post-extras-v1','cookie-post-journey-v11','cookie-post-poetry-v12'];
const studioPages=['dough','shape','decorate','bake','package','send'];
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);
let bookId='',studioOwner='',switching=false,archive={},resumeRequest=null;
try{archive=JSON.parse(localStorage.getItem(ARCHIVE)||'{}')||{};studioOwner=localStorage.getItem(OWNER)||'';resumeRequest=JSON.parse(sessionStorage.getItem(RESUME)||'null');sessionStorage.removeItem(RESUME);}catch(e){archive={};}
function writeArchive(next){try{localStorage.setItem(ARCHIVE,JSON.stringify(next));archive=next;return true;}catch(e){el('mb-save-status').textContent='Not saved · storage unavailable or full';return false;}}
function editorSnapshot(){const out={};for(const k of editorKeys)out[k]=localStorage.getItem(k);return out;}
function applyEditor(s){for(const k of editorKeys){if(typeof s?.[k]==='string')localStorage.setItem(k,s[k]);else localStorage.removeItem(k);}}
function saveStudio(){
 if(switching||!studioOwner||!archive[studioOwner])return true;
 try{if(typeof save==='function')save();const entry=archive[studioOwner];const stage=studioPages.includes(state.page)?state.page:entry.stage||'dough';const next={...archive,[studioOwner]:{...entry,editor:editorSnapshot(),stage,updatedAt:new Date().toISOString()}};return writeArchive(next);}catch(e){return false;}
}
function switchStudio(target,stage){
 if(switching)return;
 let backup,oldFree,oldOwner;
 try{
 if(!saveStudio())throw Error('Could not save the current creation.');
 backup=editorSnapshot();oldFree=localStorage.getItem(FREE);oldOwner=localStorage.getItem(OWNER);
 if(!studioOwner&&target){localStorage.setItem(FREE,JSON.stringify(backup));}
 const next=target?(archive[target]?.editor||{}):JSON.parse(localStorage.getItem(FREE)||'{}');
 applyEditor(next);
 if(target)localStorage.setItem(OWNER,target);else localStorage.removeItem(OWNER);
 sessionStorage.setItem(RESUME,JSON.stringify({id:target||'',stage}));
 switching=true;location.reload();
 }catch(e){
 try{if(backup)applyEditor(backup);if(oldFree===null)localStorage.removeItem(FREE);else if(oldFree!==undefined)localStorage.setItem(FREE,oldFree);if(oldOwner===null)localStorage.removeItem(OWNER);else if(oldOwner!==undefined)localStorage.setItem(OWNER,oldOwner);sessionStorage.removeItem(RESUME);}catch{}
 toast('Could not switch creation. Check browser storage.');
 }
}
function resetBook(){Object.keys(draft).forEach(k=>draft[k]='');bookId=uid();page=0;details=[];clarification='';confirmed=false;sourceMemory='';pending='';activeBrief=null;events.length=0;}

let storageFailed=false;
function snapshot(){return {version:1,id:bookId,draft:{...draft},page,details:details.map(d=>({...d})),clarification,confirmed,sourceMemory,events:events.slice(-300),savedAt:new Date().toISOString()};}
function persist(){
 try{
   if(switching)return true;
   if(!bookId)bookId=uid();
   if(!Object.entries(draft).some(([key,value])=>key!=='motif'&&value.trim())&&!details.length){localStorage.removeItem(STORAGE_KEY);el('mb-save-status').textContent='New book';storageFailed=false;return true;}
   const snap=snapshot();const prior=archive[bookId]||{};if(!writeArchive({...archive,[bookId]:{...prior,id:bookId,book:snap,updatedAt:snap.savedAt}}))throw Error('Archive full');localStorage.setItem(STORAGE_KEY,JSON.stringify(snap));
   storageFailed=false;el('mb-save-status').textContent='Saved on this device';return true;
 }catch(e){storageFailed=true;el('mb-save-status').textContent='Not saved · storage unavailable';return false;}
}
function restore(selected){
 try{
 const raw=selected?JSON.stringify(archive[selected]?.book||null):localStorage.getItem(STORAGE_KEY);if(!raw)return false;
 const data=JSON.parse(raw);if(!data||data.version!==1||!data.draft||typeof data.draft!=='object')return false;
 bookId=typeof data.id==='string'&&data.id?data.id:uid();events.length=0;Object.keys(draft).forEach(k=>draft[k]='');
 for(const key of Object.keys(draft))if(typeof data.draft[key]==='string')draft[key]=data.draft[key].slice(0,1200);
 details=Array.isArray(data.details)?data.details.filter(d=>d&&typeof d.id==='string'&&typeof d.text==='string').slice(0,100).map(d=>({id:d.id.slice(0,150),text:d.text.slice(0,1200),locked:d.locked===true})):[];
 clarification=['faithful','transform','defer'].includes(data.clarification)?data.clarification:'';
 sourceMemory=typeof data.sourceMemory==='string'?data.sourceMemory:'';
 confirmed=data.confirmed===true&&sourceMemory===draft.memory;
 page=Number.isInteger(data.page)?Math.max(0,Math.min(2,data.page)):0;
 if(!draft.memory.trim())page=0;else if(page===2&&!confirmed)page=1;
 if(Array.isArray(data.events))events.push(...data.events.filter(e=>e&&typeof e.type==='string').slice(-300));
 el('mb-save-status').textContent='Previous book restored';return true;
 }catch(e){el('mb-save-status').textContent='Could not restore saved book';return false;}
}
function record(type,data={}){events.push({type,at:new Date().toISOString(),...data});if(events.length>300)events.shift();persist();}
function newBook(){if(!persist())return;resetBook();persist();render();}
if(restore(resumeRequest?.id||undefined))persist();
function prepare(){
 if(sourceMemory===draft.memory)return;
 sourceMemory=draft.memory;details=[];clarification='';confirmed=false;
 const parts=draft.memory.split(/[。！？；\n]+|[.!?;]+(?:\s+|$)/).map(s=>s.trim()).filter(Boolean).slice(0,12);
 details=parts.map((text,i)=>({id:'memory-'+i,text,locked:false}));
 record('brief_prepared',{candidateCount:details.length});
}
function question(){
 const m=draft.memory;
 if(/(?:never|did not|didn't|not|没有|沒|未|不曾|一直不).{0,25}(?:bloom|flower|开花|開花)/i.test(m))return {id:'bloom',prompt:'Should the plant remain without flowers, or bloom this time?',options:[['faithful','Keep it without flowers'],['transform','Let it bloom this time'],['defer','Decide later']]};
 return {id:'representation',prompt:'How should your memory be represented?',options:[['faithful','Keep the details as I remember them'],['transform','Allow symbolic reinterpretation'],['defer','Decide later']]};
}
function brief(){
 return {schemaVersion:1,method:'local-rule-prototype',recipient:draft.recipient,occasion:draft.occasion,originalMemory:draft.memory,intendedMessage:draft.wish,requiredNotes:draft.keep,flexibleNotes:draft.change,details:details.map(d=>({...d})),clarification:{questionId:question().id,answer:clarification||'defer'},confirmed,selectedMotif:draft.motif||null};
}
function downloadBrief(){
 const linked=activeBrief&&studioOwner&&archive[studioOwner]?.book;const payload={brief:activeBrief||brief(),events:linked?linked.events||[]:events.slice()};
 const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='cookie-post-memory-brief.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function renderDetails(){
 const list=el('mb-details');if(!list)return;list.replaceChildren();
 details.forEach((d,i)=>{
 const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:8px;margin:7px 0';
 const input=document.createElement('input');input.value=d.text;input.maxLength=1200;input.setAttribute('aria-label','Memory detail '+(i+1));input.readOnly=d.locked;
 input.oninput=()=>{d.text=input.value.slice(0,1200);confirmed=false;draft.motif='';el('mb-next').disabled=blocked();persist();};
 const lock=document.createElement('button');lock.type='button';lock.textContent=d.locked?'Locked':'Lock';lock.setAttribute('aria-pressed',String(d.locked));lock.setAttribute('aria-label',(d.locked?'Unlock':'Lock')+' detail '+(i+1));lock.onclick=()=>{if(!d.text.trim())return;d.locked=!d.locked;confirmed=false;draft.motif='';record('detail_lock',{id:d.id,locked:d.locked});renderDetails();el('mb-next').disabled=blocked();};
 const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.disabled=d.locked;remove.setAttribute('aria-label','Remove detail '+(i+1));remove.onclick=()=>{details.splice(i,1);confirmed=false;draft.motif='';record('detail_removed',{id:d.id});renderDetails();el('mb-next').disabled=blocked();};row.append(input,lock,remove);list.append(row);
 });
}
function renderQuestion(){
 const host=el('mb-question');if(!host)return;host.replaceChildren();
 const q=question(), p=document.createElement('p');p.textContent=q.prompt;host.append(p);
 q.options.forEach(([value,label])=>{const b=document.createElement('button');b.type='button';b.style.cssText='display:block;width:100%;text-align:left;margin:5px 0';b.textContent=label;b.setAttribute('aria-pressed',String(clarification===value));if(clarification===value)b.style.background='#e4ead6';b.onclick=()=>{clarification=value;confirmed=false;draft.motif='';record('clarification',{questionId:q.id,answer:value});renderQuestion();};host.append(b);});
}

const catalog=typeof stampCatalog!=='undefined'?stampCatalog:[];
const chapters=['A Little Memory','What Matters to You','Symbols & Wishes'];
const rules={fu:/bless|luck|fortune|平安|祝福|好运|好運/i,rabbit:/moon|mid.autumn|reunion|月|中秋|团圆|團圓/i,peach:/longevity|health|long life|健康|长寿|長壽/i,fish:/abundance|prosper|富足|有余|有餘/i,lotus:/lotus|莲|蓮|荷花/i,floral:/flower|bloom|plant|花|植物/i,gourd:/fortune|bless|福禄|福祿/i,double:/wedding|marriage|婚|囍/i};
const field=(id,label,multi=false)=>'<label for="mb-'+id+'">'+label+'</label><'+(multi?'textarea':'input')+' id="mb-'+id+'" '+(multi?'rows="3"':'type="text"')+' maxlength="1200">'+(multi?'</textarea>':'');
const blocked=()=>page===0?!draft.memory.trim():page===1?!draft.keep.trim()&&!draft.wish.trim()&&!details.some(d=>d.locked&&d.text.trim()):false;
function bind(id){const n=el('mb-'+id);if(!n)return;n.value=draft[id];n.oninput=()=>{draft[id]=n.value;confirmed=false;draft.motif='';el('mb-next').disabled=blocked();persist();};}
function render(){
const spread=el('mb-spread');let l='',r='';
if(page===0){
l='<div class="mb-kicker">Chapter I · A little memory</div><h2>Every gift has a story.</h2><p>Think of someone you would like to send a little sweetness to.</p>'+field('recipient','Who is it for? (optional)')+field('occasion','What is the occasion? (optional)');
r='<div class="mb-kicker">Your story</div>'+field('memory','Tell us a memory you share.',true)+field('wish','What would you like them to feel or know?',true)+'<p class="mb-note">Your notes are saved in this browser on this device. Nothing is sent to an AI service. Use My Cookie Box to manage your saved books. Anyone using this browser profile may access them.</p>';
}else if(page===1){
prepare();
l='<div class="mb-kicker">Chapter II · Your intention</div><h2>What matters to you?</h2><p>Read your memory again and decide what should remain recognisable in the design.</p><p id="mb-recap"></p><p class="mb-note">Prototype: editable sentence candidates and rule-based clarification, not AI-extracted findings.</p><div id="mb-question"></div>';
r='<div class="mb-kicker">Your design brief</div>'+field('wish','Intended message',true)+field('keep','Details to preserve',true)+field('change','Details you are happy to change (optional)',true)+'<p class="mb-note">Confirm this brief before continuing. You can return and edit it.</p><label>Memory details · lock what must remain</label><div id="mb-details"></div><button id="mb-add" type="button">+ Add detail</button><p class="mb-note">Locked text cannot be edited or deleted until unlocked. Visual enforcement is not yet available.</p>';
}else{
l='<div class="mb-kicker">Chapter III · Symbols &amp; wishes</div><h2>A symbol for your story.</h2><p>Choose an existing traditional stamp, or continue without one.</p><p id="mb-recap"></p><p class="mb-note">Prototype: local keyword matching, not AI semantic search. Cultural descriptions are from the existing catalogue and have not yet been source verified.</p><p id="mb-detail" aria-live="polite"></p>';
r='<div class="mb-kicker">The stamp collection</div><div class="mb-motifs" id="mb-motifs"></div><button id="mb-none" type="button">Continue without a stamp</button><button id="mb-export" type="button" style="margin-top:10px">Export brief &amp; session log (JSON)</button><p class="mb-note">Optional local export. Includes your personal notes; share only if you choose. Multiple books are saved on this device.</p>';
}
spread.innerHTML='<section class="mb-leaf">'+l+'</section><section class="mb-leaf">'+r+'</section>';
['recipient','occasion','memory','wish','keep','change'].forEach(bind);
if(el('mb-recap'))el('mb-recap').textContent=page===1?draft.memory:[draft.wish,draft.keep].filter(Boolean).join(' · ');
if(page===1){renderDetails();renderQuestion();el('mb-add').onclick=()=>{if(details.length>=100)return;details.push({id:'custom-'+Date.now()+'-'+Math.random().toString(36).slice(2,9),text:'',locked:false});confirmed=false;draft.motif='';record('detail_added');renderDetails();};}
if(page===2){
el('mb-export').onclick=()=>{const previousBrief=activeBrief;activeBrief=null;downloadBrief();activeBrief=previousBrief;};
const q=[draft.wish,draft.keep,draft.occasion,...details.filter(d=>d.locked).map(d=>d.text)].join(' ');
const choose=id=>{draft.motif=id;el('mb-motifs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.motif===id)));const m=catalog.find(x=>x.id===id);el('mb-detail').textContent=m?m.meaning+(rules[id]?.test(q)?' · Keyword match in your brief.':' · Selected manually.'):'No stamp selected.';};
catalog.slice().sort((a,b)=>Number(!!rules[b.id]?.test(q))-Number(!!rules[a.id]?.test(q))).forEach(m=>{const b=document.createElement('button');b.type='button';b.className='mb-motif';b.dataset.motif=m.id;b.setAttribute('aria-pressed','false');const img=document.createElement('img');img.src='assets/stamps/'+m.id+'.png';img.alt='';const s=document.createElement('span');s.textContent=m.name;b.append(img,s);if(rules[m.id]?.test(q)){const small=document.createElement('small');small.textContent='Keyword match';b.append(small);}b.onclick=()=>{choose(m.id);record('motif_selected',{id:m.id});};el('mb-motifs').append(b);});
el('mb-none').onclick=()=>{choose('');record('motif_skipped');};choose(draft.motif);
}
el('mb-position').textContent=(page+1)+' / 3 · '+chapters[page];el('mb-prev').disabled=page===0;el('mb-next').disabled=blocked();el('mb-next').textContent=page===2?'Enter Studio ›':page===1?'Confirm & Continue ›':'Next ›';spread.classList.remove('mb-turn');void spread.offsetWidth;spread.classList.add('mb-turn');
}
launch.onclick=()=>{render();dialog.showModal();};el('mb-new').onclick=newBook;el('mb-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{persist();if(state.page==='collection')renderDrafts();});window.addEventListener('pagehide',()=>{if(!storageFailed&&dialog.open)persist();});
el('mb-prev').onclick=()=>{if(page>0){page--;render();persist();}};
el('mb-next').onclick=()=>{if(blocked())return;if(page<2){if(page===1){confirmed=true;record('brief_confirmed',{lockedCount:details.filter(d=>d.locked).length,clarification:clarification||'defer'});}page++;render();persist();return;}if(!confirmed){page=1;render();return;}record('enter_studio',{motif:draft.motif||null});if(!persist())return;if(studioOwner!==bookId){switchStudio(bookId,archive[bookId]?.stage||'dough');return;}activeBrief=brief();pending=archive[bookId]?.editor?'' :draft.motif;dialog.close();show(archive[bookId]?.stage||'dough');};
const briefButton=document.createElement('button');briefButton.type='button';briefButton.textContent='Memory Brief';briefButton.className='outline-button';briefButton.hidden=true;briefButton.style.cssText='position:fixed;bottom:16px;right:16px;z-index:40;background:#fff5e4;';document.body.append(briefButton);
const review=document.createElement('dialog');review.style.cssText='max-width:min(540px,92vw);max-height:85vh;overflow:auto;padding:24px;background:#fcf5e6;color:#554737;border:1px solid #896d56;border-radius:8px';review.setAttribute('aria-label','Confirmed memory brief');document.body.append(review);
briefButton.onclick=()=>{if(!activeBrief)return;review.replaceChildren();const h=document.createElement('h2');h.textContent='Your confirmed memory brief';review.append(h);const p=document.createElement('p');p.textContent=activeBrief.intendedMessage||activeBrief.originalMemory;review.append(p);const ul=document.createElement('ul');activeBrief.details.filter(d=>d.locked).forEach(d=>{const li=document.createElement('li');li.textContent=d.text;ul.append(li);});review.append(ul);const note=document.createElement('p');note.textContent='Locked details are reminders during manual creation; they do not yet constrain image generation.';review.append(note);const exp=document.createElement('button');exp.textContent='Export JSON';exp.onclick=downloadBrief;const close=document.createElement('button');close.textContent='Close';close.onclick=()=>review.close();review.append(exp,close);review.showModal();};
const originalShow=show;
show=function(next){if(studioPages.includes(state.page)&&!studioPages.includes(next))saveStudio();const result=originalShow.apply(this,arguments);if(next==='home'||next==='entry'){pending='';activeBrief=null;}if(studioPages.includes(next)&&studioOwner&&archive[studioOwner]?.book){if(bookId===studioOwner)activeBrief=brief();else{const b=archive[studioOwner].book;activeBrief={originalMemory:b.draft.memory,intendedMessage:b.draft.wish,details:b.details||[]};}}briefButton.hidden=!activeBrief||!['dough','shape','decorate','bake','package','send'].includes(next);if(next==='decorate'&&pending){const id=pending;pending='';if(catalog.some(m=>m.id===id)){stampState.selected=id;stampState.applied=false;renderStamp();}}if(studioPages.includes(next)&&studioOwner)saveStudio();if(next==='collection')renderDrafts();return result;};
const collectionHeader=document.querySelector('#collection-screen .collection-header');
if(collectionHeader){const h=collectionHeader.querySelector('h1');if(h)h.textContent='My Cookie Box';}
const draftPanel=document.createElement('section');draftPanel.id='memory-drafts-panel';draftPanel.style.cssText='margin:16px 0 24px;padding:16px;border:1px solid #d6c8ae;border-radius:5px;background:#fff9ed;color:#594638;';
const statusNode=document.getElementById('collection-status');if(statusNode)statusNode.before(draftPanel);
function renderDrafts(){
 draftPanel.replaceChildren();const heading=document.createElement('h2');heading.textContent='Drafts';draftPanel.append(heading);
 const add=document.createElement('button');add.type='button';add.className='outline-button';add.textContent='+ New Memory Book';add.onclick=()=>{if(!persist())return;resetBook();persist();render();dialog.showModal();};draftPanel.append(add);
 const list=Object.values(archive).filter(e=>e?.book?.draft).sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
 if(!list.length){const p=document.createElement('p');p.textContent='No saved memory books yet.';draftPanel.append(p);}
 list.forEach(entry=>{
 const row=document.createElement('div');row.style.cssText='padding:12px 0;border-bottom:1px solid #ded1bc;display:flex;flex-wrap:wrap;align-items:center;gap:8px';
 const label=document.createElement('div');label.style.flex='1 1 180px';const h=document.createElement('strong');h.textContent=entry.book.draft.recipient||entry.book.draft.memory.slice(0,50)||'Untitled memory';const p=document.createElement('div');p.textContent=[entry.book.draft.occasion,entry.stage?'Studio: '+entry.stage:'Chapter '+(entry.book.page+1)].filter(Boolean).join(' · ');label.append(h,p);row.append(label);
 function button(text,fn){const b=document.createElement('button');b.type='button';b.className='outline-button';b.textContent=text;b.onclick=fn;row.append(b);}
 button('Open Book',()=>{if(!persist())return;if(!restore(entry.id))return;persist();render();dialog.showModal();});
 if(entry.editor)button('Resume Cookie',()=>{if(!persist())return;if(!restore(entry.id))return;persist();switchStudio(entry.id,entry.stage||'dough');});
 button('Delete',()=>{if(!confirm('Delete this memory book and its linked draft from this browser?'))return;if(entry.id===studioOwner){toast('Open Free Creation before deleting the active studio draft.');return;}const next={...archive};delete next[entry.id];if(!writeArchive(next))return;if(bookId===entry.id){resetBook();persist();}renderDrafts();});
 draftPanel.append(row);
 });
 const completed=document.createElement('h2');completed.textContent='Completed';draftPanel.append(completed);
}
const saveBtn=el('save-btn');saveBtn?.addEventListener('click',()=>{if(studioOwner&&!saveStudio())toast('Could not save linked draft. Browser storage may be full.');});
let saveTimer;const studio=el('studio');
function scheduleSave(){if(!studioOwner||switching)return;clearTimeout(saveTimer);saveTimer=setTimeout(saveStudio,350);}
['input','change','click','pointerup'].forEach(type=>studio?.addEventListener(type,scheduleSave));
window.addEventListener('pagehide',()=>{if(!switching)saveStudio();});
for(const [id,stage] of [['menu-start','dough'],['menu-gacha','gacha']]){
 el(id)?.addEventListener('click',e=>{if(!studioOwner)return;e.preventDefault();e.stopImmediatePropagation();switchStudio('',stage);},true);
}
window.CookieMemoryDrafts={beforeCollectionRestore:()=>{if(!saveStudio())return false;try{if(!studioOwner)localStorage.setItem(FREE,JSON.stringify(editorSnapshot()));localStorage.removeItem(OWNER);switching=true;return true;}catch{return false;}},getLinkedBook:()=>studioOwner&&archive[studioOwner]?.book||null,restoreCompleted:(book,editor)=>{const id=uid();const snap={...book,id};if(!writeArchive({...archive,[id]:{id,book:snap,editor,stage:'package',updatedAt:new Date().toISOString()}}))return false;localStorage.setItem(OWNER,id);sessionStorage.setItem(RESUME,JSON.stringify({id,stage:'package'}));return true;}};
if(resumeRequest){const stage=resumeRequest.stage;if(resumeRequest.id&&archive[resumeRequest.id]){studioOwner=resumeRequest.id;activeBrief=brief();pending=archive[studioOwner].editor?'':draft.motif;}show(studioPages.includes(stage)||stage==='gacha'?stage:'dough');}
})();