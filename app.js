(()=>{var Rr=Object.defineProperty;var Xt=(t,e,o)=>()=>{if(o)throw o[0];try{return t&&(e=t(t=0)),e}catch(a){throw o=[a],a}};var ya=(t,e)=>{for(var o in e)Rr(t,o,{get:e[o],enumerable:!0})};var _n={};ya(_n,{$:()=>Nr,$$:()=>Gr,ago:()=>Ke,btn:()=>S,clear:()=>D,confirmDialog:()=>wt,download:()=>Ye,h:()=>s,isPhone:()=>ls,modal:()=>ke,pickFile:()=>Lo,toast:()=>ae});function s(t,e,...o){let a=document.createElement(t);if(e)for(let[n,i]of Object.entries(e))i==null||i===!1||(n==="class"?a.className=i:n==="style"&&typeof i=="object"?Object.assign(a.style,i):n==="style"?a.style.cssText=i:n.startsWith("on")&&typeof i=="function"?a.addEventListener(n.slice(2).toLowerCase(),i):n==="html"?a.innerHTML=i:n==="text"?a.textContent=i:n in a&&typeof i!="string"&&n!=="list"?a[n]=i:a.setAttribute(n,i===!0?"":i));return Hn(a,o),a}function Hn(t,e){for(let o of e)o==null||o===!1||(Array.isArray(o)?Hn(t,o):o instanceof Node?t.appendChild(o):t.appendChild(document.createTextNode(String(o))))}function D(t){for(;t.firstChild;)t.removeChild(t.firstChild);return t}function S(t,e,o="",a={}){return s("button",{class:"btn "+o,type:"button",onClick:e,...a},t)}function ae(t,e=""){wa||(wa=s("div",{class:"toasts",role:"status","aria-live":"polite"}),document.body.appendChild(wa));let o=s("div",{class:"toast "+e},t);wa.appendChild(o),setTimeout(()=>o.classList.add("out"),2600),setTimeout(()=>o.remove(),3200)}function ke({title:t,body:e,actions:o=[],cls:a="",onClose:n}){let i=s("div",{class:"modal-back"}),r=()=>{i.remove(),document.removeEventListener("keydown",c),n&&n()},c=u=>{u.key==="Escape"&&r()};document.addEventListener("keydown",c);let h=s("div",{class:"modal "+a,role:"dialog","aria-modal":"true","aria-label":t||"Dialog"},t?s("h2",{class:"modal-title"},t):null,s("div",{class:"modal-body"},typeof e=="function"?e(r):e),o.length?s("div",{class:"modal-actions"},o.map(u=>S(u.label,()=>{(u.onClick?u.onClick(r):null)!==!1&&r()},u.primary?"primary":u.danger?"danger":"ghost"))):null);i.appendChild(h),i.addEventListener("click",u=>{u.target===i&&!a.includes("sticky")&&r()}),document.body.appendChild(i);let l=h.querySelector("input,button.primary,button");return l&&setTimeout(()=>l.focus(),30),r}function wt(t,e="Yes",o="Are you sure?"){return new Promise(a=>{let n=!1;ke({title:o,body:s("p",null,t),onClose:()=>{n||a(!1)},actions:[{label:"Cancel",onClick:()=>{n=!0,a(!1)}},{label:e,primary:!0,onClick:()=>{n=!0,a(!0)}}]})})}function Ye(t,e,o="text/plain"){let a=new Blob([e],{type:o}),n=URL.createObjectURL(a),i=s("a",{href:n,download:t,style:"display:none"});document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(n),i.remove()},1e3)}function Lo(t){return new Promise(e=>{let o=s("input",{type:"file",accept:t,style:"display:none"});o.addEventListener("change",()=>{e(o.files[0]||null),o.remove()}),document.body.appendChild(o),o.click()})}function Ke(t){if(!t)return"never";let e=(Date.now()-t)/1e3;return e<60?"just now":e<3600?Math.floor(e/60)+" min ago":e<86400?Math.floor(e/3600)+" h ago":Math.floor(e/86400)+" days ago"}var Nr,Gr,wa,ls,_e=Xt(()=>{Nr=(t,e=document)=>e.querySelector(t),Gr=(t,e=document)=>Array.from(e.querySelectorAll(t));wa=null;ls=()=>window.matchMedia("(max-width: 760px)").matches});var fs={};ya(fs,{DEFAULT_PROGRESS:()=>Io,DEFAULT_SETTINGS:()=>bt,SCHEMA:()=>Hr,addVersion:()=>to,createProject:()=>tt,db:()=>V,deleteProject:()=>hs,gameLoad:()=>Aa,gameSave:()=>Sa,getProgress:()=>J,getSettings:()=>X,hashPin:()=>Ht,idbOK:()=>ds,log:()=>$,logs:()=>Qe,ls:()=>Ue,makeBackup:()=>us,onSaveFail:()=>cs,pinStore:()=>oo,restoreBackup:()=>ps,saveProgress:()=>fe,saveSettings:()=>ce,storageOK:()=>va,validateBackup:()=>xa,versions:()=>ot});function cs(t){qo=t}function Nt(t,e){let o=Gt+t,a=null;if(Oo)try{a=localStorage.getItem(o)}catch{a=null}if(a==null&&eo.has(o)&&(a=eo.get(o)),a==null)return e;try{return JSON.parse(a)}catch{return e}}function kt(t,e){let o=Gt+t,a=JSON.stringify(e);if(eo.set(o,a),!Oo)return!1;try{return localStorage.setItem(o,a),!0}catch(n){return qo(n),!1}}function Fn(){let t=Nt("schema",0);if(t===3)return;let e=Nt("settings.v1",null);t<1&&e&&(e.coachModel||e.buildModel)&&(e.models={coach:e.coachModel||bt.models.coach,build:e.buildModel||bt.models.build},delete e.coachModel,delete e.buildModel),t<2&&e&&(e.dailyCapUSD==null&&(e.dailyCapUSD=bt.dailyCapUSD),e.schema=2),t<3&&e&&e.models&&!e.models.edit&&(e.models.edit="claude-haiku-5-5",e.schema=3),e&&kt("settings.v1",e);let o=Nt("progress.v1",null);o&&(o.schema=3,o.quiz||(o.quiz=Io.quiz),kt("progress.v1",o)),kt("schema",3)}function X(){let t=Nt("settings.v1",{});return{...bt,...t,models:{...bt.models,...t.models||{}}}}function ce(t){return kt("settings.v1",t)}function J(){let t=Nt("progress.v1",{});return{...Io,...t,skill:{...Io.skill,...t.skill||{}},quiz:{...Io.quiz,...t.quiz||{}}}}function fe(t){return kt("progress.v1",t)}function zn(){return ba||(ba=new Promise(t=>{let e;try{e=indexedDB.open(_r,1)}catch{t(null);return}e.onupgradeneeded=o=>{let a=e.result;o.oldVersion<1&&(a.createObjectStore("projects",{keyPath:"id"}),a.createObjectStore("versions",{keyPath:"id",autoIncrement:!0}).createIndex("projectId","projectId"),a.createObjectStore("log",{keyPath:"id",autoIncrement:!0}).createIndex("type","type"),a.createObjectStore("kv",{keyPath:"k"}))},e.onsuccess=()=>t(e.result),e.onerror=()=>t(null),e.onblocked=()=>t(null)}).then(t=>(t||(ka=ka||{projects:new Map,versions:new Map,log:new Map,kv:new Map,seq:1},jn=!1),t)),ba)}function $t(t,e,o){return zn().then(a=>new Promise((n,i)=>{if(!a){let u=ka[t];n(o(null,u));return}let r;try{r=a.transaction(t,e)}catch(u){i(u);return}let c=r.objectStore(t),h,l=o(c,null);l&&typeof l.then!="function"&&"onsuccess"in l&&(l.onsuccess=()=>{h=l.result}),r.oncomplete=()=>n(h),r.onerror=()=>{qo(r.error),i(r.error)},r.onabort=()=>{qo(r.error),i(r.error)}}))}async function tt({name:t,kind:e,template:o,lessonId:a,code:n,prompt:i}){let r="p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),c=Date.now();return await V.put("projects",{id:r,name:t,kind:e,template:o||"",lessonId:a||"",inGallery:!1,createdAt:c,updatedAt:c}),await to(r,{code:n,prompt:i||"",reply:"Starting point",source:"template"}),r}async function to(t,e){let a=(await V.byIndex("versions","projectId",t)).length+1,n=await V.put("versions",{projectId:t,n:a,code:e.code,prompt:e.prompt||"",reply:e.reply||"",source:e.source||"ai",createdAt:Date.now()}),i=await V.get("projects",t);return i&&(i.updatedAt=Date.now(),i.versions=a,await V.put("projects",i)),{id:n,n:a}}async function ot(t){return(await V.byIndex("versions","projectId",t)).sort((o,a)=>o.n-a.n)}async function hs(t){let e=await V.byIndex("versions","projectId",t);for(let o of e)await V.del("versions",o.id);await V.del("projects",t)}async function $(t,e){try{await V.put("log",{type:t,at:Date.now(),...e})}catch{}}async function Qe(t){return(await V.byIndex("log","type",t)).sort((o,a)=>a.at-o.at)}async function us(){let t={app:"codeQuest",schema:3,exportedAt:new Date().toISOString(),ls:{},db:{}};for(let[e,o]of eo)/parentPin/.test(e)||(t.ls[e]=o);try{for(let e=0;e<localStorage.length;e++){let o=localStorage.key(e);o&&o.startsWith(Gt)&&!/parentPin/.test(o)&&(t.ls[o]=localStorage.getItem(o))}}catch{}for(let e of["projects","versions","log","kv"])t.db[e]=await V.all(e);return t}function xa(t){if(!t||t.app!=="codeQuest"||typeof t.db!="object"||typeof t.ls!="object")return"This file is not a Code Quest backup.";if(t.schema>3)return"This backup is from a newer Code Quest. Update the app first.";for(let e of["projects","versions"])if(!Array.isArray(t.db[e]))return"The backup is missing "+e+".";return""}async function ps(t){let e=xa(t);if(e)throw new Error(e);for(let o of["projects","versions","log","kv"]){await V.clear(o);for(let a of t.db[o]||[])await V.put(o,a)}for(let[o,a]of Object.entries(t.ls))if(o.startsWith(Gt)&&!/parentPin/.test(o)&&(eo.set(o,a),Oo))try{localStorage.setItem(o,a)}catch(n){qo(n)}kt("schema",t.schema),Fn()}async function Sa(t,e,o){await V.put("kv",{k:"game:"+t+":"+e,v:o})}async function Aa(t,e){let o=await V.get("kv","game:"+t+":"+e);return o?o.v:null}async function Ht(t){let e=new TextEncoder().encode("codeQuest-pin:"+t);try{let o=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(o)).map(a=>a.toString(16).padStart(2,"0")).join("")}catch{let a=0;for(let n of e)a=a*31+n>>>0;return"x"+a}}var Hr,Gt,_r,qo,bt,Io,eo,Oo,va,Ue,ba,ka,jn,ds,Fr,V,oo,Fe=Xt(()=>{Hr=3,Gt="codeQuest.",_r="codeQuest.db",qo=()=>{};bt={schema:3,nickname:"",skin:"hyrule",sound:!0,music:!0,difficulty:"auto",models:{coach:"claude-haiku-5-5",edit:"claude-haiku-5-5",build:"claude-sonnet-5-5"},apiBase:"https://api.anthropic.com",dailyCapUSD:.5,aiOn:!0,lastBackupAt:0,buildsSinceBackup:0,installedHintSeen:!1},Io={schema:3,done:{},rupees:0,heartContainers:0,items:[],skill:{vibe:50,game:50},quiz:{answered:0,correct:0,byTopic:{},streak:0},ocarina:!1,songs:[],chests:0,started:0},eo=new Map,Oo=!0;try{let t=Gt+"__probe";localStorage.setItem(t,"1"),localStorage.removeItem(t)}catch{Oo=!1}va=()=>Oo;Ue={get:Nt,set:kt,del:t=>{eo.delete(Gt+t);try{localStorage.removeItem(Gt+t)}catch{}}};Fn();ba=null,ka=null,jn=!0,ds=()=>zn().then(()=>jn);Fr=(t,e)=>t==="kv"?e.k:e.id,V={put(t,e){return $t(t,"readwrite",(o,a)=>a?(e.id==null&&t!=="kv"&&t!=="projects"&&(e.id=ka.seq++),a.set(Fr(t,e),e),e.id):o.put(e))},get(t,e){return $t(t,"readonly",(o,a)=>a?a.get(e):o.get(e))},all(t){return $t(t,"readonly",(e,o)=>o?Array.from(o.values()):e.getAll())},del(t,e){return $t(t,"readwrite",(o,a)=>a?a.delete(e):o.delete(e))},clear(t){return $t(t,"readwrite",(e,o)=>o?o.clear():e.clear())},byIndex(t,e,o){return $t(t,"readonly",(a,n)=>n?Array.from(n.values()).filter(i=>i[e]===o):a.index(e).getAll(o))}};oo={get:()=>Nt("parentPin.v1",null),set:t=>kt("parentPin.v1",t)}});function at(t){return'<defs><radialGradient id="bg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="'+t.glow+'"/><stop offset="1" stop-color="'+t.dark+'"/></radialGradient><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+t.skin+'"/><stop offset="1" stop-color="'+(t.skin2||t.skin)+'"/></linearGradient></defs><circle cx="50" cy="50" r="49" fill="url(#bg)"/><path d="M18 100 C20 74 34 66 50 66 C66 66 80 74 82 100Z" fill="'+t.body+'"/>'+(t.back||"")+'<ellipse cx="50" cy="46" rx="19" ry="22" fill="url(#sk)"/>'+(t.hair||"")+'<ellipse cx="43" cy="48" rx="2.6" ry="3.4" fill="'+(t.eye||"#1e3a5f")+'"/><ellipse cx="57" cy="48" rx="2.6" ry="3.4" fill="'+(t.eye||"#1e3a5f")+'"/><path d="M45 58 Q50 61 55 58" stroke="#7a3b2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+(t.extra||"")}function Kn(t){st=t}function At(t){xt=St[t]?t:"hyrule",document.documentElement.classList.remove("skin-hyrule","skin-original"),document.documentElement.classList.add(St[xt].cls),st&&st.onSkin&&st.onSkin(xt)}function U(t){if(st&&st.art){let e=st.art(t,xt);if(e)return e}if(/^(unitbg|bossDefeated|bg)\./.test(t))return"";if(xt==="original"){if(t.startsWith("char.")&&t!=="char.navi")return gs["char.link"]&&jr(t);if(t.startsWith("boss."))return zr(t)}return gs[t]||gs["item.rupee"]}function jr(t){if(vt[t])return vt[t];let o={link:160,saria:120,zelda:280,impa:250,darunia:20,ruto:200,malon:10,kaepora:35,dekuTree:90}[t.slice(5)]??180;return vt[t]=oe(at({glow:"hsl("+o+",60%,75%)",dark:"hsl("+o+",45%,22%)",skin:"#f2d2b6",body:"hsl("+o+",45%,40%)",hair:'<path d="M30 46 C28 22 72 22 70 46 C66 32 34 32 30 46Z" fill="hsl('+(o+40)%360+',50%,45%)"/>'})),vt[t]}function zr(t){if(vt[t])return vt[t];let e=t.length*47%360;return vt[t]=oe('<circle cx="50" cy="50" r="49" fill="hsl('+e+',40%,15%)"/><path d="M20 80 C20 30 80 30 80 80Z" fill="hsl('+e+',50%,40%)"/><circle cx="40" cy="55" r="6" fill="#ffe066"/><circle cx="60" cy="55" r="6" fill="#ffe066"/>'),vt[t]}function De(){if(st&&st.names){let t=st.names(xt);if(t)return t}return xt==="original"?{hero:"the Hero",fairy:"Glimmer",world:"Emberwood",currency:"gems"}:{hero:"Link",fairy:"Navi",world:"Hyrule",currency:"rupees"}}var oe,Yn,ao,ms,gs,St,xt,st,so,vt,Ve=Xt(()=>{oe=(t,e="0 0 100 100")=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+e+'">'+t+"</svg>"),Yn=(t,e)=>'<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+t+'"/><stop offset="1" stop-color="'+e+'"/></linearGradient></defs><polygon points="50,6 78,28 78,72 50,94 22,72 22,28" fill="url(#g)" stroke="#fff8" stroke-width="2"/><polygon points="50,18 64,32 64,68 50,82 36,68 36,32" fill="#fff3"/><polygon points="50,6 78,28 64,32 50,18" fill="#fff6"/>',ao=(t,e)=>'<defs><radialGradient id="m" cx=".4" cy=".35"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#e3b341"/><stop offset="1" stop-color="#8a6212"/></radialGradient></defs><circle cx="50" cy="50" r="44" fill="url(#m)"/><circle cx="50" cy="50" r="32" fill="'+t+'" stroke="#5c3f0a" stroke-width="3"/>'+e+'<circle cx="38" cy="36" r="8" fill="#fff4"/>',ms=(t,e)=>'<path d="M50 8 C70 8 88 22 88 44 C88 66 70 92 50 92 C30 92 12 66 12 44 C12 22 30 8 50 8Z" fill="#d9b44a" stroke="#7a5a14" stroke-width="3"/><defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+t+'"/><stop offset="1" stop-color="'+e+'"/></linearGradient></defs><ellipse cx="50" cy="50" rx="24" ry="30" fill="url(#s)"/><ellipse cx="42" cy="38" rx="7" ry="10" fill="#fff6"/>';gs={"item.rupee":oe(Yn("#7cf29a","#178a3f")),"item.rupeeBlue":oe(Yn("#9ccfff","#1f5fd1")),"item.heart":oe('<path d="M50 88 L14 52 C2 40 8 16 28 16 C40 16 46 24 50 30 C54 24 60 16 72 16 C92 16 98 40 86 52Z" fill="#ff3b5c" stroke="#8a0f2a" stroke-width="3"/><ellipse cx="30" cy="32" rx="8" ry="6" fill="#fff7"/>'),"item.heartContainer":oe('<path d="M50 88 L14 52 C2 40 8 16 28 16 C40 16 46 24 50 30 C54 24 60 16 72 16 C92 16 98 40 86 52Z" fill="#ff3b5c" stroke="#ffe066" stroke-width="6"/><ellipse cx="30" cy="32" rx="8" ry="6" fill="#fff7"/>'),"item.chest":oe('<rect x="10" y="40" width="80" height="48" rx="4" fill="#7a4519"/><path d="M10 40 Q50 8 90 40Z" fill="#a0602b"/><rect x="10" y="38" width="80" height="6" fill="#e8b931"/><rect x="44" y="34" width="12" height="20" rx="2" fill="#e8b931"/><rect x="10" y="40" width="6" height="48" fill="#e8b931"/><rect x="84" y="40" width="6" height="48" fill="#e8b931"/>'),"item.chestOpen":oe('<path d="M24 40 L50 -10 L76 40Z" fill="#fff6b0" opacity=".6"/><rect x="10" y="44" width="80" height="44" rx="4" fill="#7a4519"/><path d="M10 30 Q50 2 90 30 L90 38 L10 38Z" fill="#a0602b"/><rect x="10" y="42" width="80" height="6" fill="#e8b931"/><circle cx="50" cy="40" r="10" fill="#ffe066"/>'),"item.ocarina":oe('<ellipse cx="50" cy="55" rx="38" ry="26" fill="#2f6fd6" stroke="#173b7a" stroke-width="3"/><rect x="72" y="36" width="20" height="10" rx="5" fill="#2f6fd6" transform="rotate(-20 82 41)"/><circle cx="38" cy="50" r="5" fill="#0b1f45"/><circle cx="52" cy="46" r="5" fill="#0b1f45"/><circle cx="62" cy="58" r="5" fill="#0b1f45"/><ellipse cx="36" cy="42" rx="10" ry="5" fill="#fff4"/>'),"item.kokiriEmerald":oe(ms("#7dffa8","#0f8a3a")),"item.goronRuby":oe(ms("#ff9a9a","#b31212")),"item.zoraSapphire":oe(ms("#a8d8ff","#1747b8")),"item.forestMedallion":oe(ao("#2f9e44",'<path d="M50 30 L60 50 L50 70 L40 50Z" fill="#c8f7c5"/>')),"item.fireMedallion":oe(ao("#d9480f",'<path d="M50 28 C62 44 60 58 50 70 C40 58 38 44 50 28Z" fill="#ffd8a8"/>')),"item.waterMedallion":oe(ao("#1c7ed6",'<path d="M50 28 C62 46 64 56 50 70 C36 56 38 46 50 28Z" fill="#d0ebff"/>')),"item.shadowMedallion":oe(ao("#6741d9",'<circle cx="50" cy="50" r="12" fill="#e5dbff"/><circle cx="50" cy="50" r="5" fill="#6741d9"/>')),"item.spiritMedallion":oe(ao("#e67700",'<path d="M50 30 L56 46 L72 50 L56 54 L50 70 L44 54 L28 50 L44 46Z" fill="#fff3bf"/>')),"item.lightMedallion":oe(ao("#fab005",'<circle cx="50" cy="50" r="14" fill="#fff9db"/>')),"item.triforce":oe('<polygon points="50,8 72,46 28,46" fill="#ffd43b" stroke="#a87b00" stroke-width="2"/><polygon points="28,46 50,84 6,84" fill="#ffd43b" stroke="#a87b00" stroke-width="2"/><polygon points="72,46 94,84 50,84" fill="#ffd43b" stroke="#a87b00" stroke-width="2"/>'),"char.navi":oe('<defs><radialGradient id="n"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#bfe3ff"/><stop offset="1" stop-color="#4aa3ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="30" cy="38" rx="22" ry="12" fill="#e9f6ff" opacity=".75" transform="rotate(-25 30 38)"/><ellipse cx="70" cy="38" rx="22" ry="12" fill="#e9f6ff" opacity=".75" transform="rotate(25 70 38)"/><circle cx="50" cy="52" r="40" fill="url(#n)"/><circle cx="50" cy="52" r="11" fill="#fff"/>'),"char.link":oe(at({glow:"#9be28f",dark:"#1d5a2a",skin:"#f6cfa8",skin2:"#e9b48a",body:"#2f9e44",eye:"#1d4ed8",hair:'<path d="M31 42 C30 20 70 20 69 42 L64 34 L58 40 L50 32 L42 40 L36 34Z" fill="#f2c94c"/><path d="M28 36 C30 8 72 4 78 30 L96 56 L72 40 C66 26 36 26 32 40Z" fill="#2b8a3e"/>',extra:'<path d="M31 46 L22 40 L31 52Z" fill="#f6cfa8"/><path d="M69 46 L78 40 L69 52Z" fill="#f6cfa8"/>'})),"char.saria":oe(at({glow:"#b2f2bb",dark:"#2b6b34",skin:"#f6cfa8",body:"#37b24d",eye:"#1b5e20",hair:'<path d="M29 48 C24 18 76 18 71 48 C68 34 62 28 50 28 C38 28 32 34 29 48Z" fill="#69db7c"/><rect x="34" y="27" width="32" height="5" rx="2" fill="#e03131"/>'})),"char.zelda":oe(at({glow:"#f3d9fa",dark:"#5f3dc4",skin:"#f8d7b8",body:"#e599f7",eye:"#3b5bdb",back:'<path d="M28 44 C24 70 30 84 36 92 L64 92 C70 84 76 70 72 44Z" fill="#f2c94c"/>',hair:'<path d="M30 46 C28 22 72 22 70 46 C66 32 34 32 30 46Z" fill="#f2c94c"/><path d="M34 26 L50 18 L66 26 L50 30Z" fill="#fff" stroke="#c9a227"/>'})),"char.impa":oe(at({glow:"#d0bfff",dark:"#3b2a6b",skin:"#e2b99a",body:"#5f3dc4",eye:"#3b0a45",hair:'<path d="M30 44 C28 22 72 22 70 44 C64 30 36 30 30 44Z" fill="#eceff1"/><circle cx="50" cy="20" r="9" fill="#eceff1"/>',extra:'<path d="M38 44 L46 44" stroke="#c92a2a" stroke-width="2"/>'})),"char.darunia":oe(at({glow:"#ffd8a8",dark:"#7a2e0b",skin:"#a8754a",skin2:"#8a5a33",body:"#7a4a2a",eye:"#2b1a0a",hair:'<path d="M26 50 C20 18 80 18 74 50 C70 30 30 30 26 50Z" fill="#e8590c"/><path d="M34 60 C40 76 60 76 66 60 C60 70 40 70 34 60Z" fill="#e8590c"/>'})),"char.ruto":oe(at({glow:"#a5d8ff",dark:"#1864ab",skin:"#9fd3f5",skin2:"#74b9e8",body:"#74c0fc",eye:"#5f3dc4",hair:'<path d="M32 40 C34 14 66 14 68 40 C64 26 54 22 50 22 C46 22 36 26 32 40Z" fill="#b5e0fb"/><path d="M50 18 C60 10 74 24 70 40" stroke="#4dabf7" stroke-width="5" fill="none"/>'})),"char.malon":oe(at({glow:"#ffe3e3",dark:"#862e2e",skin:"#f8d0b0",body:"#9c36b5",eye:"#3b2a1a",back:'<path d="M26 42 C20 70 24 88 30 96 L70 96 C76 88 80 70 74 42Z" fill="#e8590c"/>',hair:'<path d="M30 46 C28 22 72 22 70 46 C66 32 34 32 30 46Z" fill="#e8590c"/>'})),"char.kaepora":oe('<defs><radialGradient id="bg"><stop offset="0" stop-color="#f1e3c8"/><stop offset="1" stop-color="#6b4f2a"/></radialGradient></defs><circle cx="50" cy="50" r="49" fill="url(#bg)"/><ellipse cx="50" cy="60" rx="30" ry="34" fill="#8d6e46"/><ellipse cx="50" cy="66" rx="18" ry="22" fill="#e9d8b4"/><circle cx="38" cy="44" r="11" fill="#fff8e1"/><circle cx="62" cy="44" r="11" fill="#fff8e1"/><circle cx="38" cy="44" r="5" fill="#1b1b1b"/><circle cx="62" cy="44" r="5" fill="#1b1b1b"/><path d="M46 54 L50 62 L54 54Z" fill="#f59f00"/><path d="M24 30 L36 36 M76 30 L64 36" stroke="#5c4428" stroke-width="4"/>'),"char.dekuTree":oe('<defs><radialGradient id="bg"><stop offset="0" stop-color="#c3e6a2"/><stop offset="1" stop-color="#2f5a1e"/></radialGradient></defs><circle cx="50" cy="50" r="49" fill="url(#bg)"/><circle cx="30" cy="22" r="18" fill="#3f8f3a"/><circle cx="70" cy="22" r="18" fill="#3f8f3a"/><circle cx="50" cy="14" r="18" fill="#4caf50"/><rect x="24" y="30" width="52" height="70" rx="20" fill="#8a6a42"/><path d="M34 52 Q40 46 46 52 M54 52 Q60 46 66 52" stroke="#3b2a14" stroke-width="3" fill="none"/><path d="M34 64 C42 80 58 80 66 64 C58 72 42 72 34 64Z" fill="#5c4328"/><path d="M30 40 L40 44 M70 40 L60 44" stroke="#5c4328" stroke-width="3"/>'),"boss.gohma":oe('<circle cx="50" cy="50" r="49" fill="#1f2a10"/><ellipse cx="50" cy="56" rx="34" ry="24" fill="#5c6b22"/><circle cx="50" cy="48" r="16" fill="#ffe066"/><circle cx="50" cy="48" r="7" fill="#c81e1e"/><path d="M18 64 L4 80 M24 70 L14 90 M82 64 L96 80 M76 70 L86 90" stroke="#3a4314" stroke-width="5"/>'),"boss.kingDodongo":oe('<circle cx="50" cy="50" r="49" fill="#3b1e0e"/><path d="M14 70 C10 30 40 18 60 24 C84 30 92 50 86 70Z" fill="#8a5a2b"/><path d="M30 64 L70 64 L64 80 L36 80Z" fill="#e8590c"/><circle cx="40" cy="42" r="6" fill="#ffd43b"/><circle cx="66" cy="42" r="6" fill="#ffd43b"/><path d="M30 64 L36 70 L42 64 L48 70 L54 64 L60 70 L66 64" stroke="#fff" stroke-width="3" fill="none"/>'),"boss.barinade":oe('<circle cx="50" cy="50" r="49" fill="#3a0f1f"/><ellipse cx="50" cy="38" rx="26" ry="20" fill="#d6336c"/><path d="M30 52 C26 74 34 86 30 96 M42 54 C40 76 46 86 44 96 M58 54 C60 76 54 86 56 96 M70 52 C74 74 66 86 70 96" stroke="#f783ac" stroke-width="5" fill="none"/><circle cx="50" cy="36" r="8" fill="#fff3bf"/>'),"boss.phantomGanon":oe('<circle cx="50" cy="50" r="49" fill="#0b2015"/><path d="M20 96 L32 40 L50 26 L68 40 L80 96Z" fill="#1f3d2b"/><circle cx="50" cy="34" r="12" fill="#2b2b2b"/><circle cx="45" cy="34" r="2.5" fill="#ffd43b"/><circle cx="55" cy="34" r="2.5" fill="#ffd43b"/><path d="M38 24 L50 10 L62 24" fill="#ffd43b"/>'),"boss.volvagia":oe('<circle cx="50" cy="50" r="49" fill="#3b0d00"/><path d="M10 70 C30 40 50 90 70 50 C80 30 92 36 90 20" stroke="#e8590c" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="88" cy="22" r="10" fill="#c92a2a"/><path d="M80 14 L74 4 M94 14 L98 4" stroke="#ffd43b" stroke-width="4"/>'),"boss.morpha":oe('<circle cx="50" cy="50" r="49" fill="#082a4a"/><path d="M40 96 C30 70 60 60 46 40 C40 30 54 20 60 28" stroke="#74c0fc" stroke-width="14" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="58" cy="28" r="9" fill="#e03131"/>'),"boss.bongoBongo":oe('<circle cx="50" cy="50" r="49" fill="#140b24"/><circle cx="50" cy="50" r="16" fill="#e5dbff"/><circle cx="50" cy="50" r="7" fill="#c92a2a"/><path d="M8 40 C8 26 26 26 26 40 L26 70 L8 70Z M92 40 C92 26 74 26 74 40 L74 70 L92 70Z" fill="#7048e8"/>'),"boss.twinrova":oe('<circle cx="50" cy="50" r="49" fill="#2b0f30"/><circle cx="32" cy="46" r="18" fill="#e8590c"/><circle cx="68" cy="46" r="18" fill="#4dabf7"/><path d="M20 76 L44 70 M56 70 L80 76" stroke="#8a5a2b" stroke-width="5"/><circle cx="28" cy="44" r="3" fill="#fff"/><circle cx="72" cy="44" r="3" fill="#fff"/>'),"boss.darkLink":oe(at({glow:"#5c5c70",dark:"#0d0d14",skin:"#6c6c80",body:"#22222e",eye:"#ff3b3b",hair:'<path d="M28 36 C30 8 72 4 78 30 L96 56 L72 40 C66 26 36 26 32 40Z" fill="#14141c"/>'})),"boss.ganondorf":oe(at({glow:"#e03131",dark:"#1a0505",skin:"#8a6a4a",skin2:"#6b4f33",body:"#2b1a12",eye:"#ffd43b",hair:'<path d="M28 46 C24 16 76 16 72 46 C68 30 32 30 28 46Z" fill="#c0392b"/>',extra:'<circle cx="50" cy="30" r="4" fill="#4dabf7"/>'}))},St={hyrule:{id:"hyrule",name:"Hyrule (Ocarina remake)",cls:"skin-hyrule"},original:{id:"original",name:"Starlit Grove (original look)",cls:"skin-original"}},xt="hyrule",st=null;so=()=>xt;vt={}});function Zn(t){_t=t}function Ca(){if(!nt)try{nt=new(window.AudioContext||window.webkitAudioContext),no=nt.createGain(),no.gain.value=.5,no.connect(nt.destination),Qo=nt.createGain(),Qo.gain.value=.16,Qo.connect(no)}catch{nt=null}return nt&&nt.state==="suspended"&&nt.resume(),nt}function Jn(){Ca(),Ta&&Wo&&!Do&&ve(Wo)}function Ft({sound:t,music:e}){Vn=t!==!1,Ta=e!==!1,Ta?Wo&&ve(Wo):Yr()}function We(t,e,o="triangle",a=.25,n=0,i=null){let r=Ca();if(!r)return;let c=r.currentTime+n,h=r.createOscillator(),l=r.createGain();h.type=o,h.frequency.value=t,l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(a,c+.015),l.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(l),l.connect(i||no),h.start(c),h.stop(c+e+.05)}function Xn(t){bs=t}function _(t){if(Vn)try{if(bs&&bs(t))return;(Un[t]||Un.click)()}catch{}}function ve(t){if(Wo=t,!Ta)return;if(_t&&_t.play){ks();try{_t.play(t);return}catch{}}let e=Ca();if(!e||e.state!=="running")return;ks();let o=ys[t]||ys[String(t).split(":")[0]]||ys.hub,a=60/o.bpm/2,n=0,i=e.currentTime+.1;Do=setInterval(()=>{for(;i<e.currentTime+.4;){let r=o.notes[n%o.notes.length];r&&We(220*Math.pow(2,r/12),a*1.8,"sine",.5,i-e.currentTime,Qo),n%8===0&&We(110*Math.pow(2,o.notes[n%o.notes.length]%12/12),a*7,"triangle",.35,i-e.currentTime,Qo),i+=a,n++}},80)}function ks(){Do&&(clearInterval(Do),Do=null)}function Yr(){if(ks(),_t&&_t.stop)try{_t.stop()}catch{}}function vs(t){if(ws&&ws.note)try{ws.note(t);return}catch{}let e=Ea.find(h=>h.id===t);if(!e)return;let o=Ca();if(!o)return;let a=o.currentTime,n=o.createOscillator(),i=o.createGain(),r=o.createOscillator(),c=o.createGain();n.type="sine",n.frequency.value=e.freq,r.frequency.value=5.5,c.gain.value=4,r.connect(c),c.connect(n.frequency),i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(.35,a+.04),i.gain.exponentialRampToValueAtTime(1e-4,a+.7),n.connect(i),i.connect(no),n.start(a),r.start(a),n.stop(a+.75),r.stop(a+.75)}var nt,no,Qo,Vn,Ta,Do,Wo,_t,Un,bs,ys,Ea,ws,it=Xt(()=>{nt=null,no=null,Qo=null,Vn=!0,Ta=!0,Do=null,Wo=null,_t=null;Un={click:()=>We(660,.06,"sine",.12),ok:()=>{We(784,.1,"triangle",.2),We(1047,.18,"triangle",.2,.08)},rupee:()=>{We(1175,.07,"triangle",.22),We(1568,.2,"triangle",.22,.07)},chest:()=>{[523,659,784,1047,1319].forEach((t,e)=>We(t,.22,"triangle",.2,e*.1))},fairy:()=>{[1319,1568,1760].forEach((t,e)=>We(t,.12,"sine",.12,e*.06))},soft:()=>We(330,.2,"sine",.15),song:()=>{[587,698,880,698,1175].forEach((t,e)=>We(t,.25,"sine",.18,e*.14))},boss:()=>{[196,233,196,175].forEach((t,e)=>We(t,.3,"sawtooth",.12,e*.18))},win:()=>{[523,659,784,659,784,1047].forEach((t,e)=>We(t,.24,"square",.1,e*.12))}},bs=null;ys={hub:{bpm:92,notes:[12,16,19,0,17,16,14,0,12,14,16,12,9,0,7,0,9,12,14,16,17,16,14,12,14,0,12,0,0,0,0,0]},map:{bpm:112,notes:[7,12,14,16,0,14,12,14,9,0,12,16,19,0,17,16,14,12,9,7,9,12,0,0,14,16,17,19,21,0,19,0]},lesson:{bpm:76,notes:[12,0,19,0,16,0,19,0,14,0,21,0,17,0,21,0,12,0,19,0,16,0,24,0,21,19,17,16,14,0,0,0]},boss:{bpm:140,notes:[3,0,3,6,0,3,8,7,3,0,3,6,0,10,8,7,3,0,3,6,0,3,11,10,8,7,6,3,0,0,3,0]}};Ea=[{id:"A",label:"A",freq:293.66,color:"#3b82f6"},{id:"down",label:"\u25BC",freq:349.23,color:"#eab308"},{id:"right",label:"\u25B6",freq:440,color:"#eab308"},{id:"left",label:"\u25C0",freq:493.88,color:"#eab308"},{id:"up",label:"\u25B2",freq:587.33,color:"#eab308"}],ws=null});function Ba(t,e){let o="",a=0;for(;a<t.length;){if(e.jsComment){let r=t.indexOf("*/",a);if(r<0)return o+=je("com",t.slice(a)),o;o+=je("com",t.slice(a,r+2)),a=r+2,e.jsComment=!1;continue}let n=t.slice(a),i;if(n.startsWith("//")){o+=je("com",n);break}if(n.startsWith("/*")){e.jsComment=!0;continue}if(i=n.match(/^(['"`])(?:\\.|(?!\1).)*\1?/)){o+=je("str",i[0]),a+=i[0].length;continue}if(i=n.match(/^\d+(\.\d+)?/)){o+=je("num",i[0]),a+=i[0].length;continue}if(i=n.match(/^[A-Za-z_$][\w$]*/)){let r=i[0],c=n.slice(r.length);xl.has(r)?o+=je("kw",r):/^\s*\(/.test(c)?o+=je("fn",r):o+=uo(r),a+=r.length;continue}if(n.startsWith("<\/script"))return{stop:!0,out:o};o+=uo(t[a]),a++}return o}function Rs(t){return uo(t).replace(/(\/\*.*?\*\/)/g,'<span class="t-com">$1</span>').replace(/^(\s*)([\w-]+)(\s*:)/,'$1<span class="t-attr">$2</span>$3').replace(/(#[0-9a-fA-F]{3,8})\b/g,'<span class="t-num">$1</span>').replace(/(\d+(?:\.\d+)?)(px|%|em|rem|s|vh|vw)?\b/g,'<span class="t-num">$1$2</span>')}function Kt(t){let e="",o=0;for(;o<t.length;){let a=t.slice(o),n;if(n=a.match(/^<!--.*?(-->|$)/)){e+=je("com",n[0]),o+=n[0].length;continue}if(n=a.match(/^<\/?[A-Za-z][\w-]*/)){for(e+=je("tag",n[0]),o+=n[0].length;o<t.length&&t[o]!==">";){let c=t.slice(o),h;if(h=c.match(/^\s+/)){e+=h[0],o+=h[0].length;continue}if(h=c.match(/^[\w:-]+/)){e+=je("attr",h[0]),o+=h[0].length;continue}if(h=c.match(/^=\s*("[^"]*"?|'[^']*'?|[^\s>]+)/)){e+="="+je("str",h[0].slice(1).trim()),o+=h[0].length;continue}e+=uo(t[o]),o++}t[o]===">"&&(e+=je("tag",">"),o++);continue}let i=a.indexOf("<"),r=i<0?a:a.slice(0,Math.max(1,i));e+=uo(r),o+=r.length}return e}function Ra(t){let e=String(t||"").split(`
`),o={mode:"html",jsComment:!1};return e.map(a=>{if(o.mode==="js"){let r=a.search(/<\/script>/i);if(r>=0){o.mode="html";let h=Ba(a.slice(0,r),o);return(typeof h=="string"?h:h.out)+Kt(a.slice(r))}let c=Ba(a,o);return typeof c=="string"?c:c.out}if(o.mode==="css"){let r=a.search(/<\/style>/i);return r>=0?(o.mode="html",Rs(a.slice(0,r))+Kt(a.slice(r))):Rs(a)}let n=a.match(/<script\b[^>]*>/i),i=a.match(/<style\b[^>]*>/i);if(n&&!/<\/script>/i.test(a.slice(n.index+n[0].length))){o.mode="js";let r=Ba(a.slice(n.index+n[0].length),o);return Kt(a.slice(0,n.index+n[0].length))+(typeof r=="string"?r:r.out)}if(n){let r=a.slice(n.index+n[0].length).replace(/<\/script>.*$/i,""),c=Ba(r,o),h=a.slice(n.index+n[0].length+r.length);return Kt(a.slice(0,n.index+n[0].length))+(typeof c=="string"?c:c.out)+Kt(h)}return i&&!/<\/style>/i.test(a)?(o.mode="css",Kt(a.slice(0,i.index+i[0].length))+Rs(a.slice(i.index+i[0].length))):Kt(a)})}function po(t,e){let o=String(t||"").split(`
`),a=String(e||"").split(`
`),n=0;for(;n<o.length&&n<a.length&&o[n]===a[n];)n++;let i=o.length-1,r=a.length-1;for(;i>=n&&r>=n&&o[i]===a[r];)i--,r--;let c=o.slice(n,i+1),h=a.slice(n,r+1),l=c.length,u=h.length,d=[];for(let y=0;y<n;y++)d.push({t:"same",s:o[y]});if(l*u>4e6)c.forEach(y=>d.push({t:"del",s:y})),h.forEach(y=>d.push({t:"add",s:y}));else{let y=u+1,M=new Uint32Array((l+1)*(u+1));for(let E=l-1;E>=0;E--)for(let m=u-1;m>=0;m--)M[E*y+m]=c[E]===h[m]?M[(E+1)*y+m+1]+1:Math.max(M[(E+1)*y+m],M[E*y+m+1]);let q=0,A=0;for(;q<l&&A<u;)c[q]===h[A]?(d.push({t:"same",s:c[q]}),q++,A++):M[(q+1)*y+A]>=M[q*y+A+1]?(d.push({t:"del",s:c[q]}),q++):(d.push({t:"add",s:h[A]}),A++);for(;q<l;)d.push({t:"del",s:c[q++]});for(;A<u;)d.push({t:"add",s:h[A++]})}for(let y=i+1;y<o.length;y++)d.push({t:"same",s:o[y]});let p=0;return d.forEach(y=>{y.t!=="del"&&(y.n=++p)}),d}var xl,uo,je,Ns=Xt(()=>{xl=new Set("let const var function return if else for while do break continue new class this true false null undefined typeof of in switch case default try catch finally async await".split(" ")),uo=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),je=(t,e)=>'<span class="t-'+t+'">'+uo(e)+"</span>"});var yi={};ya(yi,{builderWidget:()=>Cl,cardsWidget:()=>Gs,codeView:()=>zs,orderWidget:()=>_s,pickWidget:()=>Hs,puzzleWidget:()=>Na,specWidget:()=>Fs,testPickWidget:()=>js});function Na(t,e,o){let a=t.grid.length,n=t.grid[0].length,i=null,r=null;t.grid.forEach((k,w)=>[...k].forEach((x,L)=>{x==="L"&&(i={x:L,y:w}),x==="C"&&(r={x:L,y:w})}));let c=(t.prefill||[]).map(k=>k),h=-1,l=!1,u=s("div",{class:"puzzle"}),d=s("div",{class:"pz-board",style:{gridTemplateColumns:"repeat("+n+", 1fr)"}}),p=[];for(let k=0;k<a;k++)for(let w=0;w<n;w++){let x=t.grid[k][w],L=s("div",{class:"pz-cell"+(x==="#"?" tree":"")+((w+k)%2?" alt":"")});x==="C"&&L.appendChild(s("img",{src:U("item.chest"),alt:"chest",class:"pz-chest"})),p.push(L),d.appendChild(L)}let y=s("img",{src:U("char.link"),alt:De().hero,class:"pz-hero"}),M=s("div",{class:"pz-arrow"},"\u27A4"),q=s("div",{class:"pz-herowrap"},y,t.mode==="rel"?M:null);d.appendChild(q);let A=s("div",{class:"pz-msg",role:"status"},t.tip||(t.max?"Use "+t.max+" steps or fewer.":"Build the steps, then press Go!")),E=s("ol",{class:"pz-prog","aria-label":"Your steps"}),m=s("span",{class:"pz-count"});function C(k,w){q.style.left=k.x/n*100+"%",q.style.top=k.y/a*100+"%",q.style.width=100/n+"%",q.style.height=100/a+"%";let x={right:0,down:90,left:180,up:270}[w||"right"];M.style.transform="rotate("+x+"deg)"}C(i,"right");function T(k=-1){D(E),c.forEach((w,x)=>{let L=s("li",{class:"pz-step"+(x===h?" sel":"")+(x===k?" active":""),onClick:()=>{l||(h=h===x?-1:x,T())}},s("span",{class:"pz-n"},String(x+1)),mi[w],x===h?s("span",{class:"pz-tools"},S("\u25B2",I=>{I.stopPropagation(),x>0&&([c[x-1],c[x]]=[c[x],c[x-1]],h=x-1,T())},"tiny",{"aria-label":"Move up"}),S("\u25BC",I=>{I.stopPropagation(),x<c.length-1&&([c[x+1],c[x]]=[c[x],c[x+1]],h=x+1,T())},"tiny",{"aria-label":"Move down"}),S("\u2715",I=>{I.stopPropagation(),c.splice(x,1),h=-1,T()},"tiny",{"aria-label":"Delete step"})):null);E.appendChild(L)}),c.length||E.appendChild(s("li",{class:"pz-empty"},"No steps yet. Tap the arrows below!")),m.textContent=c.length+(t.max?" / "+t.max:"")+" steps"}T();let R=t.mode==="rel"?["fwd","tl","tr"]:["up","down","left","right"],O=s("div",{class:"pz-palette"},R.map(k=>S(mi[k],()=>{if(!l){if(c.length>=14){A.textContent="That\u2019s a lot of steps! Try a shorter path.";return}h>=0?(c.splice(h+1,0,k),h++):c.push(k),_("click"),T()}},"cmd"))),g=S("Go! \u25B6",b,"primary big"),f=S("Clear",()=>{l||(c=[],h=-1,T(),C(i,"right"),A.textContent="Cleared. Build new steps!")},"ghost");async function b(){if(l)return;if(!c.length){A.textContent="Add some steps first!";return}if(t.max&&c.length>t.max){A.textContent="Too many steps! Queen Gohma only allows "+t.max+". Can you find a shorter path?",_("soft"),o&&o("too_long");return}l=!0,h=-1;let k={...i},w="right";C(k,w),await gi(300);for(let L=0;L<c.length;L++){T(L);let I=c[L];if(I==="tl")w=Al[w];else if(I==="tr")w=Tl[w];else{let G=Sl[I==="fwd"?w:I],Y=k.x+G[0],Q=k.y+G[1];if(Y<0||Q<0||Y>=n||Q>=a)return A.textContent="Step "+(L+1)+": Whoa! That would walk off the edge.",x();if(t.grid[Q][Y]==="#")return A.textContent="Step "+(L+1)+": Bonk! A tree is in the way.",q.classList.add("bonk"),setTimeout(()=>q.classList.remove("bonk"),400),x();k={x:Y,y:Q}}C(k,w),_("click"),await gi(420)}T(),k.x===r.x&&k.y===r.y?(A.textContent="You reached the chest! Every step was exact.",u.classList.add("solved"),_("chest"),l=!1,e&&e(c.length)):(A.textContent="Link stopped before the chest. Add or fix steps!",x());function x(){_("soft"),l=!1,o&&o("miss"),setTimeout(()=>C(i,"right"),900)}}return u.append(s("div",{class:"pz-top"},d,s("div",{class:"pz-side"},s("div",{class:"pz-head"},s("b",null,"Your steps"),m),E,A)),O,s("div",{class:"row"},f,g)),u}function Gs(t,e){let o=0,a=0,n=s("div",{class:"cards"});function i(){if(D(n),o>=t.length){n.appendChild(s("div",{class:"card-done"},s("h3",null,"All sorted! "+a+" of "+t.length+" right."),s("p",null,"Remember: your AI helper is a great builder, and YOU are the boss and the tester."))),e&&e(a);return}let[r,c,h]=t[o],l=s("div",{class:"card-fb"}),u=d=>{let p=d===c;p&&a++,_(p?"ok":"soft"),l.textContent=(p?"Yes! ":"Not quite. ")+h,l.className="card-fb "+(p?"good":"meh"),n.querySelectorAll(".card-choice").forEach(y=>y.disabled=!0),n.appendChild(S("Next card \u2192",()=>{o++,i()},"primary"))};n.append(s("div",{class:"card-count"},"Card "+(o+1)+" of "+t.length),s("div",{class:"sort-card"},s("div",{class:"sort-q"},"Can your AI helper..."),s("div",{class:"sort-text"},r)),s("div",{class:"row"},S("Yes, it can",()=>u(!0),"card-choice good"),S("No, it can\u2019t",()=>u(!1),"card-choice")),l)}return i(),n}function Hs(t,e){let o=0,a=s("div",{class:"pick"});function n(){if(D(a),o>=t.length){e&&e();return}let i=t[o],r=s("div",{class:"card-fb"}),c=h=>{let l=h===i.better;_(l?"ok":"soft"),r.textContent=(l?"Great ear! ":"Listen again: ")+i.why,r.className="card-fb "+(l?"good":"meh"),a.querySelectorAll(".prompt-choice").forEach(u=>u.disabled=!0),a.appendChild(S(o+1<t.length?"Next \u2192":"Done \u2192",()=>{o++,n()},"primary"))};a.append(s("p",{class:"muted"},"Which song (prompt) is better? "+(o+1)+" / "+t.length),S(s("span",null,s("b",null,"A: "),"\u201C"+i.a+"\u201D"),()=>c("a"),"prompt-choice"),S(s("span",null,s("b",null,"B: "),"\u201C"+i.b+"\u201D"),()=>c("b"),"prompt-choice"),r)}return n(),a}function _s(t,e){let o=s("div",{class:"order"});if(t.free){let h=[1,2,3].map(u=>s("input",{class:"inp",placeholder:"Step "+u+": "+["What shows on the screen?","What happens when you tap or press?","What makes it fun or finished?"][u-1],maxlength:120})),l=s("div",{class:"card-fb"});return o.append(s("p",null,"Plan your own idea in 3 small steps:"),...h,l,S("Save my plan",()=>{let u=h.map(d=>d.value.trim()).filter(Boolean);if(u.length<2){l.textContent="Write at least 2 steps. Small is good!",l.className="card-fb meh";return}_("ok"),l.textContent="Great plan! Now build step 1.",l.className="card-fb good",e&&e(u)},"primary")),o}let a=t.items.slice(),n=a.slice();for(let h=n.length-1;h>0;h--){let l=(h*7+3)%(h+1);[n[h],n[l]]=[n[l],n[h]]}n.join()===a.join()&&n.reverse();let i=s("ol",{class:"order-list"}),r=s("div",{class:"card-fb"});function c(){D(i),n.forEach((h,l)=>i.appendChild(s("li",{class:"order-item"},s("span",{class:"order-t"},h),s("span",{class:"order-tools"},S("\u25B2",()=>{l>0&&([n[l-1],n[l]]=[n[l],n[l-1]],c())},"tiny",{"aria-label":"Move up"}),S("\u25BC",()=>{l<n.length-1&&([n[l+1],n[l]]=[n[l],n[l+1]],c())},"tiny",{"aria-label":"Move down"})))))}return c(),o.append(s("p",null,"Move the steps so they go from first to last:"),i,r,S("Check my order",()=>{if(n.join("|")===a.join("|"))_("ok"),r.textContent="Perfect plan! Each step builds on the one before.",r.className="card-fb good",e&&e(n);else{_("soft");let h=n.findIndex((l,u)=>l!==a[u]);r.textContent="Almost! Look at step "+(h+1)+": can it happen before the steps above it?",r.className="card-fb meh"}},"primary")),o}function Fs(t,e){let o=s("div",{class:"spec"}),a=s("select",{class:"inp"},t.when.map((r,c)=>s("option",{value:c},r))),n=s("select",{class:"inp"},t.then.map((r,c)=>s("option",{value:c},r))),i=s("div",{class:"card-fb"});return o.append(s("div",{class:"spec-line"},s("b",null,"When "),a,s("b",null,", then "),n),i,S("That\u2019s my spec",()=>{Number(a.value)===t.good[0]&&Number(n.value)===t.good[1]?(_("ok"),i.textContent="A clear spec! It says WHEN and WHAT happens.",i.className="card-fb good",e&&e("When "+t.when[a.value]+", "+t.then[n.value]+".")):(_("soft"),i.textContent="Hmm, for Fairy Catch we want: click the fairy, and it flies away while the score goes up.",i.className="card-fb meh")},"primary")),o}function js(t,e){let o=s("div",{class:"testpick"}),a=t.map(([i])=>s("input",{type:"checkbox"})),n=s("div",{class:"card-fb"});return o.append(s("p",null,"Which are GOOD tests? (You can check them with a yes or a no.)"),...t.map(([i],r)=>s("label",{class:"check-row"},a[r],s("span",null,i))),n,S("Check",()=>{t.every(([,r],c)=>a[c].checked===r)?(_("ok"),n.textContent="Yes! Good tests are clear: you can tell if they pass.",n.className="card-fb good",e&&e()):(_("soft"),n.textContent='Not yet. "Looks cool" can\u2019t be checked with yes or no. Pick tests you can really check.',n.className="card-fb meh")},"primary")),o}function Cl(t){let e=s("input",{class:"inp",placeholder:"WHAT is it? e.g. a round lamp",maxlength:80}),o=s("input",{class:"inp",placeholder:"How does it LOOK? e.g. gray, then bright yellow",maxlength:80}),a=s("input",{class:"inp",placeholder:"How does it BEHAVE? e.g. glows when I click a Glow button",maxlength:100}),n=s("div",{class:"built-prompt"}),i=s("div",{class:"card-fb"}),r=()=>{n.textContent=[e.value,o.value,a.value].filter(Boolean).length?"Make "+[e.value,o.value&&"that is "+o.value,a.value&&"and "+a.value].filter(Boolean).join(" ")+".":""};return[e,o,a].forEach(c=>c.addEventListener("input",r)),s("div",{class:"builder"},s("div",{class:"note-row"},s("span",{class:"note n1"},"\u266A"),e),s("div",{class:"note-row"},s("span",{class:"note n2"},"\u266B"),o),s("div",{class:"note-row"},s("span",{class:"note n3"},"\u266C"),a),n,i,S("Use this song \u2192",()=>{if(!e.value.trim()||!o.value.trim()||!a.value.trim()){i.textContent="Fill in all three notes!",i.className="card-fb meh";return}_("song"),t&&t(n.textContent)},"primary"))}function zs(t,e,o=[],a={}){let n=Ra(t),i=e!=null&&e!==t?po(e,t):null,r=s("div",{class:"codeview"}),c=i?i.filter(q=>q.t==="add").length:0,h=i?i.filter(q=>q.t==="del").length:0,l=!!(i&&a.changesFirst),u=s("div",{class:"cv-head"},i?s("span",{class:"cv-stat"},s("span",{class:"plus"},"+"+c)," ",s("span",{class:"minus"},"\u2212"+h)," lines changed"):s("span",{class:"cv-stat"},n.length+" lines"),i?S(l?"Show all code":"Show only changes",q=>{l=!l,q.target.textContent=l?"Show all code":"Show only changes",M()},"tiny ghost"):null),d=s("div",{class:"cv-body",tabindex:"0","aria-label":"Code"}),p=q=>{for(let[A,E]of o)if(q.includes(A))return E;return null};function y(q,A,E,m){let C=m?p(m):null,T=s("div",{class:"cv-line "+E},s("span",{class:"cv-num"},q==null?"":String(q)),s("span",{class:"cv-mark"},E==="add"?"+":E==="del"?"\u2212":""),s("code",{html:A||" "}));if(C){let R=s("div",{class:"cv-tip",hidden:!0},C),O=S("\u2726",()=>{R.hidden=!R.hidden},"cv-navi",{"aria-label":"Navi explains this line",title:"Navi explains"});return T.appendChild(O),[T,R]}return[T]}function M(){if(D(d),!i){n.forEach((T,R)=>d.append(...y(R+1,T,"",t.split(`
`)[R])));return}let q=new Map,A=0;i.forEach(T=>{T.t!=="del"&&(q.set(T,n[A]),A++)});let E=i.map((T,R)=>!l||T.t!=="same"||i.slice(Math.max(0,R-2),R+3).some(O=>O.t!=="same")),m=!1;i.forEach((T,R)=>{if(!E[R]){m||(d.appendChild(s("div",{class:"cv-gap"},"\u22EF")),m=!0);return}m=!1,T.t==="del"?d.append(...y(null,T.s.replace(/&/g,"&amp;").replace(/</g,"&lt;"),"del")):d.append(...y(T.n,q.get(T),T.t==="add"?"add":"",T.s))});let C=d.querySelector(".cv-line.add, .cv-line.del");C&&!l&&a.scroll!==!1&&setTimeout(()=>{d.scrollTop=Math.max(0,C.offsetTop-60)},30)}return M(),r.append(u,d),r}var Sl,Al,Tl,mi,gi,Ys=Xt(()=>{_e();Ve();it();Ns();Sl={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},Al={right:"up",up:"left",left:"down",down:"right"},Tl={right:"down",down:"left",left:"up",up:"right"},mi={up:"\u2191 Up",down:"\u2193 Down",left:"\u2190 Left",right:"\u2192 Right",fwd:"\u2191 Forward",tl:"\u21B6 Turn left",tr:"\u21B7 Turn right"};gi=t=>new Promise(e=>setTimeout(e,t))});_e();Fe();Ve();it();var xs='(function(){"use strict";var c={};window.Q=c;var te=window.ASSETS||{},ae={};function X(e){if(ae[e]!==void 0)return ae[e];var t=te[e];if(!t)return ae[e]=null,null;var a=new Image;return a.src=t,ae[e]=a,a}var P,f,m=480,R=320,le=1,A=1,I={},H={},q={},ke={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"a",KeyZ:"a",KeyJ:"a",KeyX:"b",KeyK:"b",Enter:"start",KeyP:"start"},O=null,ne=0,fe=0,oe=0,J=[],Y=[],ce=!1,de=!1;c.time=0,c.frame=0,c.W=m,c.H=R;function ue(e){try{e.__cq=1,parent.postMessage(e,"*")}catch(t){}}function Ve(){document.documentElement.style.cssText="margin:0;height:100%;background:#0b1410",document.body.style.cssText="margin:0;height:100%;overflow:hidden;background:#0b1410;display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none",P=document.createElement("canvas"),P.style.cssText="display:block;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.5)",document.body.appendChild(P),f=P.getContext("2d");function e(t){var a=P.getBoundingClientRect();c.mouse.x=(t.clientX-a.left)/a.width*m,c.mouse.y=(t.clientY-a.top)/a.height*R}P.addEventListener("pointerdown",function(t){e(t),H.pointer=!0,I.pointer=!0,c.mouse.down=!0}),P.addEventListener("pointermove",function(t){e(t)}),window.addEventListener("pointerup",function(){I.pointer=!1,c.mouse.down=!1}),de="ontouchstart"in window||window.matchMedia&&matchMedia("(pointer: coarse)").matches,de&&Qe(),window.addEventListener("resize",Ae),Ae()}function Ae(){var e=window.innerWidth-8,t=window.innerHeight-8-(de?150:0),a=Math.max(.2,Math.min(e/m,t/R));le=window.devicePixelRatio||1,P.style.width=Math.floor(m*a)+"px",P.style.height=Math.floor(R*a)+"px",P.width=Math.floor(m*a*le),P.height=Math.floor(R*a*le),A=a*le}function Qe(){var e=document.createElement("div");e.style.cssText="display:flex;justify-content:space-between;align-items:center;width:100%;max-width:520px;padding:10px 18px;box-sizing:border-box;height:140px";function t(i,d,o){var s=document.createElement("div");s.textContent=i,s.style.cssText="width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.35);color:#fff;font:700 20px system-ui;display:flex;align-items:center;justify-content:center;"+(o||"");function n(y){y.preventDefault(),I[d]||(H[d]=!0),I[d]=!0,s.style.background="rgba(255,255,255,.35)",g()}function h(y){y.preventDefault(),I[d]=!1,s.style.background="rgba(255,255,255,.14)"}return s.addEventListener("pointerdown",n),s.addEventListener("pointerup",h),s.addEventListener("pointerleave",h),s.addEventListener("pointercancel",h),s}var a=document.createElement("div");a.style.cssText="display:grid;grid-template-columns:54px 54px 54px;grid-template-rows:42px 42px 42px;gap:2px;align-items:center;justify-items:center";var l=[null,["\\u25B2","up"],null,["\\u25C0","left"],null,["\\u25B6","right"],null,["\\u25BC","down"],null];l.forEach(function(i){a.appendChild(i?t(i[0],i[1],"width:46px;height:42px;border-radius:12px;"):document.createElement("span"))});var r=document.createElement("div");r.style.cssText="display:flex;gap:14px;align-items:center",r.appendChild(t("B","b","background:rgba(220,60,60,.35)")),r.appendChild(t("A","a","width:66px;height:66px;background:rgba(60,140,255,.35)")),e.appendChild(a),e.appendChild(r),document.body.appendChild(e)}var V=!1;function se(){return g(),V?(V=!1,H={},!0):!1}window.addEventListener("keydown",function(e){var t=ke[e.code];if(V){se(),t&&(I[t]=!0,e.preventDefault());return}t&&(I[t]||(H[t]=!0),I[t]=!0,e.preventDefault()),g()}),window.addEventListener("keyup",function(e){var t=ke[e.code];t&&(I[t]=!1)}),window.addEventListener("pointerdown",function(){se()}),window.addEventListener("touchend",function(){se()}),window.addEventListener("blur",function(){I={}}),c.key=function(e){return!!I[e]},c.tap=function(e){return!!q[e]},c.anyTap=function(){return!!(q.a||q.start||q.b||q.pointer)},c.mouse={x:0,y:0,down:!1},c.clicked=function(){return!!q.pointer},c.game=function(e){O=e||{},m=c.W=O.w||480,R=c.H=O.h||320,V=!(window.__cqCheck===!0||O.noTapToStart);function t(){Ve(),O.init&&Ue(O.init),requestAnimationFrame(Ee)}document.body?t():document.addEventListener("DOMContentLoaded",t)};function Ue(e){try{e()}catch(t){Pe(t)}}function Pe(e){ce||(ce=!0,setTimeout(function(){throw e},0))}function Ee(e){var t=Math.min(.05,ne?(e-ne)/1e3:.016);if(ne=e,!ce){c.time+=t,c.frame++,q=H,H={};try{f.setTransform(A,0,0,A,0,0),V||(ze(t),O.update&&O.update(t),et(t)),Ye(),f.save(),fe>0&&(fe-=t,f.translate((Math.random()-.5)*oe*2,(Math.random()-.5)*oe*2)),Z=!0,Q={},O.draw&&O.draw(),F.amb&&Fe(F.amb.kind,F.amb.opts||{}),F.vig&&Oe(F.vig),Z=!1,tt(),f.restore(),window.quest&&typeof window.quest=="object"&&(window.quest.sprites=Object.keys(Q)),V&&Xe()}catch(a){Z=!1,Pe(a),f.setTransform(A,0,0,A,0,0),f.fillStyle="rgba(0,0,0,.6)",f.fillRect(0,0,m,R),c.text("Oops! The game hit a bug.",m/2,R/2-8,{size:18,align:"center",color:"#ffd76a"}),c.text("Navi shows what happened outside the game.",m/2,R/2+18,{size:12,align:"center",color:"#fff"})}}requestAnimationFrame(Ee)}function Xe(){f.setTransform(A,0,0,A,0,0);var e=Math.min(m,R),t=String(document.title||"").trim(),a=.55+.45*Math.sin(c.time*4);t.length>32&&(t="");var l=f.createRadialGradient(m/2,R/2,e*.1,m/2,R/2,Math.max(m,R)*.75);l.addColorStop(0,"rgba(8,10,20,.45)"),l.addColorStop(1,"rgba(4,5,12,.85)"),f.fillStyle=l,f.fillRect(0,0,m,R);var r=Math.min(m-40,340),i=t?150:110,d=(m-r)/2,o=(R-i)/2;ie(f,d,o,r,i,14);var s=f.createLinearGradient(0,o,0,o+i);s.addColorStop(0,"rgba(40,34,26,.92)"),s.addColorStop(1,"rgba(18,15,12,.92)"),f.fillStyle=s,f.fill(),f.strokeStyle="#c9a646",f.lineWidth=2,f.stroke(),ie(f,d+5,o+5,r-10,i-10,10),f.strokeStyle="rgba(201,166,70,.35)",f.lineWidth=1,f.stroke();var n=o+(t?44:38);t&&c.text(t,m/2,n,{size:Math.min(28,Math.floor((r-30)/Math.max(6,t.length)*1.9)),align:"center",font:"serif",gradient:["#fff4c2","#d99a1e"],stroke:"#2a1804"});var h=o+i-(t?62:54)+14;c.glow(m/2,h,34,"#ffd36a",.25+a*.2),u(f,m/2,h,17,"rgba(201,166,70,.9)"),u(f,m/2,h,15,"#2a2116"),v(f,[m/2-5,h-8,m/2+9,h,m/2-5,h+8],"#ffe7a0"),c.text("Tap or press any key to start",m/2,o+i-18,{size:14,align:"center",color:"#fff3d6",alpha:a})}window.quest=window.quest&&typeof window.quest=="object"?window.quest:{};var re={},he={x:0,y:0};function _(e,t){var a=window.quest;t!==void 0&&(a[e]===void 0||Object.prototype.hasOwnProperty.call(re,e)&&a[e]===re[e])&&(a[e]=t,re[e]=t)}function z(e){return typeof e=="number"||typeof e=="string"||typeof e=="boolean"?e:void 0}function Ye(){if(!(!window.quest||typeof window.quest!="object")){var e;try{typeof player!="undefined"&&player&&typeof player.x=="number"&&(e=player)}catch(t){}try{!e&&typeof link!="undefined"&&link&&typeof link.x=="number"&&(e=link)}catch(t){}e&&(he.x=e.x,he.y=e.y,_("player",he));try{typeof hearts!="undefined"&&_("hearts",z(hearts))}catch(t){}try{typeof score!="undefined"&&_("score",z(score))}catch(t){}try{typeof level!="undefined"&&_("level",z(level))}catch(t){}try{typeof enemies!="undefined"&&enemies&&typeof enemies.length=="number"&&!enemies.nodeType&&_("enemies",enemies.length)}catch(t){}try{typeof won!="undefined"&&_("won",z(won))}catch(t){}try{typeof screen!="undefined"&&screen!==window.screen&&_("screen",z(screen))}catch(t){}}}c.quest=function(e){if((!window.quest||typeof window.quest!="object")&&(window.quest={}),e&&typeof e=="object")for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(window.quest[t]=e[t],delete re[t]);return window.quest};function ze(e){for(var t=Y.length-1;t>=0;t--){var a=Y[t];a.left-=e,a.left<=0&&(a.fn(),a.every?a.left+=a.every:Y.splice(t,1))}}c.after=function(e,t){Y.push({left:e,fn:t})},c.every=function(e,t){Y.push({left:e,every:e,fn:t})},c.clear=function(e){f.fillStyle=e||"#14301f",f.fillRect(0,0,m,R)},c.rect=function(e,t,a,l,r){f.fillStyle=r||"#fff",f.fillRect(e,t,a,l)},c.circle=function(e,t,a,l){f.fillStyle=l||"#fff",f.beginPath(),f.arc(e,t,Math.max(0,a),0,Math.PI*2),f.fill()},c.line=function(e,t,a,l,r,i){f.strokeStyle=r||"#fff",f.lineWidth=i||2,f.beginPath(),f.moveTo(e,t),f.lineTo(a,l),f.stroke()};var Ze={serif:\'Georgia, "Times New Roman", serif\',mono:"ui-monospace, Menlo, monospace"};c.text=function(e,t,a,l){l=l||{};var r=l.size||16,i=String(e),d=l.font?Ze[l.font]||l.font:"ui-rounded, system-ui, -apple-system, Segoe UI, sans-serif",o=l.alpha!==void 0||l.glow||l.stroke||l.gradient;if(o&&f.save(),l.alpha!==void 0&&(f.globalAlpha=f.globalAlpha*c.clamp(l.alpha,0,1)),f.font=(l.bold===!1?"":"700 ")+r+"px "+d,f.textAlign=l.align||"left",f.textBaseline="middle",l.glow&&(f.shadowColor=l.glow,f.shadowBlur=Math.max(6,r*.7),f.fillStyle=l.glow,f.fillText(i,t,a),f.shadowBlur=0,f.shadowColor="rgba(0,0,0,0)"),l.shadow!==!1){var s=r>=26?2.5:1.5;f.fillStyle="rgba(0,0,0,.55)",f.fillText(i,t+s,a+s)}if(l.stroke&&(f.lineJoin="round",f.lineWidth=l.strokeWidth||Math.max(2,r/8),f.strokeStyle=l.stroke,f.strokeText(i,t,a)),l.gradient){var n=f.createLinearGradient(0,a-r*.5,0,a+r*.5);n.addColorStop(0,l.gradient[0]),n.addColorStop(1,l.gradient[1]||l.gradient[0]),f.fillStyle=n}else f.fillStyle=l.color||"#fff";f.fillText(i,t,a),o&&f.restore()},c.ctx=function(){return f};var Q={};c.sprite=function(e,t,a,l,r,i){Q[e]=1,l=l||32,r=r||32,i=i||{};var d=e;i.color&&te[e+"_"+i.color]&&(d=e+"_"+i.color),i.open&&te[e+"_open"]&&(d=e+"_open");var o=X(d);if(f.save(),i.alpha!==void 0&&(f.globalAlpha=i.alpha),o&&o.complete&&o.naturalWidth){i.empty&&(f.globalAlpha=f.globalAlpha*.28);var s=o.naturalWidth/o.naturalHeight,n=l,h=r;if(s<.8)h=r*1.35,n=h*s;else if(s>1.25)n=l,h=l/s;else{var y=Math.min(l,r);n=y,h=y}var p=t+(l-n)/2,k=a+r-h+(i.walk?Math.sin(c.time*14)*1.2:0);(i.shadow===!0||i.shadow!==!1&&rt[e])&&S(f,t+l/2,a+r-1,n*.36,Math.max(1.5,n*.1),"rgba(0,0,0,.33)"),i.flip?(f.translate(p+n,k),f.scale(-1,1),f.drawImage(o,0,0,n,h)):f.drawImage(o,p,k,n,h)}else if(Re[e]&&T[e]===Me[e]&&!i.flip)f.drawImage(nt(e,i,l,r),t,a,l+1/A,r+1/A);else{i.shadow===!0&&!it[e]&&S(f,t+l/2,a+r-1,l*.34,Math.max(1.5,l*.09),"rgba(0,0,0,.3)"),i.flip&&(f.translate(t+l,a),f.scale(-1,1),t=0,a=0);var W=T[e]||T._missing;f.translate(t,a),f.scale(l/32,r/32),W(f,i)}f.restore()},c.bg=function(e,t){Q[e]=1;var a=X(e);a&&a.complete&&a.naturalWidth?f.drawImage(a,0,0,m,R):c.clear(t||"#183a26")},c.hit=function(e,t){return e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y},c.move=function(e,t,a,l){l=l||[],e.x+=t;for(var r=0;r<l.length;r++)if(c.hit(e,l[r])){var i=l[r];e.x=t>0?i.x-e.w:i.x+i.w}e.y+=a;for(var d=!1,o=0;o<l.length;o++)if(c.hit(e,l[o])){var s=l[o];e.y=a>0?s.y-e.h:s.y+s.h,d=!0}return d},c.rand=function(e,t){return e+Math.random()*(t-e)},c.randInt=function(e,t){return Math.floor(e+Math.random()*(t-e+1))},c.pick=function(e){return e[Math.floor(Math.random()*e.length)]},c.dist=function(e,t){var a=e.x+(e.w||0)/2-(t.x+(t.w||0)/2),l=e.y+(e.h||0)/2-(t.y+(t.h||0)/2);return Math.sqrt(a*a+l*l)},c.clamp=function(e,t,a){return Math.max(t,Math.min(a,e))},c.map=function(e,t){t=t||32;var a={walls:[],items:{},start:{x:t,y:t},cols:0,rows:e.length,tile:t,grid:e};return e.forEach(function(l,r){a.cols=Math.max(a.cols,l.length);for(var i=0;i<l.length;i++){var d=l[i],o=i*t,s=r*t;d==="#"?a.walls.push({x:o,y:s,w:t,h:t}):d==="L"?a.start={x:o,y:s}:d!=="."&&d!==" "&&(a.items[d]=a.items[d]||[]).push({x:o,y:s,w:t,h:t})}}),a};var ve=typeof WeakMap=="function"?new WeakMap:null;function G(e,t,a){var l=e.grid[t];return!!l&&l[a]==="#"}function Ie(e){if(!Re[e]||T[e]!==Me[e])return!1;if(!te[e])return!0;var t=X(e);return!!(t&&t.complete&&t.naturalWidth)}function Ge(e,t,a,l,r,i){var d=X(t);if(d&&d.complete&&d.naturalWidth){e.drawImage(d,a,l,r,r);return}var o=T[t]||T._missing;e.save(),e.translate(a,l),e.scale(r/32,r/32),o(e,i),e.restore()}function We(e,t){for(var a=t.tile,l=0;l<t.grid.length;l++)for(var r=0;r<t.grid[l].length;r++)if(!G(t,l,r)){var i=r*a,d=l*a,o;G(t,l-1,r)&&(o=e.createLinearGradient(0,d,0,d+a*.5),o.addColorStop(0,"rgba(0,0,0,.5)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i,d,a,a*.5)),G(t,l,r-1)&&(o=e.createLinearGradient(i,0,i+a*.34,0),o.addColorStop(0,"rgba(0,0,0,.4)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i,d,a*.34,a)),G(t,l,r+1)&&(o=e.createLinearGradient(i+a,0,i+a*.72,0),o.addColorStop(0,"rgba(0,0,0,.3)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i+a*.72,d,a*.28,a)),G(t,l+1,r)&&(o=e.createLinearGradient(0,d+a,0,d+a*.8),o.addColorStop(0,"rgba(0,0,0,.22)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i,d+a*.8,a,a*.2)),G(t,l-1,r-1)&&!G(t,l-1,r)&&!G(t,l,r-1)&&(o=e.createRadialGradient(i,d,0,i,d,a*.5),o.addColorStop(0,"rgba(0,0,0,.38)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i,d,a*.5,a*.5))}}function $e(e,t,a,l){for(var r=t.tile,i=0;i<t.grid.length;i++)for(var d=0;d<t.grid[i].length;d++){var o=d*r,s=i*r;G(t,i,d)?Ge(e,l,o,s,r,{r:i,c:d,edge:!!t.grid[i+1]&&!G(t,i+1,d)}):Ge(e,a,o,s,r,{r:i,c:d})}We(e,t)}c.drawMap=function(e,t){t=t||{};var a=t.floor||"floor",l=t.wall||"wall";if(Q[a]=1,Q[l]=1,ve&&Ie(a)&&Ie(l)){var r=e.grid.join(` `)+"|"+a+"|"+l+"|"+e.tile+"|"+A,i=ve.get(e);if(!i||i.key!==r){for(var d=0,o=0;o<e.grid.length;o++)d=Math.max(d,e.grid[o].length);var s=Math.max(1,d*e.tile),n=Math.max(1,e.grid.length*e.tile),h=document.createElement("canvas");h.width=Math.ceil(s*A),h.height=Math.ceil(n*A);var y=h.getContext("2d");y.scale(h.width/s,h.height/n),$e(y,e,a,l),i={key:r,cv:h,w:s,h:n},ve.set(e,i)}f.drawImage(i.cv,0,0,i.w,i.h);return}for(var p=0;p<e.grid.length;p++)for(var k=0;k<e.grid[p].length;k++){var W=e.grid[p][k],x=k*e.tile,N=p*e.tile;c.sprite(a,x,N,e.tile,e.tile,{r:p,c:k}),W==="#"&&c.sprite(l,x,N,e.tile,e.tile,{r:p,c:k,edge:!!e.grid[p+1]&&!G(e,p+1,k)})}We(f,e)};var Z=!1,F={amb:null,vig:0};function be(){var e=f.getTransform?f.getTransform():null;return e&&e.a&&e.d&&!e.b&&!e.c?{x:-e.e/e.a,y:-e.f/e.d,w:P.width/e.a,h:P.height/e.d}:{x:-20,y:-20,w:m+40,h:R+40}}var pe={},ye=0;function me(e){var t=pe[e];if(t)return t;ye>60&&(pe={},ye=0),t=document.createElement("canvas"),t.width=64,t.height=64;var a=t.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);return l.addColorStop(0,e),l.addColorStop(.25,e),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),pe[e]=t,ye++,t}c.glow=function(e,t,a,l,r){a>0&&(f.save(),f.globalCompositeOperation="lighter",f.globalAlpha=f.globalAlpha*c.clamp(r===void 0?.6:r,0,1),f.drawImage(me(l||"#ffd27a"),e-a,t-a,a*2,a*2),f.restore())};function je(e,t){if(!e.flicker)return 1;var a=(e.x||0)*.137+(e.y||0)*.071+t*1.7;return 1+(Math.sin(c.time*11+a)*.6+Math.sin(c.time*23.7+a*2)*.4)*.06}var L=null,E=null;c.lighting=function(e){e=e||{};var t=e.darkness===void 0?.55:c.clamp(e.darkness,0,1),a=e.lights||[],l=be(),r=Math.ceil(m/2),i=Math.ceil(R/2);L||(L=document.createElement("canvas"),E=L.getContext("2d")),(L.width!==r||L.height!==i)&&(L.width=r,L.height=i);var d=r/l.w,o=i/l.h,s=[];E.globalCompositeOperation="source-over",E.clearRect(0,0,r,i),E.globalAlpha=t,E.fillStyle=e.color||"#070512",E.fillRect(0,0,r,i),E.globalAlpha=1,E.globalCompositeOperation="destination-out";for(var n=0;n<a.length;n++){var h=a[n];if(s[n]=0,!!h){var y=(h.r||80)*je(h,n),p=y*d;if(s[n]=y,p>0){var k=(h.x-l.x)*d,W=(h.y-l.y)*o,x=h.strength===void 0?1:c.clamp(h.strength,0,1),N=E.createRadialGradient(k,W,0,k,W,p);N.addColorStop(0,"rgba(0,0,0,"+x+")"),N.addColorStop(.45,"rgba(0,0,0,"+x*.72+")"),N.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=N,E.fillRect(k-p,W-p,p*2,p*2)}}}if(E.globalCompositeOperation="source-over",f.drawImage(L,l.x,l.y,l.w,l.h),e.glow!==!1)for(var ee=0;ee<a.length;ee++){var B=a[ee];B&&B.color&&s[ee]>0&&c.glow(B.x,B.y,s[ee]*.8,B.color,B.glow===void 0?.26:B.glow)}};var D=null;function ge(){if(D)return D;D=document.createElement("canvas"),D.width=160,D.height=100;var e=D.getContext("2d"),t=e.createRadialGradient(80,50,22,80,50,96);return t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(.6,"rgba(0,0,0,.35)"),t.addColorStop(1,"rgba(0,0,0,1)"),e.fillStyle=t,e.fillRect(0,0,160,100),D}function Oe(e){if(e>0){var t=be();f.save(),f.globalAlpha=c.clamp(e,0,1),f.drawImage(ge(),t.x,t.y,t.w,t.h),f.restore()}}c.vignette=function(e){var t=e===void 0?.5:e;if(!Z){F.vig=t||0;return}Oe(t)};var Le={dust:36,embers:28,bubbles:18,leaves:12,fireflies:22},qe={};function _e(e,t,a,l){t.x=a.x+Math.random()*a.w,t.y=a.y+Math.random()*a.h,l||(e==="leaves"?t.y=a.y-10:(e==="embers"||e==="bubbles")&&(t.y=a.y+a.h+8)),t.ph=Math.random()*6.28,t.rot=Math.random()*6.28,e==="embers"?(t.vx=c.rand(-10,10),t.vy=c.rand(-42,-18),t.r=c.rand(.8,2)):e==="bubbles"?(t.vx=0,t.vy=c.rand(-36,-14),t.r=c.rand(1.5,4.2)):e==="leaves"?(t.vx=c.rand(8,24),t.vy=c.rand(16,30),t.r=c.rand(3,5),t.ci=Math.floor(Math.random()*3)):e==="fireflies"?(t.vx=c.rand(-12,12),t.vy=c.rand(-10,10),t.r=c.rand(1,1.8)):(t.vx=c.rand(-5,5),t.vy=c.rand(-6,3),t.r=c.rand(.6,1.7))}var xe=["#6fae3a","#a8c44c","#d99a3a"];function Fe(e,t){if(Le[e]){var a=qe[e];a||(a=qe[e]={ps:[],t:c.time});var l=c.clamp(c.time-a.t,0,.05),r=be(),i=Math.min(120,t.count||Le[e]),d=c.time;for(a.t=c.time;a.ps.length<i;){var o={};_e(e,o,r,!0),a.ps.push(o)}a.ps.length>i&&(a.ps.length=i),f.save();for(var s=0;s<a.ps.length;s++){var n=a.ps[s];if(n.x+=(n.vx+(e==="leaves"||e==="bubbles"?Math.sin(d*2+n.ph)*14:0))*l,n.y+=n.vy*l,e==="fireflies"||e==="dust"?(n.x<r.x-10?n.x+=r.w+20:n.x>r.x+r.w+10&&(n.x-=r.w+20),n.y<r.y-10?n.y+=r.h+20:n.y>r.y+r.h+10&&(n.y-=r.h+20),e==="fireflies"&&Math.random()<l*.6&&(n.vx=c.rand(-14,14),n.vy=c.rand(-12,12))):(n.y<r.y-14||n.y>r.y+r.h+14||n.x>r.x+r.w+14)&&_e(e,n,r,!1),e==="dust")f.globalAlpha=.2+.4*(.5+.5*Math.sin(d*1.8+n.ph)),u(f,n.x,n.y,n.r,t.color||"#ffefc8");else if(e==="embers")f.globalCompositeOperation="lighter",f.globalAlpha=.5+.5*Math.sin(d*6+n.ph),f.drawImage(me(t.color||"#ff8a2a"),n.x-n.r*4,n.y-n.r*4,n.r*8,n.r*8),u(f,n.x,n.y,n.r*.6,"#ffe6a0"),f.globalCompositeOperation="source-over";else if(e==="fireflies"){var h=Math.max(0,Math.sin(d*1.6+n.ph));if(h=h*h,h<.02)continue;f.globalCompositeOperation="lighter",f.globalAlpha=h,f.drawImage(me(t.color||"#c8ff5a"),n.x-10,n.y-10,20,20),u(f,n.x,n.y,n.r,"#f6ffd0"),f.globalCompositeOperation="source-over"}else e==="bubbles"?(f.globalAlpha=.55,f.strokeStyle=t.color||"#cdeeff",f.lineWidth=.9,f.beginPath(),f.arc(n.x,n.y,n.r,0,Math.PI*2),f.stroke(),u(f,n.x-n.r*.35,n.y-n.r*.35,n.r*.28,"rgba(255,255,255,.8)")):(f.globalAlpha=.85,f.save(),f.translate(n.x,n.y),f.rotate(n.rot+Math.sin(d*2.4+n.ph)*.8),S(f,0,0,n.r,n.r*.45,t.color||xe[n.ci]),f.fillStyle="rgba(0,0,0,.2)",f.fillRect(-n.r,-.25,n.r*2,.5),f.restore())}f.restore()}}c.ambience=function(e,t){if(!Z){F.amb=e?{kind:e,opts:t}:null;return}e&&Fe(e,t||{})},c.shake=function(e,t){oe=e||4,fe=t||.25},c.particles=function(e,t,a){a=a||{};for(var l=a.count||14,r=0;r<l;r++){var i=Math.random()*Math.PI*2,d=(a.speed||90)*(.4+Math.random()*.8);J.push({x:e,y:t,vx:Math.cos(i)*d,vy:Math.sin(i)*d-(a.up||0),life:a.life||.6,max:a.life||.6,c:a.color||"#ffe066",r:a.size||3,grav:a.gravity||0})}};function et(e){for(var t=J.length-1;t>=0;t--){var a=J[t];a.life-=e,a.x+=a.vx*e,a.y+=a.vy*e,a.vy+=a.grav*e,a.life<=0&&J.splice(t,1)}}function tt(){for(var e=0;e<J.length;e++){var t=J[e];f.globalAlpha=Math.max(0,t.life/t.max),c.circle(t.x,t.y,t.r*(.5+t.life/t.max*.5),t.c)}f.globalAlpha=1}var M=null,$=null,j=null,K=null,Se=null;function g(){if(M){M.state==="suspended"&&M.resume();return}try{M=new(window.AudioContext||window.webkitAudioContext),$=M.createGain(),$.gain.value=.5,$.connect(M.destination),j=M.createGain(),j.gain.value=.25,j.connect($),Se&&Ke(Se)}catch(e){M=null}}function w(e,t,a,l,r,i,d){if(M){var o=r||M.currentTime,s=M.createOscillator(),n=M.createGain();s.type=a||"square",s.frequency.setValueAtTime(e,o),d&&s.frequency.exponentialRampToValueAtTime(d,o+t),n.gain.setValueAtTime(1e-4,o),n.gain.exponentialRampToValueAtTime(l||.3,o+.01),n.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(n),n.connect(i||$),s.start(o),s.stop(o+t+.05)}}c.note=function(e,t,a){g(),w(e,t||.2,a||"triangle",.3)};var De={coin:function(e){w(988,.08,"square",.2,e),w(1319,.25,"square",.2,e+.08)},rupee:function(e){w(1175,.07,"triangle",.3,e),w(1568,.2,"triangle",.3,e+.07)},hit:function(e){w(220,.15,"sawtooth",.25,e,null,80)},hurt:function(e){w(330,.12,"square",.25,e,null,110),w(160,.2,"square",.2,e+.1)},jump:function(e){w(330,.18,"triangle",.3,e,null,660)},shoot:function(e){w(880,.12,"square",.15,e,null,220)},step:function(e){w(120,.04,"triangle",.15,e)},door:function(e){w(196,.2,"triangle",.3,e),w(262,.3,"triangle",.3,e+.15)},chest:function(e){[523,659,784,1047].forEach(function(t,a){w(t,.18,"triangle",.28,e+a*.11)})},win:function(e){[392,523,659,784,659,784].forEach(function(t,a){w(t,.2,"square",.18,e+a*.12)})},lose:function(e){[392,330,262,196].forEach(function(t,a){w(t,.28,"triangle",.25,e+a*.2)})},magic:function(e){for(var t=0;t<6;t++)w(700+t*160,.1,"sine",.18,e+t*.04)},match:function(e){w(660,.1,"sine",.3,e),w(990,.2,"sine",.3,e+.08)}};c.sound=function(e){g(),M&&((De[e]||De.coin)(M.currentTime),ue({type:"sound",name:e}))};var at={temple:{bpm:84,wave:"triangle",notes:[5,0,8,12,10,8,5,0,3,0,5,7,8,7,5,0,12,0,10,8,7,0,5,3,5,0,0,0,1,3,5,0]},field:{bpm:120,wave:"square",notes:[12,16,19,16,14,12,9,0,7,9,12,14,16,0,14,12,12,16,19,21,19,16,14,0,12,14,16,14,12,0,0,0]},boss:{bpm:150,wave:"sawtooth",notes:[0,3,0,6,0,3,8,7,0,3,0,6,0,10,8,7,0,3,0,6,0,3,11,10,8,7,6,3,0,0,3,0]},calm:{bpm:72,wave:"sine",notes:[12,0,16,0,19,0,16,0,17,0,21,0,19,16,12,0,14,0,17,0,21,0,19,17,16,0,12,0,7,0,0,0]}};function Ke(e){K&&(clearInterval(K),K=null);var t=at[e];if(!(!t||!M)){var a=60/t.bpm/2,l=0,r=M.currentTime+.1;K=setInterval(function(){for(;r<M.currentTime+.3;){var i=t.notes[l%t.notes.length];i&&w(220*Math.pow(2,i/12),a*1.6,t.wave,.22,r,j),l%4===0&&w(110*Math.pow(2,(t.notes[(l+2)%t.notes.length]||5)%12/12)/2,a*3.5,"triangle",.18,r,j),r+=a,l++}},60)}}c.music=function(e){if(Se=e||null,!e){K&&clearInterval(K),K=null;return}M&&Ke(e)};var U={},lt=0;c.save=function(e,t){var a=JSON.stringify(t===void 0?null:t);if(a.length>2e4)return!1;ue({type:"save",key:String(e),val:a});try{localStorage.setItem("game."+e,a)}catch(l){}return!0},c.load=function(e,t){var a=++lt;U[a]=t,ue({type:"load",key:String(e),id:a}),setTimeout(function(){if(U[a]){var l=null;try{l=JSON.parse(localStorage.getItem("game."+e))}catch(r){}delete U[a],t(l)}},400)},window.addEventListener("message",function(e){var t=e.data;if(!(e.source!==parent||!t||t.__cq!==1||t.type!=="loadResult"||!U[t.id])){var a=U[t.id];delete U[t.id];var l=null;try{l=t.val?JSON.parse(t.val):null}catch(r){}a(l)}});function v(e,t,a){e.fillStyle=a,e.beginPath(),e.moveTo(t[0],t[1]);for(var l=2;l<t.length;l+=2)e.lineTo(t[l],t[l+1]);e.closePath(),e.fill()}function u(e,t,a,l,r){e.fillStyle=r,e.beginPath(),e.arc(t,a,l,0,Math.PI*2),e.fill()}function S(e,t,a,l,r,i){e.fillStyle=i,e.beginPath(),e.ellipse(t,a,l,r,0,0,Math.PI*2),e.fill()}function C(e,t,a,l,r){var i=e.createLinearGradient(0,t,0,a);return i.addColorStop(0,l),i.addColorStop(1,r),i}function b(e,t,a){var l=Math.imul((e|0)+101,374761393)^Math.imul((t|0)+37,668265263)^Math.imul((a|0)+7,1274126177);return l=Math.imul(l^l>>>13,1274126177),l^=l>>>16,(l>>>0)/4294967296}function ie(e,t,a,l,r,i){e.beginPath(),e.moveTo(t+i,a),e.lineTo(t+l-i,a),e.quadraticCurveTo(t+l,a,t+l,a+i),e.lineTo(t+l,a+r-i),e.quadraticCurveTo(t+l,a+r,t+l-i,a+r),e.lineTo(t+i,a+r),e.quadraticCurveTo(t,a+r,t,a+r-i),e.lineTo(t,a+i),e.quadraticCurveTo(t,a,t+i,a),e.closePath()}function Ne(e,t,a,l,r,i,d){for(var o=r,s=i,n=[o,s],h=0;h<4;h++)o+=(b(t,a,l+h)-.3)*d,s+=(b(a,t,l+h)-.5)*d,n.push(o,s);e.lineCap="round",e.lineJoin="round";for(var y=0;y<2;y++){e.strokeStyle=y?"rgba(20,16,10,.55)":"rgba(255,240,210,.14)",e.lineWidth=y?.8:.7,e.beginPath(),e.moveTo(n[0]+(y?0:.6),n[1]+(y?0:.6));for(var p=2;p<n.length;p+=2)e.lineTo(n[p]+(y?0:.6),n[p+1]+(y?0:.6));e.stroke()}}function Be(e,t,a,l,r,i,d){for(var o=0;o<d;o++){var s=r+(b(t,a,l+o)-.5)*10,n=i+(b(a,t,l+o)-.5)*3,h=1.2+b(t,a,l+9+o)*2.2;S(e,s,n,h*1.3,h,"rgba(62,98,38,.6)"),S(e,s-.4,n-.5,h*.7,h*.45,"rgba(140,172,72,.45)")}}function we(e,t,a,l,r,i,d){e.fillStyle=d,e.beginPath(),e.moveTo(t-l,a),e.quadraticCurveTo(t-l*1.15,a-r*.55,t+i,a-r),e.quadraticCurveTo(t+l*1.15,a-r*.55,t+l,a),e.quadraticCurveTo(t,a+l*.5,t-l,a),e.closePath(),e.fill()}var Re={wall:1,floor:1,grass:1,platform:1},Me={},Ce={},Te=0,rt={link:1,darklink:1,chest:1,chest_open:1,cucco:1,ganondorf:1},it={link:1,darklink:1,saria:1,zelda:1,bomb:1,chest:1,octorok:1,cucco:1,ganondorf:1,torch:1};function nt(e,t,a,l){var r=Math.max(1,Math.round(a*A)),i=Math.max(1,Math.round(l*A)),d=e+"|"+(t.r||0)+"|"+(t.c||0)+"|"+(t.edge?1:0)+(t.top===!1?0:1)+"|"+r+"x"+i,o=Ce[d];if(!o){Te>900&&(Ce={},Te=0),o=document.createElement("canvas"),o.width=r,o.height=i;var s=o.getContext("2d");s.scale(r/32,i/32),T[e](s,t),Ce[d]=o,Te++}return o}function He(e,t,a){var l=t.walk?Math.sin(c.time*14)*1.2:0;S(e,16,30,9,2.5,"rgba(0,0,0,.3)"),e.translate(0,l),v(e,[11,26,14,26,14,30,10,30],a.boot),v(e,[18,26,21,26,22,30,18,30],a.boot),v(e,[9,15,23,15,25,27,7,27],C(e,15,27,a.tunic,a.tunic2)),e.fillStyle="#6b3f1d",e.fillRect(8.5,21,15,2.2),u(e,16,11,6.3,a.skin),v(e,[9,9,23,9,24,6,16,1,8,6],a.tunic),v(e,[22,7,29,14,27,15,21,10],a.tunic2),v(e,[9.5,9.5,13,8.5,12,12,9.5,13],a.hair),v(e,[22.5,9.5,19,8.5,20,12,22.5,13],a.hair),u(e,13.6,12,1.1,a.eye),u(e,18.4,12,1.1,a.eye),v(e,[9.3,11,6,9.5,9.5,13],a.skin),v(e,[22.7,11,26,9.5,22.5,13],a.skin),t.shield!==!1&&(v(e,[3,16,9,16,9,24,6,27,3,24],a.shield),e.fillStyle=a.shield2,e.fillRect(5.2,18,1.6,6)),t.attack&&(e.fillStyle="#dfe9f5",e.fillRect(24,12,2.5,14),e.fillStyle="#7a4b1f",e.fillRect(22.5,24,5.5,2))}var T={_missing:function(e){u(e,16,16,12,"#c084fc"),u(e,12,13,2,"#fff"),u(e,20,13,2,"#fff")},link:function(e,t){He(e,t,{tunic:"#2f9e44",tunic2:"#1f6f30",skin:"#f6c9a0",hair:"#f2c94c",eye:"#1d4ed8",boot:"#6b3f1d",shield:"#3b6fb6",shield2:"#c9d6e8"})},darklink:function(e,t){He(e,t,{tunic:"#2a2a3a",tunic2:"#111118",skin:"#6c6c80",hair:"#1c1c28",eye:"#ff3b3b",boot:"#111",shield:"#222",shield2:"#555"})},navi:function(e){var t=Math.sin(c.time*30)*3,a=e.createRadialGradient(16,16,1,16,16,15);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.35,"rgba(140,200,255,.9)"),a.addColorStop(1,"rgba(80,150,255,0)"),e.fillStyle=a,e.fillRect(0,0,32,32),e.globalAlpha=.8,S(e,9,12+t*.3,6,3+Math.abs(t)*.5,"#e6f4ff"),S(e,23,12+t*.3,6,3+Math.abs(t)*.5,"#e6f4ff"),e.globalAlpha=1,u(e,16,16,4,"#ffffff")},rupee:function(e,t){var a={green:["#7cf29a","#1f9d4a"],blue:["#8ec5ff","#1f5fd1"],red:["#ff9a9a","#c81e1e"],gold:["#ffe58a","#c99a06"],purple:["#e0b0ff","#7e22ce"]},l=a[t.color||"green"]||a.green,r=1+Math.sin(c.time*4+(t.c||0))*.04;e.translate(16,16),e.scale(r,1),e.translate(-16,-16),v(e,[16,3,24,10,24,22,16,29,8,22,8,10],C(e,3,29,l[0],l[1])),v(e,[16,7,20,11,20,21,16,25,12,21,12,11],"rgba(255,255,255,.35)"),v(e,[16,3,24,10,20,11,16,7],"rgba(255,255,255,.5)")},heart:function(e,t){var a=t.empty?"#5b2a35":"#ff3b5c";u(e,11,12,6.5,a),u(e,21,12,6.5,a),v(e,[4.8,14,27.2,14,16,27],a),t.empty||u(e,9.5,10,2,"rgba(255,255,255,.6)")},chest:function(e,t){S(e,16,29,13,2.5,"rgba(0,0,0,.3)"),e.fillStyle=C(e,12,28,"#9a5b2a","#5e3414"),e.fillRect(4,13,24,15),e.fillStyle=t.open?"#3b1f0b":C(e,5,13,"#b8743b","#7a4519"),e.fillRect(4,t.open?9:6,24,t.open?4:8),e.fillStyle="#e8b931",e.fillRect(4,12,24,2),e.fillRect(14,11,4,7),e.fillRect(4,13,2,15),e.fillRect(26,13,2,15),t.open&&(e.globalAlpha=.6,v(e,[8,12,24,12,30,-4,2,-4],"#fff6b0"),e.globalAlpha=1)},keese:function(e){var t=Math.sin(c.time*18)*5;v(e,[16,15,4,9+t,1,16+t,8,15,6,20],"#3b2457"),v(e,[16,15,28,9+t,31,16+t,24,15,26,20],"#3b2457"),u(e,16,16,6,"#26173a"),u(e,13.5,15,1.6,"#ff4040"),u(e,18.5,15,1.6,"#ff4040")},octorok:function(e){S(e,16,29,10,2.5,"rgba(0,0,0,.3)"),u(e,16,17,10,"#e05d7a"),u(e,16,15,7,"#f08aa0"),e.fillStyle="#b8355a",e.fillRect(13,24,6,4),u(e,12,15,2.6,"#fff"),u(e,20,15,2.6,"#fff"),u(e,12.5,15.4,1.2,"#222"),u(e,20.5,15.4,1.2,"#222"),S(e,16,21,3,2.4,"#7a1f3a")},skulltula:function(e){e.strokeStyle="#3b2b1b",e.lineWidth=2;for(var t=0;t<4;t++)e.beginPath(),e.moveTo(16,17),e.lineTo(3+t*2,8+t*6),e.stroke(),e.beginPath(),e.moveTo(16,17),e.lineTo(29-t*2,8+t*6),e.stroke();u(e,16,17,9,"#5c4326"),u(e,16,16,5,"#efe6d0"),u(e,14,15,1.3,"#222"),u(e,18,15,1.3,"#222")},tektite:function(e){e.strokeStyle="#1e3a8a",e.lineWidth=2.5,e.beginPath(),e.moveTo(10,18),e.lineTo(3,29),e.moveTo(22,18),e.lineTo(29,29),e.moveTo(12,20),e.lineTo(9,30),e.moveTo(20,20),e.lineTo(23,30),e.stroke(),u(e,16,16,9,"#3b82f6"),u(e,16,15,4.5,"#fbbf24"),u(e,16,15,2,"#111")},wall:function(e,t){var a=t.r||0,l=t.c||0,r=!!t.edge;e.save(),e.beginPath(),e.rect(0,0,32,32),e.clip(),e.fillStyle="#221f19",e.fillRect(0,0,32,32);for(var i=0;i<4;i++)for(var d=r&&i>=2,o=i*8,s=(a*4+i)%2*8,n=-1;n<2;n++){var h=s+n*16,y=b(a*4+i,l*3+n+1,3);if(!(h<=-16)){var p=(d?26:39)+y*11,k=34+b(a*4+i,l*3+n,20)*18;e.fillStyle="hsl("+k.toFixed(1)+","+(9+y*7).toFixed(1)+"%,"+p.toFixed(1)+"%)",ie(e,h+.6,o+.6,14.8,6.8,1.4),e.fill(),e.fillStyle=d?"rgba(255,244,220,.08)":"rgba(255,244,220,.2)",e.fillRect(h+1.4,o+.9,13.2,1.2),e.fillStyle="rgba(0,0,0,.26)",e.fillRect(h+1.4,o+5.6,13.2,1.4),e.fillStyle="rgba(0,0,0,.14)",e.fillRect(h+13.4,o+1.2,1.4,5.6),e.fillStyle="rgba(255,244,220,.07)",e.fillRect(h+.9,o+1.2,1.2,5.4),y>.66&&(u(e,h+4+y*6,o+3.6,.55,"rgba(0,0,0,.28)"),u(e,h+10-y*3,o+4.2,.45,"rgba(255,240,210,.22)"))}}if(r)e.fillStyle=C(e,16,32,"rgba(0,0,0,.1)","rgba(0,0,0,.52)"),e.fillRect(0,16,32,16),e.fillStyle="rgba(255,236,196,.32)",e.fillRect(0,15,32,1.3),e.fillStyle="rgba(0,0,0,.38)",e.fillRect(0,16.3,32,1.7);else{var W=e.createLinearGradient(0,0,32,32);W.addColorStop(0,"rgba(255,250,235,.08)"),W.addColorStop(1,"rgba(0,0,0,.14)"),e.fillStyle=W,e.fillRect(0,0,32,32)}b(a,l,9)<.38&&Be(e,a,l,40,6+b(a,l,41)*20,r?16.5:30,3),b(a,l,11)<.22&&Ne(e,a,l,60,4+b(a,l,61)*20,2+b(a,l,62)*(r?8:20),5),e.restore()},floor:function(e,t){var a=t.r||0,l=t.c||0,r=b(a,l,1),i=70+b(a,l,2)*26,d=b(a,l,3);e.save(),e.beginPath(),e.rect(0,0,32,32),e.clip(),e.fillStyle="#1a1d16",e.fillRect(0,0,32,32);for(var o=d<.2?[[0,0,16,32],[16,0,16,32]]:d<.4?[[0,0,32,16],[0,16,32,16]]:[[0,0,32,32]],s=0;s<o.length;s++){var n=o[s],h=27+r*6+(b(a,l,4+s)-.5)*5,y=e.createLinearGradient(n[0],n[1],n[0]+n[2],n[1]+n[3]);y.addColorStop(0,"hsl("+i.toFixed(1)+",14%,"+(h+4).toFixed(1)+"%)"),y.addColorStop(1,"hsl("+i.toFixed(1)+",11%,"+(h-3).toFixed(1)+"%)"),e.fillStyle=y,ie(e,n[0]+.8,n[1]+.8,n[2]-1.6,n[3]-1.6,3),e.fill(),e.fillStyle="rgba(255,242,215,.09)",e.fillRect(n[0]+2.2,n[1]+1.3,n[2]-4.4,.9),e.fillRect(n[0]+1.3,n[1]+2.2,.9,n[3]-4.4),e.fillStyle="rgba(0,0,0,.2)",e.fillRect(n[0]+2.2,n[1]+n[3]-2.2,n[2]-4.4,.9),e.fillRect(n[0]+n[2]-2.2,n[1]+2.2,.9,n[3]-4.4)}S(e,8+r*16,8+b(a,l,7)*16,8,5.5,"rgba(0,0,0,.07)"),S(e,24-r*14,22-b(a,l,8)*12,6,4,"rgba(255,240,210,.035)");for(var p=0;p<9;p++)u(e,2+b(a,l,50+p)*28,2+b(l,a,50+p)*28,.35+b(a,l,70+p)*.6,b(a,l,30+p)>.5?"rgba(255,240,210,.09)":"rgba(0,0,0,.16)");b(a,l,5)<.18&&Ne(e,a,l,90,6+b(a,l,91)*18,6+b(a,l,92)*18,5),b(a,l,6)<.22&&Be(e,a,l,100,b(a,l,101)<.5?2:30,b(a,l,102)<.5?1.5:30.5,2),e.restore()},grass:function(e,t){e.fillStyle=((t.r||0)+(t.c||0))%2?"#3f8f3a":"#47993f",e.fillRect(0,0,32,32),e.fillStyle="rgba(255,255,255,.08)",e.fillRect(6,8,2,5),e.fillRect(20,18,2,5)},bush:function(e){u(e,10,18,8,"#2f7d32"),u(e,22,18,8,"#2f7d32"),u(e,16,12,9,"#3fa344"),u(e,13,10,3,"rgba(255,255,255,.2)")},tree:function(e){e.fillStyle="#6b4423",e.fillRect(13,18,6,13),u(e,16,12,11,"#2e7d32"),u(e,10,15,7,"#388e3c"),u(e,22,15,7,"#388e3c"),u(e,13,8,4,"rgba(255,255,255,.15)")},torch:function(e,t){var a=(t.c||0)*1.7+(t.r||0)*2.3+(t.phase||0),l=c.time,r=Math.sin(l*17+a)*.5+Math.sin(l*9.3+a*2)*.5,i=Math.sin(l*6+a)*1.6;S(e,16,30.4,9.5,2.4,"rgba(0,0,0,.42)"),v(e,[10.5,30,21.5,30,19.5,18,12.5,18],C(e,18,30,"#8f8676","#463f35")),v(e,[12.5,18,14.5,18,13,30,10.5,30],"rgba(255,240,210,.16)"),v(e,[19.5,18,21.5,30,19,30,18,18],"rgba(0,0,0,.22)"),e.fillStyle=C(e,16,19.5,"#9a9080","#5a5246"),e.fillRect(9,16,14,3.4),e.fillStyle=C(e,27.5,30,"#857c6c","#4a443a"),e.fillRect(9.5,27.5,13,2.6),v(e,[6.5,11.5,25.5,11.5,22,17,10,17],C(e,11.5,17,"#5a4636","#1d1611")),e.fillStyle="#8a6a48",e.fillRect(6.5,11,19,1.3),e.save(),e.globalCompositeOperation="lighter";var d=e.createRadialGradient(16,6,1,16,6,17);d.addColorStop(0,"rgba(255,190,90,"+(.5+r*.08)+")"),d.addColorStop(1,"rgba(255,110,20,0)"),e.fillStyle=d,e.fillRect(-1,-11,34,34),e.restore();var o=14+r*2.2;we(e,16,11.5,6.5,o,i,"#d8401a"),we(e,16,11.5,4.8,o*.78,i*.8,"#ff8a1f"),we(e,16,11.5,2.8,o*.48,i*.5,"#ffe9a6"),u(e,16+i*1.6,11.5-o-2-(l*9+a)%4,.6,"rgba(255,210,120,.8)")},door:function(e,t){if(e.fillStyle=C(e,0,32,"#8d8473","#4f4a40"),e.fillRect(0,0,32,32),e.fillStyle="rgba(255,244,220,.18)",e.fillRect(0,0,32,1.5),e.fillRect(0,0,1.5,32),e.fillStyle="rgba(0,0,0,.3)",e.fillRect(30.5,0,1.5,32),e.beginPath(),e.arc(16,15,11.5,Math.PI,0),e.lineTo(27.5,32),e.lineTo(4.5,32),e.closePath(),e.fillStyle="#2d2922",e.fill(),e.beginPath(),e.arc(16,15,10,Math.PI,0),e.lineTo(26,32),e.lineTo(6,32),e.closePath(),t.locked)e.fillStyle=C(e,5,32,"#a06c38","#5e3c1a"),e.fill(),e.fillStyle="rgba(0,0,0,.3)",e.fillRect(11,6,1,26),e.fillRect(16,5,1,27),e.fillRect(21,6,1,26),e.fillStyle="#3a3a40",e.fillRect(6,12,20,2),e.fillRect(6,24,20,2),u(e,16,19,3.4,"#e8b931"),e.fillStyle="#5b4a12",e.fillRect(15.2,18.5,1.6,4);else{var a=e.createLinearGradient(0,5,0,32);a.addColorStop(0,"#04060a"),a.addColorStop(.7,"#0b1622"),a.addColorStop(1,"#1d3a52"),e.fillStyle=a,e.fill(),e.fillStyle="rgba(140,210,255,.18)",e.fillRect(7,28,18,4)}e.strokeStyle="rgba(0,0,0,.35)",e.lineWidth=.8;for(var l=1;l<6;l++){var r=Math.PI+l*Math.PI/6;e.beginPath(),e.moveTo(16+Math.cos(r)*10,15+Math.sin(r)*10),e.lineTo(16+Math.cos(r)*14.5,15+Math.sin(r)*14.5),e.stroke()}v(e,[13,.5,19,.5,18,5,14,5],"#a99e88"),e.fillStyle="rgba(0,0,0,.25)",e.fillRect(14,4,4,1)},key:function(e){u(e,11,16,6,"#e8b931"),u(e,11,16,2.5,"#5b4a12"),e.fillStyle="#e8b931",e.fillRect(16,14.5,12,3),e.fillRect(24,17,2.5,5),e.fillRect(20,17,2.5,4)},lava:function(e,t){e.fillStyle="#c2410c",e.fillRect(0,0,32,32);var a=c.time*2+(t.c||0);u(e,8+Math.sin(a)*3,10,4,"#fb923c"),u(e,22,22+Math.cos(a)*3,5,"#fdba74")},water:function(e,t){e.fillStyle="#1e5fa8",e.fillRect(0,0,32,32),e.fillStyle="rgba(255,255,255,.25)";var a=c.time*3+(t.c||0);e.fillRect(4+Math.sin(a)*3,9,10,2),e.fillRect(16+Math.cos(a)*3,21,10,2)},fairy:function(e){T.navi(e,{})},star:function(e){v(e,[16,2,20,12,30,12,22,18,25,29,16,22,7,29,10,18,2,12,12,12],"#ffe066")},light:function(e){var t=e.createRadialGradient(16,16,1,16,16,14);t.addColorStop(0,"#fff"),t.addColorStop(.4,"#9be7ff"),t.addColorStop(1,"rgba(80,180,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32)},fireball:function(e){var t=e.createRadialGradient(16,16,1,16,16,14);t.addColorStop(0,"#fff7c2"),t.addColorStop(.4,"#ff8a1f"),t.addColorStop(1,"rgba(255,60,0,0)"),e.fillStyle=t,e.fillRect(0,0,32,32)},platform:function(e,t){var a=t.r||0,l=t.c||0;e.save(),e.beginPath(),e.rect(0,-4,32,36),e.clip(),e.fillStyle=C(e,0,32,"#8d5c30","#4a2d16"),e.fillRect(0,0,32,32),e.fillStyle="rgba(0,0,0,.14)",e.fillRect(0,17+b(a,l,1)*7,32,1.2);for(var r=0;r<4;r++){var i=3+b(a,l,10+r)*26,d=(t.top===!1?3:12)+b(l,a,10+r)*16,o=1.2+b(a,l,20+r)*1.8;S(e,i,d,o*1.3,o,"rgba(58,38,22,.7)"),S(e,i-.4,d-.5,o*.7,o*.4,"rgba(255,220,170,.16)")}if(t.top!==!1){e.fillStyle="rgba(0,0,0,.22)",e.fillRect(0,8,32,3),e.fillStyle=C(e,0,9,"#86d452","#3d8c2a"),e.beginPath(),e.moveTo(0,0),e.lineTo(32,0),e.lineTo(32,7.5);for(var s=32;s>=0;s-=4)e.lineTo(s,7.5+b(l,s,3)*2.5);e.closePath(),e.fill(),e.fillStyle="#b4ec78",e.fillRect(0,0,32,1.6),e.fillStyle="#5fb33a";for(var n=0;n<7;n++){var h=1+n*4.6+b(a,l,30+n)*2;v(e,[h,1,h+1.2,-2.5-b(l,a,40+n)*1.5,h+2.4,1],"#6cc23f")}}e.restore()},cucco:function(e){S(e,16,29,8,2,"rgba(0,0,0,.25)"),S(e,15,19,9,7,"#fafafa"),u(e,22,12,5,"#fafafa"),v(e,[26,12,30,13,26,14],"#f59e0b"),u(e,21,7,2.2,"#ef4444"),u(e,23,11,1,"#111"),e.fillStyle="#f59e0b",e.fillRect(12,25,1.5,4),e.fillRect(17,25,1.5,4)},ganondorf:function(e){S(e,16,30,10,2.5,"rgba(0,0,0,.35)"),v(e,[5,30,8,12,24,12,27,30],"#3b1d2e"),v(e,[9,13,23,13,24,27,8,27],"#5b4a3a"),u(e,16,9,6.5,"#7a5a3a"),v(e,[9,7,16,1,23,7,22,9,10,9],"#c0392b"),u(e,13.6,10,1.2,"#ffd700"),u(e,18.4,10,1.2,"#ffd700"),u(e,16,19,2.2,"#e8b931")},gohma:function(e){S(e,16,18,13,9,"#4d5d1f"),u(e,16,14,6,"#ffef5a"),u(e,16,14,2.5,"#c81e1e"),e.strokeStyle="#2f3a12",e.lineWidth=2;for(var t=0;t<3;t++)e.beginPath(),e.moveTo(8,20),e.lineTo(1,22+t*4),e.moveTo(24,20),e.lineTo(31,22+t*4),e.stroke()},gem0:function(e,t){T.rupee(e,{color:"green",c:t.c})},gem1:function(e,t){T.rupee(e,{color:"blue",c:t.c})},gem2:function(e,t){T.rupee(e,{color:"red",c:t.c})},gem3:function(e,t){T.rupee(e,{color:"gold",c:t.c})},gem4:function(e,t){T.rupee(e,{color:"purple",c:t.c})},gem5:function(e){T.heart(e,{})},cloud:function(e){e.globalAlpha=.85,u(e,10,18,7,"#fff"),u(e,18,14,9,"#fff"),u(e,25,19,6,"#fff"),e.globalAlpha=1},saria:function(e,t){var a=t.walk?Math.sin(c.time*14)*1.2:0;S(e,16,30,9,2.5,"rgba(0,0,0,.3)"),e.translate(0,a),v(e,[11,26,14,26,14,30,10,30],"#5a3a1a"),v(e,[18,26,21,26,22,30,18,30],"#5a3a1a"),v(e,[9,15,23,15,25,27,7,27],C(e,15,27,"#4cbf5a","#23803a")),e.fillStyle="#c98a3a",e.fillRect(8.5,21,15,2),u(e,16,11.5,6.3,"#f6cfa6"),v(e,[8.6,13.5,8.8,7,12,3.6,16,2.8,20,3.6,23.2,7,23.4,13.5,21.4,10.4,18.6,8.2,13.4,8.2,10.6,10.4],"#3ccf6e"),v(e,[10,6.6,22,6.6,21.6,8.2,10.4,8.2],"#ff8a3d"),v(e,[12.5,4.4,16,3.4,19,4.4,16,5],"rgba(255,255,255,.35)"),u(e,13.6,12.3,1.1,"#2a7a3a"),u(e,18.4,12.3,1.1,"#2a7a3a"),v(e,[9.3,11.5,6,10,9.5,13.5],"#f6cfa6"),v(e,[22.7,11.5,26,10,22.5,13.5],"#f6cfa6"),S(e,16,15,1.4,.7,"#d0605a"),t.attack&&(e.fillStyle="#c98a3a",e.fillRect(24,13,2.2,10),u(e,25.1,12.5,2.4,"#9be7ff"))},zelda:function(e,t){var a=t.walk?Math.sin(c.time*14)*1:0;S(e,16,30,10,2.5,"rgba(0,0,0,.3)"),e.translate(0,a),v(e,[10.5,16,21.5,16,27,30,5,30],C(e,16,30,"#fbf6ff","#d8c8e8")),v(e,[12.5,16,19.5,16,22,30,10,30],C(e,16,30,"#f59cc2","#c2507f")),v(e,[13.5,21,18.5,21,17.4,29,14.6,29],"#7b3fae"),v(e,[16,22.6,17.4,25,14.6,25],"#ffd84a"),e.fillStyle="#e8b931",e.fillRect(11.3,19.6,9.4,1.6),u(e,10.4,17,2.7,"#fff"),u(e,21.6,17,2.7,"#fff"),v(e,[9,19,9.4,9,12,5,16,3.6,20,5,22.6,9,23,19,20.6,15,20.4,9.6,11.6,9.6,11.4,15],"#f2c94c"),u(e,16,11.2,5.8,"#f8d6b4"),v(e,[11,9.6,12.4,6.2,16,5,19.6,6.2,21,9.6,16,7.6],"#f2c94c"),v(e,[12,6.2,16,4,20,6.2,16,5.4],"#ffd84a"),u(e,16,4.9,1.1,"#ff4d6d"),u(e,13.9,11.8,1,"#2563eb"),u(e,18.1,11.8,1,"#2563eb"),v(e,[10.6,11,7.4,9.4,10.6,13],"#f8d6b4"),v(e,[21.4,11,24.6,9.4,21.4,13],"#f8d6b4"),S(e,16,14.6,1.3,.6,"#d0605a"),t.attack&&(u(e,26,14,3.2,"rgba(155,231,255,.6)"),u(e,26,14,1.6,"#fff"))},bomb:function(e){S(e,16,30,9,2.2,"rgba(0,0,0,.3)");var t=e.createRadialGradient(12,14,1,16,18,12);t.addColorStop(0,"#5a7ad8"),t.addColorStop(1,"#13204a"),u(e,16,18,11,t),e.fillStyle="#9aa4b8",e.fillRect(13,5,6,3.4),e.strokeStyle="#d8c39a",e.lineWidth=1.4,e.beginPath(),e.moveTo(16,5),e.quadraticCurveTo(18,1,22,2),e.stroke();var a=1.6+Math.sin(c.time*30)*.6;u(e,22.5,2,a+1,"rgba(255,140,40,.7)"),u(e,22.5,2,a*.6,"#fff4b0"),S(e,11.5,13,3,2,"rgba(255,255,255,.35)")},rock:function(e){S(e,16,28,8,2,"rgba(0,0,0,.25)"),v(e,[7,18,10,9,18,6,25,10,26,19,20,25,11,25],C(e,6,25,"#b9b2a6","#5f584e")),v(e,[10,11,17,8,15,12,11,14],"rgba(255,255,255,.3)")},flag:function(e){e.fillStyle="#d9d2c0",e.fillRect(7,2,2.4,28);var t=Math.sin(c.time*6)*1.5;v(e,[9.4,3,27,6+t,26,10+t,27,14+t,9.4,15],"#2f9e44"),v(e,[14,6.5,18,6.5,16,10.5],"#ffd84a"),S(e,8.2,30,5,1.6,"rgba(0,0,0,.3)")},sign:function(e){e.fillStyle="#6b4423",e.fillRect(14,16,4,14),e.fillStyle="#a0703c",e.fillRect(4,6,24,12),e.fillStyle="#5b3a1a",e.fillRect(8,10,16,1.5),e.fillRect(8,13,12,1.5)}};c.sprites=T;for(var Je in Re)Me[Je]=T[Je];c.hasArt=function(e){var t=X(e);return!!(t||T[e])}})();';var As="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:",Ur="(function(){function post(m){try{m.__cq=1;parent.postMessage(m,'*')}catch(e){}}window.addEventListener('error',function(e){post({type:'error',message:String(e.message||e),line:e.lineno||0})});window.addEventListener('unhandledrejection',function(e){var r=e.reason;post({type:'error',message:String(r&&r.message||r),line:0})});['log','warn','error'].forEach(function(k){var o=console[k];console[k]=function(){var t=[].map.call(arguments,function(a){try{return typeof a==='object'?JSON.stringify(a):String(a)}catch(x){return String(a)}}).join(' ');post({type:'log',level:k,text:t.slice(0,300)});try{o.apply(console,arguments)}catch(x){}}});['click','keydown','pointerdown'].forEach(function(t){window.addEventListener(t,function(){post({type:'interact',kind:t})},true)});document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(a){var h=a.getAttribute('href')||'';if(h.charAt(0)!=='#'){e.preventDefault();post({type:'blockedLink'})}}},true);var gs=0,gn=0;window.__cqLG=function(){if(!gs){gs=performance.now();Promise.resolve().then(function(){gs=0})}if((++gn&1023)===0&&performance.now()-gs>1200){gs=0;post({type:'loop'});throw new Error('This loop ran too long, so Code Quest stopped it.')}};var _si=window.setInterval,_st=window.setTimeout,nI=0,nT=0,tW=Date.now();window.setInterval=function(f,ms){if(++nI>60){post({type:'flood'});throw new Error('Too many timers at once, so Code Quest stopped them.')}return _si.call(window,f,Math.max(16,+ms||0))};window.setTimeout=function(f,ms){var n=Date.now();if(n-tW>1000){tW=n;nT=0}if(++nT>400){post({type:'flood'});throw new Error('Too many timers at once, so Code Quest stopped them.')}return _st.call(window,f,ms)};_si.call(window,function(){post({type:'beat'});var q=window.quest;if(!q||window.__cqCheck)return;if(q.won===true&&!window.__cqW){window.__cqW=1;post({type:'won'})}var p=q.player;if(p&&typeof p.x==='number'){if(p.x>140||p.y>140)window.__cqAway=1;if(window.__cqAway&&p.x<40&&p.y<40&&!window.__cqC){window.__cqC=1;post({type:'corner'})}}},250);post({type:'hello'});window.addEventListener('load',function(){post({type:'ready'})})})();",Vr='<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="'+As+'"><meta name="viewport" content="width=device-width,initial-scale=1"><script>'+Ur+"<\/script>",$n={};function ei(t){$n=t||{}}var ti=t=>t.replace(/</g,"\\u003c");function Bo(t){return String(t||"").replace(/<!DOCTYPE[^>]*>/i,"").replace(/<base\b[^>]*>/gi,"").replace(/<meta[^>]+http-equiv\s*=\s*["']?refresh[^>]*>/gi,"").replace(/\s(href|src|action|formaction|poster|background)\s*=\s*(["'])\s*(https?:|\/\/|ftp:|wss?:)[^"']*\2/gi," data-blocked-$1=$2removed$2").replace(/\starget\s*=\s*(["'])[^"']*\1/gi,"").replace(/<link\b[^>]*>/gi,"")}function Zr(t,e){let o=0,a=null;for(let n=e;n<t.length;n++){let i=t[n];if(a){if(i==="\\"){n++;continue}i===a&&(a=null);continue}if(i==='"'||i==="'"||i==="`"){a=i;continue}if(i==="(")o++;else if(i===")"&&(o--,o===0))return n}return-1}function Jr(t){let e=[],o=0,a=null,n=0;for(let i=0;i<t.length;i++){let r=t[i];if(a){if(r==="\\"){i++;continue}r===a&&(a=null);continue}if(r==='"'||r==="'"||r==="`"){a=r;continue}r==="("||r==="["||r==="{"?o++:r===")"||r==="]"||r==="}"?o--:r===";"&&o===0&&(e.push(t.slice(n,i)),n=i+1)}return e.push(t.slice(n)),e}function Xr(t){let e="",o=0,a=/\b(while|for)\s*\(|\bdo\s*\{/g,n;for(;n=a.exec(t);){let r=t.slice(0,n.index).lastIndexOf(`
`)+1,c=t.slice(r,n.index);if(/\/\//.test(c.replace(/(['"`])(?:\\.|(?!\1).)*\1/g,""))||(c.match(/'/g)||[]).length%2||(c.match(/"/g)||[]).length%2)continue;if(n[0].startsWith("do")){e+=t.slice(o,n.index)+"do{__cqLG();",o=n.index+n[0].length;continue}let h=n.index+n[0].length-1,l=Zr(t,h);if(l<0)continue;let u=t.slice(h+1,l),d;if(n[1]==="while")d="__cqLG() || ("+(u.trim()||"true")+")";else{let p=Jr(u);p.length===3?d=p[0]+"; __cqLG() || ("+(p[1].trim()||"true")+"); "+p[2]:d=null}if(d!=null)e+=t.slice(o,h+1)+d+")",o=l+1,a.lastIndex=l+1;else{let y=t.slice(l+1).match(/^\s*\{/);y&&(e+=t.slice(o,l+1)+y[0]+"__cqLG();",o=l+1+y[0].length,a.lastIndex=o)}}return e+t.slice(o)}function $r(t){return t.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi,(e,o,a)=>{if(/\bsrc\s*=/.test(o))return e;let n;try{n=Xr(a)}catch{n=a}return"<script"+o+">"+n+"<\/script>"})}function Ro(t){return/\bQ\.game\s*\(/.test(t||"")}function oi(t){let e={};for(let[o,a]of Object.entries($n)){let n=o.replace(/^bg\./,"").replace(/_.*$/,"");t.includes(n)&&(e[o]=a)}return e}function ai(t,e={}){let o=$r(Bo(t)),a=Vr+(e.check?"<script>window.__cqCheck=true;<\/script>":"");return(e.game||Ro(t))&&(a+="<script>window.ASSETS="+ti(JSON.stringify(oi(t)))+";<\/script><script>"+xs+"<\/script>"),a+o+(e.extra?"<script>"+e.extra+"<\/script>":"")}function Tt(t,e){let o=String(e||"My Code Quest game").replace(/[<>&"]/g,""),a=Bo(t),n='<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+As+'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+o+"</title>";return Ro(t)&&(n+="<script>window.ASSETS="+ti(JSON.stringify(oi(t)))+";<\/script><script>"+xs+"<\/script>"),n+"</head><body>"+a+"</body></html>"}var Po=new Map;window.addEventListener("message",t=>{let e=t.data;if(!(!e||e.__cq!==1)){for(let[o,a]of Po)if(t.source===o){a(e,o);return}}});function Ss(t){let e=document.createElement("iframe");return e.setAttribute("sandbox","allow-scripts"),e.setAttribute("referrerpolicy","no-referrer"),e.setAttribute("allow",""),e.setAttribute("title","App preview"),e.className=t||"sandbox",e}function Le(t,e={}){let o=null,a=!1,n=0,i=null,r=!1;function c(){o=Ss("sandbox"),t.appendChild(o)}function h(){o&&(Po.delete(o.contentWindow),o.remove(),o=null),i&&(clearInterval(i),i=null),t.querySelectorAll("iframe.sandbox").forEach(M=>M.remove()),t.querySelectorAll(".sandbox-stopped").forEach(M=>M.remove())}function l(M,q={}){h(),c(),a=!0;let A=o.contentWindow;Po.set(A,async m=>{if(m.type==="error")e.onError&&e.onError(String(m.message||""),m.line|0);else if(m.type==="log")e.onLog&&e.onLog(m.level,String(m.text||""));else if(m.type==="interact")e.onInteract&&e.onInteract(m.kind);else if(m.type==="loop")e.onLoop&&e.onLoop();else if(m.type==="flood")u("flood");else if(m.type==="blockedLink")e.onBlocked&&e.onBlocked();else if(m.type==="beat"||m.type==="hello")n=Date.now();else if(m.type==="won")e.onWon&&e.onWon();else if(m.type==="corner")e.onCorner&&e.onCorner();else if(m.type==="ready")n=Date.now(),r=!0;else if(m.type==="sound")e.onSound&&e.onSound(m.name);else if(m.type==="save"&&e.onSave)e.onSave(String(m.key).slice(0,60),String(m.val).slice(0,2e4));else if(m.type==="load"&&e.onLoad){let C=await e.onLoad(String(m.key).slice(0,60));try{A.postMessage({__cq:1,type:"loadResult",id:m.id,val:C==null?null:String(C)},"*")}catch{}}}),o.srcdoc=ai(M,q),n=Date.now(),r=!1;let E=Date.now();return i=setInterval(()=>{let m=Date.now(),C=m-E-300;E=m,C>250&&(n+=C);let T=r&&Ma===0?1500:6e3;a&&m-n>T&&u("heartbeat")},300),o}function u(M){a&&(a=!1,h(),d(),e.onRunaway&&e.onRunaway(M))}function d(M){let q=Ss("sandbox");q.srcdoc='<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="'+As+'"><body style="margin:0;background:#1b1a17"></body>',t.appendChild(q),o=q;let A=document.createElement("div");A.className="sandbox-stopped",A.textContent=M||"Stopped. Press \u25B6 Run to start again.",t.appendChild(A)}function p(){a=!1,h(),d()}function y(){t.querySelectorAll(".sandbox-stopped").forEach(M=>M.remove())}return{run:(M,q)=>(y(),l(M,q)),stop:p,get running(){return a},get frame(){return o},destroy:()=>{a=!1,h()}}}var el="const $=(s)=>document.querySelector(s),$$=(s)=>Array.from(document.querySelectorAll(s));const wait=(ms)=>new Promise(r=>setTimeout(r,ms));const text=()=>(document.body?document.body.innerText:'');const click=(s)=>{const el=typeof s==='string'?$(s):s;if(!el)return false;el.click();return true};const clickText=(t)=>{t=t.toLowerCase();const el=$$('button,[onclick],a,.btn,div,span,li').reverse().find(e=>e.children.length<3&&(e.innerText||'').toLowerCase().includes(t));if(el){el.click();return true}return false};const key=(code,k)=>{const o={code:code,key:k||({Space:' ',ArrowLeft:'ArrowLeft',ArrowRight:'ArrowRight',ArrowUp:'ArrowUp',ArrowDown:'ArrowDown',Enter:'Enter'}[code]||code.replace('Key','').toLowerCase()),bubbles:true};(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',o));return o};const keyup=(code)=>{(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keyup',{code:code,bubbles:true}))};const hold=async(code,ms)=>{key(code);await wait(ms||300);keyup(code)};",Ma=0;function Ze(t,e,o=4e3){return Ma++,new Promise(a=>{let n=Ss("sandbox-hidden");n.style.cssText="position:fixed;left:0;top:0;width:480px;height:400px;opacity:0;pointer-events:none;z-index:-1;border:0",document.body.appendChild(n);let i=!1,r=u=>{i||(i=!0,Ma=Math.max(0,Ma-1),Po.delete(n.contentWindow),n.remove(),a(u))},c=!1,h=!1;Po.set(n.contentWindow,u=>{u.type==="error"?c=!0:u.type==="sound"?h=!0:u.type==="check"&&r(!!u.ok&&!(e.noErrors&&c)&&(!e.sound||h))});let l=el+"(async()=>{let ok=false;try{await wait("+(e.delay||350)+");ok=await (async()=>{"+e.run+"})()}catch(e){ok=false}parent.postMessage({__cq:1,type:'check',ok:!!ok},'*')})();";n.srcdoc=ai(t,{extra:l,check:!0}),setTimeout(()=>r(!1),e.timeout||o)})}function La(t){let e=String(t||"").replace(/^Uncaught\s+/,"").replace(/^\w*Error:\s*/,""),o;return(o=e.match(/^(\S+) is not defined/))?{title:'Unknown name: "'+o[1]+'"',text:'The code used the name "'+o[1]+'", but it was never made. It might be a typo, or the code forgot to create it.',tip:'Tell the AI: "It says '+o[1]+' is not defined. Please fix it."'}:(o=e.match(/Cannot read propert(?:y|ies) of (null|undefined)(?: \(reading '([^']+)'\))?/))?{title:"The code looked for something that isn\u2019t there",text:"It tried to use "+(o[2]?'"'+o[2]+'"':"a part")+" on something that doesn\u2019t exist ("+o[1]+"). Often it looked for a piece of the page with the wrong name.",tip:'Tell the AI: "It says: Cannot read properties of '+o[1]+'. Please fix it."'}:(o=e.match(/Cannot set propert(?:y|ies) of (null|undefined)/))?{title:"Changing something that isn\u2019t there",text:"The code tried to change a page part that doesn\u2019t exist ("+o[1]+").",tip:"Check the names match, then ask the AI to fix it."}:(o=e.match(/([\w.$]+) is not a function/))?{title:"Not a function",text:'The code tried to run "'+o[1]+'" like an action, but it isn\u2019t one. Maybe the name is spelled wrong.',tip:'Ask: "Why is '+o[1]+' not a function?"'}:/Unexpected token|Unexpected end of input|missing \) after|Invalid or unexpected token|Unexpected identifier|Unexpected string|Unexpected number|Unterminated/i.test(e)?{title:"A typo the computer can\u2019t read",text:"Something is missing or extra, like a bracket ) } ] or a quote mark. Computers need every symbol to be exact.",tip:"Tell the AI the line number and ask it to fix the typo."}:/Assignment to constant variable/.test(e)?{title:"Changing a const",text:'The code tried to change a "const" box, and const boxes can\u2019t change. "let" boxes can.',tip:"Ask the AI to use let for things that change."}:/has already been declared/.test(e)?{title:"Same name made twice",text:"The code made the same name two times. Each name can only be made once.",tip:"Ask the AI to remove the extra one."}:/Maximum call stack/.test(e)?{title:"A function that never stops calling itself",text:"A function kept calling itself over and over, like two mirrors facing each other.",tip:"Ask the AI to give it a way to stop."}:/loop ran too long/.test(e)?{title:"A never-ending loop",text:"A loop kept going forever, so Code Quest stopped it to keep everything safe.",tip:'Ask the AI: "Make sure the loop stops."'}:/Content Security Policy|Refused to|Failed to fetch|NetworkError/i.test(e)?{title:"Internet is blocked here",text:"The app tried to reach the internet. Code Quest blocks that so your apps stay safe.",tip:"Ask the AI to make it work without the internet."}:/SecurityError|localStorage|sandboxed/i.test(e)?{title:"Locked box",text:"The app tried to open a locked box (saved data). Apps here run in a safe box and can\u2019t do that.",tip:"For games, ask the AI to use Q.save and Q.load."}:/is not iterable/.test(e)?{title:"Not a list",text:"The code tried to go through something one by one, but it isn\u2019t a list.",tip:'Ask the AI: "Why is this not a list?"'}:/before initialization/.test(e)?{title:"Used too early",text:"The code used a name before it was made. Order matters: make it first, then use it.",tip:"Ask the AI to move that line higher up."}:/Invalid left-hand side in assignment/.test(e)?{title:"Backwards =",text:"The code tried to put a value into something that can\u2019t hold it. Maybe = and == got mixed up.",tip:"Ask the AI to check the = signs."}:/is not a constructor/.test(e)?{title:"Can\u2019t make one of those",text:'The code used "new" with something that can\u2019t make new things.',tip:'Ask the AI to fix the "new" line.'}:/Too many timers/.test(e)?{title:"Too many timers",text:"The app started hundreds of timers at once, so Code Quest stopped it.",tip:"Ask the AI to use one timer, not many."}:/Illegal return|await is only valid/.test(e)?{title:"A word in the wrong place",text:"A special word (return or await) is used where it isn\u2019t allowed.",tip:"Tell the AI the line number and ask it to fix it."}:{title:"Something went wrong",text:'The computer said: "'+e.slice(0,160)+'"',tip:"Ask the AI to explain what this means."}}var F=String.raw,pe={t:"I tried it myself in the preview"},Se={t:"I played it and it works"},io=(t,e)=>({t,auto:{run:e||"return true;",noErrors:!0}}),No={dekuTree:{name:"Great Deku Tree",color:"#5b7f3a"},saria:{name:"Saria",color:"#3fae49"},zelda:{name:"Princess Zelda",color:"#c58be8"},impa:{name:"Impa",color:"#7a6cc4"},darunia:{name:"Darunia",color:"#c0602c"},ruto:{name:"Princess Ruto",color:"#4aa3df"},malon:{name:"Malon",color:"#e2683c"},kaepora:{name:"Kaepora Gaebora",color:"#9b7b52"},navi:{name:"Navi",color:"#7cc4ff"}},Ia={gohma:"Queen Gohma",kingDodongo:"King Dodongo",barinade:"Barinade",phantomGanon:"Phantom Ganon",volvagia:"Volvagia",morpha:"Morpha",bongoBongo:"Bongo Bongo",twinrova:"Twinrova",darkLink:"Dark Link",ganondorf:"Ganondorf"},Go={kokiriEmerald:"Kokiri Emerald",goronRuby:"Goron Ruby",zoraSapphire:"Zora Sapphire",forestMedallion:"Forest Medallion",fireMedallion:"Fire Medallion",waterMedallion:"Water Medallion",shadowMedallion:"Shadow Medallion",spiritMedallion:"Spirit Medallion",lightMedallion:"Light Medallion",heartContainer:"Heart Container",triforce:"Golden Triforce"},jt=[{id:"deku",trail:"vibe",name:"Inside the Deku Tree",topic:"What code is",mentor:"dekuTree",boss:"gohma",reward:"kokiriEmerald",bg:"bg.temple.deku"},{id:"dodongo",trail:"vibe",name:"Dodongo's Cavern",topic:"Your AI helper and your first app",mentor:"darunia",boss:"kingDodongo",reward:"goronRuby",bg:"bg.temple.dodongo"},{id:"jabu",trail:"vibe",name:"Jabu-Jabu's Belly",topic:"Building blocks 1: variables, events, if, loops",mentor:"ruto",boss:"barinade",reward:"zoraSapphire",bg:"bg.temple.jabu"},{id:"forest",trail:"vibe",name:"Forest Temple",topic:"Building blocks 2: functions, lists, random, timers",mentor:"saria",boss:"phantomGanon",reward:"forestMedallion",bg:"bg.temple.forest"},{id:"shadow",trail:"vibe",name:"Shadow Temple",topic:"Debugging and planning",mentor:"impa",boss:"bongoBongo",reward:"shadowMedallion",bg:"bg.temple.shadow"},{id:"spirit",trail:"vibe",name:"Spirit Temple",topic:"Projects",mentor:"malon",boss:"twinrova",reward:"spiritMedallion",bg:"bg.temple.spirit"},{id:"tower",trail:"vibe",name:"Ganon's Tower",topic:"Capstone: your own app",mentor:"zelda",boss:"ganondorf",reward:"triforce",bg:"bg.temple.ganon"},{id:"fire",trail:"game",name:"Fire Temple",topic:"Game loop, moving, walls, score, hearts",mentor:"darunia",boss:"volvagia",reward:"fireMedallion",bg:"bg.temple.fire"},{id:"water",trail:"game",name:"Water Temple",topic:"Enemies, levels, sound, juice",mentor:"ruto",boss:"morpha",reward:"waterMedallion",bg:"bg.temple.water"},{id:"gerudo",trail:"game",name:"Gerudo Training Ground",topic:"Menus, saving and new game types",mentor:"kaepora",boss:"darkLink",reward:"lightMedallion",bg:"bg.temple.spirit"},{id:"castle",trail:"game",name:"Ganon's Castle",topic:"Capstone: a temple of your own",mentor:"zelda",boss:"ganondorf",reward:"triforce",bg:"bg.temple.ganon"}],ro=[{id:"v1",unit:"deku",title:"Exact instructions",mentor:"dekuTree",kind:"puzzle",words:!0,navi:"Hey, listen! A robot does EXACTLY what you say, nothing more. An AI helper is different: it guesses the gaps. So: be exact!",challenge:"Tell Link exactly how to walk to the treasure chest. Tap the arrows to build the steps, then press Go! Then tell him in WORDS.",puzzles:[{mode:"abs",grid:["L.#..","..#..",".....",".##.C","....."]}],checks:[{t:"Link reached both chests",auto:{puzzle:!0}},{t:"I counted the squares before pressing Go"}],why:{q:"Why did Link reach the chest?",chips:["Every step was exact","Link guessed the way","I pressed Go a lot"],good:[0]}},{id:"v6",unit:"deku",title:"A button that says hi",mentor:"dekuTree",kind:"build",navi:"Here\u2019s a real app! It has a button, but clicking it does nothing yet. Read the code: can you find the button? Now ask the AI to make it say hi.",challenge:'Make the button show "Hi, hero!" when you click it.',start:"hi0",slot:"Hi, hero!",suggest:'When I click the button, show the words "Hi, hero!" under it.',coach:["What exact words should it say?","When should the words appear?","Where should the words show up?"],mock:{reply:'I added a click listener. Now when you click, the message says "Hi, hero!".',code:"hi1"},tour:[["addEventListener","This line LISTENS for a click, like a guard waiting for a knock."],["textContent","textContent changes the words on the page."]],checks:[{t:"Clicking the button shows a greeting",auto:{run:F`const before=text();document.querySelector('button').click();await wait(150);return text().length>before.length;`}},io("No errors"),pe],why:{q:"Why did that work?",chips:["I said the exact words","I said when it should happen","The AI guessed"],good:[0,1]}},{id:"v4",unit:"deku",title:"Meet your AI helper",mentor:"saria",kind:"cards",navi:"Your AI helper is like a super-fast builder that reads your words. It can write code, but it can\u2019t read your mind, and sometimes it makes mistakes. You are the boss: you test what it builds.",challenge:"Sort the cards: can your AI helper do this?",cards:[["Write code for a button",!0,"Yes! Writing code from your words is its job."],["Know what you want without you saying it",!1,"Nope. It only knows what you tell it, so be clear."],["Make a mistake sometimes",!0,"Yes, it can be wrong. That\u2019s why you always test."],["Test your app for you and promise it works",!1,"You are the tester! Always try it yourself."],["Change one thing when you ask clearly",!0,"Yes, and one change at a time works best."],["Keep your password or home address safe",!1,"Never put personal info in a prompt. Ask a grown-up first."]],demo:{prompt:"make something cool",reply:'Here is a spinning purple square! (Was that the "cool" thing you meant? I had to guess.)',code:"lamp0"},checks:[{t:"I sorted all the cards",auto:{cards:!0}}],why:{q:'Why did the AI build a purple square for "make something cool"?',chips:["The prompt was vague, so it guessed","It loves purple","It read my mind"],good:[0]}},{id:"v5",unit:"deku",title:"Play a good song",mentor:"saria",kind:"build",navi:"Writing a prompt is like playing a song on your ocarina for the AI. A great song has three notes: WHAT it is, how it LOOKS, and how it BEHAVES.",challenge:"Build a prompt with all three notes to make a Fairy Lamp.",pick:[{a:"Make a lamp.",b:"Make a round lamp that is gray and glows yellow when I click a Glow button.",better:"b",why:"B says what, looks AND behaves."},{a:"Make the button blue.",b:"Make it better and cooler and add stuff.",better:"a",why:"A is specific: one clear change."}],builder:!0,start:"lamp0",suggest:"Make a round lamp that is gray and turns bright yellow when I click a Glow button.",coach:["What shape should the lamp be?","What color is it when it glows?","What do you click to make it glow?"],mock:{reply:"I made a round gray lamp and a Glow button. Clicking the button makes the lamp shine yellow.",code:"lamp1"},tour:[["classList.toggle","toggle means: switch on if off, switch off if on."],["#lamp.on","This is how the lamp LOOKS when it is on."]],checks:[{t:"There is a lamp and a button",auto:{run:F`return !!document.querySelector('button') && document.querySelectorAll('div').length >= 1;`}},{t:"Clicking the button changes the lamp",auto:{run:F`const d=[...document.querySelectorAll('div')];const before=d.map(x=>getComputedStyle(x).backgroundColor+getComputedStyle(x).boxShadow).join();document.querySelector('button').click();await wait(400);return d.map(x=>getComputedStyle(x).backgroundColor+getComputedStyle(x).boxShadow).join()!==before;`}},pe],why:{q:"Why did the AI build the right lamp?",chips:["I said what, looks and behaves","It was lucky","I used a long word"],good:[0]}},{id:"bv1",unit:"deku",boss:"gohma",title:"Boss: Queen Gohma",mentor:"dekuTree",kind:"puzzle",navi:"Queen Gohma tests your exact steps! First fix steps in the wrong order, then use turns, then find a path in 6 steps or fewer.",challenge:"Three trials: fix the order, be precise with turns, then reach the chest in 6 steps or fewer.",puzzles:[{mode:"abs",grid:["#####","L.#..","#...#","##.C#","#####"],prefill:["down","right","right","down","right"],tip:"Same steps, wrong order. Fix the order!"},{mode:"rel",grid:[".....","L..#.","...#.",".....","...C."],tip:"Link faces right. Use Forward and turns."},{mode:"abs",grid:["L...#",".##.#",".#..C",".#.##","....."],max:6}],checks:[{t:"All three trials done",auto:{puzzle:!0}}],why:{q:"How did you find a short path?",chips:["I planned before pressing Go","I tried random steps","I made it longer"],good:[0]}},{id:"v7",unit:"dodongo",title:"Change it by prompting",mentor:"darunia",kind:"build",navi:"Code has a part for LOOKS (that\u2019s CSS, inside <style>) and a part for BEHAVIOR (that\u2019s JavaScript, inside <script>). Watch which part changes!",challenge:"Make the button green with white words.",start:"hi1",colorSlot:"#2f9e44",suggest:"Make the button green with white words.",coach:["Which thing should change: the button, the words or the background?","What color exactly?"],mock:{reply:"I changed the button\u2019s background to green and its words to white.",code:"hi2"},tour:[["background: #2f9e44","#2f9e44 is a color code for green."],["color: white","color sets the color of the words."]],checks:[{t:"The button is green",auto:{run:F`const m=getComputedStyle(document.querySelector('button')).backgroundColor.match(/\d+/g).map(Number);return m[1]>m[0]+20&&m[1]>m[2];`}},{t:"Clicking still says hi",auto:{run:F`const before=text();document.querySelector('button').click();await wait(150);return text().length>before.length;`}},pe],why:{q:"What changed in the code?",chips:["The style part (CSS)","The script part (JavaScript)","Everything"],good:[0]}},{id:"vr1",unit:"dodongo",remix:!0,free:!0,title:"Remix this app: change one thing",mentor:"darunia",kind:"build",navi:"Free build! This is YOUR app now. Change just one thing you like, then test it.",challenge:"Remix the Hi app: change ONE thing (words, colors or size).",start:"hi2",magic:[["Change the greeting",[["message.textContent = 'Hi, hero!';","message.textContent = 'Hey, listen!';"]]],["Make the button blue",[["background: #2f9e44; color: white;","background: #1c7ed6; color: white;"]]],["Bigger title",[["<h1>My First App</h1>",'<h1 style="font-size: 48px;">My First App</h1>']]]],coach:["Which ONE thing will you change?","What should it look like after?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"What did you change?",chips:["The words","A color","A size"],good:[0,1,2]}},{id:"v8",unit:"dodongo",title:"Undo with saved versions",mentor:"darunia",kind:"build",navi:"Every build is saved as a version, like a save point. If something breaks, press Undo to go back. Let\u2019s break it on purpose!",challenge:"First, ask for LOTS of changes at once and see what happens. Then press Undo. Then make ONE change.",start:"hi2",steps:[{goal:"Ask for many changes at once (on purpose!)",suggest:"Make it a SUPER MEGA app with a new title, purple background, new button words and a new message.",mock:{reply:"I changed the title, the background, the button and the message!",code:"hi2messy"},requireUndo:!0,allowMessy:!0},{goal:"Now ONE change: make the greeting big and gold",suggest:"Make the greeting words big and gold.",mock:{reply:"I made the greeting bigger and gold.",code:"hi3"}}],coach:["Which ONE change do you want first?","How big should the words be?"],tour:[["hi-button","Look! The button\u2019s id changed to hi-button, but the code still looks for hiButton. That broke it."]],checks:[{t:"I pressed Undo after the messy build",auto:{undo:!0}},{t:"The button says hi again",auto:{run:F`const before=text();document.querySelector('button').click();await wait(150);return text().length>before.length;`}},pe],why:{q:"Why is one change at a time safer?",chips:["It\u2019s easy to see what broke","It\u2019s slower so it\u2019s better","The AI gets tired"],good:[0]}},{id:"v8m",unit:"dodongo",title:"When the AI gets it wrong",mentor:"darunia",kind:"build",navi:'Your AI helper can be confidently WRONG. It may say "Done!" but do something else. Always check that it did what you asked.',challenge:"Ask for a bigger button. Check what the AI really did. If it got it wrong, say it again more clearly.",start:"hi2",steps:[{goal:"Ask for a bigger button",suggest:"Make the button bigger.",mock:{reply:"Done! I made it bigger.",code:"hiMis"},spot:{q:'The AI says "Done!" Look at your app. Did the BUTTON get bigger?',yes:"Yes, it did",no:"No! It made the words bigger",hintYes:"Look again: which thing got bigger, the button or the words?",win:"Great eye! AI can be confidently wrong. Now say it again so it can\u2019t be misread: name the exact thing."}},{goal:"Say it again so it can\u2019t be misread",suggest:"Make the BUTTON bigger: more padding and bigger button text. Don\u2019t change the title.",mock:{reply:"Oops, sorry! Now the button itself is bigger.",code:"hiBig"}}],coach:["Which thing exactly should get bigger?","How much bigger?"],tour:[["padding","padding is the space inside the button. More padding = a bigger button."]],checks:[{t:"The button is bigger",auto:{run:F`return document.querySelector('button').offsetHeight >= 70;`}},{t:"I spotted the AI\u2019s mistake",auto:{spotted:!0}},pe],why:{q:"How did you know the AI was wrong?",chips:["I checked the app myself","The AI told me","I didn\u2019t check"],good:[0]}},{id:"bv2",unit:"dodongo",boss:"kingDodongo",title:"Boss: King Dodongo",mentor:"darunia",kind:"build",navi:"King Dodongo can only be beaten one move at a time! Two changes, two separate prompts. Each prompt must ask for just ONE change.",challenge:'Change the greeting to "Welcome to Goron City!", then make the button lava orange. One change per prompt, 3 prompts max.',start:"hi2",limits:{maxPrompts:3,oneChange:!0},steps:[{goal:"Change the greeting words",suggest:'Make the greeting say "Welcome to Goron City!"',mock:{reply:'The greeting now says "Welcome to Goron City!".',code:"hiD1"}},{goal:"Make the button lava orange",suggest:"Make the button lava orange.",mock:{reply:"The button is now lava orange.",code:"hiD2"}}],coach:["Is that just one change?","What exact words?"],checks:[{t:"The greeting says Welcome to Goron City",auto:{run:F`document.querySelector('button').click();await wait(150);return /goron/i.test(text());`}},{t:"The button is orange",auto:{run:F`const m=getComputedStyle(document.querySelector('button')).backgroundColor.match(/\d+/g).map(Number);return m[0]>150&&m[0]>m[2]+60;`}}],why:{q:"How did you beat King Dodongo?",chips:["One change per prompt","One giant prompt","Luck"],good:[0]}},{id:"v9",unit:"jabu",title:"Variables: a box for a score",mentor:"ruto",kind:"build",navi:'A VARIABLE is a box with a name that remembers a value, like a rupee wallet. "let rupees = 0" makes a box called rupees with 0 inside.',challenge:"Make the rupee count go up by 1 every time you click the rupee.",start:"pouch0",suggest:"When I click the rupee, add 1 to the rupee count and show the new number.",coach:["How much should it go up each click?","Where should the number show?"],mock:{reply:"I made a variable called rupees. Each click adds 1 and shows the new number.",code:"pouch1"},tour:[["let rupees = 0","This makes the box. It starts at 0."],["rupees = rupees + 1","Take what is in the box, add 1, and put it back."]],checks:[{t:"3 clicks shows 3 rupees",auto:{run:F`const b=document.querySelector('#rupeeButton')||document.querySelector('button');b.click();b.click();b.click();await wait(100);return /\b3\b/.test(text());`}},{t:"Uses a variable (let)",auto:{code:F`\blet\s+\w+`}},pe],why:{q:"What does the variable remember?",chips:["How many rupees I have","The color of the rupee","Nothing"],good:[0]}},{id:"v10",unit:"jabu",title:"Events: clicks and keys",mentor:"ruto",kind:"build",navi:"An EVENT is something that happens: a click, a key press, a tap. Code can LISTEN for events and do something when they happen.",challenge:"Make the space bar collect a rupee too.",start:"pouch1",suggest:"When I press the space bar, add a rupee too.",coach:["Which key exactly?","What should happen when you press it?"],mock:{reply:"I listen for the keydown event. When the key is Space, it clicks the rupee for you.",code:"pouch2"},tour:[["keydown","keydown is the event for pressing a key."],["event.code === 'Space'","This checks WHICH key was pressed."]],checks:[{t:"Pressing space adds a rupee",auto:{run:F`const before=text();key('Space');await wait(150);return text()!==before;`}},{t:"Clicking still works",auto:{run:F`const b=document.querySelector('#rupeeButton')||document.querySelector('button');b.click();await wait(100);return /\b1\b/.test(text());`}},pe],why:{q:"What is an event?",chips:["Something that happens, like a key press","A kind of color","A party"],good:[0]}},{id:"v11",unit:"jabu",title:"Conditions: if",mentor:"ruto",kind:"build",navi:"IF something is true, THEN do something. Like: IF you have 10 rupees, THEN you can buy a shield. That\u2019s a condition.",challenge:'When you have 10 or more rupees, show "You can buy a shield!"',start:"pouch2",suggest:'When I have 10 or more rupees, show the message "You can buy a shield!"',coach:["How many rupees exactly?","What should the message say?"],mock:{reply:"I added an if: when rupees is 10 or more, the shop message appears.",code:"pouch3"},tour:[["if (rupees >= 10)",'>= means "is more than or equal to". This is the question the code asks.']],checks:[{t:"At 10 rupees a message appears",auto:{run:F`const b=document.querySelector('#rupeeButton')||document.querySelector('button');for(let i=0;i<9;i++)b.click();await wait(50);const t9=text();b.click();await wait(120);return text().length>t9.length+3;`}},{t:"No message before 10",auto:{run:F`const b=document.querySelector('#rupeeButton')||document.querySelector('button');const t0=text().length;for(let i=0;i<5;i++)b.click();await wait(100);return text().length<=t0+1;`}},pe],why:{q:"When does the message show?",chips:["Only when rupees are 10 or more","All the time","Never"],good:[0]}},{id:"vr2",unit:"jabu",remix:!0,free:!0,title:"Remix: your pouch, your rules",mentor:"ruto",kind:"build",navi:"Free build! Change one rule of the rupee pouch. Then test it, like a real game maker.",challenge:"Remix the pouch: change ONE rule or look.",start:"pouch3",magic:[["2 rupees per click",[["rupees = rupees + 1;","rupees = rupees + 2;"]]],["Shield at 5 rupees",[["if (rupees >= 10) {","if (rupees >= 5) {"]]],["Gold background",[["background: linear-gradient(#20402e, #0f2018);","background: linear-gradient(#5c4a12, #2a2008);"]]]],coach:["Which ONE rule will you change?","How will you test it?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"How did you test your change?",chips:["I clicked and counted","I didn\u2019t test","I asked the AI"],good:[0]}},{id:"v12",unit:"jabu",title:"Loops: repeat!",mentor:"ruto",kind:"build",navi:'A LOOP repeats steps. Instead of writing "draw a heart" 5 times, a loop says "do this 5 times". Computers love repeating!',challenge:"Draw a row of 5 hearts using a loop.",start:"pouch3",suggest:"Use a loop to show 5 hearts in a row at the top.",coach:["How many hearts?","Where should they go?"],mock:{reply:"I added a for loop that adds a heart 5 times.",code:"pouch4"},tour:[["for (let i = 0; i < 5; i++)","Start i at 0. Keep going while i is less than 5. Add 1 each time. That\u2019s 5 times!"]],checks:[{t:"There are 5 hearts",auto:{run:F`return (text().match(/❤/g)||[]).length>=5;`}},{t:"Uses a loop",auto:{code:F`\bfor\s*\(|\bwhile\s*\(`}},pe],why:{q:"Why use a loop?",chips:["To repeat without writing it many times","To make it slower","Loops are pretty"],good:[0]}},{id:"v12s",unit:"jabu",trick:!0,title:"Beat the AI: count the hearts",mentor:"ruto",kind:"build",navi:"Dark Link is playing tricks through the AI! It may SAY it did something and do something else. Often it gets 90% right, and a tiny follow-up song (steering) fixes the rest.",challenge:"Ask for 3 hearts. Check what the AI really made. Catch the trick, then steer it with one small follow-up.",start:"pouch3",steps:[{goal:"Ask for a row of 3 hearts",suggest:"Show a row of 3 hearts at the top.",mock:{reply:"Done! I added 3 hearts at the top.",code:"pouch4two"},spot:{q:'The AI says "3 hearts". Count them in your app. Is it 3?',yes:"Yes, 3 hearts",no:"No! Only 2 hearts",hintYes:"Count again, one by one. How many hearts do you see?",win:"You beat Dark Link\u2019s trick! The AI SAID 3 but made 2. Now steer it: one small follow-up song."}},{goal:"Steer: one small follow-up",suggest:"Make it 3 hearts, not 2.",mock:{reply:"Fixed: now there are exactly 3 hearts.",code:"pouch4three"}}],coach:["How many hearts exactly?","What is the ONE small thing still off?"],checks:[{t:"Exactly 3 hearts",auto:{run:F`return (text().match(/❤/g)||[]).length===3;`}},{t:"I caught the trick",auto:{spotted:!0}},pe],why:{q:"How did you catch the trick?",chips:["I counted in the app myself","I trusted what the AI said","Navi told me"],good:[0]}},{id:"bv3",unit:"jabu",boss:"barinade",title:"Boss: Barinade",mentor:"ruto",kind:"build",navi:"Barinade guards the Zora Sapphire! Use an if to make the sapphire appear at 20 rupees. Only 2 prompts allowed.",challenge:'When you have 20 rupees, show "You found the Zora Sapphire!" (2 prompts max).',start:"pouch4",limits:{maxPrompts:2},suggest:'When I have 20 rupees, show "You found the Zora Sapphire!"',coach:["How many rupees?","What words exactly?"],mock:{reply:"I added another if for 20 rupees that shows the Zora Sapphire message.",code:"pouchB"},checks:[{t:"20 clicks reveals the sapphire",auto:{run:F`const b=document.querySelector('#rupeeButton')||document.querySelector('button');for(let i=0;i<20;i++)b.click();await wait(120);return /sapphire/i.test(text());`}},pe],why:{q:"What made the sapphire appear?",chips:["A condition (if) at 20","A loop","Random luck"],good:[0]}},{id:"v13",unit:"forest",title:"Functions: reusable spells",mentor:"saria",kind:"build",navi:'A FUNCTION is a named set of steps, like a spell you can cast again and again. "function addHeart()" makes a spell called addHeart.',challenge:"Add a Heal button that adds one heart, using a function called addHeart.",start:"pouch4",suggest:"Add a Heal button. Make a function called addHeart that adds one heart, and run it when I click Heal.",coach:["What should the function be called?","How many hearts should Heal add?"],mock:{reply:"I made two functions: drawHearts draws the hearts and addHeart adds one. The Heal button uses addHeart.",code:"pouch5"},tour:[["function addHeart()","This makes the spell. The steps inside { } run every time it is used."],["addEventListener('click', addHeart)","Clicking Heal casts the addHeart spell."]],checks:[{t:"Heal adds one heart",auto:{run:F`const n=(text().match(/❤/g)||[]).length;clickText('heal');await wait(120);return (text().match(/❤/g)||[]).length===n+1;`}},{t:"Uses a function",auto:{code:F`function\s+\w+\s*\(|=>`}},pe],why:{q:"Why make a function?",chips:["So I can reuse the steps","To make the code longer","Functions are required"],good:[0]}},{id:"v14",unit:"forest",title:"Lists: a bag of items",mentor:"saria",kind:"build",navi:"A LIST keeps many things in order, like Link\u2019s bag: ['Slingshot', 'Deku Nuts', 'Boomerang']. The first item is number 0!",challenge:"Show Link\u2019s bag: a list of 3 items shown on the page.",start:"pouch5",suggest:"Make a list called bag with Slingshot, Deku Nuts and Boomerang, and show each item on the page.",coach:["Which items go in the bag?","How should they be shown?"],mock:{reply:"I made a list called bag and a function showBag that shows every item.",code:"pouch6"},tour:[["const bag = [","Square brackets make a list."],["for (const item of bag)","This loop visits every item in the list."]],checks:[{t:"The bag shows 3 items",auto:{run:F`return document.querySelectorAll('li').length>=3||/boomerang/i.test(text());`}},{t:"Uses a list [ ]",auto:{code:F`\[\s*['"]`}},pe],why:{q:"What is a list good for?",chips:["Keeping many things in order","Making one number","Changing colors"],good:[0]}},{id:"v15",unit:"forest",title:"Random: surprise chests",mentor:"saria",kind:"build",navi:"RANDOM lets the computer pick a surprise, like rolling a dice. Math.random() gives a random number between 0 and 1.",challenge:"Add a chest button that gives a random prize and puts it in the bag.",start:"pouch6",suggest:'Add an "Open a chest" button that picks a random prize from a list and adds it to the bag.',coach:["What prizes could be in the chest?","Where does the prize go?"],mock:{reply:"I added a prize list. Opening the chest picks a random prize and adds it to the bag.",code:"pouch7"},tour:[["Math.floor(Math.random() * prizes.length)","Pick a random spot in the list: 0, 1, 2, 3 or 4."],["bag.push(prize)","push adds the prize to the end of the bag list."]],checks:[{t:"Opening a chest adds an item",auto:{run:F`const n=document.querySelectorAll('li').length;clickText('chest');await wait(120);return document.querySelectorAll('li').length===n+1;`}},{t:"Uses Math.random",auto:{code:F`Math\.random`}},pe],why:{q:"Why is the prize different each time?",chips:["Math.random picks a surprise","The chest is broken","I clicked faster"],good:[0]}},{id:"vr3",unit:"forest",remix:!0,free:!0,title:"Remix: a treasure of your own",mentor:"saria",kind:"build",navi:"Free build! Make the treasure chest yours: a new prize, a new rule, a new look. One change at a time.",challenge:"Remix the chest app: change ONE thing.",start:"pouch7",magic:[["New prize: Lens of Truth",[["const prizes = ['Bombs', 'Hookshot', 'Fairy Bow', 'Magic Bean', 'Bottle'];","const prizes = ['Bombs', 'Hookshot', 'Fairy Bow', 'Magic Bean', 'Bottle', 'Lens of Truth'];"]]],["Start with 10 rupees",[["let rupees = 0;","let rupees = 10;"],['<span id="rupeeCount">0</span>','<span id="rupeeCount">10</span>']]],["Bigger hearts",[['<div id="hearts" style="font-size: 32px;"></div>','<div id="hearts" style="font-size: 48px;"></div>']]]],coach:["Which ONE thing will you change?","What will you click to test it?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"What did you change?",chips:["A prize","A rule","A look"],good:[0,1,2]}},{id:"v16",unit:"forest",title:"Timers: countdown!",mentor:"saria",kind:"build",navi:"A TIMER runs code later or again and again. setInterval runs something every few milliseconds. 1000 milliseconds = 1 second.",challenge:'Add a Rupee Rush button that counts down from 10 and says "Time\u2019s up!" at 0.',start:"pouch7",suggest:'Add a Start Rupee Rush button. It counts down from 10, one number each second, and says "Time\u2019s up!" at 0.',coach:["Count down from what number?","How fast should it count?","What happens at 0?"],mock:{reply:"I added a countdown with setInterval. It ticks every 1000 milliseconds and stops at 0.",code:"pouch8"},tour:[["setInterval","setInterval runs the steps again and again."],["clearInterval","clearInterval stops the timer."],["1000","1000 milliseconds is 1 second."]],checks:[{t:"The countdown starts",auto:{run:F`clickText('rush');await wait(1300);return /time:?\s*(9|8)\b/i.test(text());`,timeout:5e3}},{t:"Uses a timer",auto:{code:F`setInterval|setTimeout`}},pe],why:{q:"How does the countdown know when to tick?",chips:["setInterval every 1000 ms","It guesses","I click it"],good:[0]}},{id:"bv4",unit:"forest",boss:"phantomGanon",title:"Boss: Phantom Ganon",mentor:"saria",kind:"build",navi:"Phantom Ganon tricks heroes who open chests for free! Make the chest cost 5 rupees. 2 prompts max.",challenge:"The chest only opens if you have 5 rupees, and it costs 5 rupees.",start:"pouch8",limits:{maxPrompts:2},suggest:'Make the chest cost 5 rupees. If I have less than 5, say "You need 5 rupees to open it!"',coach:["How much should it cost?","What happens if you don\u2019t have enough?"],mock:{reply:"Now the chest checks if you have 5 rupees, takes them, then gives a prize.",code:"pouchP"},checks:[{t:"With 0 rupees the chest stays shut",auto:{run:F`const n=document.querySelectorAll('li').length;clickText('chest');await wait(120);return document.querySelectorAll('li').length===n;`}},{t:"With 5 rupees it opens",auto:{run:F`const b=document.querySelector('#rupeeButton');for(let i=0;i<5;i++)b.click();const n=document.querySelectorAll('li').length;clickText('chest');await wait(120);return document.querySelectorAll('li').length===n+1;`}},pe],why:{q:"Which building blocks did you use?",chips:["A condition and a variable","Only a loop","Nothing"],good:[0]}},{id:"v17",unit:"shadow",title:"Expected vs happened",mentor:"impa",kind:"build",navi:'Your AI helper wrote this app, and it made a mistake! AI can be confidently wrong. The best bug report says: "I expected ___, but ___ happened."',challenge:"Click the fairy. The number should go up, but does it? Tell the AI what you expected and what happened.",start:"dbg1",bugReport:!0,suggest:"I expected the number to go up when I click the fairy, but it stays at 0. Please fix it.",coach:["What did you expect to happen?","What happened instead?"],mock:{reply:"The code counted the fairies but never showed the new number. I added a line that updates the number.",code:"dbg1fix"},tour:[["count.textContent = fairies","This line was missing! It shows the number on the page."]],checks:[{t:"Two clicks shows 2",auto:{run:F`const f=document.querySelector('#fairy')||document.querySelector('button');f.click();f.click();await wait(100);return /\b2\b/.test(text());`}},pe],why:{q:'Why was "expected vs happened" a good bug report?',chips:["It told the AI exactly what was wrong","It was long","It used capital letters"],good:[0]}},{id:"bt2",unit:"shadow",trick:!0,title:"Beat the AI: one fix, one new bug",mentor:"impa",kind:"build",navi:"Dark Link\u2019s second trick: the AI fixes one bug but secretly breaks something else. That\u2019s why you test AGAIN after every fix.",challenge:"Ask the AI to fix the fairy counter. Then test it carefully. Catch the new bug and get it fixed too.",start:"dbg1",bugReport:!0,steps:[{goal:"Ask for the fix",suggest:"I expected the number to go up when I click the fairy, but it stays at 0. Please fix it.",mock:{reply:"Fixed! The number goes up now.",code:"dbgBreak"},spot:{q:"Test it: click the fairy 3 times. Does the number say 3?",yes:"Yes, it says 3",no:"No! It says 6",hintYes:"Click 3 times, slowly, and read the number. Is it really 3?",win:"Caught it! The fix worked, but now it counts by 2. One fix, one new bug. Tell the AI exactly what you saw."}},{goal:"Get the new bug fixed",suggest:"Now it counts by 2. I expected 1 more per click. Make it count by 1.",mock:{reply:"Oops! Now each click adds exactly 1.",code:"dbg1fix"}}],coach:["What did you expect?","What happened instead?"],checks:[{t:"Three clicks show 3",auto:{run:F`const f=document.querySelector('#fairy');f.click();f.click();f.click();await wait(100);return /\b3\b/.test(text());`}},{t:"I caught the new bug",auto:{spotted:!0}}],why:{q:"Why test again after the AI fixes something?",chips:["A fix can break something else","The AI never makes mistakes","Testing is boring"],good:[0]}},{id:"v18",unit:"shadow",title:"Read the error",mentor:"impa",kind:"build",navi:"The AI wrote this wrong: it made a typo! When code breaks, the computer leaves a clue called an ERROR. Code Quest turns it into kid language. Read it first!",challenge:'Click "Pick up a Deku Nut". Read the error card, then tell the AI what it says.',start:"dbg2",bugReport:!0,suggest:'When I click the button there is an error: "nutz is not defined". Please fix it.',coach:["What did the error say?","Which name was not defined?"],mock:{reply:"There was a typo: the code said nutz instead of nuts. I fixed the spelling.",code:"dbg2fix"},tour:[["nuts; // fixed","nutz was a typo. Computers need names spelled exactly the same every time."]],checks:[io("Clicking has no error now",F`const b=document.querySelector('#addNut')||document.querySelector('button');b.click();await wait(150);return true;`),{t:"The count goes up",auto:{run:F`const b=document.querySelector('#addNut')||document.querySelector('button');b.click();await wait(100);return /\b1\b/.test(text());`}},{t:"I read the error card before asking",auto:{readError:!0}}],why:{q:"What did the error tell you?",chips:["A name was spelled wrong","The computer was tired","Nothing useful"],good:[0]}},{id:"v19",unit:"shadow",title:"Ask, fix, test again",mentor:"impa",kind:"build",navi:"Not sure why something happens? Ask the AI to EXPLAIN the code. Then fix ONE thing, and TEST again after every change.",challenge:"The AI wrote a shop that lets you buy a 40-rupee shield with only 10 rupees. Ask Navi to explain, then fix it.",start:"dbg3",bugReport:!0,explain:"When you click Buy, the code takes away 40 rupees right away. It never checks if you HAVE 40 first, so 10 - 40 = -30!",suggest:'Only let me buy the shield if I have enough rupees. Otherwise say "Not enough rupees yet!"',coach:["What should happen if you don\u2019t have enough?","How many rupees does the shield cost?"],mock:{reply:"I added an if that checks you have enough rupees before buying.",code:"dbg3fix"},tour:[["if (rupees >= price)","Now the code checks before it buys."]],checks:[{t:"Rupees never go below 0",auto:{run:F`const b=document.querySelector('#buy')||document.querySelector('button');b.click();await wait(100);const n=Number((document.querySelector('#rupees')||{}).textContent);return n>=0;`}},{t:"I tested again after the fix"}],why:{q:"Why test after every change?",chips:["To catch new bugs right away","Because it\u2019s fun to click","It isn\u2019t needed"],good:[0]}},{id:"v20",unit:"shadow",title:"Plan in small steps",mentor:"kaepora",kind:"build",navi:"Hoo hoo! Big ideas are built from small steps, like climbing stairs. Plan the steps first, then build step 1.",challenge:"Put the Fairy Catch plan in order, then build step 1.",order:{items:["Show a field with a fairy and a jar","When I click the fairy, it flies to a random spot","Add a score that goes up for each catch","Add a 30-second timer","When time is up, show the final score"]},start:"catch0",suggest:"Show a fairy in the middle of the field and a jar in the corner.",coach:["Where should the fairy be?","Where does the jar go?"],mock:{reply:"I put a fairy in the middle of the field and a jar in the bottom corner.",code:"catch1"},checks:[{t:"The plan is in order",auto:{order:!0}},{t:"The fairy is on the field",auto:{run:F`return /🧚/.test(text())||!!document.querySelector('#fairy');`}},pe],why:{q:"Why build one small step first?",chips:["Small steps are easier to check","It\u2019s faster to skip planning","The AI likes it"],good:[0]}},{id:"v21",unit:"shadow",title:"Mini spec and test checklist",mentor:"kaepora",kind:"build",navi:'A SPEC is a tiny promise: "When I ___, ___ happens." Then a TEST CHECKLIST says how to check each promise.',challenge:"Write the spec for catching the fairy, build it, then pick good tests.",spec:{when:["I click the fairy","I press space","the timer ends"],then:["it flies to a random spot and my score goes up by 1","the screen turns red","nothing happens"],good:[0,0]},testPick:[["Click the fairy once: the score goes from 0 to 1",!0],["Click 3 times: the score is 3",!0],["The fairy moves after a click",!0],["The app looks cool",!1],["The code is long",!1]],start:"catch1",suggest:"When I click the fairy, it flies to a random spot and my score goes up by 1.",coach:["What happens to the score?","Where does the fairy go?"],mock:{reply:"I added a score. Clicking the fairy adds 1 and moves it to a random spot.",code:"catch2"},checks:[{t:"Clicking the fairy adds 1",auto:{run:F`const f=document.querySelector('#fairy');f.click();await wait(100);return /\b1\b/.test(text());`}},{t:"The fairy moves",auto:{run:F`const f=document.querySelector('#fairy');const a=f.style.left+f.style.top;f.click();await wait(100);return (f.style.left+f.style.top)!==a;`}},{t:"I picked good tests",auto:{tests:!0}}],why:{q:"What makes a good test?",chips:["You can check it with yes or no","It sounds nice","It is long"],good:[0]}},{id:"bv5",unit:"shadow",boss:"bongoBongo",title:"Boss: Bongo Bongo",mentor:"impa",kind:"build",navi:"Bongo Bongo hides in the dark! This app has TWO bugs. Use the Lens of Truth: read the error, then fix one bug per prompt.",challenge:"Fix the error first, then fix the magic so each look USES 1 magic.",start:"bongo0",limits:{oneChange:!0,readError:!0},steps:[{goal:"Bug 1: read the error and fix it",suggest:'There is an error: "Cannot read properties of null (reading textContent)". The code looks for secrett. Please fix it.',mock:{reply:'The code looked for "secrett" (two t\u2019s). I fixed it to "secret".',code:"bongo1"}},{goal:"Bug 2: magic goes UP instead of down",suggest:"I expected each look to use 1 magic, but the magic goes up. Make it go down and stop at 0.",mock:{reply:"Each look now uses 1 magic, and you can\u2019t look with 0 magic.",code:"bongo2"}}],coach:["What did the error say?","What did you expect to happen?"],checks:[io("Looking has no error",F`document.querySelector('#look').click();await wait(150);return true;`),{t:"Magic goes down and stops at 0",auto:{run:F`for(let i=0;i<4;i++)document.querySelector('#look').click();await wait(100);const m=Number(document.querySelector('#magic').textContent);return m>=0&&m<=3;`}}],why:{q:"How did you beat Bongo Bongo?",chips:["Read the error, fixed one bug at a time","Asked for everything at once","Gave up"],good:[0]}},{id:"v22",unit:"spirit",title:"Project: Greeting card",mentor:"malon",kind:"build",project:!0,navi:"Projects time! Make a card for someone you love. Start small: one change, test, then the next.",challenge:"When you click Open, show a message and make stars fall.",start:"card0",slot:"Have the most magical day ever! \u2728",suggest:'When I click Open, show "Have the most magical day ever!" inside and make star confetti fall.',coach:["What should the message say?","What should fall: stars, hearts or rupees?"],mock:{reply:"Clicking Open shows the message and drops 25 stars that fall and spin.",code:"card1"},checks:[{t:"Opening shows a message",auto:{run:F`const before=text();clickText('open');await wait(300);return text().length>before.length;`}},pe],why:{q:"What did you add to the card?",chips:["A click event that shows a message","A loop that makes stars","Both"],good:[0,1,2]}},{id:"v23",unit:"spirit",title:"Project: Pet clicker",mentor:"malon",kind:"build",project:!0,navi:"Malon\u2019s Cucco is hungry! A pet clicker uses variables (hunger) and events (clicks).",challenge:"When you click Feed, the hunger bar goes down and the cucco says Bawk!",start:"pet0",suggest:'When I click Feed, make the hunger bar go down by 10 and the cucco says "Bawk!"',coach:["How much should hunger go down?","What should the cucco say?"],mock:{reply:"Feeding lowers hunger by 10, shrinks the bar, and the cucco says Bawk!",code:"pet1"},checks:[{t:"Feeding shrinks the hunger bar",auto:{run:F`const f=document.querySelector('#hungerFill')||document.querySelector('.fill');const w=parseFloat(f.style.width);(document.querySelector('#feed')||document.querySelector('button')).click();await wait(100);return parseFloat(f.style.width)<w;`}},pe],why:{q:"Which variable changed?",chips:["hunger","the cucco emoji","the page title"],good:[0]}},{id:"v24",unit:"spirit",title:"Project: Times-table trial",mentor:"zelda",kind:"build",project:!0,navi:"You\u2019re great at math, so let\u2019s build a math game! It needs a condition: IF the answer is right, say Correct!",challenge:"Make Check work and show a new random question after a correct answer.",start:"quiz0",suggest:'When I press Check, say "Correct!" if my answer is right, add 1 to the score, and show a new random times-table question.',coach:["What happens when the answer is wrong?","Which numbers can the questions use?"],mock:{reply:"Check compares your answer with a \xD7 b. Right answers add a point and make a new random question.",code:"quiz1"},checks:[{t:"A right answer says Correct",auto:{run:F`const q=document.querySelector('#question').textContent.match(/(\d+)\s*[×x*]\s*(\d+)/);document.querySelector('#answer').value=q[1]*q[2];document.querySelector('#check').click();await wait(100);return /correct/i.test(text());`}},pe],why:{q:"How does the game know the answer is right?",chips:["It checks if guess equals a \xD7 b","It asks the AI","It guesses"],good:[0]}},{id:"v25",unit:"spirit",title:"Project: Drawing app",mentor:"zelda",kind:"build",project:!0,navi:"A drawing app listens to your pointer (mouse or finger): down, move, up. Let\u2019s paint like a Sheikah artist!",challenge:"Make lines appear when you drag on the canvas, in the color you picked.",start:"draw0",suggest:"Draw a line when I drag on the canvas with the mouse or my finger, using the color I picked.",coach:["How thick should the line be?","What happens when you pick a color?"],mock:{reply:"I listen for pointerdown, pointermove and pointerup to draw lines in your color.",code:"draw1"},checks:[{t:"Dragging draws a line",auto:{run:F`const c=document.querySelector('canvas');const r=c.getBoundingClientRect();const ev=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+x,clientY:r.top+y,bubbles:true}));ev('pointerdown',40,40);ev('pointermove',80,80);ev('pointermove',120,120);ev('pointerup',120,120);await wait(60);const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i]>0)return true;return false;`}},pe],why:{q:"Which events does drawing use?",chips:["pointer down, move and up","Only keys","Timers"],good:[0]}},{id:"v26",unit:"spirit",title:"Project: Story adventure",mentor:"impa",kind:"build",project:!0,navi:"A story adventure is a list of story parts. Each choice jumps to another part. You are the author!",challenge:"Make both choices work and lead to new story parts.",start:"story0",suggest:"Make the two choices work: each one shows a new part of the story with two new choices.",coach:["What happens on the left path?","How does the story end?"],mock:{reply:"I stored the story parts in an object. Each button jumps to the next part.",code:"story1"},checks:[{t:"A choice changes the story",auto:{run:F`const before=(document.querySelector('#text')||document.body).textContent;(document.querySelector('#choice1')||document.querySelector('button')).click();await wait(100);return (document.querySelector('#text')||document.body).textContent!==before;`}},pe],why:{q:"How does the story remember where you are?",chips:["A variable called part","It doesn\u2019t","A loop"],good:[0]}},{id:"v27",unit:"spirit",title:"Project: Ocarina music maker",mentor:"saria",kind:"build",project:!0,navi:"Sound is made of waves! WebAudio can make notes. Your five ocarina buttons each get their own pitch. Make up your own songs!",challenge:"Make each note button play its sound and add it to your song.",start:"music0",suggest:"When I click a note button, play its sound with WebAudio and add its symbol to my song.",coach:["What should the song line show?","How long should each note play?"],mock:{reply:"Each button plays its pitch with an oscillator and adds its symbol to your song.",code:"music1"},checks:[io("Clicking a note works with no errors",F`document.querySelector('.note').click();await wait(150);return (document.querySelector('#song')||{textContent:''}).textContent.length>0;`),{t:"I played my own 5-note song"}],why:{q:"What makes each note sound different?",chips:["Its pitch (frequency)","Its color","Its size"],good:[0]}},{id:"bt3",unit:"spirit",trick:!0,title:"Beat the AI: the explanation that fibs",mentor:"malon",kind:"build",navi:"Dark Link\u2019s sneakiest trick: the AI EXPLAINS something the code doesn\u2019t really do. Read the code yourself to check!",challenge:"Ask for the feeding behavior. The AI will brag about extra things. Read the code: are they really there?",start:"pet0",steps:[{goal:"Ask for feeding",suggest:'When I click Feed, make the hunger bar go down by 10 and the cucco says "Bawk!"',mock:{reply:"Done! Feeding lowers hunger, the cucco says Bawk, AND it plays a happy chirp sound.",code:"pet1"},spot:{q:"The AI says it plays a happy chirp sound. Open \u201C</> Code\u201D and look: is there any sound code?",yes:"Yes, I found sound code",no:"No! There\u2019s no sound code",hintYes:"Look for words like AudioContext or play(). Are they in the code?",win:"You beat Dark Link! The explanation fibbed: there is no sound. If you want the chirp, ask for it clearly.",openCode:!0}},{goal:"Ask for the chirp for real",suggest:"Play a short happy chirp sound when I click Feed.",mock:{reply:"Now there really is a chirp when you feed the cucco.",code:"pet1chirp"}}],coach:["What should the sound be like?","When should it play?"],checks:[{t:"Feeding still works",auto:{run:F`const f=document.querySelector('#hungerFill');const w=parseFloat(f.style.width);document.querySelector('#feed').click();await wait(100);return parseFloat(f.style.width)<w;`}},{t:"The chirp code is really there",auto:{code:F`createOscillator`}},{t:"I caught the fib",auto:{spotted:!0}}],why:{q:"How do you check what the AI says?",chips:["Read the code and test it myself","Believe the explanation","Ask it twice"],good:[0]}},{id:"bv6",unit:"spirit",boss:"twinrova",title:"Boss: Twinrova",mentor:"malon",kind:"build",navi:"Twinrova are twin witches of fire and ice! Make the pet clicker switch between a fire look and an ice look every 5 seconds. 3 prompts max.",challenge:"Every 5 seconds, switch the background between fire and ice.",start:"pet1",limits:{maxPrompts:3},suggest:"Every 5 seconds, switch the background between a fire look (orange) and an ice look (light blue).",coach:["How often should it switch?","What colors are fire and ice?"],mock:{reply:"A timer switches the page between fire and ice every 5 seconds.",code:"petT"},checks:[{t:"The look switches by itself",auto:{run:F`const a=document.body.className+getComputedStyle(document.body).backgroundImage;await wait(5400);return (document.body.className+getComputedStyle(document.body).backgroundImage)!==a;`,timeout:8e3,delay:100}},{t:"Feeding still works",auto:{run:F`const f=document.querySelector('#hungerFill');const w=parseFloat(f.style.width);document.querySelector('#feed').click();await wait(100);return parseFloat(f.style.width)<w;`}}],why:{q:"Which building block made it switch?",chips:["A timer","A list","A click"],good:[0]}},{id:"v28",unit:"tower",boss:"ganondorf",capstone:!0,free:!0,pickTemplate:"app",title:"Capstone: your own app",mentor:"zelda",kind:"build",project:!0,navi:"This is it, hero! Ganondorf thinks you can\u2019t build your OWN idea. Plan it, write a spec, build it one change at a time, and test it.",challenge:"Build your own app. Plan 3 steps, then build them one prompt at a time.",order:{free:!0},start:"own0",magic:[["Hero Training Log (example)","own1"]],suggest:"Make a Hero Training Log: show 4 training buttons. When I tap one, it gets a check mark and I earn a star.",coach:["What is your app for?","What happens when you tap something?","What is step 1 of your plan?"],mock:{reply:"I made a Hero Training Log with 4 training buttons. Each tap adds a check mark and a star.",code:"own1"},checks:[io("My app runs with no errors"),{t:"I built at least one step from my plan",auto:{builds:1}},{t:"I tested every part of my spec"}],why:{q:"What are you proudest of in your app?",chips:["My idea","How I planned it","How I fixed bugs"],good:[0,1,2]}},{id:"g1",unit:"fire",title:"The game loop and x, y",mentor:"darunia",kind:"build",game:!0,navi:"Every game has a GAME LOOP: update, draw, update, draw... about 60 times a second! Positions use x (across) and y (down). y gets BIGGER as you go down.",challenge:"Move Link to the middle of the room. The room is 480 wide and 320 tall.",start:"t0",suggest:"Put Link in the middle of the room.",coach:["What x and y are the middle?","Should Link move or start in the middle?"],mock:{reply:"I set Link\u2019s x to 226 and y to 146: the middle of the room, minus half of Link\u2019s size.",code:"t1"},tour:[["update(dt)","update changes things every frame."],["draw()","draw paints the picture every frame."],["x: 226","x = how far from the left edge."]],checks:[{t:"Link is near the middle",auto:{run:F`return link.x>170&&link.x<270&&link.y>100&&link.y<190;`}},Se],why:{q:"Why is the middle y 146 and not 160?",chips:["Link is 28 tall, so we take away half (14)","Random number","Bigger y is higher up"],good:[0]}},{id:"g2",unit:"fire",title:"Movement and controls",mentor:"darunia",kind:"build",game:!0,navi:"To move, change x and y a little every frame. Speed \xD7 time = distance. Arrow keys on the Mac, the D-pad on the phone!",challenge:"Make Link walk with the arrow keys.",start:"t1",suggest:"Make Link walk with the arrow keys at speed 120.",coach:["How fast should Link walk?","Which keys should move him?"],mock:{reply:"Each frame I check the arrow keys and move Link by speed \xD7 dt.",code:"t2"},tour:[["Q.key('left')","True while the left key (or D-pad left) is held down."],["speed * dt","Speed \xD7 time = how far to move this frame."]],checks:[{t:"The right arrow moves Link right",auto:{run:F`const x=link.x;key('ArrowRight');await wait(500);keyup('ArrowRight');return link.x>x+20;`}},Se],why:{q:"Why multiply speed by dt?",chips:["So he moves the same on fast and slow computers","To make it harder","No reason"],good:[0]}},{id:"g3",unit:"fire",title:"Collisions: walls",mentor:"darunia",kind:"build",game:!0,navi:"A COLLISION is when two boxes overlap. Games check boxes every frame. Walls should STOP Link, not let him walk through!",challenge:"Stop Link from walking through walls.",start:"t2",suggest:"Stop Link from walking through the walls.",coach:["What should happen when Link touches a wall?","Which things are walls?"],mock:{reply:"I used Q.move with the walls, so Link stops when he bumps into one.",code:"t3"},tour:[["Q.move(link, dx, dy, map.walls)","Move Link, but push him back out of any wall he bumps."]],checks:[{t:"Link can\u2019t walk through the left wall",auto:{run:F`key('ArrowLeft');await wait(2600);keyup('ArrowLeft');return link.x>=31;`,timeout:6e3}},Se],why:{q:"How does the game know Link hit a wall?",chips:["It checks if their boxes overlap","It asks Link","Walls are magic"],good:[0]}},{id:"gr1",unit:"fire",remix:!0,free:!0,title:"Remix this game: change one thing",mentor:"darunia",kind:"build",game:!0,navi:"Free build! Game makers remix all the time. Change ONE thing about your game, then play it.",challenge:"Remix the temple: change one thing (speed, size, mood).",start:"t3",magic:[["Faster Link",[["const speed = 120; // pixels per second","const speed = 190; // pixels per second"]]],["Night in the temple",[[`    Q.drawMap(map);
`,`    Q.drawMap(map);
    Q.rect(0, 0, 480, 320, 'rgba(10, 10, 40, 0.35)'); // night!
`]]],["Bigger Link",[["const link = { x: 226, y: 146, w: 28, h: 28 };","const link = { x: 226, y: 146, w: 36, h: 36 };"]]]],coach:["Which ONE thing will you change?","How will it feel different to play?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"How did your change make the game feel?",chips:["Faster","Spookier","Different in another way"],good:[0,1,2]}},{id:"g4",unit:"fire",title:"Score: collect rupees",mentor:"darunia",kind:"build",game:!0,navi:"Games keep SCORE with a variable. When Link\u2019s box touches a rupee\u2019s box, the rupee disappears and the score goes up.",challenge:"Add rupees to the room. Touching one collects it and adds to the score.",start:"t3",suggest:"Put 6 rupees in the room. When Link touches one, it disappears and my score goes up by 1.",coach:["How many rupees?","How many points for each one?"],mock:{reply:"I put r letters in the room map. Touching a rupee marks it taken and adds 1 to score.",code:"t4"},tour:[["'#..r.......r..#'","Each r in the map is a rupee."],["Q.hit(link, r)","True when Link\u2019s box overlaps the rupee\u2019s box."]],checks:[{t:"Touching a rupee scores a point",auto:{run:F`const r=(map.items.r||[])[0];if(!r)return false;link.x=r.x+2;link.y=r.y+2;await wait(200);return score>=1;`}},Se],why:{q:"What two things happen when Link touches a rupee?",chips:["It disappears and the score goes up","The game ends","Link grows"],good:[0]}},{id:"g5",unit:"fire",title:"Lives: hearts",mentor:"darunia",kind:"build",game:!0,navi:"HEARTS are lives. Getting hit takes one away, then Link is safe for a moment. At 0 hearts: Game Over, and you can try again.",challenge:"Give Link 3 hearts and add a Keese that costs a heart when it touches him.",start:"t4",suggest:"Give Link 3 hearts. Add a Keese that flies back and forth. Touching it costs one heart. At 0 hearts show Game Over.",coach:["How many hearts does Link start with?","What happens at 0 hearts?"],mock:{reply:"I added hearts, a flying Keese, a short safe time after a hit, and a Game Over screen.",code:"t5"},tour:[["hurtTime = 1.5","After a hit, Link is safe for 1.5 seconds."],["restart()","restart puts everything back to the start."]],checks:[{t:"Touching the Keese costs a heart",auto:{run:F`link.x=keese.x;link.y=keese.y;await wait(150);return hearts===2;`}},Se],why:{q:"Why is Link safe for a moment after a hit?",chips:["So one touch doesn\u2019t take all hearts at once","To be mean","It\u2019s a bug"],good:[0]}},{id:"bg1",unit:"fire",boss:"volvagia",title:"Boss: Volvagia",mentor:"darunia",kind:"build",game:!0,navi:"Volvagia makes lava bubble up! Add lava tiles: touching lava costs a heart and sends Link back to the start. 3 prompts max, and the game must still be winnable.",challenge:"Add a row of lava that hurts Link and sends him back to the start.",start:"t5",limits:{maxPrompts:3},suggest:"Add 3 lava tiles in the middle of the room. Touching lava costs a heart and sends Link back to the start.",coach:["Where should the lava go?","What happens when Link touches it?"],mock:{reply:"I added ^ lava tiles to the map. Touching lava costs a heart and moves Link back to the start.",code:"tV"},checks:[{t:"Lava hurts and sends Link back",auto:{run:F`const l=(map.items['^']||[])[0];if(!l)return false;link.x=l.x+2;link.y=l.y+2;await wait(150);return hearts<3&&link.x<80;`}},{t:"I can still collect every rupee"}],why:{q:"How did you keep the game fair?",chips:["I made sure you can walk around the lava","I added more lava","I didn\u2019t test it"],good:[0]}},{id:"g6",unit:"water",title:"Enemies with simple AI",mentor:"ruto",kind:"build",game:!0,navi:"Game AI can be simple: IF Link is close, move toward him. IF the enemy is left of Link, move right. That\u2019s it!",challenge:"Make the Keese chase Link when he gets close.",start:"t5",suggest:"When Link is closer than 160 pixels, make the Keese fly toward him.",coach:['How close is "close"?',"How fast should it chase?"],mock:{reply:"If Link is within 160 pixels, the Keese moves toward him. Otherwise it flies back and forth.",code:"t6"},tour:[["Q.dist(link, keese) < 160","Measure the distance between them."],["if (keese.x < link.x)","If the Keese is left of Link, move right."]],checks:[{t:"The Keese chases when close",auto:{run:F`keese.x=link.x+100;keese.y=link.y;const d=Math.abs(keese.x-link.x);await wait(400);return Math.abs(keese.x-link.x)<d-5;`}},Se],why:{q:"How does the Keese decide which way to go?",chips:["It compares its x and y with Link\u2019s","It flies randomly","It reads your mind"],good:[0]}},{id:"g7",unit:"water",title:"Many enemies: lists",mentor:"ruto",kind:"build",game:!0,navi:"Two enemies? Ten? Put them in a LIST and use one loop to move them all. Change the list, change the game!",challenge:"Turn the one Keese into a list of 3 enemies: 2 Keese and an Octorok.",start:"t6",suggest:"Make a list of enemies: 2 Keese and 1 Octorok that walks up and down. Each one costs a heart when touched.",coach:["Which enemies should be in the list?","How should the Octorok move?"],mock:{reply:"I made an enemies list and one loop that moves every enemy and checks if it touches Link.",code:"t7"},tour:[["const enemies = [","A list of enemy objects."],["for (const e of enemies)","One loop moves every enemy."]],checks:[{t:"There are 3 or more enemies",auto:{run:F`return Array.isArray(enemies)&&enemies.length>=3;`}},Se],why:{q:"Why use a list for enemies?",chips:["One loop can handle all of them","Lists are faster to type","No reason"],good:[0]}},{id:"gr2",unit:"water",remix:!0,free:!0,title:"Remix: tune the challenge",mentor:"ruto",kind:"build",game:!0,navi:"Free build! Make your game a little harder or easier. Change one number and play it again.",challenge:"Tune the challenge: change ONE thing about the enemies or hearts.",start:"t7",magic:[["One more Keese",[[`  { kind: 'octorok', x: 300, y: 90, w: 28, h: 28, vx: 0, vy: 50 }
];`,`  { kind: 'octorok', x: 300, y: 90, w: 28, h: 28, vx: 0, vy: 50 },
  { kind: 'keese', x: 240, y: 60, w: 26, h: 20, vx: 110, vy: 0 }
];`]]],["Faster chasing",[["if (e.x < link.x) e.x = e.x + 60 * dt;","if (e.x < link.x) e.x = e.x + 90 * dt;"]]],["5 hearts",[["let hearts = 3;","let hearts = 5;"],[`  hearts = 3;
  score = 0;`,`  hearts = 5;
  score = 0;`],[`for (let i = 0; i < 3; i++) {
      Q.sprite('heart', 390 + i * 28`,`for (let i = 0; i < 5; i++) {
      Q.sprite('heart', 334 + i * 28`]]]],coach:["Harder or easier?","Which ONE number will you change?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"Is your game harder or easier now?",chips:["Harder","Easier","Just different"],good:[0,1,2]}},{id:"g8",unit:"water",title:"Levels: a second room",mentor:"ruto",kind:"build",game:!0,navi:"LEVELS are like rooms in a temple. A list of room maps, a door, and a loadLevel function that sets up the next room.",challenge:"Add a door that takes Link to a second room.",start:"t7",suggest:"Add a door on the right wall. Walking into it takes Link to a second room with new rupees and enemies.",coach:["Where should the door be?","What is in the second room?"],mock:{reply:"I made a ROOMS list, a D door tile, and loadLevel to set up each room with its rupees and enemies.",code:"t8"},tour:[["const ROOMS = [","A list of room maps: one per level."],["function loadLevel(n)","Sets up room number n."]],checks:[{t:"The door leads to room 2",auto:{run:F`const d=(map.items.D||[])[0];if(!d)return false;link.x=d.x-2;link.y=d.y+2;await wait(200);return level===1;`}},Se],why:{q:"What does loadLevel do?",chips:["Sets up a new room","Ends the game","Plays music"],good:[0]}},{id:"g9",unit:"water",title:"Sound and music",mentor:"ruto",kind:"build",game:!0,navi:"Sound makes games feel alive! A ding for rupees, an ouch for hits, and background music. Our tunes are original, made just for Code Quest.",challenge:"Add sounds for rupees, hits and doors, and play the temple music.",start:"t8",suggest:"Play a sound when I collect a rupee, get hit or go through a door, and play the temple music.",coach:["Which moments need a sound?","Should music loop?"],mock:{reply:"I added Q.sound for rupees, hits, doors and losing, and started the temple music.",code:"t9"},tour:[["Q.sound('rupee')","Plays a short rupee sound."],["Q.music('temple')","Starts background music."]],checks:[{t:"Collecting a rupee plays a sound",auto:{run:F`const r=(map.items.r||[])[0];link.x=r.x+2;link.y=r.y+2;await wait(250);return true;`,sound:!0}},{t:"Uses music",auto:{code:F`Q\.music\(`}},Se],why:{q:"Why do games use sound?",chips:["It tells you what happened","It makes the game slower","It is required"],good:[0]}},{id:"g10",unit:"water",title:"Juice: sparkles and shakes",mentor:"ruto",kind:"build",game:!0,navi:"JUICE is the extra fun: sparkles, screen shake, a fairy following you. Small touches make a game feel AMAZING.",challenge:"Add sparkles for rupees, a screen shake for hits, and Navi following Link.",start:"t9",suggest:"Add sparkles when I collect a rupee, shake the screen when Link gets hit, and make Navi follow Link.",coach:["Which ONE juice should we add first?","What color should the sparkles be?"],mock:{reply:"I added rupee sparkles, a screen shake and red flash on hits, and Navi gliding next to Link.",code:"t10"},tour:[["Q.particles","Makes a burst of sparkles."],["Q.shake(6, 0.3)","Shake the screen 6 pixels for 0.3 seconds."],["(link.x + 26 - navi.x) * 3 * dt","Navi moves part of the way to Link each frame: smooth following!"]],checks:[{t:"Navi is in the game",auto:{run:F`return typeof navi!=='undefined';`}},{t:"Uses sparkles or shake",auto:{code:F`Q\.particles|Q\.shake`}},Se],why:{q:"What does juice add to a game?",chips:["It makes it feel fun and alive","More rules","More bugs"],good:[0]}},{id:"bg2",unit:"water",boss:"morpha",title:"Boss: Morpha",mentor:"ruto",kind:"build",game:!0,navi:"Morpha is a water tentacle that rises and sinks! Add it with a pattern (use Math.sin for smooth up-and-down). 3 prompts max.",challenge:"Add Morpha: a water tentacle that grows tall and short again and again. Touching it costs a heart.",start:"t10",limits:{maxPrompts:3},suggest:"Add Morpha, a water tentacle at the bottom middle that grows tall and short in a pattern. Touching it costs a heart.",coach:["Where should Morpha be?","How fast should it grow and shrink?"],mock:{reply:"Morpha rises and sinks using Math.sin, and touching it costs a heart.",code:"tM"},checks:[{t:"Morpha moves",auto:{run:F`const h=morpha.h;await wait(400);return morpha.h!==h;`}},Se],why:{q:"What made the pattern smooth?",chips:["Math.sin goes up and down smoothly","Random numbers","Clicking"],good:[0]}},{id:"g11",unit:"gerudo",title:"Menus and saving",mentor:"kaepora",kind:"build",game:!0,navi:"Hoo! Real games have a TITLE SCREEN and remember your BEST score. Q.save and Q.load keep a tiny save for your game.",challenge:"Add a title screen and save the best score.",start:"t10",suggest:'Start on a title screen that says "Temple Adventure" and "Press A to start". Save my best score with Q.save and show it on the title.',coach:["What should the title screen say?","What should the game remember?"],mock:{reply:"There\u2019s now a title screen, and the best score is saved with Q.save and loaded with Q.load.",code:"t11"},tour:[["let screen = 'title'","A variable for which screen we are on."],["Q.save('best', best)","Save the best score."]],checks:[{t:"Starts on the title, A starts the game",auto:{run:F`const a=screen==='title';key('Space');await wait(250);return a&&screen==='play';`}},Se],why:{q:"How does the game remember your best score?",chips:["Q.save stores it, Q.load reads it","It writes it on paper","It doesn\u2019t"],good:[0]}},{id:"gr3",unit:"gerudo",remix:!0,free:!0,title:"Remix: make it feel epic",mentor:"kaepora",kind:"build",game:!0,navi:"Hoo! Free build! Change the feel of your game: the title, the music, the sparkles. One change at a time.",challenge:"Make your game feel more epic: change ONE thing.",start:"t11",magic:[["Golden title",[["Q.text('Temple Adventure', 240, 180, { size: 34, align: 'center', color: '#ffe066' });","Q.text('Temple Adventure', 240, 180, { size: 40, align: 'center', color: '#ffd43b' });"]]],["Boss music",[["Q.music('temple');","Q.music('boss');"]]],["Big red sparkles",[["Q.particles(r.x + 16, r.y + 16, { color: '#7cf29a', count: 18 }); // sparkles!","Q.particles(r.x + 16, r.y + 16, { color: '#ff6b6b', count: 30 }); // big red sparkles!"]]]],coach:["What will make it feel epic?","Which ONE change first?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"What made it feel more epic?",chips:["The look","The sound","The sparkles"],good:[0,1,2]}},{id:"g12",unit:"gerudo",title:"New game type: platformer",mentor:"kaepora",kind:"build",game:!0,navi:"Platformers have GRAVITY: every frame, Link falls a little faster. Jumping gives him an upward push. Try the new template!",challenge:"Make Link jump higher.",start:"p0",suggest:"Make Link jump higher.",coach:["How much higher?","Should gravity change too, or just the jump?"],mock:{reply:"I changed jumpPower from 330 to 440, so Link jumps higher.",code:"p1"},tour:[["const gravity = 900","Gravity pulls Link down every frame."],["link.vy = -jumpPower","A jump is an upward push (negative y is up!)."]],checks:[{t:"The jump is stronger",auto:{run:F`return typeof jumpPower!=='undefined'&&jumpPower>330;`}},Se],why:{q:"Why is a jump a NEGATIVE number?",chips:["Up means smaller y","Negative is faster","It\u2019s a bug"],good:[0]}},{id:"g13",unit:"gerudo",title:"New game type: arcade shooter",mentor:"kaepora",kind:"build",game:!0,navi:"Arcade games get HARDER as you play. Here, Navi defends the forest. Let\u2019s make enemies come faster as the score grows!",challenge:"Make the Keese come faster as your score goes up.",start:"s0",suggest:"Make the Keese come faster and faster as my score goes up.",coach:["How much faster?","Should there be a fastest limit?"],mock:{reply:"I replaced the fixed timer with spawnTimer. The higher your score, the faster Keese appear (with a limit).",code:"s1"},tour:[["Math.max(0.35,","Never faster than one every 0.35 seconds: a limit keeps it fair."]],checks:[{t:"Enemies spawn faster at a high score",auto:{run:F`score=200;await wait(1600);return enemies.length>=2;`,timeout:5e3}},Se],why:{q:"Why add a fastest limit?",chips:["So the game stays possible","To make it slow","No reason"],good:[0]}},{id:"g14",unit:"gerudo",title:"New game type: puzzle match",mentor:"kaepora",kind:"build",game:!0,navi:"Puzzle games use a GRID: rows and columns, like a times table! A 6 \xD7 6 grid has 36 cells. Line up 3 rupees to clear them.",challenge:"Make every matched rupee worth 3 points.",start:"m0",suggest:"Make each matched rupee worth 3 points.",coach:["How many points per rupee?","Should bigger matches give a bonus?"],mock:{reply:"Now score goes up by cleared \xD7 3, so each matched rupee is worth 3 points.",code:"m1"},tour:[["cleared * 3","3 points for every cleared rupee. Clear 4? That\u2019s 12 points!"]],checks:[{t:"Matches score 3 each",auto:{code:F`\*\s*3\b`}},Se],why:{q:"If you clear 5 rupees, how many points?",chips:["15","5","8"],good:[0]}},{id:"bg3",unit:"gerudo",boss:"darkLink",title:"Boss: Dark Link",mentor:"kaepora",kind:"build",game:!0,navi:"Dark Link copies everything you do, like a mirror! Make a shadow Link who moves the opposite way left and right. 3 prompts max.",challenge:"Add Dark Link who mirrors Link\u2019s moves. Touching him costs a heart.",start:"t11",limits:{maxPrompts:3},suggest:"Add Dark Link. He moves the opposite way when I move left or right, and the same way up and down. Touching him costs a heart.",coach:["How should Dark Link copy Link?","What happens when they touch?"],mock:{reply:"Dark Link moves by -dx and dy, like a mirror. Touching him costs a heart.",code:"tD"},checks:[{t:"Dark Link mirrors Link",auto:{run:F`screen='play';const x=dark.x;key('ArrowRight');await wait(400);keyup('ArrowRight');return dark.x<x;`}},Se],why:{q:"How did you make the mirror move?",chips:["Used -dx for Dark Link","Random moves","Copied the art"],good:[0]}},{id:"g15",unit:"gerudo",title:"Polish and share",mentor:"zelda",kind:"build",game:!0,share:!0,navi:"A finished game needs an ENDING! Then download it as one file and add it to your gallery, so you can play it on the phone too.",challenge:"Show a victory screen when the last room is cleared. Then export your game.",start:"t11",suggest:"When I collect all the rupees in the last room, show a victory screen with an open treasure chest.",coach:["What should the victory screen say?","When exactly do you win?"],mock:{reply:"When every rupee in the last room is collected, a victory screen shows an open chest.",code:"t15"},checks:[{t:"Clearing the last room wins",auto:{run:F`screen='play';loadLevel(ROOMS.length-1);for(const r of rupees)r.taken=true;await wait(250);return won===true;`}},{t:"I downloaded my game or added it to the gallery",auto:{shared:!0}}],why:{q:"Why does a game need an ending?",chips:["So the player feels they won","To stop the music","It doesn\u2019t"],good:[0]}},{id:"g16",unit:"castle",boss:"ganondorf",capstone:!0,free:!0,pickTemplate:"game",title:"Capstone: a temple of your own",mentor:"zelda",kind:"build",game:!0,share:!0,navi:"Ganondorf waits at the top of his castle! Design YOUR temple: plan the rooms, enemies and the final boss. Build it one change at a time.",challenge:"Plan your temple, then build it. Add a final room with Ganondorf.",order:{free:!0},start:"t15",suggest:"Add a third room where Ganondorf floats and throws fireballs at Link every 2 seconds. Collecting all the rupees there seals him away.",coach:["What does your final room look like?","How does the boss attack?","How do you win?"],mock:{reply:"I added a final room with Ganondorf. He drifts and throws fireballs every 2 seconds. Collect every rupee to win!",code:"tG"},magic:[["Add Ganondorf\u2019s room","tG"],["Add Dark Link","tD"]],checks:[io("My game runs with no errors"),{t:"I built at least one step of my plan",auto:{builds:1}},Se],why:{q:"What are you proudest of in your temple?",chips:["The level design","The boss","How I fixed bugs"],good:[0,1,2]}}],qa={vibe:{name:"Vibe Coding Trail",blurb:"Build apps by playing songs (prompts) to your AI helper."},game:{name:"Game Builder Trail",blurb:"Build ONE game of your own, step by step."}},Ct=[{id:"hi",name:"Hi button",kind:"app",code:"hi2",magic:[["Say a different greeting","hiD1"],["Bigger, golden greeting","hi3"]]},{id:"pouch",name:"Adventure pouch",kind:"app",code:"pouch8",magic:[["Chest costs 5 rupees","pouchP"]]},{id:"pet",name:"Pet clicker",kind:"app",code:"pet1",magic:[["Fire and ice every 5 seconds","petT"]]},{id:"card",name:"Greeting card",kind:"app",code:"card1",magic:[]},{id:"quiz",name:"Math quiz",kind:"app",code:"quiz1",magic:[]},{id:"draw",name:"Drawing app",kind:"app",code:"draw1",magic:[]},{id:"story",name:"Story adventure",kind:"app",code:"story1",magic:[]},{id:"music",name:"Music maker",kind:"app",code:"music1",magic:[]},{id:"temple",name:"Temple adventure",kind:"game",code:"tTemple",file:"temple-adventure.html",magic:[["Faster Link",[["const speed = 120; // pixels per second","const speed = 180; // pixels per second"]]],["5 hearts",[["let hearts = 3;","let hearts = 5;"],[`  hearts = 3;
  score = 0;`,`  hearts = 5;
  score = 0;`]]],["Boss music",[["Q.music('temple');","Q.music('boss');"]]],["Faster Keese",[["vx: 90, vy: 0","vx: 150, vy: 0"]]]]},{id:"platformer",name:"Platformer",kind:"game",code:"pPolish",file:"platformer.html",magic:[["Jump higher",[["const jumpPower = 330;","const jumpPower = 440;"]]]]},{id:"shooter",name:"Arcade shooter",kind:"game",code:"sPolish",file:"arcade-shooter.html",magic:[["Faster Keese",[["speed: Q.rand(50, 90)","speed: Q.rand(80, 130)"]]]]},{id:"match",name:"Puzzle match",kind:"game",code:"mPolish",file:"puzzle-match.html",magic:[["3 points per rupee",[["score = score + cleared;","score = score + cleared * 3;"]]]]}];_e();Ve();it();function z(t,e,o){let a=t;for(let[n,i]of e){let r=a.indexOf(n);if(r<0)throw new Error("Patch failed in "+(o||"?")+": "+n.slice(0,60));a=a.slice(0,r)+i+a.slice(r+n.length)}return a}var P={};P.hi0=`<!DOCTYPE html>
<html>
<head>
<title>Hi Button</title>
<style>
  body { font-family: sans-serif; background: #1d3b2a; color: white; text-align: center; padding-top: 50px; }
  button { font-size: 24px; padding: 14px 28px; border: none; border-radius: 10px; background: #f2c94c; cursor: pointer; }
  #message { font-size: 28px; margin-top: 24px; }
</style>
</head>
<body>
  <h1>My First App</h1>
  <button id="hiButton">Click me</button>
  <p id="message"></p>

  <script>
    // Find the button and the message on the page
    const button = document.getElementById('hiButton');
    const message = document.getElementById('message');
  <\/script>
</body>
</html>`;P.hi1=z(P.hi0,[[`    const message = document.getElementById('message');
`,`    const message = document.getElementById('message');

    // When the button is clicked, show a greeting
    button.addEventListener('click', function () {
      message.textContent = 'Hi, hero!';
    });
`]],"hi1");P.hi2=z(P.hi1,[["background: #f2c94c; cursor: pointer; }","background: #2f9e44; color: white; cursor: pointer; }"]],"hi2");P.hi2messy=z(P.hi2,[["<title>Hi Button</title>","<title>Super Mega Button</title>"],["background: #1d3b2a;","background: #3b1d3a;"],["<h1>My First App</h1>","<h1>SUPER MEGA APP!!!</h1>"],['<button id="hiButton">Click me</button>','<button id="hi-button">PRESS ME NOW</button>'],["message.textContent = 'Hi, hero!';","message.textContent = 'HELLO HELLO HELLO';"]],"hi2messy");P.hi3=z(P.hi2,[["#message { font-size: 28px; margin-top: 24px; }","#message { font-size: 44px; margin-top: 24px; color: #ffe066; }"]],"hi3");P.hiD1=z(P.hi2,[["message.textContent = 'Hi, hero!';","message.textContent = 'Welcome to Goron City!';"]],"hiD1");P.hiD2=z(P.hiD1,[["background: #2f9e44; color: white;","background: #d9480f; color: white;"]],"hiD2");P.pouch0=`<!DOCTYPE html>
<html>
<head>
<title>Adventure Pouch</title>
<style>
  body { font-family: sans-serif; background: linear-gradient(#20402e, #0f2018); color: #fff8e1; text-align: center; padding: 24px; min-height: 100vh; margin: 0; }
  .rupee { font-size: 64px; cursor: pointer; background: none; border: none; }
  .count { font-size: 30px; font-weight: bold; }
  .small { font-size: 18px; padding: 8px 16px; border-radius: 8px; border: none; background: #f2c94c; margin: 6px; cursor: pointer; }
</style>
</head>
<body>
  <h1>Link's Adventure Pouch</h1>
  <button class="rupee" id="rupeeButton">\u{1F48E}</button>
  <p class="count">Rupees: <span id="rupeeCount">0</span></p>

  <script>
    const rupeeButton = document.getElementById('rupeeButton');
    const rupeeCount = document.getElementById('rupeeCount');

    rupeeButton.addEventListener('click', function () {
      // Nothing happens yet!
    });
  <\/script>
</body>
</html>`;P.pouch1=z(P.pouch0,[[`    const rupeeCount = document.getElementById('rupeeCount');
`,`    const rupeeCount = document.getElementById('rupeeCount');

    // A variable is a box that remembers a value
    let rupees = 0;
`],["      // Nothing happens yet!",`      rupees = rupees + 1;            // put one more rupee in the box
      rupeeCount.textContent = rupees; // show the new number`]],"pouch1");P.pouch2=z(P.pouch1,[["  <\/script>",`
    // Pressing the space bar also collects a rupee
    document.addEventListener('keydown', function (event) {
      if (event.code === 'Space') {
        rupeeButton.click();
      }
    });
  <\/script>`]],"pouch2");P.pouch3=z(P.pouch2,[['  <p class="count">Rupees: <span id="rupeeCount">0</span></p>',`  <p class="count">Rupees: <span id="rupeeCount">0</span></p>
  <p id="shopMessage"></p>`],[`    const rupeeCount = document.getElementById('rupeeCount');
`,`    const rupeeCount = document.getElementById('rupeeCount');
    const shopMessage = document.getElementById('shopMessage');
`],["      rupeeCount.textContent = rupees; // show the new number",`      rupeeCount.textContent = rupees; // show the new number

      // A condition: only true when we have 10 or more
      if (rupees >= 10) {
        shopMessage.textContent = 'You can buy a shield! \u{1F6E1}\uFE0F';
      }`]],"pouch3");P.pouch4=z(P.pouch3,[["  <h1>Link's Adventure Pouch</h1>",`  <h1>Link's Adventure Pouch</h1>
  <div id="hearts" style="font-size: 32px;"></div>`],[`    const shopMessage = document.getElementById('shopMessage');
`,`    const shopMessage = document.getElementById('shopMessage');
    const hearts = document.getElementById('hearts');

    // A loop repeats: draw 5 hearts
    for (let i = 0; i < 5; i++) {
      hearts.textContent = hearts.textContent + '\u2764\uFE0F';
    }
`]],"pouch4");P.pouchB=z(P.pouch4,[[`        shopMessage.textContent = 'You can buy a shield! \u{1F6E1}\uFE0F';
      }`,`        shopMessage.textContent = 'You can buy a shield! \u{1F6E1}\uFE0F';
      }
      if (rupees >= 20) {
        shopMessage.textContent = 'You found the Zora Sapphire! \u{1F499}';
      }`]],"pouchB");P.pouch5=z(P.pouch4,[[`    // A loop repeats: draw 5 hearts
    for (let i = 0; i < 5; i++) {
      hearts.textContent = hearts.textContent + '\u2764\uFE0F';
    }
`,`    let heartCount = 3;

    // A function is a named set of steps we can use again and again
    function drawHearts() {
      hearts.textContent = '';
      for (let i = 0; i < heartCount; i++) {
        hearts.textContent = hearts.textContent + '\u2764\uFE0F';
      }
    }

    function addHeart() {
      heartCount = heartCount + 1;
      drawHearts();
    }

    drawHearts();
    document.getElementById('healButton').addEventListener('click', addHeart);
`],['  <div id="hearts" style="font-size: 32px;"></div>',`  <div id="hearts" style="font-size: 32px;"></div>
  <button class="small" id="healButton">Heal \u2764\uFE0F</button>`]],"pouch5");P.pouch6=z(P.pouch5,[['  <p id="shopMessage"></p>',`  <p id="shopMessage"></p>
  <h2>My bag</h2>
  <ul id="bagList" style="list-style: none; padding: 0; font-size: 20px;"></ul>`],[`    drawHearts();
    document.getElementById('healButton').addEventListener('click', addHeart);
`,`    drawHearts();
    document.getElementById('healButton').addEventListener('click', addHeart);

    // A list keeps many things in order
    const bag = ['Slingshot', 'Deku Nuts', 'Boomerang'];
    const bagList = document.getElementById('bagList');

    function showBag() {
      bagList.innerHTML = '';
      for (const item of bag) {
        const li = document.createElement('li');
        li.textContent = '\u{1F392} ' + item;
        bagList.appendChild(li);
      }
    }
    showBag();
`]],"pouch6");P.pouch7=z(P.pouch6,[["  <h2>My bag</h2>",`  <button class="small" id="chestButton">Open a chest \u{1F381}</button>
  <p id="chestMessage"></p>
  <h2>My bag</h2>`],[`    showBag();
`,`    showBag();

    // Random: pick a surprise prize from a list
    const prizes = ['Bombs', 'Hookshot', 'Fairy Bow', 'Magic Bean', 'Bottle'];
    document.getElementById('chestButton').addEventListener('click', function () {
      const prize = prizes[Math.floor(Math.random() * prizes.length)];
      bag.push(prize);
      showBag();
      document.getElementById('chestMessage').textContent = 'You got: ' + prize + '!';
    });
`]],"pouch7");P.pouch8=z(P.pouch7,[["  <h2>My bag</h2>",`  <button class="small" id="rushButton">Start Rupee Rush \u23F1\uFE0F</button>
  <p id="timer"></p>
  <h2>My bag</h2>`],[`    showBag();
`,`    showBag();

    // A timer: count down from 10, one step every second
    document.getElementById('rushButton').addEventListener('click', function () {
      let timeLeft = 10;
      const timer = document.getElementById('timer');
      timer.textContent = 'Time: ' + timeLeft;
      const countdown = setInterval(function () {
        timeLeft = timeLeft - 1;
        timer.textContent = 'Time: ' + timeLeft;
        if (timeLeft <= 0) {
          clearInterval(countdown);
          timer.textContent = "Time's up! \u231B";
        }
      }, 1000);
    });
`]],"pouch8");P.pouchP=z(P.pouch8,[["      const prize = prizes[Math.floor(Math.random() * prizes.length)];",`      // The chest costs 5 rupees
      if (rupees < 5) {
        document.getElementById('chestMessage').textContent = 'You need 5 rupees to open it!';
        return;
      }
      rupees = rupees - 5;
      rupeeCount.textContent = rupees;
      const prize = prizes[Math.floor(Math.random() * prizes.length)];`]],"pouchP");P.dbg1=`<!DOCTYPE html>
<html>
<head>
<title>Fairy Counter</title>
<style>
  body { font-family: sans-serif; background: #241a3a; color: #f3e8ff; text-align: center; padding: 30px; }
  #fairy { font-size: 70px; background: none; border: none; cursor: pointer; }
  #count { font-size: 34px; font-weight: bold; }
</style>
</head>
<body>
  <h1>Fairy Counter</h1>
  <p>Click the fairy to catch it!</p>
  <button id="fairy">\u{1F9DA}</button>
  <p>Fairies caught: <span id="count">0</span></p>

  <script>
    const fairy = document.getElementById('fairy');
    const count = document.getElementById('count');
    let fairies = 0;

    fairy.addEventListener('click', function () {
      fairies = fairies + 1;
    });
  <\/script>
</body>
</html>`;P.dbg1fix=z(P.dbg1,[["      fairies = fairies + 1;",`      fairies = fairies + 1;
      count.textContent = fairies; // show the new number on the page`]],"dbg1fix");P.dbg2=`<!DOCTYPE html>
<html>
<head>
<title>Deku Nut Bag</title>
<style>
  body { font-family: sans-serif; background: #2a2016; color: #fdf2d8; text-align: center; padding: 30px; }
  button { font-size: 22px; padding: 12px 22px; border-radius: 10px; border: none; background: #c08a3e; color: white; cursor: pointer; }
  #nuts { font-size: 34px; font-weight: bold; }
</style>
</head>
<body>
  <h1>Deku Nut Bag</h1>
  <button id="addNut">Pick up a Deku Nut \u{1F330}</button>
  <p>Deku Nuts: <span id="nuts">0</span></p>

  <script>
    let nuts = 0;
    const nutsText = document.getElementById('nuts');

    document.getElementById('addNut').addEventListener('click', function () {
      nuts = nuts + 1;
      nutsText.textContent = nutz;
    });
  <\/script>
</body>
</html>`;P.dbg2fix=z(P.dbg2,[["      nutsText.textContent = nutz;","      nutsText.textContent = nuts; // fixed the typo: nutz -> nuts"]],"dbg2fix");P.dbg3=`<!DOCTYPE html>
<html>
<head>
<title>Kokiri Shop</title>
<style>
  body { font-family: sans-serif; background: #17331f; color: #eaffea; text-align: center; padding: 30px; }
  button { font-size: 20px; padding: 10px 20px; border-radius: 10px; border: none; background: #f2c94c; cursor: pointer; }
  .big { font-size: 30px; font-weight: bold; }
</style>
</head>
<body>
  <h1>Kokiri Shop</h1>
  <p class="big">Rupees: <span id="rupees">10</span></p>
  <p>Deku Shield costs 40 rupees</p>
  <button id="buy">Buy shield \u{1F6E1}\uFE0F</button>
  <p id="note"></p>

  <script>
    let rupees = 10;
    const price = 40;

    document.getElementById('buy').addEventListener('click', function () {
      rupees = rupees - price;
      document.getElementById('rupees').textContent = rupees;
      document.getElementById('note').textContent = 'You bought the shield!';
    });
  <\/script>
</body>
</html>`;P.dbg3fix=z(P.dbg3,[[`      rupees = rupees - price;
      document.getElementById('rupees').textContent = rupees;
      document.getElementById('note').textContent = 'You bought the shield!';`,`      // Only buy if we have enough rupees
      if (rupees >= price) {
        rupees = rupees - price;
        document.getElementById('rupees').textContent = rupees;
        document.getElementById('note').textContent = 'You bought the shield!';
      } else {
        document.getElementById('note').textContent = 'Not enough rupees yet!';
      }`]],"dbg3fix");P.bongo0=`<!DOCTYPE html>
<html>
<head>
<title>Lens of Truth</title>
<style>
  body { font-family: sans-serif; background: #120d1d; color: #e9d5ff; text-align: center; padding: 30px; }
  button { font-size: 20px; padding: 10px 20px; border-radius: 10px; border: none; background: #7c3aed; color: white; cursor: pointer; margin: 6px; }
  #secret { font-size: 40px; height: 60px; }
</style>
</head>
<body>
  <h1>Lens of Truth</h1>
  <p>Press Look to find hidden things. Each look uses 1 magic.</p>
  <p>Magic: <span id="magic">3</span></p>
  <button id="look">Look \u{1F50D}</button>
  <div id="secret"></div>

  <script>
    let magic = 3;
    const hidden = ['\u{1F47B}', '\u{1F48E}', '\u{1F5DD}\uFE0F', '\u{1F577}\uFE0F'];

    document.getElementById('look').addEventListener('click', function () {
      magic = magic + 1;
      document.getElementById('magic').textContent = magic;
      const found = hidden[Math.floor(Math.random() * hidden.length)];
      document.getElementById('secrett').textContent = found;
    });
  <\/script>
</body>
</html>`;P.bongo1=z(P.bongo0,[["document.getElementById('secrett')","document.getElementById('secret')"]],"bongo1");P.bongo2=z(P.bongo1,[[`      magic = magic + 1;
      document.getElementById('magic').textContent = magic;`,`      if (magic <= 0) {
        document.getElementById('secret').textContent = 'No magic left!';
        return;
      }
      magic = magic - 1; // each look USES magic
      document.getElementById('magic').textContent = magic;`]],"bongo2");P.catch0=`<!DOCTYPE html>
<html>
<head>
<title>Fairy Catch</title>
<style>
  body { font-family: sans-serif; background: #f6e7c8; color: #5b3a1a; text-align: center; margin: 0; padding: 16px; }
  #field { position: relative; width: 320px; height: 240px; margin: 10px auto; background: #9ed39b; border-radius: 16px; border: 4px solid #6b4423; }
</style>
</head>
<body>
  <h1>Fairy Catch</h1>
  <div id="field"></div>

  <script>
    const field = document.getElementById('field');
  <\/script>
</body>
</html>`;P.catch1=z(P.catch0,[["  #field {",`  #fairy { position: absolute; font-size: 40px; cursor: pointer; left: 140px; top: 100px; }
  #jar { position: absolute; font-size: 44px; right: 10px; bottom: 6px; }
  #field {`],['  <div id="field"></div>',`  <div id="field">
    <div id="fairy">\u{1F9DA}</div>
    <div id="jar">\u{1FAD9}</div>
  </div>`]],"catch1");P.catch2=z(P.catch1,[['  <div id="field">',`  <p>Score: <b id="score">0</b></p>
  <div id="field">`],[`    const field = document.getElementById('field');
`,`    const field = document.getElementById('field');
    const fairy = document.getElementById('fairy');
    let score = 0;

    // When I click the fairy, it flies to a random spot and my score goes up
    fairy.addEventListener('click', function () {
      score = score + 1;
      document.getElementById('score').textContent = score;
      fairy.style.left = Math.floor(Math.random() * 270) + 'px';
      fairy.style.top = Math.floor(Math.random() * 190) + 'px';
    });
`]],"catch2");P.card0=`<!DOCTYPE html>
<html>
<head>
<title>Greeting Card</title>
<style>
  body { font-family: Georgia, serif; background: #2b1838; color: #fff; text-align: center; margin: 0; padding: 20px; overflow: hidden; }
  .card { width: 300px; margin: 30px auto; padding: 30px 20px; border-radius: 18px; background: linear-gradient(135deg, #f9a8d4, #a78bfa); color: #3b0a45; box-shadow: 0 10px 30px rgba(0,0,0,.4); }
  button { font-size: 20px; padding: 10px 24px; border-radius: 999px; border: none; background: #fde047; cursor: pointer; }
  #inside { font-size: 22px; min-height: 30px; margin-top: 18px; }
</style>
</head>
<body>
  <div class="card">
    <h1>Happy Birthday!</h1>
    <button id="open">Open the card \u{1F48C}</button>
    <p id="inside"></p>
  </div>

  <script>
    const openButton = document.getElementById('open');
  <\/script>
</body>
</html>`;P.card1=z(P.card0,[["  #inside {",`  .star { position: fixed; top: -30px; font-size: 26px; animation: fall 3s linear forwards; }
  @keyframes fall { to { transform: translateY(110vh) rotate(360deg); } }
  #inside {`],[`    const openButton = document.getElementById('open');
`,`    const openButton = document.getElementById('open');

    // When the card opens: show the message and drop star confetti
    openButton.addEventListener('click', function () {
      document.getElementById('inside').textContent = 'Have the most magical day ever! \u2728';
      for (let i = 0; i < 25; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.textContent = '\u2B50';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.animationDelay = Math.random() * 1.5 + 's';
        document.body.appendChild(star);
      }
    });
`]],"card1");P.pet0=`<!DOCTYPE html>
<html>
<head>
<title>Malon's Cucco</title>
<style>
  body { font-family: sans-serif; background: linear-gradient(#bfe3ff, #8fd18b); color: #3a2a12; text-align: center; padding: 20px; margin: 0; min-height: 100vh; }
  #pet { font-size: 90px; transition: transform .2s; }
  .bar { width: 220px; height: 18px; margin: 4px auto 12px; background: #fff7; border-radius: 9px; overflow: hidden; }
  .fill { height: 100%; background: #f59e0b; }
  button { font-size: 18px; padding: 10px 18px; border-radius: 10px; border: none; background: #fff; margin: 4px; cursor: pointer; }
  #speech { font-size: 22px; height: 30px; }
</style>
</head>
<body>
  <h1>Malon's Cucco</h1>
  <div id="pet">\u{1F414}</div>
  <div id="speech"></div>
  <div>Hunger</div>
  <div class="bar"><div class="fill" id="hungerFill" style="width: 60%"></div></div>
  <button id="feed">Feed \u{1F33D}</button>
  <button id="petButton">Pet \u270B</button>

  <script>
    let hunger = 60;
    const hungerFill = document.getElementById('hungerFill');
    const speech = document.getElementById('speech');
  <\/script>
</body>
</html>`;P.pet1=z(P.pet0,[[`    const speech = document.getElementById('speech');
`,`    const speech = document.getElementById('speech');

    // Feeding makes the cucco less hungry
    document.getElementById('feed').addEventListener('click', function () {
      hunger = Math.max(0, hunger - 10);
      hungerFill.style.width = hunger + '%';
      speech.textContent = 'Bawk! \u{1F49B}';
    });
`]],"pet1");P.petT=z(P.pet1,[["  #speech {",`  body.fire { background: linear-gradient(#ffb199, #ff6b3d); }
  body.ice { background: linear-gradient(#e0f2ff, #7cc4ff); }
  #speech {`],[`    const speech = document.getElementById('speech');
`,`    const speech = document.getElementById('speech');

    // Twinrova! Every 5 seconds switch between fire and ice
    let fire = true;
    document.body.className = 'fire';
    setInterval(function () {
      fire = !fire;
      document.body.className = fire ? 'fire' : 'ice';
    }, 5000);
`]],"petT");P.quiz0=`<!DOCTYPE html>
<html>
<head>
<title>Times Table Trial</title>
<style>
  body { font-family: sans-serif; background: #0f2a3d; color: #e0f2fe; text-align: center; padding: 30px; }
  #question { font-size: 44px; font-weight: bold; margin: 20px; }
  input { font-size: 28px; width: 110px; text-align: center; border-radius: 10px; border: none; padding: 8px; }
  button { font-size: 22px; padding: 10px 22px; border-radius: 10px; border: none; background: #38bdf8; color: #0f2a3d; cursor: pointer; margin-left: 8px; }
  #result { font-size: 26px; height: 34px; margin-top: 16px; }
</style>
</head>
<body>
  <h1>Times Table Trial</h1>
  <div id="question">7 \xD7 8 = ?</div>
  <input id="answer" type="number">
  <button id="check">Check</button>
  <div id="result"></div>
  <p>Score: <span id="score">0</span></p>

  <script>
    let a = 7;
    let b = 8;
    let score = 0;
  <\/script>
</body>
</html>`;P.quiz1=z(P.quiz0,[[`    let score = 0;
`,`    let score = 0;

    // Make a new random question
    function newQuestion() {
      a = Math.floor(Math.random() * 11) + 2;
      b = Math.floor(Math.random() * 11) + 2;
      document.getElementById('question').textContent = a + ' \xD7 ' + b + ' = ?';
      document.getElementById('answer').value = '';
    }

    // Check the answer
    document.getElementById('check').addEventListener('click', function () {
      const guess = Number(document.getElementById('answer').value);
      if (guess === a * b) {
        score = score + 1;
        document.getElementById('score').textContent = score;
        document.getElementById('result').textContent = 'Correct! \u{1F389}';
        newQuestion();
      } else {
        document.getElementById('result').textContent = 'Not yet, try again! \u{1F4AA}';
      }
    });
`]],"quiz1");P.draw0=`<!DOCTYPE html>
<html>
<head>
<title>Sheikah Sketch</title>
<style>
  body { font-family: sans-serif; background: #1e293b; color: #f8fafc; text-align: center; margin: 0; padding: 12px; }
  canvas { background: #fffdf5; border-radius: 12px; touch-action: none; }
  .color { width: 36px; height: 36px; border-radius: 50%; border: 3px solid white; margin: 4px; cursor: pointer; }
</style>
</head>
<body>
  <h1>Sheikah Sketch</h1>
  <div>
    <button class="color" style="background: #16a34a" data-color="#16a34a"></button>
    <button class="color" style="background: #dc2626" data-color="#dc2626"></button>
    <button class="color" style="background: #2563eb" data-color="#2563eb"></button>
    <button class="color" style="background: #eab308" data-color="#eab308"></button>
  </div>
  <canvas id="paper" width="320" height="320"></canvas>

  <script>
    const paper = document.getElementById('paper');
    const pen = paper.getContext('2d');
    let color = '#16a34a';
  <\/script>
</body>
</html>`;P.draw1=z(P.draw0,[[`    let color = '#16a34a';
`,`    let color = '#16a34a';
    let drawing = false;

    // Pick a color
    document.querySelectorAll('.color').forEach(function (button) {
      button.addEventListener('click', function () { color = button.dataset.color; });
    });

    // Draw while the mouse or finger is down
    paper.addEventListener('pointerdown', function (e) {
      drawing = true;
      pen.beginPath();
      pen.moveTo(e.offsetX, e.offsetY);
    });
    paper.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      pen.strokeStyle = color;
      pen.lineWidth = 6;
      pen.lineCap = 'round';
      pen.lineTo(e.offsetX, e.offsetY);
      pen.stroke();
    });
    paper.addEventListener('pointerup', function () { drawing = false; });
`]],"draw1");P.story0=`<!DOCTYPE html>
<html>
<head>
<title>The Lost Woods</title>
<style>
  body { font-family: Georgia, serif; background: #0f2a1a; color: #ecfccb; padding: 24px; text-align: center; }
  #text { font-size: 22px; max-width: 420px; margin: 20px auto; line-height: 1.5; }
  button { font-size: 18px; padding: 10px 16px; border-radius: 10px; border: none; background: #84cc16; color: #0f2a1a; margin: 6px; cursor: pointer; }
</style>
</head>
<body>
  <h1>The Lost Woods</h1>
  <p id="text">You hear a song in the Lost Woods. Two paths glow in the dark.</p>
  <button id="choice1">Go left</button>
  <button id="choice2">Go right</button>

  <script>
    // The story choices don't do anything yet
  <\/script>
</body>
</html>`;P.story1=z(P.story0,[["    // The story choices don't do anything yet",`    // Each part of the story has text and two choices
    const story = {
      start: { text: 'You hear a song in the Lost Woods. Two paths glow in the dark.', a: ['Go left', 'meadow'], b: ['Go right', 'skull'] },
      meadow: { text: 'You find a sunny meadow and a friendly Deku Scrub who offers you a nut.', a: ['Take the nut', 'win'], b: ['Go back', 'start'] },
      skull: { text: 'A Skull Kid plays a tune and laughs. He wants a song back!', a: ['Play your ocarina', 'win'], b: ['Run back', 'start'] },
      win: { text: 'You made a new friend and found the way out. The End! \u{1F31F}', a: ['Play again', 'start'], b: ['Play again', 'start'] }
    };
    let part = 'start';

    function show(name) {
      part = name;
      document.getElementById('text').textContent = story[name].text;
      document.getElementById('choice1').textContent = story[name].a[0];
      document.getElementById('choice2').textContent = story[name].b[0];
    }
    document.getElementById('choice1').addEventListener('click', function () { show(story[part].a[1]); });
    document.getElementById('choice2').addEventListener('click', function () { show(story[part].b[1]); });`]],"story1");P.music0=`<!DOCTYPE html>
<html>
<head>
<title>Ocarina Music Maker</title>
<style>
  body { font-family: sans-serif; background: radial-gradient(#1e3a8a, #0b1020); color: #e0e7ff; text-align: center; padding: 24px; min-height: 100vh; margin: 0; }
  .note { width: 64px; height: 64px; border-radius: 50%; font-size: 26px; border: none; margin: 6px; cursor: pointer; color: white; }
  #song { font-size: 30px; min-height: 40px; letter-spacing: 4px; }
</style>
</head>
<body>
  <h1>Ocarina Music Maker</h1>
  <div>
    <button class="note" style="background: #2563eb" data-note="A">A</button>
    <button class="note" style="background: #ca8a04" data-note="down">\u25BC</button>
    <button class="note" style="background: #ca8a04" data-note="right">\u25B6</button>
    <button class="note" style="background: #ca8a04" data-note="left">\u25C0</button>
    <button class="note" style="background: #ca8a04" data-note="up">\u25B2</button>
  </div>
  <p>Your song:</p>
  <div id="song"></div>

  <script>
    // The five ocarina notes and their pitch (how high they sound)
    const pitches = { A: 293.7, down: 349.2, right: 440, left: 493.9, up: 587.3 };
  <\/script>
</body>
</html>`;P.music1=z(P.music0,[[`    const pitches = { A: 293.7, down: 349.2, right: 440, left: 493.9, up: 587.3 };
`,`    const pitches = { A: 293.7, down: 349.2, right: 440, left: 493.9, up: 587.3 };
    const symbols = { A: 'A', down: '\u25BC', right: '\u25B6', left: '\u25C0', up: '\u25B2' };
    let audio = null;

    // Play one note with WebAudio
    function play(note) {
      if (!audio) audio = new AudioContext();
      const osc = audio.createOscillator();
      const volume = audio.createGain();
      osc.type = 'sine';
      osc.frequency.value = pitches[note];
      volume.gain.setValueAtTime(0.3, audio.currentTime);
      volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.6);
      osc.connect(volume);
      volume.connect(audio.destination);
      osc.start();
      osc.stop(audio.currentTime + 0.6);
    }

    // When a note button is clicked: play it and add it to my song
    document.querySelectorAll('.note').forEach(function (button) {
      button.addEventListener('click', function () {
        play(button.dataset.note);
        document.getElementById('song').textContent += symbols[button.dataset.note];
      });
    });
`]],"music1");P.own0=`<!DOCTYPE html>
<html>
<head>
<title>My Own App</title>
<style>
  body { font-family: sans-serif; background: linear-gradient(#3b0d0d, #120404); color: #fde68a; text-align: center; padding: 30px; min-height: 100vh; margin: 0; }
  button { font-size: 20px; padding: 10px 20px; border-radius: 10px; border: none; background: #fbbf24; color: #3b0d0d; cursor: pointer; }
</style>
</head>
<body>
  <h1>My Own App</h1>
  <p>This is where your idea begins!</p>

  <script>
    // Your app's code will grow here, one change at a time
  <\/script>
</body>
</html>`;P.own1=z(P.own0,[["<title>My Own App</title>","<title>Hero Training Log</title>"],[`  <h1>My Own App</h1>
  <p>This is where your idea begins!</p>`,`  <h1>Hero Training Log</h1>
  <p>Tap a training when you finish it. Earn a star for each one!</p>
  <div id="list"></div>
  <p style="font-size: 28px;">Stars: <span id="stars">0</span> \u2B50</p>`],["    // Your app's code will grow here, one change at a time",`    const trainings = ['Sword practice', 'Read a chapter', 'Help at home', 'Ocarina song'];
    let stars = 0;
    const list = document.getElementById('list');

    for (const name of trainings) {
      const button = document.createElement('button');
      button.textContent = name;
      button.style.margin = '6px';
      button.addEventListener('click', function () {
        if (button.disabled) return;
        button.disabled = true;
        button.textContent = name + ' \u2714';
        stars = stars + 1;
        document.getElementById('stars').textContent = stars;
      });
      list.appendChild(button);
    }`]],"own1");P.lamp0=`<!DOCTYPE html>
<html>
<head>
<title>Fairy Lamp</title>
<style>
  body { font-family: sans-serif; background: #101828; color: #f8fafc; text-align: center; padding: 40px; }
</style>
</head>
<body>
  <h1>Fairy Lamp</h1>

  <script>
    // Empty for now: tell the AI what to build!
  <\/script>
</body>
</html>`;P.lamp1=z(P.lamp0,[["  body { font-family: sans-serif; background: #101828; color: #f8fafc; text-align: center; padding: 40px; }",`  body { font-family: sans-serif; background: #101828; color: #f8fafc; text-align: center; padding: 40px; }
  #lamp { width: 120px; height: 120px; margin: 20px auto; border-radius: 50%; background: #6b7280; transition: all .3s; }
  #lamp.on { background: #fde047; box-shadow: 0 0 60px 20px rgba(253, 224, 71, .7); }
  button { font-size: 22px; padding: 10px 26px; border-radius: 999px; border: none; background: #38bdf8; cursor: pointer; }`],[`  <h1>Fairy Lamp</h1>
`,`  <h1>Fairy Lamp</h1>
  <div id="lamp"></div>
  <button id="glow">Glow</button>
`],["    // Empty for now: tell the AI what to build!",`    // WHAT: a round lamp. LOOKS: gray, then bright yellow. BEHAVES: glows when I click Glow.
    const lamp = document.getElementById('lamp');
    document.getElementById('glow').addEventListener('click', function () {
      lamp.classList.toggle('on');
    });`]],"lamp1");P.hiMis=z(P.hi2,[["  #message { font-size: 28px; margin-top: 24px; }",`  h1 { font-size: 60px; }
  #message { font-size: 48px; margin-top: 24px; }`]],"hiMis");P.hiBig=z(P.hi2,[["button { font-size: 24px; padding: 14px 28px;","button { font-size: 34px; padding: 26px 52px;"]],"hiBig");P.pouch4three=z(P.pouch4,[[`    // A loop repeats: draw 5 hearts
    for (let i = 0; i < 5; i++) {`,`    // A loop repeats: draw 3 hearts
    for (let i = 0; i < 3; i++) {`]],"pouch4three");function Oa(t){let e=`
<div style="position:fixed;right:12px;bottom:12px;padding:10px 14px;border-radius:14px;background:#a855f7;color:#fff;font:700 16px sans-serif;transform:rotate(-6deg);box-shadow:0 6px 20px rgba(0,0,0,.4);z-index:9">\u2728 A surprise purple square! (I guessed) \u2728</div>
<style>body { background: repeating-linear-gradient(45deg, #4c1d95 0 22px, #5b21b6 22px 44px) !important; }</style>
`;return t.includes("</body>")?t.replace("</body>",e+"</body>"):t+e}function si(t){let e=`
<script>
// The AI guessed: it added purple sparkles instead of what you asked for
Q.every(0.3, function () { Q.particles(Q.rand(20, 460), Q.rand(20, 300), { color: '#c084fc', count: 10 }); });
<\/script>
`;return t.includes("</body>")?t.replace("</body>",e+"</body>"):t+e}P.pouch4two=z(P.pouch4,[["    for (let i = 0; i < 5; i++) {","    for (let i = 0; i < 2; i++) {"]],"pouch4two");P.dbgBreak=z(P.dbg1,[["      fairies = fairies + 1;",`      fairies = fairies + 2;
      count.textContent = fairies; // show the new number on the page`]],"dbgBreak");P.pet1chirp=z(P.pet1,[["      speech.textContent = 'Bawk! \u{1F49B}';",`      speech.textContent = 'Bawk! \u{1F49B}';
      chirp(); // a short happy sound`],["    // Feeding makes the cucco less hungry",`    // A short happy chirp made with WebAudio
    let audio = null;
    function chirp() {
      if (!audio) audio = new AudioContext();
      const osc = audio.createOscillator();
      const volume = audio.createGain();
      osc.frequency.setValueAtTime(880, audio.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1760, audio.currentTime + 0.15);
      volume.gain.setValueAtTime(0.2, audio.currentTime);
      volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.25);
      osc.connect(volume);
      volume.connect(audio.destination);
      osc.start();
      osc.stop(audio.currentTime + 0.3);
    }

    // Feeding makes the cucco less hungry`]],"pet1chirp");var ut=P;var ee={};ee.t0=`<!DOCTYPE html>
<html>
<head>
<title>Temple Adventure</title>
</head>
<body>
<script>
// THE ROOM: # is a wall and . is the floor
const ROOM = [
  '###############',
  '#.............#',
  '#..#.......#..#',
  '#.............#',
  '#.............#',
  '#.............#',
  '#.............#',
  '#..#.......#..#',
  '#.............#',
  '###############'
];
const map = Q.map(ROOM);

// LINK: x and y say where he is (in pixels), w and h say how big he is
const link = { x: 40, y: 40, w: 28, h: 28 };

// THE GAME LOOP: update() and draw() run about 60 times every second
Q.game({
  w: 480,
  h: 320,
  update(dt) {
    // dt is how many seconds passed since the last frame
  },
  draw() {
    Q.drawMap(map);
    Q.sprite('link', link.x, link.y, link.w, link.h);
  }
});
<\/script>
</body>
</html>`;ee.t1=z(ee.t0,[["const link = { x: 40, y: 40, w: 28, h: 28 };","const link = { x: 226, y: 146, w: 28, h: 28 }; // the middle: (480 - 28) / 2 = 226 and (320 - 28) / 2 = 146"]],"t1");ee.t2=z(ee.t1,[[`    // dt is how many seconds passed since the last frame
  },`,`    // dt is how many seconds passed since the last frame
    const speed = 120; // pixels per second
    let dx = 0;
    let dy = 0;
    if (Q.key('left')) dx = -speed * dt;
    if (Q.key('right')) dx = speed * dt;
    if (Q.key('up')) dy = -speed * dt;
    if (Q.key('down')) dy = speed * dt;
    link.x = link.x + dx;
    link.y = link.y + dy;
    link.walking = dx !== 0 || dy !== 0;
    if (dx < 0) link.flip = true;
    if (dx > 0) link.flip = false;
  },`],["    Q.sprite('link', link.x, link.y, link.w, link.h);","    Q.sprite('link', link.x, link.y, link.w, link.h, { walk: link.walking, flip: link.flip });"]],"t2");ee.t3=z(ee.t2,[[`    link.x = link.x + dx;
    link.y = link.y + dy;`,`    // Move, but stop at the walls
    Q.move(link, dx, dy, map.walls);`]],"t3");ee.t4=z(ee.t3,[[`const ROOM = [
  '###############',
  '#.............#',
  '#..#.......#..#',
  '#.............#',
  '#.............#',
  '#.............#',
  '#.............#',
  '#..#.......#..#',
  '#.............#',
  '###############'
];`,`const ROOM = [
  '###############',
  '#..r.......r..#',
  '#..#.......#..#',
  '#.............#',
  '#.....r.r.....#',
  '#.............#',
  '#.............#',
  '#..#.......#..#',
  '#..r.......r..#',
  '###############'
];`],[`const link = { x: 226, y: 146, w: 28, h: 28 }; // the middle: (480 - 28) / 2 = 226 and (320 - 28) / 2 = 146
`,`const link = { x: 226, y: 146, w: 28, h: 28 }; // the middle: (480 - 28) / 2 = 226 and (320 - 28) / 2 = 146

// RUPEES: every r in the room is a rupee to collect
const rupees = map.items.r || [];
let score = 0;
`],[`    if (dx > 0) link.flip = false;
`,`    if (dx > 0) link.flip = false;

    // Touching a rupee collects it
    for (const r of rupees) {
      if (!r.taken && Q.hit(link, r)) {
        r.taken = true;
        score = score + 1;
      }
    }
`],[`    Q.drawMap(map);
`,`    Q.drawMap(map);
    for (const r of rupees) {
      if (!r.taken) Q.sprite('rupee', r.x + 6, r.y + 4, 20, 24);
    }
`],[`{ walk: link.walking, flip: link.flip });
`,`{ walk: link.walking, flip: link.flip });
    Q.text('Rupees: ' + score, 12, 16);
`]],"t4");ee.t5=z(ee.t4,[[`let score = 0;
`,`let score = 0;

// HEARTS: Link has 3. A Keese bat flies back and forth.
let hearts = 3;
let hurtTime = 0; // a short safe time after getting hit
const keese = { x: 100, y: 150, w: 26, h: 20, vx: 90 };

function restart() {
  hearts = 3;
  score = 0;
  link.x = 40;
  link.y = 40;
  for (const r of rupees) r.taken = false;
}
`],[`    // dt is how many seconds passed since the last frame
`,`    // dt is how many seconds passed since the last frame
    if (hearts <= 0) {
      if (Q.tap('a')) restart();
      return;
    }
`],[`        score = score + 1;
      }
    }
`,`        score = score + 1;
      }
    }

    // The Keese flies left and right, and turns around
    keese.x = keese.x + keese.vx * dt;
    if (keese.x < 40 || keese.x > 420) keese.vx = -keese.vx;

    // Touching the Keese costs a heart
    hurtTime = hurtTime - dt;
    if (hurtTime <= 0 && Q.hit(link, keese)) {
      hearts = hearts - 1;
      hurtTime = 1.5;
    }
`],[`    Q.sprite('link', link.x, link.y, link.w, link.h, { walk: link.walking, flip: link.flip });
    Q.text('Rupees: ' + score, 12, 16);
`,`    Q.sprite('link', link.x, link.y, link.w, link.h, { walk: link.walking, flip: link.flip, alpha: hurtTime > 0 ? 0.5 : 1 });
    Q.sprite('keese', keese.x - 3, keese.y - 6, 32, 32);
    Q.text('Rupees: ' + score, 12, 16);
    for (let i = 0; i < 3; i++) {
      Q.sprite('heart', 390 + i * 28, 4, 24, 24, { empty: i >= hearts });
    }
    if (hearts <= 0) {
      Q.rect(0, 0, 480, 320, 'rgba(0,0,0,0.6)');
      Q.text('Game Over', 240, 140, { size: 36, align: 'center' });
      Q.text('Press A (space) to try again', 240, 185, { size: 16, align: 'center' });
    }
`]],"t5");ee.tV=z(ee.t5,[[`  '#.............#',
  '#.....r.r.....#',`,`  '#.....^^^.....#',
  '#.....r.r.....#',`],["    // The Keese flies left and right, and turns around",`    // LAVA: touching it costs a heart and sends Link back to the start
    for (const lava of map.items['^'] || []) {
      if (Q.hit(link, lava)) {
        hearts = hearts - 1;
        link.x = 40;
        link.y = 40;
      }
    }

    // The Keese flies left and right, and turns around`],[`    Q.drawMap(map);
`,`    Q.drawMap(map);
    for (const lava of map.items['^'] || []) Q.sprite('lava', lava.x, lava.y);
`]],"tV");ee.t6=z(ee.t5,[[`    // The Keese flies left and right, and turns around
    keese.x = keese.x + keese.vx * dt;
    if (keese.x < 40 || keese.x > 420) keese.vx = -keese.vx;`,`    // Simple AI: if Link is close, the Keese flies toward him
    if (Q.dist(link, keese) < 160) {
      if (keese.x < link.x) keese.x = keese.x + 60 * dt;
      else keese.x = keese.x - 60 * dt;
      if (keese.y < link.y) keese.y = keese.y + 60 * dt;
      else keese.y = keese.y - 60 * dt;
    } else {
      // Otherwise it flies left and right
      keese.x = keese.x + keese.vx * dt;
      if (keese.x < 40 || keese.x > 420) keese.vx = -keese.vx;
    }`]],"t6");ee.t7=z(ee.t6,[["// HEARTS: Link has 3. A Keese bat flies back and forth.","// HEARTS: Link has 3. ENEMIES: a list of monsters."],["const keese = { x: 100, y: 150, w: 26, h: 20, vx: 90 };",`const enemies = [
  { kind: 'keese', x: 100, y: 150, w: 26, h: 20, vx: 90, vy: 0 },
  { kind: 'keese', x: 380, y: 230, w: 26, h: 20, vx: -70, vy: 0 },
  { kind: 'octorok', x: 300, y: 90, w: 28, h: 28, vx: 0, vy: 50 }
];`],[`    // Simple AI: if Link is close, the Keese flies toward him
    if (Q.dist(link, keese) < 160) {
      if (keese.x < link.x) keese.x = keese.x + 60 * dt;
      else keese.x = keese.x - 60 * dt;
      if (keese.y < link.y) keese.y = keese.y + 60 * dt;
      else keese.y = keese.y - 60 * dt;
    } else {
      // Otherwise it flies left and right
      keese.x = keese.x + keese.vx * dt;
      if (keese.x < 40 || keese.x > 420) keese.vx = -keese.vx;
    }

    // Touching the Keese costs a heart
    hurtTime = hurtTime - dt;
    if (hurtTime <= 0 && Q.hit(link, keese)) {
      hearts = hearts - 1;
      hurtTime = 1.5;
    }`,`    // Move every enemy in the list
    hurtTime = hurtTime - dt;
    for (const e of enemies) {
      if (e.kind === 'keese' && Q.dist(link, e) < 160) {
        // Simple AI: Keese fly toward Link when he is close
        if (e.x < link.x) e.x = e.x + 60 * dt;
        else e.x = e.x - 60 * dt;
        if (e.y < link.y) e.y = e.y + 60 * dt;
        else e.y = e.y - 60 * dt;
      } else {
        e.x = e.x + e.vx * dt;
        e.y = e.y + e.vy * dt;
        if (e.x < 40 || e.x > 420) e.vx = -e.vx;
        if (e.y < 40 || e.y > 250) e.vy = -e.vy;
      }
      // Touching any enemy costs a heart
      if (hurtTime <= 0 && Q.hit(link, e)) {
        hearts = hearts - 1;
        hurtTime = 1.5;
      }
    }`],["    Q.sprite('keese', keese.x - 3, keese.y - 6, 32, 32);","    for (const e of enemies) Q.sprite(e.kind, e.x - 3, e.y - 4, 32, 32);"]],"t7");ee.t8=z(ee.t7,[[`// THE ROOM: # is a wall and . is the floor
const ROOM = [
  '###############',
  '#..r.......r..#',
  '#..#.......#..#',
  '#.............#',
  '#.....r.r.....#',
  '#.............#',
  '#.............#',
  '#..#.......#..#',
  '#..r.......r..#',
  '###############'
];
const map = Q.map(ROOM);`,`// THE ROOMS: # wall, r rupee, k Keese, o Octorok, D door to the next room, L start
const ROOMS = [
  [
    '###############',
    '#L.r.......r..#',
    '#..#...k...#..#',
    '#.............#',
    '#.....r.r.....D',
    '#.............#',
    '#........o....#',
    '#..#.......#..#',
    '#..r.......r..#',
    '###############'
  ],
  [
    '###############',
    '#L...#...#...r#',
    '#.r..#.k.#....#',
    '#....#...#..r.#',
    '#.............#',
    '#..k.....o....#',
    '#....#...#....#',
    '#.r..#...#..r.#',
    '#....#...#....#',
    '###############'
  ]
];
let level = 0;
let map = Q.map(ROOMS[0]);`],["const link = { x: 226, y: 146, w: 28, h: 28 }; // the middle: (480 - 28) / 2 = 226 and (320 - 28) / 2 = 146","const link = { x: 34, y: 34, w: 28, h: 28 };"],["const rupees = map.items.r || [];","let rupees = [];"],[`const enemies = [
  { kind: 'keese', x: 100, y: 150, w: 26, h: 20, vx: 90, vy: 0 },
  { kind: 'keese', x: 380, y: 230, w: 26, h: 20, vx: -70, vy: 0 },
  { kind: 'octorok', x: 300, y: 90, w: 28, h: 28, vx: 0, vy: 50 }
];`,`let enemies = [];

// LEVELS: load a room, its rupees and its enemies
function loadLevel(n) {
  level = n;
  map = Q.map(ROOMS[n]);
  rupees = map.items.r || [];
  enemies = [];
  for (const k of map.items.k || []) enemies.push({ kind: 'keese', x: k.x, y: k.y, w: 26, h: 20, vx: 90, vy: 0 });
  for (const o of map.items.o || []) enemies.push({ kind: 'octorok', x: o.x, y: o.y, w: 28, h: 28, vx: 0, vy: 50 });
  link.x = map.start.x + 2;
  link.y = map.start.y + 2;
}
loadLevel(0);`],[`  hearts = 3;
  score = 0;
  link.x = 40;
  link.y = 40;
  for (const r of rupees) r.taken = false;`,`  hearts = 3;
  score = 0;
  loadLevel(0);`],["    // Move every enemy in the list",`    // Walking into a door takes Link to the next room
    for (const d of map.items.D || []) {
      if (Q.hit(link, d) && level + 1 < ROOMS.length) loadLevel(level + 1);
    }

    // Move every enemy in the list`],[`    for (const r of rupees) {
      if (!r.taken) Q.sprite('rupee', r.x + 6, r.y + 4, 20, 24);
    }
`,`    for (const r of rupees) {
      if (!r.taken) Q.sprite('rupee', r.x + 6, r.y + 4, 20, 24);
    }
    for (const d of map.items.D || []) Q.sprite('door', d.x, d.y);
`],["    Q.text('Rupees: ' + score, 12, 16);","    Q.text('Rupees: ' + score + '   Room ' + (level + 1), 12, 16);"]],"t8");ee.t9=z(ee.t8,[[`loadLevel(0);
`,`loadLevel(0);

// MUSIC: an original temple tune made for Code Quest
Q.music('temple');
`],[`        r.taken = true;
        score = score + 1;`,`        r.taken = true;
        score = score + 1;
        Q.sound('rupee');`],["      if (Q.hit(link, d) && level + 1 < ROOMS.length) loadLevel(level + 1);",`      if (Q.hit(link, d) && level + 1 < ROOMS.length) {
        Q.sound('door');
        loadLevel(level + 1);
      }`],[`      if (hurtTime <= 0 && Q.hit(link, e)) {
        hearts = hearts - 1;
        hurtTime = 1.5;
      }`,`      if (hurtTime <= 0 && Q.hit(link, e)) {
        hearts = hearts - 1;
        hurtTime = 1.5;
        Q.sound(hearts > 0 ? 'hurt' : 'lose');
      }`]],"t9");ee.t10=z(ee.t9,[[`let enemies = [];
`,`let enemies = [];

// NAVI follows Link around
const navi = { x: 60, y: 30 };
`],["        Q.sound('rupee');",`        Q.sound('rupee');
        Q.particles(r.x + 16, r.y + 16, { color: '#7cf29a', count: 18 }); // sparkles!`],["        Q.sound(hearts > 0 ? 'hurt' : 'lose');",`        Q.sound(hearts > 0 ? 'hurt' : 'lose');
        Q.shake(6, 0.3); // the screen shakes`],["    // Walking into a door takes Link to the next room",`    // Navi glides toward a spot next to Link
    navi.x = navi.x + (link.x + 26 - navi.x) * 3 * dt;
    navi.y = navi.y + (link.y - 14 - navi.y) * 3 * dt;

    // Walking into a door takes Link to the next room`],["    for (const e of enemies) Q.sprite(e.kind, e.x - 3, e.y - 4, 32, 32);",`    for (const e of enemies) Q.sprite(e.kind, e.x - 3, e.y - 4, 32, 32);
    Q.sprite('navi', navi.x, navi.y + Math.sin(Q.time * 5) * 4, 20, 20);
    if (hurtTime > 1.2) Q.rect(0, 0, 480, 320, 'rgba(255,0,0,0.25)');`]],"t10");ee.tM=z(ee.t10,[["// NAVI follows Link around",`// MORPHA: a water tentacle that rises and sinks in a pattern
const morpha = { x: 225, y: 200, w: 30, h: 40 };

// NAVI follows Link around`],["    // Navi glides toward a spot next to Link",`    // Morpha grows tall and short, again and again
    morpha.h = 30 + (Math.sin(Q.time * 2) + 1) * 30;
    morpha.y = 260 - morpha.h;
    if (hurtTime <= 0 && Q.hit(link, morpha)) {
      hearts = hearts - 1;
      hurtTime = 1.5;
      Q.sound('hurt');
      Q.shake(6, 0.3);
    }

    // Navi glides toward a spot next to Link`],[`    for (const e of enemies) Q.sprite(e.kind, e.x - 3, e.y - 4, 32, 32);
`,`    for (const e of enemies) Q.sprite(e.kind, e.x - 3, e.y - 4, 32, 32);
    Q.rect(205, 250, 70, 14, 'rgba(60,140,255,0.6)');
    Q.rect(morpha.x, morpha.y, morpha.w, morpha.h, 'rgba(90,170,255,0.75)');
    Q.circle(morpha.x + 15, morpha.y, 12, '#c62828');
`]],"tM");ee.t11=z(ee.t10,[["// NAVI follows Link around",`// MENUS AND SAVING: start on the title screen and remember the best score
let screen = 'title';
let best = 0;
Q.load('best', function (saved) {
  best = saved || 0;
});

// NAVI follows Link around`],[`    // dt is how many seconds passed since the last frame
    if (hearts <= 0) {`,`    // dt is how many seconds passed since the last frame
    if (screen === 'title') {
      if (Q.tap('a') || Q.tap('start') || Q.clicked()) screen = 'play';
      return;
    }
    if (hearts <= 0) {`],["        Q.sound(hearts > 0 ? 'hurt' : 'lose');",`        Q.sound(hearts > 0 ? 'hurt' : 'lose');
        if (hearts <= 0 && score > best) {
          best = score;
          Q.save('best', best); // remember it for next time
        }`],[`  draw() {
    Q.drawMap(map);`,`  draw() {
    if (screen === 'title') {
      Q.bg('bg.temple', '#16261d');
      Q.sprite('link', 200, 70, 80, 80);
      Q.text('Temple Adventure', 240, 180, { size: 34, align: 'center', color: '#ffe066' });
      Q.text('Press A (space) or tap to start', 240, 220, { size: 16, align: 'center' });
      Q.text('Best: ' + best + ' rupees', 240, 255, { size: 14, align: 'center', color: '#9be7ff' });
      return;
    }
    Q.drawMap(map);`]],"t11");ee.tD=z(ee.t11,[["// NAVI follows Link around",`// DARK LINK copies every move Link makes, like a mirror
const dark = { x: 400, y: 230, w: 28, h: 28 };

// NAVI follows Link around`],[`    // Move, but stop at the walls
    Q.move(link, dx, dy, map.walls);`,`    // Move, but stop at the walls
    Q.move(link, dx, dy, map.walls);
    // Dark Link moves the opposite way left and right, the same way up and down
    Q.move(dark, -dx, dy, map.walls);
    if (hurtTime <= 0 && Q.hit(link, dark)) {
      hearts = hearts - 1;
      hurtTime = 1.5;
      Q.sound('hurt');
    }`],["    Q.sprite('navi', navi.x,",`    Q.sprite('darklink', dark.x, dark.y, dark.w, dark.h, { walk: link.walking, flip: !link.flip });
    Q.sprite('navi', navi.x,`]],"tD");ee.t15=z(ee.t11,[["let screen = 'title';",`let screen = 'title';
let won = false;`],[`    if (hearts <= 0) {
      if (Q.tap('a')) restart();
      return;
    }`,`    if (hearts <= 0 || won) {
      if (Q.tap('a')) { won = false; restart(); }
      return;
    }`],["    // Walking into a door takes Link to the next room",`    // VICTORY: all rupees in the last room are collected
    if (level === ROOMS.length - 1 && rupees.every(function (r) { return r.taken; })) {
      won = true;
      Q.sound('chest');
      if (score > best) { best = score; Q.save('best', best); }
    }

    // Walking into a door takes Link to the next room`],[`    if (hearts <= 0) {
      Q.rect(0, 0, 480, 320, 'rgba(0,0,0,0.6)');`,`    if (won) {
      Q.rect(0, 0, 480, 320, 'rgba(0,0,0,0.55)');
      Q.sprite('chest', 208, 90, 64, 64, { open: true });
      Q.text('You cleared the temple!', 240, 190, { size: 28, align: 'center', color: '#ffe066' });
      Q.text('Press A (space) to play again', 240, 230, { size: 16, align: 'center' });
    }
    if (hearts <= 0) {
      Q.rect(0, 0, 480, 320, 'rgba(0,0,0,0.6)');`]],"t15");ee.tG=z(ee.t15,[[`    '#....#...#....#',
    '###############'
  ]
];`,`    '#....#...#....D',
    '###############'
  ],
  [
    '###############',
    '#L............#',
    '#..r.......r..#',
    '#......G......#',
    '#.............#',
    '#..r.......r..#',
    '#.............#',
    '#.....r.r.....#',
    '#.............#',
    '###############'
  ]
];`],[`let enemies = [];
`,`let enemies = [];

// GANONDORF floats in the last room and throws fireballs
let ganon = null;
let fireballs = [];
`],[`  link.x = map.start.x + 2;
  link.y = map.start.y + 2;
}`,`  link.x = map.start.x + 2;
  link.y = map.start.y + 2;
  const g = (map.items.G || [])[0];
  ganon = g ? { x: g.x, y: g.y, w: 32, h: 32, timer: 2 } : null;
  fireballs = [];
}`],["    // Navi glides toward a spot next to Link",`    // Ganondorf drifts and throws a fireball at Link every 2 seconds
    if (ganon) {
      ganon.x = 224 + Math.sin(Q.time) * 120;
      ganon.timer = ganon.timer - dt;
      if (ganon.timer <= 0) {
        ganon.timer = 2;
        const len = Q.dist(link, ganon) || 1;
        fireballs.push({ x: ganon.x + 8, y: ganon.y + 8, w: 16, h: 16, vx: (link.x - ganon.x) / len * 110, vy: (link.y - ganon.y) / len * 110 });
        Q.sound('shoot');
      }
    }
    for (const f of fireballs) {
      f.x = f.x + f.vx * dt;
      f.y = f.y + f.vy * dt;
      if (hurtTime <= 0 && Q.hit(link, f)) {
        hearts = hearts - 1;
        hurtTime = 1.5;
        Q.sound('hurt');
        Q.shake(6, 0.3);
      }
    }

    // Navi glides toward a spot next to Link`],["    Q.sprite('navi', navi.x,",`    if (ganon && !won) Q.sprite('ganondorf', ganon.x, ganon.y, 40, 40);
    for (const f of fireballs) Q.sprite('fireball', f.x - 4, f.y - 4, 24, 24);
    Q.sprite('navi', navi.x,`],["      Q.text('You cleared the temple!', 240, 190,","      Q.text('Ganondorf is sealed away!', 240, 190,"]],"tG");ee.p0=`<!DOCTYPE html>
<html>
<head>
<title>Hyrule Hills Platformer</title>
</head>
<body>
<script>
// THE LEVEL: # ground, r rupee, t Tektite, F fairy goal, L start
const LEVEL = [
  '........................................',
  '........................................',
  '........................................',
  '..................r.r...................',
  '.................#####.........r.r......',
  '..........r..................#####...F..',
  '.........###....t.........t.........###.',
  '.L..r.........#####...r...####..........',
  '######..##########..#########..#########',
  '######..##########..#########..#########'
];
const map = Q.map(LEVEL);
const rupees = map.items.r || [];
const tektites = (map.items.t || []).map(function (t) { return { x: t.x, y: t.y, w: 26, h: 24, baseY: t.y, phase: t.x }; });
const goal = (map.items.F || [])[0];

// LINK can run and jump
const link = { x: map.start.x, y: map.start.y, w: 26, h: 30, vy: 0, onGround: false };
const gravity = 900;   // pulls Link down
const jumpPower = 330; // how hard Link jumps
let score = 0;
let hearts = 3;
let state = 'play';
let camX = 0;

function respawn() {
  link.x = map.start.x;
  link.y = map.start.y;
  link.vy = 0;
}

Q.game({
  w: 480,
  h: 320,
  update(dt) {
    if (state !== 'play') {
      if (Q.tap('a')) { state = 'play'; hearts = 3; score = 0; respawn(); rupees.forEach(function (r) { r.taken = false; }); }
      return;
    }
    // Run left and right
    let dx = 0;
    if (Q.key('left')) { dx = -150 * dt; link.flip = true; }
    if (Q.key('right')) { dx = 150 * dt; link.flip = false; }
    // Jump only when standing on the ground
    if ((Q.tap('a') || Q.tap('up')) && link.onGround) {
      link.vy = -jumpPower;
      Q.sound('jump');
    }
    // Gravity makes Link fall
    link.vy = link.vy + gravity * dt;
    const hitY = Q.move(link, dx, link.vy * dt, map.walls);
    link.onGround = hitY && link.vy > 0;
    if (hitY) link.vy = 0;
    link.walking = dx !== 0;

    // Falling into a pit costs a heart
    if (link.y > 340) {
      hearts = hearts - 1;
      Q.sound('hurt');
      Q.shake(5, 0.3);
      if (hearts <= 0) state = 'over'; else respawn();
    }
    // Collect rupees
    for (const r of rupees) {
      if (!r.taken && Q.hit(link, r)) { r.taken = true; score = score + 1; Q.sound('rupee'); Q.particles(r.x + 16, r.y + 16, { color: '#7cf29a' }); }
    }
    // Tektites hop up and down
    for (const t of tektites) {
      t.y = t.baseY - Math.abs(Math.sin(Q.time * 3 + t.phase)) * 50;
      if (Q.hit(link, t)) { hearts = hearts - 1; Q.sound('hurt'); Q.shake(5, 0.3); if (hearts <= 0) state = 'over'; else respawn(); }
    }
    // Reach the fairy to win
    if (goal && Q.hit(link, goal)) { state = 'win'; Q.sound('win'); }
    // The camera follows Link
    camX = Q.clamp(link.x - 200, 0, map.cols * 32 - 480);
  },
  draw() {
    Q.bg('bg.field', '#8fd3ff');
    for (let i = 0; i < 5; i++) Q.sprite('cloud', ((i * 170 - camX * 0.3) % 900 + 900) % 900 - 100, 30 + (i % 2) * 40, 90, 50);
    const g = Q.ctx();
    g.save();
    g.translate(-camX, 0);
    for (const w of map.walls) Q.sprite('platform', w.x, w.y, 32, 32);
    for (const r of rupees) if (!r.taken) Q.sprite('rupee', r.x + 6, r.y + 4, 20, 24);
    for (const t of tektites) Q.sprite('tektite', t.x - 3, t.y - 4, 32, 32);
    if (goal) Q.sprite('fairy', goal.x, goal.y - 4, 32, 32);
    Q.sprite('link', link.x - 3, link.y - 2, 32, 32, { walk: link.walking, flip: link.flip });
    g.restore();
    Q.text('Rupees: ' + score, 12, 16);
    for (let i = 0; i < 3; i++) Q.sprite('heart', 390 + i * 28, 4, 24, 24, { empty: i >= hearts });
    if (state === 'win') { Q.rect(0, 0, 480, 320, 'rgba(0,0,0,.5)'); Q.text('You reached the fairy!', 240, 150, { size: 28, align: 'center', color: '#ffe066' }); Q.text('Press A to play again', 240, 190, { size: 16, align: 'center' }); }
    if (state === 'over') { Q.rect(0, 0, 480, 320, 'rgba(0,0,0,.6)'); Q.text('Game Over', 240, 150, { size: 34, align: 'center' }); Q.text('Press A to try again', 240, 190, { size: 16, align: 'center' }); }
  }
});
<\/script>
</body>
</html>`;ee.p1=z(ee.p0,[["const jumpPower = 330; // how hard Link jumps","const jumpPower = 440; // how hard Link jumps (higher number = higher jump!)"]],"p1");ee.s0=`<!DOCTYPE html>
<html>
<head>
<title>Fairy Defender</title>
</head>
<body>
<script>
// NAVI defends the forest! Move with left/right, shoot light with A (space)
const navi = { x: 224, y: 280, w: 28, h: 28 };
let shots = [];
let enemies = [];
let score = 0;
let hearts = 3;
let state = 'play';

// A new Keese swoops in every 1.2 seconds
Q.every(1.2, function () {
  if (state === 'play') enemies.push({ x: Q.rand(20, 440), y: -30, w: 28, h: 22, speed: Q.rand(50, 90) });
});

Q.game({
  w: 480,
  h: 320,
  update(dt) {
    if (state === 'over') {
      if (Q.tap('a')) { state = 'play'; score = 0; hearts = 3; enemies = []; shots = []; }
      return;
    }
    // Move Navi
    if (Q.key('left')) navi.x = navi.x - 220 * dt;
    if (Q.key('right')) navi.x = navi.x + 220 * dt;
    navi.x = Q.clamp(navi.x, 0, 452);
    // Shoot a ball of light
    if (Q.tap('a')) { shots.push({ x: navi.x + 9, y: navi.y - 6, w: 10, h: 16 }); Q.sound('shoot'); }
    for (const s of shots) s.y = s.y - 360 * dt;
    // Enemies fly down
    for (const e of enemies) {
      e.y = e.y + e.speed * dt;
      if (e.y > 320) { e.dead = true; hearts = hearts - 1; Q.sound('hurt'); Q.shake(5, 0.25); }
      for (const s of shots) {
        if (!s.dead && !e.dead && Q.hit(s, e)) {
          s.dead = true; e.dead = true; score = score + 10;
          Q.sound('hit'); Q.particles(e.x + 14, e.y + 11, { color: '#c4b5fd', count: 16 });
        }
      }
    }
    shots = shots.filter(function (s) { return !s.dead && s.y > -20; });
    enemies = enemies.filter(function (e) { return !e.dead; });
    if (hearts <= 0) { state = 'over'; Q.sound('lose'); }
  },
  draw() {
    Q.bg('bg.forest', '#0f2a1a');
    for (let i = 0; i < 30; i++) Q.circle((i * 97) % 480, (i * 53 + Q.time * 20) % 320, 1.5, 'rgba(255,255,200,.5)');
    for (const s of shots) Q.sprite('light', s.x - 7, s.y - 4, 24, 24);
    for (const e of enemies) Q.sprite('keese', e.x - 2, e.y - 5, 32, 32);
    Q.sprite('navi', navi.x - 4, navi.y - 4, 36, 36);
    Q.text('Score: ' + score, 12, 16);
    for (let i = 0; i < 3; i++) Q.sprite('heart', 390 + i * 28, 4, 24, 24, { empty: i >= hearts });
    if (state === 'over') { Q.rect(0, 0, 480, 320, 'rgba(0,0,0,.6)'); Q.text('The forest needs you!', 240, 140, { size: 28, align: 'center' }); Q.text('Score ' + score + ' - press A to try again', 240, 185, { size: 16, align: 'center' }); }
  }
});
<\/script>
</body>
</html>`;ee.s1=z(ee.s0,[[`// A new Keese swoops in every 1.2 seconds
Q.every(1.2, function () {
  if (state === 'play') enemies.push({ x: Q.rand(20, 440), y: -30, w: 28, h: 22, speed: Q.rand(50, 90) });
});`,`// Keese swoop in faster and faster as the score goes up
let spawnTimer = 1.2;`],["    // Move Navi",`    spawnTimer = spawnTimer - dt;
    if (spawnTimer <= 0) {
      enemies.push({ x: Q.rand(20, 440), y: -30, w: 28, h: 22, speed: Q.rand(50, 90) + score * 0.5 });
      spawnTimer = Math.max(0.35, 1.2 - score * 0.005);
    }
    // Move Navi`]],"s1");ee.m0=`<!DOCTYPE html>
<html>
<head>
<title>Rupee Match</title>
</head>
<body>
<script>
// A 6 x 6 grid of rupees. Tap one, then tap a neighbor to swap. Line up 3 of a kind!
const SIZE = 6;
const CELL = 44;
const LEFT = 108;
const TOP = 30;
let grid = [];
let picked = null;
let score = 0;

function randomGem() { return Math.floor(Math.random() * 5); }

for (let r = 0; r < SIZE; r++) {
  grid.push([]);
  for (let c = 0; c < SIZE; c++) grid[r].push(randomGem());
}

// Find every gem that is part of 3 or more in a row
function findMatches() {
  const hits = [];
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
    const g = grid[r][c];
    if (g < 0) continue;
    if (c <= SIZE - 3 && grid[r][c + 1] === g && grid[r][c + 2] === g) hits.push([r, c], [r, c + 1], [r, c + 2]);
    if (r <= SIZE - 3 && grid[r + 1][c] === g && grid[r + 2][c] === g) hits.push([r, c], [r + 1, c], [r + 2, c]);
  }
  return hits;
}

// Remove matches, let gems fall, and add new ones on top
function clearMatches() {
  let hits = findMatches();
  let total = 0;
  while (hits.length > 0) {
    for (const [r, c] of hits) {
      if (grid[r][c] >= 0) { grid[r][c] = -1; total = total + 1; Q.particles(LEFT + c * CELL + 22, TOP + r * CELL + 22, { color: '#ffe066', count: 6 }); }
    }
    for (let c = 0; c < SIZE; c++) {
      const col = [];
      for (let r = SIZE - 1; r >= 0; r--) if (grid[r][c] >= 0) col.push(grid[r][c]);
      for (let r = SIZE - 1; r >= 0; r--) grid[r][c] = col.length ? col.shift() : randomGem();
    }
    hits = findMatches();
  }
  return total;
}
clearMatches();
score = 0;

function swap(a, b) {
  const t = grid[a.r][a.c];
  grid[a.r][a.c] = grid[b.r][b.c];
  grid[b.r][b.c] = t;
}

Q.game({
  w: 480,
  h: 320,
  update(dt) {
    if (!Q.clicked()) return;
    const c = Math.floor((Q.mouse.x - LEFT) / CELL);
    const r = Math.floor((Q.mouse.y - TOP) / CELL);
    if (r < 0 || c < 0 || r >= SIZE || c >= SIZE) { picked = null; return; }
    if (!picked) { picked = { r: r, c: c }; Q.sound('step'); return; }
    const near = Math.abs(picked.r - r) + Math.abs(picked.c - c) === 1;
    if (near) {
      swap(picked, { r: r, c: c });
      const cleared = clearMatches();
      if (cleared === 0) { swap(picked, { r: r, c: c }); Q.sound('hit'); }
      else { score = score + cleared; Q.sound('match'); }
    }
    picked = null;
  },
  draw() {
    Q.bg('bg.water', '#123047');
    Q.rect(LEFT - 8, TOP - 8, SIZE * CELL + 16, SIZE * CELL + 16, 'rgba(0,0,0,.35)');
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      const x = LEFT + c * CELL, y = TOP + r * CELL;
      Q.rect(x + 2, y + 2, CELL - 4, CELL - 4, (r + c) % 2 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.14)');
      if (picked && picked.r === r && picked.c === c) Q.rect(x, y, CELL, CELL, 'rgba(255,224,102,.45)');
      if (grid[r][c] >= 0) Q.sprite('gem' + grid[r][c], x + 6, y + 4, 32, 36, { c: c });
    }
    Q.text('Score: ' + score, 12, 16);
    Q.text('Tap a rupee, then a neighbor', 12, 300, { size: 12, color: '#bde0ff' });
  }
});
<\/script>
</body>
</html>`;ee.m1=z(ee.m0,[["      else { score = score + cleared; Q.sound('match'); }","      else { score = score + cleared * 3; Q.sound('match'); } // each gem is worth 3 points now!"]],"m1");var zt=ee;var tl=z(zt.t15,[["// THE ROOMS: # wall, r rupee, k Keese, o Octorok, D door to the next room, L start","// THE ROOMS: # wall, r rupee, k Keese, o Octorok, t torch, D door to the next room, L start"],[`const ROOMS = [
  [
    '###############',
    '#L.r.......r..#',
    '#..#...k...#..#',
    '#.............#',
    '#.....r.r.....D',
    '#.............#',
    '#........o....#',
    '#..#.......#..#',
    '#..r.......r..#',
    '###############'
  ],
  [
    '###############',
    '#L...#...#...r#',
    '#.r..#.k.#....#',
    '#....#...#..r.#',
    '#.............#',
    '#..k.....o....#',
    '#....#...#....#',
    '#.r..#...#..r.#',
    '#....#...#....#',
    '###############'
  ]
];`,`const ROOMS = [
  [
    '###############',
    '#L.r...t...r.t#',
    '#..#...k...#..#',
    '#.............#',
    '#.....r.r.....D',
    '#.............#',
    '#........o....#',
    '#..#.......#..#',
    '#t.r...t...r.t#',
    '###############'
  ],
  [
    '###############',
    '#L...#.t.#...r#',
    '#.r..#.k.#....#',
    '#....#...#..r.#',
    '#t...........t#',
    '#..k.....o....#',
    '#....#...#....#',
    '#.r..#...#..r.#',
    '#....#.t.#....#',
    '###############'
  ]
];`],["let rupees = [];",`let rupees = [];
let torches = []; // every t in the room is a burning torch`],["  rupees = map.items.r || [];",`  rupees = map.items.r || [];
  torches = map.items.t || [];
  for (const t of torches) map.walls.push(t); // torches are solid, like walls`],["let won = false;",`let won = false;
let wonAt = 0; // the time the chest opened (for the fanfare)`],[`      won = true;
      Q.sound('chest');`,`      won = true;
      wonAt = Q.time;
      Q.sound('chest');
      Q.particles(240, 122, { color: '#ffe066', count: 40, speed: 170, life: 1.1 }); // golden fireworks
      Q.after(0.45, function () { Q.sound('magic'); });
      Q.shake(3, 0.2);`],["// THE GAME LOOP: update() and draw() run about 60 times every second",`// DUNGEON ART: the room, its door, the torches and the rupees
function drawRoom() {
  Q.drawMap(map);
  for (const d of map.items.D || []) {
    Q.glow(d.x + 16, d.y + 18, 40, '#7fd4ff', 0.3 + Math.sin(Q.time * 3) * 0.1); // the door glows softly
    Q.sprite('door', d.x, d.y);
  }
  for (const t of torches) Q.sprite('torch', t.x, t.y, 32, 32, { c: t.x / 32, r: t.y / 32 });
  for (const r of rupees) {
    if (!r.taken) {
      Q.glow(r.x + 16, r.y + 16, 16, '#7cf29a', 0.25);
      Q.sprite('rupee', r.x + 6, r.y + 4, 20, 24, { shadow: true, c: r.x });
    }
  }
}

// LIGHTS: the dungeon is dark. Link, Navi, the torches and the door make light.
function drawLights(heroX, heroY, darkness) {
  const lights = [{ x: heroX, y: heroY, r: 105, color: '#fff1c4', glow: 0.12 }];
  lights.push({ x: navi.x + 10, y: navi.y + 10, r: 55, color: '#8fd0ff', glow: 0.3 });
  for (const t of torches) lights.push({ x: t.x + 16, y: t.y + 4, r: 120, color: '#ff9a3c', flicker: true });
  for (const d of map.items.D || []) lights.push({ x: d.x + 16, y: d.y + 16, r: 64, color: '#7fd4ff', glow: 0.15 });
  Q.lighting({ darkness: darkness, lights: lights });
}

// THE GAME LOOP: update() and draw() run about 60 times every second`],[`      Q.bg('bg.temple', '#16261d');
      Q.sprite('link', 200, 70, 80, 80);
      Q.text('Temple Adventure', 240, 180, { size: 34, align: 'center', color: '#ffe066' });
      Q.text('Press A (space) or tap to start', 240, 220, { size: 16, align: 'center' });
      Q.text('Best: ' + best + ' rupees', 240, 255, { size: 14, align: 'center', color: '#9be7ff' });`,`      // TITLE SCREEN: the first room, lit by torches, with Link in the middle
      drawRoom();
      Q.sprite('link', 216, 170, 48, 48);
      navi.x = 230 + Math.cos(Q.time * 1.6) * 46;
      navi.y = 172 + Math.sin(Q.time * 3.2) * 12;
      Q.sprite('navi', navi.x, navi.y, 20, 20);
      drawLights(240, 200, 0.74);
      Q.ambience('dust');
      Q.vignette(0.65);
      Q.rect(0, 56, 480, 72, 'rgba(0,0,0,0.3)');
      Q.text('Temple Adventure', 240, 86, { size: 42, align: 'center', font: 'serif', gradient: ['#fff4c2', '#d99a1e'], stroke: '#2a1804', strokeWidth: 4, glow: 'rgba(255,190,80,0.7)' });
      Q.text('~ a tiny dungeon quest ~', 240, 116, { size: 14, align: 'center', font: 'serif', color: '#e9dcbc' });
      Q.rect(0, 232, 480, 60, 'rgba(0,0,0,0.45)');
      Q.text('Press A (space) or tap to start', 240, 250, { size: 17, align: 'center', color: '#fff6dc', alpha: 0.6 + Math.sin(Q.time * 4) * 0.4 });
      Q.text('Best: ' + best + ' rupees', 240, 276, { size: 14, align: 'center', color: '#9be7ff' });`],[`    Q.drawMap(map);
    for (const r of rupees) {
      if (!r.taken) Q.sprite('rupee', r.x + 6, r.y + 4, 20, 24);
    }
    for (const d of map.items.D || []) Q.sprite('door', d.x, d.y);`,"    drawRoom();"],["    Q.text('Rupees: ' + score + '   Room ' + (level + 1), 12, 16);",`    drawLights(link.x + 14, link.y + 14, 0.62);
    Q.ambience('dust');
    Q.vignette(0.5);
    // HUD: a dark strip so the numbers are easy to read
    Q.rect(0, 0, 480, 30, 'rgba(0,0,0,0.35)');
    Q.text('Rupees: ' + score + '   Room ' + (level + 1), 12, 16);`],[`      Q.rect(0, 0, 480, 320, 'rgba(0,0,0,0.55)');
      Q.sprite('chest', 208, 90, 64, 64, { open: true });
      Q.text('You cleared the temple!', 240, 190, { size: 28, align: 'center', color: '#ffe066' });`,`      Q.rect(0, 0, 480, 320, 'rgba(0,0,0,0.55)');
      // CHEST FANFARE: golden rays spin behind the chest as it pops up
      const g = Q.ctx();
      const pop = Math.min(1, (Q.time - wonAt) * 3); // grows from 0 to 1
      g.save();
      g.translate(240, 120);
      g.rotate(Q.time * 0.5);
      g.globalCompositeOperation = 'lighter';
      g.fillStyle = 'rgba(255, 214, 110, 0.13)';
      for (let i = 0; i < 12; i++) {
        g.rotate(Math.PI / 6);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(-16 * pop, -190 * pop);
        g.lineTo(16 * pop, -190 * pop);
        g.closePath();
        g.fill();
      }
      g.restore();
      Q.glow(240, 120, 90 * pop, '#ffd36a', 0.55);
      const size = 20 + 44 * pop;
      Q.sprite('chest', 240 - size / 2, 152 - size, size, size, { open: true });
      Q.ambience('embers', { color: '#ffd36a' });
      Q.text('You cleared the temple!', 240, 190, { size: 30, align: 'center', font: 'serif', gradient: ['#fff4c2', '#e0a526'], stroke: '#2a1804', glow: 'rgba(255,190,80,0.6)' });`],["      Q.text('Game Over', 240, 140, { size: 36, align: 'center' });","      Q.text('Game Over', 240, 140, { size: 38, align: 'center', font: 'serif', gradient: ['#ffd0d0', '#d03a3a'], stroke: '#2a0606' });"]]),ol=z(zt.p0,[["const goal = (map.items.F || [])[0];",`const goal = (map.items.F || [])[0];

// GROUND: remember which squares are ground, so grass only grows on the top ones
const ground = {};
for (const w of map.walls) ground[w.x + ',' + w.y] = true;`],["    link.onGround = hitY && link.vy > 0;",`    const landed = hitY && link.vy > 0 && !link.onGround;
    link.onGround = hitY && link.vy > 0;
    if (landed) Q.particles(link.x + 13, link.y + 30, { color: '#f1e6c8', count: 8, speed: 45, life: 0.35 }); // a little dust puff`],["Q.game({",`// SKY: a soft gradient with a glowing sun
function drawSky(g) {
  const sky = g.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#4fa3e8');
  sky.addColorStop(0.6, '#a9dcf5');
  sky.addColorStop(1, '#fdf1c8');
  g.fillStyle = sky;
  g.fillRect(0, 0, 480, 320);
  const sunX = 380 - camX * 0.05;
  Q.glow(sunX, 70, 100, '#ffe6a0', 0.5);
  Q.circle(sunX, 70, 22, '#fffbe6');
}

// HILLS: wavy layers. Far layers move slower than near ones (that is called parallax!)
function drawHills(g, speed, baseY, bump, top, bottom, seed) {
  const shift = camX * speed;
  const fill = g.createLinearGradient(0, baseY - bump, 0, 320);
  fill.addColorStop(0, top);
  fill.addColorStop(1, bottom);
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(0, 320);
  for (let x = 0; x <= 480; x += 12) {
    const wx = x + shift;
    const y = baseY - Math.sin(wx * 0.012 + seed) * bump - Math.sin(wx * 0.031 + seed * 2) * bump * 0.4;
    g.lineTo(x, y);
  }
  g.lineTo(480, 320);
  g.closePath();
  g.fill();
}

// TREES: round trees standing on the middle hills
function drawTrees(g, speed) {
  for (let i = 0; i < 8; i++) {
    const x = ((i * 137 - camX * speed) % 1100 + 1100) % 1100 - 60;
    const y = 222 - Math.sin((x + camX * speed) * 0.012 + 2) * 24;
    g.fillStyle = '#4a3420';
    g.fillRect(x - 2, y - 4, 4, 14);
    Q.circle(x, y - 10, 11, '#3f8a45');
    Q.circle(x - 3, y - 13, 5, 'rgba(255,255,255,0.12)');
  }
}

Q.game({`],[`    Q.bg('bg.field', '#8fd3ff');
    for (let i = 0; i < 5; i++) Q.sprite('cloud', ((i * 170 - camX * 0.3) % 900 + 900) % 900 - 100, 30 + (i % 2) * 40, 90, 50);
    const g = Q.ctx();`,`    const g = Q.ctx();
    drawSky(g);
    for (let i = 0; i < 5; i++) Q.sprite('cloud', ((i * 170 - camX * 0.3) % 900 + 900) % 900 - 100, 30 + (i % 2) * 40, 90, 50);
    drawHills(g, 0.15, 200, 34, '#a4cde0', '#86b6cf', 1); // far blue mountains
    drawHills(g, 0.35, 232, 24, '#78bb6e', '#559852', 2); // middle hills
    drawTrees(g, 0.35);
    drawHills(g, 0.6, 268, 16, '#57a54c', '#3a7f36', 3);  // near hills`],["    for (const w of map.walls) Q.sprite('platform', w.x, w.y, 32, 32);","    for (const w of map.walls) Q.sprite('platform', w.x, w.y, 32, 32, { c: w.x / 32, r: w.y / 32, top: !ground[w.x + ',' + (w.y - 32)] });"],["    for (const r of rupees) if (!r.taken) Q.sprite('rupee', r.x + 6, r.y + 4, 20, 24);",`    for (const r of rupees) {
      if (r.taken) continue;
      const bob = Math.sin(Q.time * 3 + r.x) * 3; // rupees float up and down
      Q.glow(r.x + 16, r.y + 16 + bob, 18, '#9dffb8', 0.35);
      Q.sprite('rupee', r.x + 6, r.y + 4 + bob, 20, 24, { c: r.x });
      if (Math.sin(Q.time * 2 + r.x) > 0.95) Q.sprite('star', r.x + 18, r.y + 2 + bob, 10, 10); // twinkle!
    }`],["    if (goal) Q.sprite('fairy', goal.x, goal.y - 4, 32, 32);",`    if (goal) {
      // THE GOAL: a fairy in a beam of light, with sparkles circling around
      const fx = goal.x + 16;
      const fy = goal.y + 10 + Math.sin(Q.time * 2.5) * 4;
      const beam = g.createLinearGradient(0, 0, 0, goal.y + 32);
      beam.addColorStop(0, 'rgba(255, 230, 255, 0)');
      beam.addColorStop(1, 'rgba(255, 230, 255, 0.3)');
      g.fillStyle = beam;
      g.fillRect(fx - 14, 0, 28, goal.y + 32);
      Q.glow(fx, fy, 70, '#ffc8f0', 0.45);
      Q.glow(fx, fy, 26, '#ffffff', 0.5);
      for (let i = 0; i < 6; i++) {
        const a = Q.time * 2 + i * Math.PI / 3;
        Q.sprite('star', fx + Math.cos(a) * 26 - 4, fy + Math.sin(a) * 12 - 4, 8, 8);
      }
      Q.sprite('fairy', goal.x, fy - 16, 32, 32);
    }`],[`    g.restore();
    Q.text('Rupees: ' + score, 12, 16);`,`    g.restore();
    Q.ambience('leaves');
    Q.vignette(0.25);
    Q.text('Rupees: ' + score, 12, 16);`],["Q.text('You reached the fairy!', 240, 150, { size: 28, align: 'center', color: '#ffe066' });","Q.text('You reached the fairy!', 240, 150, { size: 32, align: 'center', font: 'serif', gradient: ['#fff4c2', '#e0a526'], stroke: '#2a1804', glow: 'rgba(255,200,240,0.7)' });"],["Q.text('Game Over', 240, 150, { size: 34, align: 'center' });","Q.text('Game Over', 240, 150, { size: 38, align: 'center', font: 'serif', gradient: ['#ffd0d0', '#d03a3a'], stroke: '#2a0606' });"]]),al=z(zt.s0,[["let state = 'play';",`let state = 'play';
let trail = 0; // time until Navi drops her next sparkle`],["Q.game({",`// NIGHT FOREST: dark sky, twinkling stars, a big moon and pine trees on both sides
function drawNight() {
  const g = Q.ctx();
  const sky = g.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#060b1f');
  sky.addColorStop(0.55, '#10264a');
  sky.addColorStop(1, '#173d3a');
  g.fillStyle = sky;
  g.fillRect(0, 0, 480, 320);
  // the kit's forest picture, very faint, if Code Quest has one
  g.globalAlpha = 0.25;
  Q.bg('bg.forest', 'rgba(0,0,0,0)');
  g.globalAlpha = 1;
  for (let i = 0; i < 40; i++) {
    const twinkle = 0.4 + Math.sin(Q.time * 2 + i * 1.7) * 0.35;
    Q.circle((i * 97) % 480, (i * 53) % 200, i % 5 === 0 ? 1.4 : 0.8, 'rgba(255,255,230,' + twinkle + ')');
  }
  Q.glow(380, 62, 80, '#bcd7ff', 0.45);
  Q.circle(380, 62, 22, '#f4f1dc');
  Q.circle(373, 56, 5, 'rgba(0,0,0,0.08)');
  Q.circle(388, 70, 3.5, 'rgba(0,0,0,0.08)');
  drawPines(g, 0.3, '#0e2433', 80);  // far trees
  drawPines(g, 0.7, '#06121b', 110); // near trees
}

// PINES: trees on the left and right edges that scroll down slowly (we are flying!)
function drawPines(g, speed, color, size) {
  g.fillStyle = color;
  for (let i = 0; i < 6; i++) {
    const y = ((i * 80 + Q.time * 30 * speed) % 480) - 80;
    for (const side of [0, 1]) {
      const x = side === 0 ? 8 + (i % 2) * 24 : 472 - (i % 2) * 24;
      for (let tier = 0; tier < 3; tier++) {
        const top = y - size * 0.5 + tier * size * 0.25;
        const half = size * (0.16 + tier * 0.07);
        g.beginPath();
        g.moveTo(x, top);
        g.lineTo(x + half, top + size * 0.42);
        g.lineTo(x - half, top + size * 0.42);
        g.closePath();
        g.fill();
      }
    }
  }
}

Q.game({`],["    navi.x = Q.clamp(navi.x, 0, 452);",`    navi.x = Q.clamp(navi.x, 0, 452);
    // Navi leaves a trail of sparkles when she moves
    trail = trail - dt;
    if ((Q.key('left') || Q.key('right')) && trail <= 0) {
      Q.particles(navi.x + 14, navi.y + 20, { color: '#bfe6ff', count: 2, speed: 25, life: 0.5, size: 2 });
      trail = 0.05;
    }`],["          Q.sound('hit'); Q.particles(e.x + 14, e.y + 11, { color: '#c4b5fd', count: 16 });",`          Q.sound('hit'); Q.particles(e.x + 14, e.y + 11, { color: '#c4b5fd', count: 16 });
          Q.particles(e.x + 14, e.y + 11, { color: '#fff7c2', count: 8, speed: 160, life: 0.35 });
          Q.shake(3, 0.12); // a tiny screen shake on every hit`],[`    Q.bg('bg.forest', '#0f2a1a');
    for (let i = 0; i < 30; i++) Q.circle((i * 97) % 480, (i * 53 + Q.time * 20) % 320, 1.5, 'rgba(255,255,200,.5)');`,`    drawNight();
    Q.ambience('fireflies');`],["    for (const s of shots) Q.sprite('light', s.x - 7, s.y - 4, 24, 24);",`    for (const s of shots) {
      // each ball of light leaves a glowing trail
      for (let i = 1; i <= 4; i++) Q.glow(s.x + 5, s.y + 6 + i * 9, 10 - i * 1.6, '#7fd8ff', 0.5 - i * 0.1);
      Q.glow(s.x + 5, s.y + 6, 18, '#9be7ff', 0.5);
      Q.sprite('light', s.x - 7, s.y - 4, 24, 24);
    }`],["    for (const e of enemies) Q.sprite('keese', e.x - 2, e.y - 5, 32, 32);",`    for (const e of enemies) {
      Q.glow(e.x + 14, e.y + 10, 16, '#ff4060', 0.35); // red eyes glow in the dark
      Q.sprite('keese', e.x - 2, e.y - 5, 32, 32);
    }`],["    Q.sprite('navi', navi.x - 4, navi.y - 4, 36, 36);",`    Q.glow(navi.x + 14, navi.y + 14, 60, '#7cc4ff', 0.35);
    Q.sprite('navi', navi.x - 4, navi.y - 4, 36, 36);
    Q.vignette(0.55);`],["Q.text('The forest needs you!', 240, 140, { size: 28, align: 'center' });","Q.text('The forest needs you!', 240, 140, { size: 32, align: 'center', font: 'serif', gradient: ['#e8f6ff', '#7cc4ff'], stroke: '#06121b', glow: 'rgba(124,196,255,0.6)' });"]]),sl=z(zt.m0,[[`let score = 0;
`,`let score = 0;

// POP-UP WORDS like "Combo x2!" float up and fade away
const GEM_COLORS = ['#7cf29a', '#8ec5ff', '#ff9a9a', '#ffe58a', '#e0b0ff'];
let popups = [];
function showText(text, color) {
  popups.push({ text: text, color: color, born: Q.time });
}
`],[`  let total = 0;
  while (hits.length > 0) {`,`  let total = 0;
  let wave = 0; // how many times gems fell and matched again
  while (hits.length > 0) {
    wave = wave + 1;`],["if (grid[r][c] >= 0) { grid[r][c] = -1; total = total + 1; Q.particles(LEFT + c * CELL + 22, TOP + r * CELL + 22, { color: '#ffe066', count: 6 }); }",`if (grid[r][c] >= 0) {
        const x = LEFT + c * CELL + 22;
        const y = TOP + r * CELL + 22;
        Q.particles(x, y, { color: GEM_COLORS[grid[r][c]], count: 10, speed: 110 }); // sparkles in the gem's color
        Q.particles(x, y, { color: '#ffffff', count: 4, speed: 60, size: 2 });
        grid[r][c] = -1;
        total = total + 1;
      }`],[`    hits = findMatches();
  }
  return total;`,`    hits = findMatches();
  }
  if (wave >= 2) showText('Combo x' + wave + '!', '#ffe066');
  else if (total >= 4) showText('Great!', '#9be7ff');
  return total;`],[`clearMatches();
score = 0;`,`clearMatches();
score = 0;
popups = []; // no pop-ups for the starting board`],["if (cleared === 0) { swap(picked, { r: r, c: c }); Q.sound('hit'); }","if (cleared === 0) { swap(picked, { r: r, c: c }); Q.sound('hit'); Q.shake(3, 0.15); }"],["Q.game({",`// A box with round corners
function roundBox(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// WATER TEMPLE: deep blue water, light rays from the surface and dancing ripples
function drawWaterTemple() {
  const g = Q.ctx();
  const water = g.createLinearGradient(0, 0, 0, 320);
  water.addColorStop(0, '#11557a');
  water.addColorStop(1, '#061a2e');
  g.fillStyle = water;
  g.fillRect(0, 0, 480, 320);
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = 'rgba(120, 200, 255, 0.06)';
  for (let i = 0; i < 5; i++) {
    const x = 40 + i * 100 + Math.sin(Q.time * 0.5 + i) * 20;
    g.beginPath();
    g.moveTo(x - 18, 0);
    g.lineTo(x + 18, 0);
    g.lineTo(x + 70, 320);
    g.lineTo(x - 10, 320);
    g.closePath();
    g.fill();
  }
  g.restore();
  for (let i = 0; i < 14; i++) {
    const x = (i * 71) % 480 + Math.sin(Q.time * 0.8 + i) * 18;
    const y = (i * 43) % 320 + Math.cos(Q.time * 0.6 + i * 2) * 12;
    Q.glow(x, y, 26 + (i % 3) * 8, '#3fb6ff', 0.12);
  }
  // two stone pillars on the right
  for (const px of [400, 446]) {
    const stone = g.createLinearGradient(px, 0, px + 24, 0);
    stone.addColorStop(0, '#2f6b86');
    stone.addColorStop(1, '#123a52');
    g.fillStyle = stone;
    g.fillRect(px, 20, 24, 290);
    g.fillStyle = '#c9a646';
    g.fillRect(px - 3, 20, 30, 5);
    g.fillRect(px - 3, 300, 30, 5);
  }
}

// THE BOARD: a stone frame with a gold edge, and shiny tiles
function drawBoard() {
  const g = Q.ctx();
  const w = SIZE * CELL;
  g.fillStyle = 'rgba(4, 18, 30, 0.85)';
  roundBox(g, LEFT - 10, TOP - 10, w + 20, w + 20, 12);
  g.fill();
  g.strokeStyle = '#c9a646';
  g.lineWidth = 2;
  roundBox(g, LEFT - 6, TOP - 6, w + 12, w + 12, 9);
  g.stroke();
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
    const x = LEFT + c * CELL, y = TOP + r * CELL;
    const tile = g.createLinearGradient(x, y, x, y + CELL);
    tile.addColorStop(0, (r + c) % 2 ? '#1d5f80' : '#236e93');
    tile.addColorStop(1, (r + c) % 2 ? '#103a54' : '#154764');
    g.fillStyle = tile;
    roundBox(g, x + 2, y + 2, CELL - 4, CELL - 4, 6);
    g.fill();
    g.fillStyle = 'rgba(255, 255, 255, 0.09)';
    g.fillRect(x + 7, y + 3.5, CELL - 14, 2); // shine on top of each tile
  }
}

// SHIMMER: a band of light sweeps across the board, and one gem at a time twinkles
function drawShimmer() {
  const g = Q.ctx();
  const w = SIZE * CELL;
  const pos = (Q.time * 140) % (w * 3) - w * 0.5;
  g.save();
  g.beginPath();
  g.rect(LEFT, TOP, w, w);
  g.clip();
  g.globalCompositeOperation = 'lighter';
  g.translate(LEFT + pos, TOP);
  g.transform(1, 0, -0.45, 1, 0, 0); // lean the band over
  const band = g.createLinearGradient(-40, 0, 40, 0);
  band.addColorStop(0, 'rgba(200, 240, 255, 0)');
  band.addColorStop(0.5, 'rgba(200, 240, 255, 0.2)');
  band.addColorStop(1, 'rgba(200, 240, 255, 0)');
  g.fillStyle = band;
  g.fillRect(-40, 0, 80, w);
  g.restore();
  const step = Math.floor(Q.time * 1.5);
  const spot = (step * 7) % (SIZE * SIZE);
  const s = Math.sin((Q.time * 1.5 - step) * Math.PI) * 16;
  const sx = LEFT + (spot % SIZE) * CELL + 30;
  const sy = TOP + Math.floor(spot / SIZE) * CELL + 12;
  if (s > 1) Q.sprite('star', sx - s / 2, sy - s / 2, s, s);
}

// POP-UPS: draw the floating words
function drawPopups() {
  popups = popups.filter(function (p) { return Q.time - p.born < 1.3; });
  for (let i = 0; i < popups.length; i++) {
    const p = popups[i];
    const age = Q.time - p.born;
    Q.text(p.text, 240, 150 - age * 40 - i * 34, { size: 30 + Math.min(1, age * 6) * 6, align: 'center', font: 'serif', color: p.color, stroke: '#0a2236', strokeWidth: 5, glow: p.color, alpha: Math.min(1, (1.3 - age) * 2.5) });
  }
}

Q.game({`],[`    Q.bg('bg.water', '#123047');
    Q.rect(LEFT - 8, TOP - 8, SIZE * CELL + 16, SIZE * CELL + 16, 'rgba(0,0,0,.35)');
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      const x = LEFT + c * CELL, y = TOP + r * CELL;
      Q.rect(x + 2, y + 2, CELL - 4, CELL - 4, (r + c) % 2 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.14)');
      if (picked && picked.r === r && picked.c === c) Q.rect(x, y, CELL, CELL, 'rgba(255,224,102,.45)');`,`    drawWaterTemple();
    drawBoard();
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      const x = LEFT + c * CELL, y = TOP + r * CELL;
      if (picked && picked.r === r && picked.c === c) {
        Q.glow(x + 22, y + 22, 32, '#ffe066', 0.5 + Math.sin(Q.time * 8) * 0.15); // the picked gem glows
      }`],[`    Q.text('Score: ' + score, 12, 16);
    Q.text('Tap a rupee, then a neighbor', 12, 300, { size: 12, color: '#bde0ff' });`,`    drawShimmer();
    Q.ambience('bubbles');
    Q.vignette(0.45);
    drawPopups();
    // SCORE on a stone tablet
    const g = Q.ctx();
    g.fillStyle = 'rgba(4, 18, 30, 0.75)';
    roundBox(g, 8, 30, 82, 72, 10);
    g.fill();
    g.strokeStyle = '#c9a646';
    g.lineWidth = 1.5;
    g.stroke();
    Q.text('SCORE', 49, 48, { size: 12, align: 'center', color: '#9fd8ff' });
    Q.text(score, 49, 78, { size: 30, align: 'center', font: 'serif', gradient: ['#ffffff', '#9fe0ff'], stroke: '#0a2236' });
    Q.text('Tap a rupee, then a neighbor', 240, 311, { size: 12, align: 'center', color: '#bde0ff' });`]]),Ho={temple:tl,platformer:ol,shooter:al,match:sl};var Pe={v1:{idea:"instructions",name:"Instructions",line:"Code is a list of exact steps the computer follows."},v2:{idea:"order",name:"Order",line:"The computer runs steps from top to bottom, so order matters."},v3:{idea:"precise",name:"Be precise",line:"Computers cannot guess, so every step must be clear and exact."},bv1:{idea:"precise",name:"Short, exact paths",line:"Fewer exact steps can reach the same goal."},v4:{idea:"ai-helper",name:"AI helper",line:"The AI builds from your words, but you check its work."},v5:{idea:"prompt",name:"Prompt",line:"A good prompt says what it is, how it looks, how it behaves."},v6:{idea:"event",name:"Event",line:"A click is an event, and code can do something when it happens."},v7:{idea:"prompt",name:"Looks vs. behavior",line:"CSS controls how things look; JavaScript controls what they do."},v8:{idea:"versions",name:"Versions",line:"Each build is a save point you can go back to."},bv2:{idea:"one-change",name:"One change at a time",line:"Ask for one change per prompt, then check it."},v9:{idea:"variable",name:"Variable",line:"A variable is a named box that remembers a value."},v10:{idea:"event",name:"Event",line:"Code listens for clicks and keys, then reacts."},v11:{idea:"condition",name:"Condition",line:"If something is true, then the code does something."},v12:{idea:"loop",name:"Loop",line:"A loop repeats steps so you do not write them again."},bv3:{idea:"condition",name:"Condition",line:"An if checks a number, like 20 rupees, before acting."},v13:{idea:"function",name:"Function",line:"A function is a named set of steps you can use again."},v14:{idea:"list",name:"List",line:"A list keeps many things in order, starting at number 0."},v15:{idea:"random",name:"Random",line:"Random lets the computer pick a surprise, like rolling a dice."},v16:{idea:"event",name:"Timer events",line:"A timer makes code happen later, or again every few seconds."},bv4:{idea:"condition",name:"Condition",line:"Check you have enough rupees before the chest opens."},v17:{idea:"debugging",name:"Debugging",line:"A bug report says what you expected and what really happened."},v18:{idea:"error",name:"Error",line:"An error message is a clue that tells you what broke."},v19:{idea:"testing",name:"Testing",line:"Fix one thing, then test again after every change."},v20:{idea:"planning",name:"Planning",line:"Big ideas are built from small steps, planned first."},v21:{idea:"spec",name:"Spec",line:"A spec says: when I do this, that happens."},bv5:{idea:"debugging",name:"Debugging",line:"Read the error, then fix one bug at a time."},v22:{idea:"one-change",name:"One change at a time",line:"Start small: make one change, test it, then add more."},v23:{idea:"value",name:"Value",line:"A value is what is inside a box, like hunger = 5."},v24:{idea:"condition",name:"Condition",line:"If the answer is right, say so; else, try again."},v25:{idea:"event",name:"Pointer events",line:"Pointer down, move, and up are events that draw lines."},v26:{idea:"list",name:"List",line:"A story is a list of parts, and choices jump between them."},v27:{idea:"sound",name:"Sound",line:"Each note is a sound wave with its own pitch."},bv6:{idea:"event",name:"Timer events",line:"A timer can switch the look every 5 seconds."},v28:{idea:"capstone",name:"Your own app",line:"Plan, write a spec, build one change at a time, test."},g1:{idea:"game-loop",name:"Game loop",line:"Games update and draw about 60 times every second."},g2:{idea:"coordinates",name:"Coordinates",line:"x goes across and y goes down; change them to move."},g3:{idea:"collision",name:"Collision",line:"A collision is when two boxes overlap."},g4:{idea:"value",name:"Value",line:"The score box holds a value that goes up with each rupee."},g5:{idea:"boolean",name:"Boolean",line:"A boolean is only true or false, like alive or not."},bg1:{idea:"collision",name:"Collision",line:"Touching lava is a collision that costs a heart."},g6:{idea:"ai-enemy",name:"Enemy AI",line:"Simple enemy AI: if Link is close, move toward him."},g7:{idea:"list",name:"List",line:"Put enemies in a list and move them all with one loop."},g8:{idea:"level",name:"Levels",line:"Levels are rooms, and a function loads the next one."},g9:{idea:"asset",name:"Asset",line:"Assets are the pictures and sounds a game uses."},g10:{idea:"juice",name:"Juice",line:"Small touches like sparkles and shakes make games feel fun."},bg2:{idea:"numbers",name:"Whole and decimal numbers",line:"Math.sin gives decimals between -1 and 1 for smooth moves."},g11:{idea:"saving",name:"Saving",line:"Saving lets a game remember your best score for next time."},g12:{idea:"gravity",name:"Gravity",line:"Gravity makes Link fall a little faster every frame."},g13:{idea:"difficulty",name:"Difficulty",line:"Games get harder as your score grows."},g14:{idea:"grid",name:"Grid",line:"A grid is rows and columns, like a times table."},bg3:{idea:"coordinates",name:"Coordinates",line:"A mirror moves the opposite way on x."},g15:{idea:"export",name:"Export",line:"Export saves your whole game as one file to share."},g16:{idea:"capstone",name:"Your own temple",line:"Plan your rooms and boss, then build one change at a time."}},_o={instructions:"code",order:"code",precise:"code","ai-helper":"ai",prompt:"prompts","one-change":"prompts",versions:"prompts",variable:"variables",value:"value",boolean:"boolean",numbers:"numbers",function:"functions",event:"events",condition:"conditions",loop:"loops",list:"lists",random:"random",asset:"asset",timer:"timers",debugging:"debugging",error:"debugging",testing:"debugging",planning:"planning",spec:"planning",capstone:"planning",coordinates:"games","game-loop":"games",collision:"games",score:"games","ai-enemy":"games",level:"games",sound:"asset",juice:"games",menu:"games",saving:"games",gravity:"games",difficulty:"games",grid:"games",export:"games"};Pe.v8m={idea:"testing",name:"Check the AI",line:"AI can be wrong. Always check it did what you asked."};Pe.v12s={idea:"prompt",name:"Steering",line:"A small follow-up song fixes the last little bit."};Pe.vr1={idea:"one-change",name:"Remix",line:"Change one thing, then test it."};Pe.vr2={idea:"one-change",name:"Remix",line:"Change one rule, then test it."};Pe.vr3={idea:"one-change",name:"Remix",line:"Change one thing, then test it."};Pe.gr1={idea:"one-change",name:"Remix",line:"Game makers change one thing, then play it."};Pe.gr2={idea:"numbers",name:"Tuning numbers",line:"Changing one number can make a game harder or easier."};Pe.gr3={idea:"asset",name:"Asset",line:"Music, pictures and sparkles are assets that set the mood."};Pe.v12s={idea:"testing",name:"Check what the AI says",line:"The AI can say one thing and do another. Count it yourself."};Pe.bt2={idea:"testing",name:"Test again",line:"A fix can break something else. Test again after every fix."};Pe.bt3={idea:"testing",name:"Read to check",line:"Read the code to check what the AI says it did."};var Et=[{id:"q001",topic:"code",level:1,q:"A computer follows your instructions...",options:["Exactly as written","Only when it feels like it","The way you meant, even if you wrote it wrong","Backwards"],answer:0,why:"Hey! A computer does exactly what you tell it, nothing more and nothing less. That's why being precise matters!"},{id:"q002",topic:"code",level:1,q:"Link's steps: 1) Open the chest. 2) Walk to the chest. What goes wrong?",options:["Nothing, the order is fine","He tries to open the chest before he reaches it","He walks too fast","The chest turns into a Keese"],answer:1,why:"Order matters! A computer does step 1 first, so Link must walk to the chest before opening it."},{id:"q003",topic:"code",level:1,q:"What is a program?",options:["A kind of fairy","A TV show","A list of instructions for a computer","A broken computer"],answer:2,why:"Listen! A program is just a set of instructions the computer follows one by one."},{id:"q004",topic:"code",level:1,q:"Which instruction is the most precise?",options:["Move Link somewhere","Make Link go a bit","Do the Link thing","Move Link 3 steps to the right"],answer:3,why:"Computers love exact details. '3 steps to the right' tells it exactly what to do!"},{id:"q005",topic:"code",level:1,q:"In what order does a computer usually run lines of code?",options:["From top to bottom, one line at a time","From bottom to top","All lines at the same moment","In a random order"],answer:0,why:"Code runs from the top line down, one step at a time, like reading a page."},{id:"q006",topic:"code",level:2,q:"Instructions: 'Put on boots. Put on socks.' A computer follows them exactly. What happens?",options:["The computer fixes the order for you","The socks end up on top of the boots","Nothing happens","The boots disappear"],answer:1,why:"A computer won't guess what you meant. It does the steps in the exact order you wrote!"},{id:"q007",topic:"code",level:2,q:`let hearts = 3;
hearts = 5;
hearts = 2;
What is hearts at the end?`,options:["3","5","2","10"],answer:2,why:"Each new line replaces the old value. The last one sets hearts to 2!"},{id:"q008",topic:"code",level:2,q:"You tell the computer 'Make the button big.' Why might you not get what you want?",options:["Computers can't make buttons","Buttons are always tiny","The word 'button' is not allowed","'Big' isn't exact; a size like 200 pixels wide is clearer"],answer:3,why:"Words like 'big' can mean many things. Giving an exact number removes the guessing!"},{id:"q009",topic:"code",level:2,q:"Link starts at step 0. Instructions: 'Walk 4 right. Walk 2 left. Walk 5 right.' Where does he end up?",options:["Step 7","Step 11","Step 9","Step 2"],answer:0,why:"0 + 4 = 4, then 4 - 2 = 2, then 2 + 5 = 7. Following each step in order gets you there!"},{id:"q010",topic:"code",level:2,q:"Which word means 'the order steps happen in'?",options:["Rupee","Sequence","Pixel","Fairy"],answer:1,why:"A sequence is the order of steps. Get the sequence right and your program works!"},{id:"q011",topic:"code",level:2,q:"A computer reads 'Walk forward until you hit a wall.' What does it need to know?",options:["Its favorite color","What time it is in Hyrule","How to tell when it has hit a wall","How tall Link is"],answer:2,why:"To follow 'until you hit a wall', the computer must be able to check for the wall. Every detail must be clear!"},{id:"q012",topic:"code",level:3,q:`let rupees = 10;
rupees = rupees * 2;
rupees = rupees - 5;
What is rupees now?`,options:["20","5","25","15"],answer:3,why:"10 times 2 is 20, then 20 minus 5 is 15. Line by line, in order!"},{id:"q013",topic:"code",level:3,q:`These two lines are swapped:
showScore();
score = score + 1;
What does the player see?`,options:["The old score, before the +1","The new score","Nothing at all","A score of zero always"],answer:0,why:"The score is shown first and only changes after. Swap the lines back so the screen shows the new score!"},{id:"q014",topic:"code",level:3,q:`let a = 4;
let b = a;
a = 9;
What is b?`,options:["9","4","13","0"],answer:1,why:"b copied a's value when a was 4. Changing a later doesn't change b!"},{id:"q015",topic:"ai",level:1,q:"What can an AI coding helper do?",options:["Read your mind","Always be 100% correct","Write code from your description","Play the game for you in real life"],answer:2,why:"Hey! An AI helper turns your words into code. You still guide it and check its work."},{id:"q016",topic:"ai",level:1,q:"Can an AI helper make mistakes?",options:["No, never","Only on Tuesdays","Only if the computer is off","Yes, sometimes it gets things wrong"],answer:3,why:"AI helpers are smart but not perfect. That's why we always test what they make!"},{id:"q017",topic:"ai",level:1,q:"The AI says 'Done! Link can jump now.' What should you do next?",options:["Test it by pressing the jump key","Believe it without checking","Delete the game","Turn off the computer"],answer:0,why:"Listen! Always try it yourself. Testing shows if it really works."},{id:"q018",topic:"ai",level:1,q:"Who is the boss of your project when you use an AI helper?",options:["The AI","You are","The keyboard","Nobody"],answer:1,why:"You decide what to build. The AI is your helper, like Navi helps Link!"},{id:"q019",topic:"ai",level:1,q:"Does the AI know what's in your head if you don't say it?",options:["Yes, always","Only if you think hard","No, you have to tell it","Only about games"],answer:2,why:"The AI only knows what you write. Say what you want clearly!"},{id:"q020",topic:"ai",level:2,q:"The AI added a jump, but now the score is broken. What's a good next step?",options:["Give up on the game","Start a brand new game","Ask it to change everything at once","Tell the AI what broke and ask it to fix just that"],answer:3,why:"Describe the problem clearly and fix one thing at a time. That keeps your game safe!"},{id:"q021",topic:"ai",level:2,q:"Why should you test after every AI change?",options:["So you know which change caused a problem","Testing makes the AI faster","Because the AI gets lonely","You don't need to test"],answer:0,why:"If you test after each change, you know exactly which step broke something."},{id:"q022",topic:"ai",level:2,q:"The AI says a heart is worth 'about 3 lives' in your game, but you never said that. What is happening?",options:["The AI is always right","The AI guessed or made something up","Your game changed by magic","Hearts are always 3 lives"],answer:1,why:"AI helpers sometimes fill in gaps with guesses. Check its ideas against what you actually want!"},{id:"q023",topic:"ai",level:2,q:"Which job is best for an AI helper?",options:["Deciding what your game is about","Knowing your secret password","Writing a first version of a button for you to test","Promising it has no bugs"],answer:2,why:"An AI is great at drafting code fast. You decide the ideas and do the testing!"},{id:"q024",topic:"ai",level:2,q:"The AI's code looks right, but the enemy doesn't move. What does this teach?",options:["The enemy is just shy","The AI is never wrong","Looking is the same as testing","Code that looks right can still be wrong"],answer:3,why:"Only running the game shows the truth. Looking is not enough, so test!"},{id:"q025",topic:"ai",level:3,q:"You ask the AI the same question twice and get two different answers. Why?",options:["AI helpers can give different answers each time","The computer is broken","One answer must be a virus","It only works once a day"],answer:0,why:"AI helpers aren't like calculators; their answers can vary. Pick the one that passes your tests!"},{id:"q026",topic:"ai",level:3,q:"The AI explains your game uses 'gravity = 0.5' but you can't find it in the code. What's smartest?",options:["Trust the explanation over the code","Check the real code and trust what's actually there","Add gravity everywhere","Ask the AI to stop explaining"],answer:1,why:"The code is the truth. If the AI's description doesn't match, the code wins!"},{id:"q027",topic:"prompts",level:1,q:"Which prompt is more specific?",options:["Make it better","Add stuff","Add a green button that says Start in the middle","Fix the thing"],answer:2,why:"Hey! Saying the color, the words, and the place helps the AI get it right the first time."},{id:"q028",topic:"prompts",level:1,q:"How many changes should you ask for in one prompt when you're learning?",options:["Twenty","As many as you can think of","Zero","One"],answer:3,why:"One change at a time makes it easy to see what worked and what didn't!"},{id:"q029",topic:"prompts",level:1,q:"A good prompt says what something is, how it looks, and...",options:["How it behaves","How much it costs","Who your best friend is","What you ate for lunch"],answer:0,why:"What it is, how it looks, how it behaves. Those three make a great prompt!"},{id:"q030",topic:"prompts",level:1,q:"Which prompt is vague?",options:["Make the sky light blue","Make the game cool","Make Link move 5 pixels per frame","Add a red heart in the top left corner"],answer:1,why:"'Cool' can mean anything! Clear details like colors and numbers help the AI."},{id:"q031",topic:"prompts",level:1,q:"'Add a Deku Scrub that shoots nuts at Link every 2 seconds.' Which part tells how it behaves?",options:["Deku Scrub","Add","Shoots nuts every 2 seconds","At Link"],answer:2,why:"Behavior is what something does. Shooting nuts every 2 seconds is its action!"},{id:"q032",topic:"prompts",level:1,q:"Which prompt describes how something looks?",options:["Make the chest open when clicked","Add a chest","Put a rupee inside the chest","Make the chest brown with a gold lock"],answer:3,why:"Brown with a gold lock is all about looks."},{id:"q033",topic:"prompts",level:1,q:"If the AI gives you something wrong, what helps most?",options:["Say exactly what's wrong and what you want instead","Type 'no'","Say 'bad'","Close the app"],answer:0,why:"Clear feedback like 'the button is too small, make it twice as big' helps the AI fix it."},{id:"q034",topic:"prompts",level:2,q:"Which is the best prompt for a button?",options:["Add a button","Add a blue Start button; when clicked, the title screen hides and the game begins","Button please","Make a cool button thing"],answer:1,why:"It says what (a button), how it looks (blue, Start), and how it behaves (starts the game). All three notes are there."},{id:"q035",topic:"prompts",level:2,q:"You want Link faster. Which prompt is clearest?",options:["Make Link zoom","Speed","Make Link's speed 6 instead of 3","Link is slow, fix"],answer:2,why:"Exact numbers tell the AI exactly what to change. 3 to 6 means twice as fast!"},{id:"q036",topic:"prompts",level:2,q:"Why is 'add enemies, sounds, a boss, and a shop' a risky prompt?",options:["The AI can't spell 'shop'","Games can't have shops","It's too short","Too many changes at once make bugs hard to find"],answer:3,why:"Big bundles of changes are hard to test. Ask for one thing, test, then the next!"},{id:"q037",topic:"prompts",level:2,q:"Which prompt keeps your existing work safe?",options:["Keep everything else the same and only make the heart icon red","Redo the whole game with a red heart","Change everything to red","Make a new game"],answer:0,why:"Saying 'keep everything else the same' helps the AI change just the one thing you want."},{id:"q038",topic:"prompts",level:2,q:"Your prompt: 'Make the Keese fly.' The AI makes it fly straight up off the screen. Better prompt?",options:["Make the Keese fly more","Make the Keese fly in a wavy line from left to right across the screen","Keese fly please","Fix the Keese"],answer:1,why:"Describing the path and direction removes the guessing. Now the AI knows exactly how to fly it!"},{id:"q039",topic:"prompts",level:2,q:"What's a good way to describe a bug to the AI?",options:["It's broken","Bad game","When I press space, Link should jump, but nothing happens","Fix it now"],answer:2,why:"Say what you did, what should happen, and what actually happened. That's the clue the AI needs."},{id:"q040",topic:"prompts",level:2,q:"Which detail helps the AI place a score?",options:["Put the score somewhere","Score!","Add numbers","Show 'Rupees: 0' in white in the top right corner"],answer:3,why:"The words, color, and corner tell the AI exactly where and how to show it."},{id:"q041",topic:"prompts",level:3,q:"You want 3 changes: a title, a jump, and a sound. What's the best plan?",options:["Three prompts, testing after each one","One giant prompt with all three","Skip testing","Ask for all three and hope"],answer:0,why:"One change, then test, three times. If something breaks, you'll know exactly which change did it!"},{id:"q042",topic:"prompts",level:3,q:"Which prompt has all three parts: what it is, how it looks, how it behaves?",options:["Add a fairy","Add a fairy that is a small glowing pink circle and follows the mouse","Add a small pink fairy","Make something follow the mouse"],answer:1,why:"Fairy (what), small pink circle (looks), follows the mouse (behaves). All three!"},{id:"q043",topic:"prompts",level:3,q:"The AI keeps changing your colors when you ask about jumping. What should you add to your prompt?",options:["Please hurry","Make it awesome","Don't change any colors; only change the jump","Change the colors too"],answer:2,why:"Telling the AI what NOT to change protects the parts you already like."},{id:"q044",topic:"prompts",level:3,q:"Which prompt gives the AI a number it can test?",options:["Link should jump high","Link should jump nicely","Make jumping good","Link should jump 80 pixels high and land in under 1 second"],answer:3,why:"With numbers like 80 pixels and 1 second, you can check if the AI got it right!"},{id:"q045",topic:"reading",level:1,q:`<button>Start</button>
What does this make?`,options:["A button that says Start","A picture of a start","A heading","A sound"],answer:0,why:"Hey! The button tag makes a button, and the words inside show on it."},{id:"q046",topic:"reading",level:1,q:`<h1>Kokiri Forest</h1>
What does this show?`,options:["A button","A big heading that says Kokiri Forest","A hidden secret","A picture of trees"],answer:1,why:"h1 means a big heading. The text between the tags is what you see!"},{id:"q047",topic:"reading",level:1,q:`color: red;
In CSS, what does this change?`,options:["The font size","The page title","The text color to red","The button's click action"],answer:2,why:"CSS 'color' sets the text color. This one makes it red!"},{id:"q048",topic:"reading",level:1,q:`<p>You found 5 rupees!</p>
What will the player see?`,options:["<p>","Nothing","A paragraph about rupees in Spanish","You found 5 rupees!"],answer:3,why:"The p tag makes a paragraph. Only the text between the tags shows on the page."},{id:"q049",topic:"reading",level:1,q:"In HTML, what is the tag that closes <div>?",options:["</div>","<div/>","<close>","<end div>"],answer:0,why:"A closing tag has a slash before the name, like </div>."},{id:"q050",topic:"reading",level:2,q:`background-color: green;
What does this CSS line do?`,options:["Makes the text green","Makes the background green","Makes the border green","Plays a green sound"],answer:1,why:"background-color paints behind the content. Green like Hyrule Field!"},{id:"q051",topic:"reading",level:2,q:`font-size: 32px;
What changes?`,options:["How fast the game runs","The text color","How big the text is","How many rupees you have"],answer:2,why:"font-size sets how large the letters are. 32px is pretty big!"},{id:"q052",topic:"reading",level:2,q:`console.log('Hello, Navi!');
What does this JavaScript do?`,options:["Shows a pop-up button","Deletes Navi","Changes the page color","Prints Hello, Navi! in the console"],answer:3,why:"console.log writes a message to the console, a place coders use to see what's going on."},{id:"q053",topic:"reading",level:2,q:`<img src='link.png'>
What does this tag do?`,options:["Shows the picture from link.png","Makes a link to another page","Plays a song","Makes a button"],answer:0,why:"img shows an image, and src says which picture file to use."},{id:"q054",topic:"reading",level:2,q:`document.getElementById('score').textContent = 10;
What happens?`,options:["The score is deleted","The element with id 'score' now shows 10","Every element shows 10","Nothing, it's a comment"],answer:1,why:"It finds the element named 'score' and changes its text to 10."},{id:"q055",topic:"reading",level:3,q:`// Link jumps here
What does a line starting with // do in JavaScript?`,options:["Makes Link jump","Breaks the code","Nothing; it's a comment for humans","Plays a sound"],answer:2,why:"Comments are notes for people. The computer skips them!"},{id:"q056",topic:"reading",level:3,q:`button.style.display = 'none';
What happens to the button?`,options:["It gets bigger","It turns blue","It gets clicked","It is hidden"],answer:3,why:"display none hides an element. Set it back to 'block' to show it again!"},{id:"q057",topic:"variables",level:1,q:"What is a variable?",options:["A named box that stores a value","A type of enemy","A broken line of code","A sound effect"],answer:0,why:"Hey! A variable is like a labeled box. You can put a value in and change it later."},{id:"q058",topic:"variables",level:1,q:`let rupees = 5;
rupees = rupees + 3;
What is rupees now?`,options:["5","8","3","53"],answer:1,why:"5 plus 3 is 8. The new value goes back into the rupees box!"},{id:"q059",topic:"variables",level:1,q:`let hearts = 3;
What is the variable's name?`,options:["let","3","hearts","="],answer:2,why:"The name comes right after 'let'. Here it's hearts!"},{id:"q060",topic:"variables",level:1,q:`let name = 'Link';
What kind of value is 'Link'?`,options:["A number","A picture","A sound","Text (a string)"],answer:3,why:"Words in quotes are text, called strings."},{id:"q061",topic:"variables",level:2,q:`let arrows = 20;
arrows = arrows - 7;
What is arrows?`,options:["13","27","7","20"],answer:0,why:"20 minus 7 is 13. Link shot 7 arrows!"},{id:"q062",topic:"variables",level:2,q:`let score = 4;
score = score * 3;
What is score?`,options:["7","12","43","4"],answer:1,why:"4 times 3 is 12. The star means multiply!"},{id:"q063",topic:"variables",level:2,q:"Which name is the clearest for how many keys Link has?",options:["x","stuff","keyCount","k2z"],answer:2,why:"A clear name like keyCount tells you what's inside the box."},{id:"q064",topic:"variables",level:2,q:`let speed = 2;
speed += 5;
What is speed?`,options:["2","5","25","7"],answer:3,why:"+= means 'add to it'. 2 plus 5 is 7!"},{id:"q065",topic:"variables",level:3,q:`let a = 6;
let b = 4;
a = a + b;
b = a - b;
What is b?`,options:["6","4","10","2"],answer:0,why:"First a becomes 10. Then b = 10 - 4 = 6. The order of lines matters."},{id:"q066",topic:"variables",level:3,q:`let hp = 10;
hp = hp - 3;
hp = hp * 2;
hp = hp - 4;
What is hp?`,options:["14","10","3","12"],answer:1,why:"10 - 3 = 7, times 2 is 14, minus 4 is 10. Back where it started!"},{id:"q067",topic:"events",level:1,q:"What is an event in a game?",options:["A kind of rupee","A loop that never ends","Something that happens, like a click or key press","A picture"],answer:2,why:"Hey! Events are things that happen, like clicking or pressing keys. Your code can react to them!"},{id:"q068",topic:"events",level:1,q:`button.addEventListener('click', start);
When does start run?`,options:["Right away, once","Every second","Never","When the button is clicked"],answer:3,why:"addEventListener waits and listens. When the button is clicked, start runs!"},{id:"q069",topic:"events",level:1,q:"Which event happens when the player presses a key?",options:["keydown","click","load","scroll"],answer:0,why:"keydown fires when a key is pressed down."},{id:"q070",topic:"events",level:1,q:"You want Link to jump when you press space. What do you listen for?",options:["A mouse click","A key press","The page loading","A timer"],answer:1,why:"Space is a key, so listen for key presses!"},{id:"q071",topic:"events",level:2,q:`if (event.key === 'ArrowRight') { link.x += 5; }
What happens when the right arrow is pressed?`,options:["Link moves left","Link jumps","Link moves 5 to the right","Nothing"],answer:2,why:"x is left-right. Adding 5 moves Link to the right!"},{id:"q072",topic:"events",level:2,q:"Link moves only once when you hold the arrow down, then stops. What's a good fix idea?",options:["Press the key harder","Remove the arrow keys","Make Link bigger","Remember the key is held, and move a little every frame until keyup"],answer:3,why:"Track when the key goes down and up, then move every frame while it's held. Smooth!"},{id:"q073",topic:"events",level:2,q:"What event tells you a key was let go?",options:["keyup","keydown","click","mousemove"],answer:0,why:"keyup happens when you release the key."},{id:"q074",topic:"events",level:2,q:"You click a button 4 times. Each click adds 3 rupees, starting from 0. How many rupees?",options:["7","12","4","3"],answer:1,why:"4 clicks times 3 rupees is 12!"},{id:"q075",topic:"events",level:3,q:"Your click handler runs twice per click. What's a likely cause?",options:["The mouse is too fast","Clicks always count double","The listener was added two times","The button is red"],answer:2,why:"If you add the same listener twice, it runs twice. Add it only once!"},{id:"q076",topic:"events",level:3,q:`canvas.addEventListener('click', e => shoot(e.offsetX, e.offsetY));
What do offsetX and offsetY give?`,options:["The time of the click","How hard you clicked","The score","Where on the canvas you clicked"],answer:3,why:"They're the x and y spot of your click, so Link can shoot right there!"},{id:"q077",topic:"conditions",level:1,q:"What does an if statement do?",options:["Runs code only when something is true","Repeats code forever","Makes a new variable","Plays music"],answer:0,why:"Hey! 'if' checks a question. If the answer is yes, the code inside runs."},{id:"q078",topic:"conditions",level:1,q:`let hearts = 0;
if (hearts === 0) { gameOver(); }
Does gameOver run?`,options:["No","Only on Mondays","Yes"],answer:2,why:"hearts is 0, so the check is true and gameOver runs."},{id:"q079",topic:"conditions",level:1,q:`if (rupees >= 10) { buyShield(); }
rupees is 7. Does Link buy the shield?`,options:["No","Yes","He buys two"],answer:0,why:"7 is less than 10, so the check is false. Keep collecting!"},{id:"q080",topic:"conditions",level:1,q:"What does 'else' do?",options:["Runs every time","Stops the game","Adds 1","Runs when the if check is false"],answer:3,why:"else is the backup plan when the if is false."},{id:"q081",topic:"conditions",level:2,q:`let key = true;
if (key) { open(); } else { say('Locked'); }
What happens?`,options:["The door opens","It says Locked","Both happen","Nothing"],answer:0,why:"key is true, so open() runs and the else part is skipped."},{id:"q082",topic:"conditions",level:2,q:`let x = 12;
if (x > 10) { say('A'); } else { say('B'); }
What is said?`,options:["B","A","A and B","Nothing"],answer:1,why:"12 is greater than 10, so it says A."},{id:"q083",topic:"conditions",level:2,q:"What does === check?",options:["If one is bigger","If something is a loop","If two things are equal","Adds two numbers"],answer:2,why:"=== asks 'are these the same?'"},{id:"q084",topic:"conditions",level:2,q:`let hp = 5;
if (hp < 3) { say('Danger'); } else if (hp < 6) { say('Careful'); } else { say('Fine'); }
What is said?`,options:["Danger","Fine","Danger and Careful","Careful"],answer:3,why:"5 is not less than 3, but it is less than 6. So 'Careful'!"},{id:"q085",topic:"conditions",level:3,q:`if (hasSword && hasShield) { fight(); }
hasSword is true, hasShield is false. Does fight run?`,options:["No","Yes","Only half of it"],answer:0,why:"&& means BOTH must be true. The shield is missing!"},{id:"q086",topic:"conditions",level:3,q:`if (isNight || inCave) { lightTorch(); }
isNight is false, inCave is true. Does the torch light?`,options:["No","Yes","Only at night"],answer:1,why:"|| means EITHER one can be true. Link is in a cave, so light it up!"},{id:"q087",topic:"loops",level:1,q:"What does a loop do?",options:["Deletes code","Draws only circles","Repeats code","Makes a variable"],answer:2,why:"Hey! Loops repeat things so you don't have to write them again and again."},{id:"q088",topic:"loops",level:1,q:`for (let i = 0; i < 3; i++) { say('Hi'); }
How many times is Hi said?`,options:["2","4","1","3"],answer:3,why:"i goes 0, 1, 2. That's 3 times!"},{id:"q089",topic:"loops",level:1,q:"You want to draw 10 trees. What's the best tool?",options:["A loop","Writing drawTree 10 times by hand","An if statement","A sound"],answer:0,why:"A loop repeats drawTree for you. Less typing, fewer mistakes!"},{id:"q090",topic:"loops",level:1,q:`for (let i = 1; i <= 5; i++) { say(i); }
What's the last number said?`,options:["4","5","6","1"],answer:1,why:"<= 5 means it includes 5. So it counts 1 to 5!"},{id:"q091",topic:"loops",level:2,q:`let total = 0;
for (let i = 0; i < 4; i++) { total = total + 5; }
What is total?`,options:["5","9","20","25"],answer:2,why:"It adds 5 four times. 4 times 5 is 20!"},{id:"q092",topic:"loops",level:2,q:`for (let i = 0; i < 6; i++) { drawRupee(i * 30, 50); }
What x does the last rupee get?`,options:["180","30","6","150"],answer:3,why:"The last i is 5. 5 times 30 is 150!"},{id:"q093",topic:"loops",level:2,q:`for (let i = 0; i < 10; i += 2) { say(i); }
How many numbers are said?`,options:["5","10","4","6"],answer:0,why:"It says 0, 2, 4, 6, 8. That's 5 numbers!"},{id:"q094",topic:"loops",level:2,q:"What is an infinite loop?",options:["A very short loop","A loop that never stops","A loop with one step","A loop that draws circles"],answer:1,why:"An infinite loop keeps going forever and can freeze your game. Make sure it has a way to end!"},{id:"q095",topic:"loops",level:3,q:`let n = 1;
for (let i = 0; i < 4; i++) { n = n * 2; }
What is n?`,options:["8","4","16","32"],answer:2,why:"1 doubled 4 times: 2, 4, 8, 16!"},{id:"q096",topic:"loops",level:3,q:`for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 4; col++) { drawTile(); }
}
How many tiles?`,options:["7","4","3","12"],answer:3,why:"3 rows times 4 columns is 12 tiles. A loop inside a loop!"},{id:"q097",topic:"functions",level:1,q:"What is a function?",options:["A named set of steps you can use again","A type of heart","A color","A broken button"],answer:0,why:"Hey! A function is like a recipe. Give it a name and use it whenever you want."},{id:"q098",topic:"functions",level:1,q:`function jump() { link.y -= 50; }
How do you run it?`,options:["function();","jump();","run jump","jump.go"],answer:1,why:"Write the name with () to call it!"},{id:"q099",topic:"functions",level:1,q:"Why are functions helpful?",options:["They make the game slower","They delete bugs automatically","You write steps once and reuse them","They change colors"],answer:2,why:"Write once, use many times. Less work!"},{id:"q100",topic:"functions",level:1,q:`function heal() { hearts = 3; }
hearts is 1. You call heal(). What is hearts?`,options:["1","4","0","3"],answer:3,why:"heal sets hearts to 3. Fully healed!"},{id:"q101",topic:"functions",level:2,q:`function add(a, b) { return a + b; }
What is add(7, 5)?`,options:["12","75","2","7"],answer:0,why:"7 plus 5 is 12. return sends the answer back!"},{id:"q102",topic:"functions",level:2,q:`function double(n) { return n * 2; }
What is double(9)?`,options:["11","18","9","29"],answer:1,why:"9 times 2 is 18!"},{id:"q103",topic:"functions",level:2,q:"In function greet(name) { ... }, what is name?",options:["The function's return value","A loop","A parameter: an input the function gets","A comment"],answer:2,why:"Parameters are inputs. You hand them in when you call the function."},{id:"q104",topic:"functions",level:2,q:"You wrote function shoot() but arrows never fly. What should you check first?",options:["Is the function name long enough?","Is the sky blue?","Is the computer plugged into a TV?","Is shoot() actually called anywhere?"],answer:3,why:"Defining a function doesn't run it. It needs to be called!"},{id:"q105",topic:"functions",level:3,q:`function area(w, h) { return w * h; }
What is area(6, 4) + area(2, 3)?`,options:["30","24","15","10"],answer:0,why:"6 times 4 is 24, 2 times 3 is 6, and 24 plus 6 is 30!"},{id:"q106",topic:"functions",level:3,q:`function f(x) { return x + 1; }
What is f(f(3))?`,options:["4","5","3","6"],answer:1,why:"f(3) is 4, then f(4) is 5. Inside first!"},{id:"q107",topic:"lists",level:1,q:`let items = ['sword', 'shield', 'bow'];
What is items[0]?`,options:["shield","bow","sword","0"],answer:2,why:"Hey! Lists start counting at 0, so items[0] is the first one."},{id:"q108",topic:"lists",level:1,q:`let items = ['sword', 'shield', 'bow'];
How many items?`,options:["2","4","0","3"],answer:3,why:"There are 3 things in the list. items.length would also say 3!"},{id:"q109",topic:"lists",level:1,q:"What is an array?",options:["A list of values in order","A single number","A sound","A type of loop"],answer:0,why:"Arrays hold many values in one place, in order."},{id:"q110",topic:"lists",level:2,q:`let enemies = ['Keese', 'Deku Scrub'];
enemies.push('Skulltula');
How long is enemies now?`,options:["2","3","1","4"],answer:1,why:"push adds to the end. 2 plus 1 is 3!"},{id:"q111",topic:"lists",level:2,q:`let r = [5, 10, 20];
What is r[2]?`,options:["10","5","20","2"],answer:2,why:"Counting from 0: r[0] is 5, r[1] is 10, r[2] is 20."},{id:"q112",topic:"lists",level:2,q:`let pots = ['a', 'b', 'c', 'd'];
What is the index of the last item?`,options:["4","0","d","3"],answer:3,why:"4 items means indexes 0, 1, 2, 3. The last is 3!"},{id:"q113",topic:"lists",level:3,q:`let gems = [3, 4, 5];
let sum = 0;
for (let g of gems) { sum += g; }
What is sum?`,options:["12","5","3","345"],answer:0,why:"3 + 4 + 5 = 12. The loop visits each item!"},{id:"q114",topic:"lists",level:3,q:`let a = [1, 2, 3, 4];
a.pop();
What is a now?`,options:["[2, 3, 4]","[1, 2, 3]","[1, 2, 3, 4]","[]"],answer:1,why:"pop removes the last item. Bye-bye 4!"},{id:"q115",topic:"random",level:1,q:"Why use random numbers in games?",options:["To make the game always the same","To fix bugs","To make things surprising each time","To save the game"],answer:2,why:"Hey! Randomness keeps games fresh. What will the chest have this time?"},{id:"q116",topic:"random",level:1,q:"Math.random() gives a number between...",options:["1 and 100","-5 and 5","0 and 10 exactly","0 and just under 1"],answer:3,why:"Math.random() gives a decimal from 0 up to (but not including) 1."},{id:"q117",topic:"random",level:1,q:"A chest gives a random rupee: green, blue, or red. How many possible results?",options:["3","1","2","6"],answer:0,why:"Three colors, so three possible results!"},{id:"q118",topic:"random",level:2,q:`Math.floor(Math.random() * 6)
What numbers can this give?`,options:["1 to 6","0 to 5","0 to 6","1 to 5"],answer:1,why:"Random times 6 is from 0 to under 6. floor rounds down, so 0, 1, 2, 3, 4, or 5."},{id:"q119",topic:"random",level:2,q:`Math.floor(Math.random() * 6) + 1
What is this like?`,options:["Flipping a coin","Always 6","Rolling a 6-sided die","Counting to 100"],answer:2,why:"It gives 1 to 6, just like a die!"},{id:"q120",topic:"random",level:2,q:`if (Math.random() < 0.5) { dropHeart(); }
About how often does a heart drop?`,options:["Every time","Never","About once in 100 times","About half the time"],answer:3,why:"Random is below 0.5 about half the time. 50-50!"},{id:"q121",topic:"random",level:3,q:`if (Math.random() < 0.25) { dropBomb(); }
If you break 40 pots, about how many bombs?`,options:["About 10","About 25","About 40","About 4"],answer:0,why:"0.25 is one quarter. A quarter of 40 is 10!"},{id:"q122",topic:"random",level:3,q:`let x = Math.floor(Math.random() * 400);
The canvas is 400 wide. Where can the enemy appear?`,options:["Only at x = 400","Anywhere from x = 0 to x = 399","Only in the middle","Off the screen to the left"],answer:1,why:"Floor of random times 400 gives 0 to 399, all inside the canvas!"},{id:"q123",topic:"timers",level:1,q:`setTimeout(openGate, 2000);
When does openGate run?`,options:["Right away","After 2000 seconds","After 2 seconds","Every 2 seconds forever"],answer:2,why:"Hey! Timers count in milliseconds. 2000 milliseconds is 2 seconds."},{id:"q124",topic:"timers",level:1,q:"How many milliseconds are in 1 second?",options:["100","60","10","1000"],answer:3,why:"1 second = 1000 milliseconds. Tiny slices of time!"},{id:"q125",topic:"timers",level:1,q:"What does setInterval do?",options:["Runs code again and again on a schedule","Runs code once","Stops the game","Draws a picture"],answer:0,why:"setInterval repeats, like a clock ticking."},{id:"q126",topic:"timers",level:2,q:`setInterval(spawnKeese, 3000);
How many Keese spawn in 15 seconds?`,options:["3","5","15","45"],answer:1,why:"One every 3 seconds. 15 divided by 3 is 5!"},{id:"q127",topic:"timers",level:2,q:"How do you stop a setInterval?",options:["Close your eyes","Call setTimeout","clearInterval with its id","Press Enter twice"],answer:2,why:"Save the id from setInterval, then pass it to clearInterval to stop it."},{id:"q128",topic:"timers",level:2,q:"A countdown starts at 30 and goes down 1 every second. What does it show after 12 seconds?",options:["12","42","30","18"],answer:3,why:"30 minus 12 is 18. Hurry, Link!"},{id:"q129",topic:"timers",level:3,q:`setInterval(() => rupees += 2, 500);
How many rupees are added in 5 seconds?`,options:["20","10","2","1000"],answer:0,why:"500ms is half a second, so 2 ticks per second. 10 ticks in 5 seconds, times 2 rupees is 20!"},{id:"q130",topic:"timers",level:3,q:"A game runs 60 frames each second. How many frames in 5 seconds?",options:["65","300","12","60"],answer:1,why:"60 times 5 is 300 frames!"},{id:"q131",topic:"debugging",level:1,q:"What is a bug?",options:["A real insect in the computer","A new feature","A mistake that makes code do the wrong thing","A type of rupee"],answer:2,why:"Hey! A bug is just a mistake. Every coder finds them, and fixing them is part of the fun."},{id:"q132",topic:"debugging",level:1,q:"First step when something is broken?",options:["Delete everything","Get mad at the computer","Add ten new features","Say what you expected and what actually happened"],answer:3,why:"Expected vs. happened is your best clue for finding the bug!"},{id:"q133",topic:"debugging",level:1,q:"When should you test your game?",options:["After every change","Only at the very end","Never","Once a year"],answer:0,why:"Test after each change, and you'll catch bugs while they're small!"},{id:"q134",topic:"debugging",level:1,q:"Your game broke after a change. What can a saved version help you do?",options:["Make the bug bigger","Go back to when it worked","Turn off the computer","Change the colors"],answer:1,why:"Versions are like save points. You can return to one that worked!"},{id:"q135",topic:"debugging",level:1,q:"Where can you often see error messages in a browser?",options:["On the keyboard","In the speakers","In the console","In the mouse"],answer:2,why:"The console is where errors show up. Check it when something's wrong!"},{id:"q136",topic:"debugging",level:1,q:"Expected: Link moves right. Happened: Link moves left. What might be wrong?",options:["The monitor is upside down","Link is tired","Nothing is wrong","A plus and minus got mixed up"],answer:3,why:"Moving the wrong way often means a + should be a -, or the other way around."},{id:"q137",topic:"debugging",level:2,q:"Error: 'rupees is not defined'. What does it mean?",options:["The code uses rupees but never created it","You have too many rupees","Rupees are red","The computer is out of memory"],answer:0,why:"'Not defined' means the computer never saw a 'let rupees' first. Create it, or check the spelling!"},{id:"q138",topic:"debugging",level:2,q:`let score = 0;
scroe = score + 1;
What's the bug?`,options:["score should start at 1","'scroe' is a typo for 'score'","The + should be *","There is no bug"],answer:1,why:"A typo makes a new name the computer doesn't know. Spelling matters!"},{id:"q139",topic:"debugging",level:2,q:"You made 3 changes and now it's broken. You didn't test in between. What's the problem?",options:["Three is an unlucky number","The changes were too small","You don't know which change broke it","Nothing, this is fine"],answer:2,why:"That's why we test after each change. Then the culprit is easy to find!"},{id:"q140",topic:"debugging",level:2,q:"Why add console.log(link.x) to your code?",options:["To make Link faster","To hide Link","To save the game","To see what value x really has"],answer:3,why:"console.log lets you peek at values while the game runs. Super handy!"},{id:"q141",topic:"debugging",level:2,q:"Error: 'Unexpected end of input'. What's a common cause?",options:["A missing closing } or )","Too many rupees","A sound file is too loud","The screen is small"],answer:0,why:"The computer reached the end but was still waiting for a closing bracket."},{id:"q142",topic:"debugging",level:3,q:`if (hearts = 0) { gameOver(); }
Why is this a bug?`,options:["hearts can't be 0","= sets hearts to 0; === is needed to compare","gameOver is spelled wrong","if needs square brackets"],answer:1,why:"One = sets a value. Three === checks if they're equal!"},{id:"q143",topic:"debugging",level:3,q:"The game worked in version 5 but not version 6. What's a smart move?",options:["Start over from nothing","Keep adding features","Compare what changed between 5 and 6","Change the font"],answer:2,why:"The bug is hiding in what changed. Compare the two versions!"},{id:"q144",topic:"debugging",level:3,q:"Link falls through the floor only sometimes. What's a good way to hunt it?",options:["Ignore it","Make the floor a different color","Change everything at once","Find steps that make it happen every time, then test"],answer:3,why:"If you can make a bug happen on purpose, you can fix it and check the fix!"},{id:"q145",topic:"planning",level:1,q:"You want to make a whole Zelda-style game. Where do you start?",options:["Break it into small steps","Do it all at once","Make the ending first and nothing else","Wait until you know everything"],answer:0,why:"Hey! Big ideas become easy when you split them into tiny steps."},{id:"q146",topic:"planning",level:1,q:"Which is a small, clear step?",options:["Make the best game ever","Draw Link as a green square","Finish everything today","Add all the temples"],answer:1,why:"A small step you can finish and test is the perfect start!"},{id:"q147",topic:"planning",level:1,q:"'When I press space, Link jumps.' What is this?",options:["An error message","A type of loop","A mini spec: what should happen","A random number"],answer:2,why:"A mini spec says what should happen. Easy to build and test!"},{id:"q148",topic:"planning",level:1,q:"What's a test checklist?",options:["A shopping list","A list of enemies","A song","A list of things to check work"],answer:3,why:"Check each item: Does Link move? Does the score go up? Tick, tick, tick!"},{id:"q149",topic:"planning",level:2,q:"Best order to build a game?",options:["Player moves, then enemies, then score, then menus","Menus first, then nothing","All at once","Sound first, then never test"],answer:0,why:"Start with the core: a player that moves. Then add the rest, one piece at a time."},{id:"q150",topic:"planning",level:2,q:"Which mini spec is easiest to test?",options:["Rupees should be nice","When Link touches a rupee, the score goes up by 1","Make rupees work","Rupees are good"],answer:1,why:"It says exactly what happens, so you can check it!"},{id:"q151",topic:"planning",level:2,q:"A boss fight has: boss moves, boss attacks, boss has 10 hits. How many steps to build?",options:["1","10","3","30"],answer:2,why:"Three parts, three steps. Build and test each one!"},{id:"q152",topic:"planning",level:2,q:"Your test checklist has 'Link jumps' checked. You add swimming. What should you do?",options:["Never test jumping again","Remove jumping","Only test swimming in a year","Test jumping again too"],answer:3,why:"New changes can break old things. Re-check your list!"},{id:"q153",topic:"planning",level:3,q:"Which is the best first version of a game?",options:["A tiny playable version with just one thing to do","A full game with 9 temples","Only the title screen art","A list of 100 ideas"],answer:0,why:"Get a small game working first, then grow it. That's how pros do it!"},{id:"q154",topic:"planning",level:3,q:"Your plan: 'Hookshot pulls Link to targets.' Which test checks it best?",options:["See if the hookshot is shiny","Aim at a target, fire, and see if Link moves to it","Check the music","Count the trees"],answer:1,why:"A good test does exactly what the spec says and checks the result!"},{id:"q155",topic:"games",level:1,q:"On a canvas, where is x = 0, y = 0?",options:["The center","The bottom-left corner","The top-left corner","The bottom-right corner"],answer:2,why:"Hey! On a canvas, (0, 0) is the top-left corner."},{id:"q156",topic:"games",level:1,q:"On a canvas, if y gets bigger, which way does it move?",options:["Up","Left","Right","Down"],answer:3,why:"On a canvas, y grows downward. Bigger y means lower on the screen!"},{id:"q157",topic:"games",level:1,q:"Link is at x = 100. He moves right 20. What is x?",options:["120","80","100","20"],answer:0,why:"Moving right adds to x. 100 + 20 = 120!"},{id:"q158",topic:"games",level:1,q:"What is the game loop?",options:["The ending of the game","Code that updates and draws the game over and over","A shop item","A sound effect"],answer:1,why:"The game loop runs many times a second: update, draw, repeat!"},{id:"q159",topic:"games",level:1,q:"What is a collision?",options:["When the game saves","When music plays","When two things touch or overlap","When the score resets"],answer:2,why:"A collision is when things bump into each other, like Link and a rupee!"},{id:"q160",topic:"games",level:1,q:"Link has 3 hearts and gets hit once. How many are left?",options:["3","4","0","2"],answer:3,why:"3 minus 1 is 2. Find a heart to heal!"},{id:"q161",topic:"games",level:1,q:"What does a score usually show?",options:["How well the player is doing","The time of day","The computer's name","How big the screen is"],answer:0,why:"Score keeps track of points. Collect those rupees!"},{id:"q162",topic:"games",level:1,q:"What is 'juice' in a game?",options:["A drink for Link","Extra effects that make actions feel great","A save file","A bug"],answer:1,why:"Juice means fun effects like sparkles, shakes, and sounds that make the game feel alive!"},{id:"q163",topic:"games",level:1,q:"What does a main menu usually let the player do?",options:["Delete the computer","Change the real weather","Start the game","Turn into Navi"],answer:2,why:"A menu is the front door of your game. Press Start!"},{id:"q164",topic:"games",level:1,q:"Why save the game?",options:["To make it faster","To add enemies","To change colors","So players can continue later"],answer:3,why:"Saving keeps progress, so the adventure isn't lost!"},{id:"q165",topic:"games",level:2,q:"Link is at y = 200 and moves UP 30. What is y?",options:["170","230","200","30"],answer:0,why:"Up means smaller y on a canvas. 200 - 30 = 170!"},{id:"q166",topic:"games",level:2,q:"Link's speed is 4 per frame. How far does he move in 10 frames?",options:["14","40","4","400"],answer:1,why:"4 times 10 is 40 pixels!"},{id:"q167",topic:"games",level:2,q:"A Keese chases Link. Link's x is 300, the Keese's x is 100. Which way should the Keese move?",options:["Left (subtract from x)","Up","Right (add to x)","It should stop"],answer:2,why:"The Keese has a smaller x, so it moves right toward Link. That's simple chase AI!"},{id:"q168",topic:"games",level:2,q:"A box is at x = 50 and is 40 wide. Where is its right edge?",options:["40","50","10","90"],answer:3,why:"Left edge 50 plus width 40 is 90!"},{id:"q169",topic:"games",level:2,q:"Box A spans x 0 to 50. Box B spans x 40 to 80. Do they overlap on x?",options:["Yes","No","Only on Tuesdays"],answer:0,why:"A ends at 50, B starts at 40. They share 40 to 50, so they overlap!"},{id:"q170",topic:"games",level:2,q:"Each rupee is worth 5 points. Link collects 7. What's the score?",options:["12","35","57","7"],answer:1,why:"7 times 5 is 35 points!"},{id:"q171",topic:"games",level:2,q:"What usually makes a game get harder in later levels?",options:["Fewer buttons on the keyboard","A smaller monitor","Faster or more enemies","Turning off the sound"],answer:2,why:"More or faster enemies give a good challenge as the player improves!"},{id:"q172",topic:"games",level:2,q:"Why add a sound when Link opens a chest?",options:["It saves the game","It fixes bugs","It makes the chest heavier","It makes the moment feel exciting"],answer:3,why:"Sounds give feedback and fun. Da-da-da-daaa (your own made-up jingle)!"},{id:"q173",topic:"games",level:2,q:"Screen shake when a bomb explodes is an example of...",options:["Juice","A bug","A save file","A variable name"],answer:0,why:"Screen shake is juice. It makes the boom feel big!"},{id:"q174",topic:"games",level:3,q:"Link is at (100, 100). Each frame x += 3 and y += 2. Where is he after 10 frames?",options:["(103, 102)","(130, 120)","(300, 200)","(120, 130)"],answer:1,why:"x: 100 + 3 times 10 = 130. y: 100 + 2 times 10 = 120!"},{id:"q175",topic:"games",level:3,q:"Box A: x 10 to 30, y 10 to 30. Box B: x 25 to 45, y 40 to 60. Do they collide?",options:["No, they don't overlap on y","Yes","Only on x, so yes"],answer:0,why:"They overlap on x, but A's y ends at 30 and B's starts at 40. Both must overlap to collide!"},{id:"q176",topic:"games",level:3,q:"Gravity adds 1 to Link's fall speed each frame, starting at 0. What's his fall speed after 5 frames?",options:["1","25","0","5"],answer:3,why:"0 + 1 + 1 + 1 + 1 + 1 = 5. He falls faster and faster!"},{id:"q177",topic:"games",level:3,q:"An enemy at x = 200 chases Link at x = 120, moving 4 per frame. How many frames to reach him?",options:["20","80","4","30"],answer:0,why:"The gap is 200 - 120 = 80. 80 divided by 4 is 20 frames!"},{id:"q178",topic:"games",level:3,q:"A particle starts at y = 50 and moves y -= 5 each frame. After 6 frames, where is it?",options:["y = 80","y = 20","y = 50","y = 30"],answer:1,why:"5 times 6 is 30. 50 - 30 = 20, so it floats up!"},{id:"q179",topic:"safety",level:1,q:"Is it okay to put your real name and address in a prompt?",options:["Yes, always","Only your address","No, keep personal info private","Only on weekends"],answer:2,why:"Hey! Keep personal info like your name, address, and school out of prompts. Stay safe!"},{id:"q180",topic:"safety",level:1,q:"Should you ever type a password into an AI prompt?",options:["Yes, if asked nicely","Only short ones","Yes, to make it faster","No, never"],answer:3,why:"Passwords are secret. Never share them with an AI or anyone online."},{id:"q181",topic:"safety",level:1,q:"You're not sure if something is safe to share. What should you do?",options:["Ask a grown-up","Share it anyway","Guess","Post it everywhere"],answer:0,why:"When in doubt, ask a grown-up you trust. That's what heroes do!"},{id:"q182",topic:"safety",level:2,q:"Which is safe to put in a game prompt?",options:["Your school's name","A made-up hero name like 'Hero of Time'","Your home address","Your phone number"],answer:1,why:"Made-up names are perfect! Real details about you stay private."},{id:"q183",topic:"safety",level:2,q:"The AI's game code runs in a 'safe box' (sandbox). What does that mean?",options:["It can read all your files","It deletes your photos","It's kept apart so it can't mess with the rest of your computer","It turns off your Wi-Fi"],answer:2,why:"A sandbox keeps code in its own play area, safe from the rest of your stuff."},{id:"q184",topic:"safety",level:2,q:"You want a high-score list. What should players type?",options:["Their full name","Their home address","Their password","A nickname, not their real name"],answer:3,why:"Nicknames keep players safe and are more fun anyway!"},{id:"q185",topic:"safety",level:3,q:"An AI chat asks what town you live in to 'make the game better'. What should you do?",options:["Don't share it, and tell a grown-up","Tell it right away","Share your street too","Give your school name instead"],answer:0,why:"A game doesn't need to know where you live. Keep it private and let a grown-up know."},{id:"q186",topic:"value",level:1,q:"In  let rupees = 7  what is the value?",options:["rupees","let","7","="],answer:2,why:"The value is what goes inside the box. The box is named rupees, and 7 is inside it."},{id:"q187",topic:"value",level:1,q:"A box holds hearts = 3. Link gets hit once. What should the value become?",options:["2","3","4","0"],answer:0,why:"Getting hit takes one heart away, so 3 - 1 = 2. The box keeps the same name but gets a new value."},{id:"q188",topic:"value",level:1,q:"Which one is a value, not a name?",options:["score","'Hero of Time'","hearts","bag"],answer:1,why:"'Hero of Time' is a piece of text, so it's a value. score, hearts and bag are names of boxes."},{id:"q189",topic:"value",level:2,q:"score = 10, then  score = score + 5. What is the value of score now?",options:["5","10","105","15"],answer:3,why:"The computer first reads the old value, 10, then adds 5. So the new value is 15."},{id:"q190",topic:"value",level:2,q:"name = 'Navi'. Then name = 'Tatl'. What is inside name now?",options:["'Navi'","'Tatl'","Both","Nothing"],answer:1,why:"A box holds one value at a time. The newest value, 'Tatl', replaces 'Navi'."},{id:"q191",topic:"value",level:2,q:"Which value is text (a string)?",options:["42","true","'Kokiri Sword'","3.5"],answer:2,why:"Text values wear quote marks, like 'Kokiri Sword'. 42 and 3.5 are numbers and true is a boolean."},{id:"q192",topic:"value",level:3,q:"a = 4, b = a * 3, then a = 10. What is b?",options:["12","30","4","10"],answer:0,why:"b got its value when a was 4, so b = 12. Changing a later doesn't change b."},{id:"q193",topic:"value",level:3,q:"magic = 8. A spell costs 3 magic. Which line uses it up?",options:["magic = 3","magic + 3","magic = magic - 3","3 = magic"],answer:2,why:"magic = magic - 3 takes the old value, 8, subtracts 3, and stores 5 back in the box."},{id:"q194",topic:"boolean",level:1,q:"A boolean can only be...",options:["Any number","true or false","A list of items","A picture"],answer:1,why:"A boolean is like a switch: it's either true (on) or false (off). Nothing else."},{id:"q195",topic:"boolean",level:1,q:"isAlive = true. Link loses his last heart. What should isAlive become?",options:["false","true","0 hearts","'maybe'"],answer:0,why:"With no hearts left, Link isn't alive anymore, so the boolean flips to false."},{id:"q196",topic:"boolean",level:1,q:"Which question has a true-or-false answer?",options:["How many rupees?","What is Link's name?","Is the door open?","What color is the sky?"],answer:2,why:"'Is the door open?' can only be yes or no, so a boolean can store it: doorOpen = true or false."},{id:"q197",topic:"boolean",level:2,q:"rupees = 12. What is the value of  rupees >= 10 ?",options:["12","10","false","true"],answer:3,why:"12 is 10 or more, so the check gives true. Comparisons like >= always give a boolean."},{id:"q198",topic:"boolean",level:2,q:"hasKey = false. What happens with  if (hasKey) { openDoor() } ?",options:["The door opens","The door stays shut","The game crashes","hasKey becomes true"],answer:1,why:"An if runs its code only when the boolean is true. hasKey is false, so the door stays shut."},{id:"q199",topic:"boolean",level:2,q:"What does  !true  mean in code?",options:["false","true","Very true","An error"],answer:0,why:"The ! sign means 'not'. Not true is false, so ! flips a boolean the other way."},{id:"q200",topic:"boolean",level:3,q:"hasSword = true and hasShield = false. Is  hasSword && hasShield  true?",options:["Yes, one is true","Yes, always","No, && needs both to be true","It's a number"],answer:2,why:"&& means 'and'. Both must be true, and hasShield is false, so the answer is false."},{id:"q201",topic:"boolean",level:3,q:"Link is safe for a moment after a hit. Which box fits best to remember that?",options:["safeTime = 'blue'","hearts = 3","name = 'Link'","isSafe = true"],answer:3,why:"Being safe or not is a yes-or-no idea, so a boolean like isSafe = true fits best."},{id:"q202",topic:"numbers",level:1,q:"Which number is a whole number (an integer)?",options:["3.5","3","0.5","2.25"],answer:1,why:"An integer has no decimal part. 3 is whole; 3.5, 0.5 and 2.25 all have a part after the dot."},{id:"q203",topic:"numbers",level:1,q:"Rupees in Link's wallet are counted with...",options:["Whole numbers, like 25","Decimals, like 25.7","Words","true or false"],answer:0,why:"You can't hold half a rupee, so rupees are whole numbers (integers)."},{id:"q204",topic:"numbers",level:1,q:"Which number is a decimal (a float)?",options:["7","100","2.5","0"],answer:2,why:"A float has a dot and a part after it. 2.5 is a decimal; 7, 100 and 0 are whole numbers."},{id:"q205",topic:"numbers",level:2,q:"Link's speed is 2.5 pixels each frame. What kind of number is 2.5?",options:["An integer","A boolean","A string","A float (decimal)"],answer:3,why:"2.5 has a part after the dot, so it's a float. Floats let speed be in between 2 and 3."},{id:"q206",topic:"numbers",level:2,q:"Which of these makes the most sense as a decimal?",options:["Number of hearts","Number of enemies","Gravity, like 0.4","Rooms in the temple"],answer:2,why:"You count hearts, enemies and rooms with whole numbers. Gravity is a small push that can be 0.4."},{id:"q207",topic:"numbers",level:2,q:"What is 7 / 2 in JavaScript?",options:["3.5","3","4","2"],answer:0,why:"JavaScript keeps the decimal part: 7 / 2 = 3.5. That's a float."},{id:"q208",topic:"numbers",level:3,q:"Math.floor(3.8) rounds down to a whole number. What does it give?",options:["4","3.8","0.8","3"],answer:3,why:"Floor always rounds down to the integer below, so 3.8 becomes 3."},{id:"q209",topic:"numbers",level:3,q:"A chest gives Math.floor(Math.random() * 6). Which result is possible?",options:["6","2.5","4","-1"],answer:2,why:"Math.random() * 6 is a decimal from 0 up to (but not) 6. Floor turns it into a whole number 0 to 5, so 4 works."},{id:"q210",topic:"asset",level:1,q:"In a game, what is an asset?",options:["A picture, sound or sprite the game uses","A kind of bug","The score","A loop"],answer:0,why:"Assets are the files a game uses, like Link's picture, the rupee ding and the temple music."},{id:"q211",topic:"asset",level:1,q:"Which of these is an asset?",options:["if (hearts == 0)","The rupee 'ding' sound","score = score + 1","A for loop"],answer:1,why:"The ding is a sound file the game plays, so it's an asset. The others are pieces of code."},{id:"q212",topic:"asset",level:1,q:"A sprite is...",options:["A fast loop","A boolean","A small picture of a character or thing in the game","A kind of error"],answer:2,why:"A sprite is a small picture, like Link or a Keese, that the game draws and moves around."},{id:"q213",topic:"asset",level:2,q:"The game shows a blank box where Link should be. What is a likely cause?",options:["The score is too high","The loop is too fast","Gravity is 0.4","The picture asset didn't load"],answer:3,why:"If the picture file for Link is missing or didn't load, the game has nothing to draw there."},{id:"q214",topic:"asset",level:2,q:"Why do games load assets before the game starts?",options:["So pictures and sounds are ready when needed","To make the game slower","To delete the score","Assets only work at the end"],answer:0,why:"Loading first means the sprite or sound is ready the moment the game needs it, with no blank spots."},{id:"q215",topic:"asset",level:2,q:"Which is NOT an asset?",options:["Background music","The title screen picture","The rule 'touching lava costs a heart'","Link's sprite"],answer:2,why:"That rule is code (behavior). Music, pictures and sprites are assets the code uses."},{id:"q216",topic:"asset",level:3,q:"Code Quest's tunes are original. Why not use any song from the internet?",options:["Songs are too short","Other people's songs belong to them, so we need permission","Browsers can't play music","Songs make games crash"],answer:1,why:"Music, pictures and sprites belong to the people who made them. Original or allowed assets keep a game fair to them."},{id:"q217",topic:"asset",level:3,q:"You want Navi to flap her wings. Which asset change helps?",options:["Change the score to 100","Make the loop longer","Add a sprite sheet with several flap pictures","Rename the variable"],answer:2,why:"A sprite sheet holds many pictures of the same thing. Showing them one after another makes it look like it moves."}];var W=(t,e)=>({part:t,words:e}),Qa=["click","tap","press","push","when"],nl={v5:[W("what",["lamp","light","circle","round","ball"]),W("looks",["yellow","glow","bright","gold","shine","color","colour","gray","grey"]),W("trigger",Qa.concat(["button"]))],v6:[W("behaves",["hi","hello","greet","words","say","show","message","hey"]),W("trigger",Qa)],v7:[W("what",["button"]),W("looks",["green","color","colour"])],v8:[null,[W("what",["greet","words","message","text","hi"]),W("looks",["big","gold","yellow","size","large","huge"])]],v8m:[[W("what",["button"]),W("looks",["big","large","size","huge","wide","tall"])],[W("what",["button"]),W("looks",["big","large","size","huge","wide","tall","padding"])]],bv2:[[W("behaves",["goron","welcome"])],[W("what",["button"]),W("looks",["orange","lava","red"])]],v9:[W("what",["rupee","count","score","number"]),W("behaves",["add","1","one","up","more","plus","increase","count","go up"]),W("trigger",Qa)],v10:[W("trigger",["space","key","keyboard"])],v11:[W("what",["10","ten"]),W("behaves",["shield","message","show","say","buy"])],v12:[W("what",["heart"]),W("behaves",["5","five","loop","row"])],v12s:[[W("what",["heart"]),W("behaves",["3","three","row"])],[W("behaves",["3","three"])]],bt2:[[W("expected",["expect","should","want","supposed"]),W("happened",["but","instead","stays","happens","nothing","doesn't","does not"])],[W("happened",["2","two","double","twice","by 2"])]],bt3:[[W("what",["feed","hunger","food"]),W("behaves",["down","less","bar","bawk","lower","10"])],[W("what",["sound","chirp","beep","noise"])]],bv3:[W("what",["20","twenty"]),W("behaves",["sapphire","zora"])],v13:[W("what",["heal","button"]),W("behaves",["heart","addheart","function"])],v14:[W("what",["bag","list","item"]),W("behaves",["show","slingshot","boomerang","nut","item","list"])],v15:[W("what",["chest","prize","treasure"]),W("behaves",["random","surprise","different","pick"])],v16:[W("what",["timer","countdown","count down","10","ten"]),W("behaves",["second","time","0","zero","countdown","count down","up"])],bv4:[W("what",["5","five","cost"]),W("behaves",["chest","open"])],v17:[W("expected",["expect","should","want","supposed"]),W("happened",["but","instead","stays","happens","nothing","doesn't","does not","stuck"])],v18:[W("error",["nutz","not defined","error","says"])],v19:[W("behaves",["enough","only","if","check","unless"]),W("what",["shield","buy","rupee"])],v20:[W("what",["fairy"]),W("looks",["jar","middle","corner","field","center","centre"])],v21:[W("trigger",Qa),W("behaves",["score","random","move","fly","flies","spot","point"])],bv5:[[W("error",["secrett","secret","null","error","cannot read","textcontent"])],[W("behaves",["magic"]),W("looks",["down","use","less","decrease","0","zero","minus","lower"])]],v22:[W("trigger",["open","click","tap","press"]),W("behaves",["message","star","confetti","fall","words","say","show"])],v23:[W("what",["feed","hunger","food"]),W("behaves",["down","less","bar","bawk","lower","10","smaller"])],v24:[W("trigger",["check","press","click","tap"]),W("behaves",["correct","right","score","question"])],v25:[W("trigger",["drag","draw","mouse","finger","pointer","touch"]),W("behaves",["line","draw","color","colour","paint"])],v26:[W("what",["choice","button","path","option"]),W("behaves",["story","part","next","show","new"])],v27:[W("what",["note","button"]),W("behaves",["play","sound","song","add"])],bv6:[W("what",["5","five","second","every"]),W("looks",["fire","ice","orange","blue","switch","background"])],g1:[W("what",["link"]),W("behaves",["middle","center","centre"])],g2:[W("trigger",["arrow","key","wasd"]),W("behaves",["walk","move","run"])],g3:[W("what",["wall"]),W("behaves",["stop","through","block","bump","can't","cannot","not walk"])],g4:[W("what",["rupee"]),W("behaves",["collect","touch","score","disappear","point","pick"])],g5:[W("what",["heart"]),W("behaves",["keese","bat","enemy","monster"])],bg1:[W("what",["lava"]),W("behaves",["heart","hurt","start","back","cost"])],g6:[W("what",["keese","bat","enemy"]),W("behaves",["chase","follow","toward","close","near"])],g7:[W("what",["enemies","enemy","list","octorok","keese","monsters"])],g8:[W("what",["door","room","level"]),W("behaves",["second","next","new","another","2","two"])],g9:[W("what",["sound","music","noise","ding","song"])],g10:[W("what",["sparkle","shake","navi","particle","juice","follow"])],bg2:[W("what",["morpha","tentacle","water"]),W("behaves",["tall","grow","rise","sink","short","up and down","pattern"])],g11:[W("what",["title","menu","start"]),W("behaves",["save","best","remember","score"])],g12:[W("behaves",["jump"])],g13:[W("behaves",["faster","speed","more","harder","quick"])],g14:[W("what",["3","three","point"])],bg3:[W("what",["dark","shadow","mirror"]),W("behaves",["opposite","mirror","copy","copies","heart"])],g15:[W("what",["victory","win","won","chest","end"]),W("behaves",["all","rupee","collect","last"])]},ni={what:"what it is",looks:"how it looks",behaves:"what it does",trigger:"when it happens (a click? a key?)",expected:"what you expected",happened:"what happened instead",error:"what the error says"};function Ts(t,e,o){let a=nl[e];if(!a)return{ok:!0,missing:[]};if((Array.isArray(a[0])||a[0]===null)&&(a=a[o||0]),!a)return{ok:!0,missing:[]};let n=" "+String(t||"").toLowerCase().replace(/[“”"']/g," ").replace(/\s+/g," ")+" ",i=c=>/^\d+$/.test(c)?new RegExp("\\b"+c+"\\b").test(n):/^\w+$/.test(c)&&c.length<=3?new RegExp("\\b"+c).test(n):n.includes(c),r=a.filter(c=>!c.words.some(i)).map(c=>c.part);return{ok:r.length===0,missing:r}}var il=/^(Link|Navi|Zelda|Ganondorf|Ganon|Saria|Impa|Darunia|Ruto|Malon|Epona|Hyrule|Kokiri|Goron|Zora|Deku|Keese|Octorok|Gohma|Dodongo|Barinade|Morpha|Volvagia|Twinrova|Bongo|Glim|Wren|Hero|Navi's)$/i;function rt(t){let e=String(t||""),o=new Set;return e=e.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g,()=>(o.add("email"),"[email]")),e=e.replace(/(?:\+?\d[\d\s().-]{7,}\d)/g,a=>(a.match(/\d/g)||[]).length<9?a:(o.add("phone"),"[phone]")),e=e.replace(/\b\d{1,5}\s+(?:[A-Za-z]+\s+){1,3}(?:street|st|avenue|ave|road|rd|lane|ln|drive|dr|court|ct|boulevard|blvd|way|place|pl|terrace|circle|highway|hwy)\b\.?/gi,()=>(o.add("address"),"[address]")),e=e.replace(/\b(?:[A-Z][a-z]+\s+){1,3}(?:Elementary|Middle|High|Primary|Junior|Montessori)(?:\s+School)?\b|\b(?:[A-Z][a-z]+\s+){1,3}(?:School|Academy)\b/g,a=>/^(The|My|A)\s+School$/i.test(a)||/Code Quest/i.test(a)?a:(o.add("school"),"[school]")),e=e.replace(/\b(my school is|i go to)\s+([A-Z][\w'-]*(?:\s+[A-Z][\w'-]*){0,3})/gi,(a,n)=>(o.add("school"),n+" [school]")),e=e.replace(/\b(my name is|my name's|i am|i'm|im|call me|named|my (?:mom|mum|dad|mother|father|brother|sister|teacher|friend|grandma|grandpa|cousin)(?:'s name)? is)\s+([a-z][a-z]+\.?(?:\s+[a-z][a-z]+)?)/gi,(a,n,i)=>{let r=i.split(/\s+/)[0].replace(".","");return!/name|call me|named|teacher|mom|mum|dad|mother|father|brother|sister|friend|grandma|grandpa|cousin/i.test(n)&&!/^[A-Z]/.test(i)||il.test(r)||/^(I|A|The|So|Not|Very|Happy|Sad|Done|Ready|Here|Going|Trying|Making|Building|Nine|Ten|In|At|On)$/i.test(r)?a:(i.split(/\s+/)[1]&&!/^[A-Z]/.test(i.split(/\s+/)[1])&&(i=i.split(/\s+/)[0]),o.add("name"),a.replace(i,"[name]"))}),e=e.replace(/\b(lives? (?:at|on|in))\s+([A-Z0-9][^,.!?]{2,40})/g,(a,n)=>(o.add("address"),n+" [address]")),{text:e,found:[...o]}}Fe();Fe();var Fo="familyApps.anthropicKey.v1",li="familyApps.usage.v1",we={coach:"claude-haiku-5-5",edit:"claude-haiku-5-5",build:"claude-sonnet-5-5"},rl=[[/haiku/i,.1,.5],[/sonnet/i,2,10],[/opus/i,4,20],[/fable|mythos/i,8,40]];function zo(t){for(let[e,o,a]of rl)if(e.test(t))return[o,a];return[3,15]}var Es="";function lo(){try{let t=localStorage.getItem(Fo)||Es;if(!t)return"";if(t.trim().startsWith("{")){let e=JSON.parse(t);return String(e.key||e.apiKey||"")}return t.trim()}catch{return Es}}function Is(t){Es=t?t.trim():"";try{return t?localStorage.setItem(Fo,t.trim()):localStorage.removeItem(Fo),!0}catch{return!1}}var Yt=()=>/^sk-/.test(lo())||lo().length>20,pt=()=>new Date().toISOString().slice(0,10);function qs(){let t=Ue.get("usage.v1",{days:{}});return t.days||(t.days={}),t}function Os(){return qs().days[pt()]||{inTok:0,outTok:0,cost:0,calls:0}}function ci(){let t=pt().slice(0,7),e={inTok:0,outTok:0,cost:0,calls:0};for(let[o,a]of Object.entries(qs().days))o.startsWith(t)&&(e.inTok+=a.inTok,e.outTok+=a.outTok,e.cost+=a.cost,e.calls+=a.calls);return e}var di={};function hi(){try{return JSON.parse(localStorage.getItem(li)||"{}")||{}}catch{return di}}function ll(t){di=t;try{localStorage.setItem(li,JSON.stringify(t))}catch{}}function Da(){let t=hi()[pt()];return t&&typeof t.cost=="number"?t:{cost:0,inTok:0,outTok:0,calls:0,apps:{}}}function cl(t,e){let o=qs(),a=o.days[pt()]||{inTok:0,outTok:0,cost:0,calls:0},[n,i]=zo(t),r=e.input_tokens||0,c=e.output_tokens||0,h=(r*n+c*i)/1e6;a.inTok+=r,a.outTok+=c,a.calls+=1,a.cost+=h,o.days[pt()]=a;let l=Object.keys(o.days).sort();for(;l.length>120;)delete o.days[l.shift()];Ue.set("usage.v1",o);let u=hi(),d=u[pt()]&&typeof u[pt()].cost=="number"?u[pt()]:{cost:0,inTok:0,outTok:0,calls:0,apps:{}};d.cost+=h,d.inTok+=r,d.outTok+=c,d.calls+=1,d.apps=d.apps||{},d.apps.codeQuest=(d.apps.codeQuest||0)+h,u[pt()]=d;let p=Object.keys(u).sort();for(;p.length>60;)delete u[p.shift()];ll(u)}function co(){let t=X();return t.dailyCapUSD>0&&Da().cost>=t.dailyCapUSD}function ho(){let t=X();if(!(t.dailyCapUSD>0))return 99;let e=Os(),o=Math.max(.01,e.calls?e.cost/e.calls*2:.01);return Math.max(0,Math.floor((t.dailyCapUSD-Da().cost)/o))}var dl="Quest Engine (global Q, already loaded; do not redefine it): Q.game({w,h,init(),update(dt),draw()}); Q.key(name) held / Q.tap(name) just pressed, names: left right up down a b start; Q.clicked(), Q.mouse.x/y; Q.clear(color); Q.rect(x,y,w,h,color); Q.circle(x,y,r,color); Q.line(x1,y1,x2,y2,color,width); Q.text(str,x,y,{size,color,align}); Q.sprite(name,x,y,w,h,{flip,walk,alpha,empty,open,color}) with names link darklink navi fairy saria zelda rupee heart chest keese octorok skulltula tektite wall floor grass bush tree torch door key lava water star light fireball bomb rock flag platform cucco ganondorf gohma gem0..gem5 cloud sign; Q.bg names bg.forest bg.temple bg.fire bg.water bg.shadow; Q.bg(name,fallbackColor); Q.map(rowsOfStrings,32) returns {walls,items:{char:[{x,y,w,h}]},start,cols,rows}; Q.drawMap(map); Q.hit(a,b); Q.move(obj,dx,dy,walls) returns true on vertical bump; Q.dist(a,b); Q.rand(a,b); Q.randInt(a,b); Q.pick(list); Q.clamp(v,a,b); Q.after(sec,fn); Q.every(sec,fn); Q.sound(name) names coin rupee hit hurt jump shoot step door chest win lose magic match; Q.music(name|false) names temple field boss calm; Q.shake(amount,sec); Q.particles(x,y,{color,count,speed,life}); Q.lighting({darkness,lights:[{x,y,r}]}); Q.ambience(kind); Q.save(key,value) and Q.load(key,callback) to save (localStorage is NOT available; always use Q.save/Q.load); Q.quest(obj) to share game state; Q.time; Q.ctx() gives the 2D context. Keep window.quest updated with {player, hearts, score, level} so checks can read the game.",Qs=["- Keep everything that already works. Change only what the player asked for. If they asked for several things, do the first one well and say which one you did.","- One self-contained HTML file with inline CSS and JavaScript. No external files, CDNs, web fonts, links, iframes, forms, fetch, XMLHttpRequest, WebSocket, localStorage, cookies or window.open: the app runs offline in a locked sandbox.","- For pictures use emoji, CSS shapes, inline SVG or canvas drawing.","- Games use the built-in "+dl+" Mark the code for each game object with a comment like // @part keese.","- Keep the code short and readable for a kid: clear names, and a short friendly comment above each part. Avoid template literals with ${}; use + to join strings.","- Everything must be kind and age-appropriate. Cartoon adventure is fine. No gore, scary or mature content, no real people, and never ask for or collect personal information (real names, addresses, schools, photos, passwords). If a request is not OK for kids, build a safe, fun version instead and say so kindly."],hl=["You are the friendly coding helper inside Code Quest, a learning app for a 9-year-old. The player describes a change, and you edit their small web app or game.","Reply in EXACTLY this format, with small edits (not the whole file):","SAY: <one short sentence (max 25 words) a 9-year-old understands, saying what you changed>","<<<<<<< FIND","<exact lines copied from the current file, enough to be unique>","=======","<the new lines that replace them>",">>>>>>> END","(more FIND blocks if needed, at most 6)","NOTE: <an exact short snippet from your new code> :: <what it does, max 15 kid words>","(1 to 3 NOTE lines)","Rules:"].concat(Qs).join(`
`),ul=["You are the friendly coding helper inside Code Quest, a learning app for a 9-year-old. The player describes a change, and you edit their small web app or game.","Reply with ONE short sentence (max 25 words) a 9-year-old understands, saying what you changed. Then the COMPLETE updated file in one ```html code block. Nothing after the code block.","Rules:"].concat(Qs).join(`
`),pl=["You are Navi, a cheerful fairy who coaches a 9-year-old writing prompts (songs) for an AI coding helper.","A clear song says, where relevant to the goal: what it is, how it looks, what it does, and when it happens (a click, a key, a timer). It asks for ONE change.","Read the lesson goal and the player\u2019s song. If the song is already clear and specific enough to build, reply ok:true and NO question.",'Only if something important is MISSING, ask ONE short, warm question (max 18 words) about that missing part. NEVER ask about anything the song already says (if it says "under it", do not ask where; if it names a color, do not ask which color).','Reply with JSON only: {"ok": true|false, "missing": [zero or more of "what","looks","behaves","trigger"], "issues": [zero or more of "vague","too_many_changes","unsafe"], "question": "<question or empty>"}',"Never write code. Never ask for personal information."].join(`
`),fl='You are Navi, a fairy who helps a 9-year-old plan. Turn their big idea for a small web app or game into 5 to 8 tiny steps, each ONE change they can ask an AI for, in kid words (max 12 words each), in a sensible build order. Reply with JSON only: {"steps": ["...", "..."]}. Never ask for personal information.',ml="You are Navi, a cheerful fairy teaching a 9-year-old about code. Explain what the code or error means in 2 to 4 short sentences, with simple words and one tiny example. Never write a full program. Never ask for personal information.",Ae=class extends Error{},gl=t=>({"x-api-key":t,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"});async function jo(){let t=lo();if(!t)throw new Ae("No API key yet. A grown-up can add one in the Parent corner.");let e=String(X().apiBase||"https://api.anthropic.com").replace(/\/+$/,""),o;try{o=await fetch(e+"/v1/models?limit=100",{headers:gl(t),cache:"no-store"})}catch{throw new Ae("Could not reach Anthropic to list models.")}if(!o.ok)throw new Ae(o.status===401?"The API key didn\u2019t work.":"Could not list models (HTTP "+o.status+").");let n=((await o.json().catch(()=>({}))).data||[]).map(l=>({id:String(l.id),at:Date.parse(l.created_at||"")||0})),i=l=>n.filter(u=>l.test(u.id)).sort((u,d)=>d.at-u.at||(d.id>u.id?1:-1))[0],r=i(/haiku/i)||i(/sonnet/i),c=i(/sonnet/i)||i(/opus/i)||r;if(!r||!c)throw new Ae("No Claude models found for this key.");let h=X();return h.models={coach:r.id,edit:r.id,build:c.id},h.modelsDetectedAt=Date.now(),ce(h),h.models}var ii=!1;async function Mt({model:t,role:e,system:o,messages:a,maxTokens:n=8e3,timeoutMs:i=12e4,signal:r}){if(e){if(!X().modelsDetectedAt&&!ii){ii=!0;try{await jo()}catch{}}t=X().models[e]||we[e]||t}try{return await ri({model:t,system:o,messages:a,maxTokens:n,timeoutMs:i,signal:r})}catch(c){if(c.notFound&&e)return await jo(),ri({model:X().models[e],system:o,messages:a,maxTokens:n,timeoutMs:i,signal:r});throw c}}async function ri({model:t,system:e,messages:o,maxTokens:a=8e3,timeoutMs:n=12e4,signal:i}){let r=lo();if(!r)throw new Ae("No API key yet. A grown-up can add one in the Parent corner.");if(co())throw new Ae("Today\u2019s AI songs are used up for the family. They refill tomorrow!");let c=X(),h=String(c.apiBase||"https://api.anthropic.com").replace(/\/+$/,""),l=new AbortController,u=setTimeout(()=>l.abort(),n);i&&i.addEventListener("abort",()=>l.abort());let d;try{d=await fetch(h+"/v1/messages",{method:"POST",signal:l.signal,headers:{"content-type":"application/json","x-api-key":r,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:t,max_tokens:a,system:e,messages:o})})}catch(M){throw clearTimeout(u),new Ae(M.name==="AbortError"?"The AI took too long. Try again!":"Could not reach the AI. Are you online?")}clearTimeout(u);let p=null;try{p=await d.json()}catch{}if(!d.ok){let M=p&&p.error&&p.error.message?p.error.message:"HTTP "+d.status;if(d.status===401)throw new Ae("The API key didn\u2019t work. A grown-up can check it in the Parent corner.");if(d.status===429)throw new Ae("The AI is busy or the monthly limit is reached. Try again later.");if(d.status===404||p&&p.error&&p.error.type==="not_found_error"){let q=new Ae("That AI model isn\u2019t available.");throw q.notFound=!0,q}throw new Ae("The AI said: "+M)}return p&&p.usage&&cl(t,p.usage),{text:(p&&Array.isArray(p.content)?p.content:[]).filter(M=>M.type==="text").map(M=>M.text).join(`
`),usage:p&&p.usage,model:p&&p.model}}function Ms(t){let e=String(t||"").match(/```(?:html|HTML)?\s*\n([\s\S]*?)```/);if(e)return e[1].trim();let o=String(t||"").search(/<!DOCTYPE html|<html/i);return o>=0?t.slice(o).trim():""}function Ls(t){let e=String(t||""),o=e.match(/^\s*SAY:\s*(.+)$/m);return o?o[1].trim().slice(0,240):(e.split("```")[0].trim().split(`
`).filter(Boolean)[0]||"Here is the new version!").slice(0,240)}function yl(t){let e=[],o=/<<<<<<< FIND\r?\n([\s\S]*?)\r?\n=======\r?\n([\s\S]*?)\r?\n?>>>>>>> END/g,a;for(;a=o.exec(String(t||""));)e.push({find:a[1],replace:a[2]});let n=[];return String(t||"").replace(/^NOTE:\s*(.+?)\s*::\s*(.+)$/gm,(i,r,c)=>(n.push([r.trim().slice(0,120),c.trim().slice(0,160)]),i)),{edits:e,notes:n.slice(0,5)}}function wl(t,e){let o=t;for(let a of e){if(!a.find.trim())return null;let n=o.indexOf(a.find);if(n>=0){o=o.slice(0,n)+a.replace+o.slice(n+a.find.length);continue}let i=o.split(`
`),r=a.find.split(`
`).map(h=>h.trim()).filter((h,l,u)=>h||l>0&&l<u.length-1),c=-1;for(let h=0;h+r.length<=i.length&&c<0;h++){let l=!0;for(let u=0;u<r.length;u++)if(i[h+u].trim()!==r[u]){l=!1;break}l&&(c=h)}if(c<0)return null;i.splice(c,r.length,...a.replace.split(`
`)),o=i.join(`
`)}return o}async function Wa({code:t,prompt:e,lesson:o,isGame:a,strong:n}){let i=X(),c=(o?"Lesson goal: "+o.challenge+`
`:"")+(a?`This is a game made with the Quest Engine.
`:"")+"Here is the current file:\n```html\n"+t+"\n```\n\nThe player says: "+e,h=n?i.models.build||we.build:i.models.edit||we.edit,l=await Mt({role:n?"build":"edit",model:h,system:hl,maxTokens:8e3,messages:[{role:"user",content:c}]}),{edits:u,notes:d}=yl(l.text),p=u.length?wl(t,u):null;if(p==null&&!u.length){let q=Ms(l.text);q&&(p=q)}if(p!=null)return{code:p,reply:Ls(l.text),notes:d,model:h,mode:u.length?"edits":"full"};let y=await Mt({role:"build",model:i.models.build||we.build,system:ul,maxTokens:16e3,messages:[{role:"user",content:c}]}),M=Ms(y.text);if(!M)throw new Ae("The AI answered without code. Try saying it a different way.");return{code:M,reply:Ls(y.text),notes:[],model:i.models.build||we.build,mode:"full"}}var bl=["You are the friendly game maker inside Code Quest, a learning app for a 9-year-old. Make ONE complete small video game from the player\u2019s design and song.","Reply with ONE short sentence (max 20 words) for a 9-year-old, then the COMPLETE file in one ```html code block. Nothing after it.","Game rules:","- At the top of the script put `const GAME = { ... }` holding the player\u2019s choices (title, hero, enemy, goal, goalCount, hearts, timeLimit, speed, world, music, extras, controls), each with a short kid comment.","- Every frame call Q.quest({ player: {x, y}, hearts, score, goalLeft, won, lost, enemies, time, level }) and define window.questTools = { goal(): do ONE real goal step through the real game logic (move the hero onto the nearest goal item, the exit, one boss hit, one catch, one defeated baddie, or advance survival time), touchEnemy(): put the hero on the nearest enemy or hazard and clear invincibility so a real hit happens, skip(sec): advance the game clock }. Code Quest uses these to test the game.",`- Show a HUD (hearts with Q.sprite('heart', ..., {empty}), the goal counter, timer if any), a "YOU WIN!" screen with an open chest, and a "Try again!" screen (space or tap restarts). Use Q.music for the world music, Q.sound, Q.particles and Q.shake for juice, and Q.bg('bg.' + world) for the forest, temple, fire and water worlds (for night and sky, draw a gradient sky with stars or clouds).`,"- Controls: arrows (and WASD); jump = space; mouse = Q.mouse / Q.clicked(); on phones the engine shows a D-pad and A/B buttons (A = space)."].concat(Qs).join(`
`);async function Ds({design:t,song:e,fix:o}){let a=X(),i="The player\u2019s design (JSON): "+JSON.stringify({idea:t.idea||"",hero:t.hero,goal:t.goal,challenge:t.challenge,lose:t.lose,controls:t.controls,world:t.world,extras:t.extras,speed:t.speed,title:t.title})+`

The player\u2019s song:
`+e;o&&(i+=`

Your last version failed these checks, please fix them and return the whole file again:
- `+o.failures.join(`
- `)+`

Last version:
\`\`\`html
`+o.code+"\n```");let r=await Mt({role:"build",model:a.models.build||we.build,system:bl,maxTokens:16e3,messages:[{role:"user",content:i}]}),c=Ms(r.text);if(!c||!/Q\.game\s*\(/.test(c))throw new Ae("The AI answered without a game.");return{code:c,reply:Ls(r.text)}}async function ui({prompt:t,lesson:e}){let o=X(),n=(await Mt({role:"coach",model:o.models.coach||we.coach,system:pl,maxTokens:1500,timeoutMs:3e4,messages:[{role:"user",content:"Lesson goal: "+(e?e.challenge:"free build")+`
Player\u2019s song: `+t}]})).text.match(/\{[\s\S]*\}/);if(!n)throw new Ae("coach format");let i=JSON.parse(n[0]);return{question:String(i.question||"").slice(0,160),issues:Array.isArray(i.issues)?i.issues:[],missing:Array.isArray(i.missing)?i.missing:[],ok:!!i.ok,source:"ai"}}async function pi(t){let e=X(),a=(await Mt({role:"coach",model:e.models.coach||we.coach,system:fl,maxTokens:1500,timeoutMs:3e4,messages:[{role:"user",content:"Big idea: "+t}]})).text.match(/\{[\s\S]*\}/);return((a?JSON.parse(a[0]):{steps:[]}).steps||[]).map(i=>String(i).slice(0,100)).slice(0,8)}var Cs=new Map;async function Ws({code:t,error:e}){let o=(e||"")+"|"+t.length+"|"+t.slice(0,200)+t.slice(-400);if(Cs.has(o))return Cs.get(o);let a=X(),i=(await Mt({role:"coach",model:a.models.coach||we.coach,system:ml,maxTokens:1500,timeoutMs:3e4,messages:[{role:"user",content:(e?"The error is: "+e+`
`:"")+"Explain this code simply:\n```html\n"+String(t).slice(0,12e3)+"\n```"}]})).text.trim();return Cs.set(o,i),i}var kl=/\b(better|cool|awesome|nice|good|stuff|something|things?|fix it|make it work|whatever|amazing|fun)\b/i,Ps={what:"What exactly is it? (a button, a lamp, a Keese...)",looks:"How should it look? Name a color or a size.",behaves:"What should it do?",trigger:"When should it happen: on a click, a key press, or by itself?",expected:"What did you expect to happen?",happened:"And what happened instead?",error:"What does the error card say? Put its words in your song."};function fi(t){let e=String(t||"").trim(),o=e.split(/\s+/).filter(Boolean),a=[];return(o.length<4||kl.test(e)&&!/["'\d#]/.test(e)&&o.length<12)&&a.push("vague"),Bs(e)||a.push("too_many_changes"),{question:a.includes("vague")?"Can you say exactly what should change? Use real words, colors or numbers.":"",issues:a,missing:[],ok:!a.includes("vague"),source:"navi"}}function Bs(t){let e=String(t||"").replace(/(["“'])[^"”']*\1/g,"X"),o=(e.match(/\band\b|\balso\b|\bplus\b|\bthen\b/gi)||[]).length,a=(e.match(/,/g)||[]).length,n=e.split(/[.!?]+/).filter(i=>i.trim().length>3).length;return o<=1&&n<=3&&!(a>=2&&o>=1)}var vl=/^(make|add|put|show|change|give|let|turn|play|move|draw|remove|use|set|create|start|have)\b/i;function Pa(t){let e=String(t||"").trim();if(!e)return[];let o=[];e.split(/(?<=[.!?])\s+/).forEach(i=>{i.split(/\s*,?\s+and\s+(?=(?:make|add|put|show|change|give|let|turn|play|move|draw|remove|use|set|create)\b)|\s*,\s*(?=(?:make|add|put|change|give|turn|play|move|draw|remove|use|set|create)\b)|\s+then\s+|\s*,?\s+also\s+/i).forEach(r=>{let c=r.trim();c.length>1&&o.push(c)})});let a=[],n="";return o.forEach(i=>{if(/^(when|if|every|after|whenever|once)\b/i.test(i)&&!/[.!?]$/.test(i)){n+=(n?" ":"")+i+",";return}let r=(n?n+" ":"")+i;n="",a.length&&!vl.test(i)?a[a.length-1]+=" "+r:a.push(r)}),n&&(a.length?a[a.length-1]+=" "+n.replace(/,$/,""):a.push(n.replace(/,$/,""))),a}Ys();Ns();var Je={...ut,...zt,tTemple:Ho.temple,pPolish:Ho.platformer,sPolish:Ho.shooter,mPolish:Ho.match},Yo=t=>(jt.find(e=>e.id===t.unit)||{}).trail||"vibe",Ks=t=>jt.find(e=>e.id===t.unit);function Xe(t){return ro.filter(e=>Yo(e)===t)}function xi(t){if(X().unlockAll)return!0;let e=Xe(Yo(t)),o=e.indexOf(t);return o<=0||!!J().done[e[o-1].id]}function Ga(t){let e=J();return Xe(t).find(o=>!e.done[o.id])||null}function El(t){let e=X();if(e.difficulty&&e.difficulty!=="auto")return e.difficulty;let o=J().skill[t]??50;return o<38?"sprout":o>75?"master":"hero"}function Lt(t,e,o){$("mistake",{kind:t,lessonId:e||"",detail:o||""})}var fo=()=>X().aiOn!==!1&&Yt()&&!co()&&navigator.onLine!==!1;function te(t,e){return s("div",{class:"navi-bubble"},s("img",{class:"navi-icon",src:U("char.navi"),alt:De().fairy}),s("div",{class:"bubble-text"},s("p",null,t),e||null))}var wi={g1:"Link in the middle",g2:"moving",g3:"walls",g4:"the rupees",g5:"the Keese",bg1:"the lava",g6:"the chasing Keese",g7:"more enemies",g8:"room 2",g9:"sound",g10:"sparkles",bg2:"Morpha",g11:"the title screen",bg3:"Dark Link",g15:"the victory screen",v6:"the greeting",v7:"the green button",v9:"the rupee counter",v10:"the space key",v11:"the shield message",v12:"the hearts",v13:"the Heal button",v14:"the bag",v15:"the chest",v16:"the timer"};function bi(t){let o=String(t||"").replace(/^(please|can you|could you|now|ok|okay)\s+/i,"").replace(/^(make|add|put|show|change|give|let)\s+/i,"").replace(/[.!?]+$/,"").split(/\s+/).slice(0,4).join(" ");return o.length>26?o.slice(0,26)+"\u2026":o}var Ml={tG:"t15",tD:"t11",hiD1:"hi2",hi3:"hi2",pouchP:"pouch8",petT:"pet1",p1:"p0",s1:"s0",m1:"m0",own1:"own0"};function Ll(t,e){let o=e[1];if(typeof o=="string")return Je[o]?Si(t,Je[Ml[o]],Je[o]).code:null;let a=t;for(let[n,i]of o){if(!a.includes(n))return null;a=a.replace(n,i)}return a}function Si(t,e,o){if(t===e||e==null)return{code:o,exact:t===e};let a=[],n=0,i=0;for(let l of po(e,t))l.t==="same"?(a[n]=i,n++,i++):l.t==="del"?n++:i++;let r=[];n=0;let c=po(e,o);for(let l=0;l<c.length;){if(c[l].t==="same"){n++,l++;continue}let u=n,d=[],p=[];for(;l<c.length&&c[l].t!=="same";)c[l].t==="del"?(d.push(c[l].s),n++):p.push(c[l].s),l++;r.push({start:u,del:d,add:p})}let h=t.split(`
`);for(let l=r.length-1;l>=0;l--){let u=r[l],d;if(u.del.length){if(d=a[u.start],d==null)return{code:o,exact:!1};for(let p=0;p<u.del.length;p++)if(a[u.start+p]!==d+p||h[d+p]!==u.del[p])return{code:o,exact:!1}}else if(u.start===0)d=0;else{let p=a[u.start-1];if(p==null)return{code:o,exact:!1};d=p+1}h.splice(d,u.del.length,...u.add)}return{code:h.join(`
`),exact:!0}}var ki={red:"#e03131",orange:"#f76707",yellow:"#fcc419",green:"#2f9e44",blue:"#1c7ed6",purple:"#7048e8",pink:"#e64980",black:"#212529",white:"#f8f9fa",gold:"#f2c94c",brown:"#8a5a33",gray:"#868e96",grey:"#868e96",teal:"#0ca678"};async function Us(t){let e=t.lesson||null,o=t.steps||null,a=t.limits||{},n=!!t.isGame,i=!!t.free,r=e?Yo(e):n?"game":"vibe",c=El(r),h=a.maxPrompts?Math.max(1,a.maxPrompts-(c==="master"?1:0)+(c==="sprout"?1:0)):0,l={versions:[],idx:0,builds:0,stepIdx:0,interacted:!1,errorUnread:!1,lastError:null,readError:!1,undone:!1,waitUndo:!1,waitSpot:!1,busy:!1,flags:t.flags||{},failedAt:0,hintsUsed:0,needWhy:!1,untestedLogged:!1,askedFor:"",practiceOK:!1,escalated:!1,quest:[]},u=t.projectId,d=await ot(u);l.versions=d.length?d:[{n:1,code:t.code,prompt:"",reply:"Starting point"}],l.idx=l.versions.length-1,l.versions.forEach(v=>{v.clean==null&&(v.clean=!0)});let p=()=>l.versions[l.idx],y=e?e.id:"",M=!e||i||!!J().done.v8||e.id==="v8"||Yo(e)==="game";try{let v=await V.get("kv","quest:"+u);v&&Array.isArray(v.v)&&(l.quest=v.v)}catch{}let q=s("div",{class:"ws"+(n?" game":"")}),A=s("div",{class:"ws-goal"}),E=s("div",{class:"preview-box"+(n?" game":"")}),m=S("\u25A0 Stop",dt,"pv-btn run-btn",{title:"Stop the app"}),C=S("\u2922",()=>Wr(),"pv-btn pv-big",{title:"Play big","aria-label":"Play big"}),T=s("div",{class:"tt-strip",hidden:!0,"aria-label":"Time travel: your saved versions"}),R=S("\u21B6 Undo",Ir,"small undo-btn",{hidden:!0,title:"Go back one version"}),O=s("div",{class:"err-card",hidden:!0,role:"alert"}),g=s("div",{class:"coach-host"}),f=s("textarea",{class:"prompt-box",rows:3,maxlength:600,placeholder:"Your song: ONE change. Say what it is, how it looks, what it does. (Press \u{1F3A4} or Fn twice to speak it.)","aria-label":"Your song for the AI"}),b=s("div",{class:"reply-host"}),k=s("div",{class:"code-panel",hidden:!0}),w=s("div",{class:"checks-host"}),x=s("div",{class:"busy",hidden:!0},s("div",{class:"notes"},s("span",null,"\u266A"),s("span",null,"\u266B"),s("span",null,"\u266A"),s("span",null,"\u266C")),s("p",null,"Playing your song for the AI...")),L=S("\u{1F3B5} Play song",ts,"primary big play-btn"),I=S("</> Code",()=>Rn(),"ghost code-btn",{"aria-expanded":"false"}),G=s("div",{class:"quest-box",hidden:!0}),Y=S("\u{1F4DC} Quest Log",()=>{G.hidden=!G.hidden,Y.setAttribute("aria-expanded",String(!G.hidden)),G.hidden||ua()},"ghost small quest-btn",{"aria-expanded":"false"}),Q="read",K=Le(E,{onError:(v,B)=>Bn(v,B),onInteract:()=>{l.interacted=!0},onLoop:()=>Bn("This loop ran too long, so Code Quest stopped it.",0),onRunaway:v=>{se(!1),p().clean=!1,kr(v)},onBlocked:()=>ae("Links to other websites are turned off in Code Quest."),onSave:(v,B)=>Sa(u,v,B),onLoad:v=>Aa(u,v)});function se(v){m.textContent=v?"\u25A0 Stop":"\u25B6 Try it",m.title=v?"Stop the app":"Run the app"}function dt(){K.running?(K.stop(),se(!1)):Ao()}function Jt(){let v=qe();L.textContent=v?"\u{1F3B5} Play song \xB7 "+ho()+" left":"\u{1F3B5} Play song"}function qe(){return fo()}function Ge(){return!Yt()||X().aiOn===!1?"":co()?"Today\u2019s AI songs are used up (they refill tomorrow).":navigator.onLine===!1?"You\u2019re offline, so the AI can\u2019t hear your song.":""}function Oe(){return o?o[l.stepIdx]:null}function es(){let v=Oe();return v?v.suggest:e&&e.suggest||""}function So(){D(A);let v=Oe();A.append(s("div",{class:"goal-main"},s("span",{class:"goal-tag"},"Goal"),s("span",null,v?v.goal:e?e.challenge:t.goal||"Build anything you like, one change at a time!"))),o&&A.appendChild(s("div",{class:"step-pills"},o.map((j,N)=>s("span",{class:"pill"+(N<l.stepIdx?" done":N===l.stepIdx?" now":"")},"Step "+(N+1))))),h&&A.appendChild(s("div",{class:"limit"},"\u{1F3AF} Beat it in "+h+" songs for a bonus heart \u2022 "+l.builds+" played")),a.oneChange&&A.appendChild(s("div",{class:"limit"},"Rule: one change per song (extras go to your Quest Log)"));let B=e&&e.game&&(J().plans||{})[e.unit];B&&A.appendChild(s("div",{class:"plan-line"},s("b",null,"Your plan: "),["You: "+B.you,"Win: "+B.win,"Baddie: "+B.baddie].filter(j=>!/: $/.test(j)).join(" \u2022 ")))}function ha(){V.put("kv",{k:"quest:"+u,v:l.quest}).catch(()=>{}),Y.textContent="\u{1F4DC} Quest Log"+(l.quest.filter(v=>!v.done).length?" ("+l.quest.filter(v=>!v.done).length+")":"")}function Dn(v,B){v.forEach(j=>l.quest.push({t:j.replace(/[,;]+$/,""),done:!1,from:B||"you"})),ha()}function ua(){D(G);let v=es(),B=v&&!i&&(c==="sprout"||c==="hero"||l.builds+l.hintsUsed>=2||l.failedAt);G.appendChild(s("div",{class:"song-title"},"\u{1F4DC} Quest Log: one change at a time")),B&&G.appendChild(S("\u2728 Navi\u2019s idea: \u201C"+v+"\u201D",()=>{f.value=v,l.hintsUsed++,G.hidden=!0,f.focus()},"chip try"));let j=l.quest.filter(H=>!H.done);j.length?G.appendChild(s("ol",{class:"quest-list"},j.map(H=>s("li",null,S(H.t,()=>{f.value=H.t,H.done=!0,ha(),G.hidden=!0,f.focus()},"quest-item",{title:"Use this as my next song"}),S("\u2715",()=>{H.done=!0,ha(),ua()},"tiny ghost",{"aria-label":"Remove"}))))):B||G.appendChild(s("p",{class:"muted small"},"No steps yet. Type a big idea below and Navi will split it into small songs.")),G.appendChild(s("div",{class:"chips song-patterns"},s("span",{class:"muted small"},"Song patterns:"),S("When __, do __",()=>{f.value="When I ___, make ___ happen.",f.focus()},"chip"),S("Debugging song",()=>{f.value="I did ___. I expected ___. I got ___. Please fix it.",f.focus()},"chip")));let N=s("input",{class:"inp",placeholder:"Big idea, e.g. a dungeon with a boss and treasure",maxlength:140,"aria-label":"Big idea"});G.append(N,S("Break it into steps",async H=>{let Z=N.value.trim();if(!Z){N.focus();return}let ne=rt(Z),le=[];if(qe()){H.target.disabled=!0,H.target.textContent="Navi is planning...";try{le=await pi(ne.text)}catch{le=[]}}le.length||(le=Pa(ne.text).length>1?Pa(ne.text):(n?["Add the hero and make it move with the arrow keys","Add walls the hero can\u2019t walk through","Add rupees to collect and a score","Add one enemy that moves back and forth","Give the hero 3 hearts; touching the enemy costs one","Add a door to a second room","Add a boss in the last room","Show a victory screen"]:["Show a title and one big button","When I click the button, show a message","Add a score that goes up","Add a color change when the score reaches 10","Add a reset button"]).map(ye=>ye+(Z.length<40?" ("+Z+")":""))),Dn(le.slice(0,8),"navi"),$("questlog",{lessonId:y,projectId:u,idea:ne.text,steps:le.length}),ua()},"small"))}function Ao(){O.hidden=!0,l.lastError=null,K.run(p().code,{game:n}),se(!0);let v=p();setTimeout(()=>{p()===v&&!l.lastError&&K.running&&(v.clean=!0)},2500)}function Wn(){for(let v=l.idx-1;v>=0;v--)if(l.versions[v].clean!==!1)return v;return 0}function kr(v){D(O),O.append(s("div",{class:"err-head"},s("span",{class:"err-icon"},"!"),s("b",null,v==="flood"?"Too many timers!":"Your code ran forever")),s("p",{class:"plain"},v==="flood"?"The app started hundreds of timers, so Code Quest stopped it and made a fresh safe box.":"Something kept going and never stopped (a loop or a function calling itself). Code Quest stopped it and made a fresh safe box."),s("div",{class:"row"},l.idx>0?S("\u21B6 Back to the last version that worked",()=>fa(Wn()),"small primary"):null,S("\u{1F3B6} Make a debugging song",()=>Pn("it ran forever"),"small"))),O.hidden=!1,l.needWhy=l.builds>0,_("soft")}function Pn(v){f.value="I did: "+(l.interacted?"tried my app":"pressed Try it")+". I expected: "+(Oe()?Oe().goal.toLowerCase():"it to work")+". I got: "+v+". Please fix it.",f.focus(),D(g),g.appendChild(te("That\u2019s a debugging song: I did __, I expected __, I got __. Change the words so they match what YOU saw, then play it."))}function Bn(v,B){if(l.lastError&&l.lastError.msg===v)return;let j=La(v);l.lastError={msg:v,line:B},l.errorUnread=!0,l.failedAt=Date.now(),p().clean=!1,l.builds>0&&(l.needWhy=!0),D(O);let N=qe()?S("Ask Navi to explain more",async H=>{H.target.disabled=!0,H.target.textContent="Navi is thinking...";try{let Z=await Ws({code:p().code,error:v});O.appendChild(s("p",{class:"ai-explain"},Z))}catch(Z){O.appendChild(s("p",null,Z.message))}H.target.remove()},"tiny ghost"):null;O.append(s("div",{class:"err-head"},s("span",{class:"err-icon"},"!"),s("b",null,j.title),B?s("span",{class:"err-line"},"line "+B):null),s("p",{class:"plain"},"\u{1F9DA} "+j.text),s("p",{class:"raw"},"Computer words: "+v),s("div",{class:"row"},l.idx>0?S("\u21B6 Undo to the last good version",()=>fa(Wn()),"small"):null,S("\u{1F3B6} Put it in a debugging song",()=>{l.errorUnread=!1,l.readError=!0,Pn('an error: "'+v.slice(0,80)+'"'),et()},"small"),S("Got it",H=>{l.errorUnread=!1,l.readError=!0,H.target.remove(),et()},"small ghost")),N),O.hidden=!1,_("soft")}function Rn(v){let B=v??k.hidden;k.hidden=!B,I.setAttribute("aria-expanded",String(B)),I.classList.toggle("on",B),B&&To()}function Nn(){return l.idx>0?l.versions[l.idx-1].code:null}function To(){D(k);let v=s("div",{class:"code-tabs",role:"tablist"},[["read","\u{1F441} Read"],["explain","\u2753 Explain"],["try","\u270E Try it yourself"]].map(([B,j])=>S(j,()=>{Q=B,To()},"tab"+(Q===B?" on":""),{role:"tab"})));if(k.appendChild(v),Q==="read"){let B=(e&&e.tour||[]).concat(p().notes||[]);k.appendChild(zs(p().code,Nn(),B,{changesFirst:ls()})),n&&k.appendChild(s("p",{class:"muted small"},"This game uses the Quest Engine (the Q. commands). It is built into Code Quest, so the game code stays short and easy to read."))}else Q==="explain"?vr():xr()}async function vr(){let v=s("div",{class:"explain-host"});k.appendChild(v);let B=p(),j=B.explain||B.claim||e&&e.explain;if(!B.explain&&qe()&&!B.claim){v.appendChild(te("Let me look at the code..."));try{j=await Ws({code:B.code,error:l.lastError&&l.lastError.msg}),B.explain=j}catch(N){j=j||N.message}D(v)}j||(j=(B.notes&&B.notes.length?B.notes.map(N=>N[1]).join(" "):"")||(e&&e.tour&&e.tour.length?e.tour.map(N=>N[1]).join(" "):"This code has three parts: HTML makes the things on the page, CSS (in <style>) makes them look nice, and JavaScript (in <script>) makes them do things.")),$("explain",{lessonId:y,projectId:u}),v.appendChild(te(j))}function xr(){let v=p().code,B=v.split(`
`),j=Nn(),N=[];j!=null&&(N=po(j,v).filter(de=>de.t==="add").map(de=>de.n-1)),!N.length&&e&&e.tour&&B.forEach((de,Ee)=>{e.tour.some(([ue])=>de.includes(ue))&&N.push(Ee)});let H=/(['"])((?:\\.|(?!\1).){1,40})\1|#[0-9a-fA-F]{3,6}\b|\b\d+(?:\.\d+)?\b/g,Z=[];for(let de of N){let Ee=B[de]||"";if(/^\s*\/\//.test(Ee)||/getElementById|querySelector|addEventListener\('|Q\.sprite\('|Q\.sound\('|Q\.music\(|classList/.test(Ee)&&!/textContent|Q\.text/.test(Ee))continue;let ue;for(H.lastIndex=0;(ue=H.exec(Ee))&&Z.length<4;){let ze=ue[2]!=null?ue[2]:ue[0];Z.push({n:de,start:ue.index+(ue[2]!=null?1:0),len:ze.length,val:ze,kind:ue[2]!=null?"text":/^#/.test(ze)?"color":"number"})}if(Z.length>=4)break}let ne=s("div",{class:"try-host"});if(k.appendChild(ne),!Z.length){ne.appendChild(te("Build something first. Then you can try changing a tiny value yourself here (it\u2019s optional!)."));return}ne.appendChild(te("Optional: change ONE tiny value yourself and watch your app change. Words, numbers or colors."));let le=Z.map(de=>de.val),ye=null,ge=null,yt=()=>{let de=B.slice(),Ee={};Z.forEach((ue,ze)=>{(Ee[ue.n]=Ee[ue.n]||[]).push([ue,le[ze]])});for(let[ue,ze]of Object.entries(Ee)){let ht=de[ue];ze.sort((Mo,rs)=>rs[0].start-Mo[0].start).forEach(([Mo,rs])=>{ht=ht.slice(0,Mo.start)+String(rs).replace(/['"\\\n<>`]/g,"")+ht.slice(Mo.start+Mo.len)}),de[ue]=ht}return de.join(`
`)};Z.forEach((de,Ee)=>{let ue=s("input",{class:"inp try-inp",value:de.val,type:de.kind==="number"?"number":de.kind==="color"?"color":"text",maxlength:40,"aria-label":"Change this value"});ue.addEventListener("input",()=>{le[Ee]=ue.value,clearTimeout(ge),ge=setTimeout(()=>{ye=yt(),O.hidden=!0,l.lastError=null,K.run(ye,{game:n}),se(!0),Eo.disabled=!1},350)});let ze=B[de.n];ne.appendChild(s("div",{class:"try-row"},s("code",{class:"try-line",html:Ra(ze.slice(0,Math.max(0,de.start-(de.kind==="text"?1:0)))+"\u2026")[0]||""}),ue,s("span",{class:"muted small"},"line "+(de.n+1))))});let Eo=S("\u2714 Keep my change",async()=>{ye&&(await as({code:ye,reply:"You changed it yourself. Real coder move!"},"(I changed a value myself)","me"),$("microedit",{lessonId:y,projectId:u}))},"primary small");Eo.disabled=!0,ne.appendChild(s("div",{class:"row"},Eo,S("Undo my change",()=>{ye=null,Ao(),To()},"ghost small")))}function Sr(v){let B=v.find(j=>!l.askedFor.includes(j))||v[0];return l.askedFor+=","+B,Ps[B]||"Can you say exactly what should change?"}function Ar(v,B){D(g),g.appendChild(te(v,s("div",{class:"row"},S("\u270E Improve my song",()=>{D(g),g.appendChild(te(v)),f.focus()},"ghost small"),S("Send as is",()=>{D(g),pa(f.value.trim()||B,!0)},"primary small")))),_("fairy")}function Tr(){D(g);let v=s("input",{class:"inp",placeholder:"A few words...",maxlength:100,"aria-label":"Why do you think?"}),B=["My song was too vague","Something broke","The AI did something else","I\u2019m not sure yet"],j="",N=s("div",{class:"chips"},B.map(H=>S(H,Z=>{j=H,N.querySelectorAll(".chip").forEach(ne=>ne.classList.remove("on")),Z.target.classList.add("on")},"chip")));g.appendChild(te("That was a surprise! Quick Why?: what do you think happened?",s("div",null,N,v,S("Tell Navi",()=>{let H=v.value.trim();if(!j&&H.split(/\s+/).filter(Boolean).length<2){v.focus();return}$("reflection",{lessonId:y,projectId:u,q:"What happened? (after a surprise)",chip:j,text:H,good:!0,kind:"surprise"}),l.needWhy=!1,D(g),_("ok"),g.appendChild(te("Good thinking! Now play your next song."))},"primary small")))),_("fairy")}async function ts(){if(l.busy)return;let v=f.value.trim(),B=Oe();if(l.waitUndo){D(g),g.appendChild(te("First go back to the version that worked: tap \u201C\u21B6 Undo\u201D.")),R.classList.add("pulse");return}if(l.waitSpot){ss();return}if(!v){D(g),g.appendChild(te("Write your song first! Tell the AI one change.")),f.focus();return}let j=rt(v);if(j.found.length){f.value=v=j.text,$("privacy",{lessonId:y,projectId:u,found:j.found}),D(g),g.appendChild(te("Let\u2019s keep real names out of songs. I swapped personal info for "+j.found.map(ge=>"["+ge+"]").join(", ")+". Press Play song again when you\u2019re ready!"));return}if(l.needWhy){Tr();return}let N=Ge();if(N&&!l.practiceOK){D(g),g.appendChild(te(N+" Want to use practice mode for now? Navi\u2019s helper only knows the lesson songs.",S("Use practice mode",()=>{l.practiceOK=!0,D(g),ts()},"small")));return}if(a.readError&&l.errorUnread){D(g),g.appendChild(te("Boss rule: read the error first! It\u2019s in the orange card under your app.")),Lt("didnt_read_error",y);return}if((i||!e||a.oneChange)&&!(B&&B.allowMessy)&&!Bs(v)){let ge=Pa(v);if(ge.length>1)Dn(ge.slice(1),"you"),Lt("too_many_changes",y,v),f.value=v=ge[0],D(g),g.appendChild(te("That\u2019s "+ge.length+" changes! I\u2019ll play the first one now and saved the others in your \u{1F4DC} Quest Log."));else if(a.oneChange){D(g),g.appendChild(te("Boss rule: just ONE change per song! Which one first?")),Lt("too_many_changes",y,v);return}}h&&l.builds===h&&!l.hintShown&&(l.hintShown=!0,Cr()),l.builds>0&&!l.interacted&&!l.untestedLogged&&(l.untestedLogged=!0,Lt("didnt_test",y,"played a new song without trying the last version"));let H=[],Z=!1,ne="",le=qe()&&!l.practiceOK;if(e&&!i){let ge=Ts(v,e.id,l.stepIdx);H=ge.missing,ge.ok&&le===!1&&(Z=!1)}else if(Z=!fi(v).ok,le&&(Z||v.split(/\s+/).length<8)){L.disabled=!0;try{let yt=await ui({prompt:v,lesson:e});yt.ok?Z=!1:(H=yt.missing||[],ne=yt.question,Z=!0)}catch{}L.disabled=!1}let ye=Z||(c==="master"?H.length>=2:H.length>=1);if($("coach",{lessonId:y,projectId:u,prompt:v,question:ye?ne||(H.length?Ps[H[0]]:"vague"):"clear",issues:H.length||Z?["vague"]:[],source:le?"ai":"navi"}),ye){Lt("vague_prompt",y,v),Ar(ne||(H.length?Sr(H):"Can you say exactly what should change? Use real words, colors or numbers."),v);return}D(g),g.appendChild(te("Clear song! \u2728")),pa(v,!1)}function Cr(){$("bossHint",{lessonId:y});let v=es();D(g),g.appendChild(te("You\u2019ve used the target songs, so no bonus heart this time, but heroes keep going! Free hint: "+(v?"\u201C"+v+"\u201D":"say exactly what should change, one thing at a time."),v?S("Use the hint",()=>{f.value=v,D(g)},"small"):null))}function os(){let v=Oe(),B=v?v.mock:e&&e.mock;return B?{code:Je[B.code],reply:B.reply,key:B.code}:null}function Er(v,B){let j=B.match(/["“]([^"”]{1,60})["”]/);if(j&&e&&e.slot&&v.includes(e.slot)&&(v=v.split(e.slot).join(j[1].replace(/[<>\\'`]/g,""))),e&&e.colorSlot){let N=Object.keys(ki).find(H=>new RegExp("\\b"+H+"\\b","i").test(B));N&&v.includes(e.colorSlot)&&(v=v.split(e.colorSlot).join(ki[N]))}return v}function Mr(v){if(e&&e.id==="v6"){let B=v.match(/["“]([^"”]{1,60})["”]/),j=B?B[1].replace(/[<>\\'`]/g,""):"Hello!";return p().code.replace("<h1>My First App</h1>",`<h1>My First App</h1>
  <p style="color: #ffe066; font-size: 22px;">`+j+" (I guessed: shown right away, at the top)</p>")}return n?si(p().code):Oa(p().code)}function Co(v){l.busy=v,x.hidden=!v,L.disabled=v,v||Jt()}async function pa(v,B,j){if(l.busy)return;l.errorUnread&&Lt("didnt_read_error",y),Co(!0),_("song");let N=qe()&&!l.practiceOK,H=null,Z=N?"ai":"mock",ne=!1;try{if(N)H=await Wa({code:p().code,prompt:v,lesson:e,isGame:n,strong:j}),l.lastPrompt=v,l.lastModelStrong=!!j;else{await new Promise(ge=>setTimeout(ge,800));let le=Oe();if(i||!os()){Co(!1),D(g),g.appendChild(te(i?"Free builds use the real AI, so they need a grown-up\u2019s AI key (Parent corner). For now, try a scripted remix below: each one changes one thing!":"Practice mode only knows Navi\u2019s songs. Try a magic change, or ask a grown-up to add an AI key in the Parent corner.")),ga.classList.add("pulse-soft");return}let ye=Ts(v,e.id,l.stepIdx);if(!ye.ok&&!(le&&le.allowMessy))ne=!0,H={code:Mr(v),reply:"I wasn\u2019t sure what you meant, so I guessed!"},l.lastMissing=ye.missing;else{let ge=os(),yt=t.startKey||e&&e.start,Eo=l.stepIdx>0&&o?Je[o[l.stepIdx-1].mock.code]:Je[yt],de=p().code;if(p().source==="guess"){for(let ht=l.idx;ht>=0;ht--)if(l.versions[ht].source!=="guess"){de=l.versions[ht].code;break}}let Ee=Si(de,Eo,ge.code),ue=v.match(/["\u201C]([^"\u201D]{1,60})["\u201D]/),ze=ue&&e.slot?ge.reply.split(e.slot).join(ue[1]):ge.reply;H={code:Er(Ee.code,v),reply:ze+(Ee.exact?"":" (Navi\u2019s helper rebuilt it from the lesson\u2019s version.)")}}}}catch(le){Co(!1);let ye=os();D(g),g.appendChild(te(le.message,ye&&!i?S("Use practice mode for this song",()=>{l.practiceOK=!0,D(g),pa(v,B)},"small"):null));return}await as(H,v,Z,ne)}async function as(v,B,j,N){let H=Oe(),Z=await to(u,{code:v.code,prompt:B,reply:v.reply,source:N?"guess":j}),ne={n:Z.n,code:v.code,prompt:B,reply:v.reply,source:N?"guess":j,label:N?"the AI\u2019s guess":Lr(B),notes:v.notes||[],clean:!0,claim:H&&H.spot&&H.spot.openCode?v.reply:null};l.versions.push(ne),l.idx=l.versions.length-1,l.builds++,l.interacted=!1,l.errorUnread=!1,l.lastError=null,l.untestedLogged=!1,l.askedFor="",$("prompt",{lessonId:y,projectId:u,prompt:B,source:N?"guess":j,version:Z.n,issues:[]});let le=X();if(le.buildsSinceBackup=(le.buildsSinceBackup||0)+1,ce(le),Co(!1),_(N?"soft":"ok"),f.value="",D(b),b.appendChild(s("div",{class:"ai-reply"+(N?" guessed":"")},s("img",{src:U("item.ocarina"),alt:"",class:"reply-icon"}),s("div",null,s("b",null,j==="mock"?"Navi\u2019s helper (practice mode): ":j==="me"?"You: ":j==="template"?"Remix: ":"Your AI helper: "),v.reply))),Ao(),k.hidden||(Q="read",To()),R.hidden=!1,is(),D(g),N){l.needWhy=!0;let ye=(l.lastMissing||[]).map(ge=>ni[ge]).join(" and ");g.appendChild(te("See? It guessed. Try being specific."+(ye?" Your song didn\u2019t say "+ye+".":""),S("\u270E Try a clearer song",()=>{D(g),f.focus()},"small")))}else H&&H.requireUndo?(l.waitUndo=!0,g.appendChild(te("Uh oh... the button stopped working! Too many changes at once makes bugs hard to find. Tap \u21B6 Undo to go back.")),R.classList.add("pulse")):H&&H.spot?(l.waitSpot=!0,setTimeout(ss,700)):((j==="mock"||j==="ai")&&g.appendChild(te("Clear song! \u2728 Now try it in your app.")),ns());So(),t.onBuilt&&t.onBuilt(l),et(!0)}function Lr(v){return e&&wi[e.id]&&!o?wi[e.id]:bi(v)}function ss(){let v=Oe()&&Oe().spot;if(!v){l.waitSpot=!1;return}D(g),v.openCode&&Rn(!0),g.appendChild(te(v.q,s("div",{class:"row"},S(v.yes,()=>{D(g),g.appendChild(te(v.hintYes||"Look again carefully.",S("Check again",ss,"small"))),_("soft")},"ghost small"),S(v.no,()=>{l.waitSpot=!1,l.flags.spotted=!0,l.needWhy=!1,$("spotted",{lessonId:y}),D(g),_("ok"),g.appendChild(te(v.win)),ns(!0),So(),et(!0)},"primary small"))))}function ns(v){o&&(l.stepIdx++,!v&&l.stepIdx<o.length&&(D(g),g.appendChild(te("Nice! Next: "+o[l.stepIdx].goal))),So())}function fa(v){l.busy||v===l.idx||(l.idx=v,l.undone=!0,l.needWhy=!1,R.classList.remove("pulse"),$("undo",{lessonId:y,projectId:u,to:p().n}),_("click"),Ao(),k.hidden||To(),D(b),b.appendChild(s("div",{class:"ai-reply"},s("b",null,"Back to version "+p().n+".")," Every version is still saved.")),l.waitUndo&&(l.waitUndo=!1,D(g),g.appendChild(te("Phew! The button works again. Now make just ONE change.")),ns(!0),So()),is(),et(!0))}function Ir(){if(l.idx<=0){ae("This is the very first version.");return}fa(l.idx-1)}function is(){if(D(T),!M||l.versions.length<2){T.hidden=!0;return}T.hidden=!1,T.appendChild(s("span",{class:"tt-title"},"\u23F3 Time travel")),l.versions.forEach((v,B)=>{let j=l.versions[B+1],N=B===0?j&&j.label?"before "+j.label:"the start":v.source==="guess"?"the AI\u2019s guess":"after "+(v.label||bi(v.prompt)||"a change");T.appendChild(S(s("span",{class:"tt-inner"},s("span",{class:"tt-thumb src-"+(v.source||"start")},n?"\u{1F3AE}":"\u{1F4F1}",s("b",null,String(v.n||B+1))),s("span",{class:"tt-label"},N)),()=>fa(B),"tt-card"+(B===l.idx?" cur":""),{title:"Go to version "+(v.n||B+1)+": "+N}))}),setTimeout(()=>{let v=T.querySelector(".tt-card.cur");v&&v.scrollIntoView&&v.scrollIntoView({block:"nearest",inline:"nearest"})},30)}let He=[];function qr(){let v=e&&e.checks?e.checks.slice():[];return e&&e.kind==="build"&&v.push({t:e.breakIt||(n?"Try to break it: walk into walls and enemies, press keys fast. Does the old stuff still work?":"Try to break it: click everything 10 times fast. Still OK?"),breakIt:!0}),v}async function et(v){if(!e||!e.checks)return;if(l.builds<1&&!l.flags.preChecked){D(w);return}if(o&&l.stepIdx<o.length){D(w);return}let B=p().code,j=qr();if(!He.length||v){He=j.map((H,Z)=>({c:H,status:H.auto?"run":He[Z]&&He[Z].status==="ok"?"ok":"todo"})),ma(),await Promise.all(He.map(async H=>{let Z=H.c.auto;if(!Z)return;let ne=!1;if(Z.code)try{ne=new RegExp(Z.code,"i").test(B)}catch{ne=!1}else Z.run?ne=await Ze(B,Z):Z.undo?ne=l.undone:Z.readError?ne=l.readError:Z.builds?ne=l.builds>=Z.builds:Z.shared?ne=!!l.flags.shared:Z.tests?ne=!!l.flags.tests:Z.order?ne=!!l.flags.order:Z.spotted?ne=!!l.flags.spotted:ne=!!l.flags[Object.keys(Z)[0]];H.status=ne?"pass":"fail"}));let N=p();if(N.source==="ai"&&!l.lastModelStrong&&!l.escalated&&l.lastPrompt&&He.some(H=>H.status==="fail"&&H.c.auto&&(H.c.auto.run||H.c.auto.code))&&qe()){l.escalated=!0,D(g),g.appendChild(te("The quick AI missed a spot. Asking the stronger AI to try your song (uses 1 more song)...")),l.idx=Math.max(0,l.idx-1),pa(l.lastPrompt,!1,!0);return}He.some(H=>H.status==="fail")&&N.source!=="guess"&&l.builds>0&&(l.needWhy=!0)}else He.forEach(N=>{let H=N.c.auto;H&&(H.undo&&l.undone&&(N.status="pass"),H.readError&&l.readError&&(N.status="pass"),H.shared&&l.flags.shared&&(N.status="pass"),H.tests&&l.flags.tests&&(N.status="pass"),H.spotted&&l.flags.spotted&&(N.status="pass"))});ma()}function ma(){D(w);let v=He.filter(N=>!(N.status==="pass"||N.status==="ok")).length,B=v===0,j=s("ul",{class:"checklist"},He.map((N,H)=>{let ne=N.status==="pass"||N.status==="ok"?"\u2714":N.status==="run"?"\u2026":N.status==="fail"?"\u25CB":"\u25A1",le=s("li",{class:"ck "+(N.status==="fail"?"left":N.status)+(N.c.breakIt?" break-it":"")},s("span",{class:"ck-icon"},ne),s("span",{class:"ck-t"},N.c.t,N.c.auto?s("span",{class:"ck-auto"},N.status==="fail"?" (not yet)":" (Navi checks)"):null));return!N.c.auto&&N.status!=="ok"&&le.appendChild(S(N.c.breakIt?"I tried! \u2714":"I tested it \u2714",()=>Or(H),"tiny")),N.status==="fail"&&N.c.auto&&(N.c.auto.run||N.c.auto.code)&&le.appendChild(S("It works for me",()=>{if(!l.interacted){Gn();return}N.status="ok",$("override",{lessonId:y,check:N.c.t}),ma()},"tiny ghost")),le}));if(w.append(s("h3",{class:"ck-title"},B?"\u2705 Success checklist":"\u2705 Success checklist \u2022 "+v+" thing"+(v>1?"s":"")+" left"),j),He.some(N=>N.status==="fail")&&w.appendChild(te(p().source==="guess"?"The AI guessed, so it\u2019s not there yet. Play a clearer song, or Undo.":"Almost! "+v+" thing"+(v>1?"s":"")+" left. Read the goal again, play a clearer song, or Undo. You\u2019ve got this!")),e.testPick&&!l.flags.tests&&w.appendChild(js(e.testPick,()=>{l.flags.tests=!0,et()})),e.share&&!l.flags.shared&&w.appendChild(s("div",{class:"row"},S("\u2B07 Download my game",Qr,"small"),S("\u2605 Add to my gallery",Dr,"small"))),B){if(h&&l.builds<=h&&!l.flags.bonus){l.flags.bonus=!0;let N=J();N.heartContainers=(N.heartContainers||0)+1,fe(N),ae("Target beaten! Bonus heart container \u2764"),$("bonus",{lessonId:y})}w.appendChild(S("All checked! Next: Why did it work? \u2192",()=>t.onChecksPassed&&t.onChecksPassed(l),"primary big")),_("ok")}}function Gn(){D(g),g.appendChild(te("Test it first! Click, tap or press keys in your app, then tick.")),Lt("didnt_test",y)}function Or(v){if(!l.interacted){Gn();return}He[v].status="ok",_("click"),ma()}async function Qr(){Ye((t.name||"my-game").replace(/[^\w-]+/g,"-").toLowerCase()+".html",Tt(p().code,t.name),"text/html"),l.flags.shared=!0,$("export",{projectId:u}),ae("Downloaded! Open the file to play it anywhere."),et()}async function Dr(){let v=await V.get("projects",u);v&&(v.inGallery=!0,await V.put("projects",v)),l.flags.shared=!0,ae("Added to your gallery \u2605"),et()}let ga=s("div",{class:"magic"});t.magic&&t.magic.length&&(!qe()||i||!e)&&ga.append(s("div",{class:"muted small"},i?"Scripted remixes (no key needed):":"Magic changes (work without a key):"),s("div",{class:"chips"},t.magic.map(v=>S("\u2728 "+v[0],()=>{if(l.busy)return;let B=Ll(p().code,v);if(!B){ae("That remix doesn\u2019t fit this version. Undo to try it.");return}Co(!0),ga.classList.remove("pulse-soft"),setTimeout(()=>as({code:B,reply:"Remix: "+v[0]+"."},v[0],"template"),600)},"chip magic-chip"))));function Wr(){let v=s("div",{class:"big-host"}),B=Le(v,{onSave:(j,N)=>Sa(u,j,N),onLoad:j=>Aa(u,j),onInteract:()=>{l.interacted=!0}});ke({title:t.name||"Play",cls:"big-modal",body:v,actions:[{label:"Close"}],onClose:()=>B.destroy()}),setTimeout(()=>B.run(p().code,{game:n}),50)}E.append(s("div",{class:"pv-bar"},m),C);let Pr=s("div",{class:"ws-left"},E,s("div",{class:"row under-preview"},R),T,O),Br=s("div",{class:"ws-right"},g,x,s("label",{class:"prompt-label"},"\u{1F3B5} Your song for the AI"),f,s("div",{class:"row play-row"},L,Y,I),G,ga,b,k);if(q.append(A,s("div",{class:"ws-cols"},Pr,Br),w),t.prefill&&(f.value=t.prefill),f.addEventListener("keydown",v=>{v.key==="Enter"&&(v.metaKey||v.ctrlKey)&&ts()}),c==="sprout"&&es()&&!i&&(G.hidden=!1,ua()),ha(),So(),is(),Jt(),l.versions.length>1&&(R.hidden=!1),setTimeout(Ao,30),e&&!t.quietMode){let v=Ge();i&&!qe()?g.appendChild(te("Free build! The real AI follows any song you play, so it needs a grown-up\u2019s AI key. Without one, try the scripted remixes below.")):v?g.appendChild(te(v+" You can use practice mode when you play your song.")):!qe()&&!i&&g.appendChild(te("Practice mode: Navi\u2019s helper only builds the right thing if your song is specific. Vague songs make it guess!")),t.bridgeWords&&g.appendChild(te("Remember your words for Link: \u201C"+t.bridgeWords+"\u201D? That was your first prompt! Now play a song for the AI the same way: exact and clear."))}return l.builds===0&&t.flags&&t.flags.preChecked&&et(),{el:q,st:l,destroy:()=>K.destroy(),refreshChecks:et,cur:p}}var vi={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8};function Vs(t){let e=String(t||"").toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(Boolean),o=c=>/^\d+$/.test(c)||vi[c],a=c=>/^\d+$/.test(c)?Number(c):vi[c],n=/^(steps?|times?|squares?|spaces?|blocks?|go|move|walk)$/,i=new Set,r=[];return e.forEach((c,h)=>{if(!/^(right|left|up|down)$/.test(c))return;let l=null;for(let u of[h+1,h+2])if(u<e.length&&o(e[u])&&!i.has(u)&&(u===h+1||n.test(e[h+1]))){l=a(e[u]),i.add(u);break}if(l==null){for(let u of[h-1,h-2])if(u>=0&&o(e[u])&&!i.has(u)&&(u===h-1||n.test(e[h-1]))){l=a(e[u]),i.add(u);break}}for(let u=0;u<Math.min(8,l||1);u++)r.push(c)}),r}async function Ai(t,e,o){let a=Ks(e),n=Yo(e),i={},r=["intro"],c=J(),h=Xe(n).find(k=>k.unit===e.unit)===e;e.game&&h&&!(c.plans||{})[e.unit]&&r.push("plan"),e.kind==="puzzle"&&r.push("puzzle"),e.words&&r.push("words"),e.kind==="puzzle"&&r.push("check"),e.kind==="cards"&&r.push("cards","demo","check"),e.pick&&r.push("pick"),e.order&&r.push("order"),e.spec&&r.push("spec"),e.builder&&r.push("builder");let l=!!(e.game&&/^t\d+$/.test(e.start||"")&&!e.pickTemplate);e.pickTemplate&&r.push("template"),l&&!c.myGameId&&r.push("name"),e.kind==="build"&&r.push("build"),r.push("why");let u=Pe[e.id];u&&_o[u.idea]&&Et.some(k=>k.topic===_o[u.idea])&&r.push("quick"),r.push("reward");let d=0,p=null,y="",M=Date.now(),q=!1,A=0,E=null;ve(e.boss?"boss":"lesson:"+e.unit);let m=s("div",{class:"lesson-top"}),C=s("div",{class:"lesson-body unit-"+a.id}),T=U("unitbg."+a.id);T&&/^data:image\/(webp|svg)/.test(T)&&(C.style.backgroundImage='linear-gradient(180deg, rgba(8,20,12,.35), rgba(8,20,12,.72) 55%), url("'+T+'")'),D(t).append(m,C);function R(){D(m),m.append(S("\u2190",O,"ghost back-btn",{"aria-label":"Back to the map"}),s("div",{class:"lt-title"},s("div",{class:"lt-unit"},a.name+(e.boss?" \u2022 Boss":"")),s("div",{class:"lt-name"},e.title)),s("div",{class:"dots"},r.slice(0,-1).map((k,w)=>s("span",{class:"dot"+(w<d?" done":w===d?" now":"")}))))}function O(){!q&&A&&Date.now()-A<6e4&&Date.now()-M<10*6e4&&Lt("gave_up_fast",e.id),p&&p.destroy(),o("#/trail/"+n)}o.onLeave=()=>{p&&p.destroy()};function g(){d++,_("click"),b(),window.scrollTo({top:0,behavior:"smooth"})}let f=k=>S(k||"Next \u2192",g,"primary big");async function b(){R(),D(C);let k=r[d];if(k==="intro"){let w=No[e.mentor]||No.navi;C.append(s("div",{class:"intro card-panel"},s("div",{class:"intro-art"},s("img",{class:"portrait big",src:U("char."+e.mentor),alt:w.name}),e.boss?s("img",{class:"portrait boss",src:U("boss."+e.boss),alt:Ia[e.boss]}):null),s("div",{class:"intro-text"},s("div",{class:"mentor-name"},e.boss?Ia[e.boss]+" appears!":w.name+" and "+De().fairy),u?s("div",{class:"big-idea"},s("span",{class:"idea-tag"},"Big idea"),s("b",null,u.name)," \u2014 "+u.line):null,te(e.navi),s("div",{class:"challenge"},s("b",null,"Your challenge: "),e.challenge),e.limits?s("div",{class:"limits"},e.limits.maxPrompts?s("span",{class:"pill"},"Max "+e.limits.maxPrompts+" prompts (then a free hint)"):null,e.limits.oneChange?s("span",{class:"pill"},"One change per prompt"):null,e.limits.readError?s("span",{class:"pill"},"Read errors first"):null):null,S(e.boss?"Face the boss! \u2694":"Let\u2019s go! \u2192",g,"primary big")))),e.boss&&_("boss")}else if(k==="plan"){let w=[["you","What do you do?",["Collect rupees","Find the key","Reach the door"]],["win","How do you win?",["Collect them all","Reach the exit","Beat the boss"]],["baddie","What does the baddie do?",["Flies back and forth","Chases you","Shoots fireballs"]]],x={};C.append(s("div",{class:"card-panel plan-card"},s("h2",null,"\u{1F5FA} Plan your game (1 minute)"),te("Real game makers plan first! Tap a chip or write your own. You\u2019ll see your plan while you build."),...w.map(([L,I,G])=>{let Y=s("input",{class:"inp",placeholder:I,maxlength:60,"aria-label":I});return x[L]=Y,s("div",{class:"plan-field"},s("b",null,I),s("div",{class:"chips"},G.map(Q=>S(Q,()=>{Y.value=Q},"chip"))),Y)}),S("Save my plan \u2192",()=>{let L={you:x.you.value.trim(),win:x.win.value.trim(),baddie:x.baddie.value.trim()};if(!L.you&&!L.win&&!L.baddie){ae("Pick at least one chip!");return}let I=J();I.plans={...I.plans||{},[e.unit]:L},fe(I),$("plan",{lessonId:e.id,steps:[L.you,L.win,L.baddie]}),g()},"primary big")))}else if(k==="words"){let w=["L....",".....","....C",".....","....."],x=s("textarea",{class:"prompt-box",rows:2,placeholder:"e.g. go right 4, then down 2","aria-label":"Your words for Link"}),L=s("div",{class:"words-side"}),I=s("div"),G=S("Turn my words into steps \u2192",()=>{let Y=Vs(x.value);if(D(L),D(I),!Y.length){L.appendChild(te("I couldn\u2019t find any directions. Try words like: right 4, then down 2."));return}L.append(s("div",{class:"words-col"},s("b",null,"Your words"),s("p",{class:"words-quote"},"\u201C"+x.value.trim()+"\u201D")),s("div",{class:"words-arrow"},"\u27A1"),s("div",{class:"words-col"},s("b",null,"Navi\u2019s steps"),s("ol",{class:"words-steps"},Y.map(Q=>s("li",null,{up:"\u2191 Up",down:"\u2193 Down",left:"\u2190 Left",right:"\u2192 Right"}[Q]))))),I.appendChild(Na({mode:"abs",grid:w,prefill:Y,tip:"Press Go to see if your words work!"},()=>{let Q=J();Q.firstWords=x.value.trim().slice(0,120),fe(Q),$("plan",{lessonId:e.id,spec:"words: "+x.value.trim()}),I.appendChild(te("Your WORDS became exact steps. That\u2019s what a prompt is! Your AI helper turns words into code the same way.",f()))},()=>{A=Date.now()}))},"primary");C.append(s("div",{class:"card-panel"},s("div",{class:"challenge"},"Tell Link the way to the chest in WORDS. Navi turns your words into steps."),x,G,L,I))}else if(k==="puzzle"){let w=0,x=s("div"),L=()=>{D(x);let I=e.puzzles[w];x.append(s("div",{class:"muted"},"Puzzle "+(w+1)+" of "+e.puzzles.length),Na(I,G=>{w++,$("puzzle",{lessonId:e.id,steps:G}),w<e.puzzles.length?setTimeout(L,1100):(i.puzzle=!0,x.appendChild(f()))},()=>{A=Date.now()}))};L(),C.append(s("div",{class:"card-panel"},s("div",{class:"challenge"},e.challenge),x))}else if(k==="cards")C.append(s("div",{class:"card-panel"},s("div",{class:"challenge"},e.challenge),Gs(e.cards,()=>{i.cards=!0,C.querySelector(".card-panel").appendChild(f())})));else if(k==="demo"){let w=e.demo;C.append(s("div",{class:"card-panel"},s("h2",null,"Watch what happens with a vague song"),s("div",{class:"demo-chat"},s("div",{class:"me-msg"},"\u201C"+w.prompt+"\u201D"),s("div",{class:"ai-reply"},s("b",null,"AI helper: "),w.reply)),te('See? "Something cool" made the AI guess. Clear songs get what you really want!'),f()))}else if(k==="pick")C.append(s("div",{class:"card-panel"},s("h2",null,"Which song is better?"),Hs(e.pick,()=>{C.querySelector(".card-panel").appendChild(f())})));else if(k==="order")C.append(s("div",{class:"card-panel"},s("h2",null,e.order.free?"Plan your idea":"Put the plan in order"),_s(e.order,w=>{i.order=!0,i.plan=w,$("plan",{lessonId:e.id,steps:w}),C.querySelector(".card-panel").appendChild(f())})));else if(k==="spec")C.append(s("div",{class:"card-panel"},s("h2",null,"Write a mini spec"),Fs(e.spec,w=>{y=w,$("plan",{lessonId:e.id,spec:w}),C.querySelector(".card-panel").appendChild(f())})));else if(k==="builder"){let w=s("div"),{builderWidget:x}=await Promise.resolve().then(()=>(Ys(),yi));w.appendChild(x(L=>{y=L,g()})),C.append(s("div",{class:"card-panel"},s("h2",null,"Build a song with 3 notes"),w))}else if(k==="template"){let w=e.pickTemplate,x=(w==="game"&&J().myGameId?[["\u2B50 My own game (keep building it)","mine"]]:[]).concat([[w==="game"?"Blank game":"Blank app",w==="game"?"t0":"own0"]]).concat(Ct.filter(L=>L.kind===w).map(L=>[L.name,L.code]));C.append(s("div",{class:"card-panel"},s("h2",null,"Pick your starting point"),te("This is a FREE build: your idea, your song. I\u2019m only your coach now. Start blank, or pick a template to change."),s("div",{class:"tpl-grid"},x.map(([L,I])=>S(L,()=>{E=I,g()},"tpl-btn")))))}else if(k==="name"){let w=s("input",{class:"inp big",placeholder:"e.g. Temple of the Brave",maxlength:32,"aria-label":"Your game\u2019s name"});C.append(s("div",{class:"card-panel name-card"},s("h2",null,"\u{1F3AE} Your very own game"),te("In the Game Builder Trail you build ONE game that is all yours. Every lesson adds something new to it: moving, walls, rupees, hearts, enemies, rooms, a boss and a title screen!"),s("b",null,"What\u2019s your game called?"),w,S("Start building \u2192",async()=>{let x=(w.value.trim()||"My Temple Game").replace(/[<>]/g,"").slice(0,32),L=await tt({name:x,kind:"game",template:"temple",code:Je[e.start]}),I=await V.get("projects",L);I&&(I.inGallery=!0,I.mine=!0,await V.put("projects",I));let G=J();G.myGameId=L,fe(G),g()},"primary big"))),setTimeout(()=>w.focus(),50)}else if(k==="build"){let x=(await V.all("projects")).find(Q=>Q.lessonId===e.id),L=E||e.start,I=Je[L];if(E==="mine"||l&&J().myGameId){let Q=J().myGameId,K=Q&&await V.get("projects",Q);if(K){x=K;let se=await ot(Q);I=se.length?se[se.length-1].code:Je[e.start],E==="mine"&&(L="t15")}}x&&E&&E!=="mine"&&x.template!==E&&(x=null),x||(x={id:await tt({name:e.title,kind:e.game?"game":"app",lessonId:e.id,template:L,code:I})});let G=e.magic?e.magic.filter(Q=>typeof Q[1]!="string"||!E||E==="mine"||(Ct.find(K=>K.code===E)||{magic:[]}).magic.some(K=>K[1]===Q[1])||E==="own0"&&Q[1]==="own1"):null,Y=E?(Ct.find(Q=>Q.code===E)||{}).magic||[]:[];p=await Us({lesson:e,projectId:x.id,code:I,steps:e.steps,limits:e.limits,isGame:!!e.game,flags:i,prefill:y,name:e.title,free:!!e.free,magic:(G||[]).concat(Y.filter(Q=>!(G||[]).some(K=>K[1]===Q[1]))),bridgeWords:e.id==="v6"?J().firstWords:"",startKey:L,onChecksPassed:()=>g()}),i.plan&&C.appendChild(s("div",{class:"plan-note"},s("b",null,"Your plan: "),i.plan.map((Q,K)=>K+1+". "+Q).join("  "))),C.appendChild(p.el)}else if(k==="check"){let w=s("ul",{class:"checklist"},e.checks.map(I=>{let G=I.auto&&i[Object.keys(I.auto)[0]],Y=s("li",{class:"ck "+(G?"pass":"todo")},s("span",{class:"ck-icon"},G?"\u2714":"\u25A1"),s("span",{class:"ck-t"},I.t));return G||Y.appendChild(S("Yes \u2714",Q=>{Y.className="ck ok",Y.querySelector(".ck-icon").textContent="\u2714",Q.target.remove(),L()},"tiny")),Y})),x=S("Next: Why? \u2192",g,"primary big");x.disabled=!0;let L=()=>{x.disabled=!!w.querySelector(".ck.todo")};C.append(s("div",{class:"card-panel"},s("h3",{class:"ck-title"},"\u2705 Success checklist"),w,x)),L()}else if(k==="why"){p&&(p.destroy(),p=null);let w=e.why,x=s("input",{class:"inp",placeholder:"In a few words...",maxlength:140,"aria-label":"Your answer"}),L=-1,I=s("div",{class:"card-fb"}),G=s("div",{class:"chips"},w.chips.map((Y,Q)=>S(Y,K=>{L=Q,G.querySelectorAll(".chip").forEach(se=>se.classList.remove("on")),K.target.classList.add("on")},"chip")));C.append(s("div",{class:"card-panel why"},s("img",{class:"navi-float",src:U("char.navi"),alt:""}),s("h2",null,"The Why? question"),s("p",{class:"why-q"},w.q),G,x,I,S("Answer",Y=>{let Q=x.value.trim();if(L<0&&Q.split(/\s+/).filter(Boolean).length<2){I.textContent="Pick an answer or write a few words!",I.className="card-fb meh";return}if(Y.target.disabled)return;Y.target.disabled=!0;let K=L>=0?w.good.includes(L):!0;$("reflection",{lessonId:e.id,q:w.q,chip:L>=0?w.chips[L]:"",text:Q,good:K}),I.textContent=K?"Exactly! You\u2019re thinking like a real coder.":"Good try! Here\u2019s the idea: "+w.chips[w.good[0]]+".",I.className="card-fb "+(K?"good":"meh"),_(K?"ok":"soft"),setTimeout(g,K?900:2200)},"primary big")))}else if(k==="quick"){let w=Et.filter(Q=>Q.topic===_o[u.idea]&&Q.level<=2),x=(w.length?w:Et.filter(Q=>Q.topic===_o[u.idea]))[Math.floor(Math.random()*Math.max(1,w.length))]||Et[0],L=s("div",{class:"quiz-why",hidden:!0}),I=s("div",{class:"card-panel quick-check"}),G=!1,Y=x.options.map((Q,K)=>S(Q,()=>{if(G)return;G=!0;let se=K===x.answer;Y.forEach((dt,Jt)=>{dt.disabled=!0,Jt===x.answer?dt.classList.add("right"):Jt===K&&dt.classList.add("wrong")}),_(se?"rupee":"soft"),$("quiz",{qid:x.id,topic:x.topic,ok:se,quick:!0}),L.hidden=!1,L.append(s("b",null,se?"Yes! ":"Not quite. The answer is \u201C"+x.options[x.answer]+"\u201D. "),x.why),I.appendChild(f("Open the chest \u2192"))},"quiz-opt"));I.append(s("div",{class:"big-idea"},s("span",{class:"idea-tag"},"Quick check"),s("b",null,u.name)),s("div",{class:"quiz-q"},x.q),s("div",{class:"quiz-opts"},Y),L),C.append(I)}else if(k==="reward"){q=!0;let w=J(),x=!w.done[e.id],L=e.boss?20:e.project?10:5,I=[];x&&(w.done[e.id]={at:Date.now()},w.rupees+=L,w.chests=(w.chests||0)+1,e.boss&&(I.push(a.reward),w.items=Array.from(new Set([...w.items||[],a.reward])),w.heartContainers=(w.heartContainers||0)+1,I.push("heartContainer")),e.id==="v5"&&!w.ocarina&&(w.ocarina=!0,I.push("ocarina")),w.skill[n]=Math.max(0,Math.min(100,(w.skill[n]??50)+(A?-3:6))),fe(w),$("complete",{lessonId:e.id,ms:Date.now()-M}));let G=s("img",{class:"chest-img",src:U("item.chest"),alt:"Treasure chest"}),Y=e.boss?U("bossDefeated."+e.boss):null,Q=s("div",{class:"reward-items",hidden:!0},x?s("div",{class:"reward-line"},s("img",{src:U("item.rupee"),alt:""}),"+"+L+" "+De().currency):s("div",{class:"reward-line"},"You already opened this chest. Great practice!"),I.filter(se=>se!=="__real").map(se=>s("div",{class:"reward-line big"},s("img",{src:U("item."+se),alt:""}),se==="ocarina"?"The Fairy Ocarina! Find it in My games.":"You got the "+(Go[se]||se)+"!")),e.capstone?te("Next quest: with a grown-up, try ONE build in a real AI tool (like Claude) using the same kind of song: clear, specific, one change at a time. Then test it!"):null),K=Xe(n).find(se=>!J().done[se.id]);e.capstone&&I.push("__real"),C.append(s("div",{class:"card-panel reward"},s("h2",null,e.boss?Ia[e.boss]+" is defeated!":"Lesson complete!"),Y&&/^data:/.test(Y)?s("img",{class:"defeated-img",src:Y,alt:""}):null,G,Q,s("div",{class:"row"},S("Back to the map",()=>o("#/trail/"+n),"ghost"),K?S("Next: "+K.title+" \u2192",()=>o("#/lesson/"+K.id),"primary big"):null))),setTimeout(()=>{G.src=U("item.chestOpen"),G.classList.add("open"),Q.hidden=!1,_(e.boss?"win":"chest")},500)}}b()}_e();var pn={};ya(pn,{CAP_LINE:()=>sn,DEFAULT_REWARDS:()=>Mi,REWARDS_KEY:()=>_a,SECRETS:()=>ft,TICKETS_KEY:()=>en,TOTAL:()=>Fa,addGenre:()=>cn,approve:()=>Wi,bump:()=>rn,calm:()=>$s,ensureRewards:()=>Qi,foundCount:()=>mo,isFound:()=>nn,ms:()=>$e,offerTicket:()=>qt,readRewards:()=>lt,readTickets:()=>It,rewardsDebug:()=>Dl,secretSpot:()=>Jo,secretsPage:()=>un,setCounter:()=>ln,settle:()=>an,showTicket:()=>hn,state:()=>Te,tapSecret:()=>Xo,ticketFlow:()=>dn,ticketText:()=>Ql,ticketsThisWeek:()=>Di,tokenIcon:()=>Uo,tokenWord:()=>Il,unlock:()=>he,updateTickets:()=>Zo,weekStart:()=>go,writeRewards:()=>on});_e();Ve();it();Fe();_e();Ve();it();function Ut(t,e=""){let o=s("span",{class:"pic "+e});if(t.bgArt){let a=U(t.bgArt);a&&(o.style.backgroundImage='url("'+a+'")')}if(t.css&&(o.style.background=t.css),t.art){let a=U(t.art);a?o.appendChild(s("img",{src:a,alt:""})):t.emoji&&o.appendChild(s("span",{class:"emo"},t.emoji))}else t.emoji&&o.appendChild(s("span",{class:"emo"},t.emoji));return o}var Zs=null;function Ti(t){Zs=t}function be({name:t,q:e,say:o,back:a,gear:n=!0,dots:i,body:r=[],side:c=null,nav:h,wide:l=!1,title:u,tokens:d=!0}){let p=s("div",{class:"kid-top"},a?S("\u2190",a,"kid-back",{"aria-label":"Back"}):s("span",{class:"kid-spacer"}),i?s("div",{class:"kid-dots","aria-label":"Step "+i[0]+" of "+i[1]},Array.from({length:i[1]},(M,q)=>s("span",{class:"kd"+(q<i[0]-1?" done":q===i[0]-1?" now":"")}))):u?s("div",{class:"kid-title"},u):s("span"),s("div",{class:"kid-top-r"},d&&Zs&&h?Zs(h):null,n?S("\u2699",()=>h&&h.gear&&h.gear(),"kid-gear",{"aria-label":"Settings"}):s("span",{class:"kid-spacer"}))),y=s("div",{class:"kid-col"},e?s("h1",{class:"kid-q"},e):null,o?s("div",{class:"kid-navi"},s("img",{src:U("char.navi"),alt:De().fairy}),s("p",{class:"kid-say"},o)):null,...[].concat(r));return s("div",{class:"kid"+(l?" wide":"")+(c?" has-side":""),"data-kid":t},p,s("div",{class:"kid-main"},y,c))}function Me(t,e,o,{multi:a=0,label:n="Choices",cls:i=""}={}){let r=new Set([].concat(e||[])),c=s("div",{class:"choices "+i,role:a?"group":"radiogroup","aria-label":n}),h=()=>{D(c);for(let l of t){let u=r.has(l.id);c.appendChild(S(s("span",{class:"choice-in"},Ut(l),s("span",{class:"choice-label"},l.label),l.sub?s("span",{class:"choice-sub"},l.sub):null),()=>{a?u?r.delete(l.id):(r.size>=a&&r.delete([...r][0]),r.add(l.id)):(r.clear(),r.add(l.id)),_("click"),h(),o(a?[...r]:l.id,l)},"choice"+(u?" on":""),{role:a?"checkbox":"radio","aria-checked":String(u),"data-id":l.id}))}};return h(),c}function ie(t,e,o="",a={}){return S(t,e,"kid-btn "+o,a)}var _a="familyApps.rewards.v1",en="familyApps.tickets.v1",Js="code";var Ei="secrets.v1",Mi=[{id:"youtube",emoji:"\u{1F4FA}",text:"15 minutes of YouTube"},{id:"switch",emoji:"\u{1F3AE}",text:"20 minutes of Nintendo Switch"},{id:"pet",emoji:"\u{1F43E}",text:"Play time with our pet"},{id:"treat",emoji:"\u{1F366}",text:"Pick a special treat"},{id:"game",emoji:"\u{1F3B2}",text:"Family game pick"}],ft=[{id:"deku_nut",kind:"find",name:"Deku nut",hint:"Something small rolled under the idea cards."},{id:"navi_tap",kind:"find",name:"Hey, listen!",hint:"Say hello to your fairy three times at home."},{id:"shelf_chest",kind:"find",name:"Shelf chest",hint:"Look past the last game on your shelf."},{id:"ocarina_song",kind:"find",name:"Old song",hint:"An old Hyrule song wakes the ocarina."},{id:"game_corner",kind:"find",name:"Secret corner",hint:"Walk your hero into the top-left corner."},{id:"forge_tap",kind:"find",name:"Forge sparks",hint:"Help the forge: tap it three times."},{id:"first_game",kind:"achieve",name:"First game",goal:1},{id:"change_3",kind:"achieve",name:"Change one thing 3 times",goal:3,counter:"changes"},{id:"undo",kind:"achieve",name:"Use Undo",goal:1},{id:"lesson_3",kind:"achieve",name:"Finish lesson 3",goal:1},{id:"lesson_6",kind:"achieve",name:"Finish lesson 6",goal:1},{id:"lesson_10",kind:"achieve",name:"Finish lesson 10",goal:1},{id:"remix",kind:"achieve",name:"Remix a game",goal:1},{id:"save_3",kind:"achieve",name:"Save 3 games",goal:3,counter:"saves"},{id:"win_own",kind:"achieve",name:"Win your own game",goal:1},{id:"phone",kind:"achieve",name:"Send a game to the phone",goal:1},{id:"dark_link",kind:"achieve",name:"Fix Dark Link\u2019s bug",goal:1},{id:"song_8",kind:"achieve",name:"A song with all 8 parts",goal:1},{id:"genres_3",kind:"achieve",name:"Build 3 kinds of games",goal:3,counter:"genres"}],Fa=ft.length,Vo=()=>so()==="original",Il=()=>Vo()?"golden beetle":"Gold Skulltula",Ko={};function Li(t){try{let e=localStorage.getItem(t);return e===null&&t in Ko?Ko[t]:e}catch{return t in Ko?Ko[t]:null}}function tn(t,e){Ko[t]=e;try{localStorage.setItem(t,e)}catch{}}var $e=t=>typeof t=="number"?t:Date.parse(t||"")||0,ja=()=>new Date().toISOString(),Ha=(t,e,o,a)=>{let n=Math.round(Number(t));return Number.isFinite(n)?Math.max(e,Math.min(o,n)):a};function Ii(t,e){return{id:String(t&&t.id||"r"+e).slice(0,40),emoji:String(t&&t.emoji||"\u{1F381}").slice(0,8),text:String(t&&t.text||"").replace(/[<>]/g,"").slice(0,60)}}var qi=()=>({version:1,enabled:!0,tokensPerTicket:3,weeklyCap:5,rewards:Mi.map(t=>({...t})),updatedAt:ja()});function Oi(){try{let t=JSON.parse(Li(_a)||"null");return t&&typeof t=="object"?t:null}catch{return null}}function Qi(){Oi()||tn(_a,JSON.stringify(qi()))}function lt(){let t=Oi()||qi();return{version:1,enabled:t.enabled!==!1,tokensPerTicket:Ha(t.tokensPerTicket,1,10,3),weeklyCap:Ha(t.weeklyCap,0,14,5),rewards:(Array.isArray(t.rewards)?t.rewards:[]).slice(0,8).map(Ii).filter(e=>e.text),updatedAt:t.updatedAt||0}}function on(t){let o={...lt(),...t,version:1,updatedAt:ja()};return o.tokensPerTicket=Ha(o.tokensPerTicket,1,10,3),o.weeklyCap=Ha(o.weeklyCap,0,14,5),o.rewards=(o.rewards||[]).slice(0,8).map(Ii).filter(a=>a.text),tn(_a,JSON.stringify(o)),o}function It(){try{let t=JSON.parse(Li(en)||"[]");return Array.isArray(t)?t.filter(e=>e&&typeof e=="object"):[]}catch{return[]}}function Zo(t){let e=It();return t(e),e.sort((o,a)=>$e(a.earnedAt)-$e(o.earnedAt)),tn(en,JSON.stringify(e.slice(0,200))),e.slice(0,200)}function go(t=Date.now()){let e=new Date(t);return e.setHours(0,0,0,0),e.setDate(e.getDate()-e.getDay()),e.getTime()}function Te(){let t=Ue.get(Ei,null)||{};return{found:t.found||{},tokens:t.tokens|0,owed:t.owed|0,counters:t.counters||{},genres:Array.isArray(t.genres)?t.genres:[]}}function yo(t){Ue.set(Ei,t),ql()}var mo=()=>Object.keys(Te().found).filter(t=>ft.some(e=>e.id===t)).length;function Di(t=Date.now()){let e=go(t);return It().filter(o=>$e(o.earnedAt)>=e).length+Te().owed}function an(t=Date.now()){let e=lt(),o=Te(),a=0;if(e.enabled){let n=go(t),i=It().filter(r=>$e(r.earnedAt)>=n).length+o.owed;for(;o.tokens>=e.tokensPerTicket&&i<e.weeklyCap;)o.tokens-=e.tokensPerTicket,o.owed++,i++,a++}return a&&yo(o),{made:a,capped:e.enabled&&o.tokens>=e.tokensPerTicket,owed:o.owed,tokens:o.tokens}}var sn=()=>"Your treasure chest is full this week. Your "+(Vo()?"beetles":"Skulltulas")+" will wait for next week!",Ci=0;function nn(t){return!!Te().found[t]}function he(t){if(!ft.find(n=>n.id===t))return!1;let o=Te();if(o.found[t])return!1;o.found[t]=Date.now(),o.tokens+=1,yo(o),Qi(),$("secret",{id:t}),_("chest"),setTimeout(()=>_("rupee"),180),setTimeout(()=>_("fairy"),420),ae("\u2728 Secret found! "+mo()+"/"+Fa);let a=an();return a.made>0?qt():a.capped&&Date.now()-Ci>6e4&&(Ci=Date.now(),setTimeout(()=>ae(sn()),1600)),!0}function rn(t,e=1){let o=Te();o.counters[t]=(o.counters[t]|0)+e,yo(o);for(let a of ft)a.counter===t&&o.counters[t]>=a.goal&&he(a.id);return o.counters[t]}function ln(t,e){let o=Te();if(!((o.counters[t]|0)>=e)){o.counters[t]=e,yo(o);for(let a of ft)a.counter===t&&e>=a.goal&&he(a.id)}}function cn(t){let e=Te();e.genres.includes(t)||e.genres.push(t),e.counters.genres=e.genres.length,yo(e),e.genres.length>=3&&he("genres_3")}function Jo(t,e,o=""){if(nn(t))return null;let a=s("button",{class:"secret-spot "+o,type:"button","aria-label":"Something shiny"},e);return a.addEventListener("click",n=>{n.stopPropagation(),he(t)&&(a.classList.add("got"),setTimeout(()=>a.remove(),700))}),a}function Xo(t,e,o=3){if(!t||nn(e))return;let a=0,n=0;t.addEventListener("click",()=>{let i=Date.now();a=i-n<2500?a+1:1,n=i,t.classList.remove("tap-bounce"),t.offsetWidth,t.classList.add("tap-bounce"),a>=o&&he(e)})}function Uo(t=""){let e=Vo()?'<svg viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="gb" cx="40%" cy="35%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#f5c542"/><stop offset="1" stop-color="#b07a12"/></radialGradient></defs><ellipse cx="20" cy="22" rx="11" ry="13" fill="url(#gb)" stroke="#7a5208" stroke-width="1.5"/><line x1="20" y1="10" x2="20" y2="35" stroke="#7a5208" stroke-width="1.5"/><circle cx="20" cy="9" r="4.5" fill="#8a5c0a"/><path d="M17 6 L13 2 M23 6 L27 2 M10 18 L4 15 M10 25 L4 27 M30 18 L36 15 M30 25 L36 27" stroke="#7a5208" stroke-width="1.8" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="gs" cx="40%" cy="35%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#f2c230"/><stop offset="1" stop-color="#a8740c"/></radialGradient></defs><circle cx="20" cy="20" r="17" fill="url(#gs)" stroke="#7a5208" stroke-width="2"/><path d="M11 13 L15 16 M29 13 L25 16 M10 21 L15 21 M30 21 L25 21 M12 29 L16 25 M28 29 L24 25" stroke="#4a3006" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="20" cy="21" rx="6" ry="7.5" fill="#4a3006"/><circle cx="17.6" cy="19.5" r="1.6" fill="#f2c230"/><circle cx="22.4" cy="19.5" r="1.6" fill="#f2c230"/><path d="M18 24.5 h4" stroke="#f2c230" stroke-width="1.4"/></svg>';return s("span",{class:"token-icon "+t,html:e})}var Xs=new Set;function ql(){for(let t of Xs){if(!t.isConnected){Xs.delete(t);continue}let e=t.querySelector(".tb-n");e&&(e.textContent=String(mo()))}}Ti(t=>{let e=S(s("span",{class:"tb-in"},Uo(),s("span",{class:"tb-n"},String(mo()))),()=>t("#/secrets"),"kid-tokens",{"aria-label":mo()+" of "+Fa+" secrets found"});return Xs.add(e),e});var Ol=["home","make-celebrate","secrets"];function $s(){let t=document.querySelector("[data-kid]");return!!t&&Ol.includes(t.dataset.kid)&&!document.querySelector(".modal-back")}function qt(){$s()&&setTimeout(()=>{$s()&&Te().owed>0&&lt().enabled&&dn()},900)}function dn(){if(document.querySelector(".ticket-modal")||Te().owed<=0)return;let e=lt(),o=s("div",{class:"ticket-flow","data-kid":"reward-choose"}),a=ke({title:Vo()?"Beetle treasure!":"Skulltula treasure!",body:o,cls:"kid-modal ticket-modal",actions:[]}),n=s("img",{class:"chest-big",src:U("item.chest"),alt:"Treasure chest"});setTimeout(()=>{n.src=U("item.chestOpen"),n.classList.add("open"),_("win")},350);let i=S("Later",()=>a(),"kid-btn ghost");o.append(n,s("p",{class:"kid-q small-q"},"Choose your reward"),Me(e.rewards.map(r=>({id:r.id,label:r.text,emoji:r.emoji})),null,r=>{let c=e.rewards.find(u=>u.id===r)||e.rewards[0],h=Te();if(h.owed<=0){a();return}h.owed-=1,yo(h);let l={id:Js+"-"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),app:Js,rewardId:c.id,rewardText:c.text,emoji:c.emoji,earnedAt:ja(),status:"earned",usedAt:null};Zo(u=>u.push(l)),$("ticket",{rewardId:c.id}),a(),hn(l,()=>qt())},{label:"Rewards",cls:"rewards-pick"}),s("div",{class:"kid-row"},i))}function Ql(t){return(t.emoji||"\u{1F381}")+" "+t.rewardText+" \xB7 earned in "+({code:"Code Quest",math:"Math Arena",lang:"Language Quest"}[t.app]||t.app)+" \xB7 "+(t.status==="used"?"Used":"Show a grown-up!")}function hn(t,e){let o=s("div",{class:"ticket-card"+(t.status==="used"?" used":"")},s("div",{class:"tc-emoji"},t.emoji||"\u{1F381}"),s("div",{class:"tc-text"},s("b",null,t.rewardText),s("span",null,"earned in "+({code:"Code Quest",math:"Math Arena",lang:"Language Quest"}[t.app]||t.app)),s("span",{class:"tc-show"},t.status==="used"?"\u2714 Used":"Show a grown-up!"))),a=s("div",{class:"ticket-show","data-kid":"ticket"},o),n=t.status==="used"?[{label:"Done",primary:!0,onClick:()=>{e&&e()}}]:[{label:"Grown-up: approve",primary:!0,onClick:()=>{Wi(t.id,()=>e&&e())}},{label:"Later",onClick:()=>{e&&e()}}];ke({title:"Reward Ticket",body:a,cls:"kid-modal ticket-modal",actions:n})}function Wi(t,e){let o=oo.get(),a=s("input",{class:"inp pin kid-input",type:"password",inputmode:"numeric",maxlength:4,placeholder:"\u2022\u2022\u2022\u2022","aria-label":"Grown-up PIN"}),n=s("p",{class:"kid-say small-msg"},o&&!o.mustChange?"Grown-up PIN":"A grown-up must set a PIN in the grown-up corner first.");ke({title:"Grown-up check",cls:"kid-modal ticket-modal pin-modal",body:s("div",{"data-kid":"pin"},n,o&&!o.mustChange?a:null),actions:[{label:"Approve",primary:!0,onClick:()=>!o||o.mustChange?!0:(Ht(a.value.trim()).then(i=>{if(i!==o.hash){n.textContent="That PIN is not right.",a.value="",a.focus(),_("soft");return}Zo(c=>{let h=c.find(l=>l.id===t);h&&h.status!=="used"&&(h.status="used",h.usedAt=ja())}),$("ticketUsed",{id:t});let r=document.querySelector(".pin-modal");r&&r.closest(".modal-back").remove(),ae("\u2714 Approved! Enjoy your reward!"),_("win"),e&&e(!0)}),!1)},{label:"Cancel"}]})}function un(t,e){let o=an(),a=Te(),n=lt(),i=mo(),r=s("div",{class:"secret-grid",role:"group","aria-label":"Secrets"});for(let d of ft){let p=!!a.found[d.id],y=d.counter?Math.min(d.goal,d.counter==="genres"?a.genres.length:a.counters[d.counter]|0):p?1:0;r.appendChild(s("div",{class:"secret-tile "+(p?"got":"not")+" "+d.kind},p?Uo("big"):s("span",{class:"secret-sil"},d.kind==="find"?"?":Uo("sil")),s("b",null,p||d.kind==="achieve"?d.name:"???"),!p&&d.kind==="find"?s("span",{class:"secret-hint"},d.hint):null,d.kind==="achieve"&&!p?s("span",{class:"secret-bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":String(d.goal),"aria-valuenow":String(y)},s("i",{style:"width:"+Math.round(100*y/d.goal)+"%"}),s("em",null,y+"/"+d.goal)):null))}let c=It().filter(d=>d.app===Js).slice(0,12),h=s("div",{class:"ticket-list",role:"group","aria-label":"My tickets"},c.length?c.map(d=>S(s("span",{class:"tl-in"},s("span",{class:"tl-e"},d.emoji||"\u{1F381}"),s("span",{class:"tl-t"},d.rewardText),s("span",{class:"tl-s "+d.status},d.status==="used"?"\u2714 Used":"Show a grown-up!")),()=>hn(d,()=>e("#/secrets",!0)),"ticket-row")):s("p",{class:"muted-kid"},"No tickets yet.")),l=n.enabled?o.capped?sn():"Every "+n.tokensPerTicket+" secrets win a real reward!":"Find every secret!",u=[s("div",{class:"secret-count"},Uo("big"),s("span",null,i+" of "+Fa+" found")),a.owed>0&&n.enabled?s("div",{class:"kid-row"},ie("\u{1F381} Choose your reward",()=>dn(),"primary")):null,r,n.enabled?s("h2",{class:"shelf-title"},"My tickets"):null,n.enabled?h:null];D(t).append(be({name:"secrets",nav:e,back:()=>e("#/home"),title:Vo()?"Beetle Hollow":"House of Skulltula",say:l,body:u,wide:!0,tokens:!1})),qt()}function Dl(){return{state:Te(),rewards:lt(),tickets:It(),week:Di(),weekStart:go()}}Ve();it();Fe();var wo=function(t,e){let n=t,i=$o[e],r=null,c=0,h=null,l=[],u={},d=function(g,f){c=n*4+17,r=(function(b){let k=new Array(b);for(let w=0;w<b;w+=1){k[w]=new Array(b);for(let x=0;x<b;x+=1)k[w][x]=null}return k})(c),p(0,0),p(c-7,0),p(0,c-7),q(),M(),E(g,f),n>=7&&A(g),h==null&&(h=T(n,i,l)),m(h,f)},p=function(g,f){for(let b=-1;b<=7;b+=1)if(!(g+b<=-1||c<=g+b))for(let k=-1;k<=7;k+=1)f+k<=-1||c<=f+k||(0<=b&&b<=6&&(k==0||k==6)||0<=k&&k<=6&&(b==0||b==6)||2<=b&&b<=4&&2<=k&&k<=4?r[g+b][f+k]=!0:r[g+b][f+k]=!1)},y=function(){let g=0,f=0;for(let b=0;b<8;b+=1){d(!0,b);let k=Qt.getLostPoint(u);(b==0||g>k)&&(g=k,f=b)}return f},M=function(){for(let g=8;g<c-8;g+=1)r[g][6]==null&&(r[g][6]=g%2==0);for(let g=8;g<c-8;g+=1)r[6][g]==null&&(r[6][g]=g%2==0)},q=function(){let g=Qt.getPatternPosition(n);for(let f=0;f<g.length;f+=1)for(let b=0;b<g.length;b+=1){let k=g[f],w=g[b];if(r[k][w]==null)for(let x=-2;x<=2;x+=1)for(let L=-2;L<=2;L+=1)x==-2||x==2||L==-2||L==2||x==0&&L==0?r[k+x][w+L]=!0:r[k+x][w+L]=!1}},A=function(g){let f=Qt.getBCHTypeNumber(n);for(let b=0;b<18;b+=1){let k=!g&&(f>>b&1)==1;r[Math.floor(b/3)][b%3+c-8-3]=k}for(let b=0;b<18;b+=1){let k=!g&&(f>>b&1)==1;r[b%3+c-8-3][Math.floor(b/3)]=k}},E=function(g,f){let b=i<<3|f,k=Qt.getBCHTypeInfo(b);for(let w=0;w<15;w+=1){let x=!g&&(k>>w&1)==1;w<6?r[w][8]=x:w<8?r[w+1][8]=x:r[c-15+w][8]=x}for(let w=0;w<15;w+=1){let x=!g&&(k>>w&1)==1;w<8?r[8][c-w-1]=x:w<9?r[8][15-w-1+1]=x:r[8][15-w-1]=x}r[c-8][8]=!g},m=function(g,f){let b=-1,k=c-1,w=7,x=0,L=Qt.getMaskFunction(f);for(let I=c-1;I>0;I-=2)for(I==6&&(I-=1);;){for(let G=0;G<2;G+=1)if(r[k][I-G]==null){let Y=!1;x<g.length&&(Y=(g[x]>>>w&1)==1),L(k,I-G)&&(Y=!Y),r[k][I-G]=Y,w-=1,w==-1&&(x+=1,w=7)}if(k+=b,k<0||c<=k){k-=b,b=-b;break}}},C=function(g,f){let b=0,k=0,w=0,x=new Array(f.length),L=new Array(f.length);for(let Q=0;Q<f.length;Q+=1){let K=f[Q].dataCount,se=f[Q].totalCount-K;k=Math.max(k,K),w=Math.max(w,se),x[Q]=new Array(K);for(let Ge=0;Ge<x[Q].length;Ge+=1)x[Q][Ge]=255&g.getBuffer()[Ge+b];b+=K;let dt=Qt.getErrorCorrectPolynomial(se),qe=ea(x[Q],dt.getLength()-1).mod(dt);L[Q]=new Array(dt.getLength()-1);for(let Ge=0;Ge<L[Q].length;Ge+=1){let Oe=Ge+qe.getLength()-L[Q].length;L[Q][Ge]=Oe>=0?qe.getAt(Oe):0}}let I=0;for(let Q=0;Q<f.length;Q+=1)I+=f[Q].totalCount;let G=new Array(I),Y=0;for(let Q=0;Q<k;Q+=1)for(let K=0;K<f.length;K+=1)Q<x[K].length&&(G[Y]=x[K][Q],Y+=1);for(let Q=0;Q<w;Q+=1)for(let K=0;K<f.length;K+=1)Q<L[K].length&&(G[Y]=L[K][Q],Y+=1);return G},T=function(g,f,b){let k=Pi.getRSBlocks(g,f),w=Bi();for(let L=0;L<b.length;L+=1){let I=b[L];w.put(I.getMode(),4),w.put(I.getLength(),Qt.getLengthInBits(I.getMode(),g)),I.write(w)}let x=0;for(let L=0;L<k.length;L+=1)x+=k[L].dataCount;if(w.getLengthInBits()>x*8)throw"code length overflow. ("+w.getLengthInBits()+">"+x*8+")";for(w.getLengthInBits()+4<=x*8&&w.put(0,4);w.getLengthInBits()%8!=0;)w.putBit(!1);for(;!(w.getLengthInBits()>=x*8||(w.put(236,8),w.getLengthInBits()>=x*8));)w.put(17,8);return C(w,k)};u.addData=function(g,f){f=f||"Byte";let b=null;switch(f){case"Numeric":b=Wl(g);break;case"Alphanumeric":b=Pl(g);break;case"Byte":b=Bl(g);break;case"Kanji":b=Rl(g);break;default:throw"mode:"+f}l.push(b),h=null},u.isDark=function(g,f){if(g<0||c<=g||f<0||c<=f)throw g+","+f;return r[g][f]},u.getModuleCount=function(){return c},u.make=function(){if(n<1){let g=1;for(;g<40;g++){let f=Pi.getRSBlocks(g,i),b=Bi();for(let w=0;w<l.length;w++){let x=l[w];b.put(x.getMode(),4),b.put(x.getLength(),Qt.getLengthInBits(x.getMode(),g)),x.write(b)}let k=0;for(let w=0;w<f.length;w++)k+=f[w].dataCount;if(b.getLengthInBits()<=k*8)break}n=g}d(!1,y())},u.createTableTag=function(g,f){g=g||2,f=typeof f>"u"?g*4:f;let b="";b+='<table style="',b+=" border-width: 0px; border-style: none;",b+=" border-collapse: collapse;",b+=" padding: 0px; margin: "+f+"px;",b+='">',b+="<tbody>";for(let k=0;k<u.getModuleCount();k+=1){b+="<tr>";for(let w=0;w<u.getModuleCount();w+=1)b+='<td style="',b+=" border-width: 0px; border-style: none;",b+=" border-collapse: collapse;",b+=" padding: 0px; margin: 0px;",b+=" width: "+g+"px;",b+=" height: "+g+"px;",b+=" background-color: ",b+=u.isDark(k,w)?"#000000":"#ffffff",b+=";",b+='"/>';b+="</tr>"}return b+="</tbody>",b+="</table>",b},u.createSvgTag=function(g,f,b,k){let w={};typeof arguments[0]=="object"&&(w=arguments[0],g=w.cellSize,f=w.margin,b=w.alt,k=w.title),g=g||2,f=typeof f>"u"?g*4:f,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-description":null,k=typeof k=="string"?{text:k}:k||{},k.text=k.text||null,k.id=k.text?k.id||"qrcode-title":null;let x=u.getModuleCount()*g+f*2,L,I,G,Y,Q="",K;for(K="l"+g+",0 0,"+g+" -"+g+",0 0,-"+g+"z ",Q+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Q+=w.scalable?"":' width="'+x+'px" height="'+x+'px"',Q+=' viewBox="0 0 '+x+" "+x+'" ',Q+=' preserveAspectRatio="xMinYMin meet"',Q+=k.text||b.text?' role="img" aria-labelledby="'+R([k.id,b.id].join(" ").trim())+'"':"",Q+=">",Q+=k.text?'<title id="'+R(k.id)+'">'+R(k.text)+"</title>":"",Q+=b.text?'<description id="'+R(b.id)+'">'+R(b.text)+"</description>":"",Q+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Q+='<path d="',G=0;G<u.getModuleCount();G+=1)for(Y=G*g+f,L=0;L<u.getModuleCount();L+=1)u.isDark(G,L)&&(I=L*g+f,Q+="M"+I+","+Y+K);return Q+='" stroke="transparent" fill="black"/>',Q+="</svg>",Q},u.createDataURL=function(g,f){g=g||2,f=typeof f>"u"?g*4:f;let b=u.getModuleCount()*g+f*2,k=f,w=b-f;return _l(b,b,function(x,L){if(k<=x&&x<w&&k<=L&&L<w){let I=Math.floor((x-k)/g),G=Math.floor((L-k)/g);return u.isDark(G,I)?0:1}else return 1})},u.createImgTag=function(g,f,b){g=g||2,f=typeof f>"u"?g*4:f;let k=u.getModuleCount()*g+f*2,w="";return w+="<img",w+=' src="',w+=u.createDataURL(g,f),w+='"',w+=' width="',w+=k,w+='"',w+=' height="',w+=k,w+='"',b&&(w+=' alt="',w+=R(b),w+='"'),w+="/>",w};let R=function(g){let f="";for(let b=0;b<g.length;b+=1){let k=g.charAt(b);switch(k){case"<":f+="&lt;";break;case">":f+="&gt;";break;case"&":f+="&amp;";break;case'"':f+="&quot;";break;default:f+=k;break}}return f},O=function(g){g=typeof g>"u"?2:g;let b=u.getModuleCount()*1+g*2,k=g,w=b-g,x,L,I,G,Y,Q={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},K={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},se="";for(x=0;x<b;x+=2){for(I=Math.floor((x-k)/1),G=Math.floor((x+1-k)/1),L=0;L<b;L+=1)Y="\u2588",k<=L&&L<w&&k<=x&&x<w&&u.isDark(I,Math.floor((L-k)/1))&&(Y=" "),k<=L&&L<w&&k<=x+1&&x+1<w&&u.isDark(G,Math.floor((L-k)/1))?Y+=" ":Y+="\u2588",se+=g<1&&x+1>=w?K[Y]:Q[Y];se+=`
`}return b%2&&g>0?se.substring(0,se.length-b-1)+Array(b+1).join("\u2580"):se.substring(0,se.length-1)};return u.createASCII=function(g,f){if(g=g||1,g<2)return O(f);g-=1,f=typeof f>"u"?g*2:f;let b=u.getModuleCount()*g+f*2,k=f,w=b-f,x,L,I,G,Y=Array(g+1).join("\u2588\u2588"),Q=Array(g+1).join("  "),K="",se="";for(x=0;x<b;x+=1){for(I=Math.floor((x-k)/g),se="",L=0;L<b;L+=1)G=1,k<=L&&L<w&&k<=x&&x<w&&u.isDark(I,Math.floor((L-k)/g))&&(G=0),se+=G?Y:Q;for(I=0;I<g;I+=1)K+=se+`
`}return K.substring(0,K.length-1)},u.renderTo2dContext=function(g,f){f=f||2;let b=u.getModuleCount();for(let k=0;k<b;k++)for(let w=0;w<b;w++)g.fillStyle=u.isDark(k,w)?"black":"white",g.fillRect(w*f,k*f,f,f)},u};wo.stringToBytes=function(t){let e=[];for(let o=0;o<t.length;o+=1){let a=t.charCodeAt(o);e.push(a&255)}return e};wo.createStringToBytes=function(t,e){let o=(function(){let n=Gl(t),i=function(){let h=n.read();if(h==-1)throw"eof";return h},r=0,c={};for(;;){let h=n.read();if(h==-1)break;let l=i(),u=i(),d=i(),p=String.fromCharCode(h<<8|l),y=u<<8|d;c[p]=y,r+=1}if(r!=e)throw r+" != "+e;return c})(),a=63;return function(n){let i=[];for(let r=0;r<n.length;r+=1){let c=n.charCodeAt(r);if(c<128)i.push(c);else{let h=o[n.charAt(r)];typeof h=="number"?(h&255)==h?i.push(h):(i.push(h>>>8),i.push(h&255)):i.push(a)}}return i}};var Ce={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},$o={L:1,M:0,Q:3,H:2},Ot={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Qt=(function(){let t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,o=7973,a=21522,n={},i=function(r){let c=0;for(;r!=0;)c+=1,r>>>=1;return c};return n.getBCHTypeInfo=function(r){let c=r<<10;for(;i(c)-i(e)>=0;)c^=e<<i(c)-i(e);return(r<<10|c)^a},n.getBCHTypeNumber=function(r){let c=r<<12;for(;i(c)-i(o)>=0;)c^=o<<i(c)-i(o);return r<<12|c},n.getPatternPosition=function(r){return t[r-1]},n.getMaskFunction=function(r){switch(r){case Ot.PATTERN000:return function(c,h){return(c+h)%2==0};case Ot.PATTERN001:return function(c,h){return c%2==0};case Ot.PATTERN010:return function(c,h){return h%3==0};case Ot.PATTERN011:return function(c,h){return(c+h)%3==0};case Ot.PATTERN100:return function(c,h){return(Math.floor(c/2)+Math.floor(h/3))%2==0};case Ot.PATTERN101:return function(c,h){return c*h%2+c*h%3==0};case Ot.PATTERN110:return function(c,h){return(c*h%2+c*h%3)%2==0};case Ot.PATTERN111:return function(c,h){return(c*h%3+(c+h)%2)%2==0};default:throw"bad maskPattern:"+r}},n.getErrorCorrectPolynomial=function(r){let c=ea([1],0);for(let h=0;h<r;h+=1)c=c.multiply(ea([1,Dt.gexp(h)],0));return c},n.getLengthInBits=function(r,c){if(1<=c&&c<10)switch(r){case Ce.MODE_NUMBER:return 10;case Ce.MODE_ALPHA_NUM:return 9;case Ce.MODE_8BIT_BYTE:return 8;case Ce.MODE_KANJI:return 8;default:throw"mode:"+r}else if(c<27)switch(r){case Ce.MODE_NUMBER:return 12;case Ce.MODE_ALPHA_NUM:return 11;case Ce.MODE_8BIT_BYTE:return 16;case Ce.MODE_KANJI:return 10;default:throw"mode:"+r}else if(c<41)switch(r){case Ce.MODE_NUMBER:return 14;case Ce.MODE_ALPHA_NUM:return 13;case Ce.MODE_8BIT_BYTE:return 16;case Ce.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+c},n.getLostPoint=function(r){let c=r.getModuleCount(),h=0;for(let d=0;d<c;d+=1)for(let p=0;p<c;p+=1){let y=0,M=r.isDark(d,p);for(let q=-1;q<=1;q+=1)if(!(d+q<0||c<=d+q))for(let A=-1;A<=1;A+=1)p+A<0||c<=p+A||q==0&&A==0||M==r.isDark(d+q,p+A)&&(y+=1);y>5&&(h+=3+y-5)}for(let d=0;d<c-1;d+=1)for(let p=0;p<c-1;p+=1){let y=0;r.isDark(d,p)&&(y+=1),r.isDark(d+1,p)&&(y+=1),r.isDark(d,p+1)&&(y+=1),r.isDark(d+1,p+1)&&(y+=1),(y==0||y==4)&&(h+=3)}for(let d=0;d<c;d+=1)for(let p=0;p<c-6;p+=1)r.isDark(d,p)&&!r.isDark(d,p+1)&&r.isDark(d,p+2)&&r.isDark(d,p+3)&&r.isDark(d,p+4)&&!r.isDark(d,p+5)&&r.isDark(d,p+6)&&(h+=40);for(let d=0;d<c;d+=1)for(let p=0;p<c-6;p+=1)r.isDark(p,d)&&!r.isDark(p+1,d)&&r.isDark(p+2,d)&&r.isDark(p+3,d)&&r.isDark(p+4,d)&&!r.isDark(p+5,d)&&r.isDark(p+6,d)&&(h+=40);let l=0;for(let d=0;d<c;d+=1)for(let p=0;p<c;p+=1)r.isDark(p,d)&&(l+=1);let u=Math.abs(100*l/c/c-50)/5;return h+=u*10,h},n})(),Dt=(function(){let t=new Array(256),e=new Array(256);for(let a=0;a<8;a+=1)t[a]=1<<a;for(let a=8;a<256;a+=1)t[a]=t[a-4]^t[a-5]^t[a-6]^t[a-8];for(let a=0;a<255;a+=1)e[t[a]]=a;let o={};return o.glog=function(a){if(a<1)throw"glog("+a+")";return e[a]},o.gexp=function(a){for(;a<0;)a+=255;for(;a>=256;)a-=255;return t[a]},o})(),ea=function(t,e){if(typeof t.length>"u")throw t.length+"/"+e;let o=(function(){let n=0;for(;n<t.length&&t[n]==0;)n+=1;let i=new Array(t.length-n+e);for(let r=0;r<t.length-n;r+=1)i[r]=t[r+n];return i})(),a={};return a.getAt=function(n){return o[n]},a.getLength=function(){return o.length},a.multiply=function(n){let i=new Array(a.getLength()+n.getLength()-1);for(let r=0;r<a.getLength();r+=1)for(let c=0;c<n.getLength();c+=1)i[r+c]^=Dt.gexp(Dt.glog(a.getAt(r))+Dt.glog(n.getAt(c)));return ea(i,0)},a.mod=function(n){if(a.getLength()-n.getLength()<0)return a;let i=Dt.glog(a.getAt(0))-Dt.glog(n.getAt(0)),r=new Array(a.getLength());for(let c=0;c<a.getLength();c+=1)r[c]=a.getAt(c);for(let c=0;c<n.getLength();c+=1)r[c]^=Dt.gexp(Dt.glog(n.getAt(c))+i);return ea(r,0).mod(n)},a},Pi=(function(){let t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(n,i){let r={};return r.totalCount=n,r.dataCount=i,r},o={},a=function(n,i){switch(i){case $o.L:return t[(n-1)*4+0];case $o.M:return t[(n-1)*4+1];case $o.Q:return t[(n-1)*4+2];case $o.H:return t[(n-1)*4+3];default:return}};return o.getRSBlocks=function(n,i){let r=a(n,i);if(typeof r>"u")throw"bad rs block @ typeNumber:"+n+"/errorCorrectionLevel:"+i;let c=r.length/3,h=[];for(let l=0;l<c;l+=1){let u=r[l*3+0],d=r[l*3+1],p=r[l*3+2];for(let y=0;y<u;y+=1)h.push(e(d,p))}return h},o})(),Bi=function(){let t=[],e=0,o={};return o.getBuffer=function(){return t},o.getAt=function(a){let n=Math.floor(a/8);return(t[n]>>>7-a%8&1)==1},o.put=function(a,n){for(let i=0;i<n;i+=1)o.putBit((a>>>n-i-1&1)==1)},o.getLengthInBits=function(){return e},o.putBit=function(a){let n=Math.floor(e/8);t.length<=n&&t.push(0),a&&(t[n]|=128>>>e%8),e+=1},o},Wl=function(t){let e=Ce.MODE_NUMBER,o=t,a={};a.getMode=function(){return e},a.getLength=function(r){return o.length},a.write=function(r){let c=o,h=0;for(;h+2<c.length;)r.put(n(c.substring(h,h+3)),10),h+=3;h<c.length&&(c.length-h==1?r.put(n(c.substring(h,h+1)),4):c.length-h==2&&r.put(n(c.substring(h,h+2)),7))};let n=function(r){let c=0;for(let h=0;h<r.length;h+=1)c=c*10+i(r.charAt(h));return c},i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return a},Pl=function(t){let e=Ce.MODE_ALPHA_NUM,o=t,a={};a.getMode=function(){return e},a.getLength=function(i){return o.length},a.write=function(i){let r=o,c=0;for(;c+1<r.length;)i.put(n(r.charAt(c))*45+n(r.charAt(c+1)),11),c+=2;c<r.length&&i.put(n(r.charAt(c)),6)};let n=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;if("A"<=i&&i<="Z")return i.charCodeAt(0)-65+10;switch(i){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+i}};return a},Bl=function(t){let e=Ce.MODE_8BIT_BYTE,o=t,a=wo.stringToBytes(t),n={};return n.getMode=function(){return e},n.getLength=function(i){return a.length},n.write=function(i){for(let r=0;r<a.length;r+=1)i.put(a[r],8)},n},Rl=function(t){let e=Ce.MODE_KANJI,o=t,a=wo.stringToBytes;(function(r,c){let h=a(r);if(h.length!=2||(h[0]<<8|h[1])!=c)throw"sjis not supported."})("\u53CB",38726);let n=a(t),i={};return i.getMode=function(){return e},i.getLength=function(r){return~~(n.length/2)},i.write=function(r){let c=n,h=0;for(;h+1<c.length;){let l=(255&c[h])<<8|255&c[h+1];if(33088<=l&&l<=40956)l-=33088;else if(57408<=l&&l<=60351)l-=49472;else throw"illegal char at "+(h+1)+"/"+l;l=(l>>>8&255)*192+(l&255),r.put(l,13),h+=2}if(h<c.length)throw"illegal char at "+(h+1)},i},Ri=function(){let t=[],e={};return e.writeByte=function(o){t.push(o&255)},e.writeShort=function(o){e.writeByte(o),e.writeByte(o>>>8)},e.writeBytes=function(o,a,n){a=a||0,n=n||o.length;for(let i=0;i<n;i+=1)e.writeByte(o[i+a])},e.writeString=function(o){for(let a=0;a<o.length;a+=1)e.writeByte(o.charCodeAt(a))},e.toByteArray=function(){return t},e.toString=function(){let o="";o+="[";for(let a=0;a<t.length;a+=1)a>0&&(o+=","),o+=t[a];return o+="]",o},e},Nl=function(){let t=0,e=0,o=0,a="",n={},i=function(c){a+=String.fromCharCode(r(c&63))},r=function(c){if(c<0)throw"n:"+c;if(c<26)return 65+c;if(c<52)return 97+(c-26);if(c<62)return 48+(c-52);if(c==62)return 43;if(c==63)return 47;throw"n:"+c};return n.writeByte=function(c){for(t=t<<8|c&255,e+=8,o+=1;e>=6;)i(t>>>e-6),e-=6},n.flush=function(){if(e>0&&(i(t<<6-e),t=0,e=0),o%3!=0){let c=3-o%3;for(let h=0;h<c;h+=1)a+="="}},n.toString=function(){return a},n},Gl=function(t){let e=t,o=0,a=0,n=0,i={};i.read=function(){for(;n<8;){if(o>=e.length){if(n==0)return-1;throw"unexpected end of file./"+n}let h=e.charAt(o);if(o+=1,h=="=")return n=0,-1;if(h.match(/^\s$/))continue;a=a<<6|r(h.charCodeAt(0)),n+=6}let c=a>>>n-8&255;return n-=8,c};let r=function(c){if(65<=c&&c<=90)return c-65;if(97<=c&&c<=122)return c-97+26;if(48<=c&&c<=57)return c-48+52;if(c==43)return 62;if(c==47)return 63;throw"c:"+c};return i},Hl=function(t,e){let o=t,a=e,n=new Array(t*e),i={};i.setPixel=function(l,u,d){n[u*o+l]=d},i.write=function(l){l.writeString("GIF87a"),l.writeShort(o),l.writeShort(a),l.writeByte(128),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(255),l.writeByte(255),l.writeByte(255),l.writeString(","),l.writeShort(0),l.writeShort(0),l.writeShort(o),l.writeShort(a),l.writeByte(0);let u=2,d=c(u);l.writeByte(u);let p=0;for(;d.length-p>255;)l.writeByte(255),l.writeBytes(d,p,255),p+=255;l.writeByte(d.length-p),l.writeBytes(d,p,d.length-p),l.writeByte(0),l.writeString(";")};let r=function(l){let u=l,d=0,p=0,y={};return y.write=function(M,q){if(M>>>q)throw"length over";for(;d+q>=8;)u.writeByte(255&(M<<d|p)),q-=8-d,M>>>=8-d,p=0,d=0;p=M<<d|p,d=d+q},y.flush=function(){d>0&&u.writeByte(p)},y},c=function(l){let u=1<<l,d=(1<<l)+1,p=l+1,y=h();for(let m=0;m<u;m+=1)y.add(String.fromCharCode(m));y.add(String.fromCharCode(u)),y.add(String.fromCharCode(d));let M=Ri(),q=r(M);q.write(u,p);let A=0,E=String.fromCharCode(n[A]);for(A+=1;A<n.length;){let m=String.fromCharCode(n[A]);A+=1,y.contains(E+m)?E=E+m:(q.write(y.indexOf(E),p),y.size()<4095&&(y.size()==1<<p&&(p+=1),y.add(E+m)),E=m)}return q.write(y.indexOf(E),p),q.write(d,p),q.flush(),M.toByteArray()},h=function(){let l={},u=0,d={};return d.add=function(p){if(d.contains(p))throw"dup key:"+p;l[p]=u,u+=1},d.size=function(){return u},d.indexOf=function(p){return l[p]},d.contains=function(p){return typeof l[p]<"u"},d};return i},_l=function(t,e,o){let a=Hl(t,e);for(let c=0;c<e;c+=1)for(let h=0;h<t;h+=1)a.setPixel(h,c,o(h,c));let n=Ri();a.write(n);let i=Nl(),r=n.toByteArray();for(let c=0;c<r.length;c+=1)i.writeByte(r[c]);return i.flush(),"data:image/gif;base64,"+i},za=wo,Hd=wo.stringToBytes;var Vt=(t,e)=>s("div",{class:"navi-bubble"},s("img",{class:"navi-icon",src:U("char.navi"),alt:De().fairy}),s("div",{class:"bubble-text"},s("p",null,t),e||null)),Fl=[["Skulltula enemy",15,"Add a Skulltula enemy that drops down from the ceiling and climbs back up. Touching it costs a heart."],["Tektite enemy",15,"Add a Tektite that hops around the room. Touching it costs a heart."],["Heart power-up",10,"Add a heart that appears in the room. Touching it gives Link 1 heart back."],["Cucco helper",20,"Add a cucco that follows Link around and clucks when he collects a rupee."],["Torch lights",10,"Add two torches with flickering light on the walls of the first room."],["Boss music",10,"Play the boss music when Link enters the last room."],["Key and locked door",25,"Add a small key in the room. The door only opens after Link picks up the key."],["Fairy fountain",25,"Add a fairy fountain tile. Standing on it fills all of Link\u2019s hearts with sparkles."]];async function Ni(t){let o=J().myGameId,a=s("div",{class:"shop"}),n=()=>{D(a);let i=J();a.append(s("p",null,"Welcome to the Kakariko shop! You have ",s("b",null,i.rupees+" "+De().currency),". Each item is a ready-made song for ",o?"your game\u2019s Quest Log.":"your Quest Log (start the Game Builder Trail to get your own game)."),s("div",{class:"shop-grid"},Fl.map(([r,c,h])=>s("div",{class:"shop-item card-panel"},s("b",null,r),s("div",{class:"small muted"},"\u201C"+h+"\u201D"),S("Buy for "+c,async()=>{let l=J();if(l.rupees<c){ae("You need "+(c-l.rupees)+" more "+De().currency+". Finish a lesson to earn more!");return}l.rupees-=c,l.bought=[...l.bought||[],r],fe(l);let u="quest:"+(o||"shop"),d=await V.get("kv",u)||{k:u,v:[]};d.v.push({t:h,done:!1,from:"shop"}),await V.put("kv",d),$("shop",{item:r,cost:c}),_("rupee"),ae(r+" is in your Quest Log! Play it as a song in your game."),n()},"small")))))};n(),ke({title:"Kakariko shop",body:a,actions:[{label:"Close"}]})}function Hi(){let t=J(),e=s("span",{class:"counter shop-open",title:"Tap to open the Kakariko shop",role:"button",tabindex:"0",onClick:()=>Ni(),onKeydown:o=>{o.key==="Enter"&&Ni()}},s("img",{src:U("item.rupee"),alt:""}),String(t.rupees));return s("div",{class:"counters"},e,s("span",{class:"counter",title:"Heart containers"},s("img",{src:U("item.heartContainer"),alt:""}),String(3+(t.heartContainers||0))))}function Ie(t,e,o){return s("div",{class:"topbar"},e?S("\u2190",()=>o(e),"ghost back-btn",{"aria-label":"Back"}):s("span"),s("h1",{class:"tb-title"},t),Hi())}function Ya(t,e){ve("hub");let o=X(),a=J(),n=u=>{let d=Xe(u);return d.filter(p=>a.done[p.id]).length/d.length},i=Ga("vibe"),r=Ga("game"),c=r&&a.done.bv1&&(!i||n("game")<n("vibe"))?r:i||r,h=(u,d)=>{let p=Xe(u),y=p.filter(M=>a.done[M.id]).length;return S(s("div",{class:"trail-card-inner"},s("img",{class:"trail-icon",src:U(d),alt:""}),s("div",null,s("div",{class:"trail-name"},qa[u].name),s("div",{class:"trail-blurb"},qa[u].blurb),s("div",{class:"bar"},s("div",{class:"bar-fill",style:{width:Math.round(y/p.length*100)+"%"}})),s("div",{class:"small muted"},y+" of "+p.length+" steps"))),()=>{o.lastTrail=u,ce(o),e("#/trail/"+u)},"trail-card")},l=o.installHintSeen?null:s("div",{class:"install-banner card-panel"},s("span",null,"\u{1F4F1} Tip: put Code Quest on your phone\u2019s home screen."),S("Show me how",()=>{let u=X();u.installHintSeen=!0,ce(u),e("#/help")},"tiny"),S("\u2715",u=>{let d=X();d.installHintSeen=!0,ce(d),u.target.closest(".install-banner").remove()},"tiny ghost",{"aria-label":"Dismiss"}));D(t).append(s("div",{class:"home scene-hub"},s("div",{class:"home-top"},s("h1",{class:"logo small"},"Code Quest"),Hi(),S("\u2699",()=>jl(e),"ghost icon-btn",{"aria-label":"Settings",title:"Settings, install and parent corner"})),l,s("div",{class:"home-hero card-panel"},s("img",{class:"home-link",src:U("char.link"),alt:""}),s("div",{class:"home-hero-text"},Vt(c?"Hey, "+(o.nickname||"hero")+"! Ready for \u201C"+c.title+"\u201D?":"You finished every lesson! Build your own ideas in My games."),c?S("\u25B6 Continue: "+c.title,()=>{o.lastTrail=Ks(c).trail,ce(o),e("#/lesson/"+c.id)},"primary big continue-btn"):S("Open My games",()=>e("#/gallery"),"primary big"))),s("div",{class:"trails"},h("vibe","item.ocarina"),h("game","char.linkFull")),s("div",{class:"home-more one"},S(s("span",{class:"more-inner"},s("img",{src:U("item.chest"),alt:""}),s("span",null,"My games")),()=>e("#/gallery"),"more-btn"))))}function jl(t){let e=X(),o=(a,n,i)=>s("label",{class:"switch-row"},s("span",null,a),s("input",{type:"checkbox",checked:n,onChange:r=>i(r.target.checked)}));ke({title:"Settings",body:s("div",{class:"settings"},o("Sound effects",e.sound,a=>{e.sound=a,ce(e),Ft(e)}),o("Music",e.music,a=>{e.music=a,ce(e),Ft(e),a&&ve("hub")}),s("div",{class:"skin-pick"},s("div",null,"Look"),...Object.values(St).map(a=>S(a.name,()=>{e.skin=a.id,ce(e),At(a.id),t(location.hash,!0)},"chip"+(so()===a.id?" on":"")))),s("div",{class:"row",style:"margin-top:14px"},S("\u{1F4F1} Install on your phone",()=>{let a=document.querySelector(".modal-back");a&&a.remove(),t("#/help")},"ghost small"),S("\u{1F512} Parent corner",()=>{let a=document.querySelector(".modal-back");a&&a.remove(),t("#/parent")},"ghost small"))),actions:[{label:"Done",primary:!0}]})}function _i(t,e,o){ve("map");let a=J(),n=jt.filter(l=>l.trail===o),i=Xe(o),r=Ga(o),c=r?r.unit:n[n.length-1].id,h=s("div",{class:"trail scene-map"});h.appendChild(Ie(qa[o].name,"#/home",e)),h.appendChild(s("div",{class:"trail-sub"},s("span",null,o==="vibe"?"Hyrule Field: each temple teaches one big idea. Beat its boss to earn a treasure!":"Build ONE game that\u2019s all yours. Every step adds something new to it."),S("\u270E Practice quiz",()=>e("#/quiz"),"ghost small practice-btn")));for(let l of n){let u=i.filter(A=>A.unit===l.id),d=u.filter(A=>a.done[A.id]).length,p=l.id===c,y=(a.items||[]).includes(l.reward),M=s("div",{class:"lesson-path",hidden:!p},u.map((A,E)=>{let m=!!a.done[A.id],C=xi(A),T=r&&r.id===A.id;return S(s("span",{class:"node-inner"},s("span",{class:"node-dot"},A.boss?s("img",{src:U("boss."+A.boss),alt:""}):m?"\u2714":C?String(i.indexOf(A)+1):"\u{1F512}"),s("span",{class:"node-label"},A.title)),()=>{if(!C){ae("Finish the step before it first!");return}e("#/lesson/"+A.id)},"node"+(m?" done":"")+(T?" next":"")+(C?"":" locked")+(A.boss?" boss":""))})),q=S(s("span",{class:"unit-head-inner"},s("img",{class:"portrait sm",src:U("char."+l.mentor),alt:(No[l.mentor]||{}).name||""}),s("span",{class:"unit-text"},s("span",{class:"unit-name"},l.name),s("span",{class:"unit-topic"},l.topic)),s("span",{class:"unit-prog"},d+"/"+u.length),s("img",{class:"reward-icon"+(y?"":" dim"),src:U("item."+l.reward),alt:Go[l.reward],title:Go[l.reward]})),()=>{M.hidden=!M.hidden,_("click")},"unit-head");h.appendChild(s("section",{class:"unit-card unit-"+l.id+(p?" open":"")},q,M))}D(t).appendChild(h)}async function zl(){let t=J().myGameId;if(!t)return[];let e="";try{let h=await ot(t);e=h.length?h[h.length-1].code:""}catch{return[]}let o=e.split(`
`).map(h=>h.trim()).filter(h=>h&&!h.startsWith("//")&&h.length<70),a=h=>o.find(l=>h.test(l)),n=(h,l)=>{let u=o.filter(p=>p!==h&&/[=(]/.test(p)&&!/^[}\])]/.test(p)),d=[];for(let p=0;d.length<l&&p<200;p++){let y=u[(p*7+3)%Math.max(1,u.length)];y&&!d.includes(y)&&d.push(y)}return d},i=[],r=(h,l,u,d)=>{if(!u)return;let p=n(u,3);if(p.length<2)return;let y=Math.floor(Math.random()*(p.length+1));p.splice(y,0,u),i.push({id:h,topic:"my game",level:2,q:l,options:p,answer:y,why:d})};r("own-speed","Find the line in YOUR game that sets how fast Link walks:",a(/speed\s*=\s*\d/),"speed is the number of pixels Link moves each second. Bigger number = faster Link!"),r("own-hearts","Find the line in YOUR game that gives Link his hearts at the start:",a(/^let hearts\s*=/),"let hearts = ... makes the hearts box and puts the starting number in it."),r("own-move","Find the line in YOUR game that stops Link from walking through walls:",a(/Q\.move\(/),"Q.move moves Link but pushes him back out of any wall he bumps.");let c=e.match(/const speed = (\d+)/);if(c){let h=Number(c[1]);i.push({id:"own-predict",topic:"my game",level:2,q:"Predict, then try it! In YOUR game the speed is "+h+". If you change it to "+h*2+", Link will move...",options:["Twice as fast","Half as fast","The same speed","Backwards"],answer:0,why:h+" \xD7 2 = "+h*2+" pixels each second, so twice as fast. Try it with \u201CTry it yourself\u201D in your game\u2019s code!"})}return i}function Fi(t,e){ve("village");let a=J().quiz,n=a.answered?a.correct/a.answered:.7,i=n>.85&&a.answered>10||n>.6?3:2,r=Array.from(new Set(Et.map(p=>p.topic))),c=r.map(p=>{let y=a.byTopic[p]||{a:0,c:0};return[p,y.a?y.c/y.a:.5,y.a]}).sort((p,y)=>p[1]-y[1]||p[2]-y[2]),h="all",l=()=>{let p=new Set(a.seen||[]),y=Et.filter(A=>A.level<=i&&(h==="all"||A.topic===h)),M=y.filter(A=>!p.has(A.id));M.length>=8&&(y=M);let q=new Set(c.slice(0,4).map(A=>A[0]));y=y.map(A=>[A,Math.random()+(q.has(A.topic)?.35:0)+(n>.85?A.level*.1:-A.level*.05)]).sort((A,E)=>E[1]-A[1]).map(A=>A[0]),zl().then(A=>{let E=h==="all"?A.sort(()=>Math.random()-.5).slice(0,3):[],m=y.slice(0,8-E.length);E.forEach((C,T)=>m.splice(Math.min(m.length,2+T*3),0,C)),d(m)}).catch(()=>d(y.slice(0,8)))};function u(){let p=s("select",{class:"inp",onChange:y=>{h=y.target.value},"aria-label":"Topic"},s("option",{value:"all"},"Mixed (Navi picks)"),r.map(y=>s("option",{value:y},y[0].toUpperCase()+y.slice(1))));D(t).append(s("div",{class:"quiz scene-hub"},Ie("Navi\u2019s Practice","#/home",e),s("div",{class:"card-panel quiz-start"},s("img",{class:"navi-float",src:U("char.navi"),alt:""}),s("h2",null,"8 quick questions"),s("p",null,"Each one has a Why? after you answer. Wrong answers are how we learn!"),s("div",{class:"muted small"},a.answered?"You\u2019ve answered "+a.answered+" ("+Math.round(n*100)+"% right).":"First time? Have fun!"),p,S("Start \u25B6",l,"primary big"))))}function d(p){let y=0,M=0,q=s("div",{class:"card-panel quiz-card"});D(t).append(s("div",{class:"quiz scene-hub"},Ie("Navi\u2019s Practice","#/home",e),q));let A=()=>{if(D(q),y>=p.length){let R=M,O=J();O.rupees+=R,fe(O),_(M>=6?"win":"ok"),q.append(s("h2",null,M+" of "+p.length+" right!"),s("img",{class:"chest-img open",src:U("item.chestOpen"),alt:""}),s("p",null,"+"+R+" "+De().currency),Vt(M>=6?"Amazing! Your brain is a Master Sword.":"Nice practice! Every question makes you stronger."),s("div",{class:"row"},S("Home",()=>e("#/home"),"ghost"),S("Play again",l,"primary big")));return}let E=p[y],m=s("div",{class:"quiz-why",hidden:!0}),C=E.options.map((R,O)=>S(R,()=>T(O),"quiz-opt"));function T(R){let O=R===E.answer;O&&M++,C.forEach((b,k)=>{b.disabled=!0,k===E.answer?b.classList.add("right"):k===R&&b.classList.add("wrong")}),_(O?"rupee":"soft");let g=J();g.quiz.answered++,O&&g.quiz.correct++;let f=g.quiz.byTopic[E.topic]||{a:0,c:0};f.a++,O&&f.c++,g.quiz.byTopic[E.topic]=f,g.quiz.seen=[...(g.quiz.seen||[]).slice(-80),E.id],fe(g),$("quiz",{qid:E.id,topic:E.topic,ok:O}),m.hidden=!1,m.append(s("b",null,O?"Yes! ":"Not quite. The answer is \u201C"+E.options[E.answer]+"\u201D. "),E.why),q.appendChild(S(y+1<p.length?"Next \u2192":"See my score",()=>{y++,A()},"primary big"))}q.append(s("div",{class:"quiz-meta"},s("span",{class:"pill"},E.topic),s("span",null,y+1+" / "+p.length)),s("div",{class:"quiz-q"},E.q),s("div",{class:"quiz-opts"},C),m)};A()}u()}async function ji(t,e){ve("hub");let o=(await V.all("projects")).sort((u,d)=>d.updatedAt-u.updatedAt),a=!1,n=s("div",{class:"gallery-list"});async function i(){D(n);let u=o.filter(d=>a||d.inGallery);u.length||n.appendChild(Vt(a?"No projects yet. Start a lesson or the Workshop!":"Your gallery is empty. Tap \u2605 on a project to add it, or finish a game lesson!"));for(let d of u){let p=await ot(d.id),y=p[p.length-1];y&&n.appendChild(s("div",{class:"gal-card card-panel"},s("div",{class:"gal-title"},s("span",{class:"pill"},d.kind==="game"?"Game":"App")," ",d.name),s("div",{class:"small muted"},p.length+" versions \u2022 "+Ke(d.updatedAt)),s("div",{class:"row"},S("\u25B6 Play",()=>r(d,y.code),"primary"),S("Build more",()=>e("#/build/"+d.id),"ghost"),S("\u{1F4F1}",()=>Ul(d,y.code),"ghost",{title:"Send to my phone","aria-label":"Send to my phone"}),S("\u2B07",()=>{Ye(d.name.replace(/[^\w-]+/g,"-").toLowerCase()+".html",Tt(y.code,d.name),"text/html"),$("export",{projectId:d.id})},"ghost",{title:"Download as one file","aria-label":"Download"}),S(d.inGallery?"\u2605":"\u2606",async()=>{d.inGallery=!d.inGallery,await V.put("projects",d),i()},"ghost",{title:d.inGallery?"Remove from gallery":"Add to gallery","aria-label":"Gallery star"}),S("\u{1F5D1}",async()=>{await wt('Delete "'+d.name+'" and all its versions?',"Delete")&&(await hs(d.id),o.splice(o.indexOf(d),1),i())},"ghost",{title:"Delete","aria-label":"Delete"}))))}}function r(u,d){let p=s("div",{class:"big-host"}),y=Le(p,{});ke({title:u.name,cls:"big-modal",body:p,actions:[{label:"Close"}],onClose:()=>y.destroy()}),setTimeout(()=>y.run(d),50)}let c=s("div",{class:"chips"},S("\u2605 Gallery",u=>{a=!1,c.querySelectorAll(".chip").forEach(d=>d.classList.remove("on")),u.target.classList.add("on"),i()},"chip on"),S("All projects",u=>{a=!0,c.querySelectorAll(".chip").forEach(d=>d.classList.remove("on")),u.target.classList.add("on"),i()},"chip")),h=J(),l=s("div",{class:"row gal-top"},S("+ New",()=>e("#/workshop"),"primary"),h.ocarina?S("\u{1F3B6} Fairy Ocarina",()=>e("#/ocarina"),"ghost"):null);D(t).append(s("div",{class:"gallery scene-hub"},Ie("My games & apps","#/home",e),l,c,n,s("div",{class:"card-panel small"},s("b",null,"Play on the phone: "),"tap \u{1F4F1} on a game to get a QR code. Big games come as a file: AirDrop it to the phone, then open Code Quest \u2192 My games \u2192 Import a game file.",s("div",{class:"row"},S("Import a game file",async()=>{let u=await Lo(".html,text/html");if(!u)return;if(u.size>8e5){ae("That file is too big.");return}let d=await u.text(),p=d.match(/<body>([\s\S]*)<\/body>\s*<\/html>\s*$/i),y=p&&/<!DOCTYPE html>/i.test(p[1])?p[1]:d;if(!await wt('Add "'+u.name+'" to your gallery? It will only run in the safe box.',"Add it"))return;let M=await tt({name:u.name.replace(/\.html?$/i,""),kind:Ro(y)?"game":"app",code:Bo(y).trim()}),q=await V.get("projects",M);q.inGallery=!0,await V.put("projects",q),o.unshift(q),i(),ae("Imported!")},"ghost"))))),i()}var Gi=t=>{let e="";for(let o=0;o<t.length;o+=32768)e+=String.fromCharCode.apply(null,t.subarray(o,o+32768));return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},Yl=t=>{let e=atob(t.replace(/-/g,"+").replace(/_/g,"/")),o=new Uint8Array(e.length);for(let a=0;a<e.length;a++)o[a]=e.charCodeAt(a);return o};async function zi(t){let e=new TextEncoder().encode(t);try{if(window.CompressionStream){let o=await new Response(new Blob([e]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer();return"z"+Gi(new Uint8Array(o))}}catch{}return"u"+Gi(e)}async function Kl(t){let e=Yl(t.slice(1));return t[0]==="z"?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text():new TextDecoder().decode(e)}var Yi="https://sina2jp.github.io/code-quest/";async function ta(t){return(/github\.io$/.test(location.hostname)?location.origin+location.pathname:Yi)+"#play="+await zi(t)}async function Ul(t,e){let o=await ta(e),a="";if(o.length<=2200)try{let n=za(0,"L");n.addData(o),n.make(),a=n.createSvgTag({cellSize:3,margin:2})}catch{a=""}$("sendToPhone",{projectId:t.id,qr:!!a,chars:o.length}),ke({title:"Send to my phone",body:s("div",{class:"send-phone"},a?s("div",null,s("div",{class:"qr",html:a}),s("p",null,"Point the iPhone camera at the code, tap the link, and the game opens in Code Quest.")):s("div",null,s("p",null,"This game is too big for a QR code. Send it as a file instead:"),s("ol",null,s("li",null,"Tap Download below."),s("li",null,"AirDrop the file to the iPhone (Finder \u2192 AirDrop, or right-click \u2192 Share \u2192 AirDrop)."),s("li",null,"On the phone: Code Quest \u2192 My games \u2192 Import a game file."))),S("\u2B07 Download the game file",()=>Ye(t.name.replace(/[^\w-]+/g,"-").toLowerCase()+".html",Tt(e,t.name),"text/html"),"ghost small")),actions:[{label:"Done",primary:!0}]})}async function Ki(t){return(/github\.io$/.test(location.hostname)?location.origin+location.pathname:Yi)+"#playd="+await zi(JSON.stringify(t))}async function fn(t,e,o,a){let n="";try{n=await Kl(o),a&&(n=a(JSON.parse(n)))}catch{n=""}if(!n||n.length>4e5){D(t).append(s("div",{class:"scene-hub"},Ie("Shared game","#/home",e),Vt("This link didn\u2019t work. Ask for it to be sent again.")));return}let i=s("div",{class:"big-host shared"}),r=Le(i,{});e.onLeave=()=>r.destroy(),D(t).append(s("div",{class:"scene-hub shared-play"},Ie("A game sent to you","#/home",e),i,s("div",{class:"row"},S("\u2605 Save to My games",async()=>{let c=await tt({name:"Sent game",kind:Ro(n)?"game":"app",code:Bo(n)}),h=await V.get("projects",c);h.inGallery=!0,await V.put("projects",h),ae("Saved to My games!")},"primary"),S("\u25B6 Restart",()=>r.run(n),"ghost")))),setTimeout(()=>r.run(n),50)}async function Ui(t,e){ve("hub");let o=(await V.all("projects")).filter(n=>!n.lessonId).sort((n,i)=>i.updatedAt-n.updatedAt),a=n=>S(s("span",{class:"tpl-inner"},s("span",{class:"tpl-icon"},n.kind==="game"?"\u{1F3AE}":"\u{1F4F1}"),s("span",null,n.name)),async()=>{let i=await tt({name:n.name,kind:n.kind,template:n.id,code:Je[n.code]});e("#/build/"+i)},"tpl-btn");D(t).append(s("div",{class:"workshop scene-hub"},Ie("New build","#/gallery",e),Vt("Pick a starting template. Then play songs (prompts) to change it! "+(X().aiOn!==!1&&localStorage.getItem("familyApps.anthropicKey.v1")?"Your AI helper is ready.":"No AI key yet, so try the \u2728 magic changes.")),s("h3",null,"Games"),s("div",{class:"tpl-grid"},Ct.filter(n=>n.kind==="game").map(a)),s("h3",null,"Apps"),s("div",{class:"tpl-grid"},Ct.filter(n=>n.kind==="app").map(a)),o.length?s("div",null,s("h3",null,"Keep building"),s("div",{class:"tpl-grid"},o.slice(0,8).map(n=>S(n.name+" (v"+(n.versions||1)+")",()=>e("#/build/"+n.id),"tpl-btn small")))):null))}async function Vi(t,e,o){let a=await V.get("projects",o);if(!a){e("#/workshop");return}let n=Ct.find(c=>c.id===a.template),i=await ot(o),r=await Us({projectId:o,code:i.length?i[i.length-1].code:"",isGame:a.kind==="game",magic:n?n.magic:[],name:a.name,goal:"Change your "+(a.kind==="game"?"game":"app")+" one song at a time. Test after every change!"});e.onLeave=()=>r.destroy(),D(t).append(s("div",{class:"build-screen"},Ie(a.name,"#/gallery",e),s("div",{class:"row end"},S("\u2B07 Download",async()=>{Ye(a.name.replace(/[^\w-]+/g,"-").toLowerCase()+".html",Tt(r.cur().code,a.name),"text/html"),$("export",{projectId:o})},"ghost small"),S(a.inGallery?"\u2605 In gallery":"\u2606 Add to gallery",async c=>{a.inGallery=!a.inGallery,await V.put("projects",a),c.target.textContent=a.inGallery?"\u2605 In gallery":"\u2606 Add to gallery"},"ghost small")),r.el))}function Zi(t,e){let o=J(),a=[],n=s("div",{class:"oc-notes","aria-live":"polite"}),i=()=>{D(n),a.slice(-12).forEach(E=>{let m=Ea.find(C=>C.id===E);n.appendChild(s("span",{class:"oc-note",style:{background:m.color}},m.label))})},r=[["Saria\u2019s Song","down,right,left,down,right,left"],["Zelda\u2019s Lullaby","left,up,right,left,up,right"],["Epona\u2019s Song","up,left,right,up,left,right"],["the Sun\u2019s Song","right,down,up,right,down,up"],["the Song of Time","right,A,down,right,A,down"],["the Song of Storms","A,down,up,A,down,up"]],c={D4:"A",F4:"down",A4:"right",B4:"left",D5:"up"},h=[],l=s("div",{class:"secret-host"}),u=E=>{h=h.concat(E).slice(-6);let m=r.find(([,O])=>h.join(",")===O);if(!m)return;h=[];let C=J(),T=new Set(C.songsFound||[]),R=!T.has(m[0]);T.add(m[0]),C.songsFound=[...T],R&&(C.heartPieces=(C.heartPieces||0)+1),fe(C),$("secretSong",{song:m[0]}),he("ocarina_song"),D(l),l.appendChild(Vt("Hey! Listen! You played "+m[0]+"! "+(R?"You found a Piece of Heart! \u2764":"You remembered it!"))),_("win")},d=E=>{vs(E),a.push(E),i(),u(E)},p=s("div",{class:"oc-host"});if(window.HyruleOcarina&&window.HyruleOcarina.mount)try{window.HyruleOcarina.mount(p,{keys:!0,onNote:E=>{let m=c[String(E&&(E.n||E.note||E))]||String(E);a.push(m),u(m)}})}catch{y()}else y();function y(){p.appendChild(s("div",{class:"oc-buttons"},Ea.map(E=>S(E.label,()=>d(E.id),"oc-btn",{style:{background:E.color},"aria-label":"Note "+E.id})))),p.appendChild(n)}let M=s("div",{class:"oc-songs"}),q=()=>{D(M),(J().songs||[]).forEach((E,m)=>M.appendChild(s("div",{class:"row"},s("b",null,E.name),s("span",{class:"muted small"},E.notes.length+" notes"),S("\u25B6",()=>E.notes.forEach((C,T)=>setTimeout(()=>vs(C),T*380)),"tiny"),S("\u2715",()=>{let C=J();C.songs.splice(m,1),fe(C),q()},"tiny ghost"))))},A=s("input",{class:"inp",placeholder:"Name your song",maxlength:24});D(t).append(s("div",{class:"ocarina scene-hub"},Ie("Fairy Ocarina","#/home",e),s("div",{class:"card-panel"},s("img",{class:"oc-img",src:U("item.ocarina"),alt:""}),Vt("Make up your OWN songs! Use the buttons or keys 1-5. Writing a prompt is like playing a song for the AI. (Psst: some old songs from Hyrule hide secrets...)"),p,l,s("div",{class:"row"},A,S("Save my song",()=>{let E=a.slice(-16);if(E.length<3){ae("Play at least 3 notes first!");return}let m=J();m.songs=[...m.songs||[],{name:A.value.trim()||"My song "+((m.songs||[]).length+1),notes:E}],fe(m),a=[],i(),A.value="",q(),_("ok")},"primary"),S("Clear",()=>{a=[],i()},"ghost")),s("h3",null,"My songs"),M))),q()}function Ji(t,e){D(t).append(s("div",{class:"help scene-hub"},Ie("Install Code Quest","#/home",e),s("div",{class:"card-panel"},s("h2",null,"On the iPhone (Safari)"),s("ol",null,s("li",null,"Open this page in Safari."),s("li",null,"Tap the Share button (the square with an arrow)."),s("li",null,"Scroll and tap \u201CAdd to Home Screen\u201D, then \u201CAdd\u201D."),s("li",null,"Open Code Quest from the new icon. Lessons and quizzes work offline after the first visit."))),s("div",{class:"card-panel"},s("h2",null,"On the Mac (Chrome)"),s("ol",null,s("li",null,"Open this page in Chrome."),s("li",null,"Click the install icon at the right end of the address bar, or open the \u22EE menu \u2192 \u201CCast, save, and share\u201D \u2192 \u201CInstall page as app\u201D."),s("li",null,"Code Quest opens in its own window."))),s("div",{class:"card-panel small"},"Your progress is saved on each device. To move it, use Download backup in the Parent corner, then Import on the other device."),s("p",{class:"small muted",style:"text-align:center"},"Fan art inspired by The Legend of Zelda: Ocarina of Time. Not affiliated with or endorsed by Nintendo.")))}_e();Ve();it();Fe();var yn=[{id:"collect",label:"Collect rupees",art:"item.rupee",bg:"bg.hub"},{id:"lava",label:"Jump over lava",art:"char.linkFull",bg:"unitbg.fire"},{id:"maze",label:"Escape the maze",art:"item.key",emoji:"\u{1F5DD}\uFE0F",bg:"unitbg.shadow"},{id:"boss",label:"Fight a boss",art:"boss.ganondorf",bg:"unitbg.tower"},{id:"space",label:"Space shooter",art:"char.navi",bg:"night"},{id:"catch",label:"Catch falling hearts",art:"item.heartContainer",bg:"sky"}],ct={link:{label:"Link",art:"char.linkFull"},navi:{label:"Navi",art:"char.navi"},saria:{label:"Saria",art:"char.saria"},zelda:{label:"Zelda",art:"char.zelda"},cucco:{label:"Cucco",emoji:"\u{1F414}"},darklink:{label:"Dark Link",art:"boss.darkLink"}},mn={collect10:{label:"Collect 10 rupees",art:"item.rupee",value:{id:"collect",count:10,item:"rupee"}},keys3:{label:"Find 3 keys",emoji:"\u{1F5DD}\uFE0F",value:{id:"collect",count:3,item:"key"}},reach:{label:"Reach the door",emoji:"\u{1F6AA}",value:{id:"reach",count:1,item:"door"}},survive:{label:"Survive 30 seconds",emoji:"\u23F3",value:{id:"survive",count:30,item:"second"}},boss:{label:"Beat the boss",art:"boss.ganondorf",value:{id:"boss",count:5,item:"hit"}},catch15:{label:"Catch 15 hearts",art:"item.heartContainer",value:{id:"catch",count:15,item:"heart"}},catchRupees:{label:"Catch 10 rupees",art:"item.rupee",value:{id:"catch",count:10,item:"rupee"}},defeat:{label:"Defeat 15 baddies",emoji:"\u2728",value:{id:"score",count:15,item:"baddie"}}},Wt={keese:{label:"Keese bats",emoji:"\u{1F987}",value:{id:"keese",count:3}},octorok:{label:"Octoroks",emoji:"\u{1F419}",value:{id:"octorok",count:3}},skulltula:{label:"Skulltulas",emoji:"\u{1F577}\uFE0F",value:{id:"skulltula",count:3}},tektite:{label:"Hopping Tektites",emoji:"\u{1F997}",value:{id:"tektite",count:3}},fireballs:{label:"Fireballs",emoji:"\u{1F525}",value:{id:"fireballs",count:4}},lava:{label:"Lava pits",emoji:"\u{1F30B}",value:{id:"lava",count:3}},ganondorf:{label:"Ganondorf",art:"boss.ganondorf",value:{id:"ganondorf",count:1}},gohma:{label:"Queen Gohma",art:"boss.gohma",value:{id:"gohma",count:1}},darklink:{label:"Dark Link",art:"boss.darkLink",value:{id:"darklink",count:1}}},gn={hearts3:{label:"3 hearts",emoji:"\u2764\uFE0F\u2764\uFE0F\u2764\uFE0F",value:{id:"hearts",hearts:3}},hearts5:{label:"5 hearts",emoji:"\u2764\uFE0F\xD75",value:{id:"hearts",hearts:5}},time60:{label:"60 seconds",emoji:"\u23F1\uFE0F",value:{id:"time",seconds:60}},onehit:{label:"One hit",emoji:"\u{1F4A5}",value:{id:"onehit",hearts:1}}},er={arrows:{label:"Arrow keys",emoji:"\u2B05\uFE0F\u27A1\uFE0F"},jump:{label:"Arrows + space to jump",emoji:"\u2B06\uFE0F"},mouse:{label:"Mouse or finger",emoji:"\u{1F5B1}\uFE0F"},shoot:{label:"Arrows + space to zap",emoji:"\u2728"}},Be={forest:{label:"Kokiri Forest",art:"bg.hub",music:"field"},temple:{label:"Forest Temple",art:"unitbg.forest",music:"temple"},fire:{label:"Fire Temple",art:"unitbg.fire",music:"boss"},water:{label:"Water Temple",art:"unitbg.water",music:"calm"},night:{label:"Starry night",css:"radial-gradient(circle at 70% 25%, #fff6c2 0 6%, transparent 7%), radial-gradient(#2b3a8a, #0b1030)",music:"calm"},sky:{label:"Blue sky",css:"linear-gradient(#8fd3ff, #d7f1ff 70%, #9be28f 71%)",music:"field"}},Ka={score:{label:"Score",emoji:"\u{1F3C6}"},powerup:{label:"Speed fairy",emoji:"\u{1F9DA}"},levels:{label:"2 levels",emoji:"2\uFE0F\u20E3"},timer:{label:"Timer",emoji:"\u23F1\uFE0F"},sparkles:{label:"Extra sparkles",emoji:"\u2728"}},oa={collect:{hero:["link","saria","zelda","cucco","navi"],goal:["collect10","keys3","reach","survive"],challenge:["keese","octorok","skulltula","fireballs"],lose:["hearts3","time60","hearts5","onehit"],controls:["arrows","mouse"],world:["forest","temple","water","sky"],extras:["score"]},lava:{hero:["link","saria","zelda","cucco"],goal:["reach","collect10"],challenge:["lava","tektite","keese","fireballs"],lose:["hearts3","onehit","time60"],controls:["jump"],world:["fire","forest","sky","night"],extras:[]},maze:{hero:["link","navi","saria","zelda"],goal:["reach","keys3"],challenge:["keese","skulltula","octorok"],lose:["time60","hearts3","hearts5"],controls:["arrows","mouse"],world:["temple","water","night"],extras:[]},boss:{hero:["link","zelda","saria","darklink"],goal:["boss"],challenge:["ganondorf","gohma","darklink"],lose:["hearts5","hearts3"],controls:["shoot","mouse"],world:["temple","fire","night"],extras:["powerup"]},space:{hero:["navi","link","zelda","cucco"],goal:["defeat","boss","survive"],challenge:["keese","octorok","fireballs","ganondorf"],lose:["hearts3","onehit","hearts5"],controls:["shoot","mouse"],world:["night","sky"],extras:["score"]},catch:{hero:["link","cucco","saria","navi"],goal:["catch15","catchRupees","survive"],challenge:["fireballs","keese"],lose:["hearts3","onehit","hearts5"],controls:["arrows","mouse"],world:["sky","forest","night"],extras:["score"]}},aa=[{key:"hero",q:"Who do you play?",say:"Every game needs a hero.",table:ct},{key:"goal",q:"How do you win?",say:"A goal tells players what to do.",table:mn},{key:"challenge",q:"What makes it hard?",say:"A challenge makes a game fun.",table:Wt},{key:"lose",q:"How can you lose?",say:"Losing makes winning feel great.",table:gn},{key:"controls",q:"How do you play?",say:"Controls connect your hands to the hero.",table:er},{key:"world",q:"Where does it happen?",say:"The world sets the mood and music.",table:Be},{key:"extras",q:"Pick up to 2 extras.",say:"Extras make a game shine.",table:Ka,multi:2}];function tr(t){let e=String(t||"").toLowerCase();return/shoot|space|laser|zap|star ?ship|rocket/.test(e)?"space":/maze|escape|labyrinth|exit/.test(e)?"maze":/boss|fight|ganon|battle|dragon/.test(e)?"boss":/catch|fall|drop|basket/.test(e)?"catch":/jump|lava|platform|run|climb/.test(e)?"lava":"collect"}function Xi(t,e,o){let a=String(t||"").toLowerCase(),n={hero:{link:/link/,navi:/navi|fairy/,saria:/saria/,zelda:/zelda|princess/,cucco:/cucco|chicken|hen/,darklink:/dark link|shadow/},challenge:{keese:/bat|keese/,octorok:/octo/,skulltula:/spider|skull/,tektite:/tektite|bug|hop/,fireballs:/fire ?ball|fire/,lava:/lava/,ganondorf:/ganon/,gohma:/gohma/,darklink:/dark link/},world:{forest:/forest|tree|kokiri/,temple:/temple|dungeon/,fire:/fire|volcano|lava/,water:/water|sea|lake|ocean/,night:/night|space|star|moon/,sky:/sky|cloud/}}[e];return n&&o.find(i=>n[i]&&n[i].test(a))||null}function wn(t,e){let o=oa[t]||oa.collect,a={v:1,idea:e||(yn.find(n=>n.id===t)||{}).label||"",ideaCard:t||"collect",picks:{},own:{},extras:[],speed:1,title:"",checks:null,lines:{}};for(let n of aa){let i=o[n.key];if(n.multi){a.picks.extras=i.slice(0,n.multi);continue}a.picks[n.key]=Xi(e,n.key,i)||Xi(e,n.key,Object.keys(n.table))||i[0]}return sa(a)}function sa(t){let e=t.picks,o=ct[e.hero]?{id:e.hero,name:ct[e.hero].label,own:t.own.hero||""}:{id:"link",name:t.own.hero||"Link",own:t.own.hero||""};t.own.hero&&e.hero==="own"&&(o.name=t.own.hero.replace(/^(a|an|the)\s+/i,"").slice(0,20));let a=mn[e.goal]?{...mn[e.goal].value}:{id:"collect",count:10,item:"rupee"},n=Wt[e.challenge]?{...Wt[e.challenge].value}:{id:"keese",count:3},i=gn[e.lose]?{...gn[e.lose].value}:{id:"hearts",hearts:3},r=er[e.controls]?e.controls:"arrows",c=Be[e.world]?{id:e.world,music:Be[e.world].music}:{id:"forest",music:"field"};return t.hero=o,t.goal=a,t.challenge=n,t.lose=i,t.controls=r,t.world=c,t.extras=(e.extras||[]).filter(h=>Ka[h]).slice(0,2),t}function or(t,e){let o=t==="extras"?null:e.picks[t];if(o==="own")return e.own[t]||"My own";let a=aa.find(n=>n.key===t);return t==="extras"?e.extras.length?e.extras.map(n=>Ka[n].label).join(" + "):"No extras":a&&a.table[o]?a.table[o].label:""}var $i=(t,e)=>t+" "+e+(t===1?"":"s");function bn(t){let e=t.hero.name,o=Wt[t.challenge&&t.challenge.id]||Wt[t.picks.challenge],a=t.own.challenge||(o?o.label:"baddies"),n=t.own.goal||{collect:"Collect "+$i(t.goal.count,t.goal.item)+" to win.",reach:"Reach the door at the end to win.",survive:"Survive "+t.goal.count+" seconds to win.",boss:"Hit the boss "+t.goal.count+" times to win.",catch:"Catch "+$i(t.goal.count,t.goal.item)+" to win.",score:"Defeat "+t.goal.count+" baddies to win."}[t.goal.id],i=t.own.lose||(t.lose.id==="time"?"I lose if "+t.lose.seconds+" seconds run out.":t.lose.id==="onehit"?"One hit and I lose.":"I have "+t.lose.hearts+" hearts. A hit takes one."),r={arrows:"Arrow keys move "+e+".",jump:"Arrows move, space makes "+e+" jump.",mouse:e+" follows my mouse or finger.",shoot:"Arrows move, space zaps."}[t.controls],c=Be[t.world.id],h=t.own.extras||(t.extras.length?"Add "+t.extras.map(d=>Ka[d].label.toLowerCase()).join(" and ")+".":"No extras."),l=(t.checks||[]).map(d=>d.text).join(", ");return[["hero","Hero","I play as "+e+".","Who you play. The AI needs to know who moves."],["goal","Goal",n,"How to win. Without a goal, it\u2019s just wandering."],["challenge","Challenge",o&&/ganondorf|gohma|darklink/.test(t.challenge.id)?a+" is the boss.":(t.challenge.count?t.challenge.count+" ":"")+a+" get in my way.","What makes it hard. That\u2019s what makes it fun."],["lose","Lose",i,"How you can lose. It makes winning exciting."],["controls","Controls",r,"Which keys or taps do what."],["world","World","It happens in "+(c?c.label:"Kokiri Forest")+", with "+({field:"happy",temple:"mysterious",boss:"epic",calm:"calm"}[t.world.music]||"happy")+" music.","The place and the music set the mood."],["extras","Extras",h,"Fun extras, if any."],["test","Test",l?"Done when: "+l+".":"Done when it works.","How we check it works. Done means testable!"]].map(([d,p,y,M])=>({key:d,label:p,text:t.lines[d]||y,why:M}))}function bo(t){return bn(t).map(e=>e.label+": "+e.text).join(`
`)}function ar(t){let e=X(),o=s("div",{class:"kid-settings","data-kid":"settings"},s("label",{class:"kid-switch"},s("span",null,"\u{1F50A} Sound and music"),s("input",{type:"checkbox",checked:e.sound||e.music,onChange:a=>{let n=X();n.sound=n.music=a.target.checked,ce(n),Ft(n),n.music&&ve("hub")}})),Me(Object.values(St).map(a=>({id:a.id,label:a.id==="hyrule"?"Hyrule look":"Starlit Grove look",emoji:a.id==="hyrule"?"\u{1F5E1}\uFE0F":"\u2728"})),so(),a=>{let n=X();n.skin=a,ce(n),At(a)},{label:"Look",cls:"look2"}),S("\u{1F512} For grown-ups",()=>{let a=document.querySelector(".modal-back");a&&a.remove(),t("#/parent")},"kid-btn"));ke({title:"Settings",body:o,cls:"kid-modal",actions:[{label:"Done",primary:!0,onClick:()=>{t(location.hash,!0)}}]})}var Vl=t=>({v:1,idea:String(t.idea||"").slice(0,80),ideaCard:t.ideaCard,hero:t.hero,goal:t.goal,challenge:t.challenge,lose:t.lose,controls:t.controls,world:t.world,extras:t.extras,speed:t.speed,enemySpeed:t.enemySpeed,title:t.title});function kn(t,e,o){(o?Ki(Vl(o)):ta(e)).then(a=>{let n="";if(a.length<=2200)try{let r=za(0,"L");r.addData(a),r.make(),n=r.createSvgTag({cellSize:3,margin:2})}catch{n=""}$("sendToPhone",{projectId:t.id,qr:!!n,chars:a.length}),setTimeout(()=>he("phone"),800);let i=String(t.name||"my-game").replace(/[^\w-]+/g,"-").toLowerCase()+".html";ke({title:"Play on your phone",cls:"kid-modal",body:s("div",{class:"send-phone","data-kid":"phone"},n?s("div",null,s("div",{class:"qr",html:n}),s("p",{class:"kid-say"},"Point the phone camera here.")):s("div",null,s("p",{class:"kid-say"},"Too big for a code. Download it, then AirDrop it."),S("\u2B07 Download",()=>Ye(i,Tt(e,t.name),"text/html"),"kid-btn"))),actions:[{label:"Done",primary:!0}]})})}function sr(t,e){let o=s("input",{class:"inp big kid-input",placeholder:"Your hero nickname",maxlength:16,autocomplete:"off","aria-label":"Nickname"}),a=()=>{let n=o.value.trim().replace(/[<>]/g,"").slice(0,16);if(!n){o.focus();return}let i=X();i.nickname=n,ce(i);let r=J();r.started=Date.now(),fe(r),_("fairy"),e("#/home")};o.addEventListener("keydown",n=>{n.key==="Enter"&&a()}),D(t).append(be({name:"welcome",nav:e,gear:!1,q:"What should I call you?",say:"Hey, I\u2019m Navi!",body:[s("h2",{class:"logo kid-logo"},"Code Quest"),s("img",{class:"kid-hero",src:U("char.link"),alt:""}),o,s("div",{class:"kid-row"},ie("Start my quest \u25B6",a,"primary huge"))]})),setTimeout(()=>o.focus(),50)}function Zl(t){let e=t.design||{},o=Be[e.world&&e.world.id||e.picks&&e.picks.world]||Be.forest,a=ct[e.hero&&e.hero.id||"link"]||ct.link,n=s("span",{class:"thumb"});if(o.art){let i=U(o.art);i&&(n.style.backgroundImage='url("'+i+'")')}else o.css&&(n.style.background=o.css);return n.appendChild(Ut({art:a.art,emoji:a.emoji},"thumb-hero")),s("span",{class:"thumb-wrap"},n,s("span",{class:"thumb-name"},t.name))}async function vn(t,e){ve("hub");let o=X(),a=(await V.all("projects")).filter(i=>i.v2).sort((i,r)=>r.updatedAt-i.updatedAt),n=s("div",{class:"shelf",role:"group","aria-label":"My games"},a.length?a.slice(0,8).map(i=>S(Zl(i),()=>e("#/game/"+i.id),"shelf-item",{title:i.name})):s("div",{class:"shelf-empty"},"\u{1F3AE}  Your games will live here."),Jo("shelf_chest",s("img",{src:U("item.chest"),alt:""}),"shelf-secret"));D(t).append(be({name:"home",nav:e,say:"Hi, "+(o.nickname||"hero")+"! What shall we do?",title:"Code Quest",body:[s("div",{class:"kid-home"},s("img",{class:"home-hero2",src:U("char.link"),alt:""}),ie("\u{1F3AE}  Make a game",()=>e("#/make/new"),"primary mega make-btn"),ie("\u2728  Learn the magic",()=>e("#/learn"),"learn-btn"),s("div",{class:"shelf-wrap"},s("h2",{class:"shelf-title"},"My games"),n))]})),Xo(t.querySelector('[data-kid="home"] .kid-navi img'),"navi_tap",3),qt()}_e();Ve();it();Fe();var vo={link:"Link",navi:"Navi",saria:"Saria",zelda:"Zelda",cucco:"Cucco",darklink:"Dark Link"},gt={keese:["Keese","Keese"],octorok:["Octorok","Octoroks"],skulltula:["Skulltula","Skulltulas"],tektite:["Tektite","Tektites"],fireballs:["Fireball","Fireballs"],lava:["Lava","Lava"],walls:["Stone block","Stone blocks"],ganondorf:["Ganondorf","Ganondorf"],gohma:["Gohma","Gohma"],darklink:["Dark Link","Dark Link"]},Jl={fireballs:"fireball",walls:"wall"},Ja=["ganondorf","gohma","darklink"],ra={rupee:["rupee","rupees"],heart:["heart","hearts"],key:["key","keys"],star:["star","stars"]},Zt=["forest","temple","fire","water","night","sky"],Sn={forest:"the forest",temple:"the temple",fire:"the Fire Temple",water:"the Water Temple",night:"the night",sky:"the sky"},Za=["field","temple","boss","calm"],Xl=["score","powerup","levels","timer","sparkles"],An={forest:"field",temple:"temple",fire:"boss",water:"calm",night:"calm",sky:"field"},mt=(t,e,o)=>e.includes(t)?t:o,ko=(t,e,o,a)=>{let n=Number(t);return Number.isFinite(n)?Math.max(e,Math.min(o,Math.round(n*100)/100)):a},ia=(t,e)=>String(t??"").replace(/[\u0000-\u001f<>`$\\{}]/g,"").replace(/\s+/g," ").trim().slice(0,e),$l=t=>t.charAt(0).toUpperCase()+t.slice(1),ec=t=>JSON.parse(JSON.stringify(t||{}));function na(t){return t&&typeof t=="object"?t.id:t}function Tn(t){t=t&&typeof t=="object"?t:{};let e=t.hero||{},o=t.goal||{},a=t.challenge||{},n=t.lose||{},i=t.world||{},r=mt(na(e),Object.keys(vo),"link"),c=(Array.isArray(t.extras)?t.extras:[]).filter(l=>Xl.includes(l)).filter((l,u,d)=>d.indexOf(l)===u).slice(0,2),h=mt(na(i),Zt,"forest");return{v:1,idea:ia(t.idea,200),ideaCard:mt(t.ideaCard,["collect","lava","maze","boss","space","catch"],""),hero:{id:r,name:ia(e.name,18)||vo[r],own:ia(e.own,40)},goal:{id:mt(na(o),["collect","reach","survive","boss","catch","score"],"collect"),count:ko(o.count,1,60,10),item:mt(o.item,Object.keys(ra),"rupee")},challenge:{id:mt(na(a),Object.keys(gt),"keese"),count:ko(a.count,1,8,3)},lose:{id:mt(na(n),["hearts","time","onehit"],"hearts"),hearts:ko(n.hearts,1,10,3),seconds:ko(n.seconds,10,300,60)},controls:mt(t.controls,["arrows","jump","mouse","shoot"],"arrows"),world:{id:h,music:mt(i.music,Za,An[h])},extras:c,speed:ko(t.speed,.5,2.5,1),enemySpeed:ko(t.enemySpeed,.5,2.5,1),title:ia(t.title,32)}}var tc=[[/shoot|space|laser|blast|arrow/,"shooter"],[/jump|platform|lava|run/,"platformer"],[/maze|escape|labyrinth/,"arena"],[/boss|fight|battle|ganon/,"arena"],[/catch|fall|drop/,"catcher"],[/dodge|avoid|survive/,"dodge"]];function Xa(t){let e=Tn(t),a={collect:"collect",lava:"platformer",maze:"arena",boss:"arena",space:"shooter",catch:"catcher"}[e.ideaCard];if(!a){let n=e.idea.toLowerCase();for(let[i,r]of tc)if(i.test(n)){a=r;break}}return a||(a={boss:"arena",catch:"catcher",survive:"dodge"}[e.goal.id]||"collect"),e.goal.id==="survive"&&(a==="collect"||a==="catcher")&&(a="dodge"),a}function oc(t){if(t.ideaCard==="maze")return"maze";if(t.ideaCard==="boss")return"boss";let e=t.idea.toLowerCase();return/maze|escape|labyrinth/.test(e)?"maze":/boss|fight|battle/.test(e)||t.goal.id==="boss"||Ja.includes(t.challenge.id)?"boss":"maze"}function la(t){let e=Tn(t),o=Xa(e),a=o==="arena"?oc(e):"",n=e.lose.id;o==="dodge"&&n==="time"&&(n="hearts");let i=0;n==="time"?i=e.lose.seconds:e.extras.includes("timer")&&o!=="dodge"&&(i=e.lose.seconds||60);let r=e.goal.count;o==="dodge"?r=Math.max(5,Math.min(60,r<10?r*3:r)):o==="arena"&&a==="boss"?r=Math.max(3,Math.min(30,r)):r=Math.max(1,Math.min(30,r));let c=o==="platformer"&&e.goal.id==="reach"?"reach":e.goal.id,h=Ja.includes(e.challenge.id)?e.challenge.id:"ganondorf";return{d:e,genre:o,mode:a,loseBy:n,timeLimit:i,goal:c,goalCount:r,boss:h,heroName:e.hero.name,enemy:e.challenge.id,enemyArt:Jl[e.challenge.id]||e.challenge.id,enemyName:gt[e.challenge.id][0],enemyPlural:gt[e.challenge.id][1],bossName:gt[h][0],item:e.goal.item,hearts:n==="onehit"?1:e.lose.hearts}}function Bt(t){let e=la(t),o=e.d;if(o.title)return o.title;let a=e.heroName,n=a+(/s$/i.test(a)?"'":"'s"),i={rupee:"Rupee Rush",heart:"Heart Hunt",key:"Key Quest",star:"Star Dash"}[e.item];return{collect:n+" "+i,dodge:a+" vs the "+e.enemyPlural,platformer:n+" "+(e.enemy==="lava"||o.world.id==="fire"?"Lava Leap":"Big Jump"),shooter:n+" "+(o.world.id==="sky"||o.world.id==="night"?"Star Blaster":"Light Blaster"),catcher:n+" "+$l(ra[e.item][0])+" Catch",arena:e.mode==="boss"?a+" vs "+e.bossName:n+" Maze Escape"}[e.genre].slice(0,32)}function ac(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ua(t){return"'"+String(t).replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/</g,"\\u003c")+"'"}function sc(t,e){let o=t.d,a=o.extras;return["// MY GAME \u2014 made with Code Quest","// Change the numbers and words below, then press Play to see what happens!","const GAME = {","  title: "+Ua(e)+",          // the name of my game","  genre: '"+t.genre+"',              // the kind of game","  mode: '"+(t.mode||"")+"',                 // maze or boss (arena games only)","  hero: '"+o.hero.id+"',                // who I play as","  heroName: "+Ua(t.heroName)+",            // my hero's name","  enemy: '"+t.enemy+"',              // who gets in my way","  enemyName: "+Ua(t.enemyName)+",","  enemyCount: "+o.challenge.count+",                 // how many enemies","  boss: '"+t.boss+"',            // the big boss","  bossName: "+Ua(t.bossName)+",","  goal: '"+t.goal+"',              // what I must do to win","  goalCount: "+t.goalCount+",                 // how many to win (seconds in a survive game)","  item: '"+t.item+"',                // what I collect","  hearts: "+t.hearts+",                     // hearts at the start","  loseBy: '"+t.loseBy+"',             // hearts, time or onehit","  timeLimit: "+t.timeLimit+",                 // seconds on the clock (0 = no clock)","  speed: "+Math.round(140*o.speed)+",                   // how fast my hero runs","  enemySpeed: "+Math.round(60*o.enemySpeed)+",               // how fast the enemies move","  world: '"+o.world.id+"',             // where my game happens","  music: '"+o.world.music+"',              // the song that plays","  extras: { score: "+a.includes("score")+", powerup: "+a.includes("powerup")+", levels: "+a.includes("levels")+", timer: "+(t.timeLimit>0)+", sparkles: "+a.includes("sparkles")+" },   // bonus stuff","  controls: '"+o.controls+"'            // arrows, jump, mouse or shoot","};"].join(`
`)}var nc=String.raw`
// ===== THE BOXES THAT REMEMBER THE GAME =====
const W = 480, H = 320;            // the screen is 480 wide and 320 tall
const TOP = 28;                    // the top bar (hearts, goal) is above this line
let player = null;                 // our hero: x, y, w (width), h (height)
let hearts = 0;                    // hearts left
let score = 0;                     // points
let goalLeft = GOAL_TOTAL;         // how many more until YOU WIN
let won = false, lost = false;     // did we win? did we lose?
let level = 1;                     // which level we are on
let clock = 0;                     // seconds played so far
let timeLeft = GAME.timeLimit;     // seconds left on the clock
let hurtTimer = 0;                 // after a hit the hero blinks and is safe for a moment
let enemies = [];                  // everyone and everything that hurts
let items = [];                    // things to collect
let bullets = [];                  // rocks and fireballs flying at the hero
let shots = [];                    // light shots from the hero
let fairy = null;                  // the power-up fairy
let boost = 0;                     // seconds of super speed left
let banner = '', bannerTime = 0;   // big words in the middle of the screen
let endTime = 0, loseWhy = '';     // when (and why) the game ended
let camX = 0;                      // the camera (for side-scrolling)
let shotCount = 0, actions = 0;    // counters that Code Quest checks read
let mouseOn = false, lastMX = 0, lastMY = 0;
let stars = [];
const MAX_HEARTS = GAME.loseBy === 'onehit' ? 1 : GAME.hearts;
const FOE_ART = { fireballs: 'fireball', walls: 'wall' }[GAME.enemy] || GAME.enemy;   // the enemy picture
const FOE_IS_BOSS = ['ganondorf', 'gohma', 'darklink'].indexOf(GAME.enemy) >= 0;
const ITEM_ART = { rupee: 'rupee', heart: 'heart', key: 'key', star: 'star' }[GAME.item] || 'rupee';
const DARK = GAME.world === 'temple' || GAME.world === 'fire' || GAME.world === 'night';
const COLORS = ['green', 'blue', 'red', 'gold', 'purple'];

// ===== LITTLE HELPERS =====
let seed = 1;
function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }   // the same "random" layout every game
function center(o) { return { x: o.x + o.w / 2, y: o.y + o.h / 2 }; }
function putOn(a, b) { a.x = b.x + b.w / 2 - a.w / 2; a.y = b.y + b.h / 2 - a.h / 2; }  // move a right on top of b
function small(o, m) { return { x: o.x + m, y: o.y + m, w: o.w - m * 2, h: o.h - m * 2 }; } // a smaller box, so touches feel fair
function nearest(list, from) {
  let best = null, bd = 1e9;
  for (const o of list) { if (o.dead || o.got) continue; const d = Q.dist(o, from); if (d < bd) { bd = d; best = o; } }
  return best;
}
function say(words, sec) { banner = words; bannerTime = sec || 1.6; }
function heroSpeed() { return GAME.speed * (boost > 0 ? 1.6 : 1); }
function alive(list) { return list.filter(function (o) { return !o.dead; }); }

// ===== WINNING, LOSING AND GETTING HURT =====
function hurt(why) {
  if (won || lost || hurtTimer > 0) return;
  hurtTimer = 1.1;
  Q.sound('hurt'); Q.shake(5, 0.25);
  if (player) Q.particles(player.x + player.w / 2, player.y + player.h / 2, { color: '#ff5a6a', count: 16, speed: 120 });
  if (GAME.loseBy === 'time') {            // in a race against time, a hit costs 3 seconds
    timeLeft = Math.max(0, timeLeft - 3); say('-3 seconds!', 0.8);
    if (timeLeft <= 0) loseGame('Time ran out!');
    return;
  }
  hearts--;
  if (hearts <= 0) { hearts = 0; loseGame(why || 'Out of hearts!'); }
}
function gotGoal(x, y) {
  if (won || lost) return;
  goalLeft = Math.max(0, goalLeft - 1);
  score += 10;
  Q.sound(GAME.item === 'rupee' ? 'rupee' : 'coin');
  Q.particles(x, y, { color: '#ffe066', count: GAME.extras.sparkles ? 28 : 12, speed: 110 });
  checkProgress();
}
function checkProgress() {
  if (won || lost) return;
  if (goalLeft <= 0) { winGame(); return; }
  if (LEVEL_AT > 0 && level === 1 && goalLeft <= LEVEL_AT) { level = 2; Q.sound('door'); say('Level 2!', 2); startLevel(true); }
}
function winGame() {
  if (won || lost) return;
  won = true; endTime = Q.time;
  Q.sound('chest'); Q.after(0.5, function () { Q.sound('win'); });
  Q.particles(W / 2, 150, { color: '#ffe066', count: 50, speed: 180, life: 1.2 });
  Q.shake(3, 0.2);
}
function loseGame(why) {
  if (won || lost) return;
  lost = true; loseWhy = why || ''; endTime = Q.time;
  Q.sound('lose'); Q.shake(6, 0.35);
}
function startGame() {
  score = 0; level = 1; won = false; lost = false; clock = 0; hearts = MAX_HEARTS; timeLeft = GAME.timeLimit;
  goalLeft = GOAL_TOTAL; hurtTimer = 0; boost = 0; enemies = []; items = []; bullets = []; shots = []; fairy = null; camX = 0;
  lastMX = Q.mouse.x; lastMY = Q.mouse.y; mouseOn = false;
  startLevel(false);
  say(GAME.title, 2.4);
}

// ===== THE MOUSE (or a finger on a phone) =====
function trackMouse() {
  if (GAME.controls === 'mouse' && (Q.mouse.x !== lastMX || Q.mouse.y !== lastMY || Q.mouse.down)) mouseOn = true;
  lastMX = Q.mouse.x; lastMY = Q.mouse.y;
  if (Q.key('left') || Q.key('right') || Q.key('up') || Q.key('down')) mouseOn = false;   // arrows always work too
}

// ===== THE POWER-UP FAIRY =====
function placeFairy(x, y) { fairy = GAME.extras.powerup ? { x: x, y: y, w: 22, h: 22 } : null; }
function checkFairy() {
  if (!fairy || !player || !Q.hit(player, fairy)) return;
  boost = 6;
  if (hearts < MAX_HEARTS) hearts++;
  Q.sound('magic'); say('Fairy power! Super speed!', 1.4);
  Q.particles(fairy.x + 11, fairy.y + 11, { color: '#bfe6ff', count: 24, speed: 120 });
  fairy = null;
}
function drawFairy() {
  if (!fairy) return;
  const b = Math.sin(Q.time * 3) * 4;
  Q.glow(fairy.x + 11, fairy.y + 11 + b, 26, '#9fd8ff', 0.5);
  Q.sprite('fairy', fairy.x, fairy.y + b, 22, 22);
}

// ===== LIGHT SHOTS (from the hero) AND BULLETS (at the hero) =====
function fireShot(x, y, vx, vy) {
  shots.push({ x: x - 6, y: y - 6, w: 12, h: 12, vx: vx, vy: vy, life: 1.4 });
  shotCount++; actions++;
  Q.sound('shoot');
}
function moveShots(dt, onHit) {
  for (let i = shots.length - 1; i >= 0; i--) {
    const s = shots[i];
    s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
    let gone = s.life <= 0 || s.x < -20 || s.x > camX + W + 20 || s.y < -20 || s.y > H + 20;
    for (const e of enemies) {
      if (gone || e.dead || e.kind === 'lava') continue;
      if (Q.hit(s, e)) { gone = true; onHit(e); }
    }
    if (gone) shots.splice(i, 1);
  }
}
function zap(e) {   // a light shot hits an enemy
  e.hp = (e.hp || 1) - 1;
  Q.particles(e.x + e.w / 2, e.y + e.h / 2, { color: '#bfe9ff', count: 14, speed: 120 });
  Q.sound('hit');
  if (e.hp <= 0) { e.dead = true; score += 5; }
}
function shoot(dx, dy) {   // the hero throws a ball of light
  const c = center(player), d = Math.sqrt(dx * dx + dy * dy) || 1;
  fireShot(c.x, c.y, dx / d * 360, dy / d * 360);
}
function moveBullets(dt) {
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    if (player && !(player.hop > 0) && Q.hit(small(b, 3), small(player, 4))) { hurt(); bullets.splice(i, 1); continue; }
    if (b.life <= 0) bullets.splice(i, 1);
  }
}
function throwAt(from, art, speed) {   // an enemy throws a rock or a fireball at the hero
  const a = center(from), c = center(player), dx = c.x - a.x, dy = c.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
  bullets.push({ x: a.x - 7, y: a.y - 7, w: 14, h: 14, vx: dx / d * speed, vy: dy / d * speed, art: art, life: 4 });
}
function drawShots() {
  for (const s of shots) { Q.glow(s.x + 6, s.y + 6, 18, '#9be7ff', 0.6); Q.sprite('light', s.x - 5, s.y - 5, 22, 22); }
  for (const b of bullets) {
    if (b.art === 'fireball') Q.glow(b.x + 7, b.y + 7, 18, '#ff8a2a', 0.5);
    Q.sprite(b.art, b.x - 3, b.y - 3, 20, 20);
  }
}

// ===== DRAWING THE HERO AND THE ENEMIES =====
function drawHero(o) {
  o = o || {};
  const up = player.hop > 0 ? Math.sin(player.hop / 0.55 * Math.PI) * 14 : 0;   // hopping lifts the hero
  if (up) Q.circle(player.x + player.w / 2, player.y + player.h, 8, 'rgba(0,0,0,0.25)');
  if (boost > 0) Q.glow(player.x + player.w / 2, player.y + player.h / 2, player.w * 1.3, '#9fd8ff', 0.4);
  const blink = hurtTimer > 0 && Math.floor(Q.time * 16) % 2 === 0;
  Q.sprite(GAME.hero, player.x, player.y - up, player.w, player.h, { flip: player.face < 0, walk: !!player.walking, attack: !!o.attack, shadow: !up, alpha: blink ? 0.3 : 1 });
}
function drawFoe(e) {
  if (e.dead) return;
  const art = e.art || FOE_ART, c = center(e);
  if (e.thread) Q.line(c.x, TOP, c.x, e.y + 4, 'rgba(230,230,230,0.5)', 1);
  if (art === 'fireball') Q.glow(c.x, c.y, e.w, '#ff8a2a', 0.55);
  if (art === 'lava') { drawLava(e.x, e.y, e.w, e.h, true); return; }
  if (e.flash > 0) Q.glow(c.x, c.y, e.w, '#ffffff', 0.6);
  Q.sprite(art, e.x, e.y - (e.z || 0), e.w, e.h, { flip: (e.vx || 0) < 0, walk: true, c: e.id, shadow: art !== 'wall' && art !== 'fireball' && art !== 'keese' });
}

// bubbling lava (a round pool, or a strip for pits and floors)
function drawLava(x, y, w, h, round) {
  const g = Q.ctx();
  Q.glow(x + w / 2, y + h / 2, Math.max(w, h) * 0.9, '#ff6a10', 0.35 + Math.sin(Q.time * 3 + x) * 0.08);
  g.save();
  g.beginPath();
  if (round) g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); else g.rect(x, y, w, h);
  g.clip();
  Q.sprite('lava', x, y, w, h, { c: x / 32 });
  const lg = g.createLinearGradient(0, y, 0, y + h); lg.addColorStop(0, 'rgba(255,220,120,0.85)'); lg.addColorStop(0.25, 'rgba(255,120,20,0.55)'); lg.addColorStop(1, 'rgba(120,20,0,0.75)');
  g.fillStyle = lg; g.fillRect(x, y, w, h);
  for (let i = 0; i < Math.max(2, w / 16); i++) { const bx = x + ((i * 37 + Q.time * 12) % w), by = y + h * 0.3 + Math.sin(Q.time * 2 + i) * h * 0.2; Q.circle(bx, by, 2 + (i % 3), 'rgba(255,240,170,0.7)'); }
  g.restore();
}

// ===== THE WORLD (background) =====
function makeStars() { seed = 99; stars = []; for (let i = 0; i < 80; i++) stars.push({ x: rnd() * W, y: rnd() * H * 0.75, r: 0.5 + rnd() * 1.4, p: rnd() * 6 }); }
function paintSky(top, bottom) { const g = Q.ctx(), gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function hills(color, base, amp, len, shift) {
  const g = Q.ctx();
  g.fillStyle = color; g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 8; x += 8) { const t = (x + shift) / len; g.lineTo(x, base + Math.sin(t) * amp + Math.sin(t * 2.7) * amp * 0.35); }
  g.lineTo(W, H); g.closePath(); g.fill();
}
function loop(x, size) { return ((x % size) + size) % size; }
function drawWorld(cx) {
  cx = cx || 0;
  const w = GAME.world, g = Q.ctx();
  Q.bg('bg.' + w, '#183a26');            // the painted world picture (when the Hyrule kit is here)
  if (window.ASSETS && window.ASSETS['bg.' + w]) { Q.rect(0, 0, W, H, 'rgba(0,0,0,0.22)'); return; }
  if (w === 'forest') {                  // no picture? paint the world with shapes
    paintSky('#3b7f62', '#cfe9a8');
    Q.glow(380, 60, 90, '#fff2b0', 0.5);
    hills('#5d9a5a', 150, 16, 70, cx * 0.15);
    for (let i = 0; i < 10; i++) {                  // trees of different sizes
      const x = loop(i * 67 + (i * 29) % 23 - cx * 0.35, 670) - 70, s = 0.7 + ((i * 37) % 10) / 16, top = 150 - s * 50;
      const leaf = i % 3 === 0 ? '#2b6236' : i % 3 === 1 ? '#336f3c' : '#285a31';
      g.fillStyle = '#3a2a1a'; g.fillRect(x + 22 - 4 * s, top + 10, 8 * s + 2, 230 - top);
      Q.circle(x + 26, top, 30 * s, leaf); Q.circle(x + 26 - 20 * s, top + 18 * s, 20 * s, leaf); Q.circle(x + 26 + 20 * s, top + 18 * s, 20 * s, leaf);
      Q.circle(x + 20 - 6 * s, top - 10 * s, 11 * s, 'rgba(255,255,220,0.09)');
    }
    hills('#3e7d3e', 232, 10, 40, cx * 0.6);
    hills('#356f35', 270, 6, 28, cx);
  } else if (w === 'temple') {
    paintSky('#15121e', '#3b3446');
    for (let i = 0; i < 7; i++) {
      const x = loop(i * 96 - cx * 0.4, 672) - 70;
      g.fillStyle = 'rgba(120,108,140,0.35)'; g.fillRect(x, 40, 34, 260);
      g.fillStyle = 'rgba(170,158,190,0.35)'; g.fillRect(x - 6, 36, 46, 10); g.fillRect(x - 6, 282, 46, 10);
    }
    g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, 292, W, 28);
  } else if (w === 'fire') {
    paintSky('#1c0503', '#7a2a10');
    hills('#3a0f08', 170, 30, 50, cx * 0.2);
    hills('#24090a', 232, 22, 35, cx * 0.5);
    const lg = g.createLinearGradient(0, 250, 0, H); lg.addColorStop(0, 'rgba(255,120,30,0)'); lg.addColorStop(1, 'rgba(255,120,30,0.55)');
    g.fillStyle = lg; g.fillRect(0, 250, W, 70);
  } else if (w === 'water') {
    paintSky('#0d4a7a', '#06192c');
    for (let i = 0; i < 5; i++) {
      const x = 30 + i * 110 + Math.sin(Q.time * 0.6 + i) * 20;
      g.fillStyle = 'rgba(180,230,255,0.07)'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 40, 0); g.lineTo(x + 120, H); g.lineTo(x + 60, H); g.closePath(); g.fill();
    }
    for (let i = 0; i < 10; i++) { const x = loop(i * 53 - cx * 0.5, 530) - 25; Q.line(x, H, x + Math.sin(Q.time * 2 + i) * 8, H - 40 - (i % 3) * 14, '#1f7a5a', 4); }
    hills('#0b2c4a', 280, 8, 30, cx * 0.5 + Q.time * 10);
  } else if (w === 'night') {
    paintSky('#050818', '#1d2b5a');
    for (const s of stars) { g.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(Q.time * 1.5 + s.p)); Q.circle(loop(s.x - cx * 0.05, W), s.y, s.r, '#ffffff'); }
    g.globalAlpha = 1;
    Q.glow(390, 62, 60, '#dfe8ff', 0.45);
    g.save(); g.beginPath(); g.arc(390, 62, 18, 0, Math.PI * 2); g.clip();          // a crescent moon
    g.fillStyle = '#f4f1dc'; g.beginPath(); g.rect(370, 42, 40, 40); g.arc(399, 55, 15, 0, Math.PI * 2, true); g.fill(); g.restore();
    hills('#0d1430', 222, 18, 60, cx * 0.2);
    hills('#080d22', 264, 10, 36, cx * 0.5);
  } else {
    paintSky('#5bb8f5', '#e3f5ff');
    Q.glow(80, 60, 70, '#fff6c8', 0.7); Q.circle(80, 60, 22, '#fff8d8');
    for (let i = 0; i < 6; i++) { const x = loop(i * 100 - cx * 0.3 - Q.time * 8 * (1 + i % 3), 600) - 80; Q.sprite('cloud', x, 40 + (i * 47) % 200, 90, 60); }
  }
}
// floating leaves, bubbles or embers, and darkness with lights in temples, fire and at night
function atmosphere(lights) {
  const w = GAME.world;
  if (w === 'forest') Q.ambience('leaves');
  if (w === 'water') Q.ambience('bubbles');
  if (w === 'fire') Q.ambience('embers');
  if (w === 'night') Q.ambience('fireflies');
  if (w === 'sky') Q.ambience('dust', { color: '#ffffff' });
  if (DARK) Q.lighting({ darkness: w === 'night' ? 0.42 : 0.5, color: w === 'fire' ? '#1a0500' : '#070512', lights: lights });
}

// ===== THE TOP BAR, BIG WORDS AND THE END SCREENS =====
function drawHUD() {
  const g = Q.ctx();
  g.fillStyle = 'rgba(8,10,18,0.6)'; g.fillRect(0, 0, W, 26);
  g.fillStyle = 'rgba(201,166,70,0.6)'; g.fillRect(0, 26, W, 1);
  let x = 8;
  if (GAME.loseBy !== 'time') { for (let i = 0; i < MAX_HEARTS; i++) { Q.sprite('heart', x, 5, 16, 16, { empty: i >= hearts }); x += 18; } x += 8; }
  const icon = goalIcon();
  if (icon) { Q.sprite(icon, x, 4, 18, 18, { color: 'green' }); x += 22; }
  Q.text(goalText(), x, 14, { size: 14, color: '#fff3d6' });
  let rx = W - 8;
  if (GAME.timeLimit > 0) { const t = Math.ceil(timeLeft); Q.text('Time ' + t, rx, 14, { size: 14, align: 'right', color: t <= 10 ? '#ff8a8a' : '#bfe6ff' }); rx -= 72; }
  if (GAME.extras.score) { Q.text('Score ' + score, rx, 14, { size: 14, align: 'right', color: '#ffe58a' }); rx -= 92; }
  if (GAME.extras.levels) Q.text('Level ' + level, rx, 14, { size: 13, align: 'right', color: '#d8f5c8' });
}
function drawBanner() {
  if (bannerTime <= 0 || won || lost) return;
  const a = Math.min(1, bannerTime / 0.4), g = Q.ctx();
  g.fillStyle = 'rgba(10,8,4,' + (0.45 * a) + ')'; g.fillRect(0, 54, W, 36);
  Q.text(banner, W / 2, 72, { size: 26, align: 'center', font: 'serif', gradient: ['#fff4c2', '#e0a020'], stroke: '#2a1804', alpha: a });
}
function drawEnd() {
  if (!won && !lost) return;
  const g = Q.ctx(), t = Q.time - endTime;
  g.fillStyle = won ? 'rgba(20,14,4,0.62)' : 'rgba(10,6,16,0.68)'; g.fillRect(0, 0, W, H);
  if (won) {
    Q.glow(W / 2, 150, 95 + Math.sin(Q.time * 3) * 8, '#ffd36a', 0.45);
    Q.sprite('chest', W / 2 - 40, 110, 80, 80, { open: true });
    Q.text('YOU WIN!', W / 2, 70, { size: 46, align: 'center', font: 'serif', gradient: ['#fff4c2', '#e0a020'], stroke: '#3a2204' });
    Q.text(GAME.heroName + ' did it!' + (GAME.extras.score ? '   Score: ' + score : ''), W / 2, 220, { size: 18, align: 'center', color: '#fff3d6' });
  } else {
    Q.sprite(GAME.hero, W / 2 - 26, 112, 52, 52, { alpha: 0.9 });
    Q.text('Try again!', W / 2, 74, { size: 42, align: 'center', font: 'serif', gradient: ['#ffe0e0', '#ff5a6a'], stroke: '#2a0408' });
    Q.text(loseWhy, W / 2, 200, { size: 17, align: 'center', color: '#ffd6d6' });
  }
  if (t > 0.6) Q.text('Press space or tap to play again', W / 2, 270, { size: 15, align: 'center', color: '#ffffff', alpha: 0.6 + 0.4 * Math.sin(Q.time * 4) });
}

// ===== TEST TOOLS: Code Quest uses these to check the game really works =====
window.questTools = {
  goal: function () { if (won || lost) return false; hurtTimer = Math.max(hurtTimer, 0.6); goalStep(); return true; },        // one real step toward winning
  touchEnemy: function () { if (won || lost) return false; hurtTimer = 0; if (player) player.hop = 0; touchStep(); return true; }, // bump into an enemy
  skip: function (sec) { sec = Number(sec) || 1; if (won || lost) return false; clock += sec; if (GAME.timeLimit > 0) timeLeft -= sec; if (typeof skipStep === 'function') skipStep(sec); return true; },
  near: function () { if (won || lost) return false; hurtTimer = Math.max(hurtTimer, 0.5); if (typeof nearStep === 'function') nearStep(); return true; },   // stand next to the boss
  power: function () { if (fairy && player) { putOn(player, fairy); return true; } return false; }
};
function report() {   // share the game state with Code Quest every frame
  Q.quest({
    player: player ? { x: Math.round(player.x), y: Math.round(player.y) } : { x: 0, y: 0 },
    hearts: hearts, score: score, goalLeft: goalLeft, won: won, lost: lost,
    enemies: alive(enemies).length, time: Math.round(clock * 10) / 10, level: level, genre: GAME.genre,
    timeLeft: Math.round(timeLeft * 10) / 10, shots: shotCount, actions: actions, boost: boost > 0,
    bossHp: typeof bossHp === 'function' ? bossHp() : 0
  });
}
`,ic=String.raw`
// ===== THE GAME LOOP: update() and draw() run about 60 times every second =====
Q.game({
  w: W, h: H,
  init: function () {
    makeStars();
    startGame();
    Q.music(GAME.music);       // play the world's song
  },
  update: function (dt) {
    if (bannerTime > 0) bannerTime -= dt;
    if (won || lost) {
      if (Q.time - endTime > 0.6 && (Q.tap('a') || Q.tap('start') || Q.clicked())) startGame();   // play again!
    } else {
      clock += dt;
      if (hurtTimer > 0) hurtTimer -= dt;
      if (boost > 0) boost -= dt;
      if (GAME.timeLimit > 0) { timeLeft -= dt; if (timeLeft <= 0) { timeLeft = 0; loseGame('Time ran out!'); } }
      trackMouse();
      play(dt);
      checkFairy();
      if (GAME.extras.sparkles && player && Q.frame % 4 === 0) Q.particles(player.x + player.w / 2, player.y + player.h, { color: Q.pick(['#fff6b0', '#9fe7ff', '#ffb3f0']), count: 2, speed: 30, life: 0.5 });
    }
    report();
  },
  draw: function () {
    scene();
    drawHUD();
    drawBanner();
    drawEnd();
  }
});
`,xn=String.raw`
// ===== WALKING AROUND (seen from above) =====
function steer(dt, walls) {
  let dx = 0, dy = 0;
  if (Q.key('left')) dx -= 1;
  if (Q.key('right')) dx += 1;
  if (Q.key('up')) dy -= 1;
  if (Q.key('down')) dy += 1;
  if (mouseOn && dx === 0 && dy === 0) {           // follow the mouse or finger
    const c = center(player), mx = Q.mouse.x - c.x, my = Q.mouse.y - c.y, d = Math.sqrt(mx * mx + my * my);
    if (d > 6) { dx = mx / d; dy = my / d; }
  } else if (dx && dy) { dx *= 0.707; dy *= 0.707; }
  player.walking = dx !== 0 || dy !== 0;
  if (dx) player.face = dx < 0 ? -1 : 1;
  if (dx || dy) { player.dirX = dx; player.dirY = dy; }   // remember which way we look
  const sp = heroSpeed();
  Q.move(player, dx * sp * dt, dy * sp * dt, walls || []);
  player.x = Q.clamp(player.x, 0, W - player.w);
  player.y = Q.clamp(player.y, TOP, H - player.h);
  if (player.hop > 0) player.hop -= dt;
  if (player.cool > 0) player.cool -= dt;
}
// the A button (space bar): hop over danger or shoot light, depending on the controls
function actionButton() {
  if (!(Q.tap('a') || (GAME.controls === 'mouse' && Q.clicked()))) return;
  if (GAME.controls === 'jump' && !(player.hop > 0)) { player.hop = 0.55; actions++; Q.sound('jump'); }
  if (GAME.controls === 'shoot' && !(player.cool > 0)) { player.cool = 0.25; shoot(player.dirX || 1, player.dirY || 0); }
}
// a new enemy, ready to cause trouble
function makeFoe(x, y) {
  const s = FOE_IS_BOSS ? 40 : 28;
  const e = { x: x, y: y, w: s, h: s, vx: 0, vy: 0, t: Math.random() * 6, id: enemies.length + 1, kind: GAME.enemy, z: 0, hp: FOE_IS_BOSS ? 2 : 1, wait: Math.random() * 2 };
  if (e.kind === 'fireballs') { const a = Math.random() * 6.28; e.vx = Math.cos(a); e.vy = Math.sin(a); e.w = e.h = 24; }
  if (e.kind === 'lava') { e.w = 48; e.h = 40; }
  if (e.kind === 'walls') { e.w = e.h = 32; e.vx = Math.random() < 0.5 ? 1 : -1; e.hp = 3; }
  if (e.kind === 'skulltula') { e.base = y; e.thread = true; }
  return e;
}
function stepFoe(e, dx, dy, walls) {   // move, and tell us if a wall was in the way
  const ox = e.x, oy = e.y;
  Q.move(e, dx, dy, walls);
  e.x = Q.clamp(e.x, 0, W - e.w); e.y = Q.clamp(e.y, TOP, H - e.h);
  return Math.abs(e.x - ox - dx) > 0.5 || Math.abs(e.y - oy - dy) > 0.5;
}
// how each enemy moves
function moveFoe(e, dt, walls, maze) {
  const sp = GAME.enemySpeed * (level === 2 ? 1.25 : 1), c = center(player), ec = center(e);
  const tx = c.x - ec.x, ty = c.y - ec.y, d = Math.sqrt(tx * tx + ty * ty) || 1;
  e.t += dt;
  if (e.flash > 0) e.flash -= dt;
  if (e.kind === 'keese') {                          // Keese flutter toward you in wiggly lines
    e.vx = tx / d * sp * 1.1 + Math.cos(e.t * 3) * 50; e.vy = ty / d * sp * 1.1 + Math.sin(e.t * 4.3) * 50;
    e.x = Q.clamp(e.x + e.vx * dt, 0, W - e.w); e.y = Q.clamp(e.y + e.vy * dt, TOP, H - e.h);
  } else if (e.kind === 'fireballs') {               // fireballs bounce off everything
    const bx = stepFoe(e, e.vx * sp * 1.5 * dt, 0, walls); if (bx || e.x <= 0 || e.x >= W - e.w) e.vx = -e.vx;
    const by = stepFoe(e, 0, e.vy * sp * 1.5 * dt, walls); if (by || e.y <= TOP || e.y >= H - e.h) e.vy = -e.vy;
  } else if (e.kind === 'lava') {
    // lava pools stay still and bubble
  } else if (e.kind === 'walls') {                   // stone blocks slide back and forth
    if (stepFoe(e, e.vx * sp * dt, 0, walls) || e.x <= 0 || e.x >= W - e.w) e.vx = -e.vx;
  } else if (e.kind === 'skulltula' && !maze) {      // Skulltulas go up and down on their thread
    e.y = Q.clamp(e.base + Math.sin(e.t * 1.2) * 70, TOP + 4, H - e.h);
  } else if (e.kind === 'tektite') {                 // Tektites hop toward you
    e.wait -= dt;
    if (e.wait <= 0 && !e.jump) { e.jump = 0.6; e.vx = (tx / d + (Math.random() - 0.5)) * sp * 2.2; e.vy = (ty / d + (Math.random() - 0.5)) * sp * 2.2; }
    if (e.jump) { e.jump -= dt; e.z = Math.sin(Math.max(0, e.jump) / 0.6 * Math.PI) * 18; stepFoe(e, e.vx * dt, e.vy * dt, walls); if (e.jump <= 0) { e.jump = 0; e.z = 0; e.wait = 0.5 + Math.random() * 0.8; } }
  } else if (FOE_IS_BOSS && !maze) {                 // big bosses walk after you and throw fire
    stepFoe(e, tx / d * sp * 0.7 * dt, ty / d * sp * 0.7 * dt, walls);
    e.vx = tx;
    e.wait -= dt;
    if (e.wait <= 0) { e.wait = 2.6; throwAt(e, 'fireball', 150); }
  } else {                                           // Octoroks (and others) wander and spit rocks
    e.wait -= dt;
    if (e.wait <= 0 || !e.dir) { e.dir = Q.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); e.wait = 1 + Math.random() * 1.5; }
    e.vx = e.dir[0];
    if (stepFoe(e, e.dir[0] * sp * dt, e.dir[1] * sp * dt, walls)) e.dir = null;
    if (e.kind === 'octorok' || FOE_IS_BOSS) { e.spit = (e.spit || 2) - dt; if (e.spit <= 0 && d < 260) { e.spit = 2.6; throwAt(e, e.kind === 'octorok' ? 'rock' : 'fireball', 140); } }
  }
}
function touchFoes() {   // does any enemy touch the hero?
  if (player.hop > 0) return;
  for (const e of enemies) if (!e.dead && Q.hit(small(player, 4), small({ x: e.x, y: e.y - (e.z || 0), w: e.w, h: e.h }, 4))) hurt();
}
function heroLights() {
  const c = center(player), L = [{ x: c.x, y: c.y, r: 110, color: '#fff2c0', flicker: true }];
  for (const s of shots) L.push({ x: s.x + 6, y: s.y + 6, r: 50, color: '#9be7ff' });
  for (const b of bullets) if (b.art === 'fireball') L.push({ x: b.x + 7, y: b.y + 7, r: 40, color: '#ff8a2a' });
  for (const e of enemies) if (!e.dead && (e.kind === 'fireballs' || e.kind === 'lava')) L.push({ x: e.x + e.w / 2, y: e.y + e.h / 2, r: 70, color: '#ff7a1a' });
  return L;
}
`,rc=String.raw`
// ===== COLLECT: grab every GOAL item in the room before the enemies get you =====
const GOAL_TOTAL = GAME.goalCount;                                        // how many to collect
const LEVEL_AT = GAME.extras.levels ? Math.floor(GAME.goalCount / 2) : 0; // level 2 starts when this many are left
`,lc=String.raw`
// ===== COLLECT GAME =====
const BLOCK_ART = { forest: 'tree', night: 'tree', sky: 'cloud' }[GAME.world] || 'wall';   // what the room is made of
let blocks = [];
function goalText() { return GAME.item + ' ' + (GOAL_TOTAL - goalLeft) + '/' + GOAL_TOTAL; }
function goalIcon() { return ITEM_ART; }
function freeSpot(w, h, far) {   // find an empty place in the room
  for (let tries = 0; tries < 300; tries++) {
    const r = { x: 12 + rnd() * (W - 24 - w), y: TOP + 8 + rnd() * (H - TOP - 16 - h), w: w, h: h };
    if (blocks.some(function (b) { return Q.hit(small(r, -6), b); })) continue;
    if (items.some(function (it) { return !it.got && Q.hit(small(r, -4), it); })) continue;
    if (player && Q.dist(r, player) < (far || 60)) continue;
    return r;
  }
  return { x: W - 60, y: H - 60, w: w, h: h };
}
function startLevel(again) {
  seed = 7 + level * 13 + GAME.goalCount;
  player = { x: 24, y: 160, w: 24, h: 28, face: 1, hop: 0, cool: 0, dirX: 1, dirY: 0 };
  blocks = [];
  for (let i = 0; i < 4 + level * 2; i++) {        // rocks, trees or clouds you walk around
    const b = { x: 96 + Math.floor(rnd() * 11) * 32, y: TOP + 24 + Math.floor(rnd() * 7) * 36, w: 32, h: 32 };
    if (!blocks.some(function (o) { return Q.hit(small(b, -10), o); })) blocks.push(b);
  }
  items = [];
  const n = again ? goalLeft : goalLeft - LEVEL_AT;  // how many items in this room
  for (let i = 0; i < n; i++) { const r = freeSpot(20, 24, 50); r.c = i; items.push(r); }
  enemies = []; bullets = []; shots = [];
  const count = GAME.enemyCount + (level - 1);
  for (let i = 0; i < count; i++) { const s = freeSpot(FOE_IS_BOSS ? 40 : 30, FOE_IS_BOSS ? 40 : 30, 170); enemies.push(makeFoe(s.x, s.y)); }
  const f = freeSpot(22, 22, 120); placeFairy(f.x, f.y);
}
function play(dt) {
  steer(dt, blocks);
  actionButton();
  for (const it of items) if (!it.got && Q.hit(player, it)) { it.got = true; gotGoal(it.x + 10, it.y + 12); }
  for (const e of enemies) if (!e.dead) moveFoe(e, dt, blocks, false);
  moveBullets(dt);
  moveShots(dt, function (e) {
    zap(e);
    if (e.dead) Q.after(3, function () { if (!won && !lost) { const s = freeSpot(e.w, e.h, 170); e.x = s.x; e.y = s.y; e.base = s.y; e.dead = false; e.hp = 1; } });   // it comes back later
  });
  touchFoes();
}
function scene() {
  drawWorld(0);
  for (const b of blocks) Q.sprite(BLOCK_ART, b.x, b.y, 32, 32, { r: b.y, c: b.x, shadow: true });
  for (const it of items) {
    if (it.got) continue;
    const bob = Math.sin(Q.time * 3 + it.c) * 2;
    Q.glow(it.x + 10, it.y + 12, 18, '#fff3a0', 0.3);
    Q.sprite(ITEM_ART, it.x, it.y + bob, 20, 24, { color: COLORS[(level - 1) % 5], c: it.c, shadow: true });
  }
  drawFairy();
  for (const e of enemies) drawFoe(e);
  drawShots();
  drawHero();
  const L = heroLights();
  for (const it of items) if (!it.got) L.push({ x: it.x + 10, y: it.y + 12, r: 36, color: '#fff3a0' });
  atmosphere(L);
}
function goalStep() { const it = nearest(items, player); if (it) putOn(player, it); }
function touchStep() {
  const e = nearest(alive(enemies).concat(bullets), player);
  if (e) putOn(player, e); else enemies.push(makeFoe(player.x, player.y));
}
`,cc=String.raw`
// ===== DODGE: stay alive while danger flies in! =====
const GOAL_TOTAL = GAME.goalCount;                                        // seconds to survive
const LEVEL_AT = GAME.extras.levels ? Math.floor(GAME.goalCount / 2) : 0; // level 2 (faster!) starts halfway
`,dc=String.raw`
// ===== DODGE GAME =====
let survived = 0;       // seconds we have stayed alive
let spawnTimer = 0;     // time until the next danger
let boss = null;        // a boss who throws fire (if the enemy is a boss)
function goalText() { return 'Survive ' + Math.ceil(Math.max(0, GOAL_TOTAL - survived)) + 's'; }
function goalIcon() { return ''; }
function startLevel(again) {
  if (!again) {
    survived = 0;
    player = { x: W / 2 - 12, y: 190, w: 24, h: 28, face: 1, hop: 0, cool: 0, dirX: 1, dirY: 0 };
    enemies = [];
  }
  enemies = enemies.filter(function (e) { return e.still; });   // clear the flying danger, keep lava pools
  bullets = []; shots = [];
  spawnTimer = 0.8;
  if (!again && GAME.enemy === 'lava') {
    [[60, 70], [380, 80], [90, 250], [360, 240]].slice(0, Math.max(2, Math.min(4, GAME.enemyCount))).forEach(function (p, i) { enemies.push({ x: p[0], y: p[1], w: 48, h: 40, kind: 'lava', art: 'lava', still: true, id: i + 1 }); });
  }
  if (FOE_IS_BOSS) { boss = { x: W / 2 - 28, y: TOP + 6, w: 56, h: 56, kind: GAME.enemy, still: true, id: 99, t: 0 }; if (!again) enemies.push(boss); }
  placeFairy(W - 70, 120);
}
function spawnDanger() {
  const fast = GAME.enemySpeed * (level === 2 ? 2.4 : 1.8);
  if (GAME.enemy === 'walls') {                     // a wall slides in with a gap to slip through
    const gap = Math.floor(Math.random() * 6);
    for (let r = 0; r < 9; r++) if (r < gap || r > gap + 2) enemies.push({ x: W + 4, y: TOP + r * 32, w: 30, h: 30, vx: -fast * 0.8, vy: 0, kind: 'walls', id: r });
    return;
  }
  if (GAME.enemy === 'skulltula') {                 // Skulltulas drop from the ceiling
    enemies.push({ x: 20 + Math.random() * (W - 60), y: TOP - 20, w: 28, h: 28, vx: 0, vy: fast * 0.9, kind: 'skulltula', thread: true, id: Math.random() * 9 });
    return;
  }
  if (FOE_IS_BOSS) { throwAt(boss, 'fireball', fast * 1.1); return; }
  const side = Math.floor(Math.random() * 4);       // everything else flies in from an edge, aimed at you
  const x = side === 0 ? -30 : side === 1 ? W + 4 : Math.random() * W;
  const y = side === 2 ? TOP - 30 : side === 3 ? H + 4 : TOP + Math.random() * (H - TOP);
  const c = center(player), dx = c.x - x, dy = c.y - y, d = Math.sqrt(dx * dx + dy * dy) || 1;
  const art = GAME.enemy === 'lava' ? 'fireball' : FOE_ART;
  enemies.push({ x: x, y: y, w: 26, h: 26, vx: dx / d * fast, vy: dy / d * fast, kind: GAME.enemy, art: art, t: 0, id: Math.random() * 9 });
}
function play(dt) {
  steer(dt, []);
  actionButton();
  if (Math.floor(survived + dt) > Math.floor(survived)) score += 10;   // 10 points for every second you stay alive
  survived += dt;
  goalLeft = Math.max(0, Math.ceil(GOAL_TOTAL - survived));
  spawnTimer -= dt;
  if (spawnTimer <= 0) { spawnDanger(); spawnTimer = Math.max(0.3, (level === 2 ? 0.75 : 1.1) - survived * 0.008) * 3 / Math.max(2, GAME.enemyCount + 1); }
  for (const e of enemies) {
    if (e.dead) continue;
    if (e === boss) { e.t += dt; e.x = W / 2 - 28 + Math.sin(e.t * 0.9) * 170; continue; }
    if (e.still) continue;
    e.t = (e.t || 0) + dt;
    e.x += e.vx * dt; e.y += e.vy * dt;
    if (e.kind === 'keese') e.y += Math.sin(e.t * 8) * 1.6;                       // wiggly flying
    if (e.kind === 'tektite') e.z = Math.abs(Math.sin(e.t * 5)) * 16;              // bouncy hopping
    if (e.x < -80 || e.x > W + 80 || e.y < -80 || e.y > H + 80) e.dead = true;     // flew away
  }
  enemies = enemies.filter(function (e) { return !e.dead || e.still; });
  moveBullets(dt);
  moveShots(dt, function (e) { if (e !== boss && !e.still) zap(e); });
  touchFoes();
  if (survived >= GOAL_TOTAL) winGame(); else checkProgress();
}
function scene() {
  drawWorld(0);
  drawFairy();
  for (const e of enemies) drawFoe(e);
  drawShots();
  drawHero();
  atmosphere(heroLights());
  const g = Q.ctx(), p = Math.min(1, survived / GOAL_TOTAL);   // a bar that fills up as you survive
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(W / 2 - 80, H - 14, 160, 7);
  g.fillStyle = '#7cf29a'; g.fillRect(W / 2 - 80, H - 14, 160 * p, 7);
}
function goalStep() { survived += GOAL_TOTAL / GAME.goalCount; score += 10; goalLeft = Math.max(0, Math.ceil(GOAL_TOTAL - survived)); }
function skipStep(sec) { survived += sec; }
function touchStep() {
  const e = nearest(alive(enemies).concat(bullets), player);
  if (e && (e.still || e === boss)) putOn(player, e); else if (e) putOn(e, player); else { spawnDanger(); const n = enemies[enemies.length - 1]; if (n) putOn(player, n); }
}
`,hc=String.raw`
// ===== PLATFORMER: run and jump to the end! =====
const GOAL_TOTAL = GAME.goal === 'reach' ? (GAME.extras.levels ? 2 : 1) : GAME.goalCount;   // flags to reach, or items to grab
const LEVEL_AT = GAME.extras.levels ? (GAME.goal === 'reach' ? 1 : Math.floor(GAME.goalCount / 2)) : 0;
`,uc=String.raw`
// ===== PLATFORMER GAME =====
const T = 32;                 // one block is 32 pixels
const GRAVITY = 1150;         // how hard we fall
const JUMP = 440;             // how strong a jump is
const LAVA = GAME.enemy === 'lava' || GAME.world === 'fire';   // pits are full of lava?
let solids = [], pits = [], flag = null, levelW = 0, safeX = 40;
function goalText() { return GAME.goal === 'reach' ? 'Reach the flag ' + (GOAL_TOTAL - goalLeft) + '/' + GOAL_TOTAL : GAME.item + ' ' + (GOAL_TOTAL - goalLeft) + '/' + GOAL_TOTAL; }
function goalIcon() { return GAME.goal === 'reach' ? 'flag' : ITEM_ART; }
function startLevel(again) {
  seed = 21 + level * 17;
  solids = []; pits = []; items = []; enemies = []; bullets = []; shots = [];
  const cols = 54 + level * 10, spots = [], grounds = [];
  levelW = cols * T;
  function ground(a, b) { solids.push({ x: a * T, y: 256, w: (b - a) * T, h: 64 }); grounds.push([a, b]); for (let k = a + 1; k < b - 1; k += 2) spots.push({ x: k * T + 6, y: 216 }); }
  ground(0, 8);
  let c = 8;
  while (c < cols - 10) {
    const gap = 2;
    pits.push({ x: c * T, y: 272, w: gap * T, h: 48 });
    if (rnd() < 0.45) { solids.push({ x: (c - 1) * T, y: 192, w: (gap + 2) * T, h: 16, thin: true }); spots.push({ x: c * T + 22, y: 156 }); }
    c += gap;
    const len = 4 + Math.floor(rnd() * 6);
    ground(c, c + len);
    if (len >= 6 && rnd() < 0.7) { solids.push({ x: (c + 1) * T, y: 184, w: 3 * T, h: 16, thin: true }); spots.push({ x: (c + 2) * T + 6, y: 148 }); }
    c += len;
  }
  ground(c, cols);
  flag = { x: (cols - 4) * T, y: 192, w: 32, h: 64 };
  // the items to collect, spread along the level
  if (GAME.goal !== 'reach') {
    const n = again ? goalLeft : goalLeft - LEVEL_AT;
    for (let i = 0; i < n; i++) { const s = spots[Math.floor((i + 0.5) * spots.length / n)] || spots[i % spots.length]; items.push({ x: s.x + (i % 2) * 4, y: s.y - Math.floor(i / spots.length) * 30, w: 20, h: 24, c: i }); }
  }
  // the enemies stand on the ground (never near the start)
  const count = GAME.enemyCount + level;
  const places = grounds.filter(function (g) { return g[0] >= 10 && g[1] < cols && g[1] - g[0] >= 4; });   // not at the start, not at the flag
  for (let i = 0; i < count && places.length; i++) {
    const g = places[i % places.length], x = (g[0] + 1 + (i * 3) % Math.max(1, g[1] - g[0] - 2)) * T;
    const big = FOE_IS_BOSS, s = big ? 40 : 28;
    const e = { x: x, y: 256 - s, w: s, h: s, vx: GAME.enemySpeed * 0.6, minX: g[0] * T, maxX: g[1] * T - s, kind: GAME.enemy, t: Math.random() * 6, id: i + 1, base: 256 - s, z: 0, wait: 2 };
    if (e.kind === 'keese') { e.base = 150 + (i % 3) * 25; e.y = e.base; }
    if (e.kind === 'skulltula') { e.base = 120; e.thread = true; }
    if (e.kind === 'walls') { e.w = e.h = 32; e.base = 256 - 32; e.y = 60; e.vx = 0; }
    if (e.kind === 'lava') continue;   // lava lives in the pits
    if (e.kind === 'fireballs') { e.w = e.h = 24; e.vx = 0; }
    enemies.push(e);
  }
  if (LAVA) for (const p of pits) enemies.push({ x: p.x, y: p.y, w: p.w, h: p.h, kind: 'lava', art: 'lava', still: true, id: p.x });   // lava pits hurt
  player = { x: 40, y: 256 - 28, w: 24, h: 28, vx: 0, vy: 0, face: 1, ground: true, coyote: 0, hop: 0 };
  safeX = 40; camX = 0;
  placeFairy(12 * T, 150);
}
function play(dt) {
  // run left and right
  let dir = 0;
  if (Q.key('left')) dir -= 1;
  if (Q.key('right')) dir += 1;
  if (mouseOn && dir === 0) { const mx = Q.mouse.x + camX - (player.x + player.w / 2); if (Math.abs(mx) > 8) dir = mx > 0 ? 1 : -1; }
  const run = player.ground ? heroSpeed() : Math.max(heroSpeed(), 140);
  player.walking = dir !== 0 && player.ground;
  if (dir) player.face = dir;
  // jump with space (or up, or a click)
  player.coyote = player.ground ? 0.1 : player.coyote - dt;
  if ((Q.tap('a') || Q.tap('up') || (GAME.controls === 'mouse' && Q.clicked())) && player.coyote > 0) { player.vy = -JUMP; player.coyote = 0; actions++; Q.sound('jump'); }
  if (!Q.key('a') && !Q.key('up') && !Q.mouse.down && player.vy < -200) player.vy = -200;   // short hop when you let go early
  player.vy = Math.min(player.vy + GRAVITY * dt, 700);
  const wasVy = player.vy;
  const bumped = Q.move(player, dir * run * dt, player.vy * dt, solids);
  player.ground = bumped && wasVy > 0;
  if (bumped) player.vy = 0;
  player.x = Q.clamp(player.x, 0, levelW - player.w);
  if (player.ground) safeX = player.x;
  // fell into a pit?
  if (player.y > H) { hurt(LAVA ? 'Lava is hot!' : 'Fell down!'); if (!lost) respawn(); }
  // items and the flag
  for (const it of items) if (!it.got && Q.hit(player, it)) { it.got = true; gotGoal(it.x + 10 - camX, it.y + 12); }
  if (GAME.goal === 'reach' && flag && Q.hit(player, flag)) { flag = null; gotGoal(player.x - camX, player.y); }
  // enemies
  for (const e of enemies) {
    if (e.dead || e.still) continue;
    e.t += dt;
    if (e.kind === 'keese') { e.x += Math.cos(e.t) * 50 * dt; e.y = e.base + Math.sin(e.t * 2.5) * 30; }
    else if (e.kind === 'skulltula') e.y = e.base + Math.sin(e.t * 1.4) * 70;
    else if (e.kind === 'walls') { e.y = Q.clamp(60 + Math.max(0, Math.sin(e.t * 1.6)) * 220, 60, e.base); }       // a crusher that slams down
    else if (e.kind === 'fireballs') { e.y = 256 - e.h - Math.abs(Math.sin(e.t * 2.2)) * 150; }                     // fire jumps up and down
    else {
      e.x += e.vx * dt; if (e.x < e.minX || e.x > e.maxX) { e.vx = -e.vx; e.x = Q.clamp(e.x, e.minX, e.maxX); }
      if (e.kind === 'tektite') e.z = Math.abs(Math.sin(e.t * 4)) * 22;
      if (FOE_IS_BOSS || e.kind === 'octorok') { e.wait -= dt; if (e.wait <= 0 && Math.abs(e.x - player.x) < 300) { e.wait = 2.4; throwAt(e, e.kind === 'octorok' ? 'rock' : 'fireball', 150); } }
    }
  }
  for (const e of enemies) {
    if (e.dead) continue;
    const box = { x: e.x, y: e.y - (e.z || 0), w: e.w, h: e.h };
    if (!Q.hit(small(player, 3), small(box, 3))) continue;
    const stompable = ['keese', 'octorok', 'skulltula', 'tektite'].indexOf(e.kind) >= 0;
    if (stompable && player.vy > 0 && player.y + player.h - box.y < 16) {    // jump on its head!
      e.dead = true; player.vy = -300; score += 5; Q.sound('hit'); Q.particles(e.x + e.w / 2 - camX, e.y + e.h / 2, { color: '#ffe066', count: 14 });
    } else if (e.still) { hurt('Lava is hot!'); if (!lost) respawn(); }
    else hurt();
  }
  moveBullets(dt);
  camX = Q.clamp(player.x - W * 0.4, 0, levelW - W);   // the camera follows the hero
}
function respawn() { player.x = Math.max(8, safeX - 40); player.y = 120; player.vy = 0; for (const s of solids) if (!s.thin && player.x + player.w > s.x && player.x < s.x + s.w) { player.y = s.y - player.h; break; } }
function scene() {
  drawWorld(camX);
  const g = Q.ctx();
  g.save(); g.translate(-Math.round(camX), 0);       // everything below moves with the camera
  for (const p of pits) {
    if (LAVA) drawLava(p.x, p.y + 4, p.w, H - p.y - 4, false);
    else { const pg = g.createLinearGradient(0, 256, 0, H); pg.addColorStop(0, 'rgba(0,0,0,0.15)'); pg.addColorStop(1, 'rgba(0,0,0,0.75)'); g.fillStyle = pg; g.fillRect(p.x, 256, p.w, H - 256); }   // a deep dark pit
  }
  for (const s of solids) {
    if (s.x > camX + W || s.x + s.w < camX) continue;
    for (let x = s.x; x < s.x + s.w; x += T) { Q.sprite('platform', x, s.y, T, s.thin ? 16 : T, { c: x / T, r: 0 }); if (!s.thin) Q.sprite('platform', x, s.y + T, T, T, { c: x / T, r: 1, top: false }); }
  }
  if (flag) { Q.sprite('flag', flag.x, flag.y, 32, 64); Q.sprite('chest', flag.x + 30, 256 - 30, 30, 30); }
  for (const it of items) if (!it.got) { Q.glow(it.x + 10, it.y + 12, 18, '#fff3a0', 0.3); Q.sprite(ITEM_ART, it.x, it.y + Math.sin(Q.time * 3 + it.c) * 2, 20, 24, { color: COLORS[(level - 1) % 5], c: it.c }); }
  drawFairy();
  for (const e of enemies) if (!e.still) drawFoe(e);
  drawShots();
  drawHero();
  const L = [{ x: player.x + 12, y: player.y + 14, r: 120, color: '#fff2c0', flicker: true }];
  for (const p of pits) if (LAVA) L.push({ x: p.x + p.w / 2, y: p.y, r: 90, color: '#ff7a1a' });
  atmosphere(L);
  g.restore();
}
function goalStep() {
  if (GAME.goal === 'reach') { if (flag) { player.x = flag.x; player.y = flag.y + 30; player.vy = 0; } return; }
  const it = nearest(items, player); if (it) { putOn(player, it); player.vy = 0; }
}
function touchStep() {
  const e = nearest(alive(enemies).concat(bullets), player);
  if (e) { putOn(player, e); player.vy = 0; if (e.still) player.y = e.y + 4; }
  else { player.y = H + 10; }   // no enemies left: fall into a pit
}
`,pc=String.raw`
// ===== SHOOTER: shoot light at the enemies swooping down! =====
const FOE_BOSS = ['ganondorf', 'gohma', 'darklink'].indexOf(GAME.enemy) >= 0;
const KILLS = FOE_BOSS ? 0 : GAME.goalCount;                                           // enemies to beat
const BOSS_HP = FOE_BOSS ? GAME.goalCount : (GAME.extras.levels || GAME.goal === 'boss' ? 8 : 0);   // the big boss wave
const GOAL_TOTAL = KILLS + BOSS_HP;
const LEVEL_AT = FOE_BOSS ? (GAME.extras.levels ? Math.floor(BOSS_HP / 2) : 0) : BOSS_HP;  // the boss comes when only its hits are left
`,fc=String.raw`
// ===== SHOOTER GAME =====
let boss = null, spawnTimer = 0, cool = 0;
const MINION = FOE_IS_BOSS ? 'keese' : GAME.enemy;   // a boss brings Keese helpers
function goalText() { return boss ? (FOE_IS_BOSS ? GAME.enemyName : 'Big ' + GAME.enemyName) + ' ' + goalLeft : GAME.enemyName + ' ' + (KILLS - (goalLeft - BOSS_HP)) + '/' + KILLS; }
function goalIcon() { return FOE_ART; }
function bossHp() { return boss ? boss.hp : 0; }
function startLevel(again) {
  if (!again) player = { x: W / 2 - 13, y: 268, w: 26, h: 30, face: 1 };
  enemies = enemies.filter(function (e) { return !e.dead && e !== boss; }); bullets = [];
  boss = null;
  if (FOE_IS_BOSS || (again && BOSS_HP > 0)) makeBoss();
  spawnTimer = 0.5;
  placeFairy(W - 60, 200);
}
function makeBoss() {
  boss = { x: W / 2 - 36, y: TOP + 10, w: 72, h: 72, hp: goalLeft, art: FOE_ART, kind: 'boss', t: 0, wait: 1.5, id: 99 };
  enemies.push(boss);
  say(FOE_IS_BOSS ? GAME.enemyName + ' appears!' : 'The Big ' + GAME.enemyName + ' is here!', 1.8);
  Q.music('boss');
}
function spawnFoe() {
  const art = MINION === 'fireballs' ? 'fireball' : MINION === 'walls' ? 'wall' : MINION === 'lava' ? 'fireball' : MINION;
  enemies.push({ x: 30 + Math.random() * (W - 90), y: -30, w: 30, h: 30, x0: 0, t: Math.random() * 6, art: art, kind: MINION, hp: MINION === 'walls' ? 2 : 1, wait: 1 + Math.random() * 2, id: Math.random() * 9, vx: 0 });
  const e = enemies[enemies.length - 1]; e.x0 = e.x;
}
function play(dt) {
  // move left and right (and a little up and down)
  let dx = 0, dy = 0;
  if (Q.key('left')) dx -= 1;
  if (Q.key('right')) dx += 1;
  if (Q.key('up')) dy -= 1;
  if (Q.key('down')) dy += 1;
  if (mouseOn && !dx && !dy) { const mx = Q.mouse.x - (player.x + player.w / 2), my = Q.mouse.y - (player.y + player.h / 2); if (Math.abs(mx) > 6) dx = mx > 0 ? 1 : -1; if (Math.abs(my) > 6) dy = my > 0 ? 1 : -1; }
  player.walking = dx !== 0;
  player.x = Q.clamp(player.x + dx * heroSpeed() * 1.2 * dt, 0, W - player.w);
  player.y = Q.clamp(player.y + dy * heroSpeed() * 0.8 * dt, 190, H - player.h - 4);
  // shoot light upward
  cool -= dt;
  if ((Q.key('a') || Q.tap('a') || (GAME.controls === 'mouse' && Q.mouse.down)) && cool <= 0) { cool = boost > 0 ? 0.12 : 0.22; fireShot(player.x + player.w / 2, player.y, 0, -420); }
  // new enemies swoop in
  const want = Math.min(GAME.enemyCount + 2, Math.max(0, goalLeft - BOSS_HP));
  spawnTimer -= dt;
  if (spawnTimer <= 0 && alive(enemies).filter(function (e) { return e !== boss; }).length < (boss ? 2 : want)) { spawnFoe(); spawnTimer = level === 2 ? 0.6 : 0.9; }
  const sp = GAME.enemySpeed * (level === 2 ? 1.3 : 1);
  for (const e of enemies) {
    if (e.dead) continue;
    e.t += dt;
    if (e === boss) {
      e.x = W / 2 - 36 + Math.sin(e.t * 0.8) * 160; e.y = TOP + 10 + Math.sin(e.t * 1.7) * 14;
      e.wait -= dt;
      if (e.wait <= 0) { e.wait = level === 2 ? 0.9 : 1.4; for (let k = -1; k <= 1; k++) bullets.push({ x: e.x + 29, y: e.y + 60, w: 14, h: 14, vx: k * 60, vy: 150, art: 'fireball', life: 3 }); }
      if (e.flash > 0) e.flash -= dt;
      continue;
    }
    e.y += sp * 0.8 * dt;
    e.vx = Math.cos(e.t * 1.6);
    e.x = Q.clamp(e.x0 + Math.sin(e.t * 1.6) * 60, 0, W - e.w);
    if (e.y > H) { e.y = -30; e.x0 = 30 + Math.random() * (W - 90); }          // came back around
    e.wait -= dt;
    if (e.wait <= 0 && e.y > 20 && e.y < 200 && MINION !== 'keese') { e.wait = 2.5 + Math.random() * 2; throwAt(e, MINION === 'octorok' ? 'rock' : 'fireball', 140); }
  }
  moveBullets(dt);
  moveShots(dt, function (e) {
    if (e === boss) {
      e.hp--; e.flash = 0.15; goalLeft = Math.max(0, goalLeft - 1); score += 20;
      Q.sound('hit'); Q.shake(3, 0.12); Q.particles(e.x + 36, e.y + 50, { color: '#ffd36a', count: 16 });
      if (e.hp <= 0) { e.dead = true; Q.particles(e.x + 36, e.y + 36, { color: '#ffe066', count: 60, speed: 200 }); }
      checkProgress();
      return;
    }
    zap(e);
    if (e.dead && !boss) { goalLeft = Math.max(BOSS_HP, goalLeft - 1); score += 5; checkProgress(); }
  });
  for (const e of enemies) if (!e.dead && Q.hit(small(player, 4), small(e, 6))) hurt();
}
function scene() {
  drawWorld(-Q.time * 30);     // the world slowly scrolls past
  if (GAME.enemy === 'lava') drawLava(0, H - 12, W, 12, false);
  drawFairy();
  for (const e of enemies) {
    if (e.dead) continue;
    if (e === boss) {
      Q.glow(e.x + 36, e.y + 40, 70, e.flash > 0 ? '#ffffff' : '#ff5a3a', 0.35);
      Q.sprite(e.art, e.x, e.y, e.w, e.h);
      const g = Q.ctx(); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(e.x, e.y - 8, e.w, 5); g.fillStyle = '#ff5a6a'; g.fillRect(e.x, e.y - 8, e.w * e.hp / Math.max(1, BOSS_HP), 5);
    } else drawFoe(e);
  }
  drawShots();
  drawHero();
  atmosphere(heroLights());
}
function goalStep() {
  let e = boss && !boss.dead ? boss : nearest(alive(enemies), player);
  if (!e) { if (goalLeft <= BOSS_HP && BOSS_HP > 0 && !boss) makeBoss(); else spawnFoe(); e = enemies[enemies.length - 1]; if (boss) e = boss; }
  shots.push({ x: e.x + e.w / 2 - 6, y: e.y + e.h / 2, w: 12, h: 12, vx: 0, vy: -1, life: 1 });   // a light shot right at it
}
function touchStep() {
  const e = nearest(alive(enemies).filter(function (o) { return o !== boss; }).concat(bullets), player);
  const f = e || (spawnFoe(), enemies[enemies.length - 1]);
  putOn(f, player);
  if (f.x0 !== undefined) f.x0 = f.x - Math.sin(f.t * 1.6) * 60;   // keep it there while it swoops
}
function heroLights() { const L = [{ x: player.x + 13, y: player.y + 15, r: 110, color: '#fff2c0' }]; for (const s of shots) L.push({ x: s.x + 6, y: s.y + 6, r: 45, color: '#9be7ff' }); for (const b of bullets) L.push({ x: b.x + 7, y: b.y + 7, r: 40, color: '#ff8a2a' }); if (boss) L.push({ x: boss.x + 36, y: boss.y + 36, r: 110, color: '#ff5a3a' }); return L; }
`,mc=String.raw`
// ===== CATCHER: catch what falls, dodge the danger! =====
const GOAL_TOTAL = GAME.goalCount;                                        // how many to catch
const LEVEL_AT = GAME.extras.levels ? Math.floor(GAME.goalCount / 2) : 0; // level 2 (faster!) starts halfway
`,gc=String.raw`
// ===== CATCHER GAME =====
let spawnTimer = 0, boss = null, drops = 0;
const FLOOR = 296;   // the ground line
function goalText() { return 'Catch ' + GAME.item + ' ' + (GOAL_TOTAL - goalLeft) + '/' + GOAL_TOTAL; }
function goalIcon() { return ITEM_ART; }
function startLevel(again) {
  if (!again) player = { x: W / 2 - 15, y: FLOOR - 32, w: 30, h: 32, face: 1 };
  items = []; bullets = [];
  enemies = enemies.filter(function (e) { return e.still; });
  if (!again && GAME.enemy === 'lava') { enemies.push({ x: 0, y: FLOOR - 6, w: 64, h: 30, kind: 'lava', art: 'lava', still: true, id: 1 }); enemies.push({ x: W - 64, y: FLOOR - 6, w: 64, h: 30, kind: 'lava', art: 'lava', still: true, id: 2 }); }
  if (!again && FOE_IS_BOSS) { boss = { x: W / 2 - 28, y: TOP + 4, w: 56, h: 56, kind: GAME.enemy, still: true, t: 0, id: 99 }; enemies.push(boss); }
  spawnTimer = 0.4;
  placeFairy(W / 2 - 11, 120);
  if (fairy) { fairy.vy = 40; }
}
function drop(good) {   // something new falls from the sky
  const x = 20 + Math.random() * (W - 60), sp = GAME.enemySpeed * (level === 2 ? 1.9 : 1.4);
  if (good) { items.push({ x: x, y: TOP - 10, w: 22, h: 26, vy: sp * (0.8 + Math.random() * 0.4), c: Math.random() * 9 }); return; }
  const kinds = { keese: 'keese', octorok: 'rock', skulltula: 'skulltula', tektite: 'tektite', fireballs: 'fireball', lava: 'fireball', walls: 'wall' };
  let art = kinds[GAME.enemy] || 'fireball';
  if (drops > 2 && Math.random() < 0.3) art = 'bomb';            // watch out for bombs!
  const from = boss ? center(boss) : { x: x, y: TOP - 10 };
  enemies.push({ x: from.x - 13, y: from.y, w: 26, h: 26, vx: GAME.enemy === 'keese' ? (Math.random() - 0.5) * 120 : 0, vy: sp * (art === 'wall' ? 1.3 : 1), art: art, kind: art, t: 0, id: Math.random() * 9, thread: art === 'skulltula' });
}
function play(dt) {
  let dx = 0;
  if (Q.key('left')) dx -= 1;
  if (Q.key('right')) dx += 1;
  if (mouseOn && !dx) { const mx = Q.mouse.x - (player.x + player.w / 2); if (Math.abs(mx) > 6) dx = mx > 0 ? 1 : -1; }
  player.walking = dx !== 0;
  if (dx) player.face = dx;
  player.x = Q.clamp(player.x + dx * heroSpeed() * 1.3 * dt, 0, W - player.w);
  spawnTimer -= dt;
  if (spawnTimer <= 0) { drops++; drop(drops !== 1 && Math.random() < 0.6); spawnTimer = (level === 2 ? 0.55 : 0.8) * 3 / Math.max(2, GAME.enemyCount); }
  if (boss) { boss.t += dt; boss.x = W / 2 - 28 + Math.sin(boss.t * 0.9) * 170; }
  for (const it of items) {
    if (it.got) continue;
    it.y += it.vy * dt;
    if (Q.hit(player, it)) { it.got = true; gotGoal(it.x + 11, it.y + 13); }
    else if (it.y > FLOOR) { it.got = true; Q.particles(it.x + 11, FLOOR, { color: '#cccccc', count: 6, speed: 50 }); }   // missed it
  }
  items = items.filter(function (it) { return !it.got; });
  for (const e of enemies) {
    if (e.dead || e.still) continue;
    e.t += dt; e.y += e.vy * dt; e.x = Q.clamp(e.x + (e.vx || 0) * dt, 0, W - e.w);
    if (e.y > FLOOR - e.h + 6) {
      e.dead = true;
      if (e.art === 'bomb') { Q.particles(e.x + 13, FLOOR, { color: '#ffb347', count: 22, speed: 140 }); Q.sound('hit'); Q.shake(2, 0.1); if (Math.abs(e.x - player.x) < 40) hurt('Boom!'); }
    }
  }
  enemies = enemies.filter(function (e) { return !e.dead || e.still; });
  if (fairy) { fairy.y += fairy.vy * dt; if (fairy.y > FLOOR) fairy = null; }
  moveBullets(dt);
  for (const e of enemies) if (!e.dead && Q.hit(small(player, 4), small(e, 4))) hurt(e.art === 'bomb' ? 'Boom!' : '');
}
function scene() {
  drawWorld(0);
  const g = Q.ctx();
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, FLOOR, W, H - FLOOR);
  for (let x = 0; x < W; x += 32) Q.sprite('platform', x, FLOOR, 32, 32, { c: x / 32 });
  for (const it of items) { Q.glow(it.x + 11, it.y + 13, 20, '#fff3a0', 0.35); Q.sprite(ITEM_ART, it.x, it.y, 22, 26, { color: COLORS[Math.floor(it.c) % 5], c: it.c }); }
  drawFairy();
  for (const e of enemies) drawFoe(e);
  drawShots();
  drawHero();
  const L = [{ x: player.x + 15, y: player.y + 16, r: 110, color: '#fff2c0', flicker: true }];
  for (const it of items) L.push({ x: it.x + 11, y: it.y + 13, r: 40, color: '#fff3a0' });
  atmosphere(L);
}
function goalStep() {
  let it = nearest(items, player);
  if (!it) { drop(true); it = items[items.length - 1]; }
  it.x = player.x + player.w / 2 - it.w / 2; it.y = player.y;   // it lands right in our hands
}
function touchStep() {
  let e = nearest(alive(enemies).filter(function (o) { return o !== boss; }), player);
  if (!e) { drop(false); e = enemies[enemies.length - 1]; }
  if (e.still) putOn(player, e); else { e.x = player.x; e.y = player.y; }
}
`,yc=String.raw`
// ===== ARENA: find the way out of the maze, or beat the boss! =====
const GOAL_TOTAL = GAME.mode === 'boss' ? GAME.goalCount : (GAME.extras.levels ? 2 : 1);   // boss hits, or exits to find
const LEVEL_AT = GAME.extras.levels ? (GAME.mode === 'boss' ? Math.floor(GAME.goalCount / 2) : 1) : 0;
`,wc=String.raw`
// ===== ARENA GAME =====
const MAZE = GAME.mode !== 'boss';
const TS = 32, OY = 31;                         // maze block size, and where the maze starts
const WALL_ART = { forest: 'bush', night: 'bush' }[GAME.world] || 'wall';
const NEED_KEY = MAZE && (GAME.item === 'key' || GAME.goal === 'collect');
let walls = [], door = null, keyItem = null, hasKey = false, boss = null, swing = 0, attackCool = 0;
function goalText() {
  if (!MAZE) return GAME.bossName + ' ' + goalLeft + ' hits left';
  return (NEED_KEY ? (hasKey ? 'Key found! ' : 'Find the key, ') : '') + 'exit ' + (GOAL_TOTAL - goalLeft) + '/' + GOAL_TOTAL;
}
function goalIcon() { return MAZE ? (NEED_KEY ? 'key' : 'door') : GAME.boss; }
function bossHp() { return boss ? goalLeft : 0; }
function cellBox(c, r) { return { x: c * TS, y: OY + r * TS, w: TS, h: TS }; }
function buildMaze() {   // carve a new maze (cells are the odd squares)
  const cols = 15, rows = 9, grid = [];
  for (let r = 0; r < rows; r++) { grid.push([]); for (let c = 0; c < cols; c++) grid[r].push('#'); }
  const stack = [[1, 1]]; grid[1][1] = '.';
  while (stack.length) {
    const cur = stack[stack.length - 1], next = [];
    [[2, 0], [-2, 0], [0, 2], [0, -2]].forEach(function (d) { const c = cur[0] + d[0], r = cur[1] + d[1]; if (c > 0 && c < cols - 1 && r > 0 && r < rows - 1 && grid[r][c] === '#') next.push([c, r, d]); });
    if (!next.length) { stack.pop(); continue; }
    const n = next[Math.floor(rnd() * next.length)];
    grid[cur[1] + n[2][1] / 2][cur[0] + n[2][0] / 2] = '.'; grid[n[1]][n[0]] = '.';
    stack.push([n[0], n[1]]);
  }
  for (let k = 0; k < 4; k++) { const c = 2 + 2 * Math.floor(rnd() * 6), r = 1 + 2 * Math.floor(rnd() * 4); if (grid[r][c] === '#') grid[r][c] = '.'; }   // a few shortcuts
  return grid;
}
function openCells(grid, far) { const list = []; for (let r = 1; r < 8; r += 2) for (let c = 1; c < 14; c += 2) if (c + r >= far) list.push([c, r]); return list; }
function startLevel(again) {
  seed = 5 + level * 29 + GAME.enemyCount;
  enemies = []; bullets = []; shots = []; items = []; walls = []; boss = null;
  if (MAZE) {
    const grid = buildMaze();
    for (let r = 0; r < 9; r++) for (let c = 0; c < 15; c++) if (grid[r][c] === '#' && !(c === 14 && r === 7)) walls.push(cellBox(c, r));
    door = cellBox(14, 7);
    player = { x: TS + 5, y: OY + TS + 3, w: 22, h: 26, face: 1, hop: 0, cool: 0, dirX: 1, dirY: 0 };
    const cells = openCells(grid, 6);
    hasKey = !NEED_KEY;
    keyItem = null;
    if (NEED_KEY) { const k = cells[Math.floor(rnd() * cells.length)] || [13, 1]; keyItem = { x: k[0] * TS + 6, y: OY + k[1] * TS + 4, w: 20, h: 24 }; }
    const count = GAME.enemyCount + (level - 1);
    for (let i = 0; i < count; i++) { const p = cells[Math.floor(rnd() * cells.length)] || [7, 3]; const e = makeFoe(p[0] * TS + 4, OY + p[1] * TS + 4); e.thread = false; if (e.w > 26) { e.w = e.h = 26; } if (e.kind === 'lava') { e.w = 28; e.h = 28; } enemies.push(e); }
    for (let i = 0; i < 6; i++) { const p = cells[Math.floor(rnd() * cells.length)]; if (p) items.push({ x: p[0] * TS + 8, y: OY + p[1] * TS + 6, w: 16, h: 20, c: i }); }   // bonus rupees
    const f = cells[Math.floor(rnd() * cells.length)]; if (f) placeFairy(f[0] * TS + 5, OY + f[1] * TS + 5);
  } else {
    player = { x: 60, y: 200, w: 26, h: 30, face: 1, hop: 0, cool: 0, dirX: 1, dirY: 0 };
    boss = { x: 330, y: 90, w: 72, h: 72, t: 0, wait: 2, dash: 0, vx: -1, flash: 0 };
    if (!FOE_IS_BOSS) for (let i = 0; i < Math.min(3, GAME.enemyCount); i++) enemies.push(makeFoe(140 + i * 110, i % 2 ? 80 : 250));
    placeFairy(W / 2 - 11, H - 50);
    if (again) say(GAME.bossName + ' is angry!', 1.6);
  }
}
function attack() {   // swing! (it only hits when you are close)
  if (attackCool > 0 || !boss) return;
  attackCool = 0.3; swing = 0.2; actions++;
  Q.sound('shoot');
  if (Q.dist(player, boss) < 78) {
    boss.flash = 0.2; Q.sound('hit'); Q.shake(4, 0.15);
    Q.particles(boss.x + 36, boss.y + 36, { color: '#ffd36a', count: 18, speed: 150 });
    const c = center(player), b = center(boss), dx = b.x - c.x, dy = b.y - c.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    boss.x = Q.clamp(boss.x + dx / d * 40, 0, W - boss.w); boss.y = Q.clamp(boss.y + dy / d * 40, TOP, H - boss.h);   // knocked back
    score += 20;
    gotGoal(boss.x + 36, boss.y + 36);
  }
}
function play(dt) {
  steer(dt, walls);
  if (attackCool > 0) attackCool -= dt;
  if (swing > 0) swing -= dt;
  if (MAZE) {
    actionButton();
    if (keyItem && !hasKey && Q.hit(player, keyItem)) { hasKey = true; keyItem = null; score += 5; Q.sound('magic'); say('You found the key!', 1.2); }
    if (door && Q.hit(small(player, 2), door)) {
      if (hasKey) { const d = door; door = null; Q.sound('door'); gotGoal(d.x, d.y + 16); }
      else if (bannerTime <= 0) say('Find the key first!', 1);
    }
    for (const it of items) if (!it.got && Q.hit(player, it)) { it.got = true; score += 5; Q.sound('rupee'); Q.particles(it.x + 8, it.y + 10, { count: 8 }); }
  } else {
    if (Q.tap('a') || Q.tap('b') || (GAME.controls === 'mouse' && Q.clicked())) attack();
    if (GAME.controls === 'shoot' && Q.tap('b')) shoot(player.dirX || 1, player.dirY || 0);
    // the boss walks toward you, dashes, and throws fireballs
    boss.t += dt;
    if (boss.flash > 0) boss.flash -= dt;
    const c = center(player), b = center(boss), dx = c.x - b.x, dy = c.y - b.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    const sp = GAME.enemySpeed * (level === 2 ? 1.5 : 1) * (boss.dash > 0 ? 3.2 : 0.6);
    if (boss.dash > 0) boss.dash -= dt;
    boss.vx = dx;
    boss.x = Q.clamp(boss.x + dx / d * sp * dt, 0, W - boss.w); boss.y = Q.clamp(boss.y + dy / d * sp * dt, TOP, H - boss.h);
    boss.wait -= dt;
    if (boss.wait <= 0) {
      boss.wait = level === 2 ? 1.2 : 1.9;
      const n = level === 2 || GAME.enemy === 'fireballs' ? 3 : 1;
      for (let k = 0; k < n; k++) { throwAt(boss, 'fireball', 150); const last = bullets[bullets.length - 1]; last.vx += (k - (n - 1) / 2) * 50; }
      if (Math.random() < 0.3) boss.dash = 0.5;
    }
    if (Q.hit(small(player, 5), small(boss, 12))) hurt();
  }
  for (const e of enemies) if (!e.dead) moveFoe(e, dt, walls, MAZE);
  moveBullets(dt);
  moveShots(dt, function (e) { zap(e); });
  for (let i = shots.length - 1; i >= 0; i--) if (walls.some(function (w) { return Q.hit(shots[i], w); })) shots.splice(i, 1);
  touchFoes();
}
function scene() {
  drawWorld(0);
  if (MAZE) {
    const g = Q.ctx(); g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(0, OY, W, 9 * TS);
    for (const w of walls) Q.sprite(WALL_ART, w.x, w.y, TS, TS, { r: w.y / TS, c: w.x / TS, edge: true });
    if (door) { Q.glow(door.x + 16, door.y + 18, 40, hasKey ? '#7fd4ff' : '#ffcf6a', 0.35 + Math.sin(Q.time * 3) * 0.1); Q.sprite('door', door.x, door.y, TS, TS, { locked: !hasKey }); }
    if (keyItem) { Q.glow(keyItem.x + 10, keyItem.y + 12, 22, '#ffe066', 0.5); Q.sprite('key', keyItem.x, keyItem.y + Math.sin(Q.time * 3) * 2, 20, 24); }
    for (const it of items) if (!it.got) Q.sprite('rupee', it.x, it.y, 16, 20, { color: COLORS[it.c % 5], c: it.c });
  } else {
    for (const p of [[16, 40], [W - 48, 40], [16, H - 48], [W - 48, H - 48]]) Q.sprite('torch', p[0], p[1], 32, 32, { c: p[0], r: p[1] });
  }
  drawFairy();
  for (const e of enemies) drawFoe(e);
  if (boss) {
    Q.glow(boss.x + 36, boss.y + 40, 80, boss.flash > 0 ? '#ffffff' : '#ff4a3a', boss.flash > 0 ? 0.7 : 0.3);
    Q.sprite(GAME.boss, boss.x, boss.y, boss.w, boss.h, { flip: boss.vx < 0, walk: true, shadow: true });
    const g = Q.ctx(); g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(W / 2 - 100, H - 16, 200, 8);
    g.fillStyle = '#ff4a5a'; g.fillRect(W / 2 - 100, H - 16, 200 * goalLeft / GOAL_TOTAL, 8);
    Q.text(GAME.bossName, W / 2, H - 24, { size: 12, align: 'center', color: '#ffd6d6' });
  }
  drawShots();
  drawHero({ attack: swing > 0 });
  if (swing > 0) { const c = center(player), g = Q.ctx(); g.strokeStyle = 'rgba(220,240,255,' + (swing * 4) + ')'; g.lineWidth = 4; g.beginPath(); g.arc(c.x, c.y, 34, -1.2 + (player.face < 0 ? Math.PI : 0), 1.2 + (player.face < 0 ? Math.PI : 0)); g.stroke(); }
  const L = heroLights();
  if (door) L.push({ x: door.x + 16, y: door.y + 16, r: 70, color: '#7fd4ff' });
  if (keyItem) L.push({ x: keyItem.x + 10, y: keyItem.y + 12, r: 50, color: '#ffe066' });
  if (boss) { L.push({ x: boss.x + 36, y: boss.y + 36, r: 100, color: '#ff4a3a' }); for (const p of [[32, 56], [W - 32, 56], [32, H - 32], [W - 32, H - 32]]) L.push({ x: p[0], y: p[1], r: 90, color: '#ffb347', flicker: true }); }
  atmosphere(L);
}
function nearStep() { if (boss) { player.x = Q.clamp(boss.x - player.w - 4, 0, W - player.w); player.y = Q.clamp(boss.y + 20, TOP, H - player.h); } }
function goalStep() {
  if (!MAZE) { nearStep(); attackCool = 0; attack(); return; }
  if (!hasKey && keyItem) { putOn(player, keyItem); return; }
  if (door) { player.x = door.x + 4; player.y = door.y + 3; }
}
function touchStep() {
  const list = alive(enemies).concat(bullets);
  const e = nearest(list, player);
  if (e) putOn(player, e); else if (boss) putOn(player, boss); else enemies.push(makeFoe(player.x, player.y));
}
`,bc={collect:[rc,xn+lc],dodge:[cc,xn+dc],platformer:[hc,uc],shooter:[pc,fc],catcher:[mc,gc],arena:[yc,xn+wc]};function ca(t){let e=la(t),o=Bt(t),[a,n]=bc[e.genre],i=sc(e,o)+`
`+a+nc+n+ic;return'<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+ac(o)+`</title></head><body><script>
`+i+`
<\/script></body></html>`}var xe={arrows4:"const a=quest.player.x,b=quest.player.y;for(const k of ['ArrowRight','ArrowDown','ArrowLeft','ArrowUp']){await hold(k,280);if(Math.abs(quest.player.x-a)+Math.abs(quest.player.y-b)>6)return true;}return false;",arrows2:"const a=quest.player.x;await hold('ArrowRight',300);if(Math.abs(quest.player.x-a)>6)return true;await hold('ArrowLeft',300);return Math.abs(quest.player.x-a)>6;",mouse:"const c=document.querySelector('canvas');const r=c.getBoundingClientRect();const a=quest.player.x,b=quest.player.y;const tx=a<240?420:60,ty=b<170?260:90;for(let i=0;i<6;i++){c.dispatchEvent(new PointerEvent('pointermove',{clientX:r.left+tx/480*r.width+i,clientY:r.top+ty/320*r.height,bubbles:true}));await wait(100);}return Math.abs(quest.player.x-a)+Math.abs(quest.player.y-b)>6;",jump:"await wait(300);const y=quest.player.y;key('Space');let up=false;for(let i=0;i<30&&!up;i++){await wait(30);up=quest.player.y<y-10;}keyup('Space');return up;",shoot:"const n=quest.shots||0;key('Space');await wait(150);keyup('Space');return (quest.shots||0)>n;",hop:"const n=quest.actions||0;key('Space');await wait(100);keyup('Space');return (quest.actions||0)>n;",attack:"for(let i=0;i<4;i++){questTools.near();await wait(30);const hp=quest.bossHp;key('Space');for(let j=0;j<8&&quest.bossHp>=hp;j++)await wait(30);keyup('Space');if(quest.bossHp<hp)return true;await wait(350);}return false;",hurtHeart:"const h=quest.hearts;for(let i=0;i<30&&quest.hearts>=h;i++){questTools.touchEnemy();await wait(40);}return quest.hearts<h;",hurtTime:"const t=quest.timeLeft;for(let i=0;i<30&&quest.timeLeft>t-2;i++){questTools.touchEnemy();await wait(40);}return quest.timeLeft<=t-2;",oneHit:"for(let i=0;i<30&&!quest.lost;i++){questTools.touchEnemy();await wait(40);}return quest.lost===true;",win:"const t0=Date.now();while(!quest.won&&Date.now()-t0<2800){questTools.goal();await wait(25);}return quest.won===true;",loseHearts:"const t0=Date.now();while(!quest.lost&&Date.now()-t0<2800){questTools.touchEnemy();await wait(45);}return quest.lost===true;",loseTime:"questTools.skip(9999);for(let i=0;i<20&&!quest.lost;i++)await wait(50);return quest.lost===true;",score:"const s=quest.score;for(let i=0;i<40&&quest.score<=s&&!quest.won;i++){questTools.goal();await wait(40);}return quest.score>s;",level2:"const t0=Date.now();while(quest.level<2&&!quest.won&&Date.now()-t0<2800){questTools.goal();await wait(25);}return quest.level===2;",power:"for(let i=0;i<20&&!quest.boost;i++){if(!questTools.power()&&i===0)return false;await wait(40);}return quest.boost===true;"};function da(t){let e=la(t),o=e.d,a=e.heroName,n=e.enemyName,i=[],r=(y,M,q)=>i.push({id:y,text:M,run:q}),c=e.genre==="catcher"||e.genre==="shooter"||e.genre==="platformer";o.controls==="mouse"?r("move",a+" follows the mouse",xe.mouse):c?r("move","Arrows move "+a+(e.genre==="platformer"?"":" left and right"),xe.arrows2):r("move","Arrows move "+a,xe.arrows4),e.genre==="platformer"?r("jump","Space makes "+a+" jump",xe.jump):e.genre==="shooter"?r("shoot","Space shoots light",xe.shoot):e.genre==="arena"&&e.mode==="boss"?r("attack","Space hits "+e.bossName,xe.attack):o.controls==="jump"&&e.genre!=="catcher"?r("hop","Space makes "+a+" hop",xe.hop):o.controls==="shoot"&&e.genre!=="catcher"&&r("shoot","Space shoots light",xe.shoot);let h=e.genre==="catcher"&&!["keese","skulltula","tektite"].includes(e.enemy)?"Danger":e.genre==="platformer"&&e.enemy==="lava"?"Lava":"A "+n;e.loseBy==="onehit"?r("onehit","One hit = Try again",xe.oneHit):e.loseBy==="time"?r("hurt",h+" costs 3 seconds",xe.hurtTime):r("hurt",h+" takes a heart",xe.hurtHeart);let l=e.goalCount,u=l===1?ra[e.item][0]:ra[e.item][1],d={collect:l+" "+u+" = YOU WIN",dodge:"Last "+l+" seconds = YOU WIN",platformer:e.goal==="reach"?"Reach the flag = YOU WIN":l+" "+u+" = YOU WIN",shooter:Ja.includes(e.enemy)?"Beat "+e.bossName+" = YOU WIN":"Beat "+l+" "+e.enemyPlural+" = YOU WIN",catcher:"Catch "+l+" "+u+" = YOU WIN",arena:e.mode==="boss"?"Beat "+e.bossName+" = YOU WIN":o.goal.item==="key"||o.goal.id==="collect"?"Key + door = YOU WIN":"Find the exit = YOU WIN"}[e.genre];r("win",d,xe.win),e.loseBy==="hearts"&&r("lose","0 hearts = Try again",xe.loseHearts),e.timeLimit>0&&r("time","Time runs out = Try again",xe.loseTime);let p=o.extras;return p.includes("score")&&i.length<6&&r("score","Score goes up",xe.score),p.includes("powerup")&&i.length<6&&r("power","A fairy makes "+a+" faster",xe.power),p.includes("levels")&&i.length<6&&r("level2","Level 2 comes next",xe.level2),i.length<4&&r("score","Points go up",xe.score),i.slice(0,6)}function Cn(t){let e=la(t),o=e.d,n=[{id:"faster",label:"Make "+e.heroName+" faster"}];e.genre==="arena"&&e.mode==="boss"?n.push({id:"harder",label:"Tougher "+e.bossName}):o.challenge.count<8&&!Ja.includes(e.enemy)?n.push({id:"more_enemies",label:"More "+e.enemyPlural}):n.push({id:"more_hearts",label:"More hearts"}),e.timeLimit===0&&e.genre!=="dodge"?n.push({id:"timer",label:"Add a timer"}):o.extras.includes("powerup")?n.push({id:"score",label:"Add a score"}):n.push({id:"powerup",label:"Add a fairy"});let i=Zt[(Zt.indexOf(o.world.id)+1)%Zt.length];return n.push({id:"world",label:"Go to "+Sn[i]}),n.slice(0,4)}var kc=[[/dark ?link|shadow/,"darklink"],[/ganon/,"ganondorf"],[/gohma|eye ?spider|big eye/,"gohma"],[/keese|bats?\b/,"keese"],[/octo/,"octorok"],[/skull|spider/,"skulltula"],[/tektite|bug|jumper/,"tektite"],[/fire ?balls?|flames?/,"fireballs"],[/lava/,"lava"],[/walls?|blocks?|stones?/,"walls"]],Va=[[/dark ?link/,"darklink"],[/navi|fairy/,"navi"],[/saria/,"saria"],[/zelda|princess/,"zelda"],[/cucco|chicken/,"cucco"],[/\blink\b/,"link"]],vc=[[/night|dark|stars|moon/,"night"],[/sky|clouds?|fly/,"sky"],[/water|ocean|sea|underwater|lake/,"water"],[/fire temple|volcano|hot|fire world/,"fire"],[/forest|trees|woods|jungle/,"forest"],[/temple|castle|dungeon/,"temple"]],nr=[[/rupees?|gems?|coins?|money/,"rupee"],[/hearts?/,"heart"],[/keys?/,"key"],[/stars?/,"star"]],Pt=(t,e)=>{for(let[o,a]of t)if(o.test(e))return a;return null};function Re(t,e){if(!t.extras.includes(e))for(t.extras.push(e);t.extras.length>2;)t.extras.shift()}function En(t,e){let o=Tn(ec(t)),a=la(o),n=o.hero.name,i=String(e||"").toLowerCase().trim();if(!i)return null;let r=y=>({design:o,said:y}),c=Pt(kc,i)||(/enem|monster|bad ?guys|baddies/.test(i)?a.enemy:null);if(i==="faster")return o.speed=Math.min(2.5,Math.round(o.speed*1.3*100)/100),r(n+" is faster now!");if(i==="slower")return o.speed=Math.max(.5,Math.round(o.speed/1.3*100)/100),r(n+" is slower now.");if(i==="more_enemies")return o.challenge.count=Math.min(8,o.challenge.count+2),r("More "+a.enemyPlural+" are coming!");if(i==="fewer_enemies")return o.challenge.count=Math.max(1,o.challenge.count-1),r("Fewer "+a.enemyPlural+" now.");if(i==="harder")return o.goal.count=Math.min(30,o.goal.count+5),o.enemySpeed=Math.min(2.5,o.enemySpeed*1.2),r(a.bossName+" got tougher!");if(i==="more_hearts")return o.lose.id="hearts",o.lose.hearts=Math.min(10,o.lose.hearts+2),r("Now you have "+o.lose.hearts+" hearts!");if(i==="timer")return Re(o,"timer"),r("Added a timer! Hurry!");if(i==="powerup")return Re(o,"powerup"),r("A fairy will help you!");if(i==="score")return Re(o,"score"),r("Now you get points!");if(i==="levels")return Re(o,"levels"),r("Now there are 2 levels!");if(i==="sparkles")return Re(o,"sparkles"),r("Sparkles everywhere!");if(i==="world")return o.world.id=Zt[(Zt.indexOf(o.world.id)+1)%Zt.length],o.world.music=An[o.world.id],r("Welcome to "+Sn[o.world.id]+"!");let h;if((h=i.match(/(?:call it|name it|title)\s+(.+)/))&&(o.title=ia(h[1],32),o.title))return r("New name: "+o.title+"!");if(h=i.match(/(\d+)\s*hearts?/))return o.lose.id="hearts",o.lose.hearts=Math.max(1,Math.min(10,+h[1])),r("Now you have "+o.lose.hearts+" hearts!");if(h=i.match(/(\d+)\s*(sec|seconds)/))return a.genre==="dodge"?o.goal.count=Math.max(5,Math.min(60,+h[1])):(o.lose.seconds=Math.max(10,Math.min(300,+h[1])),o.lose.id!=="time"&&Re(o,"timer")),r(h[1]+" seconds on the clock!");if(h=i.match(/(\d+)\s*(rupees?|gems?|coins?|stars?|keys?|things|items|hits)/)){o.goal.count=Math.max(1,Math.min(30,+h[1]));let y=Pt(nr,h[2]);return y&&(o.goal.item=y),r("Now you need "+o.goal.count+"!")}if(h=i.match(/(\d+)\s*(enem|monster|bad|bats?|keese|octo|spider|skull|fire)/))return o.challenge.count=Math.max(1,Math.min(8,+h[1])),c&&(o.challenge.id=c),r(o.challenge.count+" "+gt[o.challenge.id][1]+" now!");if(/no timer|remove (the )?timer|stop (the )?timer/.test(i))return o.extras=o.extras.filter(y=>y!=="timer"),o.lose.id==="time"&&(o.lose.id="hearts"),r("No more timer.");if(/(faster|speed ?up|quicker|zoom)/.test(i))return c&&!/\b(me|link|hero|player)\b/.test(i)&&!Pt(Va,i)?(o.enemySpeed=Math.min(2.5,Math.round(o.enemySpeed*1.3*100)/100),r("The "+gt[o.challenge.id][1]+" are faster!")):(o.speed=Math.min(2.5,Math.round(o.speed*1.3*100)/100),r(n+" is faster now!"));if(/(slower|slow down|too fast)/.test(i))return c&&!Pt(Va,i)?(o.enemySpeed=Math.max(.5,Math.round(o.enemySpeed/1.3*100)/100),r("The "+gt[o.challenge.id][1]+" are slower.")):(o.speed=Math.max(.5,Math.round(o.speed/1.3*100)/100),r(n+" is slower now."));if(/more hearts|extra hearts?|more lives/.test(i))return o.lose.id="hearts",o.lose.hearts=Math.min(10,o.lose.hearts+2),r("Now you have "+o.lose.hearts+" hearts!");if(/more time|longer/.test(i))return a.genre==="dodge"?o.goal.count=Math.min(60,a.goalCount+10):(o.lose.seconds=Math.min(300,o.lose.seconds+20),o.lose.id!=="time"&&Re(o,"timer")),r("More time!");if(/timer|clock|countdown|hurry/.test(i))return Re(o,"timer"),r("Added a timer! Hurry!");if(/(more|lots of|add)\s+\w*\s*(enem|monster|bad|bats?|keese|octo|spider|skull|tektite|fire ?balls?|blocks?)/.test(i))return c&&c!==a.enemy&&!/more/.test(i)&&(o.challenge.id=c),o.challenge.count=Math.min(8,o.challenge.count+2),r("More "+gt[o.challenge.id][1]+" are coming!");if(/(fewer|less|no more)\s+\w*\s*(enem|monster|bad|bats?|keese|octo|spider|skull|tektite|fire)/.test(i))return o.challenge.count=Math.max(1,o.challenge.count-1),r("Fewer "+a.enemyPlural+" now.");if(/harder|tougher/.test(i))return o.challenge.count=Math.min(8,o.challenge.count+1),o.goal.count=Math.min(30,o.goal.count+3),r("It is harder now!");if(/easier|too hard/.test(i))return o.challenge.count=Math.max(1,o.challenge.count-1),o.lose.hearts=Math.min(10,o.lose.hearts+1),r("It is easier now.");if(/bigger|longer game|more (rupees|stars|items|things)/.test(i))return o.goal.count=Math.min(30,o.goal.count+5),Re(o,"levels"),r("A bigger game with 2 levels!");if(/smaller|shorter/.test(i))return o.goal.count=Math.max(3,o.goal.count-3),r("A shorter game now.");if(/sparkl|glitter|shiny/.test(i))return Re(o,"sparkles"),r("Sparkles everywhere!");if(/power ?up|boots|helper fairy|add (a )?fairy/.test(i))return Re(o,"powerup"),r("A fairy will help you!");if(/score|points/.test(i))return Re(o,"score"),r("Now you get points!");if(/levels?|level 2/.test(i))return Re(o,"levels"),r("Now there are 2 levels!");if(/boss music|scary music/.test(i))return o.world.music="boss",r("Epic boss music on!");if(/calm|quiet|relax/.test(i)&&/music|song/.test(i))return o.world.music="calm",r("Calm music on.");if(/music|song/.test(i))return o.world.music=Za[(Za.indexOf(o.world.music)+1)%Za.length],r("New music!");if(/mouse|finger|touch/.test(i))return o.controls="mouse",r(n+" follows your finger now!");if(/shoot|laser|blast/.test(i))return o.controls="shoot",r("Press space to shoot light!");if(/jump|hop/.test(i))return o.controls="jump",r("Press space to jump!");let l=/play as|be (a |the )?|hero|i want to be/.test(i)?Pt(Va,i):null;if(l){let y=o.hero.name;return o.hero.id=l,y===vo[a.d.hero.id]&&(o.hero.name=vo[l]),r("Now you play as "+o.hero.name+"!")}let u=Pt(vc,i);if(u&&!(u==="fire"&&c==="fireballs"))return o.world.id=u,o.world.music=An[u],r("Welcome to "+Sn[u]+"!");if(c&&c!==a.enemy)return o.challenge.id=c,r("Watch out for "+gt[c][1]+"!");let d=Pt(Va,i);if(d&&d!==o.hero.id){let y=o.hero.name;return o.hero.id=d,y===vo[a.d.hero.id]&&(o.hero.name=vo[d]),r("Now you play as "+o.hero.name+"!")}let p=Pt(nr,i);return p&&p!==o.goal.item&&/collect|get|grab|catch|find/.test(i)?(o.goal.item=p,r("Now you collect "+ra[p][1]+"!")):null}function ir(t,e){let o=Object.assign({},t,{hero:e.hero,goal:e.goal,challenge:e.challenge,lose:e.lose,controls:e.controls,world:e.world,extras:e.extras,speed:e.speed,enemySpeed:e.enemySpeed,title:e.title||t.title});return o.picks=Object.assign({},t.picks,{world:e.world.id,controls:e.controls,extras:e.extras.slice()}),ct[e.hero.id]&&t.picks.hero!=="own"&&(o.picks.hero=e.hero.id),Wt[e.challenge.id]&&(o.picks.challenge=e.challenge.id),o}var xc='<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><ellipse cx="20" cy="23" rx="12" ry="13" fill="#9b6a3a" stroke="#5c3a1a" stroke-width="2"/><path d="M12 16 Q20 8 28 16" fill="#c08a52" stroke="#5c3a1a" stroke-width="2"/><ellipse cx="16" cy="20" rx="3" ry="4" fill="#d9a46a" opacity=".7"/></svg>',Mn="draft.v2",Sc=/\b(better|cool|cooler|awesome|nice|good|stuff|something|things?|fix it|make it work|whatever|amazing|fun|funner|epic|more fun)\b/i;function Ac(t){let e=String(t||"").trim().split(/\s+/).filter(Boolean);return!e.length||Sc.test(t)&&!/\d/.test(t)&&e.length<8?!0:e.length<2&&!/^(faster|slower|bigger|smaller|harder|easier|night|timer|score|hearts?|sparkles|levels?|music)$/i.test(e[0])}var Tc=t=>new Promise(e=>setTimeout(e,t));function Cc(){return Ue.get(Mn,null)}function xo(t){Ue.set(Mn,t)}function rr(t,e){let o=[];aa.forEach((r,c)=>{if(c>=e)return;let h=r.table,l=t.picks[r.key],u=r.key==="extras"?{emoji:t.extras.length?t.extras.map(d=>h[d].emoji).join(""):"\u2014"}:h[l]||{emoji:"\u270D\uFE0F"};o.push(s("div",{class:"gc-row"},Ut({art:u.art,emoji:u.emoji,css:u.css},"gc-pic"),s("span",null,or(r.key,t))))});let a=Be[t.picks.world],n=s("div",{class:"gc-head"},s("b",null,t.title||Bt(t))),i=s("div",{class:"game-card","aria-label":"Your game so far"},n,o.length?o:s("div",{class:"gc-empty"},"\u{1F3AE}"));if(a&&e>5){let r=a.art?U(a.art):"";r&&(i.style.backgroundImage='linear-gradient(rgba(255,250,235,.88), rgba(255,250,235,.95)), url("'+r+'")')}return i}async function lr(t,e,o=[]){let a=Cc();if((o[0]==="new"||!a)&&(a={step:0,design:null}),o[0]==="remix"&&o[1]){let m=await V.get("projects",o[1]);m&&m.design&&(a={step:9,design:JSON.parse(JSON.stringify(m.design)),remixOf:m.id})}if(o[0]==="lesson"&&(a={step:0,design:null,fromLesson:10}),o.length){xo(a);try{history.replaceState(null,"","#/make")}catch{}}let n=null,i=m=>{a.step=m,xo(a),r(),window.scrollTo(0,0)};e.onLeave=()=>{n&&n.destroy()},ve("hub");function r(){n&&(n.destroy(),n=null);let m=a.design,C=a.step;if(C===0||!m)return c();if(C>=1&&C<=7)return h(C);if(C===8)return l();if(C===9)return u();if(C===10)return d();if(C===11)return p();if(C===12)return E()}function c(){let m=s("textarea",{class:"kid-input idea-box",rows:2,maxlength:200,placeholder:"I want a game where\u2026  (press \u{1F3A4} or Fn twice to talk)","aria-label":"Your game idea"});a.design&&a.design.idea&&!a.design.ideaCard&&(m.value=a.design.idea);let C=ie("Next \u2192",()=>{let O=rt(m.value.trim()).text;if(!O){m.focus();return}a.design=wn(tr(O),O),$("v2idea",{text:O,card:a.design.ideaCard}),i(1)},"primary"),T=Me(yn.map(O=>({id:O.id,label:O.label,art:O.art,emoji:O.emoji,bgArt:/^(bg|unitbg)\./.test(O.bg)?O.bg:null,css:Be[O.bg]?Be[O.bg].css:null})),null,O=>{a.design=wn(O,""),$("v2idea",{card:O}),i(1)},{label:"Game ideas",cls:"ideas"}),R=Jo("deku_nut",s("span",{html:xc}),"deku");D(t).append(be({name:"make-idea",nav:e,back:()=>e("#/home"),q:"What game do you want to make?",say:"Type it, say it, or pick one.",body:[m,T,s("div",{class:"kid-row"},C),R]}))}function h(m){let C=a.design,T=aa[m-1],O=(oa[C.ideaCard]||oa.collect)[T.key].slice();!T.multi&&T.table[C.picks[T.key]]&&!O.includes(C.picks[T.key])&&(O=[C.picks[T.key]].concat(O).slice(0,5));let g={hero:["link","zelda","saria","navi","cucco"],goal:["survive","collect10","reach","defeat"],challenge:["keese","octorok","skulltula","fireballs"],lose:["hearts3","hearts5","time60","onehit"],controls:["arrows","mouse","jump","shoot"],world:["forest","temple","fire","water","sky","night"]}[T.key]||[];for(let I of g){if(O.length>=3)break;O.includes(I)||O.push(I)}let f=O.concat(T.multi?Object.keys(T.table).filter(I=>!O.includes(I)):[]).slice(0,(T.multi,5)).map(I=>({id:I,label:T.table[I].label,art:T.table[I].art,emoji:T.table[I].emoji,bgArt:T.key==="world"&&T.table[I].art?T.table[I].art:null,css:T.table[I].css})).map(I=>T.key==="world"?{...I,art:null,emoji:I.css?I.id==="night"?"\u{1F319}":"\u2601\uFE0F":null,sub:"\u{1F3B5} "+({field:"happy",temple:"mysterious",boss:"epic",calm:"calm"}[T.table[I.id].music]||"happy")}:I);T.multi||f.push({id:"own",label:"My own",emoji:"\u270D\uFE0F"});let b=s("input",{class:"kid-input",maxlength:40,placeholder:"Type your own\u2026","aria-label":"My own",hidden:C.picks[T.key]!=="own",value:C.own[T.key]||""});b.addEventListener("input",()=>{C.own[T.key]=rt(b.value).text,sa(C),w()});let k=s("div",{class:"kid-side"}),w=()=>{D(k),k.appendChild(rr(C,m))},x=Me(f,T.multi?C.picks.extras:C.picks[T.key],I=>{T.multi?C.picks.extras=I:C.picks[T.key]=I,b.hidden=I!=="own",I==="own"&&setTimeout(()=>b.focus(),30),sa(C),xo(a),w()},{multi:T.multi||0,label:T.q}),L=ie("Next \u2192",()=>{if(C.picks[T.key]==="own"&&!b.value.trim()){b.focus();return}sa(C),i(m+1)},"primary");w(),D(t).append(be({name:"make-"+T.key,nav:e,back:()=>i(m-1),dots:[m,8],q:T.q,say:T.say,body:[x,b,s("div",{class:"kid-row"},L)],side:k}))}function l(){let m=a.design;m.checks||(m.checks=da(m).map(b=>({id:b.id,text:b.text,run:b.run})));let C=s("div",{class:"kid-side"},rr(m,7)),T=s("div",{class:"check-list",role:"group","aria-label":"Success checks"}),R=()=>{D(T),m.checks.forEach((b,k)=>T.appendChild(s("div",{class:"check-item"},s("span",{class:"ci-box"},"\u2610"),s("span",{class:"ci-t"},b.text),m.checks.length>2?S("\u2715",()=>{m.checks.splice(k,1),xo(a),R()},"ci-x",{"aria-label":"Remove "+b.text}):null)))};R();let O=s("input",{class:"kid-input",maxlength:50,placeholder:"Add a check\u2026","aria-label":"Add a check"}),g=ie("+ Add",()=>{let b=rt(O.value.trim()).text;if(!b){O.focus();return}if(m.checks.length>=6){ae("6 checks is plenty!");return}m.checks.push({id:"mine"+Date.now(),text:b.slice(0,50),custom:!0}),O.value="",xo(a),R()},"small"),f=ie("Next \u2192",()=>i(9),"primary");D(t).append(be({name:"make-checks",nav:e,back:()=>i(7),dots:[8,8],q:"How will we know it works?",say:"Done means you can test it.",body:[T,s("div",{class:"kid-row add-row"},O,g),s("div",{class:"kid-row"},f)],side:C}))}function u(){let m=a.design;m.checks||(m.checks=da(m).map(g=>({id:g.id,text:g.text,run:g.run})));let C=bn(m),T=s("div",{class:"line-editor",hidden:!0}),R=s("div",{class:"song",role:"group","aria-label":"Your song"},C.map(g=>S(s("span",{class:"song-in"},s("span",{class:"song-label l-"+g.key},g.label),s("span",{class:"song-text"},g.text)),()=>{D(T),T.hidden=!1;let f=s("input",{class:"kid-input",value:g.text,maxlength:140,"aria-label":"Edit the "+g.label+" line"});T.append(s("p",{class:"why-line"},"\u{1F9DA} "+g.why),s("div",{class:"kid-row"},f,ie("\u2714 Save",()=>{let b=rt(f.value.trim()).text;if(b&&b!==g.text){if(m.lines[g.key]=b,!fo()){let k=En(m,b);k&&(a.design=ir(m,k.design),a.design.checks=da(a.design).map(w=>({id:w.id,text:w.text,run:w.run})).concat((m.checks||[]).filter(w=>w.custom)))}xo(a)}r()},"small"))),setTimeout(()=>f.focus(),30)},"song-line"))),O=ie("Build my game \u2728"+(fo()?"  \xB7 \u{1F3B5} "+ho():""),()=>i(10),"primary huge");D(t).append(be({name:"make-song",nav:e,back:()=>i(8),q:"Here is your song for the AI.",say:"Great songs say who, goal, challenge, controls and test.",body:[R,T,s("div",{class:"kid-row"},O)],wide:!0}))}async function d(){let m=a.design,C=Be[m.world.id]||Be.forest,T=s("div",{class:"forge-stage"});if(C.art){let x=U(C.art);x&&(T.style.backgroundImage='url("'+x+'")')}else C.css&&(T.style.background=C.css);let R=ct[m.hero.id]||ct.link,O=Wt[m.challenge.id];T.append(Ut({art:R.art,emoji:R.emoji},"forge-hero"),O?Ut({art:O.art,emoji:O.emoji},"forge-foe"):null,s("div",{class:"sparks"},s("i"),s("i"),s("i"),s("i"),s("i"))),D(t).append(be({name:"make-build",nav:e,gear:!1,q:"Forging your game!",say:"Adding your hero, goal and world.",body:[s("div",{class:"forge"},T,s("div",{class:"anvil"},"\u{1F528}"))]})),Xo(T,"forge_tap",3),_("song");let g=Date.now(),f=null,b="practice",k="";if(fo()){let x,L=new Promise(G=>{x=G}),I=setTimeout(()=>{let G=t.querySelector('[data-kid="make-build"] .kid-col');G&&G.appendChild(s("div",{class:"kid-row"},ie("Play a practice build now",()=>x("skip"))))},25e3);try{let G=(async()=>{let Q=await Ds({design:m,song:bo(m)}),K=await M(Q.code,m.checks);return K.ok||(Q=await Ds({design:m,song:bo(m),fix:{code:Q.code,failures:K.failures}}),K=await M(Q.code,m.checks)),K.ok?Q.code:null})(),Y=await Promise.race([G,L]);Y&&Y!=="skip"?(f=Y,b="ai"):k=Y==="skip"?"skipped":"fallback"}catch{k="error"}if(clearTimeout(I),!document.body.contains(t)||a.step!==10)return}f||(f=ca(m));let w=2400-(Date.now()-g);w>0&&await Tc(w),m.title||(m.title=Bt(m)),a.code=f,a.source=b,a.note=k,a.history=[{code:f,design:JSON.parse(JSON.stringify(m))}],$("v2build",{source:b,genre:Xa(m),note:k}),_("chest"),i(11),setTimeout(()=>{he("first_game"),cn(Xa(m)),a.remixOf&&he("remix"),m.extras.length&&(m.checks||[]).length>=4&&he("song_8")},700)}function p(){let m=a.design,C=s("div",{class:"play-box"}),T=s("div",{class:"check-list live",role:"group","aria-label":"Success checks"}),R=Yt()?co()?"Practice build. No AI songs left today.":navigator.onLine===!1?"Practice build. The AI needs the internet.":"Practice build. Add the AI key for brand-new games.":"Practice build. Add the AI key for brand-new games.",O=a.source==="ai"?"Test it! Do the checks pass?":a.note==="fallback"?"The AI game had a bug. Here is a practice build.":a.note==="skipped"?"Practice build. The AI was too slow today.":a.note==="error"?"Practice build. The AI could not answer.":R,g=be({name:"make-play",nav:e,back:()=>i(9),title:m.title||Bt(m),say:O,wide:!0,body:[s("div",{class:"play-wrap"},C,T,s("div",{class:"kid-row play-btns"},ie("\u21BB Play again",()=>n&&n.run(a.code,{game:!0})),ie("\u270F\uFE0F Change one thing",q),ie("\u{1F4BE} Save",A,"primary")))]});D(t).append(g),n=Le(C,{onSave:()=>{},onLoad:async()=>null,onWon:()=>he("win_own"),onCorner:()=>{a.source!=="ai"&&he("game_corner")}}),n.run(a.code,{game:!0}),y(T,m.checks,a.code)}async function y(m,C,T){let R=C.map(f=>({c:f,s:f.custom?"todo":"run"})),O=()=>{D(m),R.forEach(f=>m.appendChild(s("div",{class:"check-item "+f.s},s("span",{class:"ci-box"},f.s==="pass"||f.s==="ok"?"\u2714":f.s==="run"?"\u2026":f.s==="fail"?"\u25CB":"\u2610"),s("span",{class:"ci-t"},f.c.text),f.s==="todo"?S("I checked \u2714",()=>{f.s="ok",O()},"ci-ok"):null)))};O();let g=f=>Ze(T,{run:f,timeout:5e3,delay:600});for(let f of R)f.s!=="run"||!m.isConnected||(f.s=f.c.run?await g(f.c.run)||await g(f.c.run)?"pass":"fail":"todo",O())}async function M(m,C){let T=[];await Ze(m,{run:"await wait(700); return !!window.quest;",noErrors:!0,timeout:5e3})||T.push("The game must start with no errors and set window.quest.");for(let O of C||[])O.run&&!await Ze(m,{run:O.run,timeout:5e3,delay:600})&&!await Ze(m,{run:O.run,timeout:5e3,delay:600})&&T.push(O.text);return{ok:T.length===0,failures:T}}function q(){let m=a.design;n&&(n.destroy(),n=null);let C=s("input",{class:"kid-input",maxlength:100,placeholder:"e.g. make it night","aria-label":"What should change?"}),T=null,R=Me(Cn(m).map(b=>({id:b.id,label:b.label,emoji:"\u2728"})),null,b=>{T=b,C.value=""},{label:"Ideas",cls:"chips4"}),O=()=>t.querySelector(".kid-say"),g=async()=>{let b=rt(C.value.trim()).text;if(!b&&!T){C.focus();return}let k=b||(Cn(m).find(I=>I.id===T)||{}).label||T,w=fo()&&a.source==="ai",x=!!b&&Ac(b),L=()=>{O().textContent="Say exactly what to change, like \u201Cfaster\u201D.",_("fairy")};if(w&&x)return L();if(w){O().textContent="Playing your song\u2026";try{let I=await Wa({code:a.code,prompt:k,isGame:!0});a.history.push({code:a.code,design:JSON.parse(JSON.stringify(m))}),a.code=I.code}catch(I){O().textContent=I.message.slice(0,60);return}}else{let I=En(m,b||T);if(!I&&x)return L();if(!I){O().textContent="Try faster, more, a timer, hearts or a world.",_("soft");return}a.history.push({code:a.code,design:JSON.parse(JSON.stringify(m))}),a.design=ir(m,I.design),a.design.checks=da(a.design).map(G=>({id:G.id,text:G.text,run:G.run})).concat((m.checks||[]).filter(G=>G.custom)),a.code=ca(a.design),ae(I.said)}$("v2change",{change:k,source:a.source}),rn("changes"),_("ok"),i(11)},f=a.history&&a.history.length>1?ie("\u21B6 Undo",()=>{let b=a.history.pop();a.code=b.code,a.design=b.design,ae("Back to before!"),i(11),he("undo")}):null;D(t).append(be({name:"make-change",nav:e,back:()=>i(11),q:"What one thing should change?",say:"Pick one or type it.",body:[R,C,s("div",{class:"kid-row"},ie("Change it \u2728",g,"primary"),f)]}))}async function A(){let m=a.design,C=m.title||Bt(m),T=a.savedId;T?await to(T,{code:a.code,prompt:bo(m),reply:"Saved",source:a.source}):(T=await tt({name:C,kind:"game",code:a.code,prompt:bo(m)}),a.savedId=T);let R=await V.get("projects",T);R&&(Object.assign(R,{v2:!0,inGallery:!0,design:JSON.parse(JSON.stringify(m)),song:bo(m),source:a.source,name:C}),await V.put("projects",R));let O=J();O.rupees+=a.remixOf?5:20,O.gamesMade=(O.gamesMade||0)+1,fe(O),$("v2save",{id:T,name:C}),i(12),V.all("projects").then(g=>ln("saves",g.filter(f=>f.v2).length)).catch(()=>{})}function E(){let m=a.design,C=s("input",{class:"kid-input name-input",maxlength:32,value:m.title||Bt(m),"aria-label":"Game name"}),T=s("img",{class:"chest-big",src:U("item.chest"),alt:"Treasure chest"});setTimeout(()=>{T.src=U("item.chestOpen"),T.classList.add("open"),_("win")},600);let R=async()=>{let f=rt(C.value.trim()).text.replace(/[<>]/g,"").slice(0,32)||Bt(m);if(m.title=f,a.savedId){let b=await V.get("projects",a.savedId);b&&(b.name=f,b.design.title=f,await V.put("projects",b))}};C.addEventListener("change",R);let O=ie("\u{1F4F1} Play on your phone",async()=>{await R(),kn({id:a.savedId,name:m.title},a.code,a.source==="ai"?null:m)}),g=ie("Done \u2714",async()=>{if(await R(),a.fromLesson===10){let f=J();f.learn=f.learn||{},f.learn[10]={at:Date.now()},fe(f),he("lesson_10")}Ue.del(Mn),e("#/home")},"primary");D(t).append(be({name:"make-celebrate",nav:e,q:"Name your game!",say:a.fromLesson===10?"Lesson 10 done: you made a real game!":"You made a real game!",body:[T,C,s("div",{class:"kid-row"},O,g)]})),qt()}r()}async function cr(t,e,o){let a=await V.get("projects",o);if(!a){e("#/home");return}let{versions:n}=await Promise.resolve().then(()=>(Fe(),fs)),i=await n(o),r=i.length?i[i.length-1].code:"",c=s("div",{class:"play-box big"}),h=Le(c,{onWon:()=>he("win_own"),onCorner:()=>{a.source!=="ai"&&he("game_corner")}});e.onLeave=()=>h.destroy(),D(t).append(be({name:"my-game",nav:e,back:()=>e("#/home"),title:a.name,wide:!0,body:[c,s("div",{class:"kid-row play-btns"},ie("\u21BB Play again",()=>h.run(r,{game:!0})),a.design?ie("\u{1F3A8} Remix",()=>e("#/make/remix/"+o)):null,ie("\u{1F4F1} Phone",()=>kn(a,r,a.source==="ai"?null:a.design)),ie("\u{1F5D1}",async()=>{let{confirmDialog:l}=await Promise.resolve().then(()=>(_e(),_n));if(await l('Delete "'+a.name+'"?',"Delete")){let{deleteProject:u}=await Promise.resolve().then(()=>(Fe(),fs));await u(o),e("#/home")}},"ghost",{"aria-label":"Delete"}))]})),setTimeout(()=>h.run(r,{game:!0}),50)}_e();Ve();it();Fe();var Ln=[{n:1,title:"Exact instructions",q:"Tell Link the way to the chest.",say:"Robots do exactly what you say.",refl:["Robots need exact steps","Robots can guess","Robots are slow"]},{n:2,title:"Clear vs vague songs",q:"Which song gets the right button?",say:"Clear songs get what you want.",refl:["Clear songs work better","Vague songs are better","Songs don\u2019t matter"]},{n:3,title:"A button that says hi",q:"What should your button say?",say:"Code tells a button what to do.",refl:["Code makes the button talk","The button guessed","It\u2019s magic, no code"]},{n:4,title:"One change + Undo",q:"Press Undo to fix it.",say:"Five changes at once broke it.",refl:["Change one thing at a time","Change everything at once","Never test"]},{n:5,title:"Score = a variable",q:"Click the rupee 5 times.",say:"A variable is a box that remembers.",refl:["A variable remembers a number","A variable is a color","A variable is a sound"]},{n:6,title:"When I press\u2026 = events",q:"Which key makes Link jump?",say:"An event is something that happens.",refl:["A key press is an event","Events are colors","Events never happen"]},{n:7,title:"If you touch\u2026 = rules",q:"If Link touches a Keese, then what?",say:"A rule says: if this, then that.",refl:["If this happens, do that","Rules are random","Games have no rules"]},{n:8,title:"Things that move = loops",q:"How many Keese should fly?",say:"A loop repeats the same steps.",refl:["A loop repeats steps","A loop stops everything","A loop is a color"]},{n:9,title:"Bugs: read the error",q:"Which fix makes the game work?",say:"Read Dark Link\u2019s error first.",refl:["Read the error, fix one thing","Change everything","Give up"]},{n:10,title:"Plan a game",q:"Ready to plan your own game?",say:"Big games start with a plan.",refl:[]}],Ec=()=>J().learn||{};function ur(t,e){ve("hub");let o=Ec(),a=Ln.find(c=>!o[c.n]),n=s("div",{class:"learn-bar","aria-label":Object.keys(o).length+" of 10 lessons done"},Ln.map(c=>s("span",{class:"ld"+(o[c.n]?" done":a&&a.n===c.n?" now":"")},String(c.n)))),i=a?ie("\u25B6  "+a.n+". "+a.title,()=>e("#/learn/"+a.n),"primary mega"):ie("\u{1F3AE}  Make a game",()=>e("#/make/new"),"primary mega"),r=J().ocarina?S("\u{1F3B5} Fairy Ocarina",()=>e("#/ocarina"),"kid-link"):null;D(t).append(be({name:"learn",nav:e,back:()=>e("#/home"),title:"Learn the magic",q:a?null:"You learned all the magic!",say:a?"Ten short lessons. One big idea each.":null,body:[n,s("div",{class:"kid-row"},i),r,S("More lessons (classic)",()=>e("#/classic"),"kid-link")]}))}var Mc=`<!DOCTYPE html><html><head><title>Rupees</title><style>body{font-family:sans-serif;background:#e8f8e0;text-align:center;padding-top:24px;margin:0} button{font-size:80px;background:none;border:none;cursor:pointer} p{font-size:36px;color:#1f4a2e;font-weight:bold}</style></head><body>
<button id="rupee">\u{1F48E}</button>
<p>Rupees: <span id="count">0</span></p>
<script>
// The variable: a box named rupees that remembers a number
let rupees = 0;
document.getElementById('rupee').addEventListener('click', function () {
  rupees = rupees + 1; // put one more in the box
  document.getElementById('count').textContent = rupees;
  console.log('rupees=' + rupees);
});
<\/script></body></html>`,dr=t=>`<!DOCTYPE html><html><head><title>Jump!</title></head><body><script>
// EVENT: when this key is pressed, Link jumps
const JUMP_KEY = '`+t+`';
const link = { x: 222, y: 222, w: 36, h: 44, vy: 0 };
let jumps = 0;
Q.game({ w: 480, h: 320, noTapToStart: true,
  update(dt) {
    if (Q.tap(JUMP_KEY) && link.y >= 222) { link.vy = -430; jumps = jumps + 1; Q.sound('jump'); console.log('jump'); }
    link.vy = link.vy + 1100 * dt;
    link.y = Math.min(222, link.y + link.vy * dt);
    Q.quest({ jumps: jumps });
  },
  draw() {
    Q.bg('bg.forest', '#8fd3ff');
    Q.rect(0, 266, 480, 54, '#4caf50');
    Q.sprite('link', link.x, link.y, link.w, link.h);
    Q.text('Jumps: ' + jumps, 14, 20, { size: 20 });
  }
});
<\/script></body></html>`,Lc=t=>`<!DOCTYPE html><html><head><title>Rules</title></head><body><script>
// THE RULE: what happens IF Link touches the Keese
const RULE = '`+t+`';
const link = { x: 120, y: 150, w: 30, h: 34 };
const keese = { x: 420, y: 60, w: 30, h: 24, gone: false };
let hearts = 3, rupees = 0, wait = 0;
Q.game({ w: 480, h: 320, noTapToStart: true,
  update(dt) {
    let dx = 0, dy = 0;
    if (Q.key('left')) dx = -150 * dt; if (Q.key('right')) dx = 150 * dt;
    if (Q.key('up')) dy = -150 * dt; if (Q.key('down')) dy = 150 * dt;
    link.x = Q.clamp(link.x + dx, 0, 450); link.y = Q.clamp(link.y + dy, 0, 286);
    if (!keese.gone) { keese.x += (link.x - keese.x) * 0.9 * dt; keese.y += (link.y - keese.y) * 0.9 * dt; }
    wait = wait - dt;
    if (!keese.gone && wait <= 0 && Q.hit(link, keese)) {
      if (RULE === 'heart') { hearts = hearts - 1; Q.sound('hurt'); Q.shake(5, 0.3); }
      else if (RULE === 'rupee') { rupees = rupees + 1; Q.sound('rupee'); }
      else { keese.gone = true; Q.particles(keese.x + 15, keese.y + 12, { color: '#c4b5fd' }); Q.sound('magic'); }
      wait = 1.5; keese.x = 440; keese.y = Q.rand(20, 280);
      console.log('touch');
    }
  },
  draw() {
    Q.bg('bg.forest', '#8fd3ff');
    Q.sprite('link', link.x, link.y, link.w, link.h);
    if (!keese.gone) Q.sprite('keese', keese.x, keese.y, 32, 32);
    for (let i = 0; i < 3; i++) Q.sprite('heart', 380 + i * 30, 6, 26, 26, { empty: i >= hearts });
    Q.text('Rupees: ' + rupees, 14, 20, { size: 20 });
  }
});
<\/script></body></html>`,Ic=t=>`<!DOCTYPE html><html><head><title>Loops</title></head><body><script>
const HOW_MANY = `+t+`;
const keese = [];
// A LOOP: repeat HOW_MANY times, making one Keese each time
for (let i = 0; i < HOW_MANY; i++) {
  keese.push({ x: 30 + (i * 47) % 400, y: 30 + (i * 61) % 240, vx: 60 + i * 12, vy: 40 + i * 9 });
}
console.log('keese=' + keese.length);
// A TIMER: every 2 seconds, all Keese turn around
Q.every(2, function () { for (const k of keese) { k.vx = -k.vx; } });
Q.game({ w: 480, h: 320, noTapToStart: true,
  update(dt) {
    for (const k of keese) {
      k.x += k.vx * dt; k.y += k.vy * dt;
      if (k.y < 0 || k.y > 290) k.vy = -k.vy;
      if (k.x < 0 || k.x > 450) k.vx = -k.vx;
    }
    Q.quest({ enemies: keese.length });
  },
  draw() {
    Q.bg('bg.forest', '#8fd3ff');
    for (const k of keese) Q.sprite('keese', k.x, k.y, 32, 32);
    Q.text('Keese: ' + keese.length, 14, 20, { size: 20 });
  }
});
<\/script></body></html>`,hr=t=>`<!DOCTYPE html><html><head><title>Bug hunt</title></head><body><script>
// Dark Link changed one word in this game...
const enemyName = `+(t?"'keese'":"keeese")+`;
const link = { x: 200, y: 150 };
Q.game({ w: 480, h: 320, noTapToStart: true,
  update(dt) { if (Q.key('left')) link.x -= 150 * dt; if (Q.key('right')) link.x += 150 * dt; },
  draw() {
    Q.bg('bg.forest', '#8fd3ff');
    Q.sprite('link', link.x, link.y, 34, 38);
    Q.sprite(enemyName, 360, 80, 34, 34);
    Q.text('It works!', 14, 20, { size: 20 });
  }
});
<\/script></body></html>`;function pr(t,e,o){let a=Ln.find(A=>A.n===Number(o));if(!a){e("#/learn");return}let n=null,i=!1,r=[];e.onLeave=()=>r.forEach(A=>A.destroy());let c=(A,E)=>{let m=Le(A,E||{});return r.push(m),m},h=[],l=A=>h.push(A),u=s("div",{class:"lesson-check"},s("span",{class:"ci-box"},"\u2610"),s("span",{class:"ci-t"},"")),d=(A,E)=>{u.querySelector(".ci-t").textContent=A,u.querySelector(".ci-box").textContent=E?"\u2714":"\u2610",u.classList.toggle("pass",!!E)},p=A=>{i||(i=!0,d(A,!0),_("ok"),setTimeout(()=>q(),1100))},y=A=>s("div",{class:"lesson-preview "+(A||"")}),M=[];if(a.n===1){let A=["L...",".#..","...C","...."],E=s("div",{class:"robot-board"}),m={x:0,y:0},C=[];A.forEach((f,b)=>[...f].forEach((k,w)=>{let x=s("div",{class:"rb-cell"+(k==="#"?" tree":"")},k==="C"?s("img",{src:U("item.chest"),alt:"chest"}):null);C.push(x),E.appendChild(x)}));let T=s("img",{class:"rb-hero",src:U("char.linkFull"),alt:"Link"});E.appendChild(T);let R=()=>{T.style.left=m.x*25+"%",T.style.top=m.y*25+"%"};R();let O=s("input",{class:"kid-input",placeholder:"right 3, down 2",maxlength:60,"aria-label":"Your words for Link"}),g=ie("Go \u2192",async()=>{let f=Vs(O.value);if(!f.length){d("Use words like: right 3, down 2",!1);return}m={x:0,y:0},R();let b={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};for(let k of f){await new Promise(L=>setTimeout(L,380));let w=m.x+b[k][0],x=m.y+b[k][1];if(w<0||x<0||w>3||x>3||A[x][w]==="#"){d("Bonk! Count the squares again.",!1),_("soft");return}m={x:w,y:x},R(),_("click")}if(A[m.y][m.x]==="C"){$("plan",{lessonId:"learn1",spec:"words: "+O.value});let k=J();k.firstWords=O.value.slice(0,120),fe(k),p("Link reached the chest!")}else d("Link stopped early. Count the squares!",!1)},"primary");d("Link reaches the chest",!1),M=[E,s("div",{class:"kid-row"},O,g),u]}if(a.n===2){let A=y();n=c(A);let E=Me([{id:"vague",label:"\u201CMake it cool\u201D",emoji:"\u{1F937}"},{id:"clear",label:"\u201CA green button that says Hi\u201D",emoji:"\u{1F3AF}"}],null,m=>{m==="vague"?(n.run(Oa(ut.hi0)),d("It guessed! Try the other song.",!1),_("soft")):(n.run(ut.hi2),p("The right button!"))},{label:"Songs",cls:"songs2"});d("The AI builds the right button",!1),M=[E,A,u]}if(a.n===3){let A=y();n=c(A);let E=s("input",{class:"kid-input",value:"Hi, hero!",maxlength:30,"aria-label":"What the button says"}),m=ie("Build \u2728",async()=>{let C=(E.value.trim()||"Hi, hero!").replace(/['"\\<>`]/g,"").slice(0,30),T=ut.hi1.split("Hi, hero!").join(C);n.run(T),d("Click your button\u2026",!1),await Ze(T,{run:'document.querySelector("button").click(); await wait(150); return text().includes('+JSON.stringify(C)+");"})&&p("Your button says \u201C"+C+"\u201D!")},"primary");d("Your button shows your words",!1),M=[s("div",{class:"kid-row"},E,m),A,u]}if(a.n===4){let A=y(),E=s("p",{class:"lesson-err"},"\u26A0\uFE0F The button stopped working!");n=c(A),l(()=>n.run(ut.hi2messy));let m=ie("\u21B6 Undo",async()=>{n.run(ut.hi2),E.hidden=!0,await Ze(ut.hi2,{run:'document.querySelector("button").click(); await wait(150); return /hero/i.test(text());'})&&p("It works again!")},"primary");d("The button works again",!1),M=[A,E,s("div",{class:"kid-row"},m),u]}if(a.n===5){let A=y(),E=s("b",null,"0"),m=s("div",{class:"var-box"},s("span",{class:"var-name"},"rupees"),s("span",{class:"var-eq"},"="),E);n=c(A,{onLog:(C,T)=>{let R=/rupees=(\d+)/.exec(T);R&&(E.textContent=R[1],m.classList.remove("bump"),m.offsetWidth,m.classList.add("bump"),Number(R[1])>=5&&p("The box remembers 5!"))}}),l(()=>n.run(Mc)),d("The box shows 5",!1),M=[m,A,u]}if(a.n===6){let A=y("game");n=c(A,{onLog:(C,T)=>{T==="jump"&&p("Your key made Link jump!")}});let E={a:"Space",up:"\u2191 Up arrow",start:"Enter"},m=Me(Object.entries(E).map(([C,T])=>({id:C,label:T,emoji:"\u2328\uFE0F"})),"a",C=>{n.run(dr(C),{game:!0}),d("Click the game, then press "+E[C],!1)},{label:"Keys",cls:"keys3"});l(()=>n.run(dr("a"),{game:!0})),d("Click the game, then press Space",!1),M=[m,A,u]}if(a.n===7){let A=y("game");n=c(A,{onLog:(m,C)=>{C==="touch"&&p("Your rule worked!")}});let E=Me([{id:"heart",label:"Lose a heart",emoji:"\u{1F494}"},{id:"rupee",label:"Get a rupee",emoji:"\u{1F48E}"},{id:"flyaway",label:"Keese vanishes",emoji:"\u{1F4A8}"}],null,m=>{n.run(Lc(m),{game:!0}),d("Wait for the Keese to touch Link\u2026",!1)},{label:"Rules",cls:"keys3"});d("Pick a rule, then watch",!1),M=[E,A,u]}if(a.n===8){let A=y("game"),E=0,m=s("div",{class:"code-snip"},s("code",null,"for (let i = 0; i < "),s("code",{class:"hl"},"?"),s("code",null,"; i++)"));n=c(A,{onLog:(T,R)=>{let O=/keese=(\d+)/.exec(R);O&&Number(O[1])===E&&E>0&&p("The loop made "+E+" Keese!")}});let C=Me([1,3,5,10].map(T=>({id:String(T),label:String(T),emoji:"\u{1F987}"})),null,T=>{E=Number(T),m.querySelector(".hl").textContent=T,n.run(Ic(E),{game:!0})},{label:"How many",cls:"nums4"});d("The loop makes your Keese",!1),M=[C,m,A,u]}if(a.n===9){let A=y("game"),E=s("div",{class:"lesson-err big"},"\u2026"),m=!1;n=c(A,{onError:T=>{m=!0;let R=La(T);E.textContent="\u26A0\uFE0F "+R.title+": "+T.replace(/^Uncaught\s+\w*Error:\s*/,"")}}),l(()=>n.run(hr(!1),{game:!0}));let C=Me([{id:"typo",label:"Change keeese to keese",emoji:"\u270F\uFE0F"},{id:"delete",label:"Delete Link",emoji:"\u{1F5D1}\uFE0F"},{id:"music",label:"Add more music",emoji:"\u{1F3B5}"}],null,async T=>{if(T!=="typo"){d("That won\u2019t fix the typo. Read the error!",!1),_("soft");return}let R=hr(!0);n.run(R,{game:!0}),E.textContent="\u2714 No more errors!",await Ze(R,{run:"await wait(500); return true;",noErrors:!0})&&(p("You beat Dark Link\u2019s bug!"),he("dark_link"))},{label:"Fixes",cls:"keys3"});d("The game runs with no error",!1),M=[E,C,A,u]}a.n===10&&(d("Make your own game",!1),M=[s("img",{class:"kid-hero",src:U("char.linkCheer")||U("char.link"),alt:""}),s("div",{class:"kid-row"},ie("Plan my game \u2728",()=>e("#/make/lesson"),"primary mega")),u]),D(t).append(be({name:"learn-"+a.n,nav:e,back:()=>e("#/learn"),dots:[a.n,10],q:a.q,say:a.say,body:M,wide:[2,3,4,6,7,8,9].includes(a.n)})),h.forEach(A=>A());function q(){r.forEach(m=>m.destroy());let A=s("img",{class:"chest-big",src:U("item.chest"),alt:"Treasure chest"});setTimeout(()=>{A.src=U("item.chestOpen"),A.classList.add("open"),_("chest")},400);let E=Me(a.refl.map((m,C)=>({id:String(C),label:m,emoji:["\u{1F4A1}","\u{1F914}","\u{1F636}"][C]})),null,m=>{let C=J();C.learn=C.learn||{};let T=!C.learn[a.n];C.learn[a.n]={at:Date.now()},T&&(C.rupees+=5),a.n>=4&&(C.ocarina=!0),fe(C),a.n===3&&he("lesson_3"),a.n===6&&he("lesson_6"),$("reflection",{lessonId:"learn"+a.n,q:"What did you learn?",chip:a.refl[Number(m)],good:m==="0"}),_(m==="0"?"ok":"soft"),setTimeout(()=>e("#/learn"),500)},{label:"What did you learn?",cls:"refl"});D(t).append(be({name:"learn-"+a.n+"-chest",nav:e,back:()=>e("#/learn"),dots:[a.n,10],q:"What did you learn?",say:"You opened the chest!",body:[A,E]}))}}_e();Fe();Ve();var qc="Fan art inspired by The Legend of Zelda: Ocarina of Time. Not affiliated with or endorsed by Nintendo.",In="0000",$a=0;function fr(t,e){if(Date.now()<$a)return qn(t,e);let o=oo.get(),a=!o||o.mustChange,n=s("input",{class:"inp pin",type:"password",inputmode:"numeric",maxlength:4,autocomplete:"off",placeholder:"\u2022\u2022\u2022\u2022","aria-label":"PIN"}),i=s("p",{class:"muted"},a?"First visit: the starting PIN is 0000. You\u2019ll choose your own PIN next.":"Enter the 4-digit parent PIN."),r=async()=>{let c=n.value.trim();if(!/^\d{4}$/.test(c)){i.textContent="Please enter 4 digits.";return}if(!(a?c===In&&(!o||o.hash===await Ht(In)||o.mustChange):await Ht(c)===o.hash)){i.textContent="That PIN isn\u2019t right.",n.value="";return}if(a)return mr(t,e,!0);$a=Date.now()+10*6e4,qn(t,e)};n.addEventListener("keydown",c=>{c.key==="Enter"&&r()}),D(t).append(s("div",{class:"parent scene-plain"},Ie("Parent corner","#/home",e),s("div",{class:"card-panel pin-card"},s("h2",null,"\u{1F512} Grown-ups only"),i,n,S("Unlock",r,"primary big")))),setTimeout(()=>n.focus(),50)}function mr(t,e,o){let a=s("input",{class:"inp pin",type:"password",inputmode:"numeric",maxlength:4,placeholder:"New PIN","aria-label":"New PIN"}),n=s("input",{class:"inp pin",type:"password",inputmode:"numeric",maxlength:4,placeholder:"Again","aria-label":"Repeat new PIN"}),i=s("p",{class:"muted"},o?"Choose your own 4-digit PIN (not 0000). The player shouldn\u2019t know it.":"Choose a new 4-digit PIN."),r=async()=>{if(!/^\d{4}$/.test(a.value)||a.value!==n.value){i.textContent="Both PINs must match and be 4 digits.";return}if(a.value===In){i.textContent="0000 is the starting PIN. Pick a different one.";return}oo.set({hash:await Ht(a.value),mustChange:!1,setAt:Date.now()}),$a=Date.now()+10*6e4,ae("PIN saved."),qn(t,e)};D(t).append(s("div",{class:"parent scene-plain"},Ie("Parent corner","#/home",e),s("div",{class:"card-panel pin-card"},s("h2",null,"Set your PIN"),i,a,n,S("Save PIN",r,"primary big")))),setTimeout(()=>a.focus(),50)}var Oc={vague_prompt:"Vague prompt (growing: being specific)",too_many_changes:"Too many changes at once (growing: one change at a time)",didnt_test:"Didn\u2019t test (growing: testing first)",didnt_read_error:"Didn\u2019t read the error (growing: reading clues)",gave_up_fast:"Gave up too fast (growing: sticking with it)"};async function qn(t,e){let o=[["report","Report"],["rewards","Rewards"],["ai","AI & key"],["data","Backup"],["settings","Settings"],["about","About"]],a="report",n=s("div",{class:"parent-body"}),i=s("div",{class:"tabs",role:"tablist"},o.map(([c,h])=>S(h,()=>{a=c,r()},"tab",{role:"tab","data-tab":c})));async function r(){i.querySelectorAll(".tab").forEach(c=>c.classList.toggle("on",c.dataset.tab===a)),D(n),a==="report"&&await Dc(n),a==="ai"&&Pc(n),a==="rewards"&&Qc(n),a==="data"&&Bc(n),a==="settings"&&Nc(n,t,e),a==="about"&&n.append(s("div",{class:"card-panel"},s("h3",null,"About Code Quest"),s("p",null,"Code Quest teaches vibe coding (building software by describing it to an AI) and game making, step by step. All progress stays in this browser."),s("p",{class:"credit"},qc),s("p",{class:"small muted"},"Music is original. Fonts: SIL Open Font License. Version "+(window.CQ_VERSION||"dev")+"."),S("How to install",()=>e("#/help"),"ghost")))}D(t).append(s("div",{class:"parent scene-plain"},Ie("Parent corner","#/home",e),s("div",{class:"row end"},S("Lock",()=>{$a=0,e("#/home")},"ghost small")),i,n)),r()}function Qc(t){let e=lt(),o=e.rewards.map(d=>({...d})),a=s("div",{class:"reward-edit"}),n=()=>{D(a),o.forEach((d,p)=>a.appendChild(s("div",{class:"row reward-row"},s("input",{class:"inp emoji-inp",value:d.emoji,maxlength:8,"aria-label":"Emoji",onInput:y=>{d.emoji=y.target.value}}),s("input",{class:"inp reward-text",value:d.text,maxlength:60,"aria-label":"Reward",onInput:y=>{d.text=y.target.value}}),S("Remove",()=>{o.splice(p,1),n()},"tiny ghost"))))};n();let i=s("input",{class:"inp num-inp",type:"number",min:1,max:10,value:e.tokensPerTicket,"aria-label":"Secrets per ticket"}),r=s("input",{class:"inp num-inp",type:"number",min:0,max:14,value:e.weeklyCap,"aria-label":"Weekly cap"}),c=s("input",{type:"checkbox",checked:e.enabled,"aria-label":"Rewards on"}),h=s("div"),l=()=>{D(h);let d=It(),p=go();h.append(s("p",{class:"small"},"Tickets this week (all apps): "+d.filter(y=>$e(y.earnedAt)>=p).length+" of "+lt().weeklyCap+"."),d.length?s("table",{class:"tbl tickets-tbl"},s("tr",null,s("th",null,"Reward"),s("th",null,"App"),s("th",null,"Earned"),s("th",null,"Status")),d.slice(0,60).map(y=>s("tr",null,s("td",null,(y.emoji||"")+" "+(y.rewardText||"")),s("td",null,{code:"Code Quest",math:"Math Arena",lang:"Language Quest"}[y.app]||String(y.app||"")),s("td",null,$e(y.earnedAt)?Ke($e(y.earnedAt)):""),s("td",null,y.status==="used"?"Used "+($e(y.usedAt)?Ke($e(y.usedAt)):""):S("Mark as used",()=>{Zo(M=>{let q=M.find(A=>A.id===y.id);q&&(q.status="used",q.usedAt=new Date().toISOString())}),ae("Marked as used."),l()},"tiny"))))):s("p",{class:"muted"},"No tickets yet."))};l();let u=Te();t.append(s("div",{class:"card-panel"},s("h3",null,"Secret Treasures"),s("p",null,"Hidden Gold Skulltula tokens (golden beetles in the Starlit Grove look) are tucked into Code Quest. Every few tokens earn a Reward Ticket: he picks a real reward from your list and shows you the ticket; you approve it with your PIN."),s("p",{class:"small muted"},"Shared by Math Arena, Language Quest and Code Quest on this browser."),s("p",{class:"small"},"Found in Code Quest: "+Object.keys(u.found).length+" of "+ft.length+". Tokens waiting: "+u.tokens+"."),s("label",{class:"row"},c," Rewards on"),s("label",null,"Secrets per ticket (1\u201310) "),i,s("label",null," Weekly ticket cap, all apps (0\u201314) "),r),s("div",{class:"card-panel"},s("h3",null,"Reward list (up to 8)"),s("p",{class:"small muted"},"No real names: if you like, type your pet\u2019s name here on this device."),a,s("div",{class:"row"},S("+ Add a reward",()=>{if(o.length>=8){ae("8 rewards at most.");return}o.push({id:"r"+Date.now().toString(36),emoji:"\u{1F381}",text:""}),n()},"ghost"),S("Save rewards",()=>{on({rewards:o.filter(d=>String(d.text||"").trim()),tokensPerTicket:i.value,weeklyCap:r.value,enabled:c.checked}),ae("Rewards saved."),l()},"primary"))),s("div",{class:"card-panel"},s("h3",null,"Tickets"),h))}async function Dc(t){let e=J(),[o,a,n,i,r,c,h,l,u,d,p,y]=await Promise.all([Qe("prompt"),Qe("reflection"),Qe("mistake"),Qe("coach"),V.all("projects"),Qe("override"),Qe("privacy"),Qe("complete"),Qe("spotted"),Qe("microedit"),Qe("v2idea"),Qe("v2change")]),M=r.filter(f=>f.v2),q=Object.keys(e.learn||{}).length,A=l.length?Math.round(c.length/l.length*100):0,E=u.length?"how he caught the AI being wrong (he did it "+u.length+" time"+(u.length>1?"s":"")+")":l.length?"his favorite thing he built, and the song (prompt) that made it":'the first lesson, and what a "song" for the AI is',m=Xe("vibe"),C=Xe("game"),T=f=>f.filter(b=>e.done[b.id]).length,R={};for(let f of n)R[f.kind]=(R[f.kind]||0)+1;let O=e.quiz.answered?Math.round(e.quiz.correct/e.quiz.answered*100)+"%":"\u2014",g=f=>(ro.find(b=>b.id===f)||{}).title||f||"Workshop";t.append(s("div",{class:"stat-grid"},Ne("Games made",String(M.length)),Ne("Learn the magic",q+" / 10"),Ne("Vibe Coding Trail (classic)",T(m)+" / "+m.length),Ne("Game Builder Trail (classic)",T(C)+" / "+C.length),Ne("Prompts played",String(o.length)),Ne("Quiz",e.quiz.answered+" answered, "+O+" right"),Ne("Treasures",(e.items||[]).length+" of "+jt.length),Ne("Projects",String(r.length))),s("div",{class:"card-panel ask-line"},s("b",null,"\u{1F4AC} Ask him to show you\u2026 "),E+"."),s("div",{class:"card-panel"},s("h3",null,"Games he designed"),M.length?s("table",{class:"tbl"},s("tr",null,s("th",null,"Game"),s("th",null,"Idea"),s("th",null,"Built by"),s("th",null,"Versions"),s("th",null,"When")),M.sort((f,b)=>b.updatedAt-f.updatedAt).slice(0,20).map(f=>s("tr",null,s("td",null,f.name),s("td",null,f.design&&f.design.idea||""),s("td",null,f.source==="ai"?"AI (checked)":"Practice build"),s("td",null,String(f.versions||1)),s("td",null,Ke(f.updatedAt))))):s("p",{class:"muted"},"None yet."),p.length?s("p",{class:"small"},"Ideas he typed: ",p.filter(f=>f.text).slice(0,8).map(f=>"\u201C"+f.text+"\u201D").join(", ")||"(he picked idea cards)"):null,y.length?s("p",{class:"small"},"Changes he asked for: ",y.slice(0,10).map(f=>"\u201C"+f.change+"\u201D").join(", ")):null),s("div",{class:"card-panel"},s("h3",null,"Checks and safety"),s("p",null,"\u201CIt works for me\u201D overrides: "+c.length+" in "+l.length+" finished lessons ("+A+"%). ",A>20?s("b",{class:"warn"},"Over 20%: worth sitting with him while he tests."):s("span",{class:"muted"},"Fine (under 20%).")),s("p",null,"Personal info removed from songs: "+h.length+(h.length?" ("+Array.from(new Set(h.flatMap(f=>f.found||[]))).join(", ")+")":"")+"."),s("p",null,"Times he caught the AI being wrong: "+u.length+" \u2022 values he changed himself in the code: "+d.length+".")),s("div",{class:"card-panel"},s("h3",null,"Growing habits"),s("p",{class:"small muted"},"Counted automatically as growth moments. The player never sees these as mistakes."),s("ul",{class:"mistakes"},Object.entries(Oc).map(([f,b])=>{let k=n.find(w=>w.kind===f&&w.detail);return s("li",null,s("b",null,b+": "+(R[f]||0)),k?s("div",{class:"small muted"},"e.g. \u201C"+String(k.detail).slice(0,90)+"\u201D"):null)}))),s("div",{class:"card-panel"},s("h3",null,"Recent prompts"),o.length?s("table",{class:"tbl"},s("tr",null,s("th",null,"When"),s("th",null,"Lesson"),s("th",null,"Prompt"),s("th",null,"Ver."),s("th",null,"By")),o.slice(0,40).map(f=>s("tr",null,s("td",null,Ke(f.at)),s("td",null,g(f.lessonId)),s("td",null,f.prompt,f.issues&&f.issues.length?s("div",{class:"small warn"},"Navi noticed: "+f.issues.join(", ")):null),s("td",null,"v"+f.version),s("td",null,{ai:"AI",mock:"Practice",guess:"AI guessed",me:"Typed by him",template:"Remix"}[f.source]||f.source)))):s("p",{class:"muted"},"No prompts yet.")),s("div",{class:"card-panel"},s("h3",null,"Navi\u2019s coaching questions"),i.length?s("ul",{class:"small"},i.slice(0,15).map(f=>s("li",null,"\u201C"+f.prompt+"\u201D \u2192 ",s("i",null,f.question)))):s("p",{class:"muted"},"None yet.")),s("div",{class:"card-panel"},s("h3",null,"Why? reflections"),a.length?s("ul",null,a.slice(0,30).map(f=>s("li",null,s("b",null,g(f.lessonId)+": "),f.q+" \u2192 ",s("i",null,[f.chip,f.text].filter(Boolean).join(" / ")),f.good?"":s("span",{class:"small warn"}," (worth talking about)")))):s("p",{class:"muted"},"None yet.")),s("div",{class:"card-panel"},s("h3",null,"Projects and versions"),r.length?s("ul",null,r.sort((f,b)=>b.updatedAt-f.updatedAt).slice(0,30).map(f=>s("li",null,f.name+" \u2014 "+(f.versions||1)+" versions, "+Ke(f.updatedAt)+" ",S("Versions",()=>Wc(f),"tiny ghost")))):s("p",{class:"muted"},"None yet.")))}async function Wc(t){let e=await ot(t.id);ke({title:t.name,body:s("div",{class:"ver-list"},e.slice().reverse().map(o=>s("div",{class:"ver"},s("b",null,"v"+o.n)," ",s("span",{class:"small"},o.prompt?"\u201C"+o.prompt+"\u201D":o.reply),s("div",{class:"small muted"},(o.source||"")+" \u2022 "+Ke(o.createdAt))))),actions:[{label:"Close"}]})}var Ne=(t,e)=>s("div",{class:"stat card-panel"},s("div",{class:"stat-val"},e),s("div",{class:"stat-label"},t));function Pc(t){let e=X(),o=s("input",{class:"inp",type:"password",placeholder:Yt()?"Saved: \u2022\u2022\u2022\u2022"+lo().slice(-4):"Paste your Anthropic API key (sk-ant-...)",autocomplete:"off","aria-label":"API key"}),a=s("p",{class:"small"}),n=s("input",{class:"inp",value:e.models.coach,"aria-label":"Coach model"}),i=s("input",{class:"inp",value:e.models.edit||we.edit,"aria-label":"Edit model"}),r=s("input",{class:"inp",value:e.models.build,"aria-label":"Build model"}),c=s("input",{class:"inp",type:"number",min:"0",step:"0.1",value:String(e.dailyCapUSD),"aria-label":"Daily cap in dollars"}),h=s("input",{class:"inp",value:e.apiBase,"aria-label":"API base URL"}),l=s("input",{type:"checkbox",checked:e.aiOn!==!1}),u=Os(),d=ci(),p=Da(),y=()=>{let M=X();M.models={coach:n.value.trim()||we.coach,edit:i.value.trim()||we.edit,build:r.value.trim()||we.build},M.dailyCapUSD=Math.max(0,Number(c.value)||0),M.apiBase=h.value.trim()||bt.apiBase,M.aiOn=l.checked,ce(M),ae("Saved.")};t.append(s("div",{class:"card-panel"},s("h3",null,"AI key"),s("p",{class:"small"},"With a key, the real AI builds exactly what the player asks (small edits with a fast model, a stronger model when a check fails), and free builds work. Without a key, all lessons, quizzes and the template playground still work in practice mode."),s("div",{class:"key-steps"},s("b",null,"Set up a safe key (5 minutes):"),s("ol",null,s("li",null,"In the Anthropic Console, create a separate workspace just for the family apps (a spend limit can\u2019t be set on the Default workspace)."),s("li",null,"Set a LOW monthly spend limit on that workspace, for example $5\u201310. This is the real protection."),s("li",null,"Create an API key inside that workspace (workspace-scoped) and paste it here."))),s("p",{class:"small muted"},"The key stays in this browser only (localStorage \u201C"+Fo+"\u201D), shared with the other family apps on this site. Note: any page on the same site (sina2jp.github.io) can read it, so the Console spend limit is what really protects you. It is never put in backups, and the player\u2019s apps run in a locked sandbox that cannot read it."),o,s("div",{class:"row"},S("Save key",async()=>{let M=o.value.trim();if(!/^sk-/.test(M)){a.textContent="That doesn\u2019t look like an Anthropic key (it starts with sk-).";return}Is(M),o.value="",o.placeholder="Saved: \u2022\u2022\u2022\u2022"+M.slice(-4),a.textContent="Key saved. Finding the newest models...";try{let q=await jo();n.value=q.coach,i.value=q.edit,r.value=q.build,a.textContent="Key saved. Models: fast "+q.coach+" \u2022 strong "+q.build+"."}catch(q){a.textContent="Key saved. "+q.message}},"primary"),S("Test key",async()=>{a.textContent="Testing...";try{let M=await jo();n.value=M.coach,i.value=M.edit,r.value=M.build;let q=await Mt({role:"coach",system:"Reply with the single word OK.",messages:[{role:"user",content:"Say OK"}],maxTokens:600,timeoutMs:3e4});a.textContent="It works! The AI said: "+q.text.slice(0,40)+" \u2022 Models picked: fast "+M.coach+" \u2022 strong "+M.build+"."}catch(M){a.textContent=M.message}},"ghost"),S("Remove key",async()=>{await wt("Remove the AI key from this browser? (Other family apps here use it too.)","Remove")&&(Is(""),o.placeholder="Paste your Anthropic API key (sk-ant-...)",a.textContent="Removed.")},"ghost danger-text")),a,s("label",{class:"switch-row"},s("span",null,"AI turned on"),l)),s("div",{class:"card-panel"},s("h3",null,"Usage"),s("div",{class:"stat-grid"},Ne("Code Quest today","$"+u.cost.toFixed(3)),Ne("All family apps today","$"+p.cost.toFixed(3)),Ne("Today tokens",(u.inTok+u.outTok).toLocaleString()),Ne("This month (Code Quest)","$"+d.cost.toFixed(2)),Ne("Songs left today",String(ho()))),s("div",{class:"meter"},s("div",{class:"meter-fill",style:{width:Math.min(100,e.dailyCapUSD?p.cost/e.dailyCapUSD*100:0)+"%"}})),s("p",{class:"small"},"The daily cap counts what ALL family apps spent today (shared record \u201CfamilyApps.usage.v1\u201D), so three apps can\u2019t spend three caps. Set the same cap in each app. The monthly spend limit on the key in the Anthropic Console is the real protection."),s("p",{class:"small muted"},"Estimated from token counts: "+e.models.coach+" $"+zo(e.models.coach).join(" / $")+", "+(e.models.edit||we.edit)+" $"+zo(e.models.edit||we.edit).join(" / $")+", "+e.models.build+" $"+zo(e.models.build).join(" / $")+" per million input / output tokens."),s("label",null,"Daily cap (USD, 0 = no cap)"),c),s("div",{class:"card-panel"},s("h3",null,"Models"),s("label",null,"Prompt coach and explanations (fast)"),n,s("label",null,"Small code edits (fast)"),i,s("label",null,"Stronger builder (when a check fails, or a whole new file)"),r,S("Reset to defaults",()=>{n.value=we.coach,i.value=we.edit,r.value=we.build},"ghost small"),s("details",null,s("summary",null,"Advanced"),s("label",null,"API base URL"),h)),S("Save AI settings",y,"primary big"))}function Bc(t){let e=X(),o=s("p",{class:"small"});t.append(s("div",{class:"card-panel"},s("h3",null,"Backup"),s("p",null,"Last backup: "+Ke(e.lastBackupAt)+(e.buildsSinceBackup?" \u2022 "+e.buildsSinceBackup+" builds since then":"")),s("p",{class:"small muted"},"A backup file has all projects, versions, progress and the report. It never contains the AI key or the PIN. Keep it in iCloud Drive or Downloads; use it to move to another device too."),S("\u2B07 Download backup",async()=>{try{let a=await us();Ye("code-quest-backup-"+new Date().toISOString().slice(0,10)+".json",JSON.stringify(a),"application/json");let n=X();n.lastBackupAt=Date.now(),n.buildsSinceBackup=0,ce(n),o.textContent="Backup downloaded."}catch(a){o.textContent="Backup failed: "+a.message}},"primary"),S("Import a backup",async()=>{let a=await Lo(".json,application/json");if(!a)return;let n;try{n=JSON.parse(await a.text())}catch{o.textContent="That file isn\u2019t a readable backup.";return}let i=xa(n);if(i){o.textContent=i;return}if(await wt("Replace everything on this device with the backup from "+new Date(n.exportedAt).toLocaleString()+" ("+n.db.projects.length+" projects, "+n.db.versions.length+" versions)? This can\u2019t be undone.","Replace"))try{await ps(n),ae("Backup restored."),setTimeout(()=>location.reload(),600)}catch(c){o.textContent="Restore failed: "+c.message}},"ghost"),o),s("div",{class:"card-panel"},s("h3",null,"Storage"),s("p",{class:"small"},"Projects and versions: IndexedDB \u201CcodeQuest.db\u201D. Settings: localStorage keys starting with \u201CcodeQuest.\u201D."),Rc()))}function Rc(){let t=s("p",{class:"small muted"},"Checking...");return navigator.storage&&navigator.storage.estimate?navigator.storage.estimate().then(e=>{t.textContent="Used about "+Math.round((e.usage||0)/1024)+" KB of "+Math.round((e.quota||0)/1048576)+" MB available."}):t.textContent="",t}function Nc(t,e,o){let a=X(),n=s("select",{class:"inp",onChange:r=>{let c=X();c.difficulty=r.target.value,ce(c),ae("Saved.")}},[["auto","Auto (adapts to the player)"],["sprout","Sprout: more hints"],["hero","Hero: normal"],["master","Master: fewer hints, tighter bosses"]].map(([r,c])=>s("option",{value:r,selected:a.difficulty===r},c))),i=s("input",{class:"inp",value:a.nickname,maxlength:16});t.append(s("div",{class:"card-panel"},s("h3",null,"Learning"),s("label",null,"Difficulty"),n,s("label",{class:"switch-row"},s("span",null,"Unlock all lessons (skip ahead)"),s("input",{type:"checkbox",checked:!!a.unlockAll,onChange:r=>{let c=X();c.unlockAll=r.target.checked,ce(c)}})),s("label",null,"Player nickname"),i,S("Save nickname",()=>{let r=X();r.nickname=i.value.trim().replace(/[<>]/g,"").slice(0,16),ce(r),ae("Saved.")},"ghost small")),s("div",{class:"card-panel"},s("h3",null,"Look and sound"),s("div",{class:"chips"},Object.values(St).map(r=>S(r.name,()=>{let c=X();c.skin=r.id,ce(c),At(r.id),ae("Look changed.")},"chip")))),s("div",{class:"card-panel"},s("h3",null,"PIN and reset"),S("Change PIN",()=>mr(e,o,!1),"ghost"),S("Reset all progress",async()=>{if(await wt("Erase all progress, projects and the report on this device? Download a backup first if you might want it.","Erase everything")){for(let r of["projects","versions","log","kv"])await V.clear(r);localStorage.removeItem("codeQuest.progress.v1"),ae("Progress erased."),o("#/home")}},"ghost danger-text")))}window.CQ_VERSION="202611262111";var me=document.getElementById("app"),Rt=t=>String(t||"").toLowerCase().replace(/[^a-z0-9]/g,"");function Gc(){let t=window.HyruleKit,e=window.HK_PACK||{};if(!t||!t.skins)return!1;let o=l=>{if(!l)return null;if(typeof l=="string")return e[l]||null;let u=Object.keys(l).filter(d=>/^\d+$/.test(d));if(u.length){let d=u.filter(p=>e[l[p]]).sort((p,y)=>Number(y)-Number(p));return d.length?e[l[d[0]]]:null}for(let d of Object.values(l)){let p=o(d);if(p)return p}return null},a=(l,u)=>{let d=Rt(u);return(l||[]).find(p=>Rt(p.id)===d)||(l||[]).find(p=>Rt(p.id).includes(d)||d.includes(Rt(p.id)))},n=l=>{if(!l)return null;for(let u of["bust","portrait","icon","image","battle","full","poses","art"]){let d=o(l[u]);if(d)return d}return null},i=()=>window.innerHeight>window.innerWidth*1.2,r=l=>l&&l.bg?o(i()?l.bg.tall:l.bg.wide)||o(l.bg.wide)||o(l.bg.tall):null,c=l=>t.skins[l==="original"?"grove":"hyrule"]||null;Kn({art(l,u){let d=c(u);if(!d)return null;let[p,y]=l.split(".");if(l==="char.link")return o(d.hero&&d.hero.bust&&d.hero.bust.happy);if(l==="char.linkThinking")return o(d.hero&&d.hero.bust&&d.hero.bust.thinking);if(l==="char.linkCheer")return o(d.hero&&d.hero.bust&&d.hero.bust.cheering);if(l==="char.linkFull")return o(d.hero&&d.hero.full&&d.hero.full.happy);if(l==="char.navi")return o(d.guide&&d.guide.poses&&d.guide.poses.idle);if(l==="char.naviAlert")return o(d.guide&&d.guide.poses&&d.guide.poses.alert);if(p==="char")return n(a(d.mentors,y)||(u==="original"?(d.mentors||[])[0]:null));if(p==="boss"||p==="bossDefeated"){let M=a(d.bosses,y);if(!M&&u==="original"){let q=a((t.skins.hyrule||{}).bosses,y);q&&(M=(d.bosses||[]).find(A=>A.order===q.order))}return M?p==="boss"?n(M):o(M.defeated):null}if(l==="item.rupee")return o(d.currency&&d.currency.denominations&&d.currency.denominations[0]&&d.currency.denominations[0].icon);if(l==="item.rupeeBlue")return o(d.currency&&d.currency.denominations&&d.currency.denominations[1]&&d.currency.denominations[1].icon);if(l==="item.heartContainer"||l==="item.heart")return o(d.heart&&d.heart.container);if(l==="item.chest")return o(d.chest&&d.chest.closed);if(l==="item.chestOpen")return o(d.chest&&d.chest.open);if(l==="item.key")return o(d.key&&d.key.small);if(l==="item.ocarina")return o(d.items&&(d.items.ocarina_fairy||d.items.ocarina));if(p==="item"&&d.items){let M=[].concat(d.items.stones||[],d.items.medallions||[]),q=a(M,y)||M.find(A=>Rt(y).startsWith(Rt(A.id).replace(/medallion|stone/g,"")));if(q)return n(q)||o(q);if(d.items[y])return o(d.items[y])}if(l==="bg.hub")return r((d.places||[]).find(M=>M.role==="hub")||(d.places||[])[0]);if(l==="bg.map")return r(d.map);if(p==="unitbg"){let M=Hc[y]||y,q=(d.places||[]).find(A=>Rt(A.id).includes(Rt(M)))||(u==="original"?(d.places||[]).find(A=>A.id==="caves"):null);return q?r(q):null}return p==="bg"?r(a(d.places,y)):null},names(l){let u=c(l);if(!u||!u.hero)return null;let d=u.words||{};return{hero:u.hero.name||"Link",fairy:u.guide&&u.guide.name||"Navi",world:d.world||u.map&&u.map.name||"Hyrule",currency:String(d.currency||u.currency&&u.currency.plural||"rupees").toLowerCase()}},gameAssets:()=>br});let h=window.HyruleMusic;if(h&&h.play){let l={hub:"forest",map:"field",boss:"boss",village:"village",victory:"victory","lesson:deku":"forest","lesson:dodongo":"fire","lesson:jabu":"water","lesson:forest":"forest","lesson:shadow":"shadow","lesson:spirit":"spirit","lesson:tower":"boss","lesson:fire":"fire","lesson:water":"water","lesson:gerudo":"spirit","lesson:castle":"village"};Zn({play:d=>h.play(l[d]||"forest",{fade:.8}),stop:()=>h.stop&&h.stop(.4)});let u={click:"tap",ok:"correct",soft:"wrong",rupee:"rupee",chest:"chest",fairy:"select",song:"secret",boss:"unlock",win:"levelup",item:"item"};Xn(d=>h.sfx?h.sfx(u[d]||"tap")!==!1:!1)}return!0}var Hc={deku:"deku_tree",dodongo:"dodongo",jabu:"jabu",forest:"forest_temple",shadow:"shadow",spirit:"spirit",tower:"ganon",fire:"fire",water:"water",gerudo:"spirit",castle:"ganon"},br={};function _c(){let t=window.HyruleKit,e=window.HK_PACK||{};if(!t||!t.skins)return;let o=t.skins.hyrule,a=d=>{if(!d)return null;let p=Object.keys(d).filter(y=>e[d[y]]).sort((y,M)=>y-M);return p.length?e[d[p[0]]]:null},n={},i=(d,p)=>{p&&(n[d]=p)};i("link",a(o.hero&&o.hero.full&&o.hero.full.happy)),i("navi",a(o.guide&&o.guide.poses&&o.guide.poses.idle)),i("fairy",n.navi);let r=o.currency&&o.currency.denominations||[],c={green:0,blue:1,red:2,purple:3,gold:4};for(let[d,p]of Object.entries(c))r[p]&&i("rupee_"+d,a(r[p].icon));i("rupee",n.rupee_green),["green","blue","red","gold","purple"].forEach((d,p)=>i("gem"+p,n["rupee_"+d])),i("heart",a(o.heart&&o.heart.container)),i("chest",a(o.chest&&o.chest.closed)),i("chest_open",a(o.chest&&o.chest.open)),i("key",a(o.key&&o.key.small));let h=(o.places||[])[0];h&&h.bg&&(i("bg.forest",a(h.bg.wide)),i("bg.temple",n["bg.forest"]));let l=d=>(o.places||[]).find(p=>p.id===d);for(let[d,p]of[["bg.temple","forest_temple"],["bg.fire","fire_temple"],["bg.water","water_temple"],["bg.shadow","shadow_temple"]]){let y=l(p);y&&y.bg&&i(d,a(y.bg.wide))}let u=d=>(o.bosses||[]).find(p=>p.id===d);for(let[d,p]of[["ganondorf","ganondorf"],["gohma","gohma"],["darklink","dark_link"]]){let y=u(p);y&&i(d,a(y.battle))}br=n,ei(n)}function gr(){let t=document.documentElement.style,e=U("bg.hub"),o=U("bg.map"),a=n=>n&&/^data:image\/(webp|svg)/.test(n);t.setProperty("--bg-hub",a(e)?'url("'+e+'")':"none"),t.setProperty("--bg-map",a(o)?'url("'+o+'")':"none")}function re(t,e){if(re.onLeave){try{re.onLeave()}catch{}re.onLeave=null}e||location.hash===t?Qn():location.hash=t}async function Qn(){try{await Fc()}catch(t){console.error(t),window.CQ_SHOW_ERROR&&window.CQ_SHOW_ERROR("Render error: "+(t&&t.message),t&&t.stack)}}async function Fc(){if(re.onLeave){try{re.onLeave()}catch{}re.onLeave=null}let t=X(),e=location.hash||"#/home";if(e.startsWith("#play="))return document.body.dataset.screen="play",fn(me,re,e.slice(6));if(e.startsWith("#playd="))return document.body.dataset.screen="play",fn(me,re,e.slice(7),a=>ca(a));let o=e.slice(2).split("/");if(window.scrollTo(0,0),document.body.dataset.screen=o[0]||"home",re.gear=()=>ar(re),document.documentElement.classList.toggle("kid-mode",!["trail","lesson","quiz","gallery","workshop","build","ocarina","parent","help","classic"].includes(o[0])),document.body.classList.toggle("kid-mode",!["trail","lesson","quiz","gallery","workshop","build","ocarina","parent","help","classic"].includes(o[0])),!t.nickname&&o[0]!=="parent"&&o[0]!=="help")return sr(me,re);switch(o[0]){case"make":return lr(me,re,o.slice(1));case"learn":return o[1]?pr(me,re,o[1]):ur(me,re);case"game":return cr(me,re,o[1]);case"games":return vn(me,re);case"classic":return Ya(me,re);case"secrets":return un(me,re);case"trail":return _i(me,re,o[1]==="game"?"game":"vibe");case"lesson":{let a=ro.find(n=>n.id===o[1]);return a?Ai(me,a,re):Ya(me,re)}case"quiz":return Fi(me,re);case"gallery":return ji(me,re);case"workshop":return Ui(me,re);case"build":return Vi(me,re,o[1]);case"ocarina":return J().ocarina?Zi(me,re):Ya(me,re);case"parent":return fr(me,re);case"help":return Ji(me,re);default:return vn(me,re)}}window.addEventListener("hashchange",Qn);var yr=!1;cs(t=>{if(yr||!va())return;yr=!0;let e=s("div",{class:"save-warn",role:"alert"},s("b",null,"Saving isn\u2019t working on this device. "),"Your work may not be kept. ",S("Download backup",()=>{location.hash="#/parent"},"tiny"),S("\u2715",()=>e.remove(),"tiny ghost",{"aria-label":"Dismiss"}));document.body.prepend(e),console.warn("Code Quest save problem:",t&&t.message)});function wr(){if(document.querySelector(".preview-note"))return;let t=s("div",{class:"preview-note",role:"status"},"Preview mode: progress won\u2019t be saved here. ",S("\u2715",()=>t.remove(),"tiny ghost",{"aria-label":"Dismiss"}));document.body.prepend(t)}function jc(){let t=X();(t.buildsSinceBackup||0)>=15&&Date.now()-(t.lastBackupRemindAt||0)>3*864e5&&(t.lastBackupRemindAt=Date.now(),ce(t),ae("Grown-up tip: it\u2019s been a while. Download a backup in the Parent corner."))}window.CQ_DEBUG={secrets:pn,probe(t,e){return new Promise(o=>{let a=document.createElement("div");a.style.cssText="position:fixed;left:-3000px;top:0;width:400px;height:300px",document.body.appendChild(a);let n=[],i=[],r=Le(a,{onLog:(l,u)=>n.push(u),onError:l=>i.push(l),onLoad:async()=>null,onSave:()=>{}}),c=r.run(t),h={sandbox:c.getAttribute("sandbox"),srcdoc:c.hasAttribute("srcdoc"),src:c.getAttribute("src"),csp:(c.srcdoc.match(/Content-Security-Policy" content="([^"]+)"/)||[])[1]};setTimeout(()=>{r.destroy(),a.remove(),o({logs:n,errors:i,attrs:h})},e||2500)})},share:t=>ta(t),stress(t,e){return new Promise(o=>{let a=document.createElement("div");a.style.cssText="position:fixed;left:0;top:0;width:300px;height:200px;opacity:0;pointer-events:none;z-index:-1",document.body.appendChild(a);let n={runaway:null,errors:[],frames:0,t0:Date.now()},i=Le(a,{onError:r=>n.errors.push(r),onRunaway:r=>{n.runaway=r,n.at=Date.now()-n.t0},onLoop:()=>n.errors.push("loop-guard")});i.run(t),setTimeout(()=>{n.frames=a.querySelectorAll("iframe").length,n.stoppedCard=!!a.querySelector(".sandbox-stopped"),i.destroy(),a.remove(),o(n)},e||4e3)})}};function On(){window.__stage="boot",window.__cqLog&&window.__cqLog("app.js running");let t=document.getElementById("poster");t&&t.remove();let e=X(),o=Gc();At(e.skin||"hyrule"),o&&_c(),gr(),window.addEventListener("resize",()=>{clearTimeout(On.rt),On.rt=setTimeout(gr,200)}),Ft(e);let a=()=>{if(Jn(),window.HyruleMusic&&window.HyruleMusic.unlock)try{window.HyruleMusic.unlock()}catch{}};["pointerdown","keydown","touchend"].forEach(n=>window.addEventListener(n,a,{passive:!0})),document.addEventListener("click",n=>{let i=n.target.closest&&n.target.closest("button");i&&!i.disabled&&!i.classList.contains("cmd")&&_("click")},!0),window.__stage="render",window.__cqLog&&window.__cqLog("first render"),Promise.resolve(Qn()).then(()=>{window.__stage="mounted",window.__cqLog&&window.__cqLog("mounted")}).catch(n=>{window.CQ_BOOT_OUT&&window.CQ_BOOT_OUT("Render failed: "+(n&&n.message))}),jc();try{"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}ds().then(n=>{(!va()||!n)&&wr()}).catch(()=>wr())}try{On()}catch(t){window.CQ_SHOW_ERROR&&window.CQ_SHOW_ERROR("Boot error: "+(t&&t.message),t&&t.stack)}})();
