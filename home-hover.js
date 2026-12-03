/* Homepage V2: display only the matching temporary artwork label. Existing click handlers are retained. */
(()=>{
 const home=document.getElementById('home'),art=home?.querySelector('.updated-home');
 if(!art)return;
 art.querySelectorAll('.home-hover-caption,.home-hover-outline,.home-label').forEach(n=>n.remove());
 const entries={
  'menu-start':'free-creation','menu-relay':'cookie-relay','menu-together':'bake-together',
  'menu-gacha':'cookie-gacha','menu-journal':'postal-journal','menu-copycat':'cookie-copycat',
  'menu-certificate':'baker-certificate'
 };
 let visible=null;
 const hide=()=>{if(visible){visible.classList.remove('is-visible');visible=null;}};
 for(const [id,file] of Object.entries(entries)){
  const button=document.getElementById(id);if(!button)continue;
  const label=document.createElement('img');
  label.src='assets/home-label-'+file+'.webp';label.alt='';label.decoding='async';
  label.setAttribute('aria-hidden','true');label.className='home-label';label.dataset.entry=id;
  art.append(label);
  const reveal=()=>{if(home.classList.contains('hidden'))return;hide();visible=label;label.classList.add('is-visible');};
  const leave=()=>{if(visible===label)hide();};
  button.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')reveal();});
  button.addEventListener('pointerleave',leave);
  button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))reveal();});
  button.addEventListener('blur',leave);
  button.addEventListener('click',hide);
 }
 const underDevelopment=title=>modal(title,'Something sweet is baking... This feature is under development.');
 document.getElementById('menu-relay')?.addEventListener('click',()=>underDevelopment('Cookie Relay'));
 document.getElementById('menu-together')?.addEventListener('click',()=>underDevelopment('Bake Together'));
 document.getElementById('menu-certificate')?.addEventListener('click',()=>{if(window.CookieBakerCertificate)window.CookieBakerCertificate.open('edit');});
 new MutationObserver(()=>{if(home.classList.contains('hidden'))hide();}).observe(home,{attributes:true,attributeFilter:['class']});
})();