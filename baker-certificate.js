(() => {
'use strict';
const script=document.currentScript;
const base=new URL('assets/baker-certificate-base.webp',script.src).href;
const stamp=new URL('assets/baker-certificate-stamp.png',script.src).href;
const defaultAvatar=new URL('assets/baker-default-avatar.svg',script.src).href;
const key='cookie-post-baker-profile-v1';
const registryKey='cookie-post-baker-registry-v2',activeKey='cookie-post-baker-active-v2',resumeKey='cookie-post-baker-home-v2';
const demo=Boolean(window.CookieCertificatePreview);
const fontUrl=new URL('assets/fonts/LXGWWenKaiGB-Regular.woff2',script.src).href;
const adjectives=['自由的','快樂的','迷糊的','勇敢的','貪吃的','神秘的','浪漫的','熬夜的','偷懶的','失眠的','毛茸茸的','不務正業的'];
const roles=['糕點師','探險家','郵差','夢想家','甜食怪','魔法師','小兔子','收藏家','旅行者','詩人','搗蛋鬼','貓咪'];
const englishStack="Georgia, 'Times New Roman', serif";
const fontStack='"Cookie Post WenKai GB", "LXGW WenKai", "Kaiti TC", KaiTi, Georgia, serif';
const style=document.createElement('style');style.textContent=`
@font-face{font-family:"Cookie Post WenKai GB";src:url("${fontUrl}") format("woff2");font-weight:400;font-style:normal;font-display:swap}

#cp-baker-certificate{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:#c6e4da;overflow:hidden}#cp-baker-certificate[hidden]{display:none!important}
#cp-baker-certificate .bc-art{position:relative;width:min(100vw,133.3333dvh);aspect-ratio:4/3;container-type:inline-size;isolation:isolate}
#cp-baker-certificate .bc-bg{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;user-select:none}
#cp-baker-certificate input,#cp-baker-certificate .bc-id{position:absolute;box-sizing:border-box;border:0;background:transparent;color:#743b28;font:italic bold 3.1cqw Georgia,'Times New Roman',serif;padding:0;line-height:1.2;letter-spacing:.02em}
#cp-baker-certificate input{left:50.4%;top:33.6%;width:22.4%;height:4.6%;outline:none;text-align:left;font:italic bold 3cqw ${englishStack};}
#cp-baker-certificate .bc-title{position:absolute;left:50.2%;top:41.5%;width:26.4%;height:4.5%;display:flex;align-items:center;justify-content:flex-start;gap:.65cqw;color:#743b28;font:normal 400 2.55cqw ${fontStack};}
#cp-baker-certificate .bc-slot{min-width:0;flex:0 1 auto;display:flex;align-items:center;justify-content:flex-start;gap:.05cqw;height:100%;}
#cp-baker-certificate .bc-slot:first-child{flex:0 1 auto;}
#cp-baker-certificate .bc-word{border:none;background:none;font:inherit;color:inherit;padding:0;white-space:nowrap;min-width:0;cursor:pointer;overflow:hidden;}
#cp-baker-certificate .bc-arrows{display:flex;flex-direction:column;gap:0;flex-shrink:0;}
#cp-baker-certificate .bc-arrows button{border:0;background:transparent;color:#9d7a55;font:1.3cqw Georgia,serif;line-height:1;padding:0 .3cqw;cursor:pointer;}
#cp-baker-certificate .bc-word:focus-visible,#cp-baker-certificate .bc-arrows button:focus-visible{outline:1px dashed #9d7a55;}
#cp-baker-certificate .bc-title.locked .bc-arrows{visibility:hidden;}
#cp-baker-certificate .bc-title.locked .bc-word{cursor:default;}
#cp-baker-certificate .bc-word.turn{animation:bc-word-turn .18s ease-out;}@keyframes bc-word-turn{from{opacity:.3;transform:translateY(-.65cqw)}to{opacity:1;transform:none}}
#cp-baker-certificate .bc-btn.bc-relabel{color:#744d34;font:italic bold 1.9cqw Georgia,serif;}
#cp-baker-certificate .bc-btn.bc-relabel span{display:flex;align-items:center;justify-content:center;position:absolute;left:13%;right:13%;top:28%;bottom:27%;background:#faecd7;border-radius:3px;box-shadow:none;}
#cp-baker-certificate #bc-delete.bc-relabel span{left:13%;right:12%;top:29%;bottom:29%;background:#fbead9;}
#cp-baker-certificate .bc-portrait{position:absolute;left:16.6%;top:30.2%;width:14%;height:28%;border:0;background:transparent;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.6cqw;}
#cp-baker-certificate .bc-photo{position:relative;width:100%;height:86%;flex-shrink:0;overflow:hidden;box-sizing:border-box;border:.36cqw solid #bda477;outline:.13cqw solid #eee0be;outline-offset:.25cqw;padding:.35cqw;background:#fff8e8;box-shadow:0 .2cqw .5cqw #78573b35;cursor:pointer;}
#cp-baker-certificate .bc-photo img{display:block;width:100%;height:100%;object-fit:contain;object-position:center;}
#cp-baker-certificate .bc-photo:disabled{cursor:default;opacity:1;}
#cp-baker-certificate .bc-photo:focus-visible{outline:.18cqw solid #8d6849;}
#cp-baker-certificate .bc-photo-tools{display:flex;align-items:center;justify-content:center;gap:.75cqw;white-space:nowrap;}
#cp-baker-certificate .bc-photo-tools button{border:0;background:transparent;padding:.1cqw;color:#8e694c;font:italic 1.06cqw Georgia,serif;cursor:pointer;text-decoration:underline;}
#cp-baker-certificate .bc-photo-tools[hidden],#cp-baker-certificate .bc-portrait[hidden],#cp-baker-certificate #bc-photo-file{display:none!important;}

#cp-baker-certificate input:focus-visible{outline:none;box-shadow:none}#cp-baker-certificate .bc-id{left:51.6%;top:49.6%;width:19%;font-size:2.65cqw}
#cp-baker-certificate .bc-btn{position:absolute;border:0;border-radius:12px;background:transparent;cursor:pointer;color:transparent;padding:0}#cp-baker-certificate .bc-btn:hover{background:#fff5;box-shadow:0 0 16px #fff7}#cp-baker-certificate .bc-btn:focus-visible{outline:3px solid #885b39}#cp-baker-certificate .bc-btn:disabled{cursor:default;pointer-events:none}
#bc-default{left:15.5%;top:84%;width:19.5%;height:9%}#bc-delete{left:36%;top:84%;width:16.5%;height:9%}#bc-start{left:53.5%;top:83.5%;width:30%;height:10%}
#cp-baker-certificate .bc-stamp{position:absolute;left:67.058%;top:47.33%;width:25.829%;height:25.783%;opacity:0;pointer-events:none;transform-origin:38% 50%}#cp-baker-certificate .bc-stamp.stamped{animation:bc-stamp .48s cubic-bezier(.2,.65,.35,1) forwards}#cp-baker-certificate .bc-art.impact{animation:bc-shake .22s ease-out}
@keyframes bc-stamp{0%{opacity:0;transform:translateY(-18%) scale(1.5) rotate(-7deg)}60%{opacity:1;transform:scale(.96)}100%{opacity:1;transform:none}}@keyframes bc-shake{0%,100%{transform:none}35%{transform:translateY(3px)}65%{transform:translateY(-1px)}}
#cp-baker-certificate .bc-status{position:absolute;bottom:.65%;left:27%;right:4%;text-align:center;font:italic 1.25cqw Georgia,serif;color:#754b36;line-height:1.3}
#cp-baker-certificate .bc-mode{position:absolute;left:4%;bottom:.8%;border:none;background:#fcf5e8e8;color:#754b36;font:italic bold 1.25cqw Georgia,serif;text-decoration:underline;cursor:pointer;padding:.35cqw .6cqw;border-radius:.2cqw;}
#cp-baker-certificate .bc-mode[hidden]{display:none}
#cp-baker-certificate #bc-login-id{left:51.6%;top:49.35%;width:21%;height:4.6%;font:italic bold 2.65cqw Georgia,serif;outline:0;box-shadow:none}
#cp-baker-certificate #bc-login-id[hidden],#cp-baker-certificate .bc-id[hidden]{display:none}
#cp-baker-certificate #bc-login-id::placeholder{color:#a78a70;font:italic 1.85cqw Georgia,serif;letter-spacing:0}
#cp-baker-certificate .bc-id.pending{font:italic 1.75cqw Georgia,serif;color:#9b7d63;top:50%;}
#cp-baker-certificate .bc-title.login .bc-slot{display:none}
#cp-baker-certificate .bc-title.login::after{content:'—';color:#9b7d63;font:italic 2.4cqw Georgia,serif}
#cp-baker-certificate .bc-title.locked .bc-word{pointer-events:none}
#cp-baker-certificate .bc-btn.bc-relabel span{white-space:nowrap}
#cp-baker-certificate #bc-start.bc-relabel span{background:#7da98e;color:#fff7e9;box-shadow:0 0 .45cqw .25cqw #7da98e;font-size:2.3cqw;}#cp-baker-certificate.fade-out{transition:opacity .45s;opacity:0}@media(prefers-reduced-motion:reduce){#cp-baker-certificate *{animation-duration:.01ms!important;transition-duration:.01ms!important}}`;
document.head.append(style);
const page=document.createElement('section');page.id='cp-baker-certificate';page.hidden=true;page.setAttribute('aria-label','Pastry Baker Certificate');page.innerHTML='<div class="bc-art"><img class="bc-bg" alt="Cookie Post Pastry Baker Certificate"><div class="bc-portrait"><button type="button" class="bc-photo" aria-label="Choose your portrait"><img alt="Baker portrait"></button><div class="bc-photo-tools"><button id="bc-photo-change" type="button">Change photo</button><button id="bc-photo-reset" type="button">Default</button></div><input type="file" id="bc-photo-file" accept="image/*" hidden></div><input id="bc-name" aria-label="Baker name" maxlength="24" autocomplete="nickname" spellcheck="false"><div class="bc-title" aria-label="Choose your title"><div class="bc-slot" data-slot="0"><button type="button" class="bc-word" aria-label="Choose adjective"></button><div class="bc-arrows"><button type="button" data-delta="-1" aria-label="Previous adjective">▴</button><button type="button" data-delta="1" aria-label="Next adjective">▾</button></div></div><div class="bc-slot" data-slot="1"><button type="button" class="bc-word" aria-label="Choose role"></button><div class="bc-arrows"><button type="button" data-delta="-1" aria-label="Previous role">▴</button><button type="button" data-delta="1" aria-label="Next role">▾</button></div></div></div><span class="bc-id" aria-label="Certificate number"></span><input id="bc-login-id" type="text" aria-label="Existing certificate number" placeholder="CP-000000" maxlength="12" autocomplete="off" spellcheck="false" hidden><img class="bc-stamp" alt=""><button class="bc-btn" id="bc-default" type="button" aria-label="Use Default">Use Default</button><button class="bc-btn" id="bc-delete" type="button" aria-label="Delete name">Delete</button><button class="bc-btn" id="bc-start" type="button" aria-label="Start the Day">Start the Day</button><button type="button" class="bc-mode" id="bc-mode">Already have a certificate?</button><div class="bc-status" role="status"></div></div>';document.body.append(page);
const q=s=>page.querySelector(s), name=q('#bc-name'), ink=q('.bc-stamp'), art=q('.bc-art'), status=q('.bc-status'), start=q('#bc-start');q('.bc-bg').src=base;ink.src=stamp;
let profile=null,id='',busy=false,issued=false,indices=[0,0],mode='register';
let avatar='',avatarTicket=0;
const photo=q('.bc-photo'),photoImg=q('.bc-photo img'),photoFile=q('#bc-photo-file'),photoTools=q('.bc-photo-tools');
function setAvatar(value=''){avatar=typeof value==='string'&&value.startsWith('data:image/')?value:'';photoImg.src=avatar||defaultAvatar;}
function portraitMode(){const locked=busy||mode==='login';photo.disabled=locked;photoTools.hidden=locked||issued;photo.setAttribute('aria-label',issued?'Change your portrait (opens certificate editing)':'Choose your portrait');}
function chooseAvatar(){if(busy||mode==='login')return;if(issued){editState('edit');setNumber(profile.id);status.textContent='Choose a portrait, then confirm to save your existing certificate.';}photoFile.value='';photoFile.click();}
photo.onclick=chooseAvatar;q('#bc-photo-change').onclick=chooseAvatar;q('#bc-photo-reset').onclick=()=>{avatarTicket++;setAvatar();photoFile.value='';};
photoFile.addEventListener('change',async()=>{const f=photoFile.files?.[0];if(!f)return;const ticket=++avatarTicket;const url=URL.createObjectURL(f);try{const im=new Image();im.src=url;await im.decode();if(ticket!==avatarTicket||issued||busy||mode==='login')return;const canvas=document.createElement('canvas');canvas.width=320;canvas.height=400;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff6e7';ctx.fillRect(0,0,320,400);const scale=Math.max(320/im.width,400/im.height);ctx.drawImage(im,(320-im.width*scale)/2,(400-im.height*scale)/2,im.width*scale,im.height*scale);setAvatar(canvas.toDataURL('image/jpeg',.85));status.textContent='Portrait selected. Confirm your certificate to save it.';}catch{status.textContent='Unable to open this photo. Please choose a JPG or PNG.';}finally{URL.revokeObjectURL(url);photoFile.value='';}});
setAvatar();
const number=q('.bc-id'), loginId=q('#bc-login-id'), modeButton=q('#bc-mode');
const validId=id=>/^CP-\d{6}$/.test(id||'');
const normalizedName=value=>String(value||'').normalize('NFC').trim();
function readRegistry(){
 const value=JSON.parse(localStorage.getItem(registryKey)||'{}');
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Certificate records unavailable');
 // Import only a previously issued V3 certificate, not its pre-generated empty ID.
 const old=JSON.parse(localStorage.getItem(key)||'null');
 if(old?.name&&validId(old.id)&&!value[old.id]){
  value[old.id]={...old,name:normalizedName(old.name),localOnly:true};
  localStorage.setItem(registryKey,JSON.stringify(value));
 }
 return value;
}
function storeProfile(next,creating){
 const all=readRegistry();if(creating&&all[next.id])throw Error('Certificate ID already exists');
 all[next.id]=next;localStorage.setItem(registryKey,JSON.stringify(all));
 // Do not let the old single-profile record overwrite the registry.
 localStorage.removeItem(key);
 return next;
}
function allocateId(all){
 for(let i=0;i<200;i++){
  const n=globalThis.crypto?.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]:Math.floor(Math.random()*4294967296);
  const candidate='CP-'+String(n%1000000).padStart(6,'0');
  if(!all[candidate])return candidate;
 }
 throw Error('Could not allocate an unused certificate number');
}
function getActive(){try{const active=sessionStorage.getItem(activeKey);return readRegistry()[active]||null;}catch{return null;}}
function setNumber(value=''){id=value;number.textContent=value;number.classList.toggle('pending',!value);}
const titleBox=q('.bc-title'),slots=[...titleBox.querySelectorAll('.bc-slot')];
const defaultButton=q('#bc-default'),deleteButton=q('#bc-delete');
function titleText(){return adjectives[indices[0]]+roles[indices[1]];}
function nameFont(value,size){return /[^\x00-\x7F]/.test(value)?'400 '+size+'px '+fontStack:'italic bold '+size+'px '+englishStack;}
function fitName(){const max=name.clientWidth-2;const ctx=document.createElement('canvas').getContext('2d');if(!ctx||max<=0)return;let size=art.clientWidth*.03;ctx.font=nameFont(name.value,size);const w=ctx.measureText(name.value).width;if(w>max)size*=max/w;name.style.font=nameFont(name.value,size);}
function renderTitle(animate=-1){slots.forEach((slot,i)=>{const word=slot.querySelector('.bc-word');word.textContent=(i?roles:adjectives)[indices[i]];word.style.fontSize='';const fit=()=>{if(word.scrollWidth>word.clientWidth&&word.clientWidth>0)word.style.fontSize=(parseFloat(getComputedStyle(word).fontSize)*word.clientWidth/word.scrollWidth*.96)+'px';};fit();if(i===animate){word.classList.remove('turn');void word.offsetWidth;word.classList.add('turn');}});}
function cycle(i,delta){if(busy||issued||mode==='login')return;const list=i?roles:adjectives;indices[i]=(indices[i]+delta+list.length)%list.length;renderTitle(i);}
slots.forEach((slot,i)=>{slot.querySelector('.bc-word').onclick=()=>cycle(i,1);slot.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>cycle(i,Number(b.dataset.delta)));slot.addEventListener('wheel',e=>{if(issued||busy)return;e.preventDefault();if(slot._wheel&&Date.now()-slot._wheel<140)return;slot._wheel=Date.now();cycle(i,e.deltaY>0?1:-1);},{passive:false});slot.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cycle(i,e.key==='ArrowDown'?1:-1);}});let sy=null;slot.addEventListener('touchstart',e=>{sy=e.changedTouches[0].clientY;},{passive:true});slot.addEventListener('touchend',e=>{if(sy!==null&&Math.abs(e.changedTouches[0].clientY-sy)>18){cycle(i,e.changedTouches[0].clientY<sy?1:-1);}sy=null;},{passive:true});});
name.addEventListener('input',fitName);window.addEventListener('resize',()=>{fitName();renderTitle();});
function labelButton(button,text,label){button.classList.toggle('bc-relabel',Boolean(text));button.textContent='';if(text){const span=document.createElement('span');span.textContent=text;button.append(span);}else button.textContent=label;button.setAttribute('aria-label',label);}
function editState(nextMode='register'){
 mode=nextMode;issued=false;busy=false;titleBox.classList.remove('locked');titleBox.classList.toggle('login',mode==='login');name.readOnly=false;name.disabled=false;loginId.disabled=false;loginId.readOnly=false;
 for(const b of page.querySelectorAll('button'))b.disabled=false;
 const returning=mode==='login';loginId.hidden=!returning;number.hidden=returning;modeButton.hidden=mode==='edit';modeButton.textContent=returning?'New baker?':'Already have a certificate?';
 if(returning){labelButton(defaultButton,'New Baker','Create a new certificate');labelButton(deleteButton,'Clear','Clear sign-in fields');labelButton(start,'Find My Certificate','Find My Certificate');}
 else{labelButton(defaultButton,'','Use Default');labelButton(deleteButton,'','Delete name');labelButton(start,'','Start the Day');}
 portraitMode();ink.classList.remove('stamped');art.classList.remove('impact');status.textContent=returning?'Enter the original nickname and certificate ID.':'ID issued when you confirm your name.';
}
function issuedState(message='Certificate issued. Save it or start the day.'){
 issued=true;busy=false;mode='issued';portraitMode();name.readOnly=true;titleBox.classList.remove('login');titleBox.classList.add('locked');loginId.hidden=true;number.hidden=false;modeButton.hidden=true;for(const b of titleBox.querySelectorAll('button'))b.disabled=true;labelButton(defaultButton,'Save PNG','Save My Certificate');labelButton(deleteButton,'Edit','Edit certificate');labelButton(start,'','Start the Day');defaultButton.disabled=false;deleteButton.disabled=false;start.disabled=false;status.textContent=message;
}
async function saveCertificate(){if(!issued||!profile)return;try{await document.fonts?.load('400 40px "Cookie Post WenKai GB"',profile.name+titleText());}catch{}try{const bg=q('.bc-bg');await Promise.all([bg.decode(),ink.decode()]);const canvas=document.createElement('canvas');canvas.width=1448;canvas.height=1086;const ctx=canvas.getContext('2d');ctx.drawImage(bg,0,0,1448,1086);await photoImg.decode();const px=1448*.166,py=1086*.302,pw=1448*.14,ph=1086*.28*.86;ctx.fillStyle='#bda477';ctx.fillRect(px,py,pw,ph);ctx.fillStyle='#fff8e8';ctx.fillRect(px+5,py+5,pw-10,ph-10);const iw=pw-20,ih=ph-20,scale=Math.min(iw/photoImg.naturalWidth,ih/photoImg.naturalHeight);ctx.save();ctx.beginPath();ctx.rect(px+10,py+10,iw,ih);ctx.clip();ctx.drawImage(photoImg,px+10+(iw-photoImg.naturalWidth*scale)/2,py+10+(ih-photoImg.naturalHeight*scale)/2,photoImg.naturalWidth*scale,photoImg.naturalHeight*scale);ctx.restore();ctx.fillStyle='#743b28';ctx.textBaseline='middle';const write=(text,x,y,max,size,font)=>{ctx.font=font(size);let w=ctx.measureText(text).width;if(w>max)ctx.font=font(size*max/w);ctx.fillText(text,x,y);};const wen=size=>'400 '+size+'px '+fontStack;write(profile.name,730,390,318,43,size=>nameFont(profile.name,size));write((profile.adjective||adjectives[indices[0]])+' '+(profile.role||roles[indices[1]]),730,478,365,39,wen);write(profile.id,747,554,265,38,size=>'italic bold '+size+'px Georgia,serif');ctx.drawImage(ink,1448*.67058,1086*.4733,1448*.25829,1086*.25783);const result=document.createElement('canvas');result.width=1160;result.height=884;result.getContext('2d').drawImage(canvas,130,0,1160,884,0,0,1160,884);const blob=await new Promise(r=>result.toBlob(r,'image/png'));if(!blob)throw Error('Export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Cookie_Post_'+profile.id+'.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);status.textContent='Certificate saved as PNG.';}catch(e){status.textContent='Unable to save certificate. Please try again.';}}
function enterHome(){
 if(busy||!profile)return;
 try{sessionStorage.setItem(activeKey,profile.id);}catch{status.textContent='Unable to open this local profile. Browser storage is unavailable.';return;}
 if(window.CookiePostProfileScope?.id!==profile.id){
  if(!window.CookiePostProfileScope){status.textContent='Profile storage adapter is missing. Install it before the editor scripts.';return;}
  sessionStorage.setItem(resumeKey,profile.id);location.reload();return;
 }
 busy=true;page.classList.add('fade-out');setTimeout(()=>{page.hidden=true;busy=false;window.dispatchEvent(new CustomEvent('cookie-post:baker-ready',{detail:{...profile}}));if(typeof show==='function')show('home');},450);
}
function open(nextMode){
 page.hidden=false;page.classList.remove('fade-out');
 const active=getActive();let hasAccounts=false;try{hasAccounts=Object.keys(readRegistry()).length>0;}catch{}
 const selected=nextMode||(hasAccounts?'login':'register');
 profile=selected==='edit'?active:null;editState(profile?'edit':selected==='edit'?'register':selected);
 avatarTicket++;setAvatar(profile?.avatar||'');name.value=profile?.name||'';loginId.value='';setNumber(profile?.id||'');indices=[Math.max(0,adjectives.indexOf(profile?.adjective)),Math.max(0,roles.indexOf(profile?.role))];renderTitle();fitName();name.focus();document.fonts?.ready.then(()=>{fitName();renderTitle();});
}
function toggleMode(){if(busy||issued)return;open(mode==='login'?'register':'login');}
function sound(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const ac=new A();const buf=ac.createBuffer(1,Math.round(ac.sampleRate*.1),ac.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(d.length*.11));const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;f.type='lowpass';f.frequency.value=950;g.gain.value=.2;s.connect(f);f.connect(g);g.connect(ac.destination);s.start();s.onended=()=>ac.close();}catch{}}
function finish(){
 if(busy)return;if(issued){enterHome();return;}
 const value=normalizedName(name.value);if(!value){status.textContent='Please enter your nickname.';name.focus();return;}
 if(mode==='login'){
  const entered=loginId.value.trim().toUpperCase();if(!validId(entered)){status.textContent='Enter a certificate number such as CP-000000.';loginId.focus();return;}
  try{const saved=readRegistry()[entered];if(!saved||normalizedName(saved.name)!==value){status.textContent='Nickname and certificate number do not match a local record.';return;}profile={...saved};}
  catch(e){status.textContent='Unable to read local certificate records.';return;}
  setAvatar(profile.avatar||'');name.value=profile.name;setNumber(profile.id);indices=[Math.max(0,adjectives.indexOf(profile.adjective)),Math.max(0,roles.indexOf(profile.role))];renderTitle();fitName();ink.classList.add('stamped');issuedState('Certificate found. Your local archive is ready.');return;
 }
 const creating=mode!=='edit';
 try{
  const all=readRegistry();const nextId=creating?allocateId(all):profile?.id;
  if(!validId(nextId))throw Error('Missing certificate ID');
  const next={name:value,id:nextId,avatar,adjective:adjectives[indices[0]],role:roles[indices[1]],title:titleText(),issuedAt:creating?new Date().toISOString():profile.issuedAt,updatedAt:new Date().toISOString(),localOnly:true};
  profile=storeProfile(next,creating);setNumber(nextId);
 }catch(e){status.textContent='Unable to save certificate. Check browser storage.';return;}
 busy=true;portraitMode();name.value=value;fitName();name.readOnly=true;for(const b of page.querySelectorAll('button'))b.disabled=true;ink.classList.add('stamped');setTimeout(()=>{sound();art.classList.add('impact');},260);setTimeout(()=>issuedState(),850);
}
defaultButton.onclick=()=>{if(issued){saveCertificate();return;}if(mode==='login'){open('register');return;}name.value='Little Baker';fitName();name.focus();};
deleteButton.onclick=()=>{if(issued){editState('edit');setNumber(profile.id);name.focus();return;}name.value='';if(mode==='login')loginId.value='';fitName();name.focus();};
modeButton.onclick=toggleMode;start.onclick=finish;
[name,loginId].forEach(field=>field.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();finish();}}));
const entry=document.getElementById('entry-start');
const active=getActive();
const resume=sessionStorage.getItem(resumeKey);
if(resume)sessionStorage.removeItem(resumeKey);
if(active&&window.CookiePostProfileScope?.id===active.id){
 profile=active;
 if(typeof show==='function'&&(!['dough','shape','decorate','bake','package','send'].includes(typeof state!=='undefined'?state.page:'')))show('home');
}else{
 open();
}
if(entry)entry.addEventListener('click',e=>{
 const current=getActive();
 if(current&&window.CookiePostProfileScope?.id===current.id){profile=current;return;}
 e.preventDefault();e.stopImmediatePropagation();open();
},true);
window.CookieBakerCertificate={open,getProfile:()=>profile?{...profile}:getActive(),signOut:()=>{sessionStorage.removeItem(activeKey);profile=null;location.reload();}};
})();
