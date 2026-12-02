/* Cookie Post local profile namespace. Load before script.js and collection.js. */
(() => {
 'use strict';
 const registry='cookie-post-baker-registry-v2',active='cookie-post-baker-active-v2';
 const get=Storage.prototype.getItem,set=Storage.prototype.setItem,remove=Storage.prototype.removeItem;
 const keys=new Set(['cookie-post-draft-v1','cookie-post-extras-v1','cookie-post-journey-v11','cookie-post-poetry-v12','cookie-post-memory-book-v1','cookie-post-memory-drafts-v2','cookie-post-studio-owner-v2','cookie-post-free-workspace-v2','cookie-post-certificate-preview-draft-v1']);
 const sessionKeys=new Set(['cookie-post-resume-from-collection','cookie-post-memory-resume-v2']);
 let id='';
 try{const candidate=get.call(sessionStorage,active),all=JSON.parse(get.call(localStorage,registry)||'{}');if(/^CP-\d{6}$/.test(candidate||'')&&all[candidate]?.id===candidate)id=candidate;}catch{}
 const prefix='cookie-post-user-v1:'+id+':';
 function scoped(storage,key){key=String(key);return id&&((storage===localStorage&&keys.has(key))||(storage===sessionStorage&&sessionKeys.has(key)))?prefix+key:key;}
 Storage.prototype.getItem=function(k){return get.call(this,scoped(this,k));};
 Storage.prototype.setItem=function(k,v){return set.call(this,scoped(this,k),v);};
 Storage.prototype.removeItem=function(k){return remove.call(this,scoped(this,k));};
 // Existing collection.js keeps its API; each signed-in baker receives a separate IndexedDB database.
 if(window.IDBFactory&&id){
  const open=IDBFactory.prototype.open,del=IDBFactory.prototype.deleteDatabase;
  const dbName=name=>String(name)==='cookie-post-collection'?prefix+'cookie-post-collection':String(name);
  IDBFactory.prototype.open=function(name,version){return version===undefined?open.call(this,dbName(name)):open.call(this,dbName(name),version);};
  IDBFactory.prototype.deleteDatabase=function(name){return del.call(this,dbName(name));};
 }
 window.CookiePostProfileScope=Object.freeze({id:id||null,localOnly:true});
})();
