(() => {
const home=document.querySelector('#home .home-art');if(!home)return;
const css=document.createElement('style');
css.textContent='#memory-launch{position:absolute;z-index:6;bottom:4%;left:50%;transform:translateX(-50%);background:#fff5e4;color:#624a39;border:1px solid #96795f;border-radius:4px;padding:10px 22px;font:italic 18px Georgia,serif;cursor:pointer;white-space:nowrap}#memory-book{width:min(920px,94vw);max-width:none;max-height:92dvh;box-sizing:border-box;padding:8px;border:0;border-radius:8px;background:#896d56;color:#554737;box-shadow:0 20px 60px #33251d66;overflow:auto;font:16px/1.5 Georgia,serif}#memory-book::backdrop{background:#392c2377;backdrop-filter:blur(3px)}#memory-book *{box-sizing:border-box}#memory-book .mb-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;color:#fff4df}#memory-book .mb-bar strong{font:italic 20px Georgia,serif}#memory-book .mb-spread{display:grid;grid-template-columns:1fr 1fr;min-height:460px;background:#fcf5e6;position:relative;border-radius:4px}#memory-book .mb-spread:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent 47%,#8a79512b 50%,#fff8 51%,transparent 54%)}#memory-book .mb-leaf{padding:30px 36px;min-width:0}#memory-book .mb-leaf+.mb-leaf{border-left:1px solid #d6c8ae}#memory-book h2{font:normal 35px/1.15 Georgia,serif;margin:24px 0 14px;color:#594532}#memory-book p{margin:12px 0;overflow-wrap:anywhere}#memory-book .mb-kicker{font:11px Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;border-bottom:1px solid #d6c8ae;padding-bottom:12px;color:#82725e}#memory-book label{display:block;margin:12px 0 4px;font:14px Georgia,serif}#memory-book input,#memory-book textarea{width:100%;padding:9px;border:1px solid #cbbda2;border-radius:3px;background:#fffaf0;color:#4c4234;font:15px/1.5 Georgia,serif;resize:vertical}#memory-book button{font:14px Georgia,serif;border:1px solid #c0a98a;border-radius:3px;padding:9px 13px;background:#fff8e9;color:#594638;cursor:pointer}#memory-book button:disabled{opacity:.45;cursor:default}#memory-book .mb-note{font:12px/1.6 Arial,sans-serif;color:#766b58}#memory-book .mb-motifs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}#memory-book .mb-motif{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-width:0}#memory-book .mb-motif img{width:52px;height:52px;object-fit:contain}#memory-book .mb-motif[aria-pressed=true]{background:#e4ead6;border-color:#70815a}#memory-book .mb-turn{animation:mb-turn .3s ease-out}@keyframes mb-turn{from{opacity:.45;transform:perspective(1400px) rotateY(-3deg)}to{opacity:1;transform:none}}@media(max-width:650px){#memory-book .mb-spread{grid-template-columns:1fr}#memory-book .mb-spread:after{display:none}#memory-book .mb-leaf{padding:20px}#memory-book .mb-leaf+.mb-leaf{border-left:0;border-top:1px solid #d6c8ae}#memory-book h2{font-size:28px}#memory-launch{font-size:14px}}@media(prefers-reduced-motion:reduce){#memory-book .mb-turn{animation:none}}';
document.head.append(css);
const launch=document.createElement('button');launch.id='memory-launch';launch.type='button';launch.textContent='✧ Memory Creation';home.append(launch);
const dialog=document.createElement('dialog');dialog.id='memory-book';dialog.setAttribute('aria-label','Memory Creation notebook');
dialog.innerHTML='<header class="mb-bar"><strong>Cookie Post · Memory Book</strong><button id="mb-close" type="button" aria-label="Close notebook">×</button></header><div id="mb-spread" class="mb-spread"></div><footer class="mb-bar"><button id="mb-prev" type="button">‹ Previous</button><span id="mb-position" aria-live="polite"></span><button id="mb-next" type="button">Next ›</button></footer>';
document.body.append(dialog);
const el=id=>document.getElementById(id);
const draft={recipient:'',occasion:'',memory:'',wish:'',keep:'',change:'',motif:''};
let page=0,pending='';
const catalog=typeof stampCatalog!=='undefined'?stampCatalog:[];
const chapters=['A Little Memory','What Matters to You','Symbols & Wishes'];
const rules={fu:/bless|luck|fortune|平安|祝福|好运|好運/i,rabbit:/moon|mid.autumn|reunion|月|中秋|团圆|團圓/i,peach:/longevity|health|long life|健康|长寿|長壽/i,fish:/abundance|prosper|富足|有余|有餘/i,lotus:/lotus|莲|蓮|荷花/i,floral:/flower|bloom|plant|花|植物/i,gourd:/fortune|bless|福禄|福祿/i,double:/wedding|marriage|婚|囍/i};
const field=(id,label,multi=false)=>'<label for="mb-'+id+'">'+label+'</label><'+(multi?'textarea':'input')+' id="mb-'+id+'" '+(multi?'rows="3"':'type="text"')+' maxlength="1200">'+(multi?'</textarea>':'');
const blocked=()=>page===0?!draft.memory.trim():page===1?!draft.keep.trim()&&!draft.wish.trim():false;
function bind(id){const n=el('mb-'+id);if(!n)return;n.value=draft[id];n.oninput=()=>{draft[id]=n.value;draft.motif='';el('mb-next').disabled=blocked();};}
function render(){
const spread=el('mb-spread');let l='',r='';
if(page===0){
l='<div class="mb-kicker">Chapter I · A little memory</div><h2>Every gift has a story.</h2><p>Think of someone you would like to send a little sweetness to.</p>'+field('recipient','Who is it for? (optional)')+field('occasion','What is the occasion? (optional)');
r='<div class="mb-kicker">Your story</div>'+field('memory','Tell us a memory you share.',true)+field('wish','What would you like them to feel or know?',true)+'<p class="mb-note">Your notes stay in this open browser session. Nothing is sent to an AI service.</p>';
}else if(page===1){
l='<div class="mb-kicker">Chapter II · Your intention</div><h2>What matters to you?</h2><p>Read your memory again and decide what should remain recognisable in the design.</p><p id="mb-recap"></p><p class="mb-note">Prototype: these are editable notes, not AI-extracted findings.</p>';
r='<div class="mb-kicker">Your design brief</div>'+field('wish','Intended message',true)+field('keep','Details to preserve',true)+field('change','Details you are happy to change (optional)',true)+'<p class="mb-note">Confirm this brief before continuing. You can return and edit it.</p>';
}else{
l='<div class="mb-kicker">Chapter III · Symbols &amp; wishes</div><h2>A symbol for your story.</h2><p>Choose an existing traditional stamp, or continue without one.</p><p id="mb-recap"></p><p class="mb-note">Prototype: local keyword matching, not AI semantic search. Cultural descriptions are from the existing catalogue and have not yet been source verified.</p><p id="mb-detail" aria-live="polite"></p>';
r='<div class="mb-kicker">The stamp collection</div><div class="mb-motifs" id="mb-motifs"></div><button id="mb-none" type="button">Continue without a stamp</button>';
}
spread.innerHTML='<section class="mb-leaf">'+l+'</section><section class="mb-leaf">'+r+'</section>';
['recipient','occasion','memory','wish','keep','change'].forEach(bind);
if(el('mb-recap'))el('mb-recap').textContent=page===1?draft.memory:[draft.wish,draft.keep].filter(Boolean).join(' · ');
if(page===2){
const q=[draft.wish,draft.keep,draft.occasion].join(' ');
const choose=id=>{draft.motif=id;el('mb-motifs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.motif===id)));const m=catalog.find(x=>x.id===id);el('mb-detail').textContent=m?m.meaning+(rules[id]?.test(q)?' · Keyword match in your brief.':' · Selected manually.'):'No stamp selected.';};
catalog.slice().sort((a,b)=>Number(!!rules[b.id]?.test(q))-Number(!!rules[a.id]?.test(q))).forEach(m=>{const b=document.createElement('button');b.type='button';b.className='mb-motif';b.dataset.motif=m.id;b.setAttribute('aria-pressed','false');const img=document.createElement('img');img.src='assets/stamps/'+m.id+'.png';img.alt='';const s=document.createElement('span');s.textContent=m.name;b.append(img,s);if(rules[m.id]?.test(q)){const small=document.createElement('small');small.textContent='Keyword match';b.append(small);}b.onclick=()=>choose(m.id);el('mb-motifs').append(b);});
el('mb-none').onclick=()=>choose('');choose(draft.motif);
}
el('mb-position').textContent=(page+1)+' / 3 · '+chapters[page];el('mb-prev').disabled=page===0;el('mb-next').disabled=blocked();el('mb-next').textContent=page===2?'Enter Studio ›':page===1?'Confirm & Continue ›':'Next ›';spread.classList.remove('mb-turn');void spread.offsetWidth;spread.classList.add('mb-turn');
}
launch.onclick=()=>{render();dialog.showModal();};el('mb-close').onclick=()=>dialog.close();
el('mb-prev').onclick=()=>{if(page>0){page--;render();}};
el('mb-next').onclick=()=>{if(blocked())return;if(page<2){page++;render();return;}pending=draft.motif;dialog.close();show('dough');};
const originalShow=show;
show=function(next){const result=originalShow.apply(this,arguments);if(next==='home'||next==='entry')pending='';if(next==='decorate'&&pending){const id=pending;pending='';if(catalog.some(m=>m.id===id)){stampState.selected=id;stampState.applied=false;renderStamp();}}return result;};
})();