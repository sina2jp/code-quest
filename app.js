(()=>{var Mc=Object.defineProperty;var To=(e,t,o)=>()=>{if(o)throw o[0];try{return e&&(t=e(e=0)),t}catch(a){throw o=[a],a}};var Xa=(e,t)=>{for(var o in t)Mc(e,o,{get:t[o],enumerable:!0})};var zi={};Xa(zi,{$:()=>Ic,$$:()=>qc,ago:()=>Tt,btn:()=>M,clear:()=>W,confirmDialog:()=>Wt,download:()=>st,h:()=>s,isPhone:()=>aa,modal:()=>Me,pickFile:()=>oa,toast:()=>pe});function s(e,t,...o){let a=document.createElement(e);if(t)for(let[n,i]of Object.entries(t))i==null||i===!1||(n==="class"?a.className=i:n==="style"&&typeof i=="object"?Object.assign(a.style,i):n==="style"?a.style.cssText=i:n.startsWith("on")&&typeof i=="function"?a.addEventListener(n.slice(2).toLowerCase(),i):n==="html"?a.innerHTML=i:n==="text"?a.textContent=i:n in a&&typeof i!="string"&&n!=="list"?a[n]=i:a.setAttribute(n,i===!0?"":i));return ji(a,o),a}function ji(e,t){for(let o of t)o==null||o===!1||(Array.isArray(o)?ji(e,o):o instanceof Node?e.appendChild(o):e.appendChild(document.createTextNode(String(o))))}function W(e){for(;e.firstChild;)e.removeChild(e.firstChild);return e}function M(e,t,o="",a={}){return s("button",{class:"btn "+o,type:"button",onClick:t,...a},e)}function pe(e,t=""){$a||($a=s("div",{class:"toasts",role:"status","aria-live":"polite"}),document.body.appendChild($a));let o=s("div",{class:"toast "+t},e);$a.appendChild(o),setTimeout(()=>o.classList.add("out"),2600),setTimeout(()=>o.remove(),3200)}function Me({title:e,body:t,actions:o=[],cls:a="",onClose:n}){let i=s("div",{class:"modal-back"}),r=()=>{i.remove(),document.removeEventListener("keydown",c),n&&n()},c=h=>{h.key==="Escape"&&r()};document.addEventListener("keydown",c);let d=s("div",{class:"modal "+a,role:"dialog","aria-modal":"true","aria-label":e||"Dialog"},e?s("h2",{class:"modal-title"},e):null,s("div",{class:"modal-body"},typeof t=="function"?t(r):t),o.length?s("div",{class:"modal-actions"},o.map(h=>M(h.label,()=>{(h.onClick?h.onClick(r):null)!==!1&&r()},h.primary?"primary":h.danger?"danger":"ghost"))):null);i.appendChild(d),i.addEventListener("click",h=>{h.target===i&&!a.includes("sticky")&&r()}),document.body.appendChild(i);let l=d.querySelector("input,button.primary,button");return l&&setTimeout(()=>l.focus(),30),r}function Wt(e,t="Yes",o="Are you sure?"){return new Promise(a=>{let n=!1;Me({title:o,body:s("p",null,e),onClose:()=>{n||a(!1)},actions:[{label:"Cancel",onClick:()=>{n=!0,a(!1)}},{label:t,primary:!0,onClick:()=>{n=!0,a(!0)}}]})})}function st(e,t,o="text/plain"){let a=new Blob([t],{type:o}),n=URL.createObjectURL(a),i=s("a",{href:n,download:e,style:"display:none"});document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(n),i.remove()},1e3)}function oa(e){return new Promise(t=>{let o=s("input",{type:"file",accept:e,style:"display:none"});o.addEventListener("change",()=>{t(o.files[0]||null),o.remove()}),document.body.appendChild(o),o.click()})}function Tt(e){if(!e)return"never";let t=(Date.now()-e)/1e3;return t<60?"just now":t<3600?Math.floor(t/60)+" min ago":t<86400?Math.floor(t/3600)+" h ago":Math.floor(t/86400)+" days ago"}var Ic,qc,$a,aa,_e=To(()=>{Ic=(e,t=document)=>t.querySelector(e),qc=(e,t=document)=>Array.from(t.querySelectorAll(e));$a=null;aa=()=>window.matchMedia("(max-width: 760px)").matches});var is={};Xa(is,{DEFAULT_PROGRESS:()=>sa,DEFAULT_SETTINGS:()=>Pt,SCHEMA:()=>Oc,addVersion:()=>Lo,createProject:()=>pt,db:()=>U,deleteProject:()=>an,gameLoad:()=>ns,gameSave:()=>ss,getProgress:()=>V,getSettings:()=>te,hashPin:()=>io,idbOK:()=>on,log:()=>ee,logs:()=>Ye,ls:()=>nt,makeBackup:()=>sn,onSaveFail:()=>tn,pinStore:()=>ro,restoreBackup:()=>nn,saveProgress:()=>me,saveSettings:()=>ye,storageOK:()=>os,trimProgress:()=>Ki,validateBackup:()=>as,versions:()=>it});function tn(e){na=e}function so(e,t){let o=no+e,a=null;if(ia)try{a=localStorage.getItem(o)}catch{a=null}if(a==null&&Eo.has(o)&&(a=Eo.get(o)),a==null)return t;try{return JSON.parse(a)}catch{return t}}function Bt(e,t){let o=no+e,a=JSON.stringify(t);if(Eo.set(o,a),!ia)return!1;try{return localStorage.setItem(o,a),!0}catch(n){return na(n),!1}}function Yi(){let e=so("schema",0);if(e===3)return;let t=so("settings.v1",null);e<1&&t&&(t.coachModel||t.buildModel)&&(t.models={coach:t.coachModel||Pt.models.coach,build:t.buildModel||Pt.models.build},delete t.coachModel,delete t.buildModel),e<2&&t&&(t.dailyCapUSD==null&&(t.dailyCapUSD=Pt.dailyCapUSD),t.schema=2),e<3&&t&&t.models&&!t.models.edit&&(t.models.edit="claude-haiku-5-5",t.schema=3),t&&Bt("settings.v1",t);let o=so("progress.v1",null);o&&(o.schema=3,o.quiz||(o.quiz=sa.quiz),Bt("progress.v1",o)),Bt("schema",3)}function te(){let e=so("settings.v1",{});return{...Pt,...e,models:{...Pt.models,...e.models||{}}}}function ye(e){return Bt("settings.v1",e)}function V(){let e=so("progress.v1",{});return{...sa,...e,skill:{...sa.skill,...e.skill||{}},quiz:{...sa.quiz,...e.quiz||{}}}}function Ki(e){if(!e||typeof e!="object")return e;let t=(o,a)=>Array.from(new Set(Array.isArray(o)?o:[])).slice(-a);if(Array.isArray(e.songs)&&(e.songs=e.songs.slice(-30).map(o=>({name:String(o&&o.name||"").slice(0,30),notes:Array.isArray(o&&o.notes)?o.notes.slice(0,64):[]}))),e.quiz&&Array.isArray(e.quiz.seen)&&(e.quiz.seen=e.quiz.seen.slice(-81)),e.bought&&(e.bought=t(e.bought,40)),e.items&&(e.items=t(e.items,40)),e.songsFound&&(e.songsFound=t(e.songsFound,20)),typeof e.firstWords=="string"&&(e.firstWords=e.firstWords.slice(0,120)),e.plans&&typeof e.plans=="object"){let o=Object.keys(e.plans);for(let a of o.slice(0,Math.max(0,o.length-20)))delete e.plans[a]}return JSON.stringify(e).length>15e4&&(e.songs&&(e.songs=e.songs.slice(-5)),e.quiz&&(e.quiz.seen=[]),e.plans={}),e}function me(e){return Bt("progress.v1",Ki(e))}function Vi(){return es||(es=new Promise(e=>{let t;try{t=indexedDB.open(Dc,1)}catch{e(null);return}t.onupgradeneeded=o=>{let a=t.result;o.oldVersion<1&&(a.createObjectStore("projects",{keyPath:"id"}),a.createObjectStore("versions",{keyPath:"id",autoIncrement:!0}).createIndex("projectId","projectId"),a.createObjectStore("log",{keyPath:"id",autoIncrement:!0}).createIndex("type","type"),a.createObjectStore("kv",{keyPath:"k"}))},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null),t.onblocked=()=>e(null)}).then(e=>(e||(ts=ts||{projects:new Map,versions:new Map,log:new Map,kv:new Map,seq:1},Ui=!1),e)),es)}function Co(e,t,o){return Vi().then(a=>new Promise((n,i)=>{if(!a){let h=ts[e];n(o(null,h));return}let r;try{r=a.transaction(e,t)}catch(h){i(h);return}let c=r.objectStore(e),d,l=o(c,null);l&&typeof l.then!="function"&&"onsuccess"in l&&(l.onsuccess=()=>{d=l.result}),r.oncomplete=()=>n(d),r.onerror=()=>{na(r.error),i(r.error)},r.onabort=()=>{na(r.error),i(r.error)}}))}async function pt({name:e,kind:t,template:o,lessonId:a,code:n,prompt:i}){let r="p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),c=Date.now();return await U.put("projects",{id:r,name:e,kind:t,template:o||"",lessonId:a||"",inGallery:!1,createdAt:c,updatedAt:c}),await Lo(r,{code:n,prompt:i||"",reply:"Starting point",source:"template"}),r}async function Lo(e,t){let a=(await U.byIndex("versions","projectId",e)).length+1,n=await U.put("versions",{projectId:e,n:a,code:t.code,prompt:t.prompt||"",reply:t.reply||"",source:t.source||"ai",createdAt:Date.now()}),i=await U.get("projects",e);return i&&(i.updatedAt=Date.now(),i.versions=a,await U.put("projects",i)),{id:n,n:a}}async function it(e){return(await U.byIndex("versions","projectId",e)).sort((o,a)=>o.n-a.n)}async function an(e){let t=await U.byIndex("versions","projectId",e);for(let o of t)await U.del("versions",o.id);await U.del("projects",e)}async function ee(e,t){try{await U.put("log",{type:e,at:Date.now(),...t})}catch{}}async function Ye(e){return(await U.byIndex("log","type",e)).sort((o,a)=>a.at-o.at)}async function sn(){let e={app:"codeQuest",schema:3,exportedAt:new Date().toISOString(),ls:{},db:{}};for(let[t,o]of Eo)/parentPin/.test(t)||(e.ls[t]=o);try{for(let t=0;t<localStorage.length;t++){let o=localStorage.key(t);o&&o.startsWith(no)&&!/parentPin/.test(o)&&(e.ls[o]=localStorage.getItem(o))}}catch{}for(let t of["projects","versions","log","kv"])e.db[t]=await U.all(t);return e}function as(e){if(!e||e.app!=="codeQuest"||typeof e.db!="object"||typeof e.ls!="object")return"This file is not a Code Quest backup.";if(e.schema>3)return"This backup is from a newer Code Quest. Update the app first.";for(let t of["projects","versions"])if(!Array.isArray(e.db[t]))return"The backup is missing "+t+".";return""}async function nn(e){let t=as(e);if(t)throw new Error(t);for(let o of["projects","versions","log","kv"]){await U.clear(o);for(let a of e.db[o]||[])await U.put(o,a)}for(let[o,a]of Object.entries(e.ls))if(o.startsWith(no)&&!/parentPin/.test(o)&&(Eo.set(o,a),ia))try{localStorage.setItem(o,a)}catch(n){na(n)}Bt("schema",e.schema),Yi()}async function ss(e,t,o){await U.put("kv",{k:"game:"+e+":"+t,v:o})}async function ns(e,t){let o=await U.get("kv","game:"+e+":"+t);return o?o.v:null}async function io(e){let t=new TextEncoder().encode("codeQuest-pin:"+e);try{let o=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(o)).map(a=>a.toString(16).padStart(2,"0")).join("")}catch{let a=0;for(let n of t)a=a*31+n>>>0;return"x"+a}}var Oc,no,Dc,na,Pt,sa,Eo,ia,os,nt,es,ts,Ui,on,Qc,U,ro,Pe=To(()=>{Oc=3,no="codeQuest.",Dc="codeQuest.db",na=()=>{};Pt={schema:3,nickname:"",skin:"hyrule",sound:!0,music:!0,difficulty:"auto",models:{coach:"claude-haiku-5-5",edit:"claude-haiku-5-5",build:"claude-sonnet-5-5"},apiBase:"https://api.anthropic.com",dailyCapUSD:.5,aiOn:!0,lastBackupAt:0,buildsSinceBackup:0,installedHintSeen:!1},sa={schema:3,done:{},rupees:0,heartContainers:0,items:[],skill:{vibe:50,game:50},quiz:{answered:0,correct:0,byTopic:{},streak:0},ocarina:!1,songs:[],chests:0,started:0},Eo=new Map,ia=!0;try{let e=no+"__probe";localStorage.setItem(e,"1"),localStorage.removeItem(e)}catch{ia=!1}os=()=>ia;nt={get:so,set:Bt,del:e=>{Eo.delete(no+e);try{localStorage.removeItem(no+e)}catch{}}};Yi();es=null,ts=null,Ui=!0,on=()=>Vi().then(()=>Ui);Qc=(e,t)=>e==="kv"?t.k:t.id,U={put(e,t){return Co(e,"readwrite",(o,a)=>a?(t.id==null&&e!=="kv"&&e!=="projects"&&(t.id=ts.seq++),a.set(Qc(e,t),t),t.id):o.put(t))},get(e,t){return Co(e,"readonly",(o,a)=>a?a.get(t):o.get(t))},all(e){return Co(e,"readonly",(t,o)=>o?Array.from(o.values()):t.getAll())},del(e,t){return Co(e,"readwrite",(o,a)=>a?a.delete(t):o.delete(t))},clear(e){return Co(e,"readwrite",(t,o)=>o?o.clear():t.clear())},byIndex(e,t,o){return Co(e,"readonly",(a,n)=>n?Array.from(n.values()).filter(i=>i[t]===o):a.index(t).getAll(o))}};ro={get:()=>so("parentPin.v1",null),set:e=>Bt("parentPin.v1",e)}});function ft(e){return'<defs><radialGradient id="bg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="'+e.glow+'"/><stop offset="1" stop-color="'+e.dark+'"/></radialGradient><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+e.skin+'"/><stop offset="1" stop-color="'+(e.skin2||e.skin)+'"/></linearGradient></defs><circle cx="50" cy="50" r="49" fill="url(#bg)"/><path d="M18 100 C20 74 34 66 50 66 C66 66 80 74 82 100Z" fill="'+e.body+'"/>'+(e.back||"")+'<ellipse cx="50" cy="46" rx="19" ry="22" fill="url(#sk)"/>'+(e.hair||"")+'<ellipse cx="43" cy="48" rx="2.6" ry="3.4" fill="'+(e.eye||"#1e3a5f")+'"/><ellipse cx="57" cy="48" rx="2.6" ry="3.4" fill="'+(e.eye||"#1e3a5f")+'"/><path d="M45 58 Q50 61 55 58" stroke="#7a3b2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+(e.extra||"")}function Ji(e){mt=e}function gt(e){Nt=Gt[e]?e:"hyrule",document.documentElement.classList.remove("skin-hyrule","skin-original"),document.documentElement.classList.add(Gt[Nt].cls),mt&&mt.onSkin&&mt.onSkin(Nt)}function X(e){if(mt&&mt.art){let t=mt.art(e,Nt);if(t)return t}if(/^(unitbg|bossDefeated|bg)\./.test(e))return"";if(Nt==="original"){if(e.startsWith("char.")&&e!=="char.navi")return ln["char.link"]&&Wc(e);if(e.startsWith("boss."))return Pc(e)}return ln[e]||ln["item.rupee"]}function Wc(e){if(Rt[e])return Rt[e];let o={link:160,saria:120,zelda:280,impa:250,darunia:20,ruto:200,malon:10,kaepora:35,dekuTree:90}[e.slice(5)]??180;return Rt[e]=ce(ft({glow:"hsl("+o+",60%,75%)",dark:"hsl("+o+",45%,22%)",skin:"#f2d2b6",body:"hsl("+o+",45%,40%)",hair:'<path d="M30 46 C28 22 72 22 70 46 C66 32 34 32 30 46Z" fill="hsl('+(o+40)%360+',50%,45%)"/>'})),Rt[e]}function Pc(e){if(Rt[e])return Rt[e];let t=e.length*47%360;return Rt[e]=ce('<circle cx="50" cy="50" r="49" fill="hsl('+t+',40%,15%)"/><path d="M20 80 C20 30 80 30 80 80Z" fill="hsl('+t+',50%,40%)"/><circle cx="40" cy="55" r="6" fill="#ffe066"/><circle cx="60" cy="55" r="6" fill="#ffe066"/>'),Rt[e]}function Ke(){if(mt&&mt.names){let e=mt.names(Nt);if(e)return e}return Nt==="original"?{hero:"the Hero",fairy:"Glimmer",world:"Emberwood",currency:"gems"}:{hero:"Link",fairy:"Navi",world:"Hyrule",currency:"rupees"}}var ce,Zi,Mo,rn,ln,Gt,Nt,mt,yt,Rt,Fe=To(()=>{ce=(e,t="0 0 100 100")=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+t+'">'+e+"</svg>"),Zi=(e,t)=>'<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+e+'"/><stop offset="1" stop-color="'+t+'"/></linearGradient></defs><polygon points="50,6 78,28 78,72 50,94 22,72 22,28" fill="url(#g)" stroke="#fff8" stroke-width="2"/><polygon points="50,18 64,32 64,68 50,82 36,68 36,32" fill="#fff3"/><polygon points="50,6 78,28 64,32 50,18" fill="#fff6"/>',Mo=(e,t)=>'<defs><radialGradient id="m" cx=".4" cy=".35"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#e3b341"/><stop offset="1" stop-color="#8a6212"/></radialGradient></defs><circle cx="50" cy="50" r="44" fill="url(#m)"/><circle cx="50" cy="50" r="32" fill="'+e+'" stroke="#5c3f0a" stroke-width="3"/>'+t+'<circle cx="38" cy="36" r="8" fill="#fff4"/>',rn=(e,t)=>'<path d="M50 8 C70 8 88 22 88 44 C88 66 70 92 50 92 C30 92 12 66 12 44 C12 22 30 8 50 8Z" fill="#d9b44a" stroke="#7a5a14" stroke-width="3"/><defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+e+'"/><stop offset="1" stop-color="'+t+'"/></linearGradient></defs><ellipse cx="50" cy="50" rx="24" ry="30" fill="url(#s)"/><ellipse cx="42" cy="38" rx="7" ry="10" fill="#fff6"/>';ln={"item.rupee":ce(Zi("#7cf29a","#178a3f")),"item.rupeeBlue":ce(Zi("#9ccfff","#1f5fd1")),"item.heart":ce('<path d="M50 88 L14 52 C2 40 8 16 28 16 C40 16 46 24 50 30 C54 24 60 16 72 16 C92 16 98 40 86 52Z" fill="#ff3b5c" stroke="#8a0f2a" stroke-width="3"/><ellipse cx="30" cy="32" rx="8" ry="6" fill="#fff7"/>'),"item.heartContainer":ce('<path d="M50 88 L14 52 C2 40 8 16 28 16 C40 16 46 24 50 30 C54 24 60 16 72 16 C92 16 98 40 86 52Z" fill="#ff3b5c" stroke="#ffe066" stroke-width="6"/><ellipse cx="30" cy="32" rx="8" ry="6" fill="#fff7"/>'),"item.chest":ce('<rect x="10" y="40" width="80" height="48" rx="4" fill="#7a4519"/><path d="M10 40 Q50 8 90 40Z" fill="#a0602b"/><rect x="10" y="38" width="80" height="6" fill="#e8b931"/><rect x="44" y="34" width="12" height="20" rx="2" fill="#e8b931"/><rect x="10" y="40" width="6" height="48" fill="#e8b931"/><rect x="84" y="40" width="6" height="48" fill="#e8b931"/>'),"item.chestOpen":ce('<path d="M24 40 L50 -10 L76 40Z" fill="#fff6b0" opacity=".6"/><rect x="10" y="44" width="80" height="44" rx="4" fill="#7a4519"/><path d="M10 30 Q50 2 90 30 L90 38 L10 38Z" fill="#a0602b"/><rect x="10" y="42" width="80" height="6" fill="#e8b931"/><circle cx="50" cy="40" r="10" fill="#ffe066"/>'),"item.ocarina":ce('<ellipse cx="50" cy="55" rx="38" ry="26" fill="#2f6fd6" stroke="#173b7a" stroke-width="3"/><rect x="72" y="36" width="20" height="10" rx="5" fill="#2f6fd6" transform="rotate(-20 82 41)"/><circle cx="38" cy="50" r="5" fill="#0b1f45"/><circle cx="52" cy="46" r="5" fill="#0b1f45"/><circle cx="62" cy="58" r="5" fill="#0b1f45"/><ellipse cx="36" cy="42" rx="10" ry="5" fill="#fff4"/>'),"item.kokiriEmerald":ce(rn("#7dffa8","#0f8a3a")),"item.goronRuby":ce(rn("#ff9a9a","#b31212")),"item.zoraSapphire":ce(rn("#a8d8ff","#1747b8")),"item.forestMedallion":ce(Mo("#2f9e44",'<path d="M50 30 L60 50 L50 70 L40 50Z" fill="#c8f7c5"/>')),"item.fireMedallion":ce(Mo("#d9480f",'<path d="M50 28 C62 44 60 58 50 70 C40 58 38 44 50 28Z" fill="#ffd8a8"/>')),"item.waterMedallion":ce(Mo("#1c7ed6",'<path d="M50 28 C62 46 64 56 50 70 C36 56 38 46 50 28Z" fill="#d0ebff"/>')),"item.shadowMedallion":ce(Mo("#6741d9",'<circle cx="50" cy="50" r="12" fill="#e5dbff"/><circle cx="50" cy="50" r="5" fill="#6741d9"/>')),"item.spiritMedallion":ce(Mo("#e67700",'<path d="M50 30 L56 46 L72 50 L56 54 L50 70 L44 54 L28 50 L44 46Z" fill="#fff3bf"/>')),"item.lightMedallion":ce(Mo("#fab005",'<circle cx="50" cy="50" r="14" fill="#fff9db"/>')),"item.triforce":ce('<polygon points="50,8 72,46 28,46" fill="#ffd43b" stroke="#a87b00" stroke-width="2"/><polygon points="28,46 50,84 6,84" fill="#ffd43b" stroke="#a87b00" stroke-width="2"/><polygon points="72,46 94,84 50,84" fill="#ffd43b" stroke="#a87b00" stroke-width="2"/>'),"char.navi":ce('<defs><radialGradient id="n"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#bfe3ff"/><stop offset="1" stop-color="#4aa3ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="30" cy="38" rx="22" ry="12" fill="#e9f6ff" opacity=".75" transform="rotate(-25 30 38)"/><ellipse cx="70" cy="38" rx="22" ry="12" fill="#e9f6ff" opacity=".75" transform="rotate(25 70 38)"/><circle cx="50" cy="52" r="40" fill="url(#n)"/><circle cx="50" cy="52" r="11" fill="#fff"/>'),"char.link":ce(ft({glow:"#9be28f",dark:"#1d5a2a",skin:"#f6cfa8",skin2:"#e9b48a",body:"#2f9e44",eye:"#1d4ed8",hair:'<path d="M31 42 C30 20 70 20 69 42 L64 34 L58 40 L50 32 L42 40 L36 34Z" fill="#f2c94c"/><path d="M28 36 C30 8 72 4 78 30 L96 56 L72 40 C66 26 36 26 32 40Z" fill="#2b8a3e"/>',extra:'<path d="M31 46 L22 40 L31 52Z" fill="#f6cfa8"/><path d="M69 46 L78 40 L69 52Z" fill="#f6cfa8"/>'})),"char.saria":ce(ft({glow:"#b2f2bb",dark:"#2b6b34",skin:"#f6cfa8",body:"#37b24d",eye:"#1b5e20",hair:'<path d="M29 48 C24 18 76 18 71 48 C68 34 62 28 50 28 C38 28 32 34 29 48Z" fill="#69db7c"/><rect x="34" y="27" width="32" height="5" rx="2" fill="#e03131"/>'})),"char.zelda":ce(ft({glow:"#f3d9fa",dark:"#5f3dc4",skin:"#f8d7b8",body:"#e599f7",eye:"#3b5bdb",back:'<path d="M28 44 C24 70 30 84 36 92 L64 92 C70 84 76 70 72 44Z" fill="#f2c94c"/>',hair:'<path d="M30 46 C28 22 72 22 70 46 C66 32 34 32 30 46Z" fill="#f2c94c"/><path d="M34 26 L50 18 L66 26 L50 30Z" fill="#fff" stroke="#c9a227"/>'})),"char.impa":ce(ft({glow:"#d0bfff",dark:"#3b2a6b",skin:"#e2b99a",body:"#5f3dc4",eye:"#3b0a45",hair:'<path d="M30 44 C28 22 72 22 70 44 C64 30 36 30 30 44Z" fill="#eceff1"/><circle cx="50" cy="20" r="9" fill="#eceff1"/>',extra:'<path d="M38 44 L46 44" stroke="#c92a2a" stroke-width="2"/>'})),"char.darunia":ce(ft({glow:"#ffd8a8",dark:"#7a2e0b",skin:"#a8754a",skin2:"#8a5a33",body:"#7a4a2a",eye:"#2b1a0a",hair:'<path d="M26 50 C20 18 80 18 74 50 C70 30 30 30 26 50Z" fill="#e8590c"/><path d="M34 60 C40 76 60 76 66 60 C60 70 40 70 34 60Z" fill="#e8590c"/>'})),"char.ruto":ce(ft({glow:"#a5d8ff",dark:"#1864ab",skin:"#9fd3f5",skin2:"#74b9e8",body:"#74c0fc",eye:"#5f3dc4",hair:'<path d="M32 40 C34 14 66 14 68 40 C64 26 54 22 50 22 C46 22 36 26 32 40Z" fill="#b5e0fb"/><path d="M50 18 C60 10 74 24 70 40" stroke="#4dabf7" stroke-width="5" fill="none"/>'})),"char.malon":ce(ft({glow:"#ffe3e3",dark:"#862e2e",skin:"#f8d0b0",body:"#9c36b5",eye:"#3b2a1a",back:'<path d="M26 42 C20 70 24 88 30 96 L70 96 C76 88 80 70 74 42Z" fill="#e8590c"/>',hair:'<path d="M30 46 C28 22 72 22 70 46 C66 32 34 32 30 46Z" fill="#e8590c"/>'})),"char.kaepora":ce('<defs><radialGradient id="bg"><stop offset="0" stop-color="#f1e3c8"/><stop offset="1" stop-color="#6b4f2a"/></radialGradient></defs><circle cx="50" cy="50" r="49" fill="url(#bg)"/><ellipse cx="50" cy="60" rx="30" ry="34" fill="#8d6e46"/><ellipse cx="50" cy="66" rx="18" ry="22" fill="#e9d8b4"/><circle cx="38" cy="44" r="11" fill="#fff8e1"/><circle cx="62" cy="44" r="11" fill="#fff8e1"/><circle cx="38" cy="44" r="5" fill="#1b1b1b"/><circle cx="62" cy="44" r="5" fill="#1b1b1b"/><path d="M46 54 L50 62 L54 54Z" fill="#f59f00"/><path d="M24 30 L36 36 M76 30 L64 36" stroke="#5c4428" stroke-width="4"/>'),"char.dekuTree":ce('<defs><radialGradient id="bg"><stop offset="0" stop-color="#c3e6a2"/><stop offset="1" stop-color="#2f5a1e"/></radialGradient></defs><circle cx="50" cy="50" r="49" fill="url(#bg)"/><circle cx="30" cy="22" r="18" fill="#3f8f3a"/><circle cx="70" cy="22" r="18" fill="#3f8f3a"/><circle cx="50" cy="14" r="18" fill="#4caf50"/><rect x="24" y="30" width="52" height="70" rx="20" fill="#8a6a42"/><path d="M34 52 Q40 46 46 52 M54 52 Q60 46 66 52" stroke="#3b2a14" stroke-width="3" fill="none"/><path d="M34 64 C42 80 58 80 66 64 C58 72 42 72 34 64Z" fill="#5c4328"/><path d="M30 40 L40 44 M70 40 L60 44" stroke="#5c4328" stroke-width="3"/>'),"boss.gohma":ce('<circle cx="50" cy="50" r="49" fill="#1f2a10"/><ellipse cx="50" cy="56" rx="34" ry="24" fill="#5c6b22"/><circle cx="50" cy="48" r="16" fill="#ffe066"/><circle cx="50" cy="48" r="7" fill="#c81e1e"/><path d="M18 64 L4 80 M24 70 L14 90 M82 64 L96 80 M76 70 L86 90" stroke="#3a4314" stroke-width="5"/>'),"boss.kingDodongo":ce('<circle cx="50" cy="50" r="49" fill="#3b1e0e"/><path d="M14 70 C10 30 40 18 60 24 C84 30 92 50 86 70Z" fill="#8a5a2b"/><path d="M30 64 L70 64 L64 80 L36 80Z" fill="#e8590c"/><circle cx="40" cy="42" r="6" fill="#ffd43b"/><circle cx="66" cy="42" r="6" fill="#ffd43b"/><path d="M30 64 L36 70 L42 64 L48 70 L54 64 L60 70 L66 64" stroke="#fff" stroke-width="3" fill="none"/>'),"boss.barinade":ce('<circle cx="50" cy="50" r="49" fill="#3a0f1f"/><ellipse cx="50" cy="38" rx="26" ry="20" fill="#d6336c"/><path d="M30 52 C26 74 34 86 30 96 M42 54 C40 76 46 86 44 96 M58 54 C60 76 54 86 56 96 M70 52 C74 74 66 86 70 96" stroke="#f783ac" stroke-width="5" fill="none"/><circle cx="50" cy="36" r="8" fill="#fff3bf"/>'),"boss.phantomGanon":ce('<circle cx="50" cy="50" r="49" fill="#0b2015"/><path d="M20 96 L32 40 L50 26 L68 40 L80 96Z" fill="#1f3d2b"/><circle cx="50" cy="34" r="12" fill="#2b2b2b"/><circle cx="45" cy="34" r="2.5" fill="#ffd43b"/><circle cx="55" cy="34" r="2.5" fill="#ffd43b"/><path d="M38 24 L50 10 L62 24" fill="#ffd43b"/>'),"boss.volvagia":ce('<circle cx="50" cy="50" r="49" fill="#3b0d00"/><path d="M10 70 C30 40 50 90 70 50 C80 30 92 36 90 20" stroke="#e8590c" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="88" cy="22" r="10" fill="#c92a2a"/><path d="M80 14 L74 4 M94 14 L98 4" stroke="#ffd43b" stroke-width="4"/>'),"boss.morpha":ce('<circle cx="50" cy="50" r="49" fill="#082a4a"/><path d="M40 96 C30 70 60 60 46 40 C40 30 54 20 60 28" stroke="#74c0fc" stroke-width="14" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="58" cy="28" r="9" fill="#e03131"/>'),"boss.bongoBongo":ce('<circle cx="50" cy="50" r="49" fill="#140b24"/><circle cx="50" cy="50" r="16" fill="#e5dbff"/><circle cx="50" cy="50" r="7" fill="#c92a2a"/><path d="M8 40 C8 26 26 26 26 40 L26 70 L8 70Z M92 40 C92 26 74 26 74 40 L74 70 L92 70Z" fill="#7048e8"/>'),"boss.twinrova":ce('<circle cx="50" cy="50" r="49" fill="#2b0f30"/><circle cx="32" cy="46" r="18" fill="#e8590c"/><circle cx="68" cy="46" r="18" fill="#4dabf7"/><path d="M20 76 L44 70 M56 70 L80 76" stroke="#8a5a2b" stroke-width="5"/><circle cx="28" cy="44" r="3" fill="#fff"/><circle cx="72" cy="44" r="3" fill="#fff"/>'),"boss.darkLink":ce(ft({glow:"#5c5c70",dark:"#0d0d14",skin:"#6c6c80",body:"#22222e",eye:"#ff3b3b",hair:'<path d="M28 36 C30 8 72 4 78 30 L96 56 L72 40 C66 26 36 26 32 40Z" fill="#14141c"/>'})),"boss.ganondorf":ce(ft({glow:"#e03131",dark:"#1a0505",skin:"#8a6a4a",skin2:"#6b4f33",body:"#2b1a12",eye:"#ffd43b",hair:'<path d="M28 46 C24 16 76 16 72 46 C68 30 32 30 28 46Z" fill="#c0392b"/>',extra:'<circle cx="50" cy="30" r="4" fill="#4dabf7"/>'}))},Gt={hyrule:{id:"hyrule",name:"Hyrule (Ocarina remake)",cls:"skin-hyrule"},original:{id:"original",name:"Starlit Grove (original look)",cls:"skin-original"}},Nt="hyrule",mt=null;yt=()=>Nt;Rt={}});function er(e){lo=e}function ls(){if(!wt)try{wt=new(window.AudioContext||window.webkitAudioContext),Io=wt.createGain(),Io.gain.value=.5,Io.connect(wt.destination),ra=wt.createGain(),ra.gain.value=.16,ra.connect(Io)}catch{wt=null}return wt&&wt.state==="suspended"&&wt.resume(),wt}function tr(){ls(),rs&&ca&&!la&&Ae(ca)}function co({sound:e,music:t}){$i=e!==!1,rs=t!==!1,rs?ca&&Ae(ca):Bc()}function Ue(e,t,o="triangle",a=.25,n=0,i=null){let r=ls();if(!r)return;let c=r.currentTime+n,d=r.createOscillator(),l=r.createGain();d.type=o,d.frequency.value=e,l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(a,c+.015),l.gain.exponentialRampToValueAtTime(1e-4,c+t),d.connect(l),l.connect(i||Io),d.start(c),d.stop(c+t+.05)}function or(e){un=e}function F(e){if($i)try{if(un&&un(e))return;(Xi[e]||Xi.click)()}catch{}}function Ae(e){if(ca=e,!rs)return;if(lo&&lo.play){hn();try{lo.play(e);return}catch{}}let t=ls();if(!t||t.state!=="running")return;hn();let o=cn[e]||cn[String(e).split(":")[0]]||cn.hub,a=60/o.bpm/2,n=0,i=t.currentTime+.1;la=setInterval(()=>{for(;i<t.currentTime+.4;){let r=o.notes[n%o.notes.length];r&&Ue(220*Math.pow(2,r/12),a*1.8,"sine",.5,i-t.currentTime,ra),n%8===0&&Ue(110*Math.pow(2,o.notes[n%o.notes.length]%12/12),a*7,"triangle",.35,i-t.currentTime,ra),i+=a,n++}},80)}function hn(){la&&(clearInterval(la),la=null)}function Bc(){if(hn(),lo&&lo.stop)try{lo.stop()}catch{}}function pn(e){if(dn&&dn.note)try{dn.note(e);return}catch{}let t=cs.find(d=>d.id===e);if(!t)return;let o=ls();if(!o)return;let a=o.currentTime,n=o.createOscillator(),i=o.createGain(),r=o.createOscillator(),c=o.createGain();n.type="sine",n.frequency.value=t.freq,r.frequency.value=5.5,c.gain.value=4,r.connect(c),c.connect(n.frequency),i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(.35,a+.04),i.gain.exponentialRampToValueAtTime(1e-4,a+.7),n.connect(i),i.connect(Io),n.start(a),r.start(a),n.stop(a+.75),r.stop(a+.75)}var wt,Io,ra,$i,rs,la,ca,lo,Xi,un,cn,cs,dn,rt=To(()=>{wt=null,Io=null,ra=null,$i=!0,rs=!0,la=null,ca=null,lo=null;Xi={click:()=>Ue(660,.06,"sine",.12),ok:()=>{Ue(784,.1,"triangle",.2),Ue(1047,.18,"triangle",.2,.08)},rupee:()=>{Ue(1175,.07,"triangle",.22),Ue(1568,.2,"triangle",.22,.07)},chest:()=>{[523,659,784,1047,1319].forEach((e,t)=>Ue(e,.22,"triangle",.2,t*.1))},fairy:()=>{[1319,1568,1760].forEach((e,t)=>Ue(e,.12,"sine",.12,t*.06))},soft:()=>Ue(330,.2,"sine",.15),song:()=>{[587,698,880,698,1175].forEach((e,t)=>Ue(e,.25,"sine",.18,t*.14))},boss:()=>{[196,233,196,175].forEach((e,t)=>Ue(e,.3,"sawtooth",.12,t*.18))},win:()=>{[523,659,784,659,784,1047].forEach((e,t)=>Ue(e,.24,"square",.1,t*.12))}},un=null;cn={hub:{bpm:92,notes:[12,16,19,0,17,16,14,0,12,14,16,12,9,0,7,0,9,12,14,16,17,16,14,12,14,0,12,0,0,0,0,0]},map:{bpm:112,notes:[7,12,14,16,0,14,12,14,9,0,12,16,19,0,17,16,14,12,9,7,9,12,0,0,14,16,17,19,21,0,19,0]},lesson:{bpm:76,notes:[12,0,19,0,16,0,19,0,14,0,21,0,17,0,21,0,12,0,19,0,16,0,24,0,21,19,17,16,14,0,0,0]},boss:{bpm:140,notes:[3,0,3,6,0,3,8,7,3,0,3,6,0,10,8,7,3,0,3,6,0,3,11,10,8,7,6,3,0,0,3,0]}};cs=[{id:"A",label:"A",freq:293.66,color:"#3b82f6"},{id:"down",label:"\u25BC",freq:349.23,color:"#eab308"},{id:"right",label:"\u25B6",freq:440,color:"#eab308"},{id:"left",label:"\u25C0",freq:493.88,color:"#eab308"},{id:"up",label:"\u25B2",freq:587.33,color:"#eab308"}],dn=null});function As(e,t){let o="",a=0;for(;a<e.length;){if(t.jsComment){let r=e.indexOf("*/",a);if(r<0)return o+=tt("com",e.slice(a)),o;o+=tt("com",e.slice(a,r+2)),a=r+2,t.jsComment=!1;continue}let n=e.slice(a),i;if(n.startsWith("//")){o+=tt("com",n);break}if(n.startsWith("/*")){t.jsComment=!0;continue}if(i=n.match(/^(['"`])(?:\\.|(?!\1).)*\1?/)){o+=tt("str",i[0]),a+=i[0].length;continue}if(i=n.match(/^\d+(\.\d+)?/)){o+=tt("num",i[0]),a+=i[0].length;continue}if(i=n.match(/^[A-Za-z_$][\w$]*/)){let r=i[0],c=n.slice(r.length);Hd.has(r)?o+=tt("kw",r):/^\s*\(/.test(c)?o+=tt("fn",r):o+=No(r),a+=r.length;continue}if(n.startsWith("<\/script"))return{stop:!0,out:o};o+=No(e[a]),a++}return o}function Bn(e){return No(e).replace(/(\/\*.*?\*\/)/g,'<span class="t-com">$1</span>').replace(/^(\s*)([\w-]+)(\s*:)/,'$1<span class="t-attr">$2</span>$3').replace(/(#[0-9a-fA-F]{3,8})\b/g,'<span class="t-num">$1</span>').replace(/(\d+(?:\.\d+)?)(px|%|em|rem|s|vh|vw)?\b/g,'<span class="t-num">$1$2</span>')}function go(e){let t="",o=0;for(;o<e.length;){let a=e.slice(o),n;if(n=a.match(/^<!--.*?(-->|$)/)){t+=tt("com",n[0]),o+=n[0].length;continue}if(n=a.match(/^<\/?[A-Za-z][\w-]*/)){for(t+=tt("tag",n[0]),o+=n[0].length;o<e.length&&e[o]!==">";){let c=e.slice(o),d;if(d=c.match(/^\s+/)){t+=d[0],o+=d[0].length;continue}if(d=c.match(/^[\w:-]+/)){t+=tt("attr",d[0]),o+=d[0].length;continue}if(d=c.match(/^=\s*("[^"]*"?|'[^']*'?|[^\s>]+)/)){t+="="+tt("str",d[0].slice(1).trim()),o+=d[0].length;continue}t+=No(e[o]),o++}e[o]===">"&&(t+=tt("tag",">"),o++);continue}let i=a.indexOf("<"),r=i<0?a:a.slice(0,Math.max(1,i));t+=No(r),o+=r.length}return t}function Ts(e){let t=String(e||"").split(`
`),o={mode:"html",jsComment:!1};return t.map(a=>{if(o.mode==="js"){let r=a.search(/<\/script>/i);if(r>=0){o.mode="html";let d=As(a.slice(0,r),o);return(typeof d=="string"?d:d.out)+go(a.slice(r))}let c=As(a,o);return typeof c=="string"?c:c.out}if(o.mode==="css"){let r=a.search(/<\/style>/i);return r>=0?(o.mode="html",Bn(a.slice(0,r))+go(a.slice(r))):Bn(a)}let n=a.match(/<script\b[^>]*>/i),i=a.match(/<style\b[^>]*>/i);if(n&&!/<\/script>/i.test(a.slice(n.index+n[0].length))){o.mode="js";let r=As(a.slice(n.index+n[0].length),o);return go(a.slice(0,n.index+n[0].length))+(typeof r=="string"?r:r.out)}if(n){let r=a.slice(n.index+n[0].length).replace(/<\/script>.*$/i,""),c=As(r,o),d=a.slice(n.index+n[0].length+r.length);return go(a.slice(0,n.index+n[0].length))+(typeof c=="string"?c:c.out)+go(d)}return i&&!/<\/style>/i.test(a)?(o.mode="css",go(a.slice(0,i.index+i[0].length))+Bn(a.slice(i.index+i[0].length))):go(a)})}function Go(e,t){let o=String(e||"").split(`
`),a=String(t||"").split(`
`),n=0;for(;n<o.length&&n<a.length&&o[n]===a[n];)n++;let i=o.length-1,r=a.length-1;for(;i>=n&&r>=n&&o[i]===a[r];)i--,r--;let c=o.slice(n,i+1),d=a.slice(n,r+1),l=c.length,h=d.length,u=[];for(let A=0;A<n;A++)u.push({t:"same",s:o[A]});if(l*h>4e6)c.forEach(A=>u.push({t:"del",s:A})),d.forEach(A=>u.push({t:"add",s:A}));else{let A=h+1,I=new Uint32Array((l+1)*(h+1));for(let v=l-1;v>=0;v--)for(let y=h-1;y>=0;y--)I[v*A+y]=c[v]===d[y]?I[(v+1)*A+y+1]+1:Math.max(I[(v+1)*A+y],I[v*A+y+1]);let S=0,w=0;for(;S<l&&w<h;)c[S]===d[w]?(u.push({t:"same",s:c[S]}),S++,w++):I[(S+1)*A+w]>=I[S*A+w+1]?(u.push({t:"del",s:c[S]}),S++):(u.push({t:"add",s:d[w]}),w++);for(;S<l;)u.push({t:"del",s:c[S++]});for(;w<h;)u.push({t:"add",s:d[w++]})}for(let A=i+1;A<o.length;A++)u.push({t:"same",s:o[A]});let p=0;return u.forEach(A=>{A.t!=="del"&&(A.n=++p)}),u}var Hd,No,tt,Rn=To(()=>{Hd=new Set("let const var function return if else for while do break continue new class this true false null undefined typeof of in switch case default try catch finally async await".split(" ")),No=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),tt=(e,t)=>'<span class="t-'+e+'">'+No(t)+"</span>"});var Sr={};Xa(Sr,{builderWidget:()=>Kd,cardsWidget:()=>Nn,codeView:()=>jn,orderWidget:()=>_n,pickWidget:()=>Gn,puzzleWidget:()=>Cs,specWidget:()=>Fn,testPickWidget:()=>Hn});function Cs(e,t,o){let a=e.grid.length,n=e.grid[0].length,i=null,r=null;e.grid.forEach((b,x)=>[...b].forEach((k,L)=>{k==="L"&&(i={x:L,y:x}),k==="C"&&(r={x:L,y:x})}));let c=(e.prefill||[]).map(b=>b),d=-1,l=!1,h=s("div",{class:"puzzle"}),u=s("div",{class:"pz-board",style:{gridTemplateColumns:"repeat("+n+", 1fr)"}}),p=[];for(let b=0;b<a;b++)for(let x=0;x<n;x++){let k=e.grid[b][x],L=s("div",{class:"pz-cell"+(k==="#"?" tree":"")+((x+b)%2?" alt":"")});k==="C"&&L.appendChild(s("img",{src:X("item.chest"),alt:"chest",class:"pz-chest"})),p.push(L),u.appendChild(L)}let A=s("img",{src:X("char.link"),alt:Ke().hero,class:"pz-hero"}),I=s("div",{class:"pz-arrow"},"\u27A4"),S=s("div",{class:"pz-herowrap"},A,e.mode==="rel"?I:null);u.appendChild(S);let w=s("div",{class:"pz-msg",role:"status"},e.tip||(e.max?"Use "+e.max+" steps or fewer.":"Build the steps, then press Go!")),v=s("ol",{class:"pz-prog","aria-label":"Your steps"}),y=s("span",{class:"pz-count"});function C(b,x){S.style.left=b.x/n*100+"%",S.style.top=b.y/a*100+"%",S.style.width=100/n+"%",S.style.height=100/a+"%";let k={right:0,down:90,left:180,up:270}[x||"right"];I.style.transform="rotate("+k+"deg)"}C(i,"right");function T(b=-1){W(v),c.forEach((x,k)=>{let L=s("li",{class:"pz-step"+(k===d?" sel":"")+(k===b?" active":""),onClick:()=>{l||(d=d===k?-1:k,T())}},s("span",{class:"pz-n"},String(k+1)),vr[x],k===d?s("span",{class:"pz-tools"},M("\u25B2",q=>{q.stopPropagation(),k>0&&([c[k-1],c[k]]=[c[k],c[k-1]],d=k-1,T())},"tiny",{"aria-label":"Move up"}),M("\u25BC",q=>{q.stopPropagation(),k<c.length-1&&([c[k+1],c[k]]=[c[k],c[k+1]],d=k+1,T())},"tiny",{"aria-label":"Move down"}),M("\u2715",q=>{q.stopPropagation(),c.splice(k,1),d=-1,T()},"tiny",{"aria-label":"Delete step"})):null);v.appendChild(L)}),c.length||v.appendChild(s("li",{class:"pz-empty"},"No steps yet. Tap the arrows below!")),y.textContent=c.length+(e.max?" / "+e.max:"")+" steps"}T();let D=e.mode==="rel"?["fwd","tl","tr"]:["up","down","left","right"],O=s("div",{class:"pz-palette"},D.map(b=>M(vr[b],()=>{if(!l){if(c.length>=14){w.textContent="That\u2019s a lot of steps! Try a shorter path.";return}d>=0?(c.splice(d+1,0,b),d++):c.push(b),F("click"),T()}},"cmd"))),f=M("Go! \u25B6",m,"primary big"),g=M("Clear",()=>{l||(c=[],d=-1,T(),C(i,"right"),w.textContent="Cleared. Build new steps!")},"ghost");async function m(){if(l)return;if(!c.length){w.textContent="Add some steps first!";return}if(e.max&&c.length>e.max){w.textContent="Too many steps! Queen Gohma only allows "+e.max+". Can you find a shorter path?",F("soft"),o&&o("too_long");return}l=!0,d=-1;let b={...i},x="right";C(b,x),await xr(300);for(let L=0;L<c.length;L++){T(L);let q=c[L];if(q==="tl")x=zd[x];else if(q==="tr")x=Yd[x];else{let B=jd[q==="fwd"?x:q],N=b.x+B[0],Q=b.y+B[1];if(N<0||Q<0||N>=n||Q>=a)return w.textContent="Step "+(L+1)+": Whoa! That would walk off the edge.",k();if(e.grid[Q][N]==="#")return w.textContent="Step "+(L+1)+": Bonk! A tree is in the way.",S.classList.add("bonk"),setTimeout(()=>S.classList.remove("bonk"),400),k();b={x:N,y:Q}}C(b,x),F("click"),await xr(420)}T(),b.x===r.x&&b.y===r.y?(w.textContent="You reached the chest! Every step was exact.",h.classList.add("solved"),F("chest"),l=!1,t&&t(c.length)):(w.textContent="Link stopped before the chest. Add or fix steps!",k());function k(){F("soft"),l=!1,o&&o("miss"),setTimeout(()=>C(i,"right"),900)}}return h.append(s("div",{class:"pz-top"},u,s("div",{class:"pz-side"},s("div",{class:"pz-head"},s("b",null,"Your steps"),y),v,w)),O,s("div",{class:"row"},g,f)),h}function Nn(e,t){let o=0,a=0,n=s("div",{class:"cards"});function i(){if(W(n),o>=e.length){n.appendChild(s("div",{class:"card-done"},s("h3",null,"All sorted! "+a+" of "+e.length+" right."),s("p",null,"Remember: your AI helper is a great builder, and YOU are the boss and the tester."))),t&&t(a);return}let[r,c,d]=e[o],l=s("div",{class:"card-fb"}),h=u=>{let p=u===c;p&&a++,F(p?"ok":"soft"),l.textContent=(p?"Yes! ":"Not quite. ")+d,l.className="card-fb "+(p?"good":"meh"),n.querySelectorAll(".card-choice").forEach(A=>A.disabled=!0),n.appendChild(M("Next card \u2192",()=>{o++,i()},"primary"))};n.append(s("div",{class:"card-count"},"Card "+(o+1)+" of "+e.length),s("div",{class:"sort-card"},s("div",{class:"sort-q"},"Can your AI helper..."),s("div",{class:"sort-text"},r)),s("div",{class:"row"},M("Yes, it can",()=>h(!0),"card-choice good"),M("No, it can\u2019t",()=>h(!1),"card-choice")),l)}return i(),n}function Gn(e,t){let o=0,a=s("div",{class:"pick"});function n(){if(W(a),o>=e.length){t&&t();return}let i=e[o],r=s("div",{class:"card-fb"}),c=d=>{let l=d===i.better;F(l?"ok":"soft"),r.textContent=(l?"Great ear! ":"Listen again: ")+i.why,r.className="card-fb "+(l?"good":"meh"),a.querySelectorAll(".prompt-choice").forEach(h=>h.disabled=!0),a.appendChild(M(o+1<e.length?"Next \u2192":"Done \u2192",()=>{o++,n()},"primary"))};a.append(s("p",{class:"muted"},"Which song (prompt) is better? "+(o+1)+" / "+e.length),M(s("span",null,s("b",null,"A: "),"\u201C"+i.a+"\u201D"),()=>c("a"),"prompt-choice"),M(s("span",null,s("b",null,"B: "),"\u201C"+i.b+"\u201D"),()=>c("b"),"prompt-choice"),r)}return n(),a}function _n(e,t){let o=s("div",{class:"order"});if(e.free){let d=[1,2,3].map(h=>s("input",{class:"inp",placeholder:"Step "+h+": "+["What shows on the screen?","What happens when you tap or press?","What makes it fun or finished?"][h-1],maxlength:120})),l=s("div",{class:"card-fb"});return o.append(s("p",null,"Plan your own idea in 3 small steps:"),...d,l,M("Save my plan",()=>{let h=d.map(u=>u.value.trim()).filter(Boolean);if(h.length<2){l.textContent="Write at least 2 steps. Small is good!",l.className="card-fb meh";return}F("ok"),l.textContent="Great plan! Now build step 1.",l.className="card-fb good",t&&t(h)},"primary")),o}let a=e.items.slice(),n=a.slice();for(let d=n.length-1;d>0;d--){let l=(d*7+3)%(d+1);[n[d],n[l]]=[n[l],n[d]]}n.join()===a.join()&&n.reverse();let i=s("ol",{class:"order-list"}),r=s("div",{class:"card-fb"});function c(){W(i),n.forEach((d,l)=>i.appendChild(s("li",{class:"order-item"},s("span",{class:"order-t"},d),s("span",{class:"order-tools"},M("\u25B2",()=>{l>0&&([n[l-1],n[l]]=[n[l],n[l-1]],c())},"tiny",{"aria-label":"Move up"}),M("\u25BC",()=>{l<n.length-1&&([n[l+1],n[l]]=[n[l],n[l+1]],c())},"tiny",{"aria-label":"Move down"})))))}return c(),o.append(s("p",null,"Move the steps so they go from first to last:"),i,r,M("Check my order",()=>{if(n.join("|")===a.join("|"))F("ok"),r.textContent="Perfect plan! Each step builds on the one before.",r.className="card-fb good",t&&t(n);else{F("soft");let d=n.findIndex((l,h)=>l!==a[h]);r.textContent="Almost! Look at step "+(d+1)+": can it happen before the steps above it?",r.className="card-fb meh"}},"primary")),o}function Fn(e,t){let o=s("div",{class:"spec"}),a=s("select",{class:"inp"},e.when.map((r,c)=>s("option",{value:c},r))),n=s("select",{class:"inp"},e.then.map((r,c)=>s("option",{value:c},r))),i=s("div",{class:"card-fb"});return o.append(s("div",{class:"spec-line"},s("b",null,"When "),a,s("b",null,", then "),n),i,M("That\u2019s my spec",()=>{Number(a.value)===e.good[0]&&Number(n.value)===e.good[1]?(F("ok"),i.textContent="A clear spec! It says WHEN and WHAT happens.",i.className="card-fb good",t&&t("When "+e.when[a.value]+", "+e.then[n.value]+".")):(F("soft"),i.textContent="Hmm, for Fairy Catch we want: click the fairy, and it flies away while the score goes up.",i.className="card-fb meh")},"primary")),o}function Hn(e,t){let o=s("div",{class:"testpick"}),a=e.map(([i])=>s("input",{type:"checkbox"})),n=s("div",{class:"card-fb"});return o.append(s("p",null,"Which are GOOD tests? (You can check them with a yes or a no.)"),...e.map(([i],r)=>s("label",{class:"check-row"},a[r],s("span",null,i))),n,M("Check",()=>{e.every(([,r],c)=>a[c].checked===r)?(F("ok"),n.textContent="Yes! Good tests are clear: you can tell if they pass.",n.className="card-fb good",t&&t()):(F("soft"),n.textContent='Not yet. "Looks cool" can\u2019t be checked with yes or no. Pick tests you can really check.',n.className="card-fb meh")},"primary")),o}function Kd(e){let t=s("input",{class:"inp",placeholder:"WHAT is it? e.g. a round lamp",maxlength:80}),o=s("input",{class:"inp",placeholder:"How does it LOOK? e.g. gray, then bright yellow",maxlength:80}),a=s("input",{class:"inp",placeholder:"How does it BEHAVE? e.g. glows when I click a Glow button",maxlength:100}),n=s("div",{class:"built-prompt"}),i=s("div",{class:"card-fb"}),r=()=>{n.textContent=[t.value,o.value,a.value].filter(Boolean).length?"Make "+[t.value,o.value&&"that is "+o.value,a.value&&"and "+a.value].filter(Boolean).join(" ")+".":""};return[t,o,a].forEach(c=>c.addEventListener("input",r)),s("div",{class:"builder"},s("div",{class:"note-row"},s("span",{class:"note n1"},"\u266A"),t),s("div",{class:"note-row"},s("span",{class:"note n2"},"\u266B"),o),s("div",{class:"note-row"},s("span",{class:"note n3"},"\u266C"),a),n,i,M("Use this song \u2192",()=>{if(!t.value.trim()||!o.value.trim()||!a.value.trim()){i.textContent="Fill in all three notes!",i.className="card-fb meh";return}F("song"),e&&e(n.textContent)},"primary"))}function jn(e,t,o=[],a={}){let n=Ts(e),i=t!=null&&t!==e?Go(t,e):null,r=s("div",{class:"codeview"}),c=i?i.filter(S=>S.t==="add").length:0,d=i?i.filter(S=>S.t==="del").length:0,l=!!(i&&a.changesFirst),h=s("div",{class:"cv-head"},i?s("span",{class:"cv-stat"},s("span",{class:"plus"},"+"+c)," ",s("span",{class:"minus"},"\u2212"+d)," lines changed"):s("span",{class:"cv-stat"},n.length+" lines"),i?M(l?"Show all code":"Show only changes",S=>{l=!l,S.target.textContent=l?"Show all code":"Show only changes",I()},"tiny ghost"):null),u=s("div",{class:"cv-body",tabindex:"0","aria-label":"Code"}),p=S=>{for(let[w,v]of o)if(S.includes(w))return v;return null};function A(S,w,v,y){let C=y?p(y):null,T=s("div",{class:"cv-line "+v},s("span",{class:"cv-num"},S==null?"":String(S)),s("span",{class:"cv-mark"},v==="add"?"+":v==="del"?"\u2212":""),s("code",{html:w||" "}));if(C){let D=s("div",{class:"cv-tip",hidden:!0},C),O=M("\u2726",()=>{D.hidden=!D.hidden},"cv-navi",{"aria-label":"Navi explains this line",title:"Navi explains"});return T.appendChild(O),[T,D]}return[T]}function I(){if(W(u),!i){n.forEach((T,D)=>u.append(...A(D+1,T,"",e.split(`
`)[D])));return}let S=new Map,w=0;i.forEach(T=>{T.t!=="del"&&(S.set(T,n[w]),w++)});let v=i.map((T,D)=>!l||T.t!=="same"||i.slice(Math.max(0,D-2),D+3).some(O=>O.t!=="same")),y=!1;i.forEach((T,D)=>{if(!v[D]){y||(u.appendChild(s("div",{class:"cv-gap"},"\u22EF")),y=!0);return}y=!1,T.t==="del"?u.append(...A(null,T.s.replace(/&/g,"&amp;").replace(/</g,"&lt;"),"del")):u.append(...A(T.n,S.get(T),T.t==="add"?"add":"",T.s))});let C=u.querySelector(".cv-line.add, .cv-line.del");C&&!l&&a.scroll!==!1&&setTimeout(()=>{u.scrollTop=Math.max(0,C.offsetTop-60)},30)}return I(),r.append(h,u),r}var jd,zd,Yd,vr,xr,zn=To(()=>{_e();Fe();rt();Rn();jd={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},zd={right:"up",up:"left",left:"down",down:"right"},Yd={right:"down",down:"left",left:"up",up:"right"},vr={up:"\u2191 Up",down:"\u2193 Down",left:"\u2190 Left",right:"\u2192 Right",fwd:"\u2191 Forward",tl:"\u21B6 Turn left",tr:"\u21B7 Turn right"};xr=e=>new Promise(t=>setTimeout(t,e))});_e();Pe();Fe();rt();var fn='(function(){"use strict";var c={};window.Q=c;var re=window.ASSETS||{},ie={};function z(e){if(ie[e]!==void 0)return ie[e];var t=re[e];if(!t)return ie[e]=null,null;var a=new Image;return a.src=t,ie[e]=a,a}var P,n,m=480,M=320,ne=1,k=1,I={},H={},q={},Pe={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"a",KeyZ:"a",KeyJ:"a",KeyX:"b",KeyK:"b",Enter:"start",KeyP:"start"},J=window.__cqDemo===!0;function Z(e){return J&&e&&e.isTrusted===!0}var O=null,ce=0,de=0,ue=0,V=[],$=[],se=!1,fe=!1;c.time=0,c.frame=0,c.W=m,c.H=M;function he(e){try{e.__cq=1,parent.postMessage(e,"*")}catch(t){}}function Ue(){document.documentElement.style.cssText="margin:0;height:100%;background:#0b1410",document.body.style.cssText="margin:0;height:100%;overflow:hidden;background:#0b1410;display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none",P=document.createElement("canvas"),P.style.cssText="display:block;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.5)",document.body.appendChild(P),n=P.getContext("2d");function e(t){var a=P.getBoundingClientRect();c.mouse.x=(t.clientX-a.left)/a.width*m,c.mouse.y=(t.clientY-a.top)/a.height*M}P.addEventListener("pointerdown",function(t){Z(t)||(e(t),H.pointer=!0,I.pointer=!0,c.mouse.down=!0)}),P.addEventListener("pointermove",function(t){Z(t)||e(t)}),window.addEventListener("pointerup",function(t){Z(t)||(I.pointer=!1,c.mouse.down=!1)}),fe="ontouchstart"in window||window.matchMedia&&matchMedia("(pointer: coarse)").matches,J&&(fe=!1),fe&&Xe(),window.addEventListener("resize",Ee),Ee()}function Ee(){var e=window.innerWidth-8,t=window.innerHeight-8-(fe?150:0),a=Math.max(.2,Math.min(e/m,t/M));ne=window.devicePixelRatio||1,P.style.width=Math.floor(m*a)+"px",P.style.height=Math.floor(M*a)+"px",P.width=Math.floor(m*a*ne),P.height=Math.floor(M*a*ne),k=a*ne}function Xe(){var e=document.createElement("div");e.style.cssText="display:flex;justify-content:space-between;align-items:center;width:100%;max-width:520px;padding:10px 18px;box-sizing:border-box;height:140px";function t(i,d,o){var s=document.createElement("div");s.textContent=i,s.style.cssText="width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.35);color:#fff;font:700 20px system-ui;display:flex;align-items:center;justify-content:center;"+(o||"");function f(y){y.preventDefault(),I[d]||(H[d]=!0),I[d]=!0,s.style.background="rgba(255,255,255,.35)",X()}function h(y){y.preventDefault(),I[d]=!1,s.style.background="rgba(255,255,255,.14)"}return s.addEventListener("pointerdown",f),s.addEventListener("pointerup",h),s.addEventListener("pointerleave",h),s.addEventListener("pointercancel",h),s}var a=document.createElement("div");a.style.cssText="display:grid;grid-template-columns:54px 54px 54px;grid-template-rows:42px 42px 42px;gap:2px;align-items:center;justify-items:center";var l=[null,["\\u25B2","up"],null,["\\u25C0","left"],null,["\\u25B6","right"],null,["\\u25BC","down"],null];l.forEach(function(i){a.appendChild(i?t(i[0],i[1],"width:46px;height:42px;border-radius:12px;"):document.createElement("span"))});var r=document.createElement("div");r.style.cssText="display:flex;gap:14px;align-items:center",r.appendChild(t("B","b","background:rgba(220,60,60,.35)")),r.appendChild(t("A","a","width:66px;height:66px;background:rgba(60,140,255,.35)")),e.appendChild(a),e.appendChild(r),document.body.appendChild(e)}var Q=!1;function ve(){return X(),Q?(Q=!1,H={},!0):!1}window.addEventListener("keydown",function(e){if(Z(e)){X();return}var t=Pe[e.code];if(Q){ve(),t&&(I[t]=!0,e.preventDefault());return}t&&(I[t]||(H[t]=!0),I[t]=!0,e.preventDefault()),X()}),window.addEventListener("keyup",function(e){if(!Z(e)){var t=Pe[e.code];t&&(I[t]=!1)}}),window.addEventListener("pointerdown",function(){ve()}),window.addEventListener("touchend",function(){ve()}),window.addEventListener("blur",function(){J||(I={})}),c.key=function(e){return!!I[e]},c.tap=function(e){return!!q[e]},c.anyTap=function(){return!!(q.a||q.start||q.b||q.pointer)},c.mouse={x:0,y:0,down:!1},c.clicked=function(){return!!q.pointer},c.game=function(e){O=e||{},m=c.W=O.w||480,M=c.H=O.h||320,Q=!(window.__cqCheck===!0||J||O.noTapToStart);function t(){Ue(),O.init&&Ye(O.init),requestAnimationFrame(We)}document.body?t():document.addEventListener("DOMContentLoaded",t)};function Ye(e){try{e()}catch(t){Ie(t)}}function Ie(e){se||(se=!0,setTimeout(function(){throw e},0))}function We(e){var t=Math.min(.05,ce?(e-ce)/1e3:.016);if(ce=e,!se){c.time+=t,c.frame++,q=H,H={};try{n.setTransform(k,0,0,k,0,0),Q||(je(t),O.update&&O.update(t),lt(t)),$e(),n.save(),de>0&&(de-=t,n.translate((Math.random()-.5)*ue*2,(Math.random()-.5)*ue*2)),g=!0,U={},O.draw&&O.draw(),D.amb&&Ke(D.amb.kind,D.amb.opts||{}),D.vig&&qe(D.vig),g=!1,rt(),n.restore(),window.quest&&typeof window.quest=="object"&&(window.quest.sprites=Object.keys(U)),Q&&Ze(),J&&ze()}catch(a){g=!1,Ie(a),n.setTransform(k,0,0,k,0,0),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,0,m,M),c.text("Oops! The game hit a bug.",m/2,M/2-8,{size:18,align:"center",color:"#ffd76a"}),c.text("Navi shows what happened outside the game.",m/2,M/2+18,{size:12,align:"center",color:"#fff"})}}requestAnimationFrame(We)}function ze(){n.setTransform(k,0,0,k,0,0);var e=58,t=18,a=6,l=M-t-6;n.save(),te(n,a,l,e,t,9),n.fillStyle="rgba(10,8,14,.72)",n.fill(),n.strokeStyle="rgba(201,166,70,.8)",n.lineWidth=1,n.stroke(),u(n,a+11,l+t/2,3.6,"rgba(255,70,80,"+(.55+.45*Math.sin(c.time*5))+")"),n.restore(),c.text("DEMO",a+20,l+t/2+.5,{size:11,color:"#fff3d6"})}c.demo=J;function Ze(){n.setTransform(k,0,0,k,0,0);var e=Math.min(m,M),t=String(document.title||"").trim(),a=.55+.45*Math.sin(c.time*4);t.length>32&&(t="");var l=n.createRadialGradient(m/2,M/2,e*.1,m/2,M/2,Math.max(m,M)*.75);l.addColorStop(0,"rgba(8,10,20,.45)"),l.addColorStop(1,"rgba(4,5,12,.85)"),n.fillStyle=l,n.fillRect(0,0,m,M);var r=Math.min(m-40,340),i=t?150:110,d=(m-r)/2,o=(M-i)/2;te(n,d,o,r,i,14);var s=n.createLinearGradient(0,o,0,o+i);s.addColorStop(0,"rgba(40,34,26,.92)"),s.addColorStop(1,"rgba(18,15,12,.92)"),n.fillStyle=s,n.fill(),n.strokeStyle="#c9a646",n.lineWidth=2,n.stroke(),te(n,d+5,o+5,r-10,i-10,10),n.strokeStyle="rgba(201,166,70,.35)",n.lineWidth=1,n.stroke();var f=o+(t?44:38);t&&c.text(t,m/2,f,{size:Math.min(28,Math.floor((r-30)/Math.max(6,t.length)*1.9)),align:"center",font:"serif",gradient:["#fff4c2","#d99a1e"],stroke:"#2a1804"});var h=o+i-(t?62:54)+14;c.glow(m/2,h,34,"#ffd36a",.25+a*.2),u(n,m/2,h,17,"rgba(201,166,70,.9)"),u(n,m/2,h,15,"#2a2116"),v(n,[m/2-5,h-8,m/2+9,h,m/2-5,h+8],"#ffe7a0"),c.text("Tap or press any key to start",m/2,o+i-18,{size:14,align:"center",color:"#fff3d6",alpha:a})}window.quest=window.quest&&typeof window.quest=="object"?window.quest:{};var oe={},be={x:0,y:0};function _(e,t){var a=window.quest;t!==void 0&&(a[e]===void 0||Object.prototype.hasOwnProperty.call(oe,e)&&a[e]===oe[e])&&(a[e]=t,oe[e]=t)}function j(e){return typeof e=="number"||typeof e=="string"||typeof e=="boolean"?e:void 0}function $e(){if(!(!window.quest||typeof window.quest!="object")){var e;try{typeof player!="undefined"&&player&&typeof player.x=="number"&&(e=player)}catch(t){}try{!e&&typeof link!="undefined"&&link&&typeof link.x=="number"&&(e=link)}catch(t){}e&&(be.x=e.x,be.y=e.y,_("player",be));try{typeof hearts!="undefined"&&_("hearts",j(hearts))}catch(t){}try{typeof score!="undefined"&&_("score",j(score))}catch(t){}try{typeof level!="undefined"&&_("level",j(level))}catch(t){}try{typeof enemies!="undefined"&&enemies&&typeof enemies.length=="number"&&!enemies.nodeType&&_("enemies",enemies.length)}catch(t){}try{typeof won!="undefined"&&_("won",j(won))}catch(t){}try{typeof screen!="undefined"&&screen!==window.screen&&_("screen",j(screen))}catch(t){}}}c.quest=function(e){if((!window.quest||typeof window.quest!="object")&&(window.quest={}),e&&typeof e=="object")for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(window.quest[t]=e[t],delete oe[t]);return window.quest};function je(e){for(var t=$.length-1;t>=0;t--){var a=$[t];a.left-=e,a.left<=0&&(a.fn(),a.every?a.left+=a.every:$.splice(t,1))}}c.after=function(e,t){$.push({left:e,fn:t})},c.every=function(e,t){$.push({left:e,every:e,fn:t})},c.clear=function(e){n.fillStyle=e||"#14301f",n.fillRect(0,0,m,M)},c.rect=function(e,t,a,l,r){n.fillStyle=r||"#fff",n.fillRect(e,t,a,l)},c.circle=function(e,t,a,l){n.fillStyle=l||"#fff",n.beginPath(),n.arc(e,t,Math.max(0,a),0,Math.PI*2),n.fill()},c.line=function(e,t,a,l,r,i){n.strokeStyle=r||"#fff",n.lineWidth=i||2,n.beginPath(),n.moveTo(e,t),n.lineTo(a,l),n.stroke()};var ge={serif:\'Georgia, "Times New Roman", serif\',mono:"ui-monospace, Menlo, monospace"};c.text=function(e,t,a,l){l=l||{};var r=l.size||16,i=String(e),d=l.font?ge[l.font]||l.font:"ui-rounded, system-ui, -apple-system, Segoe UI, sans-serif",o=l.alpha!==void 0||l.glow||l.stroke||l.gradient;if(o&&n.save(),l.alpha!==void 0&&(n.globalAlpha=n.globalAlpha*c.clamp(l.alpha,0,1)),n.font=(l.bold===!1?"":"700 ")+r+"px "+d,n.textAlign=l.align||"left",n.textBaseline="middle",l.glow&&(n.shadowColor=l.glow,n.shadowBlur=Math.max(6,r*.7),n.fillStyle=l.glow,n.fillText(i,t,a),n.shadowBlur=0,n.shadowColor="rgba(0,0,0,0)"),l.shadow!==!1){var s=r>=26?2.5:1.5;n.fillStyle="rgba(0,0,0,.55)",n.fillText(i,t+s,a+s)}if(l.stroke&&(n.lineJoin="round",n.lineWidth=l.strokeWidth||Math.max(2,r/8),n.strokeStyle=l.stroke,n.strokeText(i,t,a)),l.gradient){var f=n.createLinearGradient(0,a-r*.5,0,a+r*.5);f.addColorStop(0,l.gradient[0]),f.addColorStop(1,l.gradient[1]||l.gradient[0]),n.fillStyle=f}else n.fillStyle=l.color||"#fff";n.fillText(i,t,a),o&&n.restore()},c.ctx=function(){return n};var U={};c.sprite=function(e,t,a,l,r,i){U[e]=1,l=l||32,r=r||32,i=i||{};var d=e;i.color&&re[e+"_"+i.color]&&(d=e+"_"+i.color),i.open&&re[e+"_open"]&&(d=e+"_open");var o=z(d);if(n.save(),i.alpha!==void 0&&(n.globalAlpha=i.alpha),o&&o.complete&&o.naturalWidth){i.empty&&(n.globalAlpha=n.globalAlpha*.28);var s=o.naturalWidth/o.naturalHeight,f=l,h=r;if(s<.8)h=r*1.35,f=h*s;else if(s>1.25)f=l,h=l/s;else{var y=Math.min(l,r);f=y,h=y}var p=t+(l-f)/2,A=a+r-h+(i.walk?Math.sin(c.time*14)*1.2:0);(i.shadow===!0||i.shadow!==!1&&ft[e])&&S(n,t+l/2,a+r-1,f*.36,Math.max(1.5,f*.1),"rgba(0,0,0,.33)"),i.flip?(n.translate(p+f,A),n.scale(-1,1),n.drawImage(o,0,0,f,h)):n.drawImage(o,p,A,f,h)}else if(Te[e]&&C[e]===Ce[e]&&!i.flip)n.drawImage(ct(e,i,l,r),t,a,l+1/k,r+1/k);else{i.shadow===!0&&!ot[e]&&S(n,t+l/2,a+r-1,l*.34,Math.max(1.5,l*.09),"rgba(0,0,0,.3)"),i.flip&&(n.translate(t+l,a),n.scale(-1,1),t=0,a=0);var G=C[e]||C._missing;n.translate(t,a),n.scale(l/32,r/32),G(n,i)}n.restore()},c.bg=function(e,t){U[e]=1;var a=z(e);a&&a.complete&&a.naturalWidth?n.drawImage(a,0,0,m,M):c.clear(t||"#183a26")},c.hit=function(e,t){return e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y},c.move=function(e,t,a,l){l=l||[],e.x+=t;for(var r=0;r<l.length;r++)if(c.hit(e,l[r])){var i=l[r];e.x=t>0?i.x-e.w:i.x+i.w}e.y+=a;for(var d=!1,o=0;o<l.length;o++)if(c.hit(e,l[o])){var s=l[o];e.y=a>0?s.y-e.h:s.y+s.h,d=!0}return d},c.rand=function(e,t){return e+Math.random()*(t-e)},c.randInt=function(e,t){return Math.floor(e+Math.random()*(t-e+1))},c.pick=function(e){return e[Math.floor(Math.random()*e.length)]},c.dist=function(e,t){var a=e.x+(e.w||0)/2-(t.x+(t.w||0)/2),l=e.y+(e.h||0)/2-(t.y+(t.h||0)/2);return Math.sqrt(a*a+l*l)},c.clamp=function(e,t,a){return Math.max(t,Math.min(a,e))},c.map=function(e,t){t=t||32;var a={walls:[],items:{},start:{x:t,y:t},cols:0,rows:e.length,tile:t,grid:e};return e.forEach(function(l,r){a.cols=Math.max(a.cols,l.length);for(var i=0;i<l.length;i++){var d=l[i],o=i*t,s=r*t;d==="#"?a.walls.push({x:o,y:s,w:t,h:t}):d==="L"?a.start={x:o,y:s}:d!=="."&&d!==" "&&(a.items[d]=a.items[d]||[]).push({x:o,y:s,w:t,h:t})}}),a};var pe=typeof WeakMap=="function"?new WeakMap:null;function W(e,t,a){var l=e.grid[t];return!!l&&l[a]==="#"}function Ge(e){if(!Te[e]||C[e]!==Ce[e])return!1;if(!re[e])return!0;var t=z(e);return!!(t&&t.complete&&t.naturalWidth)}function Oe(e,t,a,l,r,i){var d=z(t);if(d&&d.complete&&d.naturalWidth){e.drawImage(d,a,l,r,r);return}var o=C[t]||C._missing;e.save(),e.translate(a,l),e.scale(r/32,r/32),o(e,i),e.restore()}function Le(e,t){for(var a=t.tile,l=0;l<t.grid.length;l++)for(var r=0;r<t.grid[l].length;r++)if(!W(t,l,r)){var i=r*a,d=l*a,o;W(t,l-1,r)&&(o=e.createLinearGradient(0,d,0,d+a*.5),o.addColorStop(0,"rgba(0,0,0,.5)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i,d,a,a*.5)),W(t,l,r-1)&&(o=e.createLinearGradient(i,0,i+a*.34,0),o.addColorStop(0,"rgba(0,0,0,.4)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i,d,a*.34,a)),W(t,l,r+1)&&(o=e.createLinearGradient(i+a,0,i+a*.72,0),o.addColorStop(0,"rgba(0,0,0,.3)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i+a*.72,d,a*.28,a)),W(t,l+1,r)&&(o=e.createLinearGradient(0,d+a,0,d+a*.8),o.addColorStop(0,"rgba(0,0,0,.22)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i,d+a*.8,a,a*.2)),W(t,l-1,r-1)&&!W(t,l-1,r)&&!W(t,l,r-1)&&(o=e.createRadialGradient(i,d,0,i,d,a*.5),o.addColorStop(0,"rgba(0,0,0,.38)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(i,d,a*.5,a*.5))}}function xe(e,t,a,l){for(var r=t.tile,i=0;i<t.grid.length;i++)for(var d=0;d<t.grid[i].length;d++){var o=d*r,s=i*r;W(t,i,d)?Oe(e,l,o,s,r,{r:i,c:d,edge:!!t.grid[i+1]&&!W(t,i+1,d)}):Oe(e,a,o,s,r,{r:i,c:d})}Le(e,t)}c.drawMap=function(e,t){t=t||{};var a=t.floor||"floor",l=t.wall||"wall";if(U[a]=1,U[l]=1,pe&&Ge(a)&&Ge(l)){var r=e.grid.join(` `)+"|"+a+"|"+l+"|"+e.tile+"|"+k,i=pe.get(e);if(!i||i.key!==r){for(var d=0,o=0;o<e.grid.length;o++)d=Math.max(d,e.grid[o].length);var s=Math.max(1,d*e.tile),f=Math.max(1,e.grid.length*e.tile),h=document.createElement("canvas");h.width=Math.ceil(s*k),h.height=Math.ceil(f*k);var y=h.getContext("2d");y.scale(h.width/s,h.height/f),xe(y,e,a,l),i={key:r,cv:h,w:s,h:f},pe.set(e,i)}n.drawImage(i.cv,0,0,i.w,i.h);return}for(var p=0;p<e.grid.length;p++)for(var A=0;A<e.grid[p].length;A++){var G=e.grid[p][A],ae=A*e.tile,N=p*e.tile;c.sprite(a,ae,N,e.tile,e.tile,{r:p,c:A}),G==="#"&&c.sprite(l,ae,N,e.tile,e.tile,{r:p,c:A,edge:!!e.grid[p+1]&&!W(e,p+1,A)})}Le(n,e)};var g=!1,D={amb:null,vig:0};function ye(){var e=n.getTransform?n.getTransform():null;return e&&e.a&&e.d&&!e.b&&!e.c?{x:-e.e/e.a,y:-e.f/e.d,w:P.width/e.a,h:P.height/e.d}:{x:-20,y:-20,w:m+40,h:M+40}}var me={},Se=0;function we(e){var t=me[e];if(t)return t;Se>60&&(me={},Se=0),t=document.createElement("canvas"),t.width=64,t.height=64;var a=t.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);return l.addColorStop(0,e),l.addColorStop(.25,e),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),me[e]=t,Se++,t}c.glow=function(e,t,a,l,r){a>0&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=n.globalAlpha*c.clamp(r===void 0?.6:r,0,1),n.drawImage(we(l||"#ffd27a"),e-a,t-a,a*2,a*2),n.restore())};function et(e,t){if(!e.flicker)return 1;var a=(e.x||0)*.137+(e.y||0)*.071+t*1.7;return 1+(Math.sin(c.time*11+a)*.6+Math.sin(c.time*23.7+a*2)*.4)*.06}var L=null,E=null;c.lighting=function(e){e=e||{};var t=e.darkness===void 0?.55:c.clamp(e.darkness,0,1),a=e.lights||[],l=ye(),r=Math.ceil(m/2),i=Math.ceil(M/2);L||(L=document.createElement("canvas"),E=L.getContext("2d")),(L.width!==r||L.height!==i)&&(L.width=r,L.height=i);var d=r/l.w,o=i/l.h,s=[];E.globalCompositeOperation="source-over",E.clearRect(0,0,r,i),E.globalAlpha=t,E.fillStyle=e.color||"#070512",E.fillRect(0,0,r,i),E.globalAlpha=1,E.globalCompositeOperation="destination-out";for(var f=0;f<a.length;f++){var h=a[f];if(s[f]=0,!!h){var y=(h.r||80)*et(h,f),p=y*d;if(s[f]=y,p>0){var A=(h.x-l.x)*d,G=(h.y-l.y)*o,ae=h.strength===void 0?1:c.clamp(h.strength,0,1),N=E.createRadialGradient(A,G,0,A,G,p);N.addColorStop(0,"rgba(0,0,0,"+ae+")"),N.addColorStop(.45,"rgba(0,0,0,"+ae*.72+")"),N.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=N,E.fillRect(A-p,G-p,p*2,p*2)}}}if(E.globalCompositeOperation="source-over",n.drawImage(L,l.x,l.y,l.w,l.h),e.glow!==!1)for(var le=0;le<a.length;le++){var B=a[le];B&&B.color&&s[le]>0&&c.glow(B.x,B.y,s[le]*.8,B.color,B.glow===void 0?.26:B.glow)}};var F=null;function tt(){if(F)return F;F=document.createElement("canvas"),F.width=160,F.height=100;var e=F.getContext("2d"),t=e.createRadialGradient(80,50,22,80,50,96);return t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(.6,"rgba(0,0,0,.35)"),t.addColorStop(1,"rgba(0,0,0,1)"),e.fillStyle=t,e.fillRect(0,0,160,100),F}function qe(e){if(e>0){var t=ye();n.save(),n.globalAlpha=c.clamp(e,0,1),n.drawImage(tt(),t.x,t.y,t.w,t.h),n.restore()}}c.vignette=function(e){var t=e===void 0?.5:e;if(!g){D.vig=t||0;return}qe(t)};var _e={dust:36,embers:28,bubbles:18,leaves:12,fireflies:22},De={};function Fe(e,t,a,l){t.x=a.x+Math.random()*a.w,t.y=a.y+Math.random()*a.h,l||(e==="leaves"?t.y=a.y-10:(e==="embers"||e==="bubbles")&&(t.y=a.y+a.h+8)),t.ph=Math.random()*6.28,t.rot=Math.random()*6.28,e==="embers"?(t.vx=c.rand(-10,10),t.vy=c.rand(-42,-18),t.r=c.rand(.8,2)):e==="bubbles"?(t.vx=0,t.vy=c.rand(-36,-14),t.r=c.rand(1.5,4.2)):e==="leaves"?(t.vx=c.rand(8,24),t.vy=c.rand(16,30),t.r=c.rand(3,5),t.ci=Math.floor(Math.random()*3)):e==="fireflies"?(t.vx=c.rand(-12,12),t.vy=c.rand(-10,10),t.r=c.rand(1,1.8)):(t.vx=c.rand(-5,5),t.vy=c.rand(-6,3),t.r=c.rand(.6,1.7))}var at=["#6fae3a","#a8c44c","#d99a3a"];function Ke(e,t){if(_e[e]){var a=De[e];a||(a=De[e]={ps:[],t:c.time});var l=c.clamp(c.time-a.t,0,.05),r=ye(),i=Math.min(120,t.count||_e[e]),d=c.time;for(a.t=c.time;a.ps.length<i;){var o={};Fe(e,o,r,!0),a.ps.push(o)}a.ps.length>i&&(a.ps.length=i),n.save();for(var s=0;s<a.ps.length;s++){var f=a.ps[s];if(f.x+=(f.vx+(e==="leaves"||e==="bubbles"?Math.sin(d*2+f.ph)*14:0))*l,f.y+=f.vy*l,e==="fireflies"||e==="dust"?(f.x<r.x-10?f.x+=r.w+20:f.x>r.x+r.w+10&&(f.x-=r.w+20),f.y<r.y-10?f.y+=r.h+20:f.y>r.y+r.h+10&&(f.y-=r.h+20),e==="fireflies"&&Math.random()<l*.6&&(f.vx=c.rand(-14,14),f.vy=c.rand(-12,12))):(f.y<r.y-14||f.y>r.y+r.h+14||f.x>r.x+r.w+14)&&Fe(e,f,r,!1),e==="dust")n.globalAlpha=.2+.4*(.5+.5*Math.sin(d*1.8+f.ph)),u(n,f.x,f.y,f.r,t.color||"#ffefc8");else if(e==="embers")n.globalCompositeOperation="lighter",n.globalAlpha=.5+.5*Math.sin(d*6+f.ph),n.drawImage(we(t.color||"#ff8a2a"),f.x-f.r*4,f.y-f.r*4,f.r*8,f.r*8),u(n,f.x,f.y,f.r*.6,"#ffe6a0"),n.globalCompositeOperation="source-over";else if(e==="fireflies"){var h=Math.max(0,Math.sin(d*1.6+f.ph));if(h=h*h,h<.02)continue;n.globalCompositeOperation="lighter",n.globalAlpha=h,n.drawImage(we(t.color||"#c8ff5a"),f.x-10,f.y-10,20,20),u(n,f.x,f.y,f.r,"#f6ffd0"),n.globalCompositeOperation="source-over"}else e==="bubbles"?(n.globalAlpha=.55,n.strokeStyle=t.color||"#cdeeff",n.lineWidth=.9,n.beginPath(),n.arc(f.x,f.y,f.r,0,Math.PI*2),n.stroke(),u(n,f.x-f.r*.35,f.y-f.r*.35,f.r*.28,"rgba(255,255,255,.8)")):(n.globalAlpha=.85,n.save(),n.translate(f.x,f.y),n.rotate(f.rot+Math.sin(d*2.4+f.ph)*.8),S(n,0,0,f.r,f.r*.45,t.color||at[f.ci]),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(-f.r,-.25,f.r*2,.5),n.restore())}n.restore()}}c.ambience=function(e,t){if(!g){D.amb=e?{kind:e,opts:t}:null;return}e&&Ke(e,t||{})},c.shake=function(e,t){ue=e||4,de=t||.25},c.particles=function(e,t,a){a=a||{};for(var l=a.count||14,r=0;r<l;r++){var i=Math.random()*Math.PI*2,d=(a.speed||90)*(.4+Math.random()*.8);V.push({x:e,y:t,vx:Math.cos(i)*d,vy:Math.sin(i)*d-(a.up||0),life:a.life||.6,max:a.life||.6,c:a.color||"#ffe066",r:a.size||3,grav:a.gravity||0})}};function lt(e){for(var t=V.length-1;t>=0;t--){var a=V[t];a.life-=e,a.x+=a.vx*e,a.y+=a.vy*e,a.vy+=a.grav*e,a.life<=0&&V.splice(t,1)}}function rt(){for(var e=0;e<V.length;e++){var t=V[e];n.globalAlpha=Math.max(0,t.life/t.max),c.circle(t.x,t.y,t.r*(.5+t.life/t.max*.5),t.c)}n.globalAlpha=1}var R=null,x=null,ee=null,K=null,Me=null;function X(){if(R){R.state==="suspended"&&R.resume();return}try{R=new(window.AudioContext||window.webkitAudioContext),x=R.createGain(),x.gain.value=.5,x.connect(R.destination),ee=R.createGain(),ee.gain.value=.25,ee.connect(x),Me&&Be(Me)}catch(e){R=null}}function w(e,t,a,l,r,i,d){if(R){var o=r||R.currentTime,s=R.createOscillator(),f=R.createGain();s.type=a||"square",s.frequency.setValueAtTime(e,o),d&&s.frequency.exponentialRampToValueAtTime(d,o+t),f.gain.setValueAtTime(1e-4,o),f.gain.exponentialRampToValueAtTime(l||.3,o+.01),f.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(f),f.connect(i||x),s.start(o),s.stop(o+t+.05)}}c.note=function(e,t,a){X(),w(e,t||.2,a||"triangle",.3)};var Ne={coin:function(e){w(988,.08,"square",.2,e),w(1319,.25,"square",.2,e+.08)},rupee:function(e){w(1175,.07,"triangle",.3,e),w(1568,.2,"triangle",.3,e+.07)},hit:function(e){w(220,.15,"sawtooth",.25,e,null,80)},hurt:function(e){w(330,.12,"square",.25,e,null,110),w(160,.2,"square",.2,e+.1)},jump:function(e){w(330,.18,"triangle",.3,e,null,660)},shoot:function(e){w(880,.12,"square",.15,e,null,220)},step:function(e){w(120,.04,"triangle",.15,e)},door:function(e){w(196,.2,"triangle",.3,e),w(262,.3,"triangle",.3,e+.15)},chest:function(e){[523,659,784,1047].forEach(function(t,a){w(t,.18,"triangle",.28,e+a*.11)})},win:function(e){[392,523,659,784,659,784].forEach(function(t,a){w(t,.2,"square",.18,e+a*.12)})},lose:function(e){[392,330,262,196].forEach(function(t,a){w(t,.28,"triangle",.25,e+a*.2)})},magic:function(e){for(var t=0;t<6;t++)w(700+t*160,.1,"sine",.18,e+t*.04)},match:function(e){w(660,.1,"sine",.3,e),w(990,.2,"sine",.3,e+.08)}};c.sound=function(e){X(),R&&((Ne[e]||Ne.coin)(R.currentTime),he({type:"sound",name:e}))};var it={temple:{bpm:84,wave:"triangle",notes:[5,0,8,12,10,8,5,0,3,0,5,7,8,7,5,0,12,0,10,8,7,0,5,3,5,0,0,0,1,3,5,0]},field:{bpm:120,wave:"square",notes:[12,16,19,16,14,12,9,0,7,9,12,14,16,0,14,12,12,16,19,21,19,16,14,0,12,14,16,14,12,0,0,0]},boss:{bpm:150,wave:"sawtooth",notes:[0,3,0,6,0,3,8,7,0,3,0,6,0,10,8,7,0,3,0,6,0,3,11,10,8,7,6,3,0,0,3,0]},calm:{bpm:72,wave:"sine",notes:[12,0,16,0,19,0,16,0,17,0,21,0,19,16,12,0,14,0,17,0,21,0,19,17,16,0,12,0,7,0,0,0]}};function Be(e){K&&(clearInterval(K),K=null);var t=it[e];if(!(!t||!R)){var a=60/t.bpm/2,l=0,r=R.currentTime+.1;K=setInterval(function(){for(;r<R.currentTime+.3;){var i=t.notes[l%t.notes.length];i&&w(220*Math.pow(2,i/12),a*1.6,t.wave,.22,r,ee),l%4===0&&w(110*Math.pow(2,(t.notes[(l+2)%t.notes.length]||5)%12/12)/2,a*3.5,"triangle",.18,r,ee),r+=a,l++}},60)}}c.music=function(e){if(Me=e||null,!e){K&&clearInterval(K),K=null;return}R&&Be(e)};var Y={},nt=0;c.save=function(e,t){var a=JSON.stringify(t===void 0?null:t);if(a.length>2e4)return!1;he({type:"save",key:String(e),val:a});try{localStorage.setItem("game."+e,a)}catch(l){}return!0},c.load=function(e,t){var a=++nt;Y[a]=t,he({type:"load",key:String(e),id:a}),setTimeout(function(){if(Y[a]){var l=null;try{l=JSON.parse(localStorage.getItem("game."+e))}catch(r){}delete Y[a],t(l)}},400)},window.addEventListener("message",function(e){var t=e.data;if(!(e.source!==parent||!t||t.__cq!==1||t.type!=="loadResult"||!Y[t.id])){var a=Y[t.id];delete Y[t.id];var l=null;try{l=t.val?JSON.parse(t.val):null}catch(r){}a(l)}});function v(e,t,a){e.fillStyle=a,e.beginPath(),e.moveTo(t[0],t[1]);for(var l=2;l<t.length;l+=2)e.lineTo(t[l],t[l+1]);e.closePath(),e.fill()}function u(e,t,a,l,r){e.fillStyle=r,e.beginPath(),e.arc(t,a,l,0,Math.PI*2),e.fill()}function S(e,t,a,l,r,i){e.fillStyle=i,e.beginPath(),e.ellipse(t,a,l,r,0,0,Math.PI*2),e.fill()}function T(e,t,a,l,r){var i=e.createLinearGradient(0,t,0,a);return i.addColorStop(0,l),i.addColorStop(1,r),i}function b(e,t,a){var l=Math.imul((e|0)+101,374761393)^Math.imul((t|0)+37,668265263)^Math.imul((a|0)+7,1274126177);return l=Math.imul(l^l>>>13,1274126177),l^=l>>>16,(l>>>0)/4294967296}function te(e,t,a,l,r,i){e.beginPath(),e.moveTo(t+i,a),e.lineTo(t+l-i,a),e.quadraticCurveTo(t+l,a,t+l,a+i),e.lineTo(t+l,a+r-i),e.quadraticCurveTo(t+l,a+r,t+l-i,a+r),e.lineTo(t+i,a+r),e.quadraticCurveTo(t,a+r,t,a+r-i),e.lineTo(t,a+i),e.quadraticCurveTo(t,a,t+i,a),e.closePath()}function He(e,t,a,l,r,i,d){for(var o=r,s=i,f=[o,s],h=0;h<4;h++)o+=(b(t,a,l+h)-.3)*d,s+=(b(a,t,l+h)-.5)*d,f.push(o,s);e.lineCap="round",e.lineJoin="round";for(var y=0;y<2;y++){e.strokeStyle=y?"rgba(20,16,10,.55)":"rgba(255,240,210,.14)",e.lineWidth=y?.8:.7,e.beginPath(),e.moveTo(f[0]+(y?0:.6),f[1]+(y?0:.6));for(var p=2;p<f.length;p+=2)e.lineTo(f[p]+(y?0:.6),f[p+1]+(y?0:.6));e.stroke()}}function Je(e,t,a,l,r,i,d){for(var o=0;o<d;o++){var s=r+(b(t,a,l+o)-.5)*10,f=i+(b(a,t,l+o)-.5)*3,h=1.2+b(t,a,l+9+o)*2.2;S(e,s,f,h*1.3,h,"rgba(62,98,38,.6)"),S(e,s-.4,f-.5,h*.7,h*.45,"rgba(140,172,72,.45)")}}function Re(e,t,a,l,r,i,d){e.fillStyle=d,e.beginPath(),e.moveTo(t-l,a),e.quadraticCurveTo(t-l*1.15,a-r*.55,t+i,a-r),e.quadraticCurveTo(t+l*1.15,a-r*.55,t+l,a),e.quadraticCurveTo(t,a+l*.5,t-l,a),e.closePath(),e.fill()}var Te={wall:1,floor:1,grass:1,platform:1},Ce={},ke={},Ae=0,ft={link:1,darklink:1,chest:1,chest_open:1,cucco:1,ganondorf:1},ot={link:1,darklink:1,saria:1,zelda:1,bomb:1,chest:1,octorok:1,cucco:1,ganondorf:1,torch:1};function ct(e,t,a,l){var r=Math.max(1,Math.round(a*k)),i=Math.max(1,Math.round(l*k)),d=e+"|"+(t.r||0)+"|"+(t.c||0)+"|"+(t.edge?1:0)+(t.top===!1?0:1)+"|"+r+"x"+i,o=ke[d];if(!o){Ae>900&&(ke={},Ae=0),o=document.createElement("canvas"),o.width=r,o.height=i;var s=o.getContext("2d");s.scale(r/32,i/32),C[e](s,t),ke[d]=o,Ae++}return o}function Ve(e,t,a){var l=t.walk?Math.sin(c.time*14)*1.2:0;S(e,16,30,9,2.5,"rgba(0,0,0,.3)"),e.translate(0,l),v(e,[11,26,14,26,14,30,10,30],a.boot),v(e,[18,26,21,26,22,30,18,30],a.boot),v(e,[9,15,23,15,25,27,7,27],T(e,15,27,a.tunic,a.tunic2)),e.fillStyle="#6b3f1d",e.fillRect(8.5,21,15,2.2),u(e,16,11,6.3,a.skin),v(e,[9,9,23,9,24,6,16,1,8,6],a.tunic),v(e,[22,7,29,14,27,15,21,10],a.tunic2),v(e,[9.5,9.5,13,8.5,12,12,9.5,13],a.hair),v(e,[22.5,9.5,19,8.5,20,12,22.5,13],a.hair),u(e,13.6,12,1.1,a.eye),u(e,18.4,12,1.1,a.eye),v(e,[9.3,11,6,9.5,9.5,13],a.skin),v(e,[22.7,11,26,9.5,22.5,13],a.skin),t.shield!==!1&&(v(e,[3,16,9,16,9,24,6,27,3,24],a.shield),e.fillStyle=a.shield2,e.fillRect(5.2,18,1.6,6)),t.attack&&(e.fillStyle="#dfe9f5",e.fillRect(24,12,2.5,14),e.fillStyle="#7a4b1f",e.fillRect(22.5,24,5.5,2))}var C={_missing:function(e){u(e,16,16,12,"#c084fc"),u(e,12,13,2,"#fff"),u(e,20,13,2,"#fff")},link:function(e,t){Ve(e,t,{tunic:"#2f9e44",tunic2:"#1f6f30",skin:"#f6c9a0",hair:"#f2c94c",eye:"#1d4ed8",boot:"#6b3f1d",shield:"#3b6fb6",shield2:"#c9d6e8"})},darklink:function(e,t){Ve(e,t,{tunic:"#2a2a3a",tunic2:"#111118",skin:"#6c6c80",hair:"#1c1c28",eye:"#ff3b3b",boot:"#111",shield:"#222",shield2:"#555"})},navi:function(e){var t=Math.sin(c.time*30)*3,a=e.createRadialGradient(16,16,1,16,16,15);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.35,"rgba(140,200,255,.9)"),a.addColorStop(1,"rgba(80,150,255,0)"),e.fillStyle=a,e.fillRect(0,0,32,32),e.globalAlpha=.8,S(e,9,12+t*.3,6,3+Math.abs(t)*.5,"#e6f4ff"),S(e,23,12+t*.3,6,3+Math.abs(t)*.5,"#e6f4ff"),e.globalAlpha=1,u(e,16,16,4,"#ffffff")},rupee:function(e,t){var a={green:["#7cf29a","#1f9d4a"],blue:["#8ec5ff","#1f5fd1"],red:["#ff9a9a","#c81e1e"],gold:["#ffe58a","#c99a06"],purple:["#e0b0ff","#7e22ce"]},l=a[t.color||"green"]||a.green,r=1+Math.sin(c.time*4+(t.c||0))*.04;e.translate(16,16),e.scale(r,1),e.translate(-16,-16),v(e,[16,3,24,10,24,22,16,29,8,22,8,10],T(e,3,29,l[0],l[1])),v(e,[16,7,20,11,20,21,16,25,12,21,12,11],"rgba(255,255,255,.35)"),v(e,[16,3,24,10,20,11,16,7],"rgba(255,255,255,.5)")},heart:function(e,t){var a=t.empty?"#5b2a35":"#ff3b5c";u(e,11,12,6.5,a),u(e,21,12,6.5,a),v(e,[4.8,14,27.2,14,16,27],a),t.empty||u(e,9.5,10,2,"rgba(255,255,255,.6)")},chest:function(e,t){S(e,16,29,13,2.5,"rgba(0,0,0,.3)"),e.fillStyle=T(e,12,28,"#9a5b2a","#5e3414"),e.fillRect(4,13,24,15),e.fillStyle=t.open?"#3b1f0b":T(e,5,13,"#b8743b","#7a4519"),e.fillRect(4,t.open?9:6,24,t.open?4:8),e.fillStyle="#e8b931",e.fillRect(4,12,24,2),e.fillRect(14,11,4,7),e.fillRect(4,13,2,15),e.fillRect(26,13,2,15),t.open&&(e.globalAlpha=.6,v(e,[8,12,24,12,30,-4,2,-4],"#fff6b0"),e.globalAlpha=1)},keese:function(e){var t=Math.sin(c.time*18)*5;v(e,[16,15,4,9+t,1,16+t,8,15,6,20],"#3b2457"),v(e,[16,15,28,9+t,31,16+t,24,15,26,20],"#3b2457"),u(e,16,16,6,"#26173a"),u(e,13.5,15,1.6,"#ff4040"),u(e,18.5,15,1.6,"#ff4040")},octorok:function(e){S(e,16,29,10,2.5,"rgba(0,0,0,.3)"),u(e,16,17,10,"#e05d7a"),u(e,16,15,7,"#f08aa0"),e.fillStyle="#b8355a",e.fillRect(13,24,6,4),u(e,12,15,2.6,"#fff"),u(e,20,15,2.6,"#fff"),u(e,12.5,15.4,1.2,"#222"),u(e,20.5,15.4,1.2,"#222"),S(e,16,21,3,2.4,"#7a1f3a")},skulltula:function(e){e.strokeStyle="#3b2b1b",e.lineWidth=2;for(var t=0;t<4;t++)e.beginPath(),e.moveTo(16,17),e.lineTo(3+t*2,8+t*6),e.stroke(),e.beginPath(),e.moveTo(16,17),e.lineTo(29-t*2,8+t*6),e.stroke();u(e,16,17,9,"#5c4326"),u(e,16,16,5,"#efe6d0"),u(e,14,15,1.3,"#222"),u(e,18,15,1.3,"#222")},tektite:function(e){e.strokeStyle="#1e3a8a",e.lineWidth=2.5,e.beginPath(),e.moveTo(10,18),e.lineTo(3,29),e.moveTo(22,18),e.lineTo(29,29),e.moveTo(12,20),e.lineTo(9,30),e.moveTo(20,20),e.lineTo(23,30),e.stroke(),u(e,16,16,9,"#3b82f6"),u(e,16,15,4.5,"#fbbf24"),u(e,16,15,2,"#111")},wall:function(e,t){var a=t.r||0,l=t.c||0,r=!!t.edge;e.save(),e.beginPath(),e.rect(0,0,32,32),e.clip(),e.fillStyle="#221f19",e.fillRect(0,0,32,32);for(var i=0;i<4;i++)for(var d=r&&i>=2,o=i*8,s=(a*4+i)%2*8,f=-1;f<2;f++){var h=s+f*16,y=b(a*4+i,l*3+f+1,3);if(!(h<=-16)){var p=(d?26:39)+y*11,A=34+b(a*4+i,l*3+f,20)*18;e.fillStyle="hsl("+A.toFixed(1)+","+(9+y*7).toFixed(1)+"%,"+p.toFixed(1)+"%)",te(e,h+.6,o+.6,14.8,6.8,1.4),e.fill(),e.fillStyle=d?"rgba(255,244,220,.08)":"rgba(255,244,220,.2)",e.fillRect(h+1.4,o+.9,13.2,1.2),e.fillStyle="rgba(0,0,0,.26)",e.fillRect(h+1.4,o+5.6,13.2,1.4),e.fillStyle="rgba(0,0,0,.14)",e.fillRect(h+13.4,o+1.2,1.4,5.6),e.fillStyle="rgba(255,244,220,.07)",e.fillRect(h+.9,o+1.2,1.2,5.4),y>.66&&(u(e,h+4+y*6,o+3.6,.55,"rgba(0,0,0,.28)"),u(e,h+10-y*3,o+4.2,.45,"rgba(255,240,210,.22)"))}}if(r)e.fillStyle=T(e,16,32,"rgba(0,0,0,.1)","rgba(0,0,0,.52)"),e.fillRect(0,16,32,16),e.fillStyle="rgba(255,236,196,.32)",e.fillRect(0,15,32,1.3),e.fillStyle="rgba(0,0,0,.38)",e.fillRect(0,16.3,32,1.7);else{var G=e.createLinearGradient(0,0,32,32);G.addColorStop(0,"rgba(255,250,235,.08)"),G.addColorStop(1,"rgba(0,0,0,.14)"),e.fillStyle=G,e.fillRect(0,0,32,32)}b(a,l,9)<.38&&Je(e,a,l,40,6+b(a,l,41)*20,r?16.5:30,3),b(a,l,11)<.22&&He(e,a,l,60,4+b(a,l,61)*20,2+b(a,l,62)*(r?8:20),5),e.restore()},floor:function(e,t){var a=t.r||0,l=t.c||0,r=b(a,l,1),i=70+b(a,l,2)*26,d=b(a,l,3);e.save(),e.beginPath(),e.rect(0,0,32,32),e.clip(),e.fillStyle="#1a1d16",e.fillRect(0,0,32,32);for(var o=d<.2?[[0,0,16,32],[16,0,16,32]]:d<.4?[[0,0,32,16],[0,16,32,16]]:[[0,0,32,32]],s=0;s<o.length;s++){var f=o[s],h=27+r*6+(b(a,l,4+s)-.5)*5,y=e.createLinearGradient(f[0],f[1],f[0]+f[2],f[1]+f[3]);y.addColorStop(0,"hsl("+i.toFixed(1)+",14%,"+(h+4).toFixed(1)+"%)"),y.addColorStop(1,"hsl("+i.toFixed(1)+",11%,"+(h-3).toFixed(1)+"%)"),e.fillStyle=y,te(e,f[0]+.8,f[1]+.8,f[2]-1.6,f[3]-1.6,3),e.fill(),e.fillStyle="rgba(255,242,215,.09)",e.fillRect(f[0]+2.2,f[1]+1.3,f[2]-4.4,.9),e.fillRect(f[0]+1.3,f[1]+2.2,.9,f[3]-4.4),e.fillStyle="rgba(0,0,0,.2)",e.fillRect(f[0]+2.2,f[1]+f[3]-2.2,f[2]-4.4,.9),e.fillRect(f[0]+f[2]-2.2,f[1]+2.2,.9,f[3]-4.4)}S(e,8+r*16,8+b(a,l,7)*16,8,5.5,"rgba(0,0,0,.07)"),S(e,24-r*14,22-b(a,l,8)*12,6,4,"rgba(255,240,210,.035)");for(var p=0;p<9;p++)u(e,2+b(a,l,50+p)*28,2+b(l,a,50+p)*28,.35+b(a,l,70+p)*.6,b(a,l,30+p)>.5?"rgba(255,240,210,.09)":"rgba(0,0,0,.16)");b(a,l,5)<.18&&He(e,a,l,90,6+b(a,l,91)*18,6+b(a,l,92)*18,5),b(a,l,6)<.22&&Je(e,a,l,100,b(a,l,101)<.5?2:30,b(a,l,102)<.5?1.5:30.5,2),e.restore()},grass:function(e,t){e.fillStyle=((t.r||0)+(t.c||0))%2?"#3f8f3a":"#47993f",e.fillRect(0,0,32,32),e.fillStyle="rgba(255,255,255,.08)",e.fillRect(6,8,2,5),e.fillRect(20,18,2,5)},bush:function(e){u(e,10,18,8,"#2f7d32"),u(e,22,18,8,"#2f7d32"),u(e,16,12,9,"#3fa344"),u(e,13,10,3,"rgba(255,255,255,.2)")},tree:function(e){e.fillStyle="#6b4423",e.fillRect(13,18,6,13),u(e,16,12,11,"#2e7d32"),u(e,10,15,7,"#388e3c"),u(e,22,15,7,"#388e3c"),u(e,13,8,4,"rgba(255,255,255,.15)")},torch:function(e,t){var a=(t.c||0)*1.7+(t.r||0)*2.3+(t.phase||0),l=c.time,r=Math.sin(l*17+a)*.5+Math.sin(l*9.3+a*2)*.5,i=Math.sin(l*6+a)*1.6;S(e,16,30.4,9.5,2.4,"rgba(0,0,0,.42)"),v(e,[10.5,30,21.5,30,19.5,18,12.5,18],T(e,18,30,"#8f8676","#463f35")),v(e,[12.5,18,14.5,18,13,30,10.5,30],"rgba(255,240,210,.16)"),v(e,[19.5,18,21.5,30,19,30,18,18],"rgba(0,0,0,.22)"),e.fillStyle=T(e,16,19.5,"#9a9080","#5a5246"),e.fillRect(9,16,14,3.4),e.fillStyle=T(e,27.5,30,"#857c6c","#4a443a"),e.fillRect(9.5,27.5,13,2.6),v(e,[6.5,11.5,25.5,11.5,22,17,10,17],T(e,11.5,17,"#5a4636","#1d1611")),e.fillStyle="#8a6a48",e.fillRect(6.5,11,19,1.3),e.save(),e.globalCompositeOperation="lighter";var d=e.createRadialGradient(16,6,1,16,6,17);d.addColorStop(0,"rgba(255,190,90,"+(.5+r*.08)+")"),d.addColorStop(1,"rgba(255,110,20,0)"),e.fillStyle=d,e.fillRect(-1,-11,34,34),e.restore();var o=14+r*2.2;Re(e,16,11.5,6.5,o,i,"#d8401a"),Re(e,16,11.5,4.8,o*.78,i*.8,"#ff8a1f"),Re(e,16,11.5,2.8,o*.48,i*.5,"#ffe9a6"),u(e,16+i*1.6,11.5-o-2-(l*9+a)%4,.6,"rgba(255,210,120,.8)")},door:function(e,t){if(e.fillStyle=T(e,0,32,"#8d8473","#4f4a40"),e.fillRect(0,0,32,32),e.fillStyle="rgba(255,244,220,.18)",e.fillRect(0,0,32,1.5),e.fillRect(0,0,1.5,32),e.fillStyle="rgba(0,0,0,.3)",e.fillRect(30.5,0,1.5,32),e.beginPath(),e.arc(16,15,11.5,Math.PI,0),e.lineTo(27.5,32),e.lineTo(4.5,32),e.closePath(),e.fillStyle="#2d2922",e.fill(),e.beginPath(),e.arc(16,15,10,Math.PI,0),e.lineTo(26,32),e.lineTo(6,32),e.closePath(),t.locked)e.fillStyle=T(e,5,32,"#a06c38","#5e3c1a"),e.fill(),e.fillStyle="rgba(0,0,0,.3)",e.fillRect(11,6,1,26),e.fillRect(16,5,1,27),e.fillRect(21,6,1,26),e.fillStyle="#3a3a40",e.fillRect(6,12,20,2),e.fillRect(6,24,20,2),u(e,16,19,3.4,"#e8b931"),e.fillStyle="#5b4a12",e.fillRect(15.2,18.5,1.6,4);else{var a=e.createLinearGradient(0,5,0,32);a.addColorStop(0,"#04060a"),a.addColorStop(.7,"#0b1622"),a.addColorStop(1,"#1d3a52"),e.fillStyle=a,e.fill(),e.fillStyle="rgba(140,210,255,.18)",e.fillRect(7,28,18,4)}e.strokeStyle="rgba(0,0,0,.35)",e.lineWidth=.8;for(var l=1;l<6;l++){var r=Math.PI+l*Math.PI/6;e.beginPath(),e.moveTo(16+Math.cos(r)*10,15+Math.sin(r)*10),e.lineTo(16+Math.cos(r)*14.5,15+Math.sin(r)*14.5),e.stroke()}v(e,[13,.5,19,.5,18,5,14,5],"#a99e88"),e.fillStyle="rgba(0,0,0,.25)",e.fillRect(14,4,4,1)},key:function(e){u(e,11,16,6,"#e8b931"),u(e,11,16,2.5,"#5b4a12"),e.fillStyle="#e8b931",e.fillRect(16,14.5,12,3),e.fillRect(24,17,2.5,5),e.fillRect(20,17,2.5,4)},lava:function(e,t){e.fillStyle="#c2410c",e.fillRect(0,0,32,32);var a=c.time*2+(t.c||0);u(e,8+Math.sin(a)*3,10,4,"#fb923c"),u(e,22,22+Math.cos(a)*3,5,"#fdba74")},water:function(e,t){e.fillStyle="#1e5fa8",e.fillRect(0,0,32,32),e.fillStyle="rgba(255,255,255,.25)";var a=c.time*3+(t.c||0);e.fillRect(4+Math.sin(a)*3,9,10,2),e.fillRect(16+Math.cos(a)*3,21,10,2)},fairy:function(e){C.navi(e,{})},star:function(e){v(e,[16,2,20,12,30,12,22,18,25,29,16,22,7,29,10,18,2,12,12,12],"#ffe066")},light:function(e){var t=e.createRadialGradient(16,16,1,16,16,14);t.addColorStop(0,"#fff"),t.addColorStop(.4,"#9be7ff"),t.addColorStop(1,"rgba(80,180,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32)},fireball:function(e){var t=e.createRadialGradient(16,16,1,16,16,14);t.addColorStop(0,"#fff7c2"),t.addColorStop(.4,"#ff8a1f"),t.addColorStop(1,"rgba(255,60,0,0)"),e.fillStyle=t,e.fillRect(0,0,32,32)},platform:function(e,t){var a=t.r||0,l=t.c||0;e.save(),e.beginPath(),e.rect(0,-4,32,36),e.clip(),e.fillStyle=T(e,0,32,"#8d5c30","#4a2d16"),e.fillRect(0,0,32,32),e.fillStyle="rgba(0,0,0,.14)",e.fillRect(0,17+b(a,l,1)*7,32,1.2);for(var r=0;r<4;r++){var i=3+b(a,l,10+r)*26,d=(t.top===!1?3:12)+b(l,a,10+r)*16,o=1.2+b(a,l,20+r)*1.8;S(e,i,d,o*1.3,o,"rgba(58,38,22,.7)"),S(e,i-.4,d-.5,o*.7,o*.4,"rgba(255,220,170,.16)")}if(t.top!==!1){e.fillStyle="rgba(0,0,0,.22)",e.fillRect(0,8,32,3),e.fillStyle=T(e,0,9,"#86d452","#3d8c2a"),e.beginPath(),e.moveTo(0,0),e.lineTo(32,0),e.lineTo(32,7.5);for(var s=32;s>=0;s-=4)e.lineTo(s,7.5+b(l,s,3)*2.5);e.closePath(),e.fill(),e.fillStyle="#b4ec78",e.fillRect(0,0,32,1.6),e.fillStyle="#5fb33a";for(var f=0;f<7;f++){var h=1+f*4.6+b(a,l,30+f)*2;v(e,[h,1,h+1.2,-2.5-b(l,a,40+f)*1.5,h+2.4,1],"#6cc23f")}}e.restore()},cucco:function(e){S(e,16,29,8,2,"rgba(0,0,0,.25)"),S(e,15,19,9,7,"#fafafa"),u(e,22,12,5,"#fafafa"),v(e,[26,12,30,13,26,14],"#f59e0b"),u(e,21,7,2.2,"#ef4444"),u(e,23,11,1,"#111"),e.fillStyle="#f59e0b",e.fillRect(12,25,1.5,4),e.fillRect(17,25,1.5,4)},ganondorf:function(e){S(e,16,30,10,2.5,"rgba(0,0,0,.35)"),v(e,[5,30,8,12,24,12,27,30],"#3b1d2e"),v(e,[9,13,23,13,24,27,8,27],"#5b4a3a"),u(e,16,9,6.5,"#7a5a3a"),v(e,[9,7,16,1,23,7,22,9,10,9],"#c0392b"),u(e,13.6,10,1.2,"#ffd700"),u(e,18.4,10,1.2,"#ffd700"),u(e,16,19,2.2,"#e8b931")},gohma:function(e){S(e,16,18,13,9,"#4d5d1f"),u(e,16,14,6,"#ffef5a"),u(e,16,14,2.5,"#c81e1e"),e.strokeStyle="#2f3a12",e.lineWidth=2;for(var t=0;t<3;t++)e.beginPath(),e.moveTo(8,20),e.lineTo(1,22+t*4),e.moveTo(24,20),e.lineTo(31,22+t*4),e.stroke()},gem0:function(e,t){C.rupee(e,{color:"green",c:t.c})},gem1:function(e,t){C.rupee(e,{color:"blue",c:t.c})},gem2:function(e,t){C.rupee(e,{color:"red",c:t.c})},gem3:function(e,t){C.rupee(e,{color:"gold",c:t.c})},gem4:function(e,t){C.rupee(e,{color:"purple",c:t.c})},gem5:function(e){C.heart(e,{})},cloud:function(e){e.globalAlpha=.85,u(e,10,18,7,"#fff"),u(e,18,14,9,"#fff"),u(e,25,19,6,"#fff"),e.globalAlpha=1},saria:function(e,t){var a=t.walk?Math.sin(c.time*14)*1.2:0;S(e,16,30,9,2.5,"rgba(0,0,0,.3)"),e.translate(0,a),v(e,[11,26,14,26,14,30,10,30],"#5a3a1a"),v(e,[18,26,21,26,22,30,18,30],"#5a3a1a"),v(e,[9,15,23,15,25,27,7,27],T(e,15,27,"#4cbf5a","#23803a")),e.fillStyle="#c98a3a",e.fillRect(8.5,21,15,2),u(e,16,11.5,6.3,"#f6cfa6"),v(e,[8.6,13.5,8.8,7,12,3.6,16,2.8,20,3.6,23.2,7,23.4,13.5,21.4,10.4,18.6,8.2,13.4,8.2,10.6,10.4],"#3ccf6e"),v(e,[10,6.6,22,6.6,21.6,8.2,10.4,8.2],"#ff8a3d"),v(e,[12.5,4.4,16,3.4,19,4.4,16,5],"rgba(255,255,255,.35)"),u(e,13.6,12.3,1.1,"#2a7a3a"),u(e,18.4,12.3,1.1,"#2a7a3a"),v(e,[9.3,11.5,6,10,9.5,13.5],"#f6cfa6"),v(e,[22.7,11.5,26,10,22.5,13.5],"#f6cfa6"),S(e,16,15,1.4,.7,"#d0605a"),t.attack&&(e.fillStyle="#c98a3a",e.fillRect(24,13,2.2,10),u(e,25.1,12.5,2.4,"#9be7ff"))},zelda:function(e,t){var a=t.walk?Math.sin(c.time*14)*1:0;S(e,16,30,10,2.5,"rgba(0,0,0,.3)"),e.translate(0,a),v(e,[10.5,16,21.5,16,27,30,5,30],T(e,16,30,"#fbf6ff","#d8c8e8")),v(e,[12.5,16,19.5,16,22,30,10,30],T(e,16,30,"#f59cc2","#c2507f")),v(e,[13.5,21,18.5,21,17.4,29,14.6,29],"#7b3fae"),v(e,[16,22.6,17.4,25,14.6,25],"#ffd84a"),e.fillStyle="#e8b931",e.fillRect(11.3,19.6,9.4,1.6),u(e,10.4,17,2.7,"#fff"),u(e,21.6,17,2.7,"#fff"),v(e,[9,19,9.4,9,12,5,16,3.6,20,5,22.6,9,23,19,20.6,15,20.4,9.6,11.6,9.6,11.4,15],"#f2c94c"),u(e,16,11.2,5.8,"#f8d6b4"),v(e,[11,9.6,12.4,6.2,16,5,19.6,6.2,21,9.6,16,7.6],"#f2c94c"),v(e,[12,6.2,16,4,20,6.2,16,5.4],"#ffd84a"),u(e,16,4.9,1.1,"#ff4d6d"),u(e,13.9,11.8,1,"#2563eb"),u(e,18.1,11.8,1,"#2563eb"),v(e,[10.6,11,7.4,9.4,10.6,13],"#f8d6b4"),v(e,[21.4,11,24.6,9.4,21.4,13],"#f8d6b4"),S(e,16,14.6,1.3,.6,"#d0605a"),t.attack&&(u(e,26,14,3.2,"rgba(155,231,255,.6)"),u(e,26,14,1.6,"#fff"))},bomb:function(e){S(e,16,30,9,2.2,"rgba(0,0,0,.3)");var t=e.createRadialGradient(12,14,1,16,18,12);t.addColorStop(0,"#5a7ad8"),t.addColorStop(1,"#13204a"),u(e,16,18,11,t),e.fillStyle="#9aa4b8",e.fillRect(13,5,6,3.4),e.strokeStyle="#d8c39a",e.lineWidth=1.4,e.beginPath(),e.moveTo(16,5),e.quadraticCurveTo(18,1,22,2),e.stroke();var a=1.6+Math.sin(c.time*30)*.6;u(e,22.5,2,a+1,"rgba(255,140,40,.7)"),u(e,22.5,2,a*.6,"#fff4b0"),S(e,11.5,13,3,2,"rgba(255,255,255,.35)")},rock:function(e){S(e,16,28,8,2,"rgba(0,0,0,.25)"),v(e,[7,18,10,9,18,6,25,10,26,19,20,25,11,25],T(e,6,25,"#b9b2a6","#5f584e")),v(e,[10,11,17,8,15,12,11,14],"rgba(255,255,255,.3)")},flag:function(e){e.fillStyle="#d9d2c0",e.fillRect(7,2,2.4,28);var t=Math.sin(c.time*6)*1.5;v(e,[9.4,3,27,6+t,26,10+t,27,14+t,9.4,15],"#2f9e44"),v(e,[14,6.5,18,6.5,16,10.5],"#ffd84a"),S(e,8.2,30,5,1.6,"rgba(0,0,0,.3)")},sign:function(e){e.fillStyle="#6b4423",e.fillRect(14,16,4,14),e.fillStyle="#a0703c",e.fillRect(4,6,24,12),e.fillStyle="#5b3a1a",e.fillRect(8,10,16,1.5),e.fillRect(8,13,12,1.5)}};c.sprites=C;for(var Qe in Te)Ce[Qe]=C[Qe];c.hasArt=function(e){var t=z(e);return!!(t||C[e])}})();';var Oo={link:"Link",navi:"Navi",saria:"Saria",zelda:"Zelda",cucco:"Cucco",darklink:"Dark Link"},Et={keese:["Keese","Keese"],octorok:["Octorok","Octoroks"],skulltula:["Skulltula","Skulltulas"],tektite:["Tektite","Tektites"],fireballs:["Fireball","Fireballs"],lava:["Lava","Lava"],walls:["Stone block","Stone blocks"],ganondorf:["Ganondorf","Ganondorf"],gohma:["Gohma","Gohma"],darklink:["Dark Link","Dark Link"]},Nc={fireballs:"fireball",walls:"wall"},ps=["ganondorf","gohma","darklink"],ha={rupee:["rupee","rupees"],heart:["heart","hearts"],key:["key","keys"],star:["star","stars"]},uo=["forest","temple","fire","water","night","sky"],gn={forest:"the forest",temple:"the temple",fire:"the Fire Temple",water:"the Water Temple",night:"the night",sky:"the sky"},hs=["field","temple","boss","calm"],Gc=["score","powerup","levels","timer","sparkles"],yn={forest:"field",temple:"temple",fire:"boss",water:"calm",night:"calm",sky:"field"},Ct=(e,t,o)=>t.includes(e)?e:o,qo=(e,t,o,a)=>{let n=Number(e);return Number.isFinite(n)?Math.max(t,Math.min(o,Math.round(n*100)/100)):a},ua=(e,t)=>String(e??"").replace(/[\u0000-\u001f<>`$\\{}]/g,"").replace(/\s+/g," ").trim().slice(0,t),_c=e=>e.charAt(0).toUpperCase()+e.slice(1),Fc=e=>JSON.parse(JSON.stringify(e||{}));function da(e){return e&&typeof e=="object"?e.id:e}function wn(e){e=e&&typeof e=="object"?e:{};let t=e.hero||{},o=e.goal||{},a=e.challenge||{},n=e.lose||{},i=e.world||{},r=Ct(da(t),Object.keys(Oo),"link"),c=(Array.isArray(e.extras)?e.extras:[]).filter(l=>Gc.includes(l)).filter((l,h,u)=>u.indexOf(l)===h).slice(0,2),d=Ct(da(i),uo,"forest");return{v:1,idea:ua(e.idea,200),ideaCard:Ct(e.ideaCard,["collect","lava","maze","boss","space","catch"],""),hero:{id:r,name:ua(t.name,18)||Oo[r],own:ua(t.own,40)},goal:{id:Ct(da(o),["collect","reach","survive","boss","catch","score"],"collect"),count:qo(o.count,1,60,10),item:Ct(o.item,Object.keys(ha),"rupee")},challenge:{id:Ct(da(a),Object.keys(Et),"keese"),count:qo(a.count,1,8,3)},lose:{id:Ct(da(n),["hearts","time","onehit"],"hearts"),hearts:qo(n.hearts,1,10,3),seconds:qo(n.seconds,10,300,60)},controls:Ct(e.controls,["arrows","jump","mouse","shoot"],"arrows"),world:{id:d,music:Ct(i.music,hs,yn[d])},extras:c,speed:qo(e.speed,.5,2.5,1),enemySpeed:qo(e.enemySpeed,.5,2.5,1),title:ua(e.title,32)}}var Hc=[[/shoot|space|laser|blast|arrow/,"shooter"],[/jump|platform|lava|run/,"platformer"],[/maze|escape|labyrinth/,"arena"],[/boss|fight|battle|ganon/,"arena"],[/catch|fall|drop/,"catcher"],[/dodge|avoid|survive/,"dodge"]];function ho(e){let t=wn(e),a={collect:"collect",lava:"platformer",maze:"arena",boss:"arena",space:"shooter",catch:"catcher"}[t.ideaCard];if(!a){let n=t.idea.toLowerCase();for(let[i,r]of Hc)if(i.test(n)){a=r;break}}return a||(a={boss:"arena",catch:"catcher",survive:"dodge"}[t.goal.id]||"collect"),t.goal.id==="survive"&&(a==="collect"||a==="catcher")&&(a="dodge"),a}function jc(e){if(e.ideaCard==="maze")return"maze";if(e.ideaCard==="boss")return"boss";let t=e.idea.toLowerCase();return/maze|escape|labyrinth/.test(t)?"maze":/boss|fight|battle/.test(t)||e.goal.id==="boss"||ps.includes(e.challenge.id)?"boss":"maze"}function pa(e){let t=wn(e),o=ho(t),a=o==="arena"?jc(t):"",n=t.lose.id;o==="dodge"&&n==="time"&&(n="hearts");let i=0;n==="time"?i=t.lose.seconds:t.extras.includes("timer")&&o!=="dodge"&&(i=t.lose.seconds||60);let r=t.goal.count;o==="dodge"?r=Math.max(5,Math.min(60,r<10?r*3:r)):o==="arena"&&a==="boss"?r=Math.max(3,Math.min(30,r)):r=Math.max(1,Math.min(30,r));let c=o==="platformer"&&t.goal.id==="reach"?"reach":t.goal.id,d=ps.includes(t.challenge.id)?t.challenge.id:"ganondorf";return{d:t,genre:o,mode:a,loseBy:n,timeLimit:i,goal:c,goalCount:r,boss:d,heroName:t.hero.name,enemy:t.challenge.id,enemyArt:Nc[t.challenge.id]||t.challenge.id,enemyName:Et[t.challenge.id][0],enemyPlural:Et[t.challenge.id][1],bossName:Et[d][0],item:t.goal.item,hearts:n==="onehit"?1:t.lose.hearts}}function Ft(e){let t=pa(e),o=t.d;if(o.title)return o.title;let a=t.heroName,n=a+(/s$/i.test(a)?"'":"'s"),i={rupee:"Rupee Rush",heart:"Heart Hunt",key:"Key Quest",star:"Star Dash"}[t.item];return{collect:n+" "+i,dodge:a+" vs the "+t.enemyPlural,platformer:n+" "+(t.enemy==="lava"||o.world.id==="fire"?"Lava Leap":"Big Jump"),shooter:n+" "+(o.world.id==="sky"||o.world.id==="night"?"Star Blaster":"Light Blaster"),catcher:n+" "+_c(ha[t.item][0])+" Catch",arena:t.mode==="boss"?a+" vs "+t.bossName:n+" Maze Escape"}[t.genre].slice(0,32)}function zc(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ds(e){return"'"+String(e).replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/</g,"\\u003c")+"'"}function Yc(e,t){let o=e.d,a=o.extras;return["// MY GAME \u2014 made with Code Quest","// Change the numbers and words below, then press Play to see what happens!","const GAME = {","  title: "+ds(t)+",          // the name of my game","  genre: '"+e.genre+"',              // the kind of game","  mode: '"+(e.mode||"")+"',                 // maze or boss (arena games only)","  hero: '"+o.hero.id+"',                // who I play as","  heroName: "+ds(e.heroName)+",            // my hero's name","  enemy: '"+e.enemy+"',              // who gets in my way","  enemyName: "+ds(e.enemyName)+",","  enemyCount: "+o.challenge.count+",                 // how many enemies","  boss: '"+e.boss+"',            // the big boss","  bossName: "+ds(e.bossName)+",","  goal: '"+e.goal+"',              // what I must do to win","  goalCount: "+e.goalCount+",                 // how many to win (seconds in a survive game)","  item: '"+e.item+"',                // what I collect","  hearts: "+e.hearts+",                     // hearts at the start","  loseBy: '"+e.loseBy+"',             // hearts, time or onehit","  timeLimit: "+e.timeLimit+",                 // seconds on the clock (0 = no clock)","  speed: "+Math.round(140*o.speed)+",                   // how fast my hero runs","  enemySpeed: "+Math.round(60*o.enemySpeed)+",               // how fast the enemies move","  world: '"+o.world.id+"',             // where my game happens","  music: '"+o.world.music+"',              // the song that plays","  extras: { score: "+a.includes("score")+", powerup: "+a.includes("powerup")+", levels: "+a.includes("levels")+", timer: "+(e.timeLimit>0)+", sparkles: "+a.includes("sparkles")+" },   // bonus stuff","  controls: '"+o.controls+"'            // arrows, jump, mouse or shoot","};"].join(`
`)}var Kc=String.raw`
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
  if (typeof DEMO_ON !== 'undefined' && DEMO_ON && bot.shield) return;   // the demo robot is only hurt when it wants to show a hit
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
`,Uc=String.raw`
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
`,mn=String.raw`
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
`,Vc=String.raw`
// ===== COLLECT: grab every GOAL item in the room before the enemies get you =====
const GOAL_TOTAL = GAME.goalCount;                                        // how many to collect
const LEVEL_AT = GAME.extras.levels ? Math.floor(GAME.goalCount / 2) : 0; // level 2 starts when this many are left
`,Zc=String.raw`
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
`,Jc=String.raw`
// ===== DODGE: stay alive while danger flies in! =====
const GOAL_TOTAL = GAME.goalCount;                                        // seconds to survive
const LEVEL_AT = GAME.extras.levels ? Math.floor(GAME.goalCount / 2) : 0; // level 2 (faster!) starts halfway
`,Xc=String.raw`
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
`,$c=String.raw`
// ===== PLATFORMER: run and jump to the end! =====
const GOAL_TOTAL = GAME.goal === 'reach' ? (GAME.extras.levels ? 2 : 1) : GAME.goalCount;   // flags to reach, or items to grab
const LEVEL_AT = GAME.extras.levels ? (GAME.goal === 'reach' ? 1 : Math.floor(GAME.goalCount / 2)) : 0;
`,ed=String.raw`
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
`,td=String.raw`
// ===== SHOOTER: shoot light at the enemies swooping down! =====
const FOE_BOSS = ['ganondorf', 'gohma', 'darklink'].indexOf(GAME.enemy) >= 0;
const KILLS = FOE_BOSS ? 0 : GAME.goalCount;                                           // enemies to beat
const BOSS_HP = FOE_BOSS ? GAME.goalCount : (GAME.extras.levels || GAME.goal === 'boss' ? 8 : 0);   // the big boss wave
const GOAL_TOTAL = KILLS + BOSS_HP;
const LEVEL_AT = FOE_BOSS ? (GAME.extras.levels ? Math.floor(BOSS_HP / 2) : 0) : BOSS_HP;  // the boss comes when only its hits are left
`,od=String.raw`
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
`,ad=String.raw`
// ===== CATCHER: catch what falls, dodge the danger! =====
const GOAL_TOTAL = GAME.goalCount;                                        // how many to catch
const LEVEL_AT = GAME.extras.levels ? Math.floor(GAME.goalCount / 2) : 0; // level 2 (faster!) starts halfway
`,sd=String.raw`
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
`,nd=String.raw`
// ===== ARENA: find the way out of the maze, or beat the boss! =====
const GOAL_TOTAL = GAME.mode === 'boss' ? GAME.goalCount : (GAME.extras.levels ? 2 : 1);   // boss hits, or exits to find
const LEVEL_AT = GAME.extras.levels ? (GAME.mode === 'boss' ? Math.floor(GAME.goalCount / 2) : 1) : 0;
`,id=String.raw`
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
`,rd=String.raw`
// ===== DEMO ROBOT: in a demo, a robot plays the game so you can watch it =====
const DEMO_ON = window.__cqDemo === true;
const bot = { phase: 'wait', t: 0, keys: {}, met: true, meetT: 0, h0: 0, tl0: 0, shield: false, nextStep: 0, lastGoal: 0, lastLeft: 0, poke: 0 };
const BOT_KEYS = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', a: 'Space' };
function botKey(name, down) {           // the robot presses (or lets go of) one key
  if (!!bot.keys[name] === down) return;
  bot.keys[name] = down;
  window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code: BOT_KEYS[name] }));
}
function botHold(want) { for (const n in BOT_KEYS) botKey(n, !!want[n]); }
function botPress() { botKey('a', false); botKey('a', true); }      // a fresh press of the A button (space)
function botToward(tx, ty, dead) {      // which arrows lead to the spot (tx, ty)?
  const c = center(player), w = {};
  dead = dead || 6;
  if (tx < c.x - dead) w.left = true; else if (tx > c.x + dead) w.right = true;
  if (ty !== null && ty !== undefined) { if (ty < c.y - dead) w.up = true; else if (ty > c.y + dead) w.down = true; }
  return w;
}
function botFoe() { return nearest(alive(enemies).filter(function (e) { return e.kind !== 'boss'; }), player); }
function demoTick() {
  const dt = 0.05;
  bot.t += dt;
  if (!player) return;
  if (bot.phase === 'wait') { if (bot.t > 0.8) startWinRun(); return; }
  if (bot.phase === 'win') {
    if (won) { botHold({}); bot.phase = 'cheer'; bot.t = 0; bot.poke = 0; return; }
    if (lost) { botHold({}); bot.phase = 'sad'; bot.t = 0; bot.poke = 0; return; }
    if (!bot.met && bot.t > 1.5) { meetEnemy(dt); return; }       // say hello to an enemy once (it costs a heart)
    bot.shield = true;
    botHold(demoDrive() || {});
    // keep the demo short: if it takes long, the robot takes quicker steps toward the goal
    if (goalLeft !== bot.lastLeft) { bot.lastLeft = goalLeft; bot.lastGoal = bot.t; }
    const budget = 11 - bot.t;
    if (bot.t > 4 && bot.t >= bot.nextStep && (budget < goalLeft * 0.9 || bot.t - bot.lastGoal > 3)) {
      bot.nextStep = bot.t + Q.clamp(budget / Math.max(1, goalLeft), 0.15, 0.6);
      const c0 = center(player);
      Q.particles(c0.x - camX, c0.y, { color: '#e8f6ff', count: 10, speed: 70, life: 0.35 });   // a quick magic dash
      questTools.goal();
      const c1 = center(player);
      Q.particles(c1.x - camX, c1.y, { color: '#e8f6ff', count: 10, speed: 70, life: 0.35 });
    }
    return;
  }
  if (bot.phase === 'cheer') { if (!won) { botKey('a', false); startLoseRun(); } else if (bot.t > 2.2 && bot.t >= bot.poke) { bot.poke = bot.t + 0.3; botPress(); } return; }   // YOU WIN for 2 seconds, then play again
  if (bot.phase === 'lose') {                                       // a short replay of losing
    if (lost) { botHold({}); bot.phase = 'sad'; bot.t = 0; bot.poke = 0; return; }
    const e = botFoe();
    botHold(e ? botToward(e.x + e.w / 2, GAME.genre === 'platformer' || GAME.genre === 'catcher' || GAME.genre === 'shooter' ? null : e.y + e.h / 2) : {});
    if (bot.t > 0.3 && bot.t >= bot.poke) {
      bot.poke = bot.t + 0.45;
      questTools.touchEnemy();
      if (GAME.loseBy === 'time' || GAME.timeLimit > 0) questTools.skip(Math.max(4, timeLeft / 3));
    }
    return;
  }
  if (bot.phase === 'sad') { if (!lost) { botKey('a', false); startWinRun(); } else if (bot.t > 2.2 && bot.t >= bot.poke) { bot.poke = bot.t + 0.3; botPress(); } }
}
function startWinRun() { if (!bot.saidHi) { bot.saidHi = true; say('Watch ' + GAME.heroName + ' play!', 1.6); }
  bot.phase = 'win'; bot.t = 0; bot.met = GAME.loseBy === 'onehit'; bot.meetT = 0; bot.nextStep = 0; bot.lastGoal = 0; bot.lastLeft = goalLeft; bot.shield = true; }
function startLoseRun() { bot.phase = 'lose'; bot.t = 0; bot.poke = 0; bot.shield = false; }
function meetEnemy(dt) {
  if (bot.meetT === 0) { bot.h0 = hearts; bot.tl0 = timeLeft; bot.shield = false; }
  bot.meetT += dt;
  if (hearts < bot.h0 || timeLeft < bot.tl0 - 2) { bot.met = true; bot.shield = true; return; }
  const e = botFoe();
  botHold(e ? botToward(e.x + e.w / 2, GAME.genre === 'platformer' || GAME.genre === 'catcher' || GAME.genre === 'shooter' ? null : e.y + e.h / 2) : {});
  if (bot.meetT > 1.6 && Math.floor(bot.meetT / dt) % 8 === 0) questTools.touchEnemy();   // still far away? jump to it
}
if (DEMO_ON) { window.__cqDemoBot = true; Q.every(0.05, demoTick); }   // (tells other demo robots: this game has its own)
`,ld={collect:String.raw`
function demoDrive() {   // walk to the nearest item
  const it = nearest(items, player);
  return it ? botToward(it.x + it.w / 2, it.y + it.h / 2) : {};
}
`,dodge:String.raw`
function demoDrive() {   // run away from the nearest danger (and stay near the middle)
  const e = nearest(alive(enemies).concat(bullets), player), c = center(player);
  let tx = W / 2, ty = (TOP + H) / 2;
  if (e && Q.dist(e, player) < 140) { const ec = center(e); tx = c.x + (c.x - ec.x); ty = c.y + (c.y - ec.y); }
  return botToward(Q.clamp(tx, 40, W - 40), Q.clamp(ty, TOP + 30, H - 30), 10);
}
`,platformer:String.raw`
function demoDrive() {   // run right, jump over pits and enemies, grab items
  const c = center(player);
  let goRight = true;
  const it = nearest(items, player);
  if (it && it.x + it.w < player.x - 4 && Math.abs(it.x - player.x) < 160) goRight = false;
  const want = goRight ? { right: true } : { left: true };
  const ahead = goRight ? player.x + player.w + 34 : player.x - 34;
  let jump = pits.some(function (p) { return ahead > p.x - 6 && ahead < p.x + p.w + 6; });
  for (const e of enemies) if (!e.dead && !e.still && Math.abs(e.x - (goRight ? player.x + 60 : player.x - 60)) < 34 && e.y + e.h > player.y - 40) jump = true;
  if (it && Math.abs(it.x + it.w / 2 - c.x) < 30 && it.y + it.h < player.y - 6) jump = true;
  if (jump && player.ground) botPress();
  want.a = bot.keys.a && !player.ground;   // hold the jump while in the air
  return want;
}
`,shooter:String.raw`
function demoDrive() {   // slide under the nearest enemy and keep shooting
  const e = boss && !boss.dead ? boss : nearest(alive(enemies), player);
  const want = e ? botToward(e.x + e.w / 2, null, 8) : {};
  want.a = true;
  return want;
}
`,catcher:String.raw`
function demoDrive() {   // stand under the lowest falling item
  let best = null;
  for (const it of items) if (!it.got && (!best || it.y > best.y)) best = it;
  return best ? botToward(best.x + best.w / 2, null, 6) : botToward(W / 2, null, 20);
}
`,arena:String.raw`
function demoDrive() {
  if (!MAZE) {             // walk up to the boss and swing
    const b = center(boss), c = center(player);
    if (Q.dist(player, boss) > 60) return botToward(b.x + (c.x < b.x ? -40 : 40), b.y, 8);
    if (attackCool <= 0) botPress();
    return { a: true };
  }
  // find the way through the maze, square by square (to the key first, then the door)
  const goal = !hasKey && keyItem ? keyItem : door;
  if (!goal) return {};
  const blocked = {};
  for (const w of walls) blocked[Math.round(w.x / TS) + ',' + Math.round((w.y - OY) / TS)] = true;
  const c = center(player), sx = Math.floor(c.x / TS), sy = Math.floor((c.y - OY) / TS);
  const gx = Math.floor((goal.x + goal.w / 2) / TS), gy = Math.floor((goal.y + goal.h / 2 - OY) / TS);
  const from = {}, queue = [[sx, sy]];
  from[sx + ',' + sy] = 'start';
  while (queue.length) {
    const q = queue.shift();
    if (q[0] === gx && q[1] === gy) break;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      const nx = q[0] + d[0], ny = q[1] + d[1], key = nx + ',' + ny;
      if (nx < 0 || ny < 0 || nx > 14 || ny > 8 || blocked[key] || from[key]) return;
      from[key] = q[0] + ',' + q[1]; queue.push([nx, ny]);
    });
  }
  let step = gx + ',' + gy;
  if (!from[step]) return {};
  while (from[step] !== 'start' && from[step] !== sx + ',' + sy) step = from[step];
  const p = step.split(',');
  return botToward(Number(p[0]) * TS + TS / 2, OY + Number(p[1]) * TS + TS / 2, 3);
}
`},bn=String.raw`(function () {
  // DEMO ROBOT for any Code Quest game: uses only window.quest and window.questTools, plus pretend arrow keys.
  if (window.__cqDemo !== true || window.__cqDemoBot) return;
  window.__cqDemoBot = true; window.__cqDemoBotKind = 'generic';
  var KEYS = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'], held = null, phase = 'wait', t = 0, step = 0, met = false, nextGoal = 1.2, h0 = null, last = 0, noMeet = false;
  function q() { return window.quest || {}; }
  function tools() { return window.questTools || {}; }
  function send(type, code) { try { window.dispatchEvent(new KeyboardEvent(type, { code: code, key: code === 'Space' ? ' ' : code, bubbles: true })); } catch (e) {} }
  function hold(code) { if (held === code) return; if (held) send('keyup', held); held = code; if (code) send('keydown', code); }
  function press(code) { send('keydown', code); setTimeout(function () { send('keyup', code); }, 120); }
  function restart() {
    hold(null); press('Space'); press('Enter');
    var cv = document.querySelector('canvas');
    if (cv) try { var r = cv.getBoundingClientRect(), o = { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true }; cv.dispatchEvent(new PointerEvent('pointerdown', o)); window.dispatchEvent(new PointerEvent('pointerup', o)); } catch (e) {}
  }
  setInterval(function () {
    var now = Date.now() / 1000, dt = last ? Math.min(0.3, now - last) : 0.1; last = now; t += dt;
    var Qs = q(), T = tools();
    if (phase === 'wait') { if (t > 0.8) { phase = 'win'; t = 0; met = false; nextGoal = 1.2; h0 = Qs.hearts; } return; }
    if (phase === 'win') {
      if (Qs.won) { hold(null); phase = 'cheer'; t = 0; return; }
      if (Qs.lost) { hold(null); phase = 'sad'; t = 0; noMeet = true; return; }   // lost by accident: next time, no enemy hello
      hold(KEYS[Math.floor(t / 0.6) % 4]);                        // walk around so the hero visibly moves
      if (!met && t > 1.6 && T.touchEnemy) { met = true; if (!noMeet && (typeof Qs.hearts !== 'number' || Qs.hearts > 1)) { T.touchEnemy(); nextGoal = t + 0.5; } }  // meet an enemy once (not if one hit would end it)
      if (t >= nextGoal && T.goal) { T.goal(); step++; nextGoal = t + 0.45; }   // one goal step about every half second
      return;
    }
    if (phase === 'cheer') { if (t > 2.2) { restart(); phase = 'restartLose'; t = 0; } return; }
    if (phase === 'restartLose') { if (!Qs.won && !Qs.lost) { phase = 'lose'; t = 0; nextGoal = 0.3; } else if (t > 1.2) { restart(); t = 0; } return; }
    if (phase === 'lose') {
      if (Qs.lost) { hold(null); phase = 'sad'; t = 0; return; }
      hold(KEYS[Math.floor(t / 0.4) % 4]);
      if (t >= nextGoal) { nextGoal = t + 0.45; if (T.touchEnemy) T.touchEnemy(); if (t > 1.2 && T.skip) T.skip(5); }
      return;
    }
    if (phase === 'sad') { if (t > 2.2) { restart(); phase = 'restartWin'; t = 0; } return; }
    if (phase === 'restartWin') { if (!Qs.won && !Qs.lost) { phase = 'win'; t = 0; met = false; step = 0; nextGoal = 1.2; } else if (t > 1.2) { restart(); t = 0; } }
  }, 100);
})();`,cd={collect:[Vc,mn+Zc],dodge:[Jc,mn+Xc],platformer:[$c,ed],shooter:[td,od],catcher:[ad,sd],arena:[nd,mn+id]};function po(e){let t=pa(e),o=Ft(e),[a,n]=cd[t.genre],i=Yc(t,o)+`
`+a+Kc+n+Uc+rd+ld[t.genre];return'<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+zc(o)+`</title></head><body><script>
`+i+`
<\/script></body></html>`}var Oe={arrows4:"const a=quest.player.x,b=quest.player.y;for(const k of ['ArrowRight','ArrowDown','ArrowLeft','ArrowUp']){await hold(k,280);if(Math.abs(quest.player.x-a)+Math.abs(quest.player.y-b)>6)return true;}return false;",arrows2:"const a=quest.player.x;await hold('ArrowRight',300);if(Math.abs(quest.player.x-a)>6)return true;await hold('ArrowLeft',300);return Math.abs(quest.player.x-a)>6;",mouse:"const c=document.querySelector('canvas');const r=c.getBoundingClientRect();const a=quest.player.x,b=quest.player.y;const tx=a<240?420:60,ty=b<170?260:90;for(let i=0;i<6;i++){c.dispatchEvent(new PointerEvent('pointermove',{clientX:r.left+tx/480*r.width+i,clientY:r.top+ty/320*r.height,bubbles:true}));await wait(100);}return Math.abs(quest.player.x-a)+Math.abs(quest.player.y-b)>6;",jump:"await wait(300);const y=quest.player.y;key('Space');let up=false;for(let i=0;i<30&&!up;i++){await wait(30);up=quest.player.y<y-10;}keyup('Space');return up;",shoot:"const n=quest.shots||0;key('Space');await wait(150);keyup('Space');return (quest.shots||0)>n;",hop:"const n=quest.actions||0;key('Space');await wait(100);keyup('Space');return (quest.actions||0)>n;",attack:"for(let i=0;i<4;i++){questTools.near();await wait(30);const hp=quest.bossHp;key('Space');for(let j=0;j<8&&quest.bossHp>=hp;j++)await wait(30);keyup('Space');if(quest.bossHp<hp)return true;await wait(350);}return false;",hurtHeart:"const h=quest.hearts;for(let i=0;i<30&&quest.hearts>=h;i++){questTools.touchEnemy();await wait(40);}return quest.hearts<h;",hurtTime:"const t=quest.timeLeft;for(let i=0;i<30&&quest.timeLeft>t-2;i++){questTools.touchEnemy();await wait(40);}return quest.timeLeft<=t-2;",oneHit:"for(let i=0;i<30&&!quest.lost;i++){questTools.touchEnemy();await wait(40);}return quest.lost===true;",win:"const t0=Date.now();while(!quest.won&&Date.now()-t0<2800){questTools.goal();await wait(25);}return quest.won===true;",loseHearts:"const t0=Date.now();while(!quest.lost&&Date.now()-t0<2800){questTools.touchEnemy();await wait(45);}return quest.lost===true;",loseTime:"questTools.skip(9999);for(let i=0;i<20&&!quest.lost;i++)await wait(50);return quest.lost===true;",score:"const s=quest.score;for(let i=0;i<40&&quest.score<=s&&!quest.won;i++){questTools.goal();await wait(40);}return quest.score>s;",level2:"const t0=Date.now();while(quest.level<2&&!quest.won&&Date.now()-t0<2800){questTools.goal();await wait(25);}return quest.level===2;",power:"for(let i=0;i<20&&!quest.boost;i++){if(!questTools.power()&&i===0)return false;await wait(40);}return quest.boost===true;"};function Lt(e){let t=pa(e),o=t.d,a=t.heroName,n=t.enemyName,i=[],r=(A,I,S)=>i.push({id:A,text:I,run:S}),c=t.genre==="catcher"||t.genre==="shooter"||t.genre==="platformer";o.controls==="mouse"?r("move",a+" follows the mouse",Oe.mouse):c?r("move","Arrows move "+a+(t.genre==="platformer"?"":" left and right"),Oe.arrows2):r("move","Arrows move "+a,Oe.arrows4),t.genre==="platformer"?r("jump","Space makes "+a+" jump",Oe.jump):t.genre==="shooter"?r("shoot","Space shoots light",Oe.shoot):t.genre==="arena"&&t.mode==="boss"?r("attack","Space hits "+t.bossName,Oe.attack):o.controls==="jump"&&t.genre!=="catcher"?r("hop","Space makes "+a+" hop",Oe.hop):o.controls==="shoot"&&t.genre!=="catcher"&&r("shoot","Space shoots light",Oe.shoot);let d=t.genre==="catcher"&&!["keese","skulltula","tektite"].includes(t.enemy)?"Danger":t.genre==="platformer"&&t.enemy==="lava"?"Lava":"A "+n;t.loseBy==="onehit"?r("onehit","One hit = Try again",Oe.oneHit):t.loseBy==="time"?r("hurt",d+" costs 3 seconds",Oe.hurtTime):r("hurt",d+" takes a heart",Oe.hurtHeart);let l=t.goalCount,h=l===1?ha[t.item][0]:ha[t.item][1],u={collect:l+" "+h+" = YOU WIN",dodge:"Last "+l+" seconds = YOU WIN",platformer:t.goal==="reach"?"Reach the flag = YOU WIN":l+" "+h+" = YOU WIN",shooter:ps.includes(t.enemy)?"Beat "+t.bossName+" = YOU WIN":"Beat "+l+" "+t.enemyPlural+" = YOU WIN",catcher:"Catch "+l+" "+h+" = YOU WIN",arena:t.mode==="boss"?"Beat "+t.bossName+" = YOU WIN":o.goal.item==="key"||o.goal.id==="collect"?"Key + door = YOU WIN":"Find the exit = YOU WIN"}[t.genre];r("win",u,Oe.win),t.loseBy==="hearts"&&r("lose","0 hearts = Try again",Oe.loseHearts),t.timeLimit>0&&r("time","Time runs out = Try again",Oe.loseTime);let p=o.extras;return p.includes("score")&&i.length<6&&r("score","Score goes up",Oe.score),p.includes("powerup")&&i.length<6&&r("power","A fairy makes "+a+" faster",Oe.power),p.includes("levels")&&i.length<6&&r("level2","Level 2 comes next",Oe.level2),i.length<4&&r("score","Points go up",Oe.score),i.slice(0,6)}function kn(e){let t=pa(e),o=t.d,n=[{id:"faster",label:"Make "+t.heroName+" faster"}];t.genre==="arena"&&t.mode==="boss"?n.push({id:"harder",label:"Tougher "+t.bossName}):o.challenge.count<8&&!ps.includes(t.enemy)?n.push({id:"more_enemies",label:"More "+t.enemyPlural}):n.push({id:"more_hearts",label:"More hearts"}),t.timeLimit===0&&t.genre!=="dodge"?n.push({id:"timer",label:"Add a timer"}):o.extras.includes("powerup")?n.push({id:"score",label:"Add a score"}):n.push({id:"powerup",label:"Add a fairy"});let i=uo[(uo.indexOf(o.world.id)+1)%uo.length];return n.push({id:"world",label:"Go to "+gn[i]}),n.slice(0,4)}var dd=[[/dark ?link|shadow/,"darklink"],[/ganon/,"ganondorf"],[/gohma|eye ?spider|big eye/,"gohma"],[/keese|bats?\b/,"keese"],[/octo/,"octorok"],[/skull|spider/,"skulltula"],[/tektite|bug|jumper/,"tektite"],[/fire ?balls?|flames?/,"fireballs"],[/lava/,"lava"],[/walls?|blocks?|stones?/,"walls"]],us=[[/dark ?link/,"darklink"],[/navi|fairy/,"navi"],[/saria/,"saria"],[/zelda|princess/,"zelda"],[/cucco|chicken/,"cucco"],[/\blink\b/,"link"]],ud=[[/night|dark|stars|moon/,"night"],[/sky|clouds?|fly/,"sky"],[/water|ocean|sea|underwater|lake/,"water"],[/fire temple|volcano|hot|fire world/,"fire"],[/forest|trees|woods|jungle/,"forest"],[/temple|castle|dungeon/,"temple"]],ar=[[/rupees?|gems?|coins?|money/,"rupee"],[/hearts?/,"heart"],[/keys?/,"key"],[/stars?/,"star"]],_t=(e,t)=>{for(let[o,a]of e)if(o.test(t))return a;return null};function Ve(e,t){if(!e.extras.includes(t))for(e.extras.push(t);e.extras.length>2;)e.extras.shift()}function vn(e,t){let o=wn(Fc(e)),a=pa(o),n=o.hero.name,i=String(t||"").toLowerCase().trim();if(!i)return null;let r=A=>({design:o,said:A}),c=_t(dd,i)||(/enem|monster|bad ?guys|baddies/.test(i)?a.enemy:null);if(i==="faster")return o.speed=Math.min(2.5,Math.round(o.speed*1.3*100)/100),r(n+" is faster now!");if(i==="slower")return o.speed=Math.max(.5,Math.round(o.speed/1.3*100)/100),r(n+" is slower now.");if(i==="more_enemies")return o.challenge.count=Math.min(8,o.challenge.count+2),r("More "+a.enemyPlural+" are coming!");if(i==="fewer_enemies")return o.challenge.count=Math.max(1,o.challenge.count-1),r("Fewer "+a.enemyPlural+" now.");if(i==="harder")return o.goal.count=Math.min(30,o.goal.count+5),o.enemySpeed=Math.min(2.5,o.enemySpeed*1.2),r(a.bossName+" got tougher!");if(i==="more_hearts")return o.lose.id="hearts",o.lose.hearts=Math.min(10,o.lose.hearts+2),r("Now you have "+o.lose.hearts+" hearts!");if(i==="timer")return Ve(o,"timer"),r("Added a timer! Hurry!");if(i==="powerup")return Ve(o,"powerup"),r("A fairy will help you!");if(i==="score")return Ve(o,"score"),r("Now you get points!");if(i==="levels")return Ve(o,"levels"),r("Now there are 2 levels!");if(i==="sparkles")return Ve(o,"sparkles"),r("Sparkles everywhere!");if(i==="world")return o.world.id=uo[(uo.indexOf(o.world.id)+1)%uo.length],o.world.music=yn[o.world.id],r("Welcome to "+gn[o.world.id]+"!");let d;if((d=i.match(/(?:call it|name it|title)\s+(.+)/))&&(o.title=ua(d[1],32),o.title))return r("New name: "+o.title+"!");if(d=i.match(/(\d+)\s*hearts?/))return o.lose.id="hearts",o.lose.hearts=Math.max(1,Math.min(10,+d[1])),r("Now you have "+o.lose.hearts+" hearts!");if(d=i.match(/(\d+)\s*(sec|seconds)/))return a.genre==="dodge"?o.goal.count=Math.max(5,Math.min(60,+d[1])):(o.lose.seconds=Math.max(10,Math.min(300,+d[1])),o.lose.id!=="time"&&Ve(o,"timer")),r(d[1]+" seconds on the clock!");if(d=i.match(/(\d+)\s*(rupees?|gems?|coins?|stars?|keys?|things|items|hits)/)){o.goal.count=Math.max(1,Math.min(30,+d[1]));let A=_t(ar,d[2]);return A&&(o.goal.item=A),r("Now you need "+o.goal.count+"!")}if(d=i.match(/(\d+)\s*(enem|monster|bad|bats?|keese|octo|spider|skull|fire)/))return o.challenge.count=Math.max(1,Math.min(8,+d[1])),c&&(o.challenge.id=c),r(o.challenge.count+" "+Et[o.challenge.id][1]+" now!");if(/no timer|remove (the )?timer|stop (the )?timer/.test(i))return o.extras=o.extras.filter(A=>A!=="timer"),o.lose.id==="time"&&(o.lose.id="hearts"),r("No more timer.");if(/(faster|speed ?up|quicker|zoom)/.test(i))return c&&!/\b(me|link|hero|player)\b/.test(i)&&!_t(us,i)?(o.enemySpeed=Math.min(2.5,Math.round(o.enemySpeed*1.3*100)/100),r("The "+Et[o.challenge.id][1]+" are faster!")):(o.speed=Math.min(2.5,Math.round(o.speed*1.3*100)/100),r(n+" is faster now!"));if(/(slower|slow down|too fast)/.test(i))return c&&!_t(us,i)?(o.enemySpeed=Math.max(.5,Math.round(o.enemySpeed/1.3*100)/100),r("The "+Et[o.challenge.id][1]+" are slower.")):(o.speed=Math.max(.5,Math.round(o.speed/1.3*100)/100),r(n+" is slower now."));if(/more hearts|extra hearts?|more lives/.test(i))return o.lose.id="hearts",o.lose.hearts=Math.min(10,o.lose.hearts+2),r("Now you have "+o.lose.hearts+" hearts!");if(/more time|longer/.test(i))return a.genre==="dodge"?o.goal.count=Math.min(60,a.goalCount+10):(o.lose.seconds=Math.min(300,o.lose.seconds+20),o.lose.id!=="time"&&Ve(o,"timer")),r("More time!");if(/timer|clock|countdown|hurry/.test(i))return Ve(o,"timer"),r("Added a timer! Hurry!");if(/(more|lots of|add)\s+\w*\s*(enem|monster|bad|bats?|keese|octo|spider|skull|tektite|fire ?balls?|blocks?)/.test(i))return c&&c!==a.enemy&&!/more/.test(i)&&(o.challenge.id=c),o.challenge.count=Math.min(8,o.challenge.count+2),r("More "+Et[o.challenge.id][1]+" are coming!");if(/(fewer|less|no more)\s+\w*\s*(enem|monster|bad|bats?|keese|octo|spider|skull|tektite|fire)/.test(i))return o.challenge.count=Math.max(1,o.challenge.count-1),r("Fewer "+a.enemyPlural+" now.");if(/harder|tougher/.test(i))return o.challenge.count=Math.min(8,o.challenge.count+1),o.goal.count=Math.min(30,o.goal.count+3),r("It is harder now!");if(/easier|too hard/.test(i))return o.challenge.count=Math.max(1,o.challenge.count-1),o.lose.hearts=Math.min(10,o.lose.hearts+1),r("It is easier now.");if(/bigger|longer game|more (rupees|stars|items|things)/.test(i))return o.goal.count=Math.min(30,o.goal.count+5),Ve(o,"levels"),r("A bigger game with 2 levels!");if(/smaller|shorter/.test(i))return o.goal.count=Math.max(3,o.goal.count-3),r("A shorter game now.");if(/sparkl|glitter|shiny/.test(i))return Ve(o,"sparkles"),r("Sparkles everywhere!");if(/power ?up|boots|helper fairy|add (a )?fairy/.test(i))return Ve(o,"powerup"),r("A fairy will help you!");if(/score|points/.test(i))return Ve(o,"score"),r("Now you get points!");if(/levels?|level 2/.test(i))return Ve(o,"levels"),r("Now there are 2 levels!");if(/boss music|scary music/.test(i))return o.world.music="boss",r("Epic boss music on!");if(/calm|quiet|relax/.test(i)&&/music|song/.test(i))return o.world.music="calm",r("Calm music on.");if(/music|song/.test(i))return o.world.music=hs[(hs.indexOf(o.world.music)+1)%hs.length],r("New music!");if(/mouse|finger|touch/.test(i))return o.controls="mouse",r(n+" follows your finger now!");if(/shoot|laser|blast/.test(i))return o.controls="shoot",r("Press space to shoot light!");if(/jump|hop/.test(i))return o.controls="jump",r("Press space to jump!");let l=/play as|be (a |the )?|hero|i want to be/.test(i)?_t(us,i):null;if(l){let A=o.hero.name;return o.hero.id=l,A===Oo[a.d.hero.id]&&(o.hero.name=Oo[l]),r("Now you play as "+o.hero.name+"!")}let h=_t(ud,i);if(h&&!(h==="fire"&&c==="fireballs"))return o.world.id=h,o.world.music=yn[h],r("Welcome to "+gn[h]+"!");if(c&&c!==a.enemy)return o.challenge.id=c,r("Watch out for "+Et[c][1]+"!");let u=_t(us,i);if(u&&u!==o.hero.id){let A=o.hero.name;return o.hero.id=u,A===Oo[a.d.hero.id]&&(o.hero.name=Oo[u]),r("Now you play as "+o.hero.name+"!")}let p=_t(ar,i);return p&&p!==o.goal.item&&/collect|get|grab|catch|find/.test(i)?(o.goal.item=p,r("Now you collect "+ha[p][1]+"!")):null}var pd="(function(){if(!window.__cqDemo)return;var dirs=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'],i=0,mode='win',end=0;function key(c,d){window.dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c==='Space'?' ':c,bubbles:true}))}setInterval(function(){var q=window.quest||{},T=window.questTools;if(q.won||q.lost){if(!end)end=Date.now();if(Date.now()-end>2200){end=0;mode=q.won?'lose':'win';key('Space',true);setTimeout(function(){key('Space',false)},90)}return}var d=dirs[i++%4];key(d,true);setTimeout(function(){key(d,false)},320);if(T){try{if(mode==='win'&&T.goal)T.goal();else if(mode==='lose'&&T.touchEnemy)T.touchEnemy()}catch(e){}}},750)})();",fd=()=>typeof bn=="string"&&bn||pd,Sn="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:",md="(function(){function post(m){try{m.__cq=1;parent.postMessage(m,'*')}catch(e){}}window.addEventListener('error',function(e){post({type:'error',message:String(e.message||e),line:e.lineno||0})});window.addEventListener('unhandledrejection',function(e){var r=e.reason;post({type:'error',message:String(r&&r.message||r),line:0})});['log','warn','error'].forEach(function(k){var o=console[k];console[k]=function(){var t=[].map.call(arguments,function(a){try{return typeof a==='object'?JSON.stringify(a):String(a)}catch(x){return String(a)}}).join(' ');post({type:'log',level:k,text:t.slice(0,300)});try{o.apply(console,arguments)}catch(x){}}});['click','keydown','pointerdown'].forEach(function(t){window.addEventListener(t,function(){post({type:'interact',kind:t})},true)});document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(a){var h=a.getAttribute('href')||'';if(h.charAt(0)!=='#'){e.preventDefault();post({type:'blockedLink'})}}},true);var gs=0,gn=0;window.__cqLG=function(){if(!gs){gs=performance.now();Promise.resolve().then(function(){gs=0})}if((++gn&1023)===0&&performance.now()-gs>1200){gs=0;post({type:'loop'});throw new Error('This loop ran too long, so Code Quest stopped it.')}};var _si=window.setInterval,_st=window.setTimeout,nI=0,nT=0,tW=Date.now();window.setInterval=function(f,ms){if(++nI>60){post({type:'flood'});throw new Error('Too many timers at once, so Code Quest stopped them.')}return _si.call(window,f,Math.max(16,+ms||0))};window.setTimeout=function(f,ms){var n=Date.now();if(n-tW>1000){tW=n;nT=0}if(++nT>400){post({type:'flood'});throw new Error('Too many timers at once, so Code Quest stopped them.')}return _st.call(window,f,ms)};_si.call(window,function(){post({type:'beat'});var q=window.quest;if(!q||window.__cqCheck)return;if(q.won===true&&!window.__cqW){window.__cqW=1;post({type:'won'})}var p=q.player;if(p&&typeof p.x==='number'){if(p.x>140||p.y>140)window.__cqAway=1;if(window.__cqAway&&p.x<40&&p.y<40&&!window.__cqC){window.__cqC=1;post({type:'corner'})}}},250);post({type:'hello'});window.addEventListener('load',function(){post({type:'ready'})})})();",gd='<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="'+Sn+'"><meta name="viewport" content="width=device-width,initial-scale=1"><script>'+md+"<\/script>",sr={};function nr(e){sr=e||{}}var ir=e=>e.replace(/</g,"\\u003c");function ma(e){return String(e||"").replace(/<!DOCTYPE[^>]*>/i,"").replace(/<base\b[^>]*>/gi,"").replace(/<meta[^>]+http-equiv\s*=\s*["']?refresh[^>]*>/gi,"").replace(/\s(href|src|action|formaction|poster|background)\s*=\s*(["'])\s*(https?:|\/\/|ftp:|wss?:)[^"']*\2/gi," data-blocked-$1=$2removed$2").replace(/\starget\s*=\s*(["'])[^"']*\1/gi,"").replace(/<link\b[^>]*>/gi,"")}function yd(e,t){let o=0,a=null;for(let n=t;n<e.length;n++){let i=e[n];if(a){if(i==="\\"){n++;continue}i===a&&(a=null);continue}if(i==='"'||i==="'"||i==="`"){a=i;continue}if(i==="(")o++;else if(i===")"&&(o--,o===0))return n}return-1}function wd(e){let t=[],o=0,a=null,n=0;for(let i=0;i<e.length;i++){let r=e[i];if(a){if(r==="\\"){i++;continue}r===a&&(a=null);continue}if(r==='"'||r==="'"||r==="`"){a=r;continue}r==="("||r==="["||r==="{"?o++:r===")"||r==="]"||r==="}"?o--:r===";"&&o===0&&(t.push(e.slice(n,i)),n=i+1)}return t.push(e.slice(n)),t}function bd(e){let t="",o=0,a=/\b(while|for)\s*\(|\bdo\s*\{/g,n;for(;n=a.exec(e);){let r=e.slice(0,n.index).lastIndexOf(`
`)+1,c=e.slice(r,n.index);if(/\/\//.test(c.replace(/(['"`])(?:\\.|(?!\1).)*\1/g,""))||(c.match(/'/g)||[]).length%2||(c.match(/"/g)||[]).length%2)continue;if(n[0].startsWith("do")){t+=e.slice(o,n.index)+"do{__cqLG();",o=n.index+n[0].length;continue}let d=n.index+n[0].length-1,l=yd(e,d);if(l<0)continue;let h=e.slice(d+1,l),u;if(n[1]==="while")u="__cqLG() || ("+(h.trim()||"true")+")";else{let p=wd(h);p.length===3?u=p[0]+"; __cqLG() || ("+(p[1].trim()||"true")+"); "+p[2]:u=null}if(u!=null)t+=e.slice(o,d+1)+u+")",o=l+1,a.lastIndex=l+1;else{let A=e.slice(l+1).match(/^\s*\{/);A&&(t+=e.slice(o,l+1)+A[0]+"__cqLG();",o=l+1+A[0].length,a.lastIndex=o)}}return t+e.slice(o)}function kd(e){return e.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi,(t,o,a)=>{if(/\bsrc\s*=/.test(o))return t;let n;try{n=bd(a)}catch{n=a}return"<script"+o+">"+n+"<\/script>"})}function Do(e){return/\bQ\.game\s*\(/.test(e||"")}function rr(e){let t={};for(let[o,a]of Object.entries(sr)){let n=o.replace(/^bg\./,"").replace(/_.*$/,"");e.includes(n)&&(t[o]=a)}return t}function lr(e,t={}){let o=kd(ma(e)),a=gd+(t.check?"<script>window.__cqCheck=true;<\/script>":""),n=t.game||Do(e),i=n&&t.demo&&!t.check;n&&(a+=(i?"<script>window.__cqDemo=true;<\/script>":"")+"<script>window.ASSETS="+ir(JSON.stringify(Object.assign(rr(e),t.assets||{})))+";<\/script><script>"+fn+"<\/script>");let r=i&&t.bot!==!1&&!/made with Code Quest/.test(e)?"<script>"+fd()+"<\/script>":"";return a+o+r+(t.extra?"<script>"+t.extra+"<\/script>":"")}function Ht(e,t){let o=String(t||"My Code Quest game").replace(/[<>&"]/g,""),a=ma(e),n='<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+Sn+'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+o+"</title>";return Do(e)&&(n+="<script>window.ASSETS="+ir(JSON.stringify(rr(e)))+";<\/script><script>"+fn+"<\/script>"),n+"</head><body>"+a+"</body></html>"}var fa=new Map;window.addEventListener("message",e=>{let t=e.data;if(!(!t||t.__cq!==1)){for(let[o,a]of fa)if(e.source===o){a(t,o);return}}});function xn(e){let t=document.createElement("iframe");return t.setAttribute("sandbox","allow-scripts"),t.setAttribute("referrerpolicy","no-referrer"),t.setAttribute("allow",""),t.setAttribute("title","App preview"),t.className=e||"sandbox",t}function He(e,t={}){let o=null,a=!1,n=0,i=null,r=!1;function c(){o=xn("sandbox"),e.appendChild(o)}function d(){o&&(fa.delete(o.contentWindow),o.remove(),o=null),i&&(clearInterval(i),i=null),e.querySelectorAll("iframe.sandbox").forEach(I=>I.remove()),e.querySelectorAll(".sandbox-stopped").forEach(I=>I.remove())}function l(I,S={}){d(),c(),a=!0;let w=o.contentWindow;fa.set(w,async y=>{if(y.type==="error")t.onError&&t.onError(String(y.message||""),y.line|0);else if(y.type==="log")t.onLog&&t.onLog(y.level,String(y.text||""));else if(y.type==="interact")t.onInteract&&t.onInteract(y.kind);else if(y.type==="loop")t.onLoop&&t.onLoop();else if(y.type==="flood")h("flood");else if(y.type==="blockedLink")t.onBlocked&&t.onBlocked();else if(y.type==="beat"||y.type==="hello")n=Date.now();else if(y.type==="won")t.onWon&&t.onWon();else if(y.type==="corner")t.onCorner&&t.onCorner();else if(y.type==="ready")n=Date.now(),r=!0;else if(y.type==="sound")t.onSound&&t.onSound(y.name);else if(y.type==="save"&&t.onSave)t.onSave(String(y.key).slice(0,60),String(y.val).slice(0,2e4));else if(y.type==="load"&&t.onLoad){let C=await t.onLoad(String(y.key).slice(0,60));try{w.postMessage({__cq:1,type:"loadResult",id:y.id,val:C==null?null:String(C)},"*")}catch{}}}),S.demo===void 0&&(S.game||Do(I))&&(S={...S,demo:!0}),S.demo&&setTimeout(()=>{a&&t.onInteract&&t.onInteract("demo")},2500),o.srcdoc=lr(I,S),n=Date.now(),r=!1;let v=Date.now();return i=setInterval(()=>{let y=Date.now(),C=y-v-300;v=y,C>250&&(n+=C);let T=r&&fs===0?1500:6e3;a&&y-n>T&&h("heartbeat")},300),o}function h(I){a&&(a=!1,d(),u(),t.onRunaway&&t.onRunaway(I))}function u(I){let S=xn("sandbox");S.srcdoc='<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="'+Sn+'"><body style="margin:0;background:#1b1a17"></body>',e.appendChild(S),o=S;let w=document.createElement("div");w.className="sandbox-stopped",w.textContent=I||"Stopped. Press \u25B6 Run to start again.",e.appendChild(w)}function p(){a=!1,d(),u()}function A(){e.querySelectorAll(".sandbox-stopped").forEach(I=>I.remove())}return{run:(I,S)=>(A(),l(I,S)),stop:p,get running(){return a},get frame(){return o},destroy:()=>{a=!1,d()}}}var vd="const $=(s)=>document.querySelector(s),$$=(s)=>Array.from(document.querySelectorAll(s));const wait=(ms)=>new Promise(r=>setTimeout(r,ms));const text=()=>(document.body?document.body.innerText:'');const click=(s)=>{const el=typeof s==='string'?$(s):s;if(!el)return false;el.click();return true};const clickText=(t)=>{t=t.toLowerCase();const el=$$('button,[onclick],a,.btn,div,span,li').reverse().find(e=>e.children.length<3&&(e.innerText||'').toLowerCase().includes(t));if(el){el.click();return true}return false};const key=(code,k)=>{const o={code:code,key:k||({Space:' ',ArrowLeft:'ArrowLeft',ArrowRight:'ArrowRight',ArrowUp:'ArrowUp',ArrowDown:'ArrowDown',Enter:'Enter'}[code]||code.replace('Key','').toLowerCase()),bubbles:true};(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',o));return o};const keyup=(code)=>{(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keyup',{code:code,bubbles:true}))};const hold=async(code,ms)=>{key(code);await wait(ms||300);keyup(code)};",fs=0;function bt(e,t,o=4e3){return fs++,new Promise(a=>{let n=xn("sandbox-hidden");n.style.cssText="position:fixed;left:0;top:0;width:480px;height:400px;opacity:0;pointer-events:none;z-index:-1;border:0",document.body.appendChild(n);let i=!1,r=h=>{i||(i=!0,fs=Math.max(0,fs-1),fa.delete(n.contentWindow),n.remove(),a(h))},c=!1,d=!1;fa.set(n.contentWindow,h=>{h.type==="error"?c=!0:h.type==="sound"?d=!0:h.type==="check"&&r(!!h.ok&&!(t.noErrors&&c)&&(!t.sound||d))});let l=vd+"(async()=>{let ok=false;try{await wait("+(t.delay||350)+");ok=await (async()=>{"+t.run+"})()}catch(e){ok=false}parent.postMessage({__cq:1,type:'check',ok:!!ok},'*')})();";n.srcdoc=lr(e,{extra:l,check:!0}),setTimeout(()=>r(!1),t.timeout||o)})}function ms(e){let t=String(e||"").replace(/^Uncaught\s+/,"").replace(/^\w*Error:\s*/,""),o;return(o=t.match(/^(\S+) is not defined/))?{title:'Unknown name: "'+o[1]+'"',text:'The code used the name "'+o[1]+'", but it was never made. It might be a typo, or the code forgot to create it.',tip:'Tell the AI: "It says '+o[1]+' is not defined. Please fix it."'}:(o=t.match(/Cannot read propert(?:y|ies) of (null|undefined)(?: \(reading '([^']+)'\))?/))?{title:"The code looked for something that isn\u2019t there",text:"It tried to use "+(o[2]?'"'+o[2]+'"':"a part")+" on something that doesn\u2019t exist ("+o[1]+"). Often it looked for a piece of the page with the wrong name.",tip:'Tell the AI: "It says: Cannot read properties of '+o[1]+'. Please fix it."'}:(o=t.match(/Cannot set propert(?:y|ies) of (null|undefined)/))?{title:"Changing something that isn\u2019t there",text:"The code tried to change a page part that doesn\u2019t exist ("+o[1]+").",tip:"Check the names match, then ask the AI to fix it."}:(o=t.match(/([\w.$]+) is not a function/))?{title:"Not a function",text:'The code tried to run "'+o[1]+'" like an action, but it isn\u2019t one. Maybe the name is spelled wrong.',tip:'Ask: "Why is '+o[1]+' not a function?"'}:/Unexpected token|Unexpected end of input|missing \) after|Invalid or unexpected token|Unexpected identifier|Unexpected string|Unexpected number|Unterminated/i.test(t)?{title:"A typo the computer can\u2019t read",text:"Something is missing or extra, like a bracket ) } ] or a quote mark. Computers need every symbol to be exact.",tip:"Tell the AI the line number and ask it to fix the typo."}:/Assignment to constant variable/.test(t)?{title:"Changing a const",text:'The code tried to change a "const" box, and const boxes can\u2019t change. "let" boxes can.',tip:"Ask the AI to use let for things that change."}:/has already been declared/.test(t)?{title:"Same name made twice",text:"The code made the same name two times. Each name can only be made once.",tip:"Ask the AI to remove the extra one."}:/Maximum call stack/.test(t)?{title:"A function that never stops calling itself",text:"A function kept calling itself over and over, like two mirrors facing each other.",tip:"Ask the AI to give it a way to stop."}:/loop ran too long/.test(t)?{title:"A never-ending loop",text:"A loop kept going forever, so Code Quest stopped it to keep everything safe.",tip:'Ask the AI: "Make sure the loop stops."'}:/Content Security Policy|Refused to|Failed to fetch|NetworkError/i.test(t)?{title:"Internet is blocked here",text:"The app tried to reach the internet. Code Quest blocks that so your apps stay safe.",tip:"Ask the AI to make it work without the internet."}:/SecurityError|localStorage|sandboxed/i.test(t)?{title:"Locked box",text:"The app tried to open a locked box (saved data). Apps here run in a safe box and can\u2019t do that.",tip:"For games, ask the AI to use Q.save and Q.load."}:/is not iterable/.test(t)?{title:"Not a list",text:"The code tried to go through something one by one, but it isn\u2019t a list.",tip:'Ask the AI: "Why is this not a list?"'}:/before initialization/.test(t)?{title:"Used too early",text:"The code used a name before it was made. Order matters: make it first, then use it.",tip:"Ask the AI to move that line higher up."}:/Invalid left-hand side in assignment/.test(t)?{title:"Backwards =",text:"The code tried to put a value into something that can\u2019t hold it. Maybe = and == got mixed up.",tip:"Ask the AI to check the = signs."}:/is not a constructor/.test(t)?{title:"Can\u2019t make one of those",text:'The code used "new" with something that can\u2019t make new things.',tip:'Ask the AI to fix the "new" line.'}:/Too many timers/.test(t)?{title:"Too many timers",text:"The app started hundreds of timers at once, so Code Quest stopped it.",tip:"Ask the AI to use one timer, not many."}:/Illegal return|await is only valid/.test(t)?{title:"A word in the wrong place",text:"A special word (return or await) is used where it isn\u2019t allowed.",tip:"Tell the AI the line number and ask it to fix it."}:{title:"Something went wrong",text:'The computer said: "'+t.slice(0,160)+'"',tip:"Ask the AI to explain what this means."}}var j=String.raw,Se={t:"I tried it myself in the preview"},De={t:"I played it and it works"},Qo=(e,t)=>({t:e,auto:{run:t||"return true;",noErrors:!0}}),ga={dekuTree:{name:"Great Deku Tree",color:"#5b7f3a"},saria:{name:"Saria",color:"#3fae49"},zelda:{name:"Princess Zelda",color:"#c58be8"},impa:{name:"Impa",color:"#7a6cc4"},darunia:{name:"Darunia",color:"#c0602c"},ruto:{name:"Princess Ruto",color:"#4aa3df"},malon:{name:"Malon",color:"#e2683c"},kaepora:{name:"Kaepora Gaebora",color:"#9b7b52"},navi:{name:"Navi",color:"#7cc4ff"}},gs={gohma:"Queen Gohma",kingDodongo:"King Dodongo",barinade:"Barinade",phantomGanon:"Phantom Ganon",volvagia:"Volvagia",morpha:"Morpha",bongoBongo:"Bongo Bongo",twinrova:"Twinrova",darkLink:"Dark Link",ganondorf:"Ganondorf"},ya={kokiriEmerald:"Kokiri Emerald",goronRuby:"Goron Ruby",zoraSapphire:"Zora Sapphire",forestMedallion:"Forest Medallion",fireMedallion:"Fire Medallion",waterMedallion:"Water Medallion",shadowMedallion:"Shadow Medallion",spiritMedallion:"Spirit Medallion",lightMedallion:"Light Medallion",heartContainer:"Heart Container",triforce:"Golden Triforce"},fo=[{id:"deku",trail:"vibe",name:"Inside the Deku Tree",topic:"What code is",mentor:"dekuTree",boss:"gohma",reward:"kokiriEmerald",bg:"bg.temple.deku"},{id:"dodongo",trail:"vibe",name:"Dodongo's Cavern",topic:"Your AI helper and your first app",mentor:"darunia",boss:"kingDodongo",reward:"goronRuby",bg:"bg.temple.dodongo"},{id:"jabu",trail:"vibe",name:"Jabu-Jabu's Belly",topic:"Building blocks 1: variables, events, if, loops",mentor:"ruto",boss:"barinade",reward:"zoraSapphire",bg:"bg.temple.jabu"},{id:"forest",trail:"vibe",name:"Forest Temple",topic:"Building blocks 2: functions, lists, random, timers",mentor:"saria",boss:"phantomGanon",reward:"forestMedallion",bg:"bg.temple.forest"},{id:"shadow",trail:"vibe",name:"Shadow Temple",topic:"Debugging and planning",mentor:"impa",boss:"bongoBongo",reward:"shadowMedallion",bg:"bg.temple.shadow"},{id:"spirit",trail:"vibe",name:"Spirit Temple",topic:"Projects",mentor:"malon",boss:"twinrova",reward:"spiritMedallion",bg:"bg.temple.spirit"},{id:"tower",trail:"vibe",name:"Ganon's Tower",topic:"Capstone: your own app",mentor:"zelda",boss:"ganondorf",reward:"triforce",bg:"bg.temple.ganon"},{id:"fire",trail:"game",name:"Fire Temple",topic:"Game loop, moving, walls, score, hearts",mentor:"darunia",boss:"volvagia",reward:"fireMedallion",bg:"bg.temple.fire"},{id:"water",trail:"game",name:"Water Temple",topic:"Enemies, levels, sound, juice",mentor:"ruto",boss:"morpha",reward:"waterMedallion",bg:"bg.temple.water"},{id:"gerudo",trail:"game",name:"Gerudo Training Ground",topic:"Menus, saving and new game types",mentor:"kaepora",boss:"darkLink",reward:"lightMedallion",bg:"bg.temple.spirit"},{id:"castle",trail:"game",name:"Ganon's Castle",topic:"Capstone: a temple of your own",mentor:"zelda",boss:"ganondorf",reward:"triforce",bg:"bg.temple.ganon"}],Wo=[{id:"v1",unit:"deku",title:"Exact instructions",mentor:"dekuTree",kind:"puzzle",words:!0,navi:"Hey, listen! A robot does EXACTLY what you say, nothing more. An AI helper is different: it guesses the gaps. So: be exact!",challenge:"Tell Link exactly how to walk to the treasure chest. Tap the arrows to build the steps, then press Go! Then tell him in WORDS.",puzzles:[{mode:"abs",grid:["L.#..","..#..",".....",".##.C","....."]}],checks:[{t:"Link reached both chests",auto:{puzzle:!0}},{t:"I counted the squares before pressing Go"}],why:{q:"Why did Link reach the chest?",chips:["Every step was exact","Link guessed the way","I pressed Go a lot"],good:[0]}},{id:"v6",unit:"deku",title:"A button that says hi",mentor:"dekuTree",kind:"build",navi:"Here\u2019s a real app! It has a button, but clicking it does nothing yet. Read the code: can you find the button? Now ask the AI to make it say hi.",challenge:'Make the button show "Hi, hero!" when you click it.',start:"hi0",slot:"Hi, hero!",suggest:'When I click the button, show the words "Hi, hero!" under it.',coach:["What exact words should it say?","When should the words appear?","Where should the words show up?"],mock:{reply:'I added a click listener. Now when you click, the message says "Hi, hero!".',code:"hi1"},tour:[["addEventListener","This line LISTENS for a click, like a guard waiting for a knock."],["textContent","textContent changes the words on the page."]],checks:[{t:"Clicking the button shows a greeting",auto:{run:j`const before=text();document.querySelector('button').click();await wait(150);return text().length>before.length;`}},Qo("No errors"),Se],why:{q:"Why did that work?",chips:["I said the exact words","I said when it should happen","The AI guessed"],good:[0,1]}},{id:"v4",unit:"deku",title:"Meet your AI helper",mentor:"saria",kind:"cards",navi:"Your AI helper is like a super-fast builder that reads your words. It can write code, but it can\u2019t read your mind, and sometimes it makes mistakes. You are the boss: you test what it builds.",challenge:"Sort the cards: can your AI helper do this?",cards:[["Write code for a button",!0,"Yes! Writing code from your words is its job."],["Know what you want without you saying it",!1,"Nope. It only knows what you tell it, so be clear."],["Make a mistake sometimes",!0,"Yes, it can be wrong. That\u2019s why you always test."],["Test your app for you and promise it works",!1,"You are the tester! Always try it yourself."],["Change one thing when you ask clearly",!0,"Yes, and one change at a time works best."],["Keep your password or home address safe",!1,"Never put personal info in a prompt. Ask a grown-up first."]],demo:{prompt:"make something cool",reply:'Here is a spinning purple square! (Was that the "cool" thing you meant? I had to guess.)',code:"lamp0"},checks:[{t:"I sorted all the cards",auto:{cards:!0}}],why:{q:'Why did the AI build a purple square for "make something cool"?',chips:["The prompt was vague, so it guessed","It loves purple","It read my mind"],good:[0]}},{id:"v5",unit:"deku",title:"Play a good song",mentor:"saria",kind:"build",navi:"Writing a prompt is like playing a song on your ocarina for the AI. A great song has three notes: WHAT it is, how it LOOKS, and how it BEHAVES.",challenge:"Build a prompt with all three notes to make a Fairy Lamp.",pick:[{a:"Make a lamp.",b:"Make a round lamp that is gray and glows yellow when I click a Glow button.",better:"b",why:"B says what, looks AND behaves."},{a:"Make the button blue.",b:"Make it better and cooler and add stuff.",better:"a",why:"A is specific: one clear change."}],builder:!0,start:"lamp0",suggest:"Make a round lamp that is gray and turns bright yellow when I click a Glow button.",coach:["What shape should the lamp be?","What color is it when it glows?","What do you click to make it glow?"],mock:{reply:"I made a round gray lamp and a Glow button. Clicking the button makes the lamp shine yellow.",code:"lamp1"},tour:[["classList.toggle","toggle means: switch on if off, switch off if on."],["#lamp.on","This is how the lamp LOOKS when it is on."]],checks:[{t:"There is a lamp and a button",auto:{run:j`return !!document.querySelector('button') && document.querySelectorAll('div').length >= 1;`}},{t:"Clicking the button changes the lamp",auto:{run:j`const d=[...document.querySelectorAll('div')];const before=d.map(x=>getComputedStyle(x).backgroundColor+getComputedStyle(x).boxShadow).join();document.querySelector('button').click();await wait(400);return d.map(x=>getComputedStyle(x).backgroundColor+getComputedStyle(x).boxShadow).join()!==before;`}},Se],why:{q:"Why did the AI build the right lamp?",chips:["I said what, looks and behaves","It was lucky","I used a long word"],good:[0]}},{id:"bv1",unit:"deku",boss:"gohma",title:"Boss: Queen Gohma",mentor:"dekuTree",kind:"puzzle",navi:"Queen Gohma tests your exact steps! First fix steps in the wrong order, then use turns, then find a path in 6 steps or fewer.",challenge:"Three trials: fix the order, be precise with turns, then reach the chest in 6 steps or fewer.",puzzles:[{mode:"abs",grid:["#####","L.#..","#...#","##.C#","#####"],prefill:["down","right","right","down","right"],tip:"Same steps, wrong order. Fix the order!"},{mode:"rel",grid:[".....","L..#.","...#.",".....","...C."],tip:"Link faces right. Use Forward and turns."},{mode:"abs",grid:["L...#",".##.#",".#..C",".#.##","....."],max:6}],checks:[{t:"All three trials done",auto:{puzzle:!0}}],why:{q:"How did you find a short path?",chips:["I planned before pressing Go","I tried random steps","I made it longer"],good:[0]}},{id:"v7",unit:"dodongo",title:"Change it by prompting",mentor:"darunia",kind:"build",navi:"Code has a part for LOOKS (that\u2019s CSS, inside <style>) and a part for BEHAVIOR (that\u2019s JavaScript, inside <script>). Watch which part changes!",challenge:"Make the button green with white words.",start:"hi1",colorSlot:"#2f9e44",suggest:"Make the button green with white words.",coach:["Which thing should change: the button, the words or the background?","What color exactly?"],mock:{reply:"I changed the button\u2019s background to green and its words to white.",code:"hi2"},tour:[["background: #2f9e44","#2f9e44 is a color code for green."],["color: white","color sets the color of the words."]],checks:[{t:"The button is green",auto:{run:j`const m=getComputedStyle(document.querySelector('button')).backgroundColor.match(/\d+/g).map(Number);return m[1]>m[0]+20&&m[1]>m[2];`}},{t:"Clicking still says hi",auto:{run:j`const before=text();document.querySelector('button').click();await wait(150);return text().length>before.length;`}},Se],why:{q:"What changed in the code?",chips:["The style part (CSS)","The script part (JavaScript)","Everything"],good:[0]}},{id:"vr1",unit:"dodongo",remix:!0,free:!0,title:"Remix this app: change one thing",mentor:"darunia",kind:"build",navi:"Free build! This is YOUR app now. Change just one thing you like, then test it.",challenge:"Remix the Hi app: change ONE thing (words, colors or size).",start:"hi2",magic:[["Change the greeting",[["message.textContent = 'Hi, hero!';","message.textContent = 'Hey, listen!';"]]],["Make the button blue",[["background: #2f9e44; color: white;","background: #1c7ed6; color: white;"]]],["Bigger title",[["<h1>My First App</h1>",'<h1 style="font-size: 48px;">My First App</h1>']]]],coach:["Which ONE thing will you change?","What should it look like after?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"What did you change?",chips:["The words","A color","A size"],good:[0,1,2]}},{id:"v8",unit:"dodongo",title:"Undo with saved versions",mentor:"darunia",kind:"build",navi:"Every build is saved as a version, like a save point. If something breaks, press Undo to go back. Let\u2019s break it on purpose!",challenge:"First, ask for LOTS of changes at once and see what happens. Then press Undo. Then make ONE change.",start:"hi2",steps:[{goal:"Ask for many changes at once (on purpose!)",suggest:"Make it a SUPER MEGA app with a new title, purple background, new button words and a new message.",mock:{reply:"I changed the title, the background, the button and the message!",code:"hi2messy"},requireUndo:!0,allowMessy:!0},{goal:"Now ONE change: make the greeting big and gold",suggest:"Make the greeting words big and gold.",mock:{reply:"I made the greeting bigger and gold.",code:"hi3"}}],coach:["Which ONE change do you want first?","How big should the words be?"],tour:[["hi-button","Look! The button\u2019s id changed to hi-button, but the code still looks for hiButton. That broke it."]],checks:[{t:"I pressed Undo after the messy build",auto:{undo:!0}},{t:"The button says hi again",auto:{run:j`const before=text();document.querySelector('button').click();await wait(150);return text().length>before.length;`}},Se],why:{q:"Why is one change at a time safer?",chips:["It\u2019s easy to see what broke","It\u2019s slower so it\u2019s better","The AI gets tired"],good:[0]}},{id:"v8m",unit:"dodongo",title:"When the AI gets it wrong",mentor:"darunia",kind:"build",navi:'Your AI helper can be confidently WRONG. It may say "Done!" but do something else. Always check that it did what you asked.',challenge:"Ask for a bigger button. Check what the AI really did. If it got it wrong, say it again more clearly.",start:"hi2",steps:[{goal:"Ask for a bigger button",suggest:"Make the button bigger.",mock:{reply:"Done! I made it bigger.",code:"hiMis"},spot:{q:'The AI says "Done!" Look at your app. Did the BUTTON get bigger?',yes:"Yes, it did",no:"No! It made the words bigger",hintYes:"Look again: which thing got bigger, the button or the words?",win:"Great eye! AI can be confidently wrong. Now say it again so it can\u2019t be misread: name the exact thing."}},{goal:"Say it again so it can\u2019t be misread",suggest:"Make the BUTTON bigger: more padding and bigger button text. Don\u2019t change the title.",mock:{reply:"Oops, sorry! Now the button itself is bigger.",code:"hiBig"}}],coach:["Which thing exactly should get bigger?","How much bigger?"],tour:[["padding","padding is the space inside the button. More padding = a bigger button."]],checks:[{t:"The button is bigger",auto:{run:j`return document.querySelector('button').offsetHeight >= 70;`}},{t:"I spotted the AI\u2019s mistake",auto:{spotted:!0}},Se],why:{q:"How did you know the AI was wrong?",chips:["I checked the app myself","The AI told me","I didn\u2019t check"],good:[0]}},{id:"bv2",unit:"dodongo",boss:"kingDodongo",title:"Boss: King Dodongo",mentor:"darunia",kind:"build",navi:"King Dodongo can only be beaten one move at a time! Two changes, two separate prompts. Each prompt must ask for just ONE change.",challenge:'Change the greeting to "Welcome to Goron City!", then make the button lava orange. One change per prompt, 3 prompts max.',start:"hi2",limits:{maxPrompts:3,oneChange:!0},steps:[{goal:"Change the greeting words",suggest:'Make the greeting say "Welcome to Goron City!"',mock:{reply:'The greeting now says "Welcome to Goron City!".',code:"hiD1"}},{goal:"Make the button lava orange",suggest:"Make the button lava orange.",mock:{reply:"The button is now lava orange.",code:"hiD2"}}],coach:["Is that just one change?","What exact words?"],checks:[{t:"The greeting says Welcome to Goron City",auto:{run:j`document.querySelector('button').click();await wait(150);return /goron/i.test(text());`}},{t:"The button is orange",auto:{run:j`const m=getComputedStyle(document.querySelector('button')).backgroundColor.match(/\d+/g).map(Number);return m[0]>150&&m[0]>m[2]+60;`}}],why:{q:"How did you beat King Dodongo?",chips:["One change per prompt","One giant prompt","Luck"],good:[0]}},{id:"v9",unit:"jabu",title:"Variables: a box for a score",mentor:"ruto",kind:"build",navi:'A VARIABLE is a box with a name that remembers a value, like a rupee wallet. "let rupees = 0" makes a box called rupees with 0 inside.',challenge:"Make the rupee count go up by 1 every time you click the rupee.",start:"pouch0",suggest:"When I click the rupee, add 1 to the rupee count and show the new number.",coach:["How much should it go up each click?","Where should the number show?"],mock:{reply:"I made a variable called rupees. Each click adds 1 and shows the new number.",code:"pouch1"},tour:[["let rupees = 0","This makes the box. It starts at 0."],["rupees = rupees + 1","Take what is in the box, add 1, and put it back."]],checks:[{t:"3 clicks shows 3 rupees",auto:{run:j`const b=document.querySelector('#rupeeButton')||document.querySelector('button');b.click();b.click();b.click();await wait(100);return /\b3\b/.test(text());`}},{t:"Uses a variable (let)",auto:{code:j`\blet\s+\w+`}},Se],why:{q:"What does the variable remember?",chips:["How many rupees I have","The color of the rupee","Nothing"],good:[0]}},{id:"v10",unit:"jabu",title:"Events: clicks and keys",mentor:"ruto",kind:"build",navi:"An EVENT is something that happens: a click, a key press, a tap. Code can LISTEN for events and do something when they happen.",challenge:"Make the space bar collect a rupee too.",start:"pouch1",suggest:"When I press the space bar, add a rupee too.",coach:["Which key exactly?","What should happen when you press it?"],mock:{reply:"I listen for the keydown event. When the key is Space, it clicks the rupee for you.",code:"pouch2"},tour:[["keydown","keydown is the event for pressing a key."],["event.code === 'Space'","This checks WHICH key was pressed."]],checks:[{t:"Pressing space adds a rupee",auto:{run:j`const before=text();key('Space');await wait(150);return text()!==before;`}},{t:"Clicking still works",auto:{run:j`const b=document.querySelector('#rupeeButton')||document.querySelector('button');b.click();await wait(100);return /\b1\b/.test(text());`}},Se],why:{q:"What is an event?",chips:["Something that happens, like a key press","A kind of color","A party"],good:[0]}},{id:"v11",unit:"jabu",title:"Conditions: if",mentor:"ruto",kind:"build",navi:"IF something is true, THEN do something. Like: IF you have 10 rupees, THEN you can buy a shield. That\u2019s a condition.",challenge:'When you have 10 or more rupees, show "You can buy a shield!"',start:"pouch2",suggest:'When I have 10 or more rupees, show the message "You can buy a shield!"',coach:["How many rupees exactly?","What should the message say?"],mock:{reply:"I added an if: when rupees is 10 or more, the shop message appears.",code:"pouch3"},tour:[["if (rupees >= 10)",'>= means "is more than or equal to". This is the question the code asks.']],checks:[{t:"At 10 rupees a message appears",auto:{run:j`const b=document.querySelector('#rupeeButton')||document.querySelector('button');for(let i=0;i<9;i++)b.click();await wait(50);const t9=text();b.click();await wait(120);return text().length>t9.length+3;`}},{t:"No message before 10",auto:{run:j`const b=document.querySelector('#rupeeButton')||document.querySelector('button');const t0=text().length;for(let i=0;i<5;i++)b.click();await wait(100);return text().length<=t0+1;`}},Se],why:{q:"When does the message show?",chips:["Only when rupees are 10 or more","All the time","Never"],good:[0]}},{id:"vr2",unit:"jabu",remix:!0,free:!0,title:"Remix: your pouch, your rules",mentor:"ruto",kind:"build",navi:"Free build! Change one rule of the rupee pouch. Then test it, like a real game maker.",challenge:"Remix the pouch: change ONE rule or look.",start:"pouch3",magic:[["2 rupees per click",[["rupees = rupees + 1;","rupees = rupees + 2;"]]],["Shield at 5 rupees",[["if (rupees >= 10) {","if (rupees >= 5) {"]]],["Gold background",[["background: linear-gradient(#20402e, #0f2018);","background: linear-gradient(#5c4a12, #2a2008);"]]]],coach:["Which ONE rule will you change?","How will you test it?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"How did you test your change?",chips:["I clicked and counted","I didn\u2019t test","I asked the AI"],good:[0]}},{id:"v12",unit:"jabu",title:"Loops: repeat!",mentor:"ruto",kind:"build",navi:'A LOOP repeats steps. Instead of writing "draw a heart" 5 times, a loop says "do this 5 times". Computers love repeating!',challenge:"Draw a row of 5 hearts using a loop.",start:"pouch3",suggest:"Use a loop to show 5 hearts in a row at the top.",coach:["How many hearts?","Where should they go?"],mock:{reply:"I added a for loop that adds a heart 5 times.",code:"pouch4"},tour:[["for (let i = 0; i < 5; i++)","Start i at 0. Keep going while i is less than 5. Add 1 each time. That\u2019s 5 times!"]],checks:[{t:"There are 5 hearts",auto:{run:j`return (text().match(/❤/g)||[]).length>=5;`}},{t:"Uses a loop",auto:{code:j`\bfor\s*\(|\bwhile\s*\(`}},Se],why:{q:"Why use a loop?",chips:["To repeat without writing it many times","To make it slower","Loops are pretty"],good:[0]}},{id:"v12s",unit:"jabu",trick:!0,title:"Beat the AI: count the hearts",mentor:"ruto",kind:"build",navi:"Dark Link is playing tricks through the AI! It may SAY it did something and do something else. Often it gets 90% right, and a tiny follow-up song (steering) fixes the rest.",challenge:"Ask for 3 hearts. Check what the AI really made. Catch the trick, then steer it with one small follow-up.",start:"pouch3",steps:[{goal:"Ask for a row of 3 hearts",suggest:"Show a row of 3 hearts at the top.",mock:{reply:"Done! I added 3 hearts at the top.",code:"pouch4two"},spot:{q:'The AI says "3 hearts". Count them in your app. Is it 3?',yes:"Yes, 3 hearts",no:"No! Only 2 hearts",hintYes:"Count again, one by one. How many hearts do you see?",win:"You beat Dark Link\u2019s trick! The AI SAID 3 but made 2. Now steer it: one small follow-up song."}},{goal:"Steer: one small follow-up",suggest:"Make it 3 hearts, not 2.",mock:{reply:"Fixed: now there are exactly 3 hearts.",code:"pouch4three"}}],coach:["How many hearts exactly?","What is the ONE small thing still off?"],checks:[{t:"Exactly 3 hearts",auto:{run:j`return (text().match(/❤/g)||[]).length===3;`}},{t:"I caught the trick",auto:{spotted:!0}},Se],why:{q:"How did you catch the trick?",chips:["I counted in the app myself","I trusted what the AI said","Navi told me"],good:[0]}},{id:"bv3",unit:"jabu",boss:"barinade",title:"Boss: Barinade",mentor:"ruto",kind:"build",navi:"Barinade guards the Zora Sapphire! Use an if to make the sapphire appear at 20 rupees. Only 2 prompts allowed.",challenge:'When you have 20 rupees, show "You found the Zora Sapphire!" (2 prompts max).',start:"pouch4",limits:{maxPrompts:2},suggest:'When I have 20 rupees, show "You found the Zora Sapphire!"',coach:["How many rupees?","What words exactly?"],mock:{reply:"I added another if for 20 rupees that shows the Zora Sapphire message.",code:"pouchB"},checks:[{t:"20 clicks reveals the sapphire",auto:{run:j`const b=document.querySelector('#rupeeButton')||document.querySelector('button');for(let i=0;i<20;i++)b.click();await wait(120);return /sapphire/i.test(text());`}},Se],why:{q:"What made the sapphire appear?",chips:["A condition (if) at 20","A loop","Random luck"],good:[0]}},{id:"v13",unit:"forest",title:"Functions: reusable spells",mentor:"saria",kind:"build",navi:'A FUNCTION is a named set of steps, like a spell you can cast again and again. "function addHeart()" makes a spell called addHeart.',challenge:"Add a Heal button that adds one heart, using a function called addHeart.",start:"pouch4",suggest:"Add a Heal button. Make a function called addHeart that adds one heart, and run it when I click Heal.",coach:["What should the function be called?","How many hearts should Heal add?"],mock:{reply:"I made two functions: drawHearts draws the hearts and addHeart adds one. The Heal button uses addHeart.",code:"pouch5"},tour:[["function addHeart()","This makes the spell. The steps inside { } run every time it is used."],["addEventListener('click', addHeart)","Clicking Heal casts the addHeart spell."]],checks:[{t:"Heal adds one heart",auto:{run:j`const n=(text().match(/❤/g)||[]).length;clickText('heal');await wait(120);return (text().match(/❤/g)||[]).length===n+1;`}},{t:"Uses a function",auto:{code:j`function\s+\w+\s*\(|=>`}},Se],why:{q:"Why make a function?",chips:["So I can reuse the steps","To make the code longer","Functions are required"],good:[0]}},{id:"v14",unit:"forest",title:"Lists: a bag of items",mentor:"saria",kind:"build",navi:"A LIST keeps many things in order, like Link\u2019s bag: ['Slingshot', 'Deku Nuts', 'Boomerang']. The first item is number 0!",challenge:"Show Link\u2019s bag: a list of 3 items shown on the page.",start:"pouch5",suggest:"Make a list called bag with Slingshot, Deku Nuts and Boomerang, and show each item on the page.",coach:["Which items go in the bag?","How should they be shown?"],mock:{reply:"I made a list called bag and a function showBag that shows every item.",code:"pouch6"},tour:[["const bag = [","Square brackets make a list."],["for (const item of bag)","This loop visits every item in the list."]],checks:[{t:"The bag shows 3 items",auto:{run:j`return document.querySelectorAll('li').length>=3||/boomerang/i.test(text());`}},{t:"Uses a list [ ]",auto:{code:j`\[\s*['"]`}},Se],why:{q:"What is a list good for?",chips:["Keeping many things in order","Making one number","Changing colors"],good:[0]}},{id:"v15",unit:"forest",title:"Random: surprise chests",mentor:"saria",kind:"build",navi:"RANDOM lets the computer pick a surprise, like rolling a dice. Math.random() gives a random number between 0 and 1.",challenge:"Add a chest button that gives a random prize and puts it in the bag.",start:"pouch6",suggest:'Add an "Open a chest" button that picks a random prize from a list and adds it to the bag.',coach:["What prizes could be in the chest?","Where does the prize go?"],mock:{reply:"I added a prize list. Opening the chest picks a random prize and adds it to the bag.",code:"pouch7"},tour:[["Math.floor(Math.random() * prizes.length)","Pick a random spot in the list: 0, 1, 2, 3 or 4."],["bag.push(prize)","push adds the prize to the end of the bag list."]],checks:[{t:"Opening a chest adds an item",auto:{run:j`const n=document.querySelectorAll('li').length;clickText('chest');await wait(120);return document.querySelectorAll('li').length===n+1;`}},{t:"Uses Math.random",auto:{code:j`Math\.random`}},Se],why:{q:"Why is the prize different each time?",chips:["Math.random picks a surprise","The chest is broken","I clicked faster"],good:[0]}},{id:"vr3",unit:"forest",remix:!0,free:!0,title:"Remix: a treasure of your own",mentor:"saria",kind:"build",navi:"Free build! Make the treasure chest yours: a new prize, a new rule, a new look. One change at a time.",challenge:"Remix the chest app: change ONE thing.",start:"pouch7",magic:[["New prize: Lens of Truth",[["const prizes = ['Bombs', 'Hookshot', 'Fairy Bow', 'Magic Bean', 'Bottle'];","const prizes = ['Bombs', 'Hookshot', 'Fairy Bow', 'Magic Bean', 'Bottle', 'Lens of Truth'];"]]],["Start with 10 rupees",[["let rupees = 0;","let rupees = 10;"],['<span id="rupeeCount">0</span>','<span id="rupeeCount">10</span>']]],["Bigger hearts",[['<div id="hearts" style="font-size: 32px;"></div>','<div id="hearts" style="font-size: 48px;"></div>']]]],coach:["Which ONE thing will you change?","What will you click to test it?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"What did you change?",chips:["A prize","A rule","A look"],good:[0,1,2]}},{id:"v16",unit:"forest",title:"Timers: countdown!",mentor:"saria",kind:"build",navi:"A TIMER runs code later or again and again. setInterval runs something every few milliseconds. 1000 milliseconds = 1 second.",challenge:'Add a Rupee Rush button that counts down from 10 and says "Time\u2019s up!" at 0.',start:"pouch7",suggest:'Add a Start Rupee Rush button. It counts down from 10, one number each second, and says "Time\u2019s up!" at 0.',coach:["Count down from what number?","How fast should it count?","What happens at 0?"],mock:{reply:"I added a countdown with setInterval. It ticks every 1000 milliseconds and stops at 0.",code:"pouch8"},tour:[["setInterval","setInterval runs the steps again and again."],["clearInterval","clearInterval stops the timer."],["1000","1000 milliseconds is 1 second."]],checks:[{t:"The countdown starts",auto:{run:j`clickText('rush');await wait(1300);return /time:?\s*(9|8)\b/i.test(text());`,timeout:5e3}},{t:"Uses a timer",auto:{code:j`setInterval|setTimeout`}},Se],why:{q:"How does the countdown know when to tick?",chips:["setInterval every 1000 ms","It guesses","I click it"],good:[0]}},{id:"bv4",unit:"forest",boss:"phantomGanon",title:"Boss: Phantom Ganon",mentor:"saria",kind:"build",navi:"Phantom Ganon tricks heroes who open chests for free! Make the chest cost 5 rupees. 2 prompts max.",challenge:"The chest only opens if you have 5 rupees, and it costs 5 rupees.",start:"pouch8",limits:{maxPrompts:2},suggest:'Make the chest cost 5 rupees. If I have less than 5, say "You need 5 rupees to open it!"',coach:["How much should it cost?","What happens if you don\u2019t have enough?"],mock:{reply:"Now the chest checks if you have 5 rupees, takes them, then gives a prize.",code:"pouchP"},checks:[{t:"With 0 rupees the chest stays shut",auto:{run:j`const n=document.querySelectorAll('li').length;clickText('chest');await wait(120);return document.querySelectorAll('li').length===n;`}},{t:"With 5 rupees it opens",auto:{run:j`const b=document.querySelector('#rupeeButton');for(let i=0;i<5;i++)b.click();const n=document.querySelectorAll('li').length;clickText('chest');await wait(120);return document.querySelectorAll('li').length===n+1;`}},Se],why:{q:"Which building blocks did you use?",chips:["A condition and a variable","Only a loop","Nothing"],good:[0]}},{id:"v17",unit:"shadow",title:"Expected vs happened",mentor:"impa",kind:"build",navi:'Your AI helper wrote this app, and it made a mistake! AI can be confidently wrong. The best bug report says: "I expected ___, but ___ happened."',challenge:"Click the fairy. The number should go up, but does it? Tell the AI what you expected and what happened.",start:"dbg1",bugReport:!0,suggest:"I expected the number to go up when I click the fairy, but it stays at 0. Please fix it.",coach:["What did you expect to happen?","What happened instead?"],mock:{reply:"The code counted the fairies but never showed the new number. I added a line that updates the number.",code:"dbg1fix"},tour:[["count.textContent = fairies","This line was missing! It shows the number on the page."]],checks:[{t:"Two clicks shows 2",auto:{run:j`const f=document.querySelector('#fairy')||document.querySelector('button');f.click();f.click();await wait(100);return /\b2\b/.test(text());`}},Se],why:{q:'Why was "expected vs happened" a good bug report?',chips:["It told the AI exactly what was wrong","It was long","It used capital letters"],good:[0]}},{id:"bt2",unit:"shadow",trick:!0,title:"Beat the AI: one fix, one new bug",mentor:"impa",kind:"build",navi:"Dark Link\u2019s second trick: the AI fixes one bug but secretly breaks something else. That\u2019s why you test AGAIN after every fix.",challenge:"Ask the AI to fix the fairy counter. Then test it carefully. Catch the new bug and get it fixed too.",start:"dbg1",bugReport:!0,steps:[{goal:"Ask for the fix",suggest:"I expected the number to go up when I click the fairy, but it stays at 0. Please fix it.",mock:{reply:"Fixed! The number goes up now.",code:"dbgBreak"},spot:{q:"Test it: click the fairy 3 times. Does the number say 3?",yes:"Yes, it says 3",no:"No! It says 6",hintYes:"Click 3 times, slowly, and read the number. Is it really 3?",win:"Caught it! The fix worked, but now it counts by 2. One fix, one new bug. Tell the AI exactly what you saw."}},{goal:"Get the new bug fixed",suggest:"Now it counts by 2. I expected 1 more per click. Make it count by 1.",mock:{reply:"Oops! Now each click adds exactly 1.",code:"dbg1fix"}}],coach:["What did you expect?","What happened instead?"],checks:[{t:"Three clicks show 3",auto:{run:j`const f=document.querySelector('#fairy');f.click();f.click();f.click();await wait(100);return /\b3\b/.test(text());`}},{t:"I caught the new bug",auto:{spotted:!0}}],why:{q:"Why test again after the AI fixes something?",chips:["A fix can break something else","The AI never makes mistakes","Testing is boring"],good:[0]}},{id:"v18",unit:"shadow",title:"Read the error",mentor:"impa",kind:"build",navi:"The AI wrote this wrong: it made a typo! When code breaks, the computer leaves a clue called an ERROR. Code Quest turns it into kid language. Read it first!",challenge:'Click "Pick up a Deku Nut". Read the error card, then tell the AI what it says.',start:"dbg2",bugReport:!0,suggest:'When I click the button there is an error: "nutz is not defined". Please fix it.',coach:["What did the error say?","Which name was not defined?"],mock:{reply:"There was a typo: the code said nutz instead of nuts. I fixed the spelling.",code:"dbg2fix"},tour:[["nuts; // fixed","nutz was a typo. Computers need names spelled exactly the same every time."]],checks:[Qo("Clicking has no error now",j`const b=document.querySelector('#addNut')||document.querySelector('button');b.click();await wait(150);return true;`),{t:"The count goes up",auto:{run:j`const b=document.querySelector('#addNut')||document.querySelector('button');b.click();await wait(100);return /\b1\b/.test(text());`}},{t:"I read the error card before asking",auto:{readError:!0}}],why:{q:"What did the error tell you?",chips:["A name was spelled wrong","The computer was tired","Nothing useful"],good:[0]}},{id:"v19",unit:"shadow",title:"Ask, fix, test again",mentor:"impa",kind:"build",navi:"Not sure why something happens? Ask the AI to EXPLAIN the code. Then fix ONE thing, and TEST again after every change.",challenge:"The AI wrote a shop that lets you buy a 40-rupee shield with only 10 rupees. Ask Navi to explain, then fix it.",start:"dbg3",bugReport:!0,explain:"When you click Buy, the code takes away 40 rupees right away. It never checks if you HAVE 40 first, so 10 - 40 = -30!",suggest:'Only let me buy the shield if I have enough rupees. Otherwise say "Not enough rupees yet!"',coach:["What should happen if you don\u2019t have enough?","How many rupees does the shield cost?"],mock:{reply:"I added an if that checks you have enough rupees before buying.",code:"dbg3fix"},tour:[["if (rupees >= price)","Now the code checks before it buys."]],checks:[{t:"Rupees never go below 0",auto:{run:j`const b=document.querySelector('#buy')||document.querySelector('button');b.click();await wait(100);const n=Number((document.querySelector('#rupees')||{}).textContent);return n>=0;`}},{t:"I tested again after the fix"}],why:{q:"Why test after every change?",chips:["To catch new bugs right away","Because it\u2019s fun to click","It isn\u2019t needed"],good:[0]}},{id:"v20",unit:"shadow",title:"Plan in small steps",mentor:"kaepora",kind:"build",navi:"Hoo hoo! Big ideas are built from small steps, like climbing stairs. Plan the steps first, then build step 1.",challenge:"Put the Fairy Catch plan in order, then build step 1.",order:{items:["Show a field with a fairy and a jar","When I click the fairy, it flies to a random spot","Add a score that goes up for each catch","Add a 30-second timer","When time is up, show the final score"]},start:"catch0",suggest:"Show a fairy in the middle of the field and a jar in the corner.",coach:["Where should the fairy be?","Where does the jar go?"],mock:{reply:"I put a fairy in the middle of the field and a jar in the bottom corner.",code:"catch1"},checks:[{t:"The plan is in order",auto:{order:!0}},{t:"The fairy is on the field",auto:{run:j`return /🧚/.test(text())||!!document.querySelector('#fairy');`}},Se],why:{q:"Why build one small step first?",chips:["Small steps are easier to check","It\u2019s faster to skip planning","The AI likes it"],good:[0]}},{id:"v21",unit:"shadow",title:"Mini spec and test checklist",mentor:"kaepora",kind:"build",navi:'A SPEC is a tiny promise: "When I ___, ___ happens." Then a TEST CHECKLIST says how to check each promise.',challenge:"Write the spec for catching the fairy, build it, then pick good tests.",spec:{when:["I click the fairy","I press space","the timer ends"],then:["it flies to a random spot and my score goes up by 1","the screen turns red","nothing happens"],good:[0,0]},testPick:[["Click the fairy once: the score goes from 0 to 1",!0],["Click 3 times: the score is 3",!0],["The fairy moves after a click",!0],["The app looks cool",!1],["The code is long",!1]],start:"catch1",suggest:"When I click the fairy, it flies to a random spot and my score goes up by 1.",coach:["What happens to the score?","Where does the fairy go?"],mock:{reply:"I added a score. Clicking the fairy adds 1 and moves it to a random spot.",code:"catch2"},checks:[{t:"Clicking the fairy adds 1",auto:{run:j`const f=document.querySelector('#fairy');f.click();await wait(100);return /\b1\b/.test(text());`}},{t:"The fairy moves",auto:{run:j`const f=document.querySelector('#fairy');const a=f.style.left+f.style.top;f.click();await wait(100);return (f.style.left+f.style.top)!==a;`}},{t:"I picked good tests",auto:{tests:!0}}],why:{q:"What makes a good test?",chips:["You can check it with yes or no","It sounds nice","It is long"],good:[0]}},{id:"bv5",unit:"shadow",boss:"bongoBongo",title:"Boss: Bongo Bongo",mentor:"impa",kind:"build",navi:"Bongo Bongo hides in the dark! This app has TWO bugs. Use the Lens of Truth: read the error, then fix one bug per prompt.",challenge:"Fix the error first, then fix the magic so each look USES 1 magic.",start:"bongo0",limits:{oneChange:!0,readError:!0},steps:[{goal:"Bug 1: read the error and fix it",suggest:'There is an error: "Cannot read properties of null (reading textContent)". The code looks for secrett. Please fix it.',mock:{reply:'The code looked for "secrett" (two t\u2019s). I fixed it to "secret".',code:"bongo1"}},{goal:"Bug 2: magic goes UP instead of down",suggest:"I expected each look to use 1 magic, but the magic goes up. Make it go down and stop at 0.",mock:{reply:"Each look now uses 1 magic, and you can\u2019t look with 0 magic.",code:"bongo2"}}],coach:["What did the error say?","What did you expect to happen?"],checks:[Qo("Looking has no error",j`document.querySelector('#look').click();await wait(150);return true;`),{t:"Magic goes down and stops at 0",auto:{run:j`for(let i=0;i<4;i++)document.querySelector('#look').click();await wait(100);const m=Number(document.querySelector('#magic').textContent);return m>=0&&m<=3;`}}],why:{q:"How did you beat Bongo Bongo?",chips:["Read the error, fixed one bug at a time","Asked for everything at once","Gave up"],good:[0]}},{id:"v22",unit:"spirit",title:"Project: Greeting card",mentor:"malon",kind:"build",project:!0,navi:"Projects time! Make a card for someone you love. Start small: one change, test, then the next.",challenge:"When you click Open, show a message and make stars fall.",start:"card0",slot:"Have the most magical day ever! \u2728",suggest:'When I click Open, show "Have the most magical day ever!" inside and make star confetti fall.',coach:["What should the message say?","What should fall: stars, hearts or rupees?"],mock:{reply:"Clicking Open shows the message and drops 25 stars that fall and spin.",code:"card1"},checks:[{t:"Opening shows a message",auto:{run:j`const before=text();clickText('open');await wait(300);return text().length>before.length;`}},Se],why:{q:"What did you add to the card?",chips:["A click event that shows a message","A loop that makes stars","Both"],good:[0,1,2]}},{id:"v23",unit:"spirit",title:"Project: Pet clicker",mentor:"malon",kind:"build",project:!0,navi:"Malon\u2019s Cucco is hungry! A pet clicker uses variables (hunger) and events (clicks).",challenge:"When you click Feed, the hunger bar goes down and the cucco says Bawk!",start:"pet0",suggest:'When I click Feed, make the hunger bar go down by 10 and the cucco says "Bawk!"',coach:["How much should hunger go down?","What should the cucco say?"],mock:{reply:"Feeding lowers hunger by 10, shrinks the bar, and the cucco says Bawk!",code:"pet1"},checks:[{t:"Feeding shrinks the hunger bar",auto:{run:j`const f=document.querySelector('#hungerFill')||document.querySelector('.fill');const w=parseFloat(f.style.width);(document.querySelector('#feed')||document.querySelector('button')).click();await wait(100);return parseFloat(f.style.width)<w;`}},Se],why:{q:"Which variable changed?",chips:["hunger","the cucco emoji","the page title"],good:[0]}},{id:"v24",unit:"spirit",title:"Project: Times-table trial",mentor:"zelda",kind:"build",project:!0,navi:"You\u2019re great at math, so let\u2019s build a math game! It needs a condition: IF the answer is right, say Correct!",challenge:"Make Check work and show a new random question after a correct answer.",start:"quiz0",suggest:'When I press Check, say "Correct!" if my answer is right, add 1 to the score, and show a new random times-table question.',coach:["What happens when the answer is wrong?","Which numbers can the questions use?"],mock:{reply:"Check compares your answer with a \xD7 b. Right answers add a point and make a new random question.",code:"quiz1"},checks:[{t:"A right answer says Correct",auto:{run:j`const q=document.querySelector('#question').textContent.match(/(\d+)\s*[×x*]\s*(\d+)/);document.querySelector('#answer').value=q[1]*q[2];document.querySelector('#check').click();await wait(100);return /correct/i.test(text());`}},Se],why:{q:"How does the game know the answer is right?",chips:["It checks if guess equals a \xD7 b","It asks the AI","It guesses"],good:[0]}},{id:"v25",unit:"spirit",title:"Project: Drawing app",mentor:"zelda",kind:"build",project:!0,navi:"A drawing app listens to your pointer (mouse or finger): down, move, up. Let\u2019s paint like a Sheikah artist!",challenge:"Make lines appear when you drag on the canvas, in the color you picked.",start:"draw0",suggest:"Draw a line when I drag on the canvas with the mouse or my finger, using the color I picked.",coach:["How thick should the line be?","What happens when you pick a color?"],mock:{reply:"I listen for pointerdown, pointermove and pointerup to draw lines in your color.",code:"draw1"},checks:[{t:"Dragging draws a line",auto:{run:j`const c=document.querySelector('canvas');const r=c.getBoundingClientRect();const ev=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+x,clientY:r.top+y,bubbles:true}));ev('pointerdown',40,40);ev('pointermove',80,80);ev('pointermove',120,120);ev('pointerup',120,120);await wait(60);const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i]>0)return true;return false;`}},Se],why:{q:"Which events does drawing use?",chips:["pointer down, move and up","Only keys","Timers"],good:[0]}},{id:"v26",unit:"spirit",title:"Project: Story adventure",mentor:"impa",kind:"build",project:!0,navi:"A story adventure is a list of story parts. Each choice jumps to another part. You are the author!",challenge:"Make both choices work and lead to new story parts.",start:"story0",suggest:"Make the two choices work: each one shows a new part of the story with two new choices.",coach:["What happens on the left path?","How does the story end?"],mock:{reply:"I stored the story parts in an object. Each button jumps to the next part.",code:"story1"},checks:[{t:"A choice changes the story",auto:{run:j`const before=(document.querySelector('#text')||document.body).textContent;(document.querySelector('#choice1')||document.querySelector('button')).click();await wait(100);return (document.querySelector('#text')||document.body).textContent!==before;`}},Se],why:{q:"How does the story remember where you are?",chips:["A variable called part","It doesn\u2019t","A loop"],good:[0]}},{id:"v27",unit:"spirit",title:"Project: Ocarina music maker",mentor:"saria",kind:"build",project:!0,navi:"Sound is made of waves! WebAudio can make notes. Your five ocarina buttons each get their own pitch. Make up your own songs!",challenge:"Make each note button play its sound and add it to your song.",start:"music0",suggest:"When I click a note button, play its sound with WebAudio and add its symbol to my song.",coach:["What should the song line show?","How long should each note play?"],mock:{reply:"Each button plays its pitch with an oscillator and adds its symbol to your song.",code:"music1"},checks:[Qo("Clicking a note works with no errors",j`document.querySelector('.note').click();await wait(150);return (document.querySelector('#song')||{textContent:''}).textContent.length>0;`),{t:"I played my own 5-note song"}],why:{q:"What makes each note sound different?",chips:["Its pitch (frequency)","Its color","Its size"],good:[0]}},{id:"bt3",unit:"spirit",trick:!0,title:"Beat the AI: the explanation that fibs",mentor:"malon",kind:"build",navi:"Dark Link\u2019s sneakiest trick: the AI EXPLAINS something the code doesn\u2019t really do. Read the code yourself to check!",challenge:"Ask for the feeding behavior. The AI will brag about extra things. Read the code: are they really there?",start:"pet0",steps:[{goal:"Ask for feeding",suggest:'When I click Feed, make the hunger bar go down by 10 and the cucco says "Bawk!"',mock:{reply:"Done! Feeding lowers hunger, the cucco says Bawk, AND it plays a happy chirp sound.",code:"pet1"},spot:{q:"The AI says it plays a happy chirp sound. Open \u201C</> Code\u201D and look: is there any sound code?",yes:"Yes, I found sound code",no:"No! There\u2019s no sound code",hintYes:"Look for words like AudioContext or play(). Are they in the code?",win:"You beat Dark Link! The explanation fibbed: there is no sound. If you want the chirp, ask for it clearly.",openCode:!0}},{goal:"Ask for the chirp for real",suggest:"Play a short happy chirp sound when I click Feed.",mock:{reply:"Now there really is a chirp when you feed the cucco.",code:"pet1chirp"}}],coach:["What should the sound be like?","When should it play?"],checks:[{t:"Feeding still works",auto:{run:j`const f=document.querySelector('#hungerFill');const w=parseFloat(f.style.width);document.querySelector('#feed').click();await wait(100);return parseFloat(f.style.width)<w;`}},{t:"The chirp code is really there",auto:{code:j`createOscillator`}},{t:"I caught the fib",auto:{spotted:!0}}],why:{q:"How do you check what the AI says?",chips:["Read the code and test it myself","Believe the explanation","Ask it twice"],good:[0]}},{id:"bv6",unit:"spirit",boss:"twinrova",title:"Boss: Twinrova",mentor:"malon",kind:"build",navi:"Twinrova are twin witches of fire and ice! Make the pet clicker switch between a fire look and an ice look every 5 seconds. 3 prompts max.",challenge:"Every 5 seconds, switch the background between fire and ice.",start:"pet1",limits:{maxPrompts:3},suggest:"Every 5 seconds, switch the background between a fire look (orange) and an ice look (light blue).",coach:["How often should it switch?","What colors are fire and ice?"],mock:{reply:"A timer switches the page between fire and ice every 5 seconds.",code:"petT"},checks:[{t:"The look switches by itself",auto:{run:j`const a=document.body.className+getComputedStyle(document.body).backgroundImage;await wait(5400);return (document.body.className+getComputedStyle(document.body).backgroundImage)!==a;`,timeout:8e3,delay:100}},{t:"Feeding still works",auto:{run:j`const f=document.querySelector('#hungerFill');const w=parseFloat(f.style.width);document.querySelector('#feed').click();await wait(100);return parseFloat(f.style.width)<w;`}}],why:{q:"Which building block made it switch?",chips:["A timer","A list","A click"],good:[0]}},{id:"v28",unit:"tower",boss:"ganondorf",capstone:!0,free:!0,pickTemplate:"app",title:"Capstone: your own app",mentor:"zelda",kind:"build",project:!0,navi:"This is it, hero! Ganondorf thinks you can\u2019t build your OWN idea. Plan it, write a spec, build it one change at a time, and test it.",challenge:"Build your own app. Plan 3 steps, then build them one prompt at a time.",order:{free:!0},start:"own0",magic:[["Hero Training Log (example)","own1"]],suggest:"Make a Hero Training Log: show 4 training buttons. When I tap one, it gets a check mark and I earn a star.",coach:["What is your app for?","What happens when you tap something?","What is step 1 of your plan?"],mock:{reply:"I made a Hero Training Log with 4 training buttons. Each tap adds a check mark and a star.",code:"own1"},checks:[Qo("My app runs with no errors"),{t:"I built at least one step from my plan",auto:{builds:1}},{t:"I tested every part of my spec"}],why:{q:"What are you proudest of in your app?",chips:["My idea","How I planned it","How I fixed bugs"],good:[0,1,2]}},{id:"g1",unit:"fire",title:"The game loop and x, y",mentor:"darunia",kind:"build",game:!0,navi:"Every game has a GAME LOOP: update, draw, update, draw... about 60 times a second! Positions use x (across) and y (down). y gets BIGGER as you go down.",challenge:"Move Link to the middle of the room. The room is 480 wide and 320 tall.",start:"t0",suggest:"Put Link in the middle of the room.",coach:["What x and y are the middle?","Should Link move or start in the middle?"],mock:{reply:"I set Link\u2019s x to 226 and y to 146: the middle of the room, minus half of Link\u2019s size.",code:"t1"},tour:[["update(dt)","update changes things every frame."],["draw()","draw paints the picture every frame."],["x: 226","x = how far from the left edge."]],checks:[{t:"Link is near the middle",auto:{run:j`return link.x>170&&link.x<270&&link.y>100&&link.y<190;`}},De],why:{q:"Why is the middle y 146 and not 160?",chips:["Link is 28 tall, so we take away half (14)","Random number","Bigger y is higher up"],good:[0]}},{id:"g2",unit:"fire",title:"Movement and controls",mentor:"darunia",kind:"build",game:!0,navi:"To move, change x and y a little every frame. Speed \xD7 time = distance. Arrow keys on the Mac, the D-pad on the phone!",challenge:"Make Link walk with the arrow keys.",start:"t1",suggest:"Make Link walk with the arrow keys at speed 120.",coach:["How fast should Link walk?","Which keys should move him?"],mock:{reply:"Each frame I check the arrow keys and move Link by speed \xD7 dt.",code:"t2"},tour:[["Q.key('left')","True while the left key (or D-pad left) is held down."],["speed * dt","Speed \xD7 time = how far to move this frame."]],checks:[{t:"The right arrow moves Link right",auto:{run:j`const x=link.x;key('ArrowRight');await wait(500);keyup('ArrowRight');return link.x>x+20;`}},De],why:{q:"Why multiply speed by dt?",chips:["So he moves the same on fast and slow computers","To make it harder","No reason"],good:[0]}},{id:"g3",unit:"fire",title:"Collisions: walls",mentor:"darunia",kind:"build",game:!0,navi:"A COLLISION is when two boxes overlap. Games check boxes every frame. Walls should STOP Link, not let him walk through!",challenge:"Stop Link from walking through walls.",start:"t2",suggest:"Stop Link from walking through the walls.",coach:["What should happen when Link touches a wall?","Which things are walls?"],mock:{reply:"I used Q.move with the walls, so Link stops when he bumps into one.",code:"t3"},tour:[["Q.move(link, dx, dy, map.walls)","Move Link, but push him back out of any wall he bumps."]],checks:[{t:"Link can\u2019t walk through the left wall",auto:{run:j`key('ArrowLeft');await wait(2600);keyup('ArrowLeft');return link.x>=31;`,timeout:6e3}},De],why:{q:"How does the game know Link hit a wall?",chips:["It checks if their boxes overlap","It asks Link","Walls are magic"],good:[0]}},{id:"gr1",unit:"fire",remix:!0,free:!0,title:"Remix this game: change one thing",mentor:"darunia",kind:"build",game:!0,navi:"Free build! Game makers remix all the time. Change ONE thing about your game, then play it.",challenge:"Remix the temple: change one thing (speed, size, mood).",start:"t3",magic:[["Faster Link",[["const speed = 120; // pixels per second","const speed = 190; // pixels per second"]]],["Night in the temple",[[`    Q.drawMap(map);
`,`    Q.drawMap(map);
    Q.rect(0, 0, 480, 320, 'rgba(10, 10, 40, 0.35)'); // night!
`]]],["Bigger Link",[["const link = { x: 226, y: 146, w: 28, h: 28 };","const link = { x: 226, y: 146, w: 36, h: 36 };"]]]],coach:["Which ONE thing will you change?","How will it feel different to play?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"How did your change make the game feel?",chips:["Faster","Spookier","Different in another way"],good:[0,1,2]}},{id:"g4",unit:"fire",title:"Score: collect rupees",mentor:"darunia",kind:"build",game:!0,navi:"Games keep SCORE with a variable. When Link\u2019s box touches a rupee\u2019s box, the rupee disappears and the score goes up.",challenge:"Add rupees to the room. Touching one collects it and adds to the score.",start:"t3",suggest:"Put 6 rupees in the room. When Link touches one, it disappears and my score goes up by 1.",coach:["How many rupees?","How many points for each one?"],mock:{reply:"I put r letters in the room map. Touching a rupee marks it taken and adds 1 to score.",code:"t4"},tour:[["'#..r.......r..#'","Each r in the map is a rupee."],["Q.hit(link, r)","True when Link\u2019s box overlaps the rupee\u2019s box."]],checks:[{t:"Touching a rupee scores a point",auto:{run:j`const r=(map.items.r||[])[0];if(!r)return false;link.x=r.x+2;link.y=r.y+2;await wait(200);return score>=1;`}},De],why:{q:"What two things happen when Link touches a rupee?",chips:["It disappears and the score goes up","The game ends","Link grows"],good:[0]}},{id:"g5",unit:"fire",title:"Lives: hearts",mentor:"darunia",kind:"build",game:!0,navi:"HEARTS are lives. Getting hit takes one away, then Link is safe for a moment. At 0 hearts: Game Over, and you can try again.",challenge:"Give Link 3 hearts and add a Keese that costs a heart when it touches him.",start:"t4",suggest:"Give Link 3 hearts. Add a Keese that flies back and forth. Touching it costs one heart. At 0 hearts show Game Over.",coach:["How many hearts does Link start with?","What happens at 0 hearts?"],mock:{reply:"I added hearts, a flying Keese, a short safe time after a hit, and a Game Over screen.",code:"t5"},tour:[["hurtTime = 1.5","After a hit, Link is safe for 1.5 seconds."],["restart()","restart puts everything back to the start."]],checks:[{t:"Touching the Keese costs a heart",auto:{run:j`link.x=keese.x;link.y=keese.y;await wait(150);return hearts===2;`}},De],why:{q:"Why is Link safe for a moment after a hit?",chips:["So one touch doesn\u2019t take all hearts at once","To be mean","It\u2019s a bug"],good:[0]}},{id:"bg1",unit:"fire",boss:"volvagia",title:"Boss: Volvagia",mentor:"darunia",kind:"build",game:!0,navi:"Volvagia makes lava bubble up! Add lava tiles: touching lava costs a heart and sends Link back to the start. 3 prompts max, and the game must still be winnable.",challenge:"Add a row of lava that hurts Link and sends him back to the start.",start:"t5",limits:{maxPrompts:3},suggest:"Add 3 lava tiles in the middle of the room. Touching lava costs a heart and sends Link back to the start.",coach:["Where should the lava go?","What happens when Link touches it?"],mock:{reply:"I added ^ lava tiles to the map. Touching lava costs a heart and moves Link back to the start.",code:"tV"},checks:[{t:"Lava hurts and sends Link back",auto:{run:j`const l=(map.items['^']||[])[0];if(!l)return false;link.x=l.x+2;link.y=l.y+2;await wait(150);return hearts<3&&link.x<80;`}},{t:"I can still collect every rupee"}],why:{q:"How did you keep the game fair?",chips:["I made sure you can walk around the lava","I added more lava","I didn\u2019t test it"],good:[0]}},{id:"g6",unit:"water",title:"Enemies with simple AI",mentor:"ruto",kind:"build",game:!0,navi:"Game AI can be simple: IF Link is close, move toward him. IF the enemy is left of Link, move right. That\u2019s it!",challenge:"Make the Keese chase Link when he gets close.",start:"t5",suggest:"When Link is closer than 160 pixels, make the Keese fly toward him.",coach:['How close is "close"?',"How fast should it chase?"],mock:{reply:"If Link is within 160 pixels, the Keese moves toward him. Otherwise it flies back and forth.",code:"t6"},tour:[["Q.dist(link, keese) < 160","Measure the distance between them."],["if (keese.x < link.x)","If the Keese is left of Link, move right."]],checks:[{t:"The Keese chases when close",auto:{run:j`keese.x=link.x+100;keese.y=link.y;const d=Math.abs(keese.x-link.x);await wait(400);return Math.abs(keese.x-link.x)<d-5;`}},De],why:{q:"How does the Keese decide which way to go?",chips:["It compares its x and y with Link\u2019s","It flies randomly","It reads your mind"],good:[0]}},{id:"g7",unit:"water",title:"Many enemies: lists",mentor:"ruto",kind:"build",game:!0,navi:"Two enemies? Ten? Put them in a LIST and use one loop to move them all. Change the list, change the game!",challenge:"Turn the one Keese into a list of 3 enemies: 2 Keese and an Octorok.",start:"t6",suggest:"Make a list of enemies: 2 Keese and 1 Octorok that walks up and down. Each one costs a heart when touched.",coach:["Which enemies should be in the list?","How should the Octorok move?"],mock:{reply:"I made an enemies list and one loop that moves every enemy and checks if it touches Link.",code:"t7"},tour:[["const enemies = [","A list of enemy objects."],["for (const e of enemies)","One loop moves every enemy."]],checks:[{t:"There are 3 or more enemies",auto:{run:j`return Array.isArray(enemies)&&enemies.length>=3;`}},De],why:{q:"Why use a list for enemies?",chips:["One loop can handle all of them","Lists are faster to type","No reason"],good:[0]}},{id:"gr2",unit:"water",remix:!0,free:!0,title:"Remix: tune the challenge",mentor:"ruto",kind:"build",game:!0,navi:"Free build! Make your game a little harder or easier. Change one number and play it again.",challenge:"Tune the challenge: change ONE thing about the enemies or hearts.",start:"t7",magic:[["One more Keese",[[`  { kind: 'octorok', x: 300, y: 90, w: 28, h: 28, vx: 0, vy: 50 }
];`,`  { kind: 'octorok', x: 300, y: 90, w: 28, h: 28, vx: 0, vy: 50 },
  { kind: 'keese', x: 240, y: 60, w: 26, h: 20, vx: 110, vy: 0 }
];`]]],["Faster chasing",[["if (e.x < link.x) e.x = e.x + 60 * dt;","if (e.x < link.x) e.x = e.x + 90 * dt;"]]],["5 hearts",[["let hearts = 3;","let hearts = 5;"],[`  hearts = 3;
  score = 0;`,`  hearts = 5;
  score = 0;`],[`for (let i = 0; i < 3; i++) {
      Q.sprite('heart', 390 + i * 28`,`for (let i = 0; i < 5; i++) {
      Q.sprite('heart', 334 + i * 28`]]]],coach:["Harder or easier?","Which ONE number will you change?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"Is your game harder or easier now?",chips:["Harder","Easier","Just different"],good:[0,1,2]}},{id:"g8",unit:"water",title:"Levels: a second room",mentor:"ruto",kind:"build",game:!0,navi:"LEVELS are like rooms in a temple. A list of room maps, a door, and a loadLevel function that sets up the next room.",challenge:"Add a door that takes Link to a second room.",start:"t7",suggest:"Add a door on the right wall. Walking into it takes Link to a second room with new rupees and enemies.",coach:["Where should the door be?","What is in the second room?"],mock:{reply:"I made a ROOMS list, a D door tile, and loadLevel to set up each room with its rupees and enemies.",code:"t8"},tour:[["const ROOMS = [","A list of room maps: one per level."],["function loadLevel(n)","Sets up room number n."]],checks:[{t:"The door leads to room 2",auto:{run:j`const d=(map.items.D||[])[0];if(!d)return false;link.x=d.x-2;link.y=d.y+2;await wait(200);return level===1;`}},De],why:{q:"What does loadLevel do?",chips:["Sets up a new room","Ends the game","Plays music"],good:[0]}},{id:"g9",unit:"water",title:"Sound and music",mentor:"ruto",kind:"build",game:!0,navi:"Sound makes games feel alive! A ding for rupees, an ouch for hits, and background music. Our tunes are original, made just for Code Quest.",challenge:"Add sounds for rupees, hits and doors, and play the temple music.",start:"t8",suggest:"Play a sound when I collect a rupee, get hit or go through a door, and play the temple music.",coach:["Which moments need a sound?","Should music loop?"],mock:{reply:"I added Q.sound for rupees, hits, doors and losing, and started the temple music.",code:"t9"},tour:[["Q.sound('rupee')","Plays a short rupee sound."],["Q.music('temple')","Starts background music."]],checks:[{t:"Collecting a rupee plays a sound",auto:{run:j`const r=(map.items.r||[])[0];link.x=r.x+2;link.y=r.y+2;await wait(250);return true;`,sound:!0}},{t:"Uses music",auto:{code:j`Q\.music\(`}},De],why:{q:"Why do games use sound?",chips:["It tells you what happened","It makes the game slower","It is required"],good:[0]}},{id:"g10",unit:"water",title:"Juice: sparkles and shakes",mentor:"ruto",kind:"build",game:!0,navi:"JUICE is the extra fun: sparkles, screen shake, a fairy following you. Small touches make a game feel AMAZING.",challenge:"Add sparkles for rupees, a screen shake for hits, and Navi following Link.",start:"t9",suggest:"Add sparkles when I collect a rupee, shake the screen when Link gets hit, and make Navi follow Link.",coach:["Which ONE juice should we add first?","What color should the sparkles be?"],mock:{reply:"I added rupee sparkles, a screen shake and red flash on hits, and Navi gliding next to Link.",code:"t10"},tour:[["Q.particles","Makes a burst of sparkles."],["Q.shake(6, 0.3)","Shake the screen 6 pixels for 0.3 seconds."],["(link.x + 26 - navi.x) * 3 * dt","Navi moves part of the way to Link each frame: smooth following!"]],checks:[{t:"Navi is in the game",auto:{run:j`return typeof navi!=='undefined';`}},{t:"Uses sparkles or shake",auto:{code:j`Q\.particles|Q\.shake`}},De],why:{q:"What does juice add to a game?",chips:["It makes it feel fun and alive","More rules","More bugs"],good:[0]}},{id:"bg2",unit:"water",boss:"morpha",title:"Boss: Morpha",mentor:"ruto",kind:"build",game:!0,navi:"Morpha is a water tentacle that rises and sinks! Add it with a pattern (use Math.sin for smooth up-and-down). 3 prompts max.",challenge:"Add Morpha: a water tentacle that grows tall and short again and again. Touching it costs a heart.",start:"t10",limits:{maxPrompts:3},suggest:"Add Morpha, a water tentacle at the bottom middle that grows tall and short in a pattern. Touching it costs a heart.",coach:["Where should Morpha be?","How fast should it grow and shrink?"],mock:{reply:"Morpha rises and sinks using Math.sin, and touching it costs a heart.",code:"tM"},checks:[{t:"Morpha moves",auto:{run:j`const h=morpha.h;await wait(400);return morpha.h!==h;`}},De],why:{q:"What made the pattern smooth?",chips:["Math.sin goes up and down smoothly","Random numbers","Clicking"],good:[0]}},{id:"g11",unit:"gerudo",title:"Menus and saving",mentor:"kaepora",kind:"build",game:!0,navi:"Hoo! Real games have a TITLE SCREEN and remember your BEST score. Q.save and Q.load keep a tiny save for your game.",challenge:"Add a title screen and save the best score.",start:"t10",suggest:'Start on a title screen that says "Temple Adventure" and "Press A to start". Save my best score with Q.save and show it on the title.',coach:["What should the title screen say?","What should the game remember?"],mock:{reply:"There\u2019s now a title screen, and the best score is saved with Q.save and loaded with Q.load.",code:"t11"},tour:[["let screen = 'title'","A variable for which screen we are on."],["Q.save('best', best)","Save the best score."]],checks:[{t:"Starts on the title, A starts the game",auto:{run:j`const a=screen==='title';key('Space');await wait(250);return a&&screen==='play';`}},De],why:{q:"How does the game remember your best score?",chips:["Q.save stores it, Q.load reads it","It writes it on paper","It doesn\u2019t"],good:[0]}},{id:"gr3",unit:"gerudo",remix:!0,free:!0,title:"Remix: make it feel epic",mentor:"kaepora",kind:"build",game:!0,navi:"Hoo! Free build! Change the feel of your game: the title, the music, the sparkles. One change at a time.",challenge:"Make your game feel more epic: change ONE thing.",start:"t11",magic:[["Golden title",[["Q.text('Temple Adventure', 240, 180, { size: 34, align: 'center', color: '#ffe066' });","Q.text('Temple Adventure', 240, 180, { size: 40, align: 'center', color: '#ffd43b' });"]]],["Boss music",[["Q.music('temple');","Q.music('boss');"]]],["Big red sparkles",[["Q.particles(r.x + 16, r.y + 16, { color: '#7cf29a', count: 18 }); // sparkles!","Q.particles(r.x + 16, r.y + 16, { color: '#ff6b6b', count: 30 }); // big red sparkles!"]]]],coach:["What will make it feel epic?","Which ONE change first?"],checks:[{t:"I made one change",auto:{builds:1}},{t:"I tested my change"}],why:{q:"What made it feel more epic?",chips:["The look","The sound","The sparkles"],good:[0,1,2]}},{id:"g12",unit:"gerudo",title:"New game type: platformer",mentor:"kaepora",kind:"build",game:!0,navi:"Platformers have GRAVITY: every frame, Link falls a little faster. Jumping gives him an upward push. Try the new template!",challenge:"Make Link jump higher.",start:"p0",suggest:"Make Link jump higher.",coach:["How much higher?","Should gravity change too, or just the jump?"],mock:{reply:"I changed jumpPower from 330 to 440, so Link jumps higher.",code:"p1"},tour:[["const gravity = 900","Gravity pulls Link down every frame."],["link.vy = -jumpPower","A jump is an upward push (negative y is up!)."]],checks:[{t:"The jump is stronger",auto:{run:j`return typeof jumpPower!=='undefined'&&jumpPower>330;`}},De],why:{q:"Why is a jump a NEGATIVE number?",chips:["Up means smaller y","Negative is faster","It\u2019s a bug"],good:[0]}},{id:"g13",unit:"gerudo",title:"New game type: arcade shooter",mentor:"kaepora",kind:"build",game:!0,navi:"Arcade games get HARDER as you play. Here, Navi defends the forest. Let\u2019s make enemies come faster as the score grows!",challenge:"Make the Keese come faster as your score goes up.",start:"s0",suggest:"Make the Keese come faster and faster as my score goes up.",coach:["How much faster?","Should there be a fastest limit?"],mock:{reply:"I replaced the fixed timer with spawnTimer. The higher your score, the faster Keese appear (with a limit).",code:"s1"},tour:[["Math.max(0.35,","Never faster than one every 0.35 seconds: a limit keeps it fair."]],checks:[{t:"Enemies spawn faster at a high score",auto:{run:j`score=200;await wait(1600);return enemies.length>=2;`,timeout:5e3}},De],why:{q:"Why add a fastest limit?",chips:["So the game stays possible","To make it slow","No reason"],good:[0]}},{id:"g14",unit:"gerudo",title:"New game type: puzzle match",mentor:"kaepora",kind:"build",game:!0,navi:"Puzzle games use a GRID: rows and columns, like a times table! A 6 \xD7 6 grid has 36 cells. Line up 3 rupees to clear them.",challenge:"Make every matched rupee worth 3 points.",start:"m0",suggest:"Make each matched rupee worth 3 points.",coach:["How many points per rupee?","Should bigger matches give a bonus?"],mock:{reply:"Now score goes up by cleared \xD7 3, so each matched rupee is worth 3 points.",code:"m1"},tour:[["cleared * 3","3 points for every cleared rupee. Clear 4? That\u2019s 12 points!"]],checks:[{t:"Matches score 3 each",auto:{code:j`\*\s*3\b`}},De],why:{q:"If you clear 5 rupees, how many points?",chips:["15","5","8"],good:[0]}},{id:"bg3",unit:"gerudo",boss:"darkLink",title:"Boss: Dark Link",mentor:"kaepora",kind:"build",game:!0,navi:"Dark Link copies everything you do, like a mirror! Make a shadow Link who moves the opposite way left and right. 3 prompts max.",challenge:"Add Dark Link who mirrors Link\u2019s moves. Touching him costs a heart.",start:"t11",limits:{maxPrompts:3},suggest:"Add Dark Link. He moves the opposite way when I move left or right, and the same way up and down. Touching him costs a heart.",coach:["How should Dark Link copy Link?","What happens when they touch?"],mock:{reply:"Dark Link moves by -dx and dy, like a mirror. Touching him costs a heart.",code:"tD"},checks:[{t:"Dark Link mirrors Link",auto:{run:j`screen='play';const x=dark.x;key('ArrowRight');await wait(400);keyup('ArrowRight');return dark.x<x;`}},De],why:{q:"How did you make the mirror move?",chips:["Used -dx for Dark Link","Random moves","Copied the art"],good:[0]}},{id:"g15",unit:"gerudo",title:"Polish and share",mentor:"zelda",kind:"build",game:!0,share:!0,navi:"A finished game needs an ENDING! Then download it as one file and add it to your gallery, so you can play it on the phone too.",challenge:"Show a victory screen when the last room is cleared. Then export your game.",start:"t11",suggest:"When I collect all the rupees in the last room, show a victory screen with an open treasure chest.",coach:["What should the victory screen say?","When exactly do you win?"],mock:{reply:"When every rupee in the last room is collected, a victory screen shows an open chest.",code:"t15"},checks:[{t:"Clearing the last room wins",auto:{run:j`screen='play';loadLevel(ROOMS.length-1);for(const r of rupees)r.taken=true;await wait(250);return won===true;`}},{t:"I downloaded my game or added it to the gallery",auto:{shared:!0}}],why:{q:"Why does a game need an ending?",chips:["So the player feels they won","To stop the music","It doesn\u2019t"],good:[0]}},{id:"g16",unit:"castle",boss:"ganondorf",capstone:!0,free:!0,pickTemplate:"game",title:"Capstone: a temple of your own",mentor:"zelda",kind:"build",game:!0,share:!0,navi:"Ganondorf waits at the top of his castle! Design YOUR temple: plan the rooms, enemies and the final boss. Build it one change at a time.",challenge:"Plan your temple, then build it. Add a final room with Ganondorf.",order:{free:!0},start:"t15",suggest:"Add a third room where Ganondorf floats and throws fireballs at Link every 2 seconds. Collecting all the rupees there seals him away.",coach:["What does your final room look like?","How does the boss attack?","How do you win?"],mock:{reply:"I added a final room with Ganondorf. He drifts and throws fireballs every 2 seconds. Collect every rupee to win!",code:"tG"},magic:[["Add Ganondorf\u2019s room","tG"],["Add Dark Link","tD"]],checks:[Qo("My game runs with no errors"),{t:"I built at least one step of my plan",auto:{builds:1}},De],why:{q:"What are you proudest of in your temple?",chips:["The level design","The boss","How I fixed bugs"],good:[0,1,2]}}],ys={vibe:{name:"Vibe Coding Trail",blurb:"Build apps by playing songs (prompts) to your AI helper."},game:{name:"Game Builder Trail",blurb:"Build ONE game of your own, step by step."}},jt=[{id:"hi",name:"Hi button",kind:"app",code:"hi2",magic:[["Say a different greeting","hiD1"],["Bigger, golden greeting","hi3"]]},{id:"pouch",name:"Adventure pouch",kind:"app",code:"pouch8",magic:[["Chest costs 5 rupees","pouchP"]]},{id:"pet",name:"Pet clicker",kind:"app",code:"pet1",magic:[["Fire and ice every 5 seconds","petT"]]},{id:"card",name:"Greeting card",kind:"app",code:"card1",magic:[]},{id:"quiz",name:"Math quiz",kind:"app",code:"quiz1",magic:[]},{id:"draw",name:"Drawing app",kind:"app",code:"draw1",magic:[]},{id:"story",name:"Story adventure",kind:"app",code:"story1",magic:[]},{id:"music",name:"Music maker",kind:"app",code:"music1",magic:[]},{id:"temple",name:"Temple adventure",kind:"game",code:"tTemple",file:"temple-adventure.html",magic:[["Faster Link",[["const speed = 120; // pixels per second","const speed = 180; // pixels per second"]]],["5 hearts",[["let hearts = 3;","let hearts = 5;"],[`  hearts = 3;
  score = 0;`,`  hearts = 5;
  score = 0;`]]],["Boss music",[["Q.music('temple');","Q.music('boss');"]]],["Faster Keese",[["vx: 90, vy: 0","vx: 150, vy: 0"]]]]},{id:"platformer",name:"Platformer",kind:"game",code:"pPolish",file:"platformer.html",magic:[["Jump higher",[["const jumpPower = 330;","const jumpPower = 440;"]]]]},{id:"shooter",name:"Arcade shooter",kind:"game",code:"sPolish",file:"arcade-shooter.html",magic:[["Faster Keese",[["speed: Q.rand(50, 90)","speed: Q.rand(80, 130)"]]]]},{id:"match",name:"Puzzle match",kind:"game",code:"mPolish",file:"puzzle-match.html",magic:[["3 points per rupee",[["score = score + cleared;","score = score + cleared * 3;"]]]]}];_e();var cr=[];function ws(e){cr.push(e)}function we(e,t={}){for(let o of cr)try{o(e,t)}catch{}try{window.dispatchEvent(new CustomEvent("cq-hook",{detail:{type:e,data:t}}))}catch{}}Fe();rt();function Z(e,t,o){let a=e;for(let[n,i]of t){let r=a.indexOf(n);if(r<0)throw new Error("Patch failed in "+(o||"?")+": "+n.slice(0,60));a=a.slice(0,r)+i+a.slice(r+n.length)}return a}var R={};R.hi0=`<!DOCTYPE html>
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
</html>`;R.hi1=Z(R.hi0,[[`    const message = document.getElementById('message');
`,`    const message = document.getElementById('message');

    // When the button is clicked, show a greeting
    button.addEventListener('click', function () {
      message.textContent = 'Hi, hero!';
    });
`]],"hi1");R.hi2=Z(R.hi1,[["background: #f2c94c; cursor: pointer; }","background: #2f9e44; color: white; cursor: pointer; }"]],"hi2");R.hi2messy=Z(R.hi2,[["<title>Hi Button</title>","<title>Super Mega Button</title>"],["background: #1d3b2a;","background: #3b1d3a;"],["<h1>My First App</h1>","<h1>SUPER MEGA APP!!!</h1>"],['<button id="hiButton">Click me</button>','<button id="hi-button">PRESS ME NOW</button>'],["message.textContent = 'Hi, hero!';","message.textContent = 'HELLO HELLO HELLO';"]],"hi2messy");R.hi3=Z(R.hi2,[["#message { font-size: 28px; margin-top: 24px; }","#message { font-size: 44px; margin-top: 24px; color: #ffe066; }"]],"hi3");R.hiD1=Z(R.hi2,[["message.textContent = 'Hi, hero!';","message.textContent = 'Welcome to Goron City!';"]],"hiD1");R.hiD2=Z(R.hiD1,[["background: #2f9e44; color: white;","background: #d9480f; color: white;"]],"hiD2");R.pouch0=`<!DOCTYPE html>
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
</html>`;R.pouch1=Z(R.pouch0,[[`    const rupeeCount = document.getElementById('rupeeCount');
`,`    const rupeeCount = document.getElementById('rupeeCount');

    // A variable is a box that remembers a value
    let rupees = 0;
`],["      // Nothing happens yet!",`      rupees = rupees + 1;            // put one more rupee in the box
      rupeeCount.textContent = rupees; // show the new number`]],"pouch1");R.pouch2=Z(R.pouch1,[["  <\/script>",`
    // Pressing the space bar also collects a rupee
    document.addEventListener('keydown', function (event) {
      if (event.code === 'Space') {
        rupeeButton.click();
      }
    });
  <\/script>`]],"pouch2");R.pouch3=Z(R.pouch2,[['  <p class="count">Rupees: <span id="rupeeCount">0</span></p>',`  <p class="count">Rupees: <span id="rupeeCount">0</span></p>
  <p id="shopMessage"></p>`],[`    const rupeeCount = document.getElementById('rupeeCount');
`,`    const rupeeCount = document.getElementById('rupeeCount');
    const shopMessage = document.getElementById('shopMessage');
`],["      rupeeCount.textContent = rupees; // show the new number",`      rupeeCount.textContent = rupees; // show the new number

      // A condition: only true when we have 10 or more
      if (rupees >= 10) {
        shopMessage.textContent = 'You can buy a shield! \u{1F6E1}\uFE0F';
      }`]],"pouch3");R.pouch4=Z(R.pouch3,[["  <h1>Link's Adventure Pouch</h1>",`  <h1>Link's Adventure Pouch</h1>
  <div id="hearts" style="font-size: 32px;"></div>`],[`    const shopMessage = document.getElementById('shopMessage');
`,`    const shopMessage = document.getElementById('shopMessage');
    const hearts = document.getElementById('hearts');

    // A loop repeats: draw 5 hearts
    for (let i = 0; i < 5; i++) {
      hearts.textContent = hearts.textContent + '\u2764\uFE0F';
    }
`]],"pouch4");R.pouchB=Z(R.pouch4,[[`        shopMessage.textContent = 'You can buy a shield! \u{1F6E1}\uFE0F';
      }`,`        shopMessage.textContent = 'You can buy a shield! \u{1F6E1}\uFE0F';
      }
      if (rupees >= 20) {
        shopMessage.textContent = 'You found the Zora Sapphire! \u{1F499}';
      }`]],"pouchB");R.pouch5=Z(R.pouch4,[[`    // A loop repeats: draw 5 hearts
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
  <button class="small" id="healButton">Heal \u2764\uFE0F</button>`]],"pouch5");R.pouch6=Z(R.pouch5,[['  <p id="shopMessage"></p>',`  <p id="shopMessage"></p>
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
`]],"pouch6");R.pouch7=Z(R.pouch6,[["  <h2>My bag</h2>",`  <button class="small" id="chestButton">Open a chest \u{1F381}</button>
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
`]],"pouch7");R.pouch8=Z(R.pouch7,[["  <h2>My bag</h2>",`  <button class="small" id="rushButton">Start Rupee Rush \u23F1\uFE0F</button>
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
`]],"pouch8");R.pouchP=Z(R.pouch8,[["      const prize = prizes[Math.floor(Math.random() * prizes.length)];",`      // The chest costs 5 rupees
      if (rupees < 5) {
        document.getElementById('chestMessage').textContent = 'You need 5 rupees to open it!';
        return;
      }
      rupees = rupees - 5;
      rupeeCount.textContent = rupees;
      const prize = prizes[Math.floor(Math.random() * prizes.length)];`]],"pouchP");R.dbg1=`<!DOCTYPE html>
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
</html>`;R.dbg1fix=Z(R.dbg1,[["      fairies = fairies + 1;",`      fairies = fairies + 1;
      count.textContent = fairies; // show the new number on the page`]],"dbg1fix");R.dbg2=`<!DOCTYPE html>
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
</html>`;R.dbg2fix=Z(R.dbg2,[["      nutsText.textContent = nutz;","      nutsText.textContent = nuts; // fixed the typo: nutz -> nuts"]],"dbg2fix");R.dbg3=`<!DOCTYPE html>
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
</html>`;R.dbg3fix=Z(R.dbg3,[[`      rupees = rupees - price;
      document.getElementById('rupees').textContent = rupees;
      document.getElementById('note').textContent = 'You bought the shield!';`,`      // Only buy if we have enough rupees
      if (rupees >= price) {
        rupees = rupees - price;
        document.getElementById('rupees').textContent = rupees;
        document.getElementById('note').textContent = 'You bought the shield!';
      } else {
        document.getElementById('note').textContent = 'Not enough rupees yet!';
      }`]],"dbg3fix");R.bongo0=`<!DOCTYPE html>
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
</html>`;R.bongo1=Z(R.bongo0,[["document.getElementById('secrett')","document.getElementById('secret')"]],"bongo1");R.bongo2=Z(R.bongo1,[[`      magic = magic + 1;
      document.getElementById('magic').textContent = magic;`,`      if (magic <= 0) {
        document.getElementById('secret').textContent = 'No magic left!';
        return;
      }
      magic = magic - 1; // each look USES magic
      document.getElementById('magic').textContent = magic;`]],"bongo2");R.catch0=`<!DOCTYPE html>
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
</html>`;R.catch1=Z(R.catch0,[["  #field {",`  #fairy { position: absolute; font-size: 40px; cursor: pointer; left: 140px; top: 100px; }
  #jar { position: absolute; font-size: 44px; right: 10px; bottom: 6px; }
  #field {`],['  <div id="field"></div>',`  <div id="field">
    <div id="fairy">\u{1F9DA}</div>
    <div id="jar">\u{1FAD9}</div>
  </div>`]],"catch1");R.catch2=Z(R.catch1,[['  <div id="field">',`  <p>Score: <b id="score">0</b></p>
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
`]],"catch2");R.card0=`<!DOCTYPE html>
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
</html>`;R.card1=Z(R.card0,[["  #inside {",`  .star { position: fixed; top: -30px; font-size: 26px; animation: fall 3s linear forwards; }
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
`]],"card1");R.pet0=`<!DOCTYPE html>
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
</html>`;R.pet1=Z(R.pet0,[[`    const speech = document.getElementById('speech');
`,`    const speech = document.getElementById('speech');

    // Feeding makes the cucco less hungry
    document.getElementById('feed').addEventListener('click', function () {
      hunger = Math.max(0, hunger - 10);
      hungerFill.style.width = hunger + '%';
      speech.textContent = 'Bawk! \u{1F49B}';
    });
`]],"pet1");R.petT=Z(R.pet1,[["  #speech {",`  body.fire { background: linear-gradient(#ffb199, #ff6b3d); }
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
`]],"petT");R.quiz0=`<!DOCTYPE html>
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
</html>`;R.quiz1=Z(R.quiz0,[[`    let score = 0;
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
`]],"quiz1");R.draw0=`<!DOCTYPE html>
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
</html>`;R.draw1=Z(R.draw0,[[`    let color = '#16a34a';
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
`]],"draw1");R.story0=`<!DOCTYPE html>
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
</html>`;R.story1=Z(R.story0,[["    // The story choices don't do anything yet",`    // Each part of the story has text and two choices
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
    document.getElementById('choice2').addEventListener('click', function () { show(story[part].b[1]); });`]],"story1");R.music0=`<!DOCTYPE html>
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
</html>`;R.music1=Z(R.music0,[[`    const pitches = { A: 293.7, down: 349.2, right: 440, left: 493.9, up: 587.3 };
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
`]],"music1");R.own0=`<!DOCTYPE html>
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
</html>`;R.own1=Z(R.own0,[["<title>My Own App</title>","<title>Hero Training Log</title>"],[`  <h1>My Own App</h1>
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
    }`]],"own1");R.lamp0=`<!DOCTYPE html>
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
</html>`;R.lamp1=Z(R.lamp0,[["  body { font-family: sans-serif; background: #101828; color: #f8fafc; text-align: center; padding: 40px; }",`  body { font-family: sans-serif; background: #101828; color: #f8fafc; text-align: center; padding: 40px; }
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
    });`]],"lamp1");R.hiMis=Z(R.hi2,[["  #message { font-size: 28px; margin-top: 24px; }",`  h1 { font-size: 60px; }
  #message { font-size: 48px; margin-top: 24px; }`]],"hiMis");R.hiBig=Z(R.hi2,[["button { font-size: 24px; padding: 14px 28px;","button { font-size: 34px; padding: 26px 52px;"]],"hiBig");R.pouch4three=Z(R.pouch4,[[`    // A loop repeats: draw 5 hearts
    for (let i = 0; i < 5; i++) {`,`    // A loop repeats: draw 3 hearts
    for (let i = 0; i < 3; i++) {`]],"pouch4three");function bs(e){let t=`
<div style="position:fixed;right:12px;bottom:12px;padding:10px 14px;border-radius:14px;background:#a855f7;color:#fff;font:700 16px sans-serif;transform:rotate(-6deg);box-shadow:0 6px 20px rgba(0,0,0,.4);z-index:9">\u2728 A surprise purple square! (I guessed) \u2728</div>
<style>body { background: repeating-linear-gradient(45deg, #4c1d95 0 22px, #5b21b6 22px 44px) !important; }</style>
`;return e.includes("</body>")?e.replace("</body>",t+"</body>"):e+t}function dr(e){let t=`
<script>
// The AI guessed: it added purple sparkles instead of what you asked for
Q.every(0.3, function () { Q.particles(Q.rand(20, 460), Q.rand(20, 300), { color: '#c084fc', count: 10 }); });
<\/script>
`;return e.includes("</body>")?e.replace("</body>",t+"</body>"):e+t}R.pouch4two=Z(R.pouch4,[["    for (let i = 0; i < 5; i++) {","    for (let i = 0; i < 2; i++) {"]],"pouch4two");R.dbgBreak=Z(R.dbg1,[["      fairies = fairies + 1;",`      fairies = fairies + 2;
      count.textContent = fairies; // show the new number on the page`]],"dbgBreak");R.pet1chirp=Z(R.pet1,[["      speech.textContent = 'Bawk! \u{1F49B}';",`      speech.textContent = 'Bawk! \u{1F49B}';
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

    // Feeding makes the cucco less hungry`]],"pet1chirp");var zt=R;var ae={};ae.t0=`<!DOCTYPE html>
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
</html>`;ae.t1=Z(ae.t0,[["const link = { x: 40, y: 40, w: 28, h: 28 };","const link = { x: 226, y: 146, w: 28, h: 28 }; // the middle: (480 - 28) / 2 = 226 and (320 - 28) / 2 = 146"]],"t1");ae.t2=Z(ae.t1,[[`    // dt is how many seconds passed since the last frame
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
  },`],["    Q.sprite('link', link.x, link.y, link.w, link.h);","    Q.sprite('link', link.x, link.y, link.w, link.h, { walk: link.walking, flip: link.flip });"]],"t2");ae.t3=Z(ae.t2,[[`    link.x = link.x + dx;
    link.y = link.y + dy;`,`    // Move, but stop at the walls
    Q.move(link, dx, dy, map.walls);`]],"t3");ae.t4=Z(ae.t3,[[`const ROOM = [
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
`]],"t4");ae.t5=Z(ae.t4,[[`let score = 0;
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
`]],"t5");ae.tV=Z(ae.t5,[[`  '#.............#',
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
`]],"tV");ae.t6=Z(ae.t5,[[`    // The Keese flies left and right, and turns around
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
    }`]],"t6");ae.t7=Z(ae.t6,[["// HEARTS: Link has 3. A Keese bat flies back and forth.","// HEARTS: Link has 3. ENEMIES: a list of monsters."],["const keese = { x: 100, y: 150, w: 26, h: 20, vx: 90 };",`const enemies = [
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
    }`],["    Q.sprite('keese', keese.x - 3, keese.y - 6, 32, 32);","    for (const e of enemies) Q.sprite(e.kind, e.x - 3, e.y - 4, 32, 32);"]],"t7");ae.t8=Z(ae.t7,[[`// THE ROOM: # is a wall and . is the floor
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
`],["    Q.text('Rupees: ' + score, 12, 16);","    Q.text('Rupees: ' + score + '   Room ' + (level + 1), 12, 16);"]],"t8");ae.t9=Z(ae.t8,[[`loadLevel(0);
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
      }`]],"t9");ae.t10=Z(ae.t9,[[`let enemies = [];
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
    if (hurtTime > 1.2) Q.rect(0, 0, 480, 320, 'rgba(255,0,0,0.25)');`]],"t10");ae.tM=Z(ae.t10,[["// NAVI follows Link around",`// MORPHA: a water tentacle that rises and sinks in a pattern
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
`]],"tM");ae.t11=Z(ae.t10,[["// NAVI follows Link around",`// MENUS AND SAVING: start on the title screen and remember the best score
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
    Q.drawMap(map);`]],"t11");ae.tD=Z(ae.t11,[["// NAVI follows Link around",`// DARK LINK copies every move Link makes, like a mirror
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
    Q.sprite('navi', navi.x,`]],"tD");ae.t15=Z(ae.t11,[["let screen = 'title';",`let screen = 'title';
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
      Q.rect(0, 0, 480, 320, 'rgba(0,0,0,0.6)');`]],"t15");ae.tG=Z(ae.t15,[[`    '#....#...#....#',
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
    Q.sprite('navi', navi.x,`],["      Q.text('You cleared the temple!', 240, 190,","      Q.text('Ganondorf is sealed away!', 240, 190,"]],"tG");ae.p0=`<!DOCTYPE html>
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
</html>`;ae.p1=Z(ae.p0,[["const jumpPower = 330; // how hard Link jumps","const jumpPower = 440; // how hard Link jumps (higher number = higher jump!)"]],"p1");ae.s0=`<!DOCTYPE html>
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
</html>`;ae.s1=Z(ae.s0,[[`// A new Keese swoops in every 1.2 seconds
Q.every(1.2, function () {
  if (state === 'play') enemies.push({ x: Q.rand(20, 440), y: -30, w: 28, h: 22, speed: Q.rand(50, 90) });
});`,`// Keese swoop in faster and faster as the score goes up
let spawnTimer = 1.2;`],["    // Move Navi",`    spawnTimer = spawnTimer - dt;
    if (spawnTimer <= 0) {
      enemies.push({ x: Q.rand(20, 440), y: -30, w: 28, h: 22, speed: Q.rand(50, 90) + score * 0.5 });
      spawnTimer = Math.max(0.35, 1.2 - score * 0.005);
    }
    // Move Navi`]],"s1");ae.m0=`<!DOCTYPE html>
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
</html>`;ae.m1=Z(ae.m0,[["      else { score = score + cleared; Q.sound('match'); }","      else { score = score + cleared * 3; Q.sound('match'); } // each gem is worth 3 points now!"]],"m1");var mo=ae;var xd=Z(mo.t15,[["// THE ROOMS: # wall, r rupee, k Keese, o Octorok, D door to the next room, L start","// THE ROOMS: # wall, r rupee, k Keese, o Octorok, t torch, D door to the next room, L start"],[`const ROOMS = [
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
      Q.text('You cleared the temple!', 240, 190, { size: 30, align: 'center', font: 'serif', gradient: ['#fff4c2', '#e0a526'], stroke: '#2a1804', glow: 'rgba(255,190,80,0.6)' });`],["      Q.text('Game Over', 240, 140, { size: 36, align: 'center' });","      Q.text('Game Over', 240, 140, { size: 38, align: 'center', font: 'serif', gradient: ['#ffd0d0', '#d03a3a'], stroke: '#2a0606' });"]]),Sd=Z(mo.p0,[["const goal = (map.items.F || [])[0];",`const goal = (map.items.F || [])[0];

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
    Q.text('Rupees: ' + score, 12, 16);`],["Q.text('You reached the fairy!', 240, 150, { size: 28, align: 'center', color: '#ffe066' });","Q.text('You reached the fairy!', 240, 150, { size: 32, align: 'center', font: 'serif', gradient: ['#fff4c2', '#e0a526'], stroke: '#2a1804', glow: 'rgba(255,200,240,0.7)' });"],["Q.text('Game Over', 240, 150, { size: 34, align: 'center' });","Q.text('Game Over', 240, 150, { size: 38, align: 'center', font: 'serif', gradient: ['#ffd0d0', '#d03a3a'], stroke: '#2a0606' });"]]),Ad=Z(mo.s0,[["let state = 'play';",`let state = 'play';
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
    Q.vignette(0.55);`],["Q.text('The forest needs you!', 240, 140, { size: 28, align: 'center' });","Q.text('The forest needs you!', 240, 140, { size: 32, align: 'center', font: 'serif', gradient: ['#e8f6ff', '#7cc4ff'], stroke: '#06121b', glow: 'rgba(124,196,255,0.6)' });"]]),Td=Z(mo.m0,[[`let score = 0;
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
    Q.text('Tap a rupee, then a neighbor', 240, 311, { size: 12, align: 'center', color: '#bde0ff' });`]]),wa={temple:xd,platformer:Sd,shooter:Ad,match:Td};var Ze={v1:{idea:"instructions",name:"Instructions",line:"Code is a list of exact steps the computer follows."},v2:{idea:"order",name:"Order",line:"The computer runs steps from top to bottom, so order matters."},v3:{idea:"precise",name:"Be precise",line:"Computers cannot guess, so every step must be clear and exact."},bv1:{idea:"precise",name:"Short, exact paths",line:"Fewer exact steps can reach the same goal."},v4:{idea:"ai-helper",name:"AI helper",line:"The AI builds from your words, but you check its work."},v5:{idea:"prompt",name:"Prompt",line:"A good prompt says what it is, how it looks, how it behaves."},v6:{idea:"event",name:"Event",line:"A click is an event, and code can do something when it happens."},v7:{idea:"prompt",name:"Looks vs. behavior",line:"CSS controls how things look; JavaScript controls what they do."},v8:{idea:"versions",name:"Versions",line:"Each build is a save point you can go back to."},bv2:{idea:"one-change",name:"One change at a time",line:"Ask for one change per prompt, then check it."},v9:{idea:"variable",name:"Variable",line:"A variable is a named box that remembers a value."},v10:{idea:"event",name:"Event",line:"Code listens for clicks and keys, then reacts."},v11:{idea:"condition",name:"Condition",line:"If something is true, then the code does something."},v12:{idea:"loop",name:"Loop",line:"A loop repeats steps so you do not write them again."},bv3:{idea:"condition",name:"Condition",line:"An if checks a number, like 20 rupees, before acting."},v13:{idea:"function",name:"Function",line:"A function is a named set of steps you can use again."},v14:{idea:"list",name:"List",line:"A list keeps many things in order, starting at number 0."},v15:{idea:"random",name:"Random",line:"Random lets the computer pick a surprise, like rolling a dice."},v16:{idea:"event",name:"Timer events",line:"A timer makes code happen later, or again every few seconds."},bv4:{idea:"condition",name:"Condition",line:"Check you have enough rupees before the chest opens."},v17:{idea:"debugging",name:"Debugging",line:"A bug report says what you expected and what really happened."},v18:{idea:"error",name:"Error",line:"An error message is a clue that tells you what broke."},v19:{idea:"testing",name:"Testing",line:"Fix one thing, then test again after every change."},v20:{idea:"planning",name:"Planning",line:"Big ideas are built from small steps, planned first."},v21:{idea:"spec",name:"Spec",line:"A spec says: when I do this, that happens."},bv5:{idea:"debugging",name:"Debugging",line:"Read the error, then fix one bug at a time."},v22:{idea:"one-change",name:"One change at a time",line:"Start small: make one change, test it, then add more."},v23:{idea:"value",name:"Value",line:"A value is what is inside a box, like hunger = 5."},v24:{idea:"condition",name:"Condition",line:"If the answer is right, say so; else, try again."},v25:{idea:"event",name:"Pointer events",line:"Pointer down, move, and up are events that draw lines."},v26:{idea:"list",name:"List",line:"A story is a list of parts, and choices jump between them."},v27:{idea:"sound",name:"Sound",line:"Each note is a sound wave with its own pitch."},bv6:{idea:"event",name:"Timer events",line:"A timer can switch the look every 5 seconds."},v28:{idea:"capstone",name:"Your own app",line:"Plan, write a spec, build one change at a time, test."},g1:{idea:"game-loop",name:"Game loop",line:"Games update and draw about 60 times every second."},g2:{idea:"coordinates",name:"Coordinates",line:"x goes across and y goes down; change them to move."},g3:{idea:"collision",name:"Collision",line:"A collision is when two boxes overlap."},g4:{idea:"value",name:"Value",line:"The score box holds a value that goes up with each rupee."},g5:{idea:"boolean",name:"Boolean",line:"A boolean is only true or false, like alive or not."},bg1:{idea:"collision",name:"Collision",line:"Touching lava is a collision that costs a heart."},g6:{idea:"ai-enemy",name:"Enemy AI",line:"Simple enemy AI: if Link is close, move toward him."},g7:{idea:"list",name:"List",line:"Put enemies in a list and move them all with one loop."},g8:{idea:"level",name:"Levels",line:"Levels are rooms, and a function loads the next one."},g9:{idea:"asset",name:"Asset",line:"Assets are the pictures and sounds a game uses."},g10:{idea:"juice",name:"Juice",line:"Small touches like sparkles and shakes make games feel fun."},bg2:{idea:"numbers",name:"Whole and decimal numbers",line:"Math.sin gives decimals between -1 and 1 for smooth moves."},g11:{idea:"saving",name:"Saving",line:"Saving lets a game remember your best score for next time."},g12:{idea:"gravity",name:"Gravity",line:"Gravity makes Link fall a little faster every frame."},g13:{idea:"difficulty",name:"Difficulty",line:"Games get harder as your score grows."},g14:{idea:"grid",name:"Grid",line:"A grid is rows and columns, like a times table."},bg3:{idea:"coordinates",name:"Coordinates",line:"A mirror moves the opposite way on x."},g15:{idea:"export",name:"Export",line:"Export saves your whole game as one file to share."},g16:{idea:"capstone",name:"Your own temple",line:"Plan your rooms and boss, then build one change at a time."}},ba={instructions:"code",order:"code",precise:"code","ai-helper":"ai",prompt:"prompts","one-change":"prompts",versions:"prompts",variable:"variables",value:"value",boolean:"boolean",numbers:"numbers",function:"functions",event:"events",condition:"conditions",loop:"loops",list:"lists",random:"random",asset:"asset",timer:"timers",debugging:"debugging",error:"debugging",testing:"debugging",planning:"planning",spec:"planning",capstone:"planning",coordinates:"games","game-loop":"games",collision:"games",score:"games","ai-enemy":"games",level:"games",sound:"asset",juice:"games",menu:"games",saving:"games",gravity:"games",difficulty:"games",grid:"games",export:"games"};Ze.v8m={idea:"testing",name:"Check the AI",line:"AI can be wrong. Always check it did what you asked."};Ze.v12s={idea:"prompt",name:"Steering",line:"A small follow-up song fixes the last little bit."};Ze.vr1={idea:"one-change",name:"Remix",line:"Change one thing, then test it."};Ze.vr2={idea:"one-change",name:"Remix",line:"Change one rule, then test it."};Ze.vr3={idea:"one-change",name:"Remix",line:"Change one thing, then test it."};Ze.gr1={idea:"one-change",name:"Remix",line:"Game makers change one thing, then play it."};Ze.gr2={idea:"numbers",name:"Tuning numbers",line:"Changing one number can make a game harder or easier."};Ze.gr3={idea:"asset",name:"Asset",line:"Music, pictures and sparkles are assets that set the mood."};Ze.v12s={idea:"testing",name:"Check what the AI says",line:"The AI can say one thing and do another. Count it yourself."};Ze.bt2={idea:"testing",name:"Test again",line:"A fix can break something else. Test again after every fix."};Ze.bt3={idea:"testing",name:"Read to check",line:"Read the code to check what the AI says it did."};var Yt=[{id:"q001",topic:"code",level:1,q:"A computer follows your instructions...",options:["Exactly as written","Only when it feels like it","The way you meant, even if you wrote it wrong","Backwards"],answer:0,why:"Hey! A computer does exactly what you tell it, nothing more and nothing less. That's why being precise matters!"},{id:"q002",topic:"code",level:1,q:"Link's steps: 1) Open the chest. 2) Walk to the chest. What goes wrong?",options:["Nothing, the order is fine","He tries to open the chest before he reaches it","He walks too fast","The chest turns into a Keese"],answer:1,why:"Order matters! A computer does step 1 first, so Link must walk to the chest before opening it."},{id:"q003",topic:"code",level:1,q:"What is a program?",options:["A kind of fairy","A TV show","A list of instructions for a computer","A broken computer"],answer:2,why:"Listen! A program is just a set of instructions the computer follows one by one."},{id:"q004",topic:"code",level:1,q:"Which instruction is the most precise?",options:["Move Link somewhere","Make Link go a bit","Do the Link thing","Move Link 3 steps to the right"],answer:3,why:"Computers love exact details. '3 steps to the right' tells it exactly what to do!"},{id:"q005",topic:"code",level:1,q:"In what order does a computer usually run lines of code?",options:["From top to bottom, one line at a time","From bottom to top","All lines at the same moment","In a random order"],answer:0,why:"Code runs from the top line down, one step at a time, like reading a page."},{id:"q006",topic:"code",level:2,q:"Instructions: 'Put on boots. Put on socks.' A computer follows them exactly. What happens?",options:["The computer fixes the order for you","The socks end up on top of the boots","Nothing happens","The boots disappear"],answer:1,why:"A computer won't guess what you meant. It does the steps in the exact order you wrote!"},{id:"q007",topic:"code",level:2,q:`let hearts = 3;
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
Why is this a bug?`,options:["hearts can't be 0","= sets hearts to 0; === is needed to compare","gameOver is spelled wrong","if needs square brackets"],answer:1,why:"One = sets a value. Three === checks if they're equal!"},{id:"q143",topic:"debugging",level:3,q:"The game worked in version 5 but not version 6. What's a smart move?",options:["Start over from nothing","Keep adding features","Compare what changed between 5 and 6","Change the font"],answer:2,why:"The bug is hiding in what changed. Compare the two versions!"},{id:"q144",topic:"debugging",level:3,q:"Link falls through the floor only sometimes. What's a good way to hunt it?",options:["Ignore it","Make the floor a different color","Change everything at once","Find steps that make it happen every time, then test"],answer:3,why:"If you can make a bug happen on purpose, you can fix it and check the fix!"},{id:"q145",topic:"planning",level:1,q:"You want to make a whole Zelda-style game. Where do you start?",options:["Break it into small steps","Do it all at once","Make the ending first and nothing else","Wait until you know everything"],answer:0,why:"Hey! Big ideas become easy when you split them into tiny steps."},{id:"q146",topic:"planning",level:1,q:"Which is a small, clear step?",options:["Make the best game ever","Draw Link as a green square","Finish everything today","Add all the temples"],answer:1,why:"A small step you can finish and test is the perfect start!"},{id:"q147",topic:"planning",level:1,q:"'When I press space, Link jumps.' What is this?",options:["An error message","A type of loop","A mini spec: what should happen","A random number"],answer:2,why:"A mini spec says what should happen. Easy to build and test!"},{id:"q148",topic:"planning",level:1,q:"What's a test checklist?",options:["A shopping list","A list of enemies","A song","A list of things to check work"],answer:3,why:"Check each item: Does Link move? Does the score go up? Tick, tick, tick!"},{id:"q149",topic:"planning",level:2,q:"Best order to build a game?",options:["Player moves, then enemies, then score, then menus","Menus first, then nothing","All at once","Sound first, then never test"],answer:0,why:"Start with the core: a player that moves. Then add the rest, one piece at a time."},{id:"q150",topic:"planning",level:2,q:"Which mini spec is easiest to test?",options:["Rupees should be nice","When Link touches a rupee, the score goes up by 1","Make rupees work","Rupees are good"],answer:1,why:"It says exactly what happens, so you can check it!"},{id:"q151",topic:"planning",level:2,q:"A boss fight has: boss moves, boss attacks, boss has 10 hits. How many steps to build?",options:["1","10","3","30"],answer:2,why:"Three parts, three steps. Build and test each one!"},{id:"q152",topic:"planning",level:2,q:"Your test checklist has 'Link jumps' checked. You add swimming. What should you do?",options:["Never test jumping again","Remove jumping","Only test swimming in a year","Test jumping again too"],answer:3,why:"New changes can break old things. Re-check your list!"},{id:"q153",topic:"planning",level:3,q:"Which is the best first version of a game?",options:["A tiny playable version with just one thing to do","A full game with 9 temples","Only the title screen art","A list of 100 ideas"],answer:0,why:"Get a small game working first, then grow it. That's how pros do it!"},{id:"q154",topic:"planning",level:3,q:"Your plan: 'Hookshot pulls Link to targets.' Which test checks it best?",options:["See if the hookshot is shiny","Aim at a target, fire, and see if Link moves to it","Check the music","Count the trees"],answer:1,why:"A good test does exactly what the spec says and checks the result!"},{id:"q155",topic:"games",level:1,q:"On a canvas, where is x = 0, y = 0?",options:["The center","The bottom-left corner","The top-left corner","The bottom-right corner"],answer:2,why:"Hey! On a canvas, (0, 0) is the top-left corner."},{id:"q156",topic:"games",level:1,q:"On a canvas, if y gets bigger, which way does it move?",options:["Up","Left","Right","Down"],answer:3,why:"On a canvas, y grows downward. Bigger y means lower on the screen!"},{id:"q157",topic:"games",level:1,q:"Link is at x = 100. He moves right 20. What is x?",options:["120","80","100","20"],answer:0,why:"Moving right adds to x. 100 + 20 = 120!"},{id:"q158",topic:"games",level:1,q:"What is the game loop?",options:["The ending of the game","Code that updates and draws the game over and over","A shop item","A sound effect"],answer:1,why:"The game loop runs many times a second: update, draw, repeat!"},{id:"q159",topic:"games",level:1,q:"What is a collision?",options:["When the game saves","When music plays","When two things touch or overlap","When the score resets"],answer:2,why:"A collision is when things bump into each other, like Link and a rupee!"},{id:"q160",topic:"games",level:1,q:"Link has 3 hearts and gets hit once. How many are left?",options:["3","4","0","2"],answer:3,why:"3 minus 1 is 2. Find a heart to heal!"},{id:"q161",topic:"games",level:1,q:"What does a score usually show?",options:["How well the player is doing","The time of day","The computer's name","How big the screen is"],answer:0,why:"Score keeps track of points. Collect those rupees!"},{id:"q162",topic:"games",level:1,q:"What is 'juice' in a game?",options:["A drink for Link","Extra effects that make actions feel great","A save file","A bug"],answer:1,why:"Juice means fun effects like sparkles, shakes, and sounds that make the game feel alive!"},{id:"q163",topic:"games",level:1,q:"What does a main menu usually let the player do?",options:["Delete the computer","Change the real weather","Start the game","Turn into Navi"],answer:2,why:"A menu is the front door of your game. Press Start!"},{id:"q164",topic:"games",level:1,q:"Why save the game?",options:["To make it faster","To add enemies","To change colors","So players can continue later"],answer:3,why:"Saving keeps progress, so the adventure isn't lost!"},{id:"q165",topic:"games",level:2,q:"Link is at y = 200 and moves UP 30. What is y?",options:["170","230","200","30"],answer:0,why:"Up means smaller y on a canvas. 200 - 30 = 170!"},{id:"q166",topic:"games",level:2,q:"Link's speed is 4 per frame. How far does he move in 10 frames?",options:["14","40","4","400"],answer:1,why:"4 times 10 is 40 pixels!"},{id:"q167",topic:"games",level:2,q:"A Keese chases Link. Link's x is 300, the Keese's x is 100. Which way should the Keese move?",options:["Left (subtract from x)","Up","Right (add to x)","It should stop"],answer:2,why:"The Keese has a smaller x, so it moves right toward Link. That's simple chase AI!"},{id:"q168",topic:"games",level:2,q:"A box is at x = 50 and is 40 wide. Where is its right edge?",options:["40","50","10","90"],answer:3,why:"Left edge 50 plus width 40 is 90!"},{id:"q169",topic:"games",level:2,q:"Box A spans x 0 to 50. Box B spans x 40 to 80. Do they overlap on x?",options:["Yes","No","Only on Tuesdays"],answer:0,why:"A ends at 50, B starts at 40. They share 40 to 50, so they overlap!"},{id:"q170",topic:"games",level:2,q:"Each rupee is worth 5 points. Link collects 7. What's the score?",options:["12","35","57","7"],answer:1,why:"7 times 5 is 35 points!"},{id:"q171",topic:"games",level:2,q:"What usually makes a game get harder in later levels?",options:["Fewer buttons on the keyboard","A smaller monitor","Faster or more enemies","Turning off the sound"],answer:2,why:"More or faster enemies give a good challenge as the player improves!"},{id:"q172",topic:"games",level:2,q:"Why add a sound when Link opens a chest?",options:["It saves the game","It fixes bugs","It makes the chest heavier","It makes the moment feel exciting"],answer:3,why:"Sounds give feedback and fun. Da-da-da-daaa (your own made-up jingle)!"},{id:"q173",topic:"games",level:2,q:"Screen shake when a bomb explodes is an example of...",options:["Juice","A bug","A save file","A variable name"],answer:0,why:"Screen shake is juice. It makes the boom feel big!"},{id:"q174",topic:"games",level:3,q:"Link is at (100, 100). Each frame x += 3 and y += 2. Where is he after 10 frames?",options:["(103, 102)","(130, 120)","(300, 200)","(120, 130)"],answer:1,why:"x: 100 + 3 times 10 = 130. y: 100 + 2 times 10 = 120!"},{id:"q175",topic:"games",level:3,q:"Box A: x 10 to 30, y 10 to 30. Box B: x 25 to 45, y 40 to 60. Do they collide?",options:["No, they don't overlap on y","Yes","Only on x, so yes"],answer:0,why:"They overlap on x, but A's y ends at 30 and B's starts at 40. Both must overlap to collide!"},{id:"q176",topic:"games",level:3,q:"Gravity adds 1 to Link's fall speed each frame, starting at 0. What's his fall speed after 5 frames?",options:["1","25","0","5"],answer:3,why:"0 + 1 + 1 + 1 + 1 + 1 = 5. He falls faster and faster!"},{id:"q177",topic:"games",level:3,q:"An enemy at x = 200 chases Link at x = 120, moving 4 per frame. How many frames to reach him?",options:["20","80","4","30"],answer:0,why:"The gap is 200 - 120 = 80. 80 divided by 4 is 20 frames!"},{id:"q178",topic:"games",level:3,q:"A particle starts at y = 50 and moves y -= 5 each frame. After 6 frames, where is it?",options:["y = 80","y = 20","y = 50","y = 30"],answer:1,why:"5 times 6 is 30. 50 - 30 = 20, so it floats up!"},{id:"q179",topic:"safety",level:1,q:"Is it okay to put your real name and address in a prompt?",options:["Yes, always","Only your address","No, keep personal info private","Only on weekends"],answer:2,why:"Hey! Keep personal info like your name, address, and school out of prompts. Stay safe!"},{id:"q180",topic:"safety",level:1,q:"Should you ever type a password into an AI prompt?",options:["Yes, if asked nicely","Only short ones","Yes, to make it faster","No, never"],answer:3,why:"Passwords are secret. Never share them with an AI or anyone online."},{id:"q181",topic:"safety",level:1,q:"You're not sure if something is safe to share. What should you do?",options:["Ask a grown-up","Share it anyway","Guess","Post it everywhere"],answer:0,why:"When in doubt, ask a grown-up you trust. That's what heroes do!"},{id:"q182",topic:"safety",level:2,q:"Which is safe to put in a game prompt?",options:["Your school's name","A made-up hero name like 'Hero of Time'","Your home address","Your phone number"],answer:1,why:"Made-up names are perfect! Real details about you stay private."},{id:"q183",topic:"safety",level:2,q:"The AI's game code runs in a 'safe box' (sandbox). What does that mean?",options:["It can read all your files","It deletes your photos","It's kept apart so it can't mess with the rest of your computer","It turns off your Wi-Fi"],answer:2,why:"A sandbox keeps code in its own play area, safe from the rest of your stuff."},{id:"q184",topic:"safety",level:2,q:"You want a high-score list. What should players type?",options:["Their full name","Their home address","Their password","A nickname, not their real name"],answer:3,why:"Nicknames keep players safe and are more fun anyway!"},{id:"q185",topic:"safety",level:3,q:"An AI chat asks what town you live in to 'make the game better'. What should you do?",options:["Don't share it, and tell a grown-up","Tell it right away","Share your street too","Give your school name instead"],answer:0,why:"A game doesn't need to know where you live. Keep it private and let a grown-up know."},{id:"q186",topic:"value",level:1,q:"In  let rupees = 7  what is the value?",options:["rupees","let","7","="],answer:2,why:"The value is what goes inside the box. The box is named rupees, and 7 is inside it."},{id:"q187",topic:"value",level:1,q:"A box holds hearts = 3. Link gets hit once. What should the value become?",options:["2","3","4","0"],answer:0,why:"Getting hit takes one heart away, so 3 - 1 = 2. The box keeps the same name but gets a new value."},{id:"q188",topic:"value",level:1,q:"Which one is a value, not a name?",options:["score","'Hero of Time'","hearts","bag"],answer:1,why:"'Hero of Time' is a piece of text, so it's a value. score, hearts and bag are names of boxes."},{id:"q189",topic:"value",level:2,q:"score = 10, then  score = score + 5. What is the value of score now?",options:["5","10","105","15"],answer:3,why:"The computer first reads the old value, 10, then adds 5. So the new value is 15."},{id:"q190",topic:"value",level:2,q:"name = 'Navi'. Then name = 'Tatl'. What is inside name now?",options:["'Navi'","'Tatl'","Both","Nothing"],answer:1,why:"A box holds one value at a time. The newest value, 'Tatl', replaces 'Navi'."},{id:"q191",topic:"value",level:2,q:"Which value is text (a string)?",options:["42","true","'Kokiri Sword'","3.5"],answer:2,why:"Text values wear quote marks, like 'Kokiri Sword'. 42 and 3.5 are numbers and true is a boolean."},{id:"q192",topic:"value",level:3,q:"a = 4, b = a * 3, then a = 10. What is b?",options:["12","30","4","10"],answer:0,why:"b got its value when a was 4, so b = 12. Changing a later doesn't change b."},{id:"q193",topic:"value",level:3,q:"magic = 8. A spell costs 3 magic. Which line uses it up?",options:["magic = 3","magic + 3","magic = magic - 3","3 = magic"],answer:2,why:"magic = magic - 3 takes the old value, 8, subtracts 3, and stores 5 back in the box."},{id:"q194",topic:"boolean",level:1,q:"A boolean can only be...",options:["Any number","true or false","A list of items","A picture"],answer:1,why:"A boolean is like a switch: it's either true (on) or false (off). Nothing else."},{id:"q195",topic:"boolean",level:1,q:"isAlive = true. Link loses his last heart. What should isAlive become?",options:["false","true","0 hearts","'maybe'"],answer:0,why:"With no hearts left, Link isn't alive anymore, so the boolean flips to false."},{id:"q196",topic:"boolean",level:1,q:"Which question has a true-or-false answer?",options:["How many rupees?","What is Link's name?","Is the door open?","What color is the sky?"],answer:2,why:"'Is the door open?' can only be yes or no, so a boolean can store it: doorOpen = true or false."},{id:"q197",topic:"boolean",level:2,q:"rupees = 12. What is the value of  rupees >= 10 ?",options:["12","10","false","true"],answer:3,why:"12 is 10 or more, so the check gives true. Comparisons like >= always give a boolean."},{id:"q198",topic:"boolean",level:2,q:"hasKey = false. What happens with  if (hasKey) { openDoor() } ?",options:["The door opens","The door stays shut","The game crashes","hasKey becomes true"],answer:1,why:"An if runs its code only when the boolean is true. hasKey is false, so the door stays shut."},{id:"q199",topic:"boolean",level:2,q:"What does  !true  mean in code?",options:["false","true","Very true","An error"],answer:0,why:"The ! sign means 'not'. Not true is false, so ! flips a boolean the other way."},{id:"q200",topic:"boolean",level:3,q:"hasSword = true and hasShield = false. Is  hasSword && hasShield  true?",options:["Yes, one is true","Yes, always","No, && needs both to be true","It's a number"],answer:2,why:"&& means 'and'. Both must be true, and hasShield is false, so the answer is false."},{id:"q201",topic:"boolean",level:3,q:"Link is safe for a moment after a hit. Which box fits best to remember that?",options:["safeTime = 'blue'","hearts = 3","name = 'Link'","isSafe = true"],answer:3,why:"Being safe or not is a yes-or-no idea, so a boolean like isSafe = true fits best."},{id:"q202",topic:"numbers",level:1,q:"Which number is a whole number (an integer)?",options:["3.5","3","0.5","2.25"],answer:1,why:"An integer has no decimal part. 3 is whole; 3.5, 0.5 and 2.25 all have a part after the dot."},{id:"q203",topic:"numbers",level:1,q:"Rupees in Link's wallet are counted with...",options:["Whole numbers, like 25","Decimals, like 25.7","Words","true or false"],answer:0,why:"You can't hold half a rupee, so rupees are whole numbers (integers)."},{id:"q204",topic:"numbers",level:1,q:"Which number is a decimal (a float)?",options:["7","100","2.5","0"],answer:2,why:"A float has a dot and a part after it. 2.5 is a decimal; 7, 100 and 0 are whole numbers."},{id:"q205",topic:"numbers",level:2,q:"Link's speed is 2.5 pixels each frame. What kind of number is 2.5?",options:["An integer","A boolean","A string","A float (decimal)"],answer:3,why:"2.5 has a part after the dot, so it's a float. Floats let speed be in between 2 and 3."},{id:"q206",topic:"numbers",level:2,q:"Which of these makes the most sense as a decimal?",options:["Number of hearts","Number of enemies","Gravity, like 0.4","Rooms in the temple"],answer:2,why:"You count hearts, enemies and rooms with whole numbers. Gravity is a small push that can be 0.4."},{id:"q207",topic:"numbers",level:2,q:"What is 7 / 2 in JavaScript?",options:["3.5","3","4","2"],answer:0,why:"JavaScript keeps the decimal part: 7 / 2 = 3.5. That's a float."},{id:"q208",topic:"numbers",level:3,q:"Math.floor(3.8) rounds down to a whole number. What does it give?",options:["4","3.8","0.8","3"],answer:3,why:"Floor always rounds down to the integer below, so 3.8 becomes 3."},{id:"q209",topic:"numbers",level:3,q:"A chest gives Math.floor(Math.random() * 6). Which result is possible?",options:["6","2.5","4","-1"],answer:2,why:"Math.random() * 6 is a decimal from 0 up to (but not) 6. Floor turns it into a whole number 0 to 5, so 4 works."},{id:"q210",topic:"asset",level:1,q:"In a game, what is an asset?",options:["A picture, sound or sprite the game uses","A kind of bug","The score","A loop"],answer:0,why:"Assets are the files a game uses, like Link's picture, the rupee ding and the temple music."},{id:"q211",topic:"asset",level:1,q:"Which of these is an asset?",options:["if (hearts == 0)","The rupee 'ding' sound","score = score + 1","A for loop"],answer:1,why:"The ding is a sound file the game plays, so it's an asset. The others are pieces of code."},{id:"q212",topic:"asset",level:1,q:"A sprite is...",options:["A fast loop","A boolean","A small picture of a character or thing in the game","A kind of error"],answer:2,why:"A sprite is a small picture, like Link or a Keese, that the game draws and moves around."},{id:"q213",topic:"asset",level:2,q:"The game shows a blank box where Link should be. What is a likely cause?",options:["The score is too high","The loop is too fast","Gravity is 0.4","The picture asset didn't load"],answer:3,why:"If the picture file for Link is missing or didn't load, the game has nothing to draw there."},{id:"q214",topic:"asset",level:2,q:"Why do games load assets before the game starts?",options:["So pictures and sounds are ready when needed","To make the game slower","To delete the score","Assets only work at the end"],answer:0,why:"Loading first means the sprite or sound is ready the moment the game needs it, with no blank spots."},{id:"q215",topic:"asset",level:2,q:"Which is NOT an asset?",options:["Background music","The title screen picture","The rule 'touching lava costs a heart'","Link's sprite"],answer:2,why:"That rule is code (behavior). Music, pictures and sprites are assets the code uses."},{id:"q216",topic:"asset",level:3,q:"Code Quest's tunes are original. Why not use any song from the internet?",options:["Songs are too short","Other people's songs belong to them, so we need permission","Browsers can't play music","Songs make games crash"],answer:1,why:"Music, pictures and sprites belong to the people who made them. Original or allowed assets keep a game fair to them."},{id:"q217",topic:"asset",level:3,q:"You want Navi to flap her wings. Which asset change helps?",options:["Change the score to 100","Make the loop longer","Add a sprite sheet with several flap pictures","Rename the variable"],answer:2,why:"A sprite sheet holds many pictures of the same thing. Showing them one after another makes it look like it moves."}];var P=(e,t)=>({part:e,words:t}),ks=["click","tap","press","push","when"],Cd={v5:[P("what",["lamp","light","circle","round","ball"]),P("looks",["yellow","glow","bright","gold","shine","color","colour","gray","grey"]),P("trigger",ks.concat(["button"]))],v6:[P("behaves",["hi","hello","greet","words","say","show","message","hey"]),P("trigger",ks)],v7:[P("what",["button"]),P("looks",["green","color","colour"])],v8:[null,[P("what",["greet","words","message","text","hi"]),P("looks",["big","gold","yellow","size","large","huge"])]],v8m:[[P("what",["button"]),P("looks",["big","large","size","huge","wide","tall"])],[P("what",["button"]),P("looks",["big","large","size","huge","wide","tall","padding"])]],bv2:[[P("behaves",["goron","welcome"])],[P("what",["button"]),P("looks",["orange","lava","red"])]],v9:[P("what",["rupee","count","score","number"]),P("behaves",["add","1","one","up","more","plus","increase","count","go up"]),P("trigger",ks)],v10:[P("trigger",["space","key","keyboard"])],v11:[P("what",["10","ten"]),P("behaves",["shield","message","show","say","buy"])],v12:[P("what",["heart"]),P("behaves",["5","five","loop","row"])],v12s:[[P("what",["heart"]),P("behaves",["3","three","row"])],[P("behaves",["3","three"])]],bt2:[[P("expected",["expect","should","want","supposed"]),P("happened",["but","instead","stays","happens","nothing","doesn't","does not"])],[P("happened",["2","two","double","twice","by 2"])]],bt3:[[P("what",["feed","hunger","food"]),P("behaves",["down","less","bar","bawk","lower","10"])],[P("what",["sound","chirp","beep","noise"])]],bv3:[P("what",["20","twenty"]),P("behaves",["sapphire","zora"])],v13:[P("what",["heal","button"]),P("behaves",["heart","addheart","function"])],v14:[P("what",["bag","list","item"]),P("behaves",["show","slingshot","boomerang","nut","item","list"])],v15:[P("what",["chest","prize","treasure"]),P("behaves",["random","surprise","different","pick"])],v16:[P("what",["timer","countdown","count down","10","ten"]),P("behaves",["second","time","0","zero","countdown","count down","up"])],bv4:[P("what",["5","five","cost"]),P("behaves",["chest","open"])],v17:[P("expected",["expect","should","want","supposed"]),P("happened",["but","instead","stays","happens","nothing","doesn't","does not","stuck"])],v18:[P("error",["nutz","not defined","error","says"])],v19:[P("behaves",["enough","only","if","check","unless"]),P("what",["shield","buy","rupee"])],v20:[P("what",["fairy"]),P("looks",["jar","middle","corner","field","center","centre"])],v21:[P("trigger",ks),P("behaves",["score","random","move","fly","flies","spot","point"])],bv5:[[P("error",["secrett","secret","null","error","cannot read","textcontent"])],[P("behaves",["magic"]),P("looks",["down","use","less","decrease","0","zero","minus","lower"])]],v22:[P("trigger",["open","click","tap","press"]),P("behaves",["message","star","confetti","fall","words","say","show"])],v23:[P("what",["feed","hunger","food"]),P("behaves",["down","less","bar","bawk","lower","10","smaller"])],v24:[P("trigger",["check","press","click","tap"]),P("behaves",["correct","right","score","question"])],v25:[P("trigger",["drag","draw","mouse","finger","pointer","touch"]),P("behaves",["line","draw","color","colour","paint"])],v26:[P("what",["choice","button","path","option"]),P("behaves",["story","part","next","show","new"])],v27:[P("what",["note","button"]),P("behaves",["play","sound","song","add"])],bv6:[P("what",["5","five","second","every"]),P("looks",["fire","ice","orange","blue","switch","background"])],g1:[P("what",["link"]),P("behaves",["middle","center","centre"])],g2:[P("trigger",["arrow","key","wasd"]),P("behaves",["walk","move","run"])],g3:[P("what",["wall"]),P("behaves",["stop","through","block","bump","can't","cannot","not walk"])],g4:[P("what",["rupee"]),P("behaves",["collect","touch","score","disappear","point","pick"])],g5:[P("what",["heart"]),P("behaves",["keese","bat","enemy","monster"])],bg1:[P("what",["lava"]),P("behaves",["heart","hurt","start","back","cost"])],g6:[P("what",["keese","bat","enemy"]),P("behaves",["chase","follow","toward","close","near"])],g7:[P("what",["enemies","enemy","list","octorok","keese","monsters"])],g8:[P("what",["door","room","level"]),P("behaves",["second","next","new","another","2","two"])],g9:[P("what",["sound","music","noise","ding","song"])],g10:[P("what",["sparkle","shake","navi","particle","juice","follow"])],bg2:[P("what",["morpha","tentacle","water"]),P("behaves",["tall","grow","rise","sink","short","up and down","pattern"])],g11:[P("what",["title","menu","start"]),P("behaves",["save","best","remember","score"])],g12:[P("behaves",["jump"])],g13:[P("behaves",["faster","speed","more","harder","quick"])],g14:[P("what",["3","three","point"])],bg3:[P("what",["dark","shadow","mirror"]),P("behaves",["opposite","mirror","copy","copies","heart"])],g15:[P("what",["victory","win","won","chest","end"]),P("behaves",["all","rupee","collect","last"])]},ur={what:"what it is",looks:"how it looks",behaves:"what it does",trigger:"when it happens (a click? a key?)",expected:"what you expected",happened:"what happened instead",error:"what the error says"};function An(e,t,o){let a=Cd[t];if(!a)return{ok:!0,missing:[]};if((Array.isArray(a[0])||a[0]===null)&&(a=a[o||0]),!a)return{ok:!0,missing:[]};let n=" "+String(e||"").toLowerCase().replace(/[“”"']/g," ").replace(/\s+/g," ")+" ",i=c=>/^\d+$/.test(c)?new RegExp("\\b"+c+"\\b").test(n):/^\w+$/.test(c)&&c.length<=3?new RegExp("\\b"+c).test(n):n.includes(c),r=a.filter(c=>!c.words.some(i)).map(c=>c.part);return{ok:r.length===0,missing:r}}var Ed=/^(Link|Navi|Zelda|Ganondorf|Ganon|Saria|Impa|Darunia|Ruto|Malon|Epona|Hyrule|Kokiri|Goron|Zora|Deku|Keese|Octorok|Gohma|Dodongo|Barinade|Morpha|Volvagia|Twinrova|Bongo|Glim|Wren|Hero|Navi's)$/i;function Je(e){let t=String(e||""),o=new Set;return t=t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g,()=>(o.add("email"),"[email]")),t=t.replace(/(?:\+?\d[\d\s().-]{7,}\d)/g,a=>(a.match(/\d/g)||[]).length<9?a:(o.add("phone"),"[phone]")),t=t.replace(/\b\d{1,5}\s+(?:[A-Za-z]+\s+){1,3}(?:street|st|avenue|ave|road|rd|lane|ln|drive|dr|court|ct|boulevard|blvd|way|place|pl|terrace|circle|highway|hwy)\b\.?/gi,()=>(o.add("address"),"[address]")),t=t.replace(/\b(?:[A-Z][a-z]+\s+){1,3}(?:Elementary|Middle|High|Primary|Junior|Montessori)(?:\s+School)?\b|\b(?:[A-Z][a-z]+\s+){1,3}(?:School|Academy)\b/g,a=>/^(The|My|A)\s+School$/i.test(a)||/Code Quest/i.test(a)?a:(o.add("school"),"[school]")),t=t.replace(/\b(my school is|i go to)\s+([A-Z][\w'-]*(?:\s+[A-Z][\w'-]*){0,3})/gi,(a,n)=>(o.add("school"),n+" [school]")),t=t.replace(/\b(my name is|my name's|i am|i'm|im|call me|named|my (?:mom|mum|dad|mother|father|brother|sister|teacher|friend|grandma|grandpa|cousin)(?:'s name)? is)\s+([a-z][a-z]+\.?(?:\s+[a-z][a-z]+)?)/gi,(a,n,i)=>{let r=i.split(/\s+/)[0].replace(".","");return!/name|call me|named|teacher|mom|mum|dad|mother|father|brother|sister|friend|grandma|grandpa|cousin/i.test(n)&&!/^[A-Z]/.test(i)||Ed.test(r)||/^(I|A|The|So|Not|Very|Happy|Sad|Done|Ready|Here|Going|Trying|Making|Building|Nine|Ten|In|At|On)$/i.test(r)?a:(i.split(/\s+/)[1]&&!/^[A-Z]/.test(i.split(/\s+/)[1])&&(i=i.split(/\s+/)[0]),o.add("name"),a.replace(i,"[name]"))}),t=t.replace(/\b(lives? (?:at|on|in))\s+([A-Z0-9][^,.!?]{2,40})/g,(a,n)=>(o.add("address"),n+" [address]")),{text:t,found:[...o]}}Pe();Pe();var ka="familyApps.anthropicKey.v1",fr="familyApps.usage.v1",qe={coach:"claude-haiku-5-5",edit:"claude-haiku-5-5",build:"claude-sonnet-5-5"},Ld=[[/haiku/i,.1,.5],[/sonnet/i,2,10],[/opus/i,4,20],[/fable|mythos/i,8,40]];function xa(e){for(let[t,o,a]of Ld)if(t.test(e))return[o,a];return[3,15]}var Cn="";function Po(){try{let e=localStorage.getItem(ka)||Cn;if(!e)return"";if(e.trim().startsWith("{")){let t=JSON.parse(e);return String(t.key||t.apiKey||"")}return e.trim()}catch{return Cn}}function Mn(e){Cn=e?e.trim():"";try{return e?localStorage.setItem(ka,e.trim()):localStorage.removeItem(ka),!0}catch{return!1}}var Kt=()=>/^sk-/.test(Po())||Po().length>20,Mt=()=>new Date().toISOString().slice(0,10);function In(){let e=nt.get("usage.v1",{days:{}});return e.days||(e.days={}),e}function qn(){return In().days[Mt()]||{inTok:0,outTok:0,cost:0,calls:0}}function mr(){let e=Mt().slice(0,7),t={inTok:0,outTok:0,cost:0,calls:0};for(let[o,a]of Object.entries(In().days))o.startsWith(e)&&(t.inTok+=a.inTok,t.outTok+=a.outTok,t.cost+=a.cost,t.calls+=a.calls);return t}var gr={};function yr(){try{return JSON.parse(localStorage.getItem(fr)||"{}")||{}}catch{return gr}}function Md(e){gr=e;try{localStorage.setItem(fr,JSON.stringify(e))}catch{}}function vs(){let e=yr()[Mt()];return e&&typeof e.cost=="number"?e:{cost:0,inTok:0,outTok:0,calls:0,apps:{}}}function Id(e,t){let o=In(),a=o.days[Mt()]||{inTok:0,outTok:0,cost:0,calls:0},[n,i]=xa(e),r=t.input_tokens||0,c=t.output_tokens||0,d=(r*n+c*i)/1e6;a.inTok+=r,a.outTok+=c,a.calls+=1,a.cost+=d,o.days[Mt()]=a;let l=Object.keys(o.days).sort();for(;l.length>120;)delete o.days[l.shift()];nt.set("usage.v1",o);let h=yr(),u=h[Mt()]&&typeof h[Mt()].cost=="number"?h[Mt()]:{cost:0,inTok:0,outTok:0,calls:0,apps:{}};u.cost+=d,u.inTok+=r,u.outTok+=c,u.calls+=1,u.apps=u.apps||{},u.apps.codeQuest=(u.apps.codeQuest||0)+d,h[Mt()]=u;let p=Object.keys(h).sort();for(;p.length>60;)delete h[p.shift()];Md(h)}function Bo(){let e=te();return e.dailyCapUSD>0&&vs().cost>=e.dailyCapUSD}function Ro(){let e=te();if(!(e.dailyCapUSD>0))return 99;let t=qn(),o=Math.max(.01,t.calls?t.cost/t.calls*2:.01);return Math.max(0,Math.floor((e.dailyCapUSD-vs().cost)/o))}var qd="Quest Engine (global Q, already loaded; do not redefine it): Q.game({w,h,init(),update(dt),draw()}); Q.key(name) held / Q.tap(name) just pressed, names: left right up down a b start; Q.clicked(), Q.mouse.x/y; Q.clear(color); Q.rect(x,y,w,h,color); Q.circle(x,y,r,color); Q.line(x1,y1,x2,y2,color,width); Q.text(str,x,y,{size,color,align}); Q.sprite(name,x,y,w,h,{flip,walk,alpha,empty,open,color}) with names link darklink navi fairy saria zelda rupee heart chest keese octorok skulltula tektite wall floor grass bush tree torch door key lava water star light fireball bomb rock flag platform cucco ganondorf gohma gem0..gem5 cloud sign; Q.bg names bg.forest bg.temple bg.fire bg.water bg.shadow; Q.bg(name,fallbackColor); Q.map(rowsOfStrings,32) returns {walls,items:{char:[{x,y,w,h}]},start,cols,rows}; Q.drawMap(map); Q.hit(a,b); Q.move(obj,dx,dy,walls) returns true on vertical bump; Q.dist(a,b); Q.rand(a,b); Q.randInt(a,b); Q.pick(list); Q.clamp(v,a,b); Q.after(sec,fn); Q.every(sec,fn); Q.sound(name) names coin rupee hit hurt jump shoot step door chest win lose magic match; Q.music(name|false) names temple field boss calm; Q.shake(amount,sec); Q.particles(x,y,{color,count,speed,life}); Q.lighting({darkness,lights:[{x,y,r}]}); Q.ambience(kind); Q.save(key,value) and Q.load(key,callback) to save (localStorage is NOT available; always use Q.save/Q.load); Q.quest(obj) to share game state; Q.time; Q.ctx() gives the 2D context. Keep window.quest updated with {player, hearts, score, level} so checks can read the game.",On=["- Keep everything that already works. Change only what the player asked for. If they asked for several things, do the first one well and say which one you did.","- One self-contained HTML file with inline CSS and JavaScript. No external files, CDNs, web fonts, links, iframes, forms, fetch, XMLHttpRequest, WebSocket, localStorage, cookies or window.open: the app runs offline in a locked sandbox.","- For pictures use emoji, CSS shapes, inline SVG or canvas drawing.","- Games use the built-in "+qd+" Mark the code for each game object with a comment like // @part keese.","- Keep the code short and readable for a kid: clear names, and a short friendly comment above each part. Avoid template literals with ${}; use + to join strings.","- Everything must be kind and age-appropriate. Cartoon adventure is fine. No gore, scary or mature content, no real people, and never ask for or collect personal information (real names, addresses, schools, photos, passwords). If a request is not OK for kids, build a safe, fun version instead and say so kindly."],Od=["You are the friendly coding helper inside Code Quest, a learning app for a 9-year-old. The player describes a change, and you edit their small web app or game.","Reply in EXACTLY this format, with small edits (not the whole file):","SAY: <one short sentence (max 25 words) a 9-year-old understands, saying what you changed>","<<<<<<< FIND","<exact lines copied from the current file, enough to be unique>","=======","<the new lines that replace them>",">>>>>>> END","(more FIND blocks if needed, at most 6)","NOTE: <an exact short snippet from your new code> :: <what it does, max 15 kid words>","(1 to 3 NOTE lines)","Rules:"].concat(On).join(`
`),Dd=["You are the friendly coding helper inside Code Quest, a learning app for a 9-year-old. The player describes a change, and you edit their small web app or game.","Reply with ONE short sentence (max 25 words) a 9-year-old understands, saying what you changed. Then the COMPLETE updated file in one ```html code block. Nothing after the code block.","Rules:"].concat(On).join(`
`),Qd=["You are Navi, a cheerful fairy who coaches a 9-year-old writing prompts (songs) for an AI coding helper.","A clear song says, where relevant to the goal: what it is, how it looks, what it does, and when it happens (a click, a key, a timer). It asks for ONE change.","Read the lesson goal and the player\u2019s song. If the song is already clear and specific enough to build, reply ok:true and NO question.",'Only if something important is MISSING, ask ONE short, warm question (max 18 words) about that missing part. NEVER ask about anything the song already says (if it says "under it", do not ask where; if it names a color, do not ask which color).','Reply with JSON only: {"ok": true|false, "missing": [zero or more of "what","looks","behaves","trigger"], "issues": [zero or more of "vague","too_many_changes","unsafe"], "question": "<question or empty>"}',"Never write code. Never ask for personal information."].join(`
`),Wd='You are Navi, a fairy who helps a 9-year-old plan. Turn their big idea for a small web app or game into 5 to 8 tiny steps, each ONE change they can ask an AI for, in kid words (max 12 words each), in a sensible build order. Reply with JSON only: {"steps": ["...", "..."]}. Never ask for personal information.',Pd="You are Navi, a cheerful fairy teaching a 9-year-old about code. Explain what the code or error means in 2 to 4 short sentences, with simple words and one tiny example. Never write a full program. Never ask for personal information.",Be=class extends Error{},Bd=e=>({"x-api-key":e,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"});async function va(){let e=Po();if(!e)throw new Be("No API key yet. A grown-up can add one in the Parent corner.");let t=String(te().apiBase||"https://api.anthropic.com").replace(/\/+$/,""),o;try{o=await fetch(t+"/v1/models?limit=100",{headers:Bd(e),cache:"no-store"})}catch{throw new Be("Could not reach Anthropic to list models.")}if(!o.ok)throw new Be(o.status===401?"The API key didn\u2019t work.":"Could not list models (HTTP "+o.status+").");let n=((await o.json().catch(()=>({}))).data||[]).map(l=>({id:String(l.id),at:Date.parse(l.created_at||"")||0})),i=l=>n.filter(h=>l.test(h.id)).sort((h,u)=>u.at-h.at||(u.id>h.id?1:-1))[0],r=i(/haiku/i)||i(/sonnet/i),c=i(/sonnet/i)||i(/opus/i)||r;if(!r||!c)throw new Be("No Claude models found for this key.");let d=te();return d.models={coach:r.id,edit:r.id,build:c.id},d.modelsDetectedAt=Date.now(),ye(d),d.models}var hr=!1;async function kt({model:e,role:t,system:o,messages:a,maxTokens:n=8e3,timeoutMs:i=12e4,signal:r}){if(t){if(!te().modelsDetectedAt&&!hr){hr=!0;try{await va()}catch{}}e=te().models[t]||qe[t]||e}try{return await pr({model:e,system:o,messages:a,maxTokens:n,timeoutMs:i,signal:r})}catch(c){if(c.notFound&&t)return await va(),pr({model:te().models[t],system:o,messages:a,maxTokens:n,timeoutMs:i,signal:r});throw c}}async function pr({model:e,system:t,messages:o,maxTokens:a=8e3,timeoutMs:n=12e4,signal:i}){let r=Po();if(!r)throw new Be("No API key yet. A grown-up can add one in the Parent corner.");if(Bo())throw new Be("Today\u2019s AI songs are used up for the family. They refill tomorrow!");let c=te(),d=String(c.apiBase||"https://api.anthropic.com").replace(/\/+$/,""),l=new AbortController,h=setTimeout(()=>l.abort(),n);i&&i.addEventListener("abort",()=>l.abort());let u;try{u=await fetch(d+"/v1/messages",{method:"POST",signal:l.signal,headers:{"content-type":"application/json","x-api-key":r,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:e,max_tokens:a,system:t,messages:o})})}catch(I){throw clearTimeout(h),new Be(I.name==="AbortError"?"The AI took too long. Try again!":"Could not reach the AI. Are you online?")}clearTimeout(h);let p=null;try{p=await u.json()}catch{}if(!u.ok){let I=p&&p.error&&p.error.message?p.error.message:"HTTP "+u.status;if(u.status===401)throw new Be("The API key didn\u2019t work. A grown-up can check it in the Parent corner.");if(u.status===429)throw new Be("The AI is busy or the monthly limit is reached. Try again later.");if(u.status===404||p&&p.error&&p.error.type==="not_found_error"){let S=new Be("That AI model isn\u2019t available.");throw S.notFound=!0,S}throw new Be("The AI said: "+I)}return p&&p.usage&&Id(e,p.usage),{text:(p&&Array.isArray(p.content)?p.content:[]).filter(I=>I.type==="text").map(I=>I.text).join(`
`),usage:p&&p.usage,model:p&&p.model}}function En(e){let t=String(e||"").match(/```(?:html|HTML)?\s*\n([\s\S]*?)```/);if(t)return t[1].trim();let o=String(e||"").search(/<!DOCTYPE html|<html/i);return o>=0?e.slice(o).trim():""}function Ln(e){let t=String(e||""),o=t.match(/^\s*SAY:\s*(.+)$/m);return o?o[1].trim().slice(0,240):(t.split("```")[0].trim().split(`
`).filter(Boolean)[0]||"Here is the new version!").slice(0,240)}function Rd(e){let t=[],o=/<<<<<<< FIND\r?\n([\s\S]*?)\r?\n=======\r?\n([\s\S]*?)\r?\n?>>>>>>> END/g,a;for(;a=o.exec(String(e||""));)t.push({find:a[1],replace:a[2]});let n=[];return String(e||"").replace(/^NOTE:\s*(.+?)\s*::\s*(.+)$/gm,(i,r,c)=>(n.push([r.trim().slice(0,120),c.trim().slice(0,160)]),i)),{edits:t,notes:n.slice(0,5)}}function Nd(e,t){let o=e;for(let a of t){if(!a.find.trim())return null;let n=o.indexOf(a.find);if(n>=0){o=o.slice(0,n)+a.replace+o.slice(n+a.find.length);continue}let i=o.split(`
`),r=a.find.split(`
`).map(d=>d.trim()).filter((d,l,h)=>d||l>0&&l<h.length-1),c=-1;for(let d=0;d+r.length<=i.length&&c<0;d++){let l=!0;for(let h=0;h<r.length;h++)if(i[d+h].trim()!==r[h]){l=!1;break}l&&(c=d)}if(c<0)return null;i.splice(c,r.length,...a.replace.split(`
`)),o=i.join(`
`)}return o}async function xs({code:e,prompt:t,lesson:o,isGame:a,strong:n}){let i=te(),c=(o?"Lesson goal: "+o.challenge+`
`:"")+(a?`This is a game made with the Quest Engine.
`:"")+"Here is the current file:\n```html\n"+e+"\n```\n\nThe player says: "+t,d=n?i.models.build||qe.build:i.models.edit||qe.edit,l=await kt({role:n?"build":"edit",model:d,system:Od,maxTokens:8e3,messages:[{role:"user",content:c}]}),{edits:h,notes:u}=Rd(l.text),p=h.length?Nd(e,h):null;if(p==null&&!h.length){let S=En(l.text);S&&(p=S)}if(p!=null)return{code:p,reply:Ln(l.text),notes:u,model:d,mode:h.length?"edits":"full"};let A=await kt({role:"build",model:i.models.build||qe.build,system:Dd,maxTokens:16e3,messages:[{role:"user",content:c}]}),I=En(A.text);if(!I)throw new Be("The AI answered without code. Try saying it a different way.");return{code:I,reply:Ln(A.text),notes:[],model:i.models.build||qe.build,mode:"full"}}var Gd=["You are the friendly game maker inside Code Quest, a learning app for a 9-year-old. Make ONE complete small video game from the player\u2019s design and song.","Reply with ONE short sentence (max 20 words) for a 9-year-old, then the COMPLETE file in one ```html code block. Nothing after it.","Game rules:","- At the top of the script put `const GAME = { ... }` holding the player\u2019s choices (title, hero, enemy, goal, goalCount, hearts, timeLimit, speed, world, music, extras, controls), each with a short kid comment.","- Every frame call Q.quest({ player: {x, y}, hearts, score, goalLeft, won, lost, enemies, time, level }) and define window.questTools = { goal(): do ONE real goal step through the real game logic (move the hero onto the nearest goal item, the exit, one boss hit, one catch, one defeated baddie, or advance survival time), touchEnemy(): put the hero on the nearest enemy or hazard and clear invincibility so a real hit happens, skip(sec): advance the game clock }. Code Quest uses these to test the game.",`- Show a HUD (hearts with Q.sprite('heart', ..., {empty}), the goal counter, timer if any), a "YOU WIN!" screen with an open chest, and a "Try again!" screen (space or tap restarts). Use Q.music for the world music, Q.sound, Q.particles and Q.shake for juice, and Q.bg('bg.' + world) for the forest, temple, fire and water worlds (for night and sky, draw a gradient sky with stars or clouds).`,"- Controls: arrows (and WASD); jump = space; mouse = Q.mouse / Q.clicked(); on phones the engine shows a D-pad and A/B buttons (A = space)."].concat(On).join(`
`);async function Dn({design:e,song:t,fix:o}){let a=te(),i="The player\u2019s design (JSON): "+JSON.stringify({idea:e.idea||"",hero:e.hero,goal:e.goal,challenge:e.challenge,lose:e.lose,controls:e.controls,world:e.world,extras:e.extras,speed:e.speed,title:e.title})+`

The player\u2019s song:
`+t;o&&(i+=`

Your last version failed these checks, please fix them and return the whole file again:
- `+o.failures.join(`
- `)+`

Last version:
\`\`\`html
`+o.code+"\n```");let r=await kt({role:"build",model:a.models.build||qe.build,system:Gd,maxTokens:16e3,messages:[{role:"user",content:i}]}),c=En(r.text);if(!c||!/Q\.game\s*\(/.test(c))throw new Be("The AI answered without a game.");return{code:c,reply:Ln(r.text)}}async function wr({prompt:e,lesson:t}){let o=te(),n=(await kt({role:"coach",model:o.models.coach||qe.coach,system:Qd,maxTokens:1500,timeoutMs:3e4,messages:[{role:"user",content:"Lesson goal: "+(t?t.challenge:"free build")+`
Player\u2019s song: `+e}]})).text.match(/\{[\s\S]*\}/);if(!n)throw new Be("coach format");let i=JSON.parse(n[0]);return{question:String(i.question||"").slice(0,160),issues:Array.isArray(i.issues)?i.issues:[],missing:Array.isArray(i.missing)?i.missing:[],ok:!!i.ok,source:"ai"}}async function br(e){let t=te(),a=(await kt({role:"coach",model:t.models.coach||qe.coach,system:Wd,maxTokens:1500,timeoutMs:3e4,messages:[{role:"user",content:"Big idea: "+e}]})).text.match(/\{[\s\S]*\}/);return((a?JSON.parse(a[0]):{steps:[]}).steps||[]).map(i=>String(i).slice(0,100)).slice(0,8)}var Tn=new Map;async function Qn({code:e,error:t}){let o=(t||"")+"|"+e.length+"|"+e.slice(0,200)+e.slice(-400);if(Tn.has(o))return Tn.get(o);let a=te(),i=(await kt({role:"coach",model:a.models.coach||qe.coach,system:Pd,maxTokens:1500,timeoutMs:3e4,messages:[{role:"user",content:(t?"The error is: "+t+`
`:"")+"Explain this code simply:\n```html\n"+String(e).slice(0,12e3)+"\n```"}]})).text.trim();return Tn.set(o,i),i}var _d=/\b(better|cool|awesome|nice|good|stuff|something|things?|fix it|make it work|whatever|amazing|fun)\b/i,Wn={what:"What exactly is it? (a button, a lamp, a Keese...)",looks:"How should it look? Name a color or a size.",behaves:"What should it do?",trigger:"When should it happen: on a click, a key press, or by itself?",expected:"What did you expect to happen?",happened:"And what happened instead?",error:"What does the error card say? Put its words in your song."};function kr(e){let t=String(e||"").trim(),o=t.split(/\s+/).filter(Boolean),a=[];return(o.length<4||_d.test(t)&&!/["'\d#]/.test(t)&&o.length<12)&&a.push("vague"),Pn(t)||a.push("too_many_changes"),{question:a.includes("vague")?"Can you say exactly what should change? Use real words, colors or numbers.":"",issues:a,missing:[],ok:!a.includes("vague"),source:"navi"}}function Pn(e){let t=String(e||"").replace(/(["“'])[^"”']*\1/g,"X"),o=(t.match(/\band\b|\balso\b|\bplus\b|\bthen\b/gi)||[]).length,a=(t.match(/,/g)||[]).length,n=t.split(/[.!?]+/).filter(i=>i.trim().length>3).length;return o<=1&&n<=3&&!(a>=2&&o>=1)}var Fd=/^(make|add|put|show|change|give|let|turn|play|move|draw|remove|use|set|create|start|have)\b/i;function Ss(e){let t=String(e||"").trim();if(!t)return[];let o=[];t.split(/(?<=[.!?])\s+/).forEach(i=>{i.split(/\s*,?\s+and\s+(?=(?:make|add|put|show|change|give|let|turn|play|move|draw|remove|use|set|create)\b)|\s*,\s*(?=(?:make|add|put|change|give|turn|play|move|draw|remove|use|set|create)\b)|\s+then\s+|\s*,?\s+also\s+/i).forEach(r=>{let c=r.trim();c.length>1&&o.push(c)})});let a=[],n="";return o.forEach(i=>{if(/^(when|if|every|after|whenever|once)\b/i.test(i)&&!/[.!?]$/.test(i)){n+=(n?" ":"")+i+",";return}let r=(n?n+" ":"")+i;n="",a.length&&!Fd.test(i)?a[a.length-1]+=" "+r:a.push(r)}),n&&(a.length?a[a.length-1]+=" "+n.replace(/,$/,""):a.push(n.replace(/,$/,""))),a}zn();Rn();var lt={...zt,...mo,tTemple:wa.temple,pPolish:wa.platformer,sPolish:wa.shooter,mPolish:wa.match},Sa=e=>(fo.find(t=>t.id===e.unit)||{}).trail||"vibe",Yn=e=>fo.find(t=>t.id===e.unit);function ct(e){return Wo.filter(t=>Sa(t)===e)}function Lr(e){if(te().unlockAll)return!0;let t=ct(Sa(e)),o=t.indexOf(e);return o<=0||!!V().done[t[o-1].id]}function Es(e){let t=V();return ct(e).find(o=>!t.done[o.id])||null}function Ud(e){let t=te();if(t.difficulty&&t.difficulty!=="auto")return t.difficulty;let o=V().skill[e]??50;return o<38?"sprout":o>75?"master":"hero"}function Ut(e,t,o){ee("mistake",{kind:e,lessonId:t||"",detail:o||""})}var Vt=()=>te().aiOn!==!1&&Kt()&&!Bo()&&navigator.onLine!==!1;function se(e,t){return s("div",{class:"navi-bubble"},s("img",{class:"navi-icon",src:X("char.navi"),alt:Ke().fairy}),s("div",{class:"bubble-text"},s("p",null,e),t||null))}var Ar={g1:"Link in the middle",g2:"moving",g3:"walls",g4:"the rupees",g5:"the Keese",bg1:"the lava",g6:"the chasing Keese",g7:"more enemies",g8:"room 2",g9:"sound",g10:"sparkles",bg2:"Morpha",g11:"the title screen",bg3:"Dark Link",g15:"the victory screen",v6:"the greeting",v7:"the green button",v9:"the rupee counter",v10:"the space key",v11:"the shield message",v12:"the hearts",v13:"the Heal button",v14:"the bag",v15:"the chest",v16:"the timer"};function Tr(e){let o=String(e||"").replace(/^(please|can you|could you|now|ok|okay)\s+/i,"").replace(/^(make|add|put|show|change|give|let)\s+/i,"").replace(/[.!?]+$/,"").split(/\s+/).slice(0,4).join(" ");return o.length>26?o.slice(0,26)+"\u2026":o}var Vd={tG:"t15",tD:"t11",hiD1:"hi2",hi3:"hi2",pouchP:"pouch8",petT:"pet1",p1:"p0",s1:"s0",m1:"m0",own1:"own0"};function Zd(e,t){let o=t[1];if(typeof o=="string")return lt[o]?Mr(e,lt[Vd[o]],lt[o]).code:null;let a=e;for(let[n,i]of o){if(!a.includes(n))return null;a=a.replace(n,i)}return a}function Mr(e,t,o){if(e===t||t==null)return{code:o,exact:e===t};let a=[],n=0,i=0;for(let l of Go(t,e))l.t==="same"?(a[n]=i,n++,i++):l.t==="del"?n++:i++;let r=[];n=0;let c=Go(t,o);for(let l=0;l<c.length;){if(c[l].t==="same"){n++,l++;continue}let h=n,u=[],p=[];for(;l<c.length&&c[l].t!=="same";)c[l].t==="del"?(u.push(c[l].s),n++):p.push(c[l].s),l++;r.push({start:h,del:u,add:p})}let d=e.split(`
`);for(let l=r.length-1;l>=0;l--){let h=r[l],u;if(h.del.length){if(u=a[h.start],u==null)return{code:o,exact:!1};for(let p=0;p<h.del.length;p++)if(a[h.start+p]!==u+p||d[u+p]!==h.del[p])return{code:o,exact:!1}}else if(h.start===0)u=0;else{let p=a[h.start-1];if(p==null)return{code:o,exact:!1};u=p+1}d.splice(u,h.del.length,...h.add)}return{code:d.join(`
`),exact:!0}}var Cr={red:"#e03131",orange:"#f76707",yellow:"#fcc419",green:"#2f9e44",blue:"#1c7ed6",purple:"#7048e8",pink:"#e64980",black:"#212529",white:"#f8f9fa",gold:"#f2c94c",brown:"#8a5a33",gray:"#868e96",grey:"#868e96",teal:"#0ca678"};async function Kn(e){let t=e.lesson||null,o=e.steps||null,a=e.limits||{},n=!!e.isGame,i=!!e.free,r=t?Sa(t):n?"game":"vibe",c=Ud(r),d=a.maxPrompts?Math.max(1,a.maxPrompts-(c==="master"?1:0)+(c==="sprout"?1:0)):0,l={versions:[],idx:0,builds:0,stepIdx:0,interacted:!1,errorUnread:!1,lastError:null,readError:!1,undone:!1,waitUndo:!1,waitSpot:!1,busy:!1,flags:e.flags||{},failedAt:0,hintsUsed:0,needWhy:!1,untestedLogged:!1,askedFor:"",practiceOK:!1,escalated:!1,quest:[]},h=e.projectId,u=await it(h);l.versions=u.length?u:[{n:1,code:e.code,prompt:"",reply:"Starting point"}],l.idx=l.versions.length-1,l.versions.forEach(E=>{E.clean==null&&(E.clean=!0)});let p=()=>l.versions[l.idx],A=t?t.id:"",I=!t||i||!!V().done.v8||t.id==="v8"||Sa(t)==="game";try{let E=await U.get("kv","quest:"+h);E&&Array.isArray(E.v)&&(l.quest=E.v)}catch{}let S=s("div",{class:"ws"+(n?" game":"")}),w=s("div",{class:"ws-goal"}),v=s("div",{class:"preview-box"+(n?" game":"")}),y=M("\u25A0 Stop",J,"pv-btn run-btn",{title:"Stop the app"}),C=M("\u2922",()=>Cc(),"pv-btn pv-big",{title:"Play big","aria-label":"Play big"}),T=s("div",{class:"tt-strip",hidden:!0,"aria-label":"Time travel: your saved versions"}),D=M("\u21B6 Undo",vc,"small undo-btn",{hidden:!0,title:"Go back one version"}),O=s("div",{class:"err-card",hidden:!0,role:"alert"}),f=s("div",{class:"coach-host"}),g=s("textarea",{class:"prompt-box",rows:3,maxlength:600,placeholder:"Your song: ONE change. Say what it is, how it looks, what it does. (Press \u{1F3A4} or Fn twice to speak it.)","aria-label":"Your song for the AI"}),m=s("div",{class:"reply-host"}),b=s("div",{class:"code-panel",hidden:!0}),x=s("div",{class:"checks-host"}),k=s("div",{class:"busy",hidden:!0},s("div",{class:"notes"},s("span",null,"\u266A"),s("span",null,"\u266B"),s("span",null,"\u266A"),s("span",null,"\u266C")),s("p",null,"Playing your song for the AI...")),L=M("\u{1F3B5} Play song",Us,"primary big play-btn"),q=M("</> Code",()=>_i(),"ghost code-btn",{"aria-expanded":"false"}),B=s("div",{class:"quest-box",hidden:!0}),N=M("\u{1F4DC} Quest Log",()=>{B.hidden=!B.hidden,N.setAttribute("aria-expanded",String(!B.hidden)),B.hidden||ao()},"ghost small quest-btn",{"aria-expanded":"false"}),Q="read",z=He(v,{onError:(E,G)=>Gi(E,G),onInteract:()=>{l.interacted=!0},onLoop:()=>Gi("This loop ran too long, so Code Quest stopped it.",0),onRunaway:E=>{re(!1),p().clean=!1,uc(E)},onBlocked:()=>pe("Links to other websites are turned off in Code Quest."),onSave:(E,G)=>ss(h,E,G),onLoad:E=>ns(h,E)});function re(E){y.textContent=E?"\u25A0 Stop":"\u25B6 Try it",y.title=E?"Stop the app":"Run the app"}function J(){z.running?(z.stop(),re(!1)):Jo()}function le(){let E=de();L.textContent=E?"\u{1F3B5} Play song \xB7 "+Ro()+" left":"\u{1F3B5} Play song"}function de(){return Vt()}function oe(){return!Kt()||te().aiOn===!1?"":Bo()?"Today\u2019s AI songs are used up (they refill tomorrow).":navigator.onLine===!1?"You\u2019re offline, so the AI can\u2019t hear your song.":""}function ue(){return o?o[l.stepIdx]:null}function ut(){let E=ue();return E?E.suggest:t&&t.suggest||""}function ne(){W(w);let E=ue();w.append(s("div",{class:"goal-main"},s("span",{class:"goal-tag"},"Goal"),s("span",null,E?E.goal:t?t.challenge:e.goal||"Build anything you like, one change at a time!"))),o&&w.appendChild(s("div",{class:"step-pills"},o.map((K,_)=>s("span",{class:"pill"+(_<l.stepIdx?" done":_===l.stepIdx?" now":"")},"Step "+(_+1))))),d&&w.appendChild(s("div",{class:"limit"},"\u{1F3AF} Beat it in "+d+" songs for a bonus heart \u2022 "+l.builds+" played")),a.oneChange&&w.appendChild(s("div",{class:"limit"},"Rule: one change per song (extras go to your Quest Log)"));let G=t&&t.game&&(V().plans||{})[t.unit];G&&w.appendChild(s("div",{class:"plan-line"},s("b",null,"Your plan: "),["You: "+G.you,"Win: "+G.win,"Baddie: "+G.baddie].filter(K=>!/: $/.test(K)).join(" \u2022 ")))}function Le(){U.put("kv",{k:"quest:"+h,v:l.quest}).catch(()=>{}),N.textContent="\u{1F4DC} Quest Log"+(l.quest.filter(E=>!E.done).length?" ("+l.quest.filter(E=>!E.done).length+")":"")}function Dt(E,G){E.forEach(K=>l.quest.push({t:K.replace(/[,;]+$/,""),done:!1,from:G||"you"})),Le()}function ao(){W(B);let E=ut(),G=E&&!i&&(c==="sprout"||c==="hero"||l.builds+l.hintsUsed>=2||l.failedAt);B.appendChild(s("div",{class:"song-title"},"\u{1F4DC} Quest Log: one change at a time")),G&&B.appendChild(M("\u2728 Navi\u2019s idea: \u201C"+E+"\u201D",()=>{g.value=E,l.hintsUsed++,B.hidden=!0,g.focus()},"chip try"));let K=l.quest.filter(H=>!H.done);K.length?B.appendChild(s("ol",{class:"quest-list"},K.map(H=>s("li",null,M(H.t,()=>{g.value=H.t,H.done=!0,Le(),B.hidden=!0,g.focus()},"quest-item",{title:"Use this as my next song"}),M("\u2715",()=>{H.done=!0,Le(),ao()},"tiny ghost",{"aria-label":"Remove"}))))):G||B.appendChild(s("p",{class:"muted small"},"No steps yet. Type a big idea below and Navi will split it into small songs.")),B.appendChild(s("div",{class:"chips song-patterns"},s("span",{class:"muted small"},"Song patterns:"),M("When __, do __",()=>{g.value="When I ___, make ___ happen.",g.focus()},"chip"),M("Debugging song",()=>{g.value="I did ___. I expected ___. I got ___. Please fix it.",g.focus()},"chip")));let _=s("input",{class:"inp",placeholder:"Big idea, e.g. a dungeon with a boss and treasure",maxlength:140,"aria-label":"Big idea"});B.append(_,M("Break it into steps",async H=>{let $=_.value.trim();if(!$){_.focus();return}let he=Je($),ge=[];if(de()){H.target.disabled=!0,H.target.textContent="Navi is planning...";try{ge=await br(he.text)}catch{ge=[]}}ge.length||(ge=Ss(he.text).length>1?Ss(he.text):(n?["Add the hero and make it move with the arrow keys","Add walls the hero can\u2019t walk through","Add rupees to collect and a score","Add one enemy that moves back and forth","Give the hero 3 hearts; touching the enemy costs one","Add a door to a second room","Add a boss in the last room","Show a victory screen"]:["Show a title and one big button","When I click the button, show a message","Add a score that goes up","Add a color change when the score reaches 10","Add a reset button"]).map(Ie=>Ie+($.length<40?" ("+$+")":""))),Dt(ge.slice(0,8),"navi"),ee("questlog",{lessonId:A,projectId:h,idea:he.text,steps:ge.length}),ao()},"small"))}function Jo(){O.hidden=!0,l.lastError=null,z.run(p().code,{game:n}),re(!0);let E=p();setTimeout(()=>{p()===E&&!l.lastError&&z.running&&(E.clean=!0)},2500)}function Ri(){for(let E=l.idx-1;E>=0;E--)if(l.versions[E].clean!==!1)return E;return 0}function uc(E){W(O),O.append(s("div",{class:"err-head"},s("span",{class:"err-icon"},"!"),s("b",null,E==="flood"?"Too many timers!":"Your code ran forever")),s("p",{class:"plain"},E==="flood"?"The app started hundreds of timers, so Code Quest stopped it and made a fresh safe box.":"Something kept going and never stopped (a loop or a function calling itself). Code Quest stopped it and made a fresh safe box."),s("div",{class:"row"},l.idx>0?M("\u21B6 Back to the last version that worked",()=>Va(Ri()),"small primary"):null,M("\u{1F3B6} Make a debugging song",()=>Ni("it ran forever"),"small"))),O.hidden=!1,l.needWhy=l.builds>0,F("soft")}function Ni(E){g.value="I did: "+(l.interacted?"tried my app":"pressed Try it")+". I expected: "+(ue()?ue().goal.toLowerCase():"it to work")+". I got: "+E+". Please fix it.",g.focus(),W(f),f.appendChild(se("That\u2019s a debugging song: I did __, I expected __, I got __. Change the words so they match what YOU saw, then play it."))}function Gi(E,G){if(l.lastError&&l.lastError.msg===E)return;let K=ms(E);l.lastError={msg:E,line:G},l.errorUnread=!0,l.failedAt=Date.now(),p().clean=!1,l.builds>0&&(l.needWhy=!0),W(O);let _=de()?M("Ask Navi to explain more",async H=>{H.target.disabled=!0,H.target.textContent="Navi is thinking...";try{let $=await Qn({code:p().code,error:E});O.appendChild(s("p",{class:"ai-explain"},$))}catch($){O.appendChild(s("p",null,$.message))}H.target.remove()},"tiny ghost"):null;O.append(s("div",{class:"err-head"},s("span",{class:"err-icon"},"!"),s("b",null,K.title),G?s("span",{class:"err-line"},"line "+G):null),s("p",{class:"plain"},"\u{1F9DA} "+K.text),s("p",{class:"raw"},"Computer words: "+E),s("div",{class:"row"},l.idx>0?M("\u21B6 Undo to the last good version",()=>Va(Ri()),"small"):null,M("\u{1F3B6} Put it in a debugging song",()=>{l.errorUnread=!1,l.readError=!0,Ni('an error: "'+E.slice(0,80)+'"'),ht()},"small"),M("Got it",H=>{l.errorUnread=!1,l.readError=!0,H.target.remove(),ht()},"small ghost")),_),O.hidden=!1,F("soft")}function _i(E){let G=E??b.hidden;b.hidden=!G,q.setAttribute("aria-expanded",String(G)),q.classList.toggle("on",G),G&&Xo()}function Fi(){return l.idx>0?l.versions[l.idx-1].code:null}function Xo(){W(b);let E=s("div",{class:"code-tabs",role:"tablist"},[["read","\u{1F441} Read"],["explain","\u2753 Explain"],["try","\u270E Try it yourself"]].map(([G,K])=>M(K,()=>{Q=G,Xo()},"tab"+(Q===G?" on":""),{role:"tab"})));if(b.appendChild(E),Q==="read"){let G=(t&&t.tour||[]).concat(p().notes||[]);b.appendChild(jn(p().code,Fi(),G,{changesFirst:aa()})),n&&b.appendChild(s("p",{class:"muted small"},"This game uses the Quest Engine (the Q. commands). It is built into Code Quest, so the game code stays short and easy to read."))}else Q==="explain"?hc():pc()}async function hc(){let E=s("div",{class:"explain-host"});b.appendChild(E);let G=p(),K=G.explain||G.claim||t&&t.explain;if(!G.explain&&de()&&!G.claim){E.appendChild(se("Let me look at the code..."));try{K=await Qn({code:G.code,error:l.lastError&&l.lastError.msg}),G.explain=K}catch(_){K=K||_.message}W(E)}K||(K=(G.notes&&G.notes.length?G.notes.map(_=>_[1]).join(" "):"")||(t&&t.tour&&t.tour.length?t.tour.map(_=>_[1]).join(" "):"This code has three parts: HTML makes the things on the page, CSS (in <style>) makes them look nice, and JavaScript (in <script>) makes them do things.")),ee("explain",{lessonId:A,projectId:h}),E.appendChild(se(K))}function pc(){let E=p().code,G=E.split(`
`),K=Fi(),_=[];K!=null&&(_=Go(K,E).filter(ke=>ke.t==="add").map(ke=>ke.n-1)),!_.length&&t&&t.tour&&G.forEach((ke,Ge)=>{t.tour.some(([xe])=>ke.includes(xe))&&_.push(Ge)});let H=/(['"])((?:\\.|(?!\1).){1,40})\1|#[0-9a-fA-F]{3,6}\b|\b\d+(?:\.\d+)?\b/g,$=[];for(let ke of _){let Ge=G[ke]||"";if(/^\s*\/\//.test(Ge)||/getElementById|querySelector|addEventListener\('|Q\.sprite\('|Q\.sound\('|Q\.music\(|classList/.test(Ge)&&!/textContent|Q\.text/.test(Ge))continue;let xe;for(H.lastIndex=0;(xe=H.exec(Ge))&&$.length<4;){let at=xe[2]!=null?xe[2]:xe[0];$.push({n:ke,start:xe.index+(xe[2]!=null?1:0),len:at.length,val:at,kind:xe[2]!=null?"text":/^#/.test(at)?"color":"number"})}if($.length>=4)break}let he=s("div",{class:"try-host"});if(b.appendChild(he),!$.length){he.appendChild(se("Build something first. Then you can try changing a tiny value yourself here (it\u2019s optional!)."));return}he.appendChild(se("Optional: change ONE tiny value yourself and watch your app change. Words, numbers or colors."));let ge=$.map(ke=>ke.val),Ie=null,Te=null,Qt=()=>{let ke=G.slice(),Ge={};$.forEach((xe,at)=>{(Ge[xe.n]=Ge[xe.n]||[]).push([xe,ge[at]])});for(let[xe,at]of Object.entries(Ge)){let At=ke[xe];at.sort((ta,en)=>en[0].start-ta[0].start).forEach(([ta,en])=>{At=At.slice(0,ta.start)+String(en).replace(/['"\\\n<>`]/g,"")+At.slice(ta.start+ta.len)}),ke[xe]=At}return ke.join(`
`)};$.forEach((ke,Ge)=>{let xe=s("input",{class:"inp try-inp",value:ke.val,type:ke.kind==="number"?"number":ke.kind==="color"?"color":"text",maxlength:40,"aria-label":"Change this value"});xe.addEventListener("input",()=>{ge[Ge]=xe.value,clearTimeout(Te),Te=setTimeout(()=>{Ie=Qt(),O.hidden=!0,l.lastError=null,z.run(Ie,{game:n}),re(!0),ea.disabled=!1},350)});let at=G[ke.n];he.appendChild(s("div",{class:"try-row"},s("code",{class:"try-line",html:Ts(at.slice(0,Math.max(0,ke.start-(ke.kind==="text"?1:0)))+"\u2026")[0]||""}),xe,s("span",{class:"muted small"},"line "+(ke.n+1))))});let ea=M("\u2714 Keep my change",async()=>{Ie&&(await Zs({code:Ie,reply:"You changed it yourself. Real coder move!"},"(I changed a value myself)","me"),ee("microedit",{lessonId:A,projectId:h}))},"primary small");ea.disabled=!0,he.appendChild(s("div",{class:"row"},ea,M("Undo my change",()=>{Ie=null,Jo(),Xo()},"ghost small")))}function fc(E){let G=E.find(K=>!l.askedFor.includes(K))||E[0];return l.askedFor+=","+G,Wn[G]||"Can you say exactly what should change?"}function mc(E,G){W(f),f.appendChild(se(E,s("div",{class:"row"},M("\u270E Improve my song",()=>{W(f),f.appendChild(se(E)),g.focus()},"ghost small"),M("Send as is",()=>{W(f),Ua(g.value.trim()||G,!0)},"primary small")))),F("fairy")}function gc(){W(f);let E=s("input",{class:"inp",placeholder:"A few words...",maxlength:100,"aria-label":"Why do you think?"}),G=["My song was too vague","Something broke","The AI did something else","I\u2019m not sure yet"],K="",_=s("div",{class:"chips"},G.map(H=>M(H,$=>{K=H,_.querySelectorAll(".chip").forEach(he=>he.classList.remove("on")),$.target.classList.add("on")},"chip")));f.appendChild(se("That was a surprise! Quick Why?: what do you think happened?",s("div",null,_,E,M("Tell Navi",()=>{let H=E.value.trim();if(!K&&H.split(/\s+/).filter(Boolean).length<2){E.focus();return}ee("reflection",{lessonId:A,projectId:h,q:"What happened? (after a surprise)",chip:K,text:H,good:!0,kind:"surprise"}),l.needWhy=!1,W(f),F("ok"),f.appendChild(se("Good thinking! Now play your next song."))},"primary small")))),F("fairy")}async function Us(){if(l.busy)return;let E=g.value.trim(),G=ue();if(l.waitUndo){W(f),f.appendChild(se("First go back to the version that worked: tap \u201C\u21B6 Undo\u201D.")),D.classList.add("pulse");return}if(l.waitSpot){Js();return}if(!E){W(f),f.appendChild(se("Write your song first! Tell the AI one change.")),g.focus();return}let K=Je(E);if(K.found.length){g.value=E=K.text,ee("privacy",{lessonId:A,projectId:h,found:K.found}),W(f),f.appendChild(se("Let\u2019s keep real names out of songs. I swapped personal info for "+K.found.map(Te=>"["+Te+"]").join(", ")+". Press Play song again when you\u2019re ready!"));return}if(l.needWhy){gc();return}let _=oe();if(_&&!l.practiceOK){W(f),f.appendChild(se(_+" Want to use practice mode for now? Navi\u2019s helper only knows the lesson songs.",M("Use practice mode",()=>{l.practiceOK=!0,W(f),Us()},"small")));return}if(a.readError&&l.errorUnread){W(f),f.appendChild(se("Boss rule: read the error first! It\u2019s in the orange card under your app.")),Ut("didnt_read_error",A);return}if((i||!t||a.oneChange)&&!(G&&G.allowMessy)&&!Pn(E)){let Te=Ss(E);if(Te.length>1)Dt(Te.slice(1),"you"),Ut("too_many_changes",A,E),g.value=E=Te[0],W(f),f.appendChild(se("That\u2019s "+Te.length+" changes! I\u2019ll play the first one now and saved the others in your \u{1F4DC} Quest Log."));else if(a.oneChange){W(f),f.appendChild(se("Boss rule: just ONE change per song! Which one first?")),Ut("too_many_changes",A,E);return}}d&&l.builds===d&&!l.hintShown&&(l.hintShown=!0,yc()),l.builds>0&&!l.interacted&&!l.untestedLogged&&(l.untestedLogged=!0,Ut("didnt_test",A,"played a new song without trying the last version"));let H=[],$=!1,he="",ge=de()&&!l.practiceOK;if(t&&!i){let Te=An(E,t.id,l.stepIdx);H=Te.missing,Te.ok&&ge===!1&&($=!1)}else if($=!kr(E).ok,ge&&($||E.split(/\s+/).length<8)){L.disabled=!0;try{let Qt=await wr({prompt:E,lesson:t});Qt.ok?$=!1:(H=Qt.missing||[],he=Qt.question,$=!0)}catch{}L.disabled=!1}let Ie=$||(c==="master"?H.length>=2:H.length>=1);if(ee("coach",{lessonId:A,projectId:h,prompt:E,question:Ie?he||(H.length?Wn[H[0]]:"vague"):"clear",issues:H.length||$?["vague"]:[],source:ge?"ai":"navi"}),Ie){Ut("vague_prompt",A,E),mc(he||(H.length?fc(H):"Can you say exactly what should change? Use real words, colors or numbers."),E);return}W(f),f.appendChild(se("Clear song! \u2728")),Ua(E,!1)}function yc(){ee("bossHint",{lessonId:A});let E=ut();W(f),f.appendChild(se("You\u2019ve used the target songs, so no bonus heart this time, but heroes keep going! Free hint: "+(E?"\u201C"+E+"\u201D":"say exactly what should change, one thing at a time."),E?M("Use the hint",()=>{g.value=E,W(f)},"small"):null))}function Vs(){let E=ue(),G=E?E.mock:t&&t.mock;return G?{code:lt[G.code],reply:G.reply,key:G.code}:null}function wc(E,G){let K=G.match(/["“]([^"”]{1,60})["”]/);if(K&&t&&t.slot&&E.includes(t.slot)&&(E=E.split(t.slot).join(K[1].replace(/[<>\\'`]/g,""))),t&&t.colorSlot){let _=Object.keys(Cr).find(H=>new RegExp("\\b"+H+"\\b","i").test(G));_&&E.includes(t.colorSlot)&&(E=E.split(t.colorSlot).join(Cr[_]))}return E}function bc(E){if(t&&t.id==="v6"){let G=E.match(/["“]([^"”]{1,60})["”]/),K=G?G[1].replace(/[<>\\'`]/g,""):"Hello!";return p().code.replace("<h1>My First App</h1>",`<h1>My First App</h1>
  <p style="color: #ffe066; font-size: 22px;">`+K+" (I guessed: shown right away, at the top)</p>")}return n?dr(p().code):bs(p().code)}function $o(E){l.busy=E,k.hidden=!E,L.disabled=E,E||le()}async function Ua(E,G,K){if(l.busy)return;l.errorUnread&&Ut("didnt_read_error",A),$o(!0),F("song");let _=de()&&!l.practiceOK,H=null,$=_?"ai":"mock",he=!1;try{if(_)H=await xs({code:p().code,prompt:E,lesson:t,isGame:n,strong:K}),l.lastPrompt=E,l.lastModelStrong=!!K;else{await new Promise(Te=>setTimeout(Te,800));let ge=ue();if(i||!Vs()){$o(!1),W(f),f.appendChild(se(i?"Free builds use the real AI, so they need a grown-up\u2019s AI key (Parent corner). For now, try a scripted remix below: each one changes one thing!":"Practice mode only knows Navi\u2019s songs. Try a magic change, or ask a grown-up to add an AI key in the Parent corner.")),Ja.classList.add("pulse-soft");return}let Ie=An(E,t.id,l.stepIdx);if(!Ie.ok&&!(ge&&ge.allowMessy))he=!0,H={code:bc(E),reply:"I wasn\u2019t sure what you meant, so I guessed!"},l.lastMissing=Ie.missing;else{let Te=Vs(),Qt=e.startKey||t&&t.start,ea=l.stepIdx>0&&o?lt[o[l.stepIdx-1].mock.code]:lt[Qt],ke=p().code;if(p().source==="guess"){for(let At=l.idx;At>=0;At--)if(l.versions[At].source!=="guess"){ke=l.versions[At].code;break}}let Ge=Mr(ke,ea,Te.code),xe=E.match(/["\u201C]([^"\u201D]{1,60})["\u201D]/),at=xe&&t.slot?Te.reply.split(t.slot).join(xe[1]):Te.reply;H={code:wc(Ge.code,E),reply:at+(Ge.exact?"":" (Navi\u2019s helper rebuilt it from the lesson\u2019s version.)")}}}}catch(ge){$o(!1);let Ie=Vs();W(f),f.appendChild(se(ge.message,Ie&&!i?M("Use practice mode for this song",()=>{l.practiceOK=!0,W(f),Ua(E,G)},"small"):null));return}await Zs(H,E,$,he)}async function Zs(E,G,K,_){let H=ue(),$=await Lo(h,{code:E.code,prompt:G,reply:E.reply,source:_?"guess":K}),he={n:$.n,code:E.code,prompt:G,reply:E.reply,source:_?"guess":K,label:_?"the AI\u2019s guess":kc(G),notes:E.notes||[],clean:!0,claim:H&&H.spot&&H.spot.openCode?E.reply:null};l.versions.push(he),l.idx=l.versions.length-1,l.builds++,l.interacted=!1,l.errorUnread=!1,l.lastError=null,l.untestedLogged=!1,l.askedFor="",ee("prompt",{lessonId:A,projectId:h,prompt:G,source:_?"guess":K,version:$.n,issues:[]});let ge=te();if(ge.buildsSinceBackup=(ge.buildsSinceBackup||0)+1,ye(ge),$o(!1),F(_?"soft":"ok"),g.value="",W(m),m.appendChild(s("div",{class:"ai-reply"+(_?" guessed":"")},s("img",{src:X("item.ocarina"),alt:"",class:"reply-icon"}),s("div",null,s("b",null,K==="mock"?"Navi\u2019s helper (practice mode): ":K==="me"?"You: ":K==="template"?"Remix: ":"Your AI helper: "),E.reply))),Jo(),b.hidden||(Q="read",Xo()),D.hidden=!1,$s(),W(f),_){l.needWhy=!0;let Ie=(l.lastMissing||[]).map(Te=>ur[Te]).join(" and ");f.appendChild(se("See? It guessed. Try being specific."+(Ie?" Your song didn\u2019t say "+Ie+".":""),M("\u270E Try a clearer song",()=>{W(f),g.focus()},"small")))}else H&&H.requireUndo?(l.waitUndo=!0,f.appendChild(se("Uh oh... the button stopped working! Too many changes at once makes bugs hard to find. Tap \u21B6 Undo to go back.")),D.classList.add("pulse")):H&&H.spot?(l.waitSpot=!0,setTimeout(Js,700)):((K==="mock"||K==="ai")&&f.appendChild(se("Clear song! \u2728 Now try it in your app.")),Xs());ne(),e.onBuilt&&e.onBuilt(l),ht(!0)}function kc(E){return t&&Ar[t.id]&&!o?Ar[t.id]:Tr(E)}function Js(){let E=ue()&&ue().spot;if(!E){l.waitSpot=!1;return}W(f),E.openCode&&_i(!0),f.appendChild(se(E.q,s("div",{class:"row"},M(E.yes,()=>{W(f),f.appendChild(se(E.hintYes||"Look again carefully.",M("Check again",Js,"small"))),F("soft")},"ghost small"),M(E.no,()=>{l.waitSpot=!1,l.flags.spotted=!0,l.needWhy=!1,ee("spotted",{lessonId:A}),W(f),F("ok"),f.appendChild(se(E.win)),Xs(!0),ne(),ht(!0)},"primary small"))))}function Xs(E){o&&(l.stepIdx++,!E&&l.stepIdx<o.length&&(W(f),f.appendChild(se("Nice! Next: "+o[l.stepIdx].goal))),ne())}function Va(E){l.busy||E===l.idx||(l.idx=E,l.undone=!0,l.needWhy=!1,D.classList.remove("pulse"),ee("undo",{lessonId:A,projectId:h,to:p().n}),F("click"),Jo(),b.hidden||Xo(),W(m),m.appendChild(s("div",{class:"ai-reply"},s("b",null,"Back to version "+p().n+".")," Every version is still saved.")),l.waitUndo&&(l.waitUndo=!1,W(f),f.appendChild(se("Phew! The button works again. Now make just ONE change.")),Xs(!0),ne()),$s(),ht(!0))}function vc(){if(l.idx<=0){pe("This is the very first version.");return}Va(l.idx-1)}function $s(){if(W(T),!I||l.versions.length<2){T.hidden=!0;return}T.hidden=!1,T.appendChild(s("span",{class:"tt-title"},"\u23F3 Time travel")),l.versions.forEach((E,G)=>{let K=l.versions[G+1],_=G===0?K&&K.label?"before "+K.label:"the start":E.source==="guess"?"the AI\u2019s guess":"after "+(E.label||Tr(E.prompt)||"a change");T.appendChild(M(s("span",{class:"tt-inner"},s("span",{class:"tt-thumb src-"+(E.source||"start")},n?"\u{1F3AE}":"\u{1F4F1}",s("b",null,String(E.n||G+1))),s("span",{class:"tt-label"},_)),()=>Va(G),"tt-card"+(G===l.idx?" cur":""),{title:"Go to version "+(E.n||G+1)+": "+_}))}),setTimeout(()=>{let E=T.querySelector(".tt-card.cur");E&&E.scrollIntoView&&E.scrollIntoView({block:"nearest",inline:"nearest"})},30)}let et=[];function xc(){let E=t&&t.checks?t.checks.slice():[];return t&&t.kind==="build"&&E.push({t:t.breakIt||(n?"Try to break it: walk into walls and enemies, press keys fast. Does the old stuff still work?":"Try to break it: click everything 10 times fast. Still OK?"),breakIt:!0}),E}async function ht(E){if(!t||!t.checks)return;if(l.builds<1&&!l.flags.preChecked){W(x);return}if(o&&l.stepIdx<o.length){W(x);return}let G=p().code,K=xc();if(!et.length||E){et=K.map((H,$)=>({c:H,status:H.auto?"run":et[$]&&et[$].status==="ok"?"ok":"todo"})),Za(),await Promise.all(et.map(async H=>{let $=H.c.auto;if(!$)return;let he=!1;if($.code)try{he=new RegExp($.code,"i").test(G)}catch{he=!1}else $.run?he=await bt(G,$):$.undo?he=l.undone:$.readError?he=l.readError:$.builds?he=l.builds>=$.builds:$.shared?he=!!l.flags.shared:$.tests?he=!!l.flags.tests:$.order?he=!!l.flags.order:$.spotted?he=!!l.flags.spotted:he=!!l.flags[Object.keys($)[0]];H.status=he?"pass":"fail"}));let _=p();if(_.source==="ai"&&!l.lastModelStrong&&!l.escalated&&l.lastPrompt&&et.some(H=>H.status==="fail"&&H.c.auto&&(H.c.auto.run||H.c.auto.code))&&de()){l.escalated=!0,W(f),f.appendChild(se("The quick AI missed a spot. Asking the stronger AI to try your song (uses 1 more song)...")),l.idx=Math.max(0,l.idx-1),Ua(l.lastPrompt,!1,!0);return}et.some(H=>H.status==="fail")&&_.source!=="guess"&&l.builds>0&&(l.needWhy=!0)}else et.forEach(_=>{let H=_.c.auto;H&&(H.undo&&l.undone&&(_.status="pass"),H.readError&&l.readError&&(_.status="pass"),H.shared&&l.flags.shared&&(_.status="pass"),H.tests&&l.flags.tests&&(_.status="pass"),H.spotted&&l.flags.spotted&&(_.status="pass"))});Za()}function Za(){W(x);let E=et.filter(_=>!(_.status==="pass"||_.status==="ok")).length,G=E===0,K=s("ul",{class:"checklist"},et.map((_,H)=>{let he=_.status==="pass"||_.status==="ok"?"\u2714":_.status==="run"?"\u2026":_.status==="fail"?"\u25CB":"\u25A1",ge=s("li",{class:"ck "+(_.status==="fail"?"left":_.status)+(_.c.breakIt?" break-it":"")},s("span",{class:"ck-icon"},he),s("span",{class:"ck-t"},_.c.t,_.c.auto?s("span",{class:"ck-auto"},_.status==="fail"?" (not yet)":" (Navi checks)"):null));return!_.c.auto&&_.status!=="ok"&&ge.appendChild(M(_.c.breakIt?"I tried! \u2714":"I tested it \u2714",()=>Sc(H),"tiny")),_.status==="fail"&&_.c.auto&&(_.c.auto.run||_.c.auto.code)&&ge.appendChild(M("It works for me",()=>{if(!l.interacted){Hi();return}_.status="ok",ee("override",{lessonId:A,check:_.c.t}),Za()},"tiny ghost")),ge}));if(x.append(s("h3",{class:"ck-title"},G?"\u2705 Success checklist":"\u2705 Success checklist \u2022 "+E+" thing"+(E>1?"s":"")+" left"),K),et.some(_=>_.status==="fail")&&x.appendChild(se(p().source==="guess"?"The AI guessed, so it\u2019s not there yet. Play a clearer song, or Undo.":"Almost! "+E+" thing"+(E>1?"s":"")+" left. Read the goal again, play a clearer song, or Undo. You\u2019ve got this!")),t.testPick&&!l.flags.tests&&x.appendChild(Hn(t.testPick,()=>{l.flags.tests=!0,ht()})),t.share&&!l.flags.shared&&x.appendChild(s("div",{class:"row"},M("\u2B07 Download my game",Ac,"small"),M("\u2605 Add to my gallery",Tc,"small"))),G){if(d&&l.builds<=d&&!l.flags.bonus){l.flags.bonus=!0;let _=V();_.heartContainers=(_.heartContainers||0)+1,me(_),pe("Target beaten! Bonus heart container \u2764"),ee("bonus",{lessonId:A})}x.appendChild(M("All checked! Next: Why did it work? \u2192",()=>e.onChecksPassed&&e.onChecksPassed(l),"primary big")),F("ok")}}function Hi(){W(f),f.appendChild(se("Test it first! Click, tap or press keys in your app, then tick.")),Ut("didnt_test",A)}function Sc(E){if(!l.interacted){Hi();return}et[E].status="ok",F("click"),Za()}async function Ac(){st((e.name||"my-game").replace(/[^\w-]+/g,"-").toLowerCase()+".html",Ht(p().code,e.name),"text/html"),l.flags.shared=!0,ee("export",{projectId:h}),pe("Downloaded! Open the file to play it anywhere."),ht()}async function Tc(){let E=await U.get("projects",h);E&&(E.inGallery=!0,await U.put("projects",E)),l.flags.shared=!0,pe("Added to your gallery \u2605"),ht()}let Ja=s("div",{class:"magic"});e.magic&&e.magic.length&&(!de()||i||!t)&&Ja.append(s("div",{class:"muted small"},i?"Scripted remixes (no key needed):":"Magic changes (work without a key):"),s("div",{class:"chips"},e.magic.map(E=>M("\u2728 "+E[0],()=>{if(l.busy)return;let G=Zd(p().code,E);if(!G){pe("That remix doesn\u2019t fit this version. Undo to try it.");return}$o(!0),Ja.classList.remove("pulse-soft"),setTimeout(()=>Zs({code:G,reply:"Remix: "+E[0]+"."},E[0],"template"),600)},"chip magic-chip"))));function Cc(){let E=s("div",{class:"big-host"}),G=He(E,{onSave:(K,_)=>ss(h,K,_),onLoad:K=>ns(h,K),onInteract:()=>{l.interacted=!0}});Me({title:e.name||"Play",cls:"big-modal",body:E,actions:[{label:"Close"}],onClose:()=>G.destroy()}),setTimeout(()=>G.run(p().code,{game:n}),50)}v.append(s("div",{class:"pv-bar"},y),C);let Ec=s("div",{class:"ws-left"},v,s("div",{class:"row under-preview"},D),T,O),Lc=s("div",{class:"ws-right"},f,k,s("label",{class:"prompt-label"},"\u{1F3B5} Your song for the AI"),g,s("div",{class:"row play-row"},L,N,q),B,Ja,m,b);if(S.append(w,s("div",{class:"ws-cols"},Ec,Lc),x),e.prefill&&(g.value=e.prefill),g.addEventListener("keydown",E=>{E.key==="Enter"&&(E.metaKey||E.ctrlKey)&&Us()}),c==="sprout"&&ut()&&!i&&(B.hidden=!1,ao()),Le(),ne(),$s(),le(),l.versions.length>1&&(D.hidden=!1),setTimeout(Jo,30),t&&!e.quietMode){let E=oe();i&&!de()?f.appendChild(se("Free build! The real AI follows any song you play, so it needs a grown-up\u2019s AI key. Without one, try the scripted remixes below.")):E?f.appendChild(se(E+" You can use practice mode when you play your song.")):!de()&&!i&&f.appendChild(se("Practice mode: Navi\u2019s helper only builds the right thing if your song is specific. Vague songs make it guess!")),e.bridgeWords&&f.appendChild(se("Remember your words for Link: \u201C"+e.bridgeWords+"\u201D? That was your first prompt! Now play a song for the AI the same way: exact and clear."))}return l.builds===0&&e.flags&&e.flags.preChecked&&ht(),{el:S,st:l,destroy:()=>z.destroy(),refreshChecks:ht,cur:p}}var Er={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8};function Un(e){let t=String(e||"").toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(Boolean),o=c=>/^\d+$/.test(c)||Er[c],a=c=>/^\d+$/.test(c)?Number(c):Er[c],n=/^(steps?|times?|squares?|spaces?|blocks?|go|move|walk)$/,i=new Set,r=[];return t.forEach((c,d)=>{if(!/^(right|left|up|down)$/.test(c))return;let l=null;for(let h of[d+1,d+2])if(h<t.length&&o(t[h])&&!i.has(h)&&(h===d+1||n.test(t[d+1]))){l=a(t[h]),i.add(h);break}if(l==null){for(let h of[d-1,d-2])if(h>=0&&o(t[h])&&!i.has(h)&&(h===d-1||n.test(t[d-1]))){l=a(t[h]),i.add(h);break}}for(let h=0;h<Math.min(8,l||1);h++)r.push(c)}),r}async function Ir(e,t,o){let a=Yn(t),n=Sa(t),i={},r=["intro"],c=V(),d=ct(n).find(b=>b.unit===t.unit)===t;t.game&&d&&!(c.plans||{})[t.unit]&&r.push("plan"),t.kind==="puzzle"&&r.push("puzzle"),t.words&&r.push("words"),t.kind==="puzzle"&&r.push("check"),t.kind==="cards"&&r.push("cards","demo","check"),t.pick&&r.push("pick"),t.order&&r.push("order"),t.spec&&r.push("spec"),t.builder&&r.push("builder");let l=!!(t.game&&/^t\d+$/.test(t.start||"")&&!t.pickTemplate);t.pickTemplate&&r.push("template"),l&&!c.myGameId&&r.push("name"),t.kind==="build"&&r.push("build"),r.push("why");let h=Ze[t.id];h&&ba[h.idea]&&Yt.some(b=>b.topic===ba[h.idea])&&r.push("quick"),r.push("reward");let u=0,p=null,A="",I=Date.now(),S=!1,w=0,v=null;Ae(t.boss?"boss":"lesson:"+t.unit);let y=s("div",{class:"lesson-top"}),C=s("div",{class:"lesson-body unit-"+a.id}),T=X("unitbg."+a.id);T&&/^data:image\/(webp|svg)/.test(T)&&(C.style.backgroundImage='linear-gradient(180deg, rgba(8,20,12,.35), rgba(8,20,12,.72) 55%), url("'+T+'")'),W(e).append(y,C);function D(){W(y),y.append(M("\u2190",O,"ghost back-btn",{"aria-label":"Back to the map"}),s("div",{class:"lt-title"},s("div",{class:"lt-unit"},a.name+(t.boss?" \u2022 Boss":"")),s("div",{class:"lt-name"},t.title)),s("div",{class:"dots"},r.slice(0,-1).map((b,x)=>s("span",{class:"dot"+(x<u?" done":x===u?" now":"")}))))}function O(){!S&&w&&Date.now()-w<6e4&&Date.now()-I<10*6e4&&Ut("gave_up_fast",t.id),p&&p.destroy(),o("#/trail/"+n)}o.onLeave=()=>{p&&p.destroy()};function f(){u++,F("click"),m(),window.scrollTo({top:0,behavior:"smooth"})}let g=b=>M(b||"Next \u2192",f,"primary big");async function m(){D(),W(C);let b=r[u];if(b==="intro"){let x=ga[t.mentor]||ga.navi;C.append(s("div",{class:"intro card-panel"},s("div",{class:"intro-art"},s("img",{class:"portrait big",src:X("char."+t.mentor),alt:x.name}),t.boss?s("img",{class:"portrait boss",src:X("boss."+t.boss),alt:gs[t.boss]}):null),s("div",{class:"intro-text"},s("div",{class:"mentor-name"},t.boss?gs[t.boss]+" appears!":x.name+" and "+Ke().fairy),h?s("div",{class:"big-idea"},s("span",{class:"idea-tag"},"Big idea"),s("b",null,h.name)," \u2014 "+h.line):null,se(t.navi),s("div",{class:"challenge"},s("b",null,"Your challenge: "),t.challenge),t.limits?s("div",{class:"limits"},t.limits.maxPrompts?s("span",{class:"pill"},"Max "+t.limits.maxPrompts+" prompts (then a free hint)"):null,t.limits.oneChange?s("span",{class:"pill"},"One change per prompt"):null,t.limits.readError?s("span",{class:"pill"},"Read errors first"):null):null,M(t.boss?"Face the boss! \u2694":"Let\u2019s go! \u2192",f,"primary big")))),t.boss&&F("boss")}else if(b==="plan"){let x=[["you","What do you do?",["Collect rupees","Find the key","Reach the door"]],["win","How do you win?",["Collect them all","Reach the exit","Beat the boss"]],["baddie","What does the baddie do?",["Flies back and forth","Chases you","Shoots fireballs"]]],k={};C.append(s("div",{class:"card-panel plan-card"},s("h2",null,"\u{1F5FA} Plan your game (1 minute)"),se("Real game makers plan first! Tap a chip or write your own. You\u2019ll see your plan while you build."),...x.map(([L,q,B])=>{let N=s("input",{class:"inp",placeholder:q,maxlength:60,"aria-label":q});return k[L]=N,s("div",{class:"plan-field"},s("b",null,q),s("div",{class:"chips"},B.map(Q=>M(Q,()=>{N.value=Q},"chip"))),N)}),M("Save my plan \u2192",()=>{let L={you:k.you.value.trim(),win:k.win.value.trim(),baddie:k.baddie.value.trim()};if(!L.you&&!L.win&&!L.baddie){pe("Pick at least one chip!");return}let q=V();q.plans={...q.plans||{},[t.unit]:L},me(q),ee("plan",{lessonId:t.id,steps:[L.you,L.win,L.baddie]}),f()},"primary big")))}else if(b==="words"){let x=["L....",".....","....C",".....","....."],k=s("textarea",{class:"prompt-box",rows:2,placeholder:"e.g. go right 4, then down 2","aria-label":"Your words for Link"}),L=s("div",{class:"words-side"}),q=s("div"),B=M("Turn my words into steps \u2192",()=>{let N=Un(k.value);if(W(L),W(q),!N.length){L.appendChild(se("I couldn\u2019t find any directions. Try words like: right 4, then down 2."));return}L.append(s("div",{class:"words-col"},s("b",null,"Your words"),s("p",{class:"words-quote"},"\u201C"+k.value.trim()+"\u201D")),s("div",{class:"words-arrow"},"\u27A1"),s("div",{class:"words-col"},s("b",null,"Navi\u2019s steps"),s("ol",{class:"words-steps"},N.map(Q=>s("li",null,{up:"\u2191 Up",down:"\u2193 Down",left:"\u2190 Left",right:"\u2192 Right"}[Q]))))),q.appendChild(Cs({mode:"abs",grid:x,prefill:N,tip:"Press Go to see if your words work!"},()=>{let Q=V();Q.firstWords=k.value.trim().slice(0,120),me(Q),ee("plan",{lessonId:t.id,spec:"words: "+k.value.trim()}),q.appendChild(se("Your WORDS became exact steps. That\u2019s what a prompt is! Your AI helper turns words into code the same way.",g()))},()=>{w=Date.now()}))},"primary");C.append(s("div",{class:"card-panel"},s("div",{class:"challenge"},"Tell Link the way to the chest in WORDS. Navi turns your words into steps."),k,B,L,q))}else if(b==="puzzle"){let x=0,k=s("div"),L=()=>{W(k);let q=t.puzzles[x];k.append(s("div",{class:"muted"},"Puzzle "+(x+1)+" of "+t.puzzles.length),Cs(q,B=>{x++,ee("puzzle",{lessonId:t.id,steps:B}),x<t.puzzles.length?setTimeout(L,1100):(i.puzzle=!0,k.appendChild(g()))},()=>{w=Date.now()}))};L(),C.append(s("div",{class:"card-panel"},s("div",{class:"challenge"},t.challenge),k))}else if(b==="cards")C.append(s("div",{class:"card-panel"},s("div",{class:"challenge"},t.challenge),Nn(t.cards,()=>{i.cards=!0,C.querySelector(".card-panel").appendChild(g())})));else if(b==="demo"){let x=t.demo;C.append(s("div",{class:"card-panel"},s("h2",null,"Watch what happens with a vague song"),s("div",{class:"demo-chat"},s("div",{class:"me-msg"},"\u201C"+x.prompt+"\u201D"),s("div",{class:"ai-reply"},s("b",null,"AI helper: "),x.reply)),se('See? "Something cool" made the AI guess. Clear songs get what you really want!'),g()))}else if(b==="pick")C.append(s("div",{class:"card-panel"},s("h2",null,"Which song is better?"),Gn(t.pick,()=>{C.querySelector(".card-panel").appendChild(g())})));else if(b==="order")C.append(s("div",{class:"card-panel"},s("h2",null,t.order.free?"Plan your idea":"Put the plan in order"),_n(t.order,x=>{i.order=!0,i.plan=x,ee("plan",{lessonId:t.id,steps:x}),C.querySelector(".card-panel").appendChild(g())})));else if(b==="spec")C.append(s("div",{class:"card-panel"},s("h2",null,"Write a mini spec"),Fn(t.spec,x=>{A=x,ee("plan",{lessonId:t.id,spec:x}),C.querySelector(".card-panel").appendChild(g())})));else if(b==="builder"){let x=s("div"),{builderWidget:k}=await Promise.resolve().then(()=>(zn(),Sr));x.appendChild(k(L=>{A=L,f()})),C.append(s("div",{class:"card-panel"},s("h2",null,"Build a song with 3 notes"),x))}else if(b==="template"){let x=t.pickTemplate,k=(x==="game"&&V().myGameId?[["\u2B50 My own game (keep building it)","mine"]]:[]).concat([[x==="game"?"Blank game":"Blank app",x==="game"?"t0":"own0"]]).concat(jt.filter(L=>L.kind===x).map(L=>[L.name,L.code]));C.append(s("div",{class:"card-panel"},s("h2",null,"Pick your starting point"),se("This is a FREE build: your idea, your song. I\u2019m only your coach now. Start blank, or pick a template to change."),s("div",{class:"tpl-grid"},k.map(([L,q])=>M(L,()=>{v=q,f()},"tpl-btn")))))}else if(b==="name"){let x=s("input",{class:"inp big",placeholder:"e.g. Temple of the Brave",maxlength:32,"aria-label":"Your game\u2019s name"});C.append(s("div",{class:"card-panel name-card"},s("h2",null,"\u{1F3AE} Your very own game"),se("In the Game Builder Trail you build ONE game that is all yours. Every lesson adds something new to it: moving, walls, rupees, hearts, enemies, rooms, a boss and a title screen!"),s("b",null,"What\u2019s your game called?"),x,M("Start building \u2192",async()=>{let k=(x.value.trim()||"My Temple Game").replace(/[<>]/g,"").slice(0,32),L=await pt({name:k,kind:"game",template:"temple",code:lt[t.start]}),q=await U.get("projects",L);q&&(q.inGallery=!0,q.mine=!0,await U.put("projects",q));let B=V();B.myGameId=L,me(B),f()},"primary big"))),setTimeout(()=>x.focus(),50)}else if(b==="build"){let k=(await U.all("projects")).find(Q=>Q.lessonId===t.id),L=v||t.start,q=lt[L];if(v==="mine"||l&&V().myGameId){let Q=V().myGameId,z=Q&&await U.get("projects",Q);if(z){k=z;let re=await it(Q);q=re.length?re[re.length-1].code:lt[t.start],v==="mine"&&(L="t15")}}k&&v&&v!=="mine"&&k.template!==v&&(k=null),k||(k={id:await pt({name:t.title,kind:t.game?"game":"app",lessonId:t.id,template:L,code:q})});let B=t.magic?t.magic.filter(Q=>typeof Q[1]!="string"||!v||v==="mine"||(jt.find(z=>z.code===v)||{magic:[]}).magic.some(z=>z[1]===Q[1])||v==="own0"&&Q[1]==="own1"):null,N=v?(jt.find(Q=>Q.code===v)||{}).magic||[]:[];p=await Kn({lesson:t,projectId:k.id,code:q,steps:t.steps,limits:t.limits,isGame:!!t.game,flags:i,prefill:A,name:t.title,free:!!t.free,magic:(B||[]).concat(N.filter(Q=>!(B||[]).some(z=>z[1]===Q[1]))),bridgeWords:t.id==="v6"?V().firstWords:"",startKey:L,onChecksPassed:()=>f()}),i.plan&&C.appendChild(s("div",{class:"plan-note"},s("b",null,"Your plan: "),i.plan.map((Q,z)=>z+1+". "+Q).join("  "))),C.appendChild(p.el)}else if(b==="check"){let x=s("ul",{class:"checklist"},t.checks.map(q=>{let B=q.auto&&i[Object.keys(q.auto)[0]],N=s("li",{class:"ck "+(B?"pass":"todo")},s("span",{class:"ck-icon"},B?"\u2714":"\u25A1"),s("span",{class:"ck-t"},q.t));return B||N.appendChild(M("Yes \u2714",Q=>{N.className="ck ok",N.querySelector(".ck-icon").textContent="\u2714",Q.target.remove(),L()},"tiny")),N})),k=M("Next: Why? \u2192",f,"primary big");k.disabled=!0;let L=()=>{k.disabled=!!x.querySelector(".ck.todo")};C.append(s("div",{class:"card-panel"},s("h3",{class:"ck-title"},"\u2705 Success checklist"),x,k)),L()}else if(b==="why"){p&&(p.destroy(),p=null);let x=t.why,k=s("input",{class:"inp",placeholder:"In a few words...",maxlength:140,"aria-label":"Your answer"}),L=-1,q=s("div",{class:"card-fb"}),B=s("div",{class:"chips"},x.chips.map((N,Q)=>M(N,z=>{L=Q,B.querySelectorAll(".chip").forEach(re=>re.classList.remove("on")),z.target.classList.add("on")},"chip")));C.append(s("div",{class:"card-panel why"},s("img",{class:"navi-float",src:X("char.navi"),alt:""}),s("h2",null,"The Why? question"),s("p",{class:"why-q"},x.q),B,k,q,M("Answer",N=>{let Q=k.value.trim();if(L<0&&Q.split(/\s+/).filter(Boolean).length<2){q.textContent="Pick an answer or write a few words!",q.className="card-fb meh";return}if(N.target.disabled)return;N.target.disabled=!0;let z=L>=0?x.good.includes(L):!0;ee("reflection",{lessonId:t.id,q:x.q,chip:L>=0?x.chips[L]:"",text:Q,good:z}),q.textContent=z?"Exactly! You\u2019re thinking like a real coder.":"Good try! Here\u2019s the idea: "+x.chips[x.good[0]]+".",q.className="card-fb "+(z?"good":"meh"),F(z?"ok":"soft"),setTimeout(f,z?900:2200)},"primary big")))}else if(b==="quick"){let x=Yt.filter(Q=>Q.topic===ba[h.idea]&&Q.level<=2),k=(x.length?x:Yt.filter(Q=>Q.topic===ba[h.idea]))[Math.floor(Math.random()*Math.max(1,x.length))]||Yt[0],L=s("div",{class:"quiz-why",hidden:!0}),q=s("div",{class:"card-panel quick-check"}),B=!1,N=k.options.map((Q,z)=>M(Q,()=>{if(B)return;B=!0;let re=z===k.answer;N.forEach((J,le)=>{J.disabled=!0,le===k.answer?J.classList.add("right"):le===z&&J.classList.add("wrong")}),F(re?"rupee":"soft"),ee("quiz",{qid:k.id,topic:k.topic,ok:re,quick:!0}),L.hidden=!1,L.append(s("b",null,re?"Yes! ":"Not quite. The answer is \u201C"+k.options[k.answer]+"\u201D. "),k.why),q.appendChild(g("Open the chest \u2192"))},"quiz-opt"));q.append(s("div",{class:"big-idea"},s("span",{class:"idea-tag"},"Quick check"),s("b",null,h.name)),s("div",{class:"quiz-q"},k.q),s("div",{class:"quiz-opts"},N),L),C.append(q)}else if(b==="reward"){S=!0;let x=V(),k=!x.done[t.id],L=t.boss?20:t.project?10:5,q=[];k&&(x.done[t.id]={at:Date.now()},window.FamilyWallet||(x.rupees+=L),x.chests=(x.chests||0)+1,t.boss&&(q.push(a.reward),x.items=Array.from(new Set([...x.items||[],a.reward])),x.heartContainers=(x.heartContainers||0)+1,q.push("heartContainer")),t.id==="v5"&&!x.ocarina&&(x.ocarina=!0,q.push("ocarina")),x.skill[n]=Math.max(0,Math.min(100,(x.skill[n]??50)+(w?-3:6))),me(x),ee("complete",{lessonId:t.id,ms:Date.now()-I}),we("finished",{kind:t.boss?"boss":"lesson",id:t.id}));let B=s("img",{class:"chest-img",src:X("item.chest"),alt:"Treasure chest"}),N=t.boss?X("bossDefeated."+t.boss):null,Q=s("div",{class:"reward-items",hidden:!0},k?s("div",{class:"reward-line"},s("img",{src:X("item.rupee"),alt:""}),"+"+L+" "+Ke().currency):s("div",{class:"reward-line"},"You already opened this chest. Great practice!"),q.filter(re=>re!=="__real").map(re=>s("div",{class:"reward-line big"},s("img",{src:X("item."+re),alt:""}),re==="ocarina"?"The Fairy Ocarina! Find it in My games.":"You got the "+(ya[re]||re)+"!")),t.capstone?se("Next quest: with a grown-up, try ONE build in a real AI tool (like Claude) using the same kind of song: clear, specific, one change at a time. Then test it!"):null),z=ct(n).find(re=>!V().done[re.id]);t.capstone&&q.push("__real"),C.append(s("div",{class:"card-panel reward"},s("h2",null,t.boss?gs[t.boss]+" is defeated!":"Lesson complete!"),N&&/^data:/.test(N)?s("img",{class:"defeated-img",src:N,alt:""}):null,B,Q,s("div",{class:"row"},M("Back to the map",()=>o("#/trail/"+n),"ghost"),z?M("Next: "+z.title+" \u2192",()=>o("#/lesson/"+z.id),"primary big"):null))),setTimeout(()=>{B.src=X("item.chestOpen"),B.classList.add("open"),Q.hidden=!1,F(t.boss?"win":"chest")},500)}}m()}_e();var fi={};Xa(fi,{CAP_LINE:()=>Xr,DEFAULT_REWARDS:()=>zr,REWARDS_KEY:()=>Ps,SECRETS:()=>xt,TICKETS_KEY:()=>si,TOTAL:()=>Oa,addGenre:()=>ci,approve:()=>$r,bump:()=>li,calm:()=>ai,ensureRewards:()=>ru,foundCount:()=>bo,isFound:()=>ri,ms:()=>qa,offerTicket:()=>vo,readRewards:()=>ko,readTickets:()=>_o,renderSecrets:()=>hi,rewardsDebug:()=>pu,secretSpot:()=>Wa,secretsPage:()=>pi,setCounter:()=>Qa,settle:()=>Jr,showTicket:()=>ui,state:()=>Qe,tapSecret:()=>Pa,ticketFlow:()=>di,ticketText:()=>uu,ticketsThisWeek:()=>Zr,tokenIcon:()=>Xt,tokenWord:()=>iu,unlock:()=>Ee,updateTickets:()=>ii,weekStart:()=>Rs,writeRewards:()=>lu});_e();Fe();rt();Pe();_e();Fe();rt();_e();Fe();Pe();var Re=()=>typeof window<"u"&&window.FamilySync||null,Jd=3e5,Zt="codeQuest.games.v1",Aa={settings:[],progress:["codeQuest.progress.v1","codeQuest.settings.v1","codeQuest.secrets.v1","codeQuest.schema",Zt],localOnly:["codeQuest.parentPin.v1","codeQuest.usage.v1","familyApps.usage.v1","codeQuest.draft.v2"]},vt=(e,t)=>{try{return e()}catch{return t}},Ea=()=>vt(()=>!!(Re()&&Re().isConnected()),!1),Qr=()=>Ea()?vt(()=>Re().role(),null):null,Jt=()=>Qr()==="kid",Xd=()=>Qr()==="grownup",La=()=>vt(()=>!!(Re()&&Re().pinIsSet()),!1),Is="Set in the Family Hub on the grown-up\u2019s laptop.",Wr="The PIN is set in the Family Hub.";async function qs(e){if(La())return Re().checkPin(String(e||""));let t=ro.get();return!t||t.mustChange?!1:await io(String(e||""))===t.hash}var Os=()=>La()||(()=>{let e=ro.get();return!!(e&&!e.mustChange)})();function Pr(){let e=vt(()=>Re()&&Re().look(),null);return e==="grove"?"original":e==="hyrule"?"hyrule":null}var yo=()=>Jt(),$d=["home","learn","robot","wallet","market","secrets","make-celebrate","my-game"];function Ta(){let e=document.querySelector("[data-kid]");return document.querySelector(".modal-back")?!1:e?$d.includes(e.dataset.kid):!!document.querySelector(".home")}var Ms=!1,Vn=!1,Zn=null,It=null;function Br(){let e=Pr();return e&&e!==yt()?(gt(e),Zn&&Zn(),!0):!1}function Rr(){if(Ta()){if(Ms){Ms=!1,location.reload();return}Vn&&(Vn=!1,Br()&&It&&It())}}function eu(e){let t=e&&e.keys||[];if(e&&e.source==="connect"&&Jt()&&(Ms=!0),(t.some(a=>/^codeQuest\./.test(a)&&a!==Zt)||t.includes(Zt))&&e.source!=="repair"){if(Ta()){location.reload();return}Ms=!0}t.includes("familyApps.look.v1")&&(Ta()?Br()&&It&&It():Vn=!0),t.some(a=>/^familyApps\.(rewards|pin|anthropicKey|wallet|tickets|inventory)/.test(a))&&Ta()&&It&&It(),t.includes("familyApps.sync.v1")&&Jt()&&Nr().finally(()=>{Ca(),Ls()})}function tu(e=Date.now()){let t=new Date(e);return t.setHours(0,0,0,0),t.setDate(t.getDate()-t.getDay()),t.getTime()}async function Jn(){let e=V(),t=tu(),o=d=>d&&d.at||0,a=Object.values(e.learn||{}),n=Object.values(e.done||{}),i=Object.values(e.robot||{}),r=[];try{r=(await U.all("projects")).filter(d=>d.v2)}catch{}let c=r.filter(d=>(d.createdAt||0)>=t).sort((d,l)=>l.createdAt-d.createdAt);return{week:{lessons:a.filter(d=>o(d)>=t).length+n.filter(d=>o(d)>=t).length,gamesBuilt:c.length,robotMissions:i.filter(d=>o(d)>=t).length,newGames:c.map(d=>d.name).join(", ").slice(0,80)},total:{gamesBuilt:r.length,lessons:a.length+n.length,robotMissions:i.length,learnLessons:a.length}}}var qr=0;function Ls(){Jt()&&(clearTimeout(qr),qr=setTimeout(async()=>{try{let e=await Jn();Re().writeSummary("code",e)}catch{}},400))}var ou=e=>{if(!e)return null;let t=JSON.parse(JSON.stringify(e));return Array.isArray(t.checks)&&(t.checks=t.checks.map(o=>({id:o.id,text:String(o.text||"").slice(0,60),custom:!!o.custom})).slice(0,6)),t.idea&&(t.idea=String(t.idea).slice(0,200)),t},Or="",Xn=()=>{try{let e=JSON.parse(localStorage.getItem(Zt)||"null");return e&&Array.isArray(e.games)?e:{v:1,total:0,games:[],deleted:[]}}catch{return{v:1,total:0,games:[],deleted:[]}}};async function Ca(e){if(!(!Jt()&&!e))try{let t=Xn(),o=new Set(t.deleted||[]),a=(await U.all("projects")).filter(d=>d.v2&&d.design&&!o.has(d.id)),n=new Map((t.games||[]).filter(d=>d&&d.id&&!o.has(d.id)).map(d=>[d.id,d]));for(let d of a)n.set(d.id,{id:d.id,name:String(d.name||"").slice(0,40),genre:vt(()=>ho(d.design),""),source:d.restored==="ai"?"ai":d.source||"practice",createdAt:d.createdAt||0,updatedAt:d.updatedAt||0,versions:d.versions||1,design:ou(d.design)});let i=[...n.values()].sort((d,l)=>(l.updatedAt||0)-(d.updatedAt||0)),r=Math.max(0,(t.total||0)-(t.games||[]).length),c=JSON.stringify({v:1,total:i.length+r,games:i.slice(0,40),deleted:[...o].slice(-100)});if(c===Or||c===localStorage.getItem(Zt)||c.length>2e5)return;Or=c,localStorage.setItem(Zt,c)}catch{}}function au(e){if(!(!Jt()||!e))try{let t=Xn(),o=(t.games||[]).some(a=>a.id===e);t.games=(t.games||[]).filter(a=>a.id!==e),t.deleted=[...new Set([...t.deleted||[],e])].slice(-100),o&&(t.total=Math.max(0,(t.total||0)-1)),localStorage.setItem(Zt,JSON.stringify(t))}catch{}}async function Nr(){if(!Jt())return 0;let e=Xn(),t=new Set(e.deleted||[]),o=0;for(let a of e.games)try{if(!a||!a.id||!a.design||t.has(a.id)||await U.get("projects",a.id))continue;let n=JSON.parse(JSON.stringify(a.design)),i=Lt(n).map(c=>({id:c.id,text:c.text,run:c.run}));n.checks=i.concat((a.design.checks||[]).filter(c=>c.custom));let r=po(n);await U.put("projects",{id:a.id,name:a.name,kind:"game",template:"",lessonId:"",inGallery:!0,v2:!0,design:n,source:"practice",restored:a.source==="ai"?"ai":"practice",createdAt:a.createdAt||Date.now(),updatedAt:a.updatedAt||Date.now(),versions:1}),await U.put("versions",{projectId:a.id,n:1,code:r,prompt:"",reply:"Restored from the family copy",source:"practice",createdAt:Date.now()}),o++}catch{}return o}function Ma(){if(!Ea())return[];let e=new Set(Aa.progress.concat(["familyApps.wallet.v1","familyApps.walletTime.v1","familyApps.tickets.v1","familyApps.inventory.v1","familyApps.summary.code.v1"])),t=n=>(vt(()=>localStorage.getItem(n),"")||"").length,o=(vt(()=>Re().status().tooBig,[])||[]).filter(n=>e.has(n)&&t(n)>25e4),a=Aa.progress.concat(["familyApps.wallet.v1","familyApps.walletTime.v1","familyApps.tickets.v1","familyApps.inventory.v1","familyApps.summary.code.v1"]);for(let n of a){let i=vt(()=>localStorage.getItem(n),null);i&&i.length>Jd&&!o.includes(n)&&o.push(n)}return o}function $n(e){let t=Re();if(!t||!e)return()=>{};let o=s("span",{class:"fs-status-host"}),a=s("span",{class:"cq-sync-paused",hidden:!0,title:"A save is too big to sync. It is safe on this laptop."},"\u2601 sync paused");e.append(o,a);let n=null;try{n=t.mountStatus(o)}catch{}let i=()=>{let c=Ma();a.hidden=!c.length,o.style.display=c.length?"none":"",a.title=c.length?"Too big to sync: "+c.join(", ")+". It is safe on this laptop.":""};i();let r=setInterval(i,5e3);return()=>{clearInterval(r);try{n&&n.destroy()}catch{}}}function Gr(e){let t=Re();if(!t||!e)return e&&e.append(s("p",{class:"muted"},"Family sync is not available in this copy.")),()=>{};let o=null;try{o=t.mountConnect(e,{})}catch{}return()=>{try{o&&o.destroy()}catch{}}}function _r(e){let t=Re();if(!(!t||!e||!Xd()))try{t.mountPracticeBanner(e)}catch{}}function Fr(){return Pr()}var Dr=!1;function Hr({version:e,onLookChange:t,rerenderRoute:o}={}){let a=Re();if(!a||Dr)return;Dr=!0,Zn=t||null,It=o||null;let n=i=>{let r=i["codeQuest.progress.v1"]||{},c=i["codeQuest.secrets.v1"]||{},d=i[Zt]||{},l=h=>h&&typeof h=="object"?Object.keys(h).length:0;return l(r.done)*10+l(r.learn)*10+l(r.robot)*10+((r.quiz&&r.quiz.answered)|0)+(r.gamesMade|0)*15+(Array.isArray(d.games)?d.games.length*15:0)+l(c.found)*5};vt(()=>a.register("code",{settings:Aa.settings,progress:Aa.progress,localOnly:Aa.localOnly,score:n})),vt(()=>a.start({app:"code",version:String(e||"").slice(0,20)})),window.addEventListener("familysync:update",i=>eu(i&&i.detail||{})),ws((i,r)=>{(i==="finished"||i==="saved")&&(Ls(),i==="saved"&&Ca()),i==="deleted"&&(au(r&&r.id),Ls())}),Jt()&&Nr().then(i=>{i&&It&&Ta()&&It()}).finally(()=>{Ca(),Ls()})}function wo(e,t=""){let o=s("span",{class:"pic "+t});if(e.bgArt){let a=X(e.bgArt);a&&(o.style.backgroundImage='url("'+a+'")')}if(e.css&&(o.style.background=e.css),e.src)return o.appendChild(s("img",{src:e.src,alt:""})),o;if(e.art){let a=X(e.art);a?o.appendChild(s("img",{src:a,alt:""})):e.emoji&&o.appendChild(s("span",{class:"emo"},e.emoji))}else e.emoji&&o.appendChild(s("span",{class:"emo"},e.emoji));return o}var ei=null;function Qs(e){ei=e}var Ds=[["ask","Ask"],["imagine","Imagine"],["plan","Plan"],["create","Create"],["test","Test"],["improve","Improve"]];function su(e){let t=e==="done"?6:Ds.findIndex(([n])=>n===e),o=Ds.map(([n],i)=>{let r=(i*60-90)*Math.PI/180,c=((i+1)*60-92)*Math.PI/180,d=(l,h)=>(20+h*Math.cos(l)).toFixed(2)+" "+(20+h*Math.sin(l)).toFixed(2);return'<path d="M'+d(r,17)+" A17 17 0 0 1 "+d(c,17)+'" stroke="'+(i<t?"#3f9b4a":i===t?"#e0a82e":"#e6d9b8")+'" stroke-width="6" fill="none" stroke-linecap="round"/>'}).join(""),a=t>=0&&t<6?Ds[t][1]:"Done!";return s("div",{class:"edp","aria-label":"Design step: "+a+(t>=0&&t<6?" ("+(t+1)+" of 6)":"")},s("span",{class:"edp-ring",html:'<svg viewBox="0 0 40 40" aria-hidden="true">'+o+"</svg>"}),s("span",{class:"edp-label"},a),s("span",{class:"edp-steps"},Ds.map(([n,i],r)=>s("i",{class:r<t?"done":r===t?"now":""},i))))}function nu(e,t,o){return s("div",{class:"edp primm","aria-label":(o||"Step")+" "+(t+1)+" of "+e.length},s("span",{class:"edp-label"},e[t]||""),s("span",{class:"edp-steps"},e.map((a,n)=>s("i",{class:n<t?"done":n===t?"now":""},a))))}function be({name:e,q:t,say:o,back:a,gear:n=!0,dots:i,ring:r,chips:c,body:d=[],side:l=null,nav:h,wide:u=!1,title:p,tokens:A=!0}){let I=s("div",{class:"kid-top"},a?M("\u2190",a,"kid-back",{"aria-label":"Back"}):s("span",{class:"kid-spacer"}),r?su(r):c?nu(c[0],c[1],c[2]):i?s("div",{class:"kid-dots","aria-label":"Step "+i[0]+" of "+i[1]},Array.from({length:i[1]},(v,y)=>s("span",{class:"kd"+(y<i[0]-1?" done":y===i[0]-1?" now":"")}))):p?s("div",{class:"kid-title"},p):s("span"),s("div",{class:"kid-top-r"},A&&ei&&h?ei(h):null,n?M("\u2699",()=>h&&h.gear&&h.gear(),"kid-gear",{"aria-label":"Settings"}):s("span",{class:"kid-spacer"}))),S=s("div",{class:"kid-col"},t?s("h1",{class:"kid-q"},t):null,o?s("div",{class:"kid-navi"},s("img",{src:X("char.navi"),alt:Ke().fairy}),s("p",{class:"kid-say"},o)):null,...[].concat(d)),w=s("div",{class:"kid-banner"});return _r(w),s("div",{class:"kid"+(u?" wide":"")+(l?" has-side":""),"data-kid":e},I,w.childNodes.length?w:null,s("div",{class:"kid-main"},S,l))}function Ce(e,t,o,{multi:a=0,label:n="Choices",cls:i=""}={}){let r=new Set([].concat(t||[])),c=s("div",{class:"choices "+i,role:a?"group":"radiogroup","aria-label":n}),d=()=>{W(c);for(let l of e){let h=r.has(l.id);c.appendChild(M(s("span",{class:"choice-in"},wo(l),s("span",{class:"choice-label"},l.label),l.sub?s("span",{class:"choice-sub"},l.sub):null),()=>{a?h?r.delete(l.id):(r.size>=a&&r.delete([...r][0]),r.add(l.id)):(r.clear(),r.add(l.id)),F("click"),d(),o(a?[...r]:l.id,l)},"choice"+(h?" on":""),{role:a?"checkbox":"radio","aria-checked":String(h),"data-id":l.id}))}};return d(),c}function ie(e,t,o="",a={}){return M(e,t,"kid-btn "+o,a)}var Ps="familyApps.rewards.v1",si="familyApps.tickets.v1",ti="code";var jr="secrets.v1",zr=[{id:"youtube",emoji:"\u{1F4FA}",text:"15 minutes of YouTube"},{id:"switch",emoji:"\u{1F3AE}",text:"20 minutes of Nintendo Switch"},{id:"pet",emoji:"\u{1F43E}",text:"Play time with our pet"},{id:"treat",emoji:"\u{1F366}",text:"Pick a special treat"},{id:"game",emoji:"\u{1F3B2}",text:"Family game pick"}],xt=[{id:"deku_nut",kind:"find",name:"Deku nut",hint:"Something small rolled under the idea cards."},{id:"navi_tap",kind:"find",name:"Hey, listen!",hint:"Say hello to your fairy three times at home."},{id:"shelf_chest",kind:"find",name:"Shelf chest",hint:"Look past the last game on your shelf."},{id:"ocarina_song",kind:"find",name:"Old song",hint:"An old Hyrule song wakes the ocarina."},{id:"robot_corner",kind:"find",name:"Robot corner",hint:"Drive your robot into the top-left corner."},{id:"forge_tap",kind:"find",name:"Forge sparks",hint:"Help the forge: tap it three times."},{id:"first_game",kind:"achieve",name:"First game",goal:1},{id:"change_3",kind:"achieve",name:"Change one thing 3 times",goal:3,counter:"changes"},{id:"undo",kind:"achieve",name:"Use Undo",goal:1},{id:"lesson_3",kind:"achieve",name:"Finish lesson 3",goal:1},{id:"lesson_6",kind:"achieve",name:"Finish lesson 6",goal:1},{id:"lesson_10",kind:"achieve",name:"Finish lesson 10",goal:1},{id:"remix",kind:"achieve",name:"Remix a game",goal:1},{id:"save_3",kind:"achieve",name:"Save 3 games",goal:3,counter:"saves"},{id:"robot_3",kind:"achieve",name:"Finish 3 robot missions",goal:3,counter:"robots"},{id:"fix_check",kind:"achieve",name:"Fix a failing check",goal:1},{id:"dark_link",kind:"achieve",name:"Fix Dark Link\u2019s bug",goal:1},{id:"song_8",kind:"achieve",name:"A song with all 8 parts",goal:1},{id:"genres_3",kind:"achieve",name:"Build 3 kinds of games",goal:3,counter:"genres"}],Oa=xt.length,Da=()=>yt()==="original",iu=()=>Da()?"golden beetle":"Gold Skulltula",Ia={};function Yr(e){try{let t=localStorage.getItem(e);return t===null&&e in Ia?Ia[e]:t}catch{return e in Ia?Ia[e]:null}}function ni(e,t){Ia[e]=t;try{localStorage.setItem(e,t)}catch{}}var qa=e=>typeof e=="number"?e:Date.parse(e||"")||0,Bs=()=>new Date().toISOString(),Ws=(e,t,o,a)=>{let n=Math.round(Number(e));return Number.isFinite(n)?Math.max(t,Math.min(o,n)):a};function Kr(e,t){return{id:String(e&&e.id||"r"+t).slice(0,40),emoji:String(e&&e.emoji||"\u{1F381}").slice(0,8),text:String(e&&e.text||"").replace(/[<>]/g,"").slice(0,60)}}var Ur=()=>({version:1,enabled:!0,tokensPerTicket:3,weeklyCap:5,rewards:zr.map(e=>({...e})),updatedAt:Bs()});function Vr(){try{let e=JSON.parse(Yr(Ps)||"null");return e&&typeof e=="object"?e:null}catch{return null}}function ru(){Vr()||ni(Ps,JSON.stringify(Ur()))}function ko(){let e=Vr()||Ur();return{version:1,enabled:e.enabled!==!1,tokensPerTicket:Ws(e.tokensPerTicket,1,10,3),weeklyCap:Ws(e.weeklyCap,0,14,5),rewards:(Array.isArray(e.rewards)?e.rewards:[]).slice(0,8).map(Kr).filter(t=>t.text),updatedAt:e.updatedAt||0}}function lu(e){let o={...ko(),...e,version:1,updatedAt:Bs()};return o.tokensPerTicket=Ws(o.tokensPerTicket,1,10,3),o.weeklyCap=Ws(o.weeklyCap,0,14,5),o.rewards=(o.rewards||[]).slice(0,8).map(Kr).filter(a=>a.text),ni(Ps,JSON.stringify(o)),o}function _o(){try{let e=JSON.parse(Yr(si)||"[]");return Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[]}catch{return[]}}function ii(e){let t=_o();return e(t),t.sort((o,a)=>qa(a.earnedAt)-qa(o.earnedAt)),ni(si,JSON.stringify(t.slice(0,200))),t.slice(0,200)}function Rs(e=Date.now()){let t=new Date(e);return t.setHours(0,0,0,0),t.setDate(t.getDate()-t.getDay()),t.getTime()}function Qe(){let e=nt.get(jr,null)||{};return{found:e.found||{},tokens:e.tokens|0,owed:e.owed|0,counters:e.counters||{},genres:Array.isArray(e.genres)?e.genres:[]}}function Fo(e){nt.set(jr,e),cu()}var bo=()=>Object.keys(Qe().found).filter(e=>xt.some(t=>t.id===e)).length;function Zr(e=Date.now()){let t=Rs(e);return _o().filter(o=>qa(o.earnedAt)>=t).length+Qe().owed}function Jr(e=Date.now()){let t=ko(),o=Qe(),a=0;if(t.enabled){let n=Rs(e),i=_o().filter(r=>qa(r.earnedAt)>=n).length+o.owed;for(;o.tokens>=t.tokensPerTicket&&i<t.weeklyCap;)o.tokens-=t.tokensPerTicket,o.owed++,i++,a++}return a&&Fo(o),{made:a,capped:t.enabled&&o.tokens>=t.tokensPerTicket,owed:o.owed,tokens:o.tokens}}var Xr=()=>"Your treasure chest is full this week. Your "+(Da()?"beetles":"Skulltulas")+" will wait for next week!";function ri(e){return!!Qe().found[e]}function Ee(e){if(!xt.find(a=>a.id===e))return!1;let o=Qe();return o.found[e]?!1:(o.found[e]=Date.now(),Fo(o),ee("secret",{id:e}),we("secret",{id:e}),F("chest"),setTimeout(()=>F("rupee"),180),setTimeout(()=>F("fairy"),420),pe("\u2728 Secret found! "+bo()+"/"+Oa),!0)}function li(e,t=1){let o=Qe();o.counters[e]=(o.counters[e]|0)+t,Fo(o);for(let a of xt)a.counter===e&&o.counters[e]>=a.goal&&Ee(a.id);return o.counters[e]}function Qa(e,t){let o=Qe();if(!((o.counters[e]|0)>=t)){o.counters[e]=t,Fo(o);for(let a of xt)a.counter===e&&t>=a.goal&&Ee(a.id)}}function ci(e){let t=Qe();t.genres.includes(e)||t.genres.push(e),t.counters.genres=t.genres.length,Fo(t),t.genres.length>=3&&Ee("genres_3")}function Wa(e,t,o=""){if(ri(e))return null;let a=s("button",{class:"secret-spot "+o,type:"button","aria-label":"Something shiny"},t);return a.addEventListener("click",n=>{n.stopPropagation(),Ee(e)&&(a.classList.add("got"),setTimeout(()=>a.remove(),700))}),a}function Pa(e,t,o=3){if(!e||ri(t))return;let a=0,n=0;e.addEventListener("click",()=>{let i=Date.now();a=i-n<2500?a+1:1,n=i,e.classList.remove("tap-bounce"),e.offsetWidth,e.classList.add("tap-bounce"),a>=o&&Ee(t)})}function Xt(e=""){let t=Da()?'<svg viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="gb" cx="40%" cy="35%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#f5c542"/><stop offset="1" stop-color="#b07a12"/></radialGradient></defs><ellipse cx="20" cy="22" rx="11" ry="13" fill="url(#gb)" stroke="#7a5208" stroke-width="1.5"/><line x1="20" y1="10" x2="20" y2="35" stroke="#7a5208" stroke-width="1.5"/><circle cx="20" cy="9" r="4.5" fill="#8a5c0a"/><path d="M17 6 L13 2 M23 6 L27 2 M10 18 L4 15 M10 25 L4 27 M30 18 L36 15 M30 25 L36 27" stroke="#7a5208" stroke-width="1.8" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="gs" cx="40%" cy="35%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#f2c230"/><stop offset="1" stop-color="#a8740c"/></radialGradient></defs><circle cx="20" cy="20" r="17" fill="url(#gs)" stroke="#7a5208" stroke-width="2"/><path d="M11 13 L15 16 M29 13 L25 16 M10 21 L15 21 M30 21 L25 21 M12 29 L16 25 M28 29 L24 25" stroke="#4a3006" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="20" cy="21" rx="6" ry="7.5" fill="#4a3006"/><circle cx="17.6" cy="19.5" r="1.6" fill="#f2c230"/><circle cx="22.4" cy="19.5" r="1.6" fill="#f2c230"/><path d="M18 24.5 h4" stroke="#f2c230" stroke-width="1.4"/></svg>';return s("span",{class:"token-icon "+e,html:t})}var oi=new Set;function cu(){for(let e of oi){if(!e.isConnected){oi.delete(e);continue}let t=e.querySelector(".tb-n");t&&(t.textContent=String(bo()))}}Qs(e=>{let t=M(s("span",{class:"tb-in"},Xt(),s("span",{class:"tb-n"},String(bo()))),()=>e("#/secrets"),"kid-tokens",{"aria-label":bo()+" of "+Oa+" secrets found"});return oi.add(t),t});var du=["home","make-celebrate","secrets"];function ai(){let e=document.querySelector("[data-kid]");return!!e&&du.includes(e.dataset.kid)&&!document.querySelector(".modal-back")}function vo(){window.FamilyWallet||ai()&&setTimeout(()=>{ai()&&Qe().owed>0&&ko().enabled&&di()},900)}function di(){if(document.querySelector(".ticket-modal")||Qe().owed<=0)return;let t=ko(),o=s("div",{class:"ticket-flow","data-kid":"reward-choose"}),a=Me({title:Da()?"Beetle treasure!":"Skulltula treasure!",body:o,cls:"kid-modal ticket-modal",actions:[]}),n=s("img",{class:"chest-big",src:X("item.chest"),alt:"Treasure chest"});setTimeout(()=>{n.src=X("item.chestOpen"),n.classList.add("open"),F("win")},350);let i=M("Later",()=>a(),"kid-btn ghost");o.append(n,s("p",{class:"kid-q small-q"},"Choose your reward"),Ce(t.rewards.map(r=>({id:r.id,label:r.text,emoji:r.emoji})),null,r=>{let c=t.rewards.find(h=>h.id===r)||t.rewards[0],d=Qe();if(d.owed<=0){a();return}d.owed-=1,Fo(d);let l={id:ti+"-"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),app:ti,rewardId:c.id,rewardText:c.text,emoji:c.emoji,earnedAt:Bs(),status:"earned",usedAt:null};ii(h=>h.push(l)),ee("ticket",{rewardId:c.id}),a(),ui(l,()=>vo())},{label:"Rewards",cls:"rewards-pick"}),s("div",{class:"kid-row"},i))}function uu(e){return(e.emoji||"\u{1F381}")+" "+e.rewardText+" \xB7 earned in "+({code:"Code Quest",math:"Math Arena",lang:"Language Quest"}[e.app]||e.app)+" \xB7 "+(e.status==="used"?"Used":"Show a grown-up!")}function ui(e,t){let o=s("div",{class:"ticket-card"+(e.status==="used"?" used":"")},s("div",{class:"tc-emoji"},e.emoji||"\u{1F381}"),s("div",{class:"tc-text"},s("b",null,e.rewardText),s("span",null,"earned in "+({code:"Code Quest",math:"Math Arena",lang:"Language Quest"}[e.app]||e.app)),s("span",{class:"tc-show"},e.status==="used"?"\u2714 Used":"Show a grown-up!"))),a=s("div",{class:"ticket-show","data-kid":"ticket"},o),n=e.status==="used"?[{label:"Done",primary:!0,onClick:()=>{t&&t()}}]:[{label:"Grown-up: approve",primary:!0,onClick:()=>{$r(e.id,()=>t&&t())}},{label:"Later",onClick:()=>{t&&t()}}];Me({title:"Reward Ticket",body:a,cls:"kid-modal ticket-modal",actions:n})}function $r(e,t){let o=Os(),a=s("input",{class:"inp pin kid-input",type:"password",inputmode:"numeric",maxlength:4,placeholder:"\u2022\u2022\u2022\u2022","aria-label":"Grown-up PIN"}),n=s("p",{class:"kid-say small-msg"},o?"Grown-up PIN":"A grown-up must set a PIN in the grown-up corner first.");Me({title:"Grown-up check",cls:"kid-modal ticket-modal pin-modal",body:s("div",{"data-kid":"pin"},n,o?a:null),actions:[{label:"Approve",primary:!0,onClick:()=>o?(qs(a.value.trim()).then(i=>{if(!i){n.textContent="That PIN is not right.",a.value="",a.focus(),F("soft");return}ii(c=>{let d=c.find(l=>l.id===e);d&&d.status!=="used"&&(d.status="used",d.usedAt=Bs())}),ee("ticketUsed",{id:e});let r=document.querySelector(".pin-modal");r&&r.closest(".modal-back").remove(),pe("\u2714 Approved! Enjoy your reward!"),F("win"),t&&t(!0)}),!1):!0},{label:"Cancel"}]})}function hi(e){let t=Qe();W(e),e.append(s("div",{class:"secret-count"},Xt("big"),s("span",null,bo()+" of "+Oa+" found")),hu(t))}function hu(e){let t=s("div",{class:"secret-grid",role:"group","aria-label":"Secrets"});for(let o of xt){let a=!!e.found[o.id],n=o.counter?Math.min(o.goal,o.counter==="genres"?e.genres.length:e.counters[o.counter]|0):a?1:0;t.appendChild(s("div",{class:"secret-tile "+(a?"got":"not")+" "+o.kind},a?Xt("big"):s("span",{class:"secret-sil"},o.kind==="find"?"?":Xt("sil")),s("b",null,a||o.kind==="achieve"?o.name:"???"),!a&&o.kind==="find"?s("span",{class:"secret-hint"},o.hint):null,o.kind==="achieve"&&!a?s("span",{class:"secret-bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":String(o.goal),"aria-valuenow":String(n)},s("i",{style:"width:"+Math.round(100*n/o.goal)+"%"}),s("em",null,n+"/"+o.goal)):null))}return t}function pi(e,t){if(window.FamilyWallet){t("#/wallet");return}let o=Jr(),a=Qe(),n=ko(),i=bo(),r=s("div",{class:"secret-grid",role:"group","aria-label":"Secrets"});for(let u of xt){let p=!!a.found[u.id],A=u.counter?Math.min(u.goal,u.counter==="genres"?a.genres.length:a.counters[u.counter]|0):p?1:0;r.appendChild(s("div",{class:"secret-tile "+(p?"got":"not")+" "+u.kind},p?Xt("big"):s("span",{class:"secret-sil"},u.kind==="find"?"?":Xt("sil")),s("b",null,p||u.kind==="achieve"?u.name:"???"),!p&&u.kind==="find"?s("span",{class:"secret-hint"},u.hint):null,u.kind==="achieve"&&!p?s("span",{class:"secret-bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":String(u.goal),"aria-valuenow":String(A)},s("i",{style:"width:"+Math.round(100*A/u.goal)+"%"}),s("em",null,A+"/"+u.goal)):null))}let c=_o().filter(u=>u.app===ti).slice(0,12),d=s("div",{class:"ticket-list",role:"group","aria-label":"My tickets"},c.length?c.map(u=>M(s("span",{class:"tl-in"},s("span",{class:"tl-e"},u.emoji||"\u{1F381}"),s("span",{class:"tl-t"},u.rewardText),s("span",{class:"tl-s "+u.status},u.status==="used"?"\u2714 Used":"Show a grown-up!")),()=>ui(u,()=>t("#/secrets",!0)),"ticket-row")):s("p",{class:"muted-kid"},"No tickets yet.")),l=n.enabled?o.capped?Xr():"Every "+n.tokensPerTicket+" secrets win a real reward!":"Find every secret!",h=[s("div",{class:"secret-count"},Xt("big"),s("span",null,i+" of "+Oa+" found")),a.owed>0&&n.enabled?s("div",{class:"kid-row"},ie("\u{1F381} Choose your reward",()=>di(),"primary")):null,r,n.enabled?s("h2",{class:"shelf-title"},"My tickets"):null,n.enabled?d:null];W(e).append(be({name:"secrets",nav:t,back:()=>t("#/home"),title:Da()?"Beetle Hollow":"House of Skulltula",say:l,body:h,wide:!0,tokens:!1})),vo()}function pu(){return{state:Qe(),rewards:ko(),tickets:_o(),week:Zr(),weekStart:Rs()}}Fe();rt();Pe();var Ho=function(e,t){let n=e,i=Ba[t],r=null,c=0,d=null,l=[],h={},u=function(f,g){c=n*4+17,r=(function(m){let b=new Array(m);for(let x=0;x<m;x+=1){b[x]=new Array(m);for(let k=0;k<m;k+=1)b[x][k]=null}return b})(c),p(0,0),p(c-7,0),p(0,c-7),S(),I(),v(f,g),n>=7&&w(f),d==null&&(d=T(n,i,l)),y(d,g)},p=function(f,g){for(let m=-1;m<=7;m+=1)if(!(f+m<=-1||c<=f+m))for(let b=-1;b<=7;b+=1)g+b<=-1||c<=g+b||(0<=m&&m<=6&&(b==0||b==6)||0<=b&&b<=6&&(m==0||m==6)||2<=m&&m<=4&&2<=b&&b<=4?r[f+m][g+b]=!0:r[f+m][g+b]=!1)},A=function(){let f=0,g=0;for(let m=0;m<8;m+=1){u(!0,m);let b=eo.getLostPoint(h);(m==0||f>b)&&(f=b,g=m)}return g},I=function(){for(let f=8;f<c-8;f+=1)r[f][6]==null&&(r[f][6]=f%2==0);for(let f=8;f<c-8;f+=1)r[6][f]==null&&(r[6][f]=f%2==0)},S=function(){let f=eo.getPatternPosition(n);for(let g=0;g<f.length;g+=1)for(let m=0;m<f.length;m+=1){let b=f[g],x=f[m];if(r[b][x]==null)for(let k=-2;k<=2;k+=1)for(let L=-2;L<=2;L+=1)k==-2||k==2||L==-2||L==2||k==0&&L==0?r[b+k][x+L]=!0:r[b+k][x+L]=!1}},w=function(f){let g=eo.getBCHTypeNumber(n);for(let m=0;m<18;m+=1){let b=!f&&(g>>m&1)==1;r[Math.floor(m/3)][m%3+c-8-3]=b}for(let m=0;m<18;m+=1){let b=!f&&(g>>m&1)==1;r[m%3+c-8-3][Math.floor(m/3)]=b}},v=function(f,g){let m=i<<3|g,b=eo.getBCHTypeInfo(m);for(let x=0;x<15;x+=1){let k=!f&&(b>>x&1)==1;x<6?r[x][8]=k:x<8?r[x+1][8]=k:r[c-15+x][8]=k}for(let x=0;x<15;x+=1){let k=!f&&(b>>x&1)==1;x<8?r[8][c-x-1]=k:x<9?r[8][15-x-1+1]=k:r[8][15-x-1]=k}r[c-8][8]=!f},y=function(f,g){let m=-1,b=c-1,x=7,k=0,L=eo.getMaskFunction(g);for(let q=c-1;q>0;q-=2)for(q==6&&(q-=1);;){for(let B=0;B<2;B+=1)if(r[b][q-B]==null){let N=!1;k<f.length&&(N=(f[k]>>>x&1)==1),L(b,q-B)&&(N=!N),r[b][q-B]=N,x-=1,x==-1&&(k+=1,x=7)}if(b+=m,b<0||c<=b){b-=m,m=-m;break}}},C=function(f,g){let m=0,b=0,x=0,k=new Array(g.length),L=new Array(g.length);for(let Q=0;Q<g.length;Q+=1){let z=g[Q].dataCount,re=g[Q].totalCount-z;b=Math.max(b,z),x=Math.max(x,re),k[Q]=new Array(z);for(let oe=0;oe<k[Q].length;oe+=1)k[Q][oe]=255&f.getBuffer()[oe+m];m+=z;let J=eo.getErrorCorrectPolynomial(re),de=Ra(k[Q],J.getLength()-1).mod(J);L[Q]=new Array(J.getLength()-1);for(let oe=0;oe<L[Q].length;oe+=1){let ue=oe+de.getLength()-L[Q].length;L[Q][oe]=ue>=0?de.getAt(ue):0}}let q=0;for(let Q=0;Q<g.length;Q+=1)q+=g[Q].totalCount;let B=new Array(q),N=0;for(let Q=0;Q<b;Q+=1)for(let z=0;z<g.length;z+=1)Q<k[z].length&&(B[N]=k[z][Q],N+=1);for(let Q=0;Q<x;Q+=1)for(let z=0;z<g.length;z+=1)Q<L[z].length&&(B[N]=L[z][Q],N+=1);return B},T=function(f,g,m){let b=el.getRSBlocks(f,g),x=tl();for(let L=0;L<m.length;L+=1){let q=m[L];x.put(q.getMode(),4),x.put(q.getLength(),eo.getLengthInBits(q.getMode(),f)),q.write(x)}let k=0;for(let L=0;L<b.length;L+=1)k+=b[L].dataCount;if(x.getLengthInBits()>k*8)throw"code length overflow. ("+x.getLengthInBits()+">"+k*8+")";for(x.getLengthInBits()+4<=k*8&&x.put(0,4);x.getLengthInBits()%8!=0;)x.putBit(!1);for(;!(x.getLengthInBits()>=k*8||(x.put(236,8),x.getLengthInBits()>=k*8));)x.put(17,8);return C(x,b)};h.addData=function(f,g){g=g||"Byte";let m=null;switch(g){case"Numeric":m=fu(f);break;case"Alphanumeric":m=mu(f);break;case"Byte":m=gu(f);break;case"Kanji":m=yu(f);break;default:throw"mode:"+g}l.push(m),d=null},h.isDark=function(f,g){if(f<0||c<=f||g<0||c<=g)throw f+","+g;return r[f][g]},h.getModuleCount=function(){return c},h.make=function(){if(n<1){let f=1;for(;f<40;f++){let g=el.getRSBlocks(f,i),m=tl();for(let x=0;x<l.length;x++){let k=l[x];m.put(k.getMode(),4),m.put(k.getLength(),eo.getLengthInBits(k.getMode(),f)),k.write(m)}let b=0;for(let x=0;x<g.length;x++)b+=g[x].dataCount;if(m.getLengthInBits()<=b*8)break}n=f}u(!1,A())},h.createTableTag=function(f,g){f=f||2,g=typeof g>"u"?f*4:g;let m="";m+='<table style="',m+=" border-width: 0px; border-style: none;",m+=" border-collapse: collapse;",m+=" padding: 0px; margin: "+g+"px;",m+='">',m+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){m+="<tr>";for(let x=0;x<h.getModuleCount();x+=1)m+='<td style="',m+=" border-width: 0px; border-style: none;",m+=" border-collapse: collapse;",m+=" padding: 0px; margin: 0px;",m+=" width: "+f+"px;",m+=" height: "+f+"px;",m+=" background-color: ",m+=h.isDark(b,x)?"#000000":"#ffffff",m+=";",m+='"/>';m+="</tr>"}return m+="</tbody>",m+="</table>",m},h.createSvgTag=function(f,g,m,b){let x={};typeof arguments[0]=="object"&&(x=arguments[0],f=x.cellSize,g=x.margin,m=x.alt,b=x.title),f=f||2,g=typeof g>"u"?f*4:g,m=typeof m=="string"?{text:m}:m||{},m.text=m.text||null,m.id=m.text?m.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let k=h.getModuleCount()*f+g*2,L,q,B,N,Q="",z;for(z="l"+f+",0 0,"+f+" -"+f+",0 0,-"+f+"z ",Q+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Q+=x.scalable?"":' width="'+k+'px" height="'+k+'px"',Q+=' viewBox="0 0 '+k+" "+k+'" ',Q+=' preserveAspectRatio="xMinYMin meet"',Q+=b.text||m.text?' role="img" aria-labelledby="'+D([b.id,m.id].join(" ").trim())+'"':"",Q+=">",Q+=b.text?'<title id="'+D(b.id)+'">'+D(b.text)+"</title>":"",Q+=m.text?'<description id="'+D(m.id)+'">'+D(m.text)+"</description>":"",Q+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Q+='<path d="',B=0;B<h.getModuleCount();B+=1)for(N=B*f+g,L=0;L<h.getModuleCount();L+=1)h.isDark(B,L)&&(q=L*f+g,Q+="M"+q+","+N+z);return Q+='" stroke="transparent" fill="black"/>',Q+="</svg>",Q},h.createDataURL=function(f,g){f=f||2,g=typeof g>"u"?f*4:g;let m=h.getModuleCount()*f+g*2,b=g,x=m-g;return vu(m,m,function(k,L){if(b<=k&&k<x&&b<=L&&L<x){let q=Math.floor((k-b)/f),B=Math.floor((L-b)/f);return h.isDark(B,q)?0:1}else return 1})},h.createImgTag=function(f,g,m){f=f||2,g=typeof g>"u"?f*4:g;let b=h.getModuleCount()*f+g*2,x="";return x+="<img",x+=' src="',x+=h.createDataURL(f,g),x+='"',x+=' width="',x+=b,x+='"',x+=' height="',x+=b,x+='"',m&&(x+=' alt="',x+=D(m),x+='"'),x+="/>",x};let D=function(f){let g="";for(let m=0;m<f.length;m+=1){let b=f.charAt(m);switch(b){case"<":g+="&lt;";break;case">":g+="&gt;";break;case"&":g+="&amp;";break;case'"':g+="&quot;";break;default:g+=b;break}}return g},O=function(f){f=typeof f>"u"?2:f;let m=h.getModuleCount()*1+f*2,b=f,x=m-f,k,L,q,B,N,Q={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},re="";for(k=0;k<m;k+=2){for(q=Math.floor((k-b)/1),B=Math.floor((k+1-b)/1),L=0;L<m;L+=1)N="\u2588",b<=L&&L<x&&b<=k&&k<x&&h.isDark(q,Math.floor((L-b)/1))&&(N=" "),b<=L&&L<x&&b<=k+1&&k+1<x&&h.isDark(B,Math.floor((L-b)/1))?N+=" ":N+="\u2588",re+=f<1&&k+1>=x?z[N]:Q[N];re+=`
`}return m%2&&f>0?re.substring(0,re.length-m-1)+Array(m+1).join("\u2580"):re.substring(0,re.length-1)};return h.createASCII=function(f,g){if(f=f||1,f<2)return O(g);f-=1,g=typeof g>"u"?f*2:g;let m=h.getModuleCount()*f+g*2,b=g,x=m-g,k,L,q,B,N=Array(f+1).join("\u2588\u2588"),Q=Array(f+1).join("  "),z="",re="";for(k=0;k<m;k+=1){for(q=Math.floor((k-b)/f),re="",L=0;L<m;L+=1)B=1,b<=L&&L<x&&b<=k&&k<x&&h.isDark(q,Math.floor((L-b)/f))&&(B=0),re+=B?N:Q;for(q=0;q<f;q+=1)z+=re+`
`}return z.substring(0,z.length-1)},h.renderTo2dContext=function(f,g){g=g||2;let m=h.getModuleCount();for(let b=0;b<m;b++)for(let x=0;x<m;x++)f.fillStyle=h.isDark(b,x)?"black":"white",f.fillRect(x*g,b*g,g,g)},h};Ho.stringToBytes=function(e){let t=[];for(let o=0;o<e.length;o+=1){let a=e.charCodeAt(o);t.push(a&255)}return t};Ho.createStringToBytes=function(e,t){let o=(function(){let n=bu(e),i=function(){let d=n.read();if(d==-1)throw"eof";return d},r=0,c={};for(;;){let d=n.read();if(d==-1)break;let l=i(),h=i(),u=i(),p=String.fromCharCode(d<<8|l),A=h<<8|u;c[p]=A,r+=1}if(r!=t)throw r+" != "+t;return c})(),a=63;return function(n){let i=[];for(let r=0;r<n.length;r+=1){let c=n.charCodeAt(r);if(c<128)i.push(c);else{let d=o[n.charAt(r)];typeof d=="number"?(d&255)==d?i.push(d):(i.push(d>>>8),i.push(d&255)):i.push(a)}}return i}};var Ne={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ba={L:1,M:0,Q:3,H:2},$t={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},eo=(function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,o=7973,a=21522,n={},i=function(r){let c=0;for(;r!=0;)c+=1,r>>>=1;return c};return n.getBCHTypeInfo=function(r){let c=r<<10;for(;i(c)-i(t)>=0;)c^=t<<i(c)-i(t);return(r<<10|c)^a},n.getBCHTypeNumber=function(r){let c=r<<12;for(;i(c)-i(o)>=0;)c^=o<<i(c)-i(o);return r<<12|c},n.getPatternPosition=function(r){return e[r-1]},n.getMaskFunction=function(r){switch(r){case $t.PATTERN000:return function(c,d){return(c+d)%2==0};case $t.PATTERN001:return function(c,d){return c%2==0};case $t.PATTERN010:return function(c,d){return d%3==0};case $t.PATTERN011:return function(c,d){return(c+d)%3==0};case $t.PATTERN100:return function(c,d){return(Math.floor(c/2)+Math.floor(d/3))%2==0};case $t.PATTERN101:return function(c,d){return c*d%2+c*d%3==0};case $t.PATTERN110:return function(c,d){return(c*d%2+c*d%3)%2==0};case $t.PATTERN111:return function(c,d){return(c*d%3+(c+d)%2)%2==0};default:throw"bad maskPattern:"+r}},n.getErrorCorrectPolynomial=function(r){let c=Ra([1],0);for(let d=0;d<r;d+=1)c=c.multiply(Ra([1,to.gexp(d)],0));return c},n.getLengthInBits=function(r,c){if(1<=c&&c<10)switch(r){case Ne.MODE_NUMBER:return 10;case Ne.MODE_ALPHA_NUM:return 9;case Ne.MODE_8BIT_BYTE:return 8;case Ne.MODE_KANJI:return 8;default:throw"mode:"+r}else if(c<27)switch(r){case Ne.MODE_NUMBER:return 12;case Ne.MODE_ALPHA_NUM:return 11;case Ne.MODE_8BIT_BYTE:return 16;case Ne.MODE_KANJI:return 10;default:throw"mode:"+r}else if(c<41)switch(r){case Ne.MODE_NUMBER:return 14;case Ne.MODE_ALPHA_NUM:return 13;case Ne.MODE_8BIT_BYTE:return 16;case Ne.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+c},n.getLostPoint=function(r){let c=r.getModuleCount(),d=0;for(let u=0;u<c;u+=1)for(let p=0;p<c;p+=1){let A=0,I=r.isDark(u,p);for(let S=-1;S<=1;S+=1)if(!(u+S<0||c<=u+S))for(let w=-1;w<=1;w+=1)p+w<0||c<=p+w||S==0&&w==0||I==r.isDark(u+S,p+w)&&(A+=1);A>5&&(d+=3+A-5)}for(let u=0;u<c-1;u+=1)for(let p=0;p<c-1;p+=1){let A=0;r.isDark(u,p)&&(A+=1),r.isDark(u+1,p)&&(A+=1),r.isDark(u,p+1)&&(A+=1),r.isDark(u+1,p+1)&&(A+=1),(A==0||A==4)&&(d+=3)}for(let u=0;u<c;u+=1)for(let p=0;p<c-6;p+=1)r.isDark(u,p)&&!r.isDark(u,p+1)&&r.isDark(u,p+2)&&r.isDark(u,p+3)&&r.isDark(u,p+4)&&!r.isDark(u,p+5)&&r.isDark(u,p+6)&&(d+=40);for(let u=0;u<c;u+=1)for(let p=0;p<c-6;p+=1)r.isDark(p,u)&&!r.isDark(p+1,u)&&r.isDark(p+2,u)&&r.isDark(p+3,u)&&r.isDark(p+4,u)&&!r.isDark(p+5,u)&&r.isDark(p+6,u)&&(d+=40);let l=0;for(let u=0;u<c;u+=1)for(let p=0;p<c;p+=1)r.isDark(p,u)&&(l+=1);let h=Math.abs(100*l/c/c-50)/5;return d+=h*10,d},n})(),to=(function(){let e=new Array(256),t=new Array(256);for(let a=0;a<8;a+=1)e[a]=1<<a;for(let a=8;a<256;a+=1)e[a]=e[a-4]^e[a-5]^e[a-6]^e[a-8];for(let a=0;a<255;a+=1)t[e[a]]=a;let o={};return o.glog=function(a){if(a<1)throw"glog("+a+")";return t[a]},o.gexp=function(a){for(;a<0;)a+=255;for(;a>=256;)a-=255;return e[a]},o})(),Ra=function(e,t){if(typeof e.length>"u")throw e.length+"/"+t;let o=(function(){let n=0;for(;n<e.length&&e[n]==0;)n+=1;let i=new Array(e.length-n+t);for(let r=0;r<e.length-n;r+=1)i[r]=e[r+n];return i})(),a={};return a.getAt=function(n){return o[n]},a.getLength=function(){return o.length},a.multiply=function(n){let i=new Array(a.getLength()+n.getLength()-1);for(let r=0;r<a.getLength();r+=1)for(let c=0;c<n.getLength();c+=1)i[r+c]^=to.gexp(to.glog(a.getAt(r))+to.glog(n.getAt(c)));return Ra(i,0)},a.mod=function(n){if(a.getLength()-n.getLength()<0)return a;let i=to.glog(a.getAt(0))-to.glog(n.getAt(0)),r=new Array(a.getLength());for(let c=0;c<a.getLength();c+=1)r[c]=a.getAt(c);for(let c=0;c<n.getLength();c+=1)r[c]^=to.gexp(to.glog(n.getAt(c))+i);return Ra(r,0).mod(n)},a},el=(function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(n,i){let r={};return r.totalCount=n,r.dataCount=i,r},o={},a=function(n,i){switch(i){case Ba.L:return e[(n-1)*4+0];case Ba.M:return e[(n-1)*4+1];case Ba.Q:return e[(n-1)*4+2];case Ba.H:return e[(n-1)*4+3];default:return}};return o.getRSBlocks=function(n,i){let r=a(n,i);if(typeof r>"u")throw"bad rs block @ typeNumber:"+n+"/errorCorrectionLevel:"+i;let c=r.length/3,d=[];for(let l=0;l<c;l+=1){let h=r[l*3+0],u=r[l*3+1],p=r[l*3+2];for(let A=0;A<h;A+=1)d.push(t(u,p))}return d},o})(),tl=function(){let e=[],t=0,o={};return o.getBuffer=function(){return e},o.getAt=function(a){let n=Math.floor(a/8);return(e[n]>>>7-a%8&1)==1},o.put=function(a,n){for(let i=0;i<n;i+=1)o.putBit((a>>>n-i-1&1)==1)},o.getLengthInBits=function(){return t},o.putBit=function(a){let n=Math.floor(t/8);e.length<=n&&e.push(0),a&&(e[n]|=128>>>t%8),t+=1},o},fu=function(e){let t=Ne.MODE_NUMBER,o=e,a={};a.getMode=function(){return t},a.getLength=function(r){return o.length},a.write=function(r){let c=o,d=0;for(;d+2<c.length;)r.put(n(c.substring(d,d+3)),10),d+=3;d<c.length&&(c.length-d==1?r.put(n(c.substring(d,d+1)),4):c.length-d==2&&r.put(n(c.substring(d,d+2)),7))};let n=function(r){let c=0;for(let d=0;d<r.length;d+=1)c=c*10+i(r.charAt(d));return c},i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return a},mu=function(e){let t=Ne.MODE_ALPHA_NUM,o=e,a={};a.getMode=function(){return t},a.getLength=function(i){return o.length},a.write=function(i){let r=o,c=0;for(;c+1<r.length;)i.put(n(r.charAt(c))*45+n(r.charAt(c+1)),11),c+=2;c<r.length&&i.put(n(r.charAt(c)),6)};let n=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;if("A"<=i&&i<="Z")return i.charCodeAt(0)-65+10;switch(i){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+i}};return a},gu=function(e){let t=Ne.MODE_8BIT_BYTE,o=e,a=Ho.stringToBytes(e),n={};return n.getMode=function(){return t},n.getLength=function(i){return a.length},n.write=function(i){for(let r=0;r<a.length;r+=1)i.put(a[r],8)},n},yu=function(e){let t=Ne.MODE_KANJI,o=e,a=Ho.stringToBytes;(function(r,c){let d=a(r);if(d.length!=2||(d[0]<<8|d[1])!=c)throw"sjis not supported."})("\u53CB",38726);let n=a(e),i={};return i.getMode=function(){return t},i.getLength=function(r){return~~(n.length/2)},i.write=function(r){let c=n,d=0;for(;d+1<c.length;){let l=(255&c[d])<<8|255&c[d+1];if(33088<=l&&l<=40956)l-=33088;else if(57408<=l&&l<=60351)l-=49472;else throw"illegal char at "+(d+1)+"/"+l;l=(l>>>8&255)*192+(l&255),r.put(l,13),d+=2}if(d<c.length)throw"illegal char at "+(d+1)},i},ol=function(){let e=[],t={};return t.writeByte=function(o){e.push(o&255)},t.writeShort=function(o){t.writeByte(o),t.writeByte(o>>>8)},t.writeBytes=function(o,a,n){a=a||0,n=n||o.length;for(let i=0;i<n;i+=1)t.writeByte(o[i+a])},t.writeString=function(o){for(let a=0;a<o.length;a+=1)t.writeByte(o.charCodeAt(a))},t.toByteArray=function(){return e},t.toString=function(){let o="";o+="[";for(let a=0;a<e.length;a+=1)a>0&&(o+=","),o+=e[a];return o+="]",o},t},wu=function(){let e=0,t=0,o=0,a="",n={},i=function(c){a+=String.fromCharCode(r(c&63))},r=function(c){if(c<0)throw"n:"+c;if(c<26)return 65+c;if(c<52)return 97+(c-26);if(c<62)return 48+(c-52);if(c==62)return 43;if(c==63)return 47;throw"n:"+c};return n.writeByte=function(c){for(e=e<<8|c&255,t+=8,o+=1;t>=6;)i(e>>>t-6),t-=6},n.flush=function(){if(t>0&&(i(e<<6-t),e=0,t=0),o%3!=0){let c=3-o%3;for(let d=0;d<c;d+=1)a+="="}},n.toString=function(){return a},n},bu=function(e){let t=e,o=0,a=0,n=0,i={};i.read=function(){for(;n<8;){if(o>=t.length){if(n==0)return-1;throw"unexpected end of file./"+n}let d=t.charAt(o);if(o+=1,d=="=")return n=0,-1;if(d.match(/^\s$/))continue;a=a<<6|r(d.charCodeAt(0)),n+=6}let c=a>>>n-8&255;return n-=8,c};let r=function(c){if(65<=c&&c<=90)return c-65;if(97<=c&&c<=122)return c-97+26;if(48<=c&&c<=57)return c-48+52;if(c==43)return 62;if(c==47)return 63;throw"c:"+c};return i},ku=function(e,t){let o=e,a=t,n=new Array(e*t),i={};i.setPixel=function(l,h,u){n[h*o+l]=u},i.write=function(l){l.writeString("GIF87a"),l.writeShort(o),l.writeShort(a),l.writeByte(128),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(255),l.writeByte(255),l.writeByte(255),l.writeString(","),l.writeShort(0),l.writeShort(0),l.writeShort(o),l.writeShort(a),l.writeByte(0);let h=2,u=c(h);l.writeByte(h);let p=0;for(;u.length-p>255;)l.writeByte(255),l.writeBytes(u,p,255),p+=255;l.writeByte(u.length-p),l.writeBytes(u,p,u.length-p),l.writeByte(0),l.writeString(";")};let r=function(l){let h=l,u=0,p=0,A={};return A.write=function(I,S){if(I>>>S)throw"length over";for(;u+S>=8;)h.writeByte(255&(I<<u|p)),S-=8-u,I>>>=8-u,p=0,u=0;p=I<<u|p,u=u+S},A.flush=function(){u>0&&h.writeByte(p)},A},c=function(l){let h=1<<l,u=(1<<l)+1,p=l+1,A=d();for(let y=0;y<h;y+=1)A.add(String.fromCharCode(y));A.add(String.fromCharCode(h)),A.add(String.fromCharCode(u));let I=ol(),S=r(I);S.write(h,p);let w=0,v=String.fromCharCode(n[w]);for(w+=1;w<n.length;){let y=String.fromCharCode(n[w]);w+=1,A.contains(v+y)?v=v+y:(S.write(A.indexOf(v),p),A.size()<4095&&(A.size()==1<<p&&(p+=1),A.add(v+y)),v=y)}return S.write(A.indexOf(v),p),S.write(u,p),S.flush(),I.toByteArray()},d=function(){let l={},h=0,u={};return u.add=function(p){if(u.contains(p))throw"dup key:"+p;l[p]=h,h+=1},u.size=function(){return h},u.indexOf=function(p){return l[p]},u.contains=function(p){return typeof l[p]<"u"},u};return i},vu=function(e,t,o){let a=ku(e,t);for(let c=0;c<t;c+=1)for(let d=0;d<e;d+=1)a.setPixel(d,c,o(d,c));let n=ol();a.write(n);let i=wu(),r=n.toByteArray();for(let c=0;c<r.length;c+=1)i.writeByte(r[c]);return i.flush(),"data:image/gif;base64,"+i},Ns=Ho,Bp=Ho.stringToBytes;var xo=(e,t)=>s("div",{class:"navi-bubble"},s("img",{class:"navi-icon",src:X("char.navi"),alt:Ke().fairy}),s("div",{class:"bubble-text"},s("p",null,e),t||null)),mi=[["Skulltula enemy",15,"Add a Skulltula enemy that drops down from the ceiling and climbs back up. Touching it costs a heart."],["Tektite enemy",15,"Add a Tektite that hops around the room. Touching it costs a heart."],["Heart power-up",10,"Add a heart that appears in the room. Touching it gives Link 1 heart back."],["Cucco helper",20,"Add a cucco that follows Link around and clucks when he collects a rupee."],["Torch lights",10,"Add two torches with flickering light on the walls of the first room."],["Boss music",10,"Play the boss music when Link enters the last room."],["Key and locked door",25,"Add a small key in the room. The door only opens after Link picks up the key."],["Fairy fountain",25,"Add a fairy fountain tile. Standing on it fills all of Link\u2019s hearts with sparkles."]];async function al(e){if(window.FamilyWallet&&e){e("#/market");return}let o=V().myGameId,a=s("div",{class:"shop"}),n=()=>{W(a);let i=V();a.append(s("p",null,"Welcome to the Kakariko shop! You have ",s("b",null,i.rupees+" "+Ke().currency),". Each item is a ready-made song for ",o?"your game\u2019s Quest Log.":"your Quest Log (start the Game Builder Trail to get your own game)."),s("div",{class:"shop-grid"},mi.map(([r,c,d])=>s("div",{class:"shop-item card-panel"},s("b",null,r),s("div",{class:"small muted"},"\u201C"+d+"\u201D"),M("Buy for "+c,async()=>{let l=V();if(l.rupees<c){pe("You need "+(c-l.rupees)+" more "+Ke().currency+". Finish a lesson to earn more!");return}l.rupees-=c,l.bought=[...l.bought||[],r],me(l);let h="quest:"+(o||"shop"),u=await U.get("kv",h)||{k:h,v:[]};u.v.push({t:d,done:!1,from:"shop"}),await U.put("kv",u),ee("shop",{item:r,cost:c}),F("rupee"),pe(r+" is in your Quest Log! Play it as a song in your game."),n()},"small")))))};n(),Me({title:"Kakariko shop",body:a,actions:[{label:"Close"}]})}function nl(){let e=V(),t=s("span",{class:"counter shop-open",title:"Tap to open the Kakariko shop",role:"button",tabindex:"0",onClick:()=>al(),onKeydown:o=>{o.key==="Enter"&&al()}},s("img",{src:X("item.rupee"),alt:""}),String(e.rupees));return s("div",{class:"counters"},t,s("span",{class:"counter",title:"Heart containers"},s("img",{src:X("item.heartContainer"),alt:""}),String(3+(e.heartContainers||0))))}function je(e,t,o){return s("div",{class:"topbar"},t?M("\u2190",()=>o(t),"ghost back-btn",{"aria-label":"Back"}):s("span"),s("h1",{class:"tb-title"},e),nl())}function Gs(e,t){Ae("hub");let o=te(),a=V(),n=h=>{let u=ct(h);return u.filter(p=>a.done[p.id]).length/u.length},i=Es("vibe"),r=Es("game"),c=r&&a.done.bv1&&(!i||n("game")<n("vibe"))?r:i||r,d=(h,u)=>{let p=ct(h),A=p.filter(I=>a.done[I.id]).length;return M(s("div",{class:"trail-card-inner"},s("img",{class:"trail-icon",src:X(u),alt:""}),s("div",null,s("div",{class:"trail-name"},ys[h].name),s("div",{class:"trail-blurb"},ys[h].blurb),s("div",{class:"bar"},s("div",{class:"bar-fill",style:{width:Math.round(A/p.length*100)+"%"}})),s("div",{class:"small muted"},A+" of "+p.length+" steps"))),()=>{o.lastTrail=h,ye(o),t("#/trail/"+h)},"trail-card")},l=o.installHintSeen?null:s("div",{class:"install-banner card-panel"},s("span",null,"\u{1F4F1} Tip: put Code Quest on your phone\u2019s home screen."),M("Show me how",()=>{let h=te();h.installHintSeen=!0,ye(h),t("#/help")},"tiny"),M("\u2715",h=>{let u=te();u.installHintSeen=!0,ye(u),h.target.closest(".install-banner").remove()},"tiny ghost",{"aria-label":"Dismiss"}));W(e).append(s("div",{class:"home scene-hub"},s("div",{class:"home-top"},s("h1",{class:"logo small"},"Code Quest"),nl(),M("\u2699",()=>xu(t),"ghost icon-btn",{"aria-label":"Settings",title:"Settings, install and parent corner"})),l,s("div",{class:"home-hero card-panel"},s("img",{class:"home-link",src:X("char.link"),alt:""}),s("div",{class:"home-hero-text"},xo(c?"Hey, "+(o.nickname||"hero")+"! Ready for \u201C"+c.title+"\u201D?":"You finished every lesson! Build your own ideas in My games."),c?M("\u25B6 Continue: "+c.title,()=>{o.lastTrail=Yn(c).trail,ye(o),t("#/lesson/"+c.id)},"primary big continue-btn"):M("Open My games",()=>t("#/gallery"),"primary big"))),s("div",{class:"trails"},d("vibe","item.ocarina"),d("game","char.linkFull")),s("div",{class:"home-more one"},M(s("span",{class:"more-inner"},s("img",{src:X("item.chest"),alt:""}),s("span",null,"My games")),()=>t("#/gallery"),"more-btn"))))}function xu(e){let t=te(),o=(a,n,i)=>s("label",{class:"switch-row"},s("span",null,a),s("input",{type:"checkbox",checked:n,onChange:r=>i(r.target.checked)}));Me({title:"Settings",body:s("div",{class:"settings"},o("Sound effects",t.sound,a=>{t.sound=a,ye(t),co(t)}),o("Music",t.music,a=>{t.music=a,ye(t),co(t),a&&Ae("hub")}),s("div",{class:"skin-pick"},s("div",null,"Look"),...Object.values(Gt).map(a=>M(a.name,()=>{t.skin=a.id,ye(t),gt(a.id),e(location.hash,!0)},"chip"+(yt()===a.id?" on":"")))),s("div",{class:"row",style:"margin-top:14px"},M("\u{1F4F1} Install on your phone",()=>{let a=document.querySelector(".modal-back");a&&a.remove(),e("#/help")},"ghost small"),M("\u{1F512} Parent corner",()=>{let a=document.querySelector(".modal-back");a&&a.remove(),e("#/parent")},"ghost small"))),actions:[{label:"Done",primary:!0}]})}function il(e,t,o){Ae("map");let a=V(),n=fo.filter(l=>l.trail===o),i=ct(o),r=Es(o),c=r?r.unit:n[n.length-1].id,d=s("div",{class:"trail scene-map"});d.appendChild(je(ys[o].name,"#/home",t)),d.appendChild(s("div",{class:"trail-sub"},s("span",null,o==="vibe"?"Hyrule Field: each temple teaches one big idea. Beat its boss to earn a treasure!":"Build ONE game that\u2019s all yours. Every step adds something new to it."),M("\u270E Practice quiz",()=>t("#/quiz"),"ghost small practice-btn")));for(let l of n){let h=i.filter(w=>w.unit===l.id),u=h.filter(w=>a.done[w.id]).length,p=l.id===c,A=(a.items||[]).includes(l.reward),I=s("div",{class:"lesson-path",hidden:!p},h.map((w,v)=>{let y=!!a.done[w.id],C=Lr(w),T=r&&r.id===w.id;return M(s("span",{class:"node-inner"},s("span",{class:"node-dot"},w.boss?s("img",{src:X("boss."+w.boss),alt:""}):y?"\u2714":C?String(i.indexOf(w)+1):"\u{1F512}"),s("span",{class:"node-label"},w.title)),()=>{if(!C){pe("Finish the step before it first!");return}t("#/lesson/"+w.id)},"node"+(y?" done":"")+(T?" next":"")+(C?"":" locked")+(w.boss?" boss":""))})),S=M(s("span",{class:"unit-head-inner"},s("img",{class:"portrait sm",src:X("char."+l.mentor),alt:(ga[l.mentor]||{}).name||""}),s("span",{class:"unit-text"},s("span",{class:"unit-name"},l.name),s("span",{class:"unit-topic"},l.topic)),s("span",{class:"unit-prog"},u+"/"+h.length),s("img",{class:"reward-icon"+(A?"":" dim"),src:X("item."+l.reward),alt:ya[l.reward],title:ya[l.reward]})),()=>{I.hidden=!I.hidden,F("click")},"unit-head");d.appendChild(s("section",{class:"unit-card unit-"+l.id+(p?" open":"")},S,I))}W(e).appendChild(d)}async function Su(){let e=V().myGameId;if(!e)return[];let t="";try{let d=await it(e);t=d.length?d[d.length-1].code:""}catch{return[]}let o=t.split(`
`).map(d=>d.trim()).filter(d=>d&&!d.startsWith("//")&&d.length<70),a=d=>o.find(l=>d.test(l)),n=(d,l)=>{let h=o.filter(p=>p!==d&&/[=(]/.test(p)&&!/^[}\])]/.test(p)),u=[];for(let p=0;u.length<l&&p<200;p++){let A=h[(p*7+3)%Math.max(1,h.length)];A&&!u.includes(A)&&u.push(A)}return u},i=[],r=(d,l,h,u)=>{if(!h)return;let p=n(h,3);if(p.length<2)return;let A=Math.floor(Math.random()*(p.length+1));p.splice(A,0,h),i.push({id:d,topic:"my game",level:2,q:l,options:p,answer:A,why:u})};r("own-speed","Find the line in YOUR game that sets how fast Link walks:",a(/speed\s*=\s*\d/),"speed is the number of pixels Link moves each second. Bigger number = faster Link!"),r("own-hearts","Find the line in YOUR game that gives Link his hearts at the start:",a(/^let hearts\s*=/),"let hearts = ... makes the hearts box and puts the starting number in it."),r("own-move","Find the line in YOUR game that stops Link from walking through walls:",a(/Q\.move\(/),"Q.move moves Link but pushes him back out of any wall he bumps.");let c=t.match(/const speed = (\d+)/);if(c){let d=Number(c[1]);i.push({id:"own-predict",topic:"my game",level:2,q:"Predict, then try it! In YOUR game the speed is "+d+". If you change it to "+d*2+", Link will move...",options:["Twice as fast","Half as fast","The same speed","Backwards"],answer:0,why:d+" \xD7 2 = "+d*2+" pixels each second, so twice as fast. Try it with \u201CTry it yourself\u201D in your game\u2019s code!"})}return i}function rl(e,t){Ae("village");let a=V().quiz,n=a.answered?a.correct/a.answered:.7,i=n>.85&&a.answered>10||n>.6?3:2,r=Array.from(new Set(Yt.map(p=>p.topic))),c=r.map(p=>{let A=a.byTopic[p]||{a:0,c:0};return[p,A.a?A.c/A.a:.5,A.a]}).sort((p,A)=>p[1]-A[1]||p[2]-A[2]),d="all",l=()=>{let p=new Set(a.seen||[]),A=Yt.filter(w=>w.level<=i&&(d==="all"||w.topic===d)),I=A.filter(w=>!p.has(w.id));I.length>=8&&(A=I);let S=new Set(c.slice(0,4).map(w=>w[0]));A=A.map(w=>[w,Math.random()+(S.has(w.topic)?.35:0)+(n>.85?w.level*.1:-w.level*.05)]).sort((w,v)=>v[1]-w[1]).map(w=>w[0]),Su().then(w=>{let v=d==="all"?w.sort(()=>Math.random()-.5).slice(0,3):[],y=A.slice(0,8-v.length);v.forEach((C,T)=>y.splice(Math.min(y.length,2+T*3),0,C)),u(y)}).catch(()=>u(A.slice(0,8)))};function h(){let p=s("select",{class:"inp",onChange:A=>{d=A.target.value},"aria-label":"Topic"},s("option",{value:"all"},"Mixed (Navi picks)"),r.map(A=>s("option",{value:A},A[0].toUpperCase()+A.slice(1))));W(e).append(s("div",{class:"quiz scene-hub"},je("Navi\u2019s Practice","#/home",t),s("div",{class:"card-panel quiz-start"},s("img",{class:"navi-float",src:X("char.navi"),alt:""}),s("h2",null,"8 quick questions"),s("p",null,"Each one has a Why? after you answer. Wrong answers are how we learn!"),s("div",{class:"muted small"},a.answered?"You\u2019ve answered "+a.answered+" ("+Math.round(n*100)+"% right).":"First time? Have fun!"),p,M("Start \u25B6",l,"primary big"))))}function u(p){let A=0,I=0,S=s("div",{class:"card-panel quiz-card"});W(e).append(s("div",{class:"quiz scene-hub"},je("Navi\u2019s Practice","#/home",t),S));let w=()=>{if(W(S),A>=p.length){let D=I;if(!window.FamilyWallet){let O=V();O.rupees+=D,me(O)}F(I>=6?"win":"ok"),S.append(s("h2",null,I+" of "+p.length+" right!"),s("img",{class:"chest-img open",src:X("item.chestOpen"),alt:""}),s("p",null,"+"+D+" "+Ke().currency),xo(I>=6?"Amazing! Your brain is a Master Sword.":"Nice practice! Every question makes you stronger."),s("div",{class:"row"},M("Home",()=>t("#/home"),"ghost"),M("Play again",l,"primary big")));return}let v=p[A],y=s("div",{class:"quiz-why",hidden:!0}),C=v.options.map((D,O)=>M(D,()=>T(O),"quiz-opt"));function T(D){let O=D===v.answer;O&&I++,we("answer",{correct:O,lessonId:"quiz"}),C.forEach((m,b)=>{m.disabled=!0,b===v.answer?m.classList.add("right"):b===D&&m.classList.add("wrong")}),F(O?"rupee":"soft");let f=V();f.quiz.answered++,O&&f.quiz.correct++;let g=f.quiz.byTopic[v.topic]||{a:0,c:0};g.a++,O&&g.c++,f.quiz.byTopic[v.topic]=g,f.quiz.seen=[...(f.quiz.seen||[]).slice(-80),v.id],me(f),ee("quiz",{qid:v.id,topic:v.topic,ok:O}),y.hidden=!1,y.append(s("b",null,O?"Yes! ":"Not quite. The answer is \u201C"+v.options[v.answer]+"\u201D. "),v.why),S.appendChild(M(A+1<p.length?"Next \u2192":"See my score",()=>{A++,w()},"primary big"))}S.append(s("div",{class:"quiz-meta"},s("span",{class:"pill"},v.topic),s("span",null,A+1+" / "+p.length)),s("div",{class:"quiz-q"},v.q),s("div",{class:"quiz-opts"},C),y)};w()}h()}async function ll(e,t){Ae("hub");let o=(await U.all("projects")).sort((h,u)=>u.updatedAt-h.updatedAt),a=!1,n=s("div",{class:"gallery-list"});async function i(){W(n);let h=o.filter(u=>a||u.inGallery);h.length||n.appendChild(xo(a?"No projects yet. Start a lesson or the Workshop!":"Your gallery is empty. Tap \u2605 on a project to add it, or finish a game lesson!"));for(let u of h){let p=await it(u.id),A=p[p.length-1];A&&n.appendChild(s("div",{class:"gal-card card-panel"},s("div",{class:"gal-title"},s("span",{class:"pill"},u.kind==="game"?"Game":"App")," ",u.name),s("div",{class:"small muted"},p.length+" versions \u2022 "+Tt(u.updatedAt)),s("div",{class:"row"},M("\u25B6 Play",()=>r(u,A.code),"primary"),M("Build more",()=>t("#/build/"+u.id),"ghost"),M("\u{1F4F1}",()=>Cu(u,A.code),"ghost",{title:"Send to my phone","aria-label":"Send to my phone"}),M("\u2B07",()=>{st(u.name.replace(/[^\w-]+/g,"-").toLowerCase()+".html",Ht(A.code,u.name),"text/html"),ee("export",{projectId:u.id})},"ghost",{title:"Download as one file","aria-label":"Download"}),M(u.inGallery?"\u2605":"\u2606",async()=>{u.inGallery=!u.inGallery,await U.put("projects",u),i()},"ghost",{title:u.inGallery?"Remove from gallery":"Add to gallery","aria-label":"Gallery star"}),M("\u{1F5D1}",async()=>{await Wt('Delete "'+u.name+'" and all its versions?',"Delete")&&(await an(u.id),o.splice(o.indexOf(u),1),i())},"ghost",{title:"Delete","aria-label":"Delete"}))))}}function r(h,u){let p=s("div",{class:"big-host"}),A=He(p,{});Me({title:h.name,cls:"big-modal",body:p,actions:[{label:"Close"}],onClose:()=>A.destroy()}),setTimeout(()=>A.run(u),50)}let c=s("div",{class:"chips"},M("\u2605 Gallery",h=>{a=!1,c.querySelectorAll(".chip").forEach(u=>u.classList.remove("on")),h.target.classList.add("on"),i()},"chip on"),M("All projects",h=>{a=!0,c.querySelectorAll(".chip").forEach(u=>u.classList.remove("on")),h.target.classList.add("on"),i()},"chip")),d=V(),l=s("div",{class:"row gal-top"},M("+ New",()=>t("#/workshop"),"primary"),d.ocarina?M("\u{1F3B6} Fairy Ocarina",()=>t("#/ocarina"),"ghost"):null);W(e).append(s("div",{class:"gallery scene-hub"},je("My games & apps","#/home",t),l,c,n,s("div",{class:"card-panel small"},s("b",null,"Play on the phone: "),"tap \u{1F4F1} on a game to get a QR code. Big games come as a file: AirDrop it to the phone, then open Code Quest \u2192 My games \u2192 Import a game file.",s("div",{class:"row"},M("Import a game file",async()=>{let h=await oa(".html,text/html");if(!h)return;if(h.size>8e5){pe("That file is too big.");return}let u=await h.text(),p=u.match(/<body>([\s\S]*)<\/body>\s*<\/html>\s*$/i),A=p&&/<!DOCTYPE html>/i.test(p[1])?p[1]:u;if(!await Wt('Add "'+h.name+'" to your gallery? It will only run in the safe box.',"Add it"))return;let I=await pt({name:h.name.replace(/\.html?$/i,""),kind:Do(A)?"game":"app",code:ma(A).trim()}),S=await U.get("projects",I);S.inGallery=!0,await U.put("projects",S),o.unshift(S),i(),pe("Imported!")},"ghost"))))),i()}var sl=e=>{let t="";for(let o=0;o<e.length;o+=32768)t+=String.fromCharCode.apply(null,e.subarray(o,o+32768));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},Au=e=>{let t=atob(e.replace(/-/g,"+").replace(/_/g,"/")),o=new Uint8Array(t.length);for(let a=0;a<t.length;a++)o[a]=t.charCodeAt(a);return o};async function cl(e){let t=new TextEncoder().encode(e);try{if(window.CompressionStream){let o=await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer();return"z"+sl(new Uint8Array(o))}}catch{}return"u"+sl(t)}async function Tu(e){let t=Au(e.slice(1));return e[0]==="z"?new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text():new TextDecoder().decode(t)}var dl="https://sina2jp.github.io/code-quest/";async function Na(e){return(/github\.io$/.test(location.hostname)?location.origin+location.pathname:dl)+"#play="+await cl(e)}async function Cu(e,t){let o=await Na(t),a="";if(o.length<=2200)try{let n=Ns(0,"L");n.addData(o),n.make(),a=n.createSvgTag({cellSize:3,margin:2})}catch{a=""}ee("sendToPhone",{projectId:e.id,qr:!!a,chars:o.length}),Me({title:"Send to my phone",body:s("div",{class:"send-phone"},a?s("div",null,s("div",{class:"qr",html:a}),s("p",null,"Point the iPhone camera at the code, tap the link, and the game opens in Code Quest.")):s("div",null,s("p",null,"This game is too big for a QR code. Send it as a file instead:"),s("ol",null,s("li",null,"Tap Download below."),s("li",null,"AirDrop the file to the iPhone (Finder \u2192 AirDrop, or right-click \u2192 Share \u2192 AirDrop)."),s("li",null,"On the phone: Code Quest \u2192 My games \u2192 Import a game file."))),M("\u2B07 Download the game file",()=>st(e.name.replace(/[^\w-]+/g,"-").toLowerCase()+".html",Ht(t,e.name),"text/html"),"ghost small")),actions:[{label:"Done",primary:!0}]})}async function ul(e){return(/github\.io$/.test(location.hostname)?location.origin+location.pathname:dl)+"#playd="+await cl(JSON.stringify(e))}async function gi(e,t,o,a){let n="";try{n=await Tu(o),a&&(n=a(JSON.parse(n)))}catch{n=""}if(!n||n.length>4e5){W(e).append(s("div",{class:"scene-hub"},je("Shared game","#/home",t),xo("This link didn\u2019t work. Ask for it to be sent again.")));return}let i=s("div",{class:"big-host shared"}),r=He(i,{});t.onLeave=()=>r.destroy(),W(e).append(s("div",{class:"scene-hub shared-play"},je("A game sent to you","#/home",t),i,s("div",{class:"row"},M("\u2605 Save to My games",async()=>{let c=await pt({name:"Sent game",kind:Do(n)?"game":"app",code:ma(n)}),d=await U.get("projects",c);d.inGallery=!0,await U.put("projects",d),pe("Saved to My games!")},"primary"),M("\u25B6 Restart",()=>r.run(n),"ghost")))),setTimeout(()=>r.run(n),50)}async function hl(e,t){Ae("hub");let o=(await U.all("projects")).filter(n=>!n.lessonId).sort((n,i)=>i.updatedAt-n.updatedAt),a=n=>M(s("span",{class:"tpl-inner"},s("span",{class:"tpl-icon"},n.kind==="game"?"\u{1F3AE}":"\u{1F4F1}"),s("span",null,n.name)),async()=>{let i=await pt({name:n.name,kind:n.kind,template:n.id,code:lt[n.code]});t("#/build/"+i)},"tpl-btn");W(e).append(s("div",{class:"workshop scene-hub"},je("New build","#/gallery",t),xo("Pick a starting template. Then play songs (prompts) to change it! "+(te().aiOn!==!1&&localStorage.getItem("familyApps.anthropicKey.v1")?"Your AI helper is ready.":"No AI key yet, so try the \u2728 magic changes.")),s("h3",null,"Games"),s("div",{class:"tpl-grid"},jt.filter(n=>n.kind==="game").map(a)),s("h3",null,"Apps"),s("div",{class:"tpl-grid"},jt.filter(n=>n.kind==="app").map(a)),o.length?s("div",null,s("h3",null,"Keep building"),s("div",{class:"tpl-grid"},o.slice(0,8).map(n=>M(n.name+" (v"+(n.versions||1)+")",()=>t("#/build/"+n.id),"tpl-btn small")))):null))}async function pl(e,t,o){let a=await U.get("projects",o);if(!a){t("#/workshop");return}let n=jt.find(c=>c.id===a.template),i=await it(o),r=await Kn({projectId:o,code:i.length?i[i.length-1].code:"",isGame:a.kind==="game",magic:n?n.magic:[],name:a.name,goal:"Change your "+(a.kind==="game"?"game":"app")+" one song at a time. Test after every change!"});t.onLeave=()=>r.destroy(),W(e).append(s("div",{class:"build-screen"},je(a.name,"#/gallery",t),s("div",{class:"row end"},M("\u2B07 Download",async()=>{st(a.name.replace(/[^\w-]+/g,"-").toLowerCase()+".html",Ht(r.cur().code,a.name),"text/html"),ee("export",{projectId:o})},"ghost small"),M(a.inGallery?"\u2605 In gallery":"\u2606 Add to gallery",async c=>{a.inGallery=!a.inGallery,await U.put("projects",a),c.target.textContent=a.inGallery?"\u2605 In gallery":"\u2606 Add to gallery"},"ghost small")),r.el))}function fl(e,t){let o=V(),a=[],n=s("div",{class:"oc-notes","aria-live":"polite"}),i=()=>{W(n),a.slice(-12).forEach(v=>{let y=cs.find(C=>C.id===v);n.appendChild(s("span",{class:"oc-note",style:{background:y.color}},y.label))})},r=[["Saria\u2019s Song","down,right,left,down,right,left"],["Zelda\u2019s Lullaby","left,up,right,left,up,right"],["Epona\u2019s Song","up,left,right,up,left,right"],["the Sun\u2019s Song","right,down,up,right,down,up"],["the Song of Time","right,A,down,right,A,down"],["the Song of Storms","A,down,up,A,down,up"]],c={D4:"A",F4:"down",A4:"right",B4:"left",D5:"up"},d=[],l=s("div",{class:"secret-host"}),h=v=>{d=d.concat(v).slice(-6);let y=r.find(([,O])=>d.join(",")===O);if(!y)return;d=[];let C=V(),T=new Set(C.songsFound||[]),D=!T.has(y[0]);T.add(y[0]),C.songsFound=[...T],D&&(C.heartPieces=(C.heartPieces||0)+1),me(C),ee("secretSong",{song:y[0]}),Ee("ocarina_song"),W(l),l.appendChild(xo("Hey! Listen! You played "+y[0]+"! "+(D?"You found a Piece of Heart! \u2764":"You remembered it!"))),F("win")},u=v=>{pn(v),a.push(v),i(),h(v)},p=s("div",{class:"oc-host"});if(window.HyruleOcarina&&window.HyruleOcarina.mount)try{window.HyruleOcarina.mount(p,{keys:!0,onNote:v=>{let y=c[String(v&&(v.n||v.note||v))]||String(v);a.push(y),h(y)}})}catch{A()}else A();function A(){p.appendChild(s("div",{class:"oc-buttons"},cs.map(v=>M(v.label,()=>u(v.id),"oc-btn",{style:{background:v.color},"aria-label":"Note "+v.id})))),p.appendChild(n)}let I=s("div",{class:"oc-songs"}),S=()=>{W(I),(V().songs||[]).forEach((v,y)=>I.appendChild(s("div",{class:"row"},s("b",null,v.name),s("span",{class:"muted small"},v.notes.length+" notes"),M("\u25B6",()=>v.notes.forEach((C,T)=>setTimeout(()=>pn(C),T*380)),"tiny"),M("\u2715",()=>{let C=V();C.songs.splice(y,1),me(C),S()},"tiny ghost"))))},w=s("input",{class:"inp",placeholder:"Name your song",maxlength:24});W(e).append(s("div",{class:"ocarina scene-hub"},je("Fairy Ocarina","#/home",t),s("div",{class:"card-panel"},s("img",{class:"oc-img",src:X("item.ocarina"),alt:""}),xo("Make up your OWN songs! Use the buttons or keys 1-5. Writing a prompt is like playing a song for the AI. (Psst: some old songs from Hyrule hide secrets...)"),p,l,s("div",{class:"row"},w,M("Save my song",()=>{let v=a.slice(-16);if(v.length<3){pe("Play at least 3 notes first!");return}let y=V();y.songs=[...y.songs||[],{name:w.value.trim()||"My song "+((y.songs||[]).length+1),notes:v}],me(y),a=[],i(),w.value="",S(),F("ok")},"primary"),M("Clear",()=>{a=[],i()},"ghost")),s("h3",null,"My songs"),I))),S()}function ml(e,t){W(e).append(s("div",{class:"help scene-hub"},je("Install Code Quest","#/home",t),s("div",{class:"card-panel"},s("h2",null,"On the iPhone (Safari)"),s("ol",null,s("li",null,"Open this page in Safari."),s("li",null,"Tap the Share button (the square with an arrow)."),s("li",null,"Scroll and tap \u201CAdd to Home Screen\u201D, then \u201CAdd\u201D."),s("li",null,"Open Code Quest from the new icon. Lessons and quizzes work offline after the first visit."))),s("div",{class:"card-panel"},s("h2",null,"On the Mac (Chrome)"),s("ol",null,s("li",null,"Open this page in Chrome."),s("li",null,"Click the install icon at the right end of the address bar, or open the \u22EE menu \u2192 \u201CCast, save, and share\u201D \u2192 \u201CInstall page as app\u201D."),s("li",null,"Code Quest opens in its own window."))),s("div",{class:"card-panel small"},"Your progress is saved on each device. To move it, use Download backup in the Parent corner, then Import on the other device."),s("p",{class:"small muted",style:"text-align:center"},"Fan art inspired by The Legend of Zelda: Ocarina of Time. Not affiliated with or endorsed by Nintendo.")))}_e();Fe();rt();Pe();_e();Fe();Pe();var Xe="code",ot=()=>typeof window<"u"&&window.FamilyWallet||null,jo=()=>yt()==="original"?"grove":"hyrule";function qt(e){let t=typeof window<"u"&&window.HK_PACK||{};if(!e)return null;let o=String(e).toLowerCase(),a=null;for(let n of Object.keys(t)){let i=n.split("/").pop().replace(/\.(webp|png|jpg)$/,"");(i===o||i.startsWith(o+"_"))&&(!a||i.length<a[1])&&(a=[n,i.length])}return a?t[a[0]]:null}var yi={"maker.heroes_goron":{step:"hero",id:"goron",label:"Goron",image:"darunia_bust",as:"link"},"maker.enemies_forest":{step:"challenge",id:"deku",label:"Deku critters",image:"deku_tree_face",as:"octorok"},"maker.world_lake":{step:"world",id:"lake",label:"Lake Hylia",image:"lake_hylia_16x9",fallback:"water_temple_16x9",as:"water"},"maker.world_fire":{step:"world",id:"volcano",label:"Fire Temple deep",image:"fire_temple_16x9",as:"fire"},"maker.boss_dodongo":{step:"challenge",id:"dodongo",label:"King Dodongo",image:"boss_king_dodongo_battle",as:"gohma"},"maker.boss_volvagia":{step:"challenge",id:"volvagia",label:"Volvagia",image:"boss_volvagia_battle",as:"ganondorf"}};function yl(e){let t=ot();try{return!!(t&&t.owns(e))}catch{return!1}}function _s(e){return Object.entries(yi).filter(([t,o])=>o.step===e&&yl(t)).map(([t,o])=>({pack:t,...o,url:qt(o.image)||o.fallback&&qt(o.fallback)}))}function Ga(e){let t={},o=e&&e.swaps||{};for(let[a,n]of Object.entries(o)){let i=qt(n);i&&(t[a]=i)}return t}var gl=!1;function wl(e){let t=ot();if(!(!t||gl)){gl=!0;try{let o=V(),a=JSON.parse(localStorage.getItem("codeQuest.secrets.v1")||"null")||{},n=(o.bought||[]).map((i,r)=>bl(i)).filter(Boolean);((o.rupees|0)>0||(a.tokens|0)>0||n.length)&&t.migrateApp(Xe,{rupees:o.rupees|0,tokens:a.tokens|0,owned:n})}catch{}try{t.registerItems(Eu())}catch{}try{t.startTracker(Xe,{isLearning:()=>{let o=document.querySelector("[data-kid]");return!!o&&/^(make|learn|robot)/.test(o.dataset.kid)&&!document.hidden}})}catch{}ws((o,a)=>{let n=ot();if(n)try{o==="finished"?a.kind==="boss"?n.beatBoss(Xe,"boss:"+a.id):n.finishUnit(Xe,a.kind+":"+a.id):o==="comeback"?n.comeback(Xe,a.why||"comeback"):o==="secret"?n.secret(Xe,"secret:"+a.id):o==="answer"&&n.answer(Xe,!!a.correct,a.lessonId||"code")}catch{}});try{t.onChange(()=>Lu())}catch{}}}var wi=mi.map(([e,t,o])=>[e,t,o]),bl=e=>{let t=wi.findIndex(([o])=>o===e);return t>=0?"code.shop_"+t:null};function Eu(){return wi.map(([e,t],o)=>({id:"code.shop_"+o,app:Xe,cat:"legacy",slot:"code.questlog_"+o,price:t,emoji:"\u{1F4DC}",image:null,name:{hyrule:e+" song",grove:e+" song",classic:e+" song"}}))}async function Lu(){if(!ot())return;let t=V(),o=new Set(t.bought||[]),a=!1;for(let[n,,i]of wi){let r=bl(n);if(yl(r)&&!o.has(n)){o.add(n),a=!0;let c="quest:"+(t.myGameId||"shop"),d=await U.get("kv",c)||{k:c,v:[]};d.v.push({t:i,done:!1,from:"shop"}),await U.put("kv",d)}}a&&(t.bought=[...o],me(t))}function Mu(){return new Promise(e=>{if(!Os()){pe("A grown-up must set a PIN in the grown-up corner first."),e(!1);return}let t=s("input",{class:"inp pin kid-input",type:"password",inputmode:"numeric",maxlength:4,placeholder:"\u2022\u2022\u2022\u2022","aria-label":"Grown-up PIN"}),o=s("p",{class:"kid-say small-msg"},"Grown-up PIN"),a=!1,n=r=>{a||(a=!0,e(r))},i=Me({title:"Grown-up check",cls:"kid-modal pin-modal",body:s("div",{"data-kid":"pin"},o,t),onClose:()=>n(!1),actions:[{label:"Approve",primary:!0,onClick:()=>(qs(t.value.trim()).then(r=>{r?(n(!0),i()):(o.textContent="That PIN is not right.",t.value="",t.focus())}),!1)},{label:"Cancel",onClick:()=>n(!1)}]})})}function Fs(e){let t=()=>window.matchMedia("(max-width: 760px)").matches?16:20,o=()=>{let i=t();e.querySelectorAll(".fw-root *").forEach(r=>{if(r.closest("svg"))return;let c=getComputedStyle(r);if(parseFloat(c.fontSize)<i&&(r.style.fontSize=i+"px"),/^(BUTTON|A|INPUT|SELECT)$/.test(r.tagName)){let d=r.getBoundingClientRect();d.height&&d.height<48&&(r.style.minHeight="48px"),d.width&&d.width<48&&(r.style.minWidth="48px")}})},a=0,n=new MutationObserver(()=>{cancelAnimationFrame(a),a=requestAnimationFrame(o)});return n.observe(e,{subtree:!0,childList:!0}),requestAnimationFrame(o),()=>n.disconnect()}function kl(e,t,o){let a=ot(),n=s("div",{class:"fw-host"});if(W(e).append(be({name:"wallet",nav:t,back:()=>t("#/home"),title:"Treasure Wallet",wide:!0,tokens:!1,body:[n]})),!a){n.append(s("p",{class:"kid-say"},"The wallet is resting. Try again soon."));return}let i=a.mountWallet(n,{app:Xe,skin:jo(),imageFor:qt,pinCheck:Mu,renderSecrets:o,onOpenMarket:()=>t("#/market")}),r=Fs(n);t.onLeave=()=>{r();try{i.destroy()}catch{}}}function vl(e,t){let o=ot(),a=s("div",{class:"fw-host"});if(W(e).append(be({name:"market",nav:t,back:()=>t("#/wallet"),title:"Hyrule Market",wide:!0,tokens:!1,body:[a]})),!o){a.append(s("p",{class:"kid-say"},"The market is closed right now."));return}let n=o.mountMarket(a,{app:Xe,skin:jo(),imageFor:qt}),i=Fs(a);t.onLeave=()=>{i();try{n.destroy()}catch{}}}function xl(e){let t=ot(),o=s("div",{class:"kid-tokens fw-counter",role:"button","aria-label":"Treasure Wallet"});if(!t)return o;try{t.mountCounter(o,{app:Xe,skin:jo(),onOpen:()=>e("#/wallet")}),Fs(o)}catch{}return o}function Sl(e){let t=ot(),o=s("div",{class:"fw-goal-host kid-status"});if(!t)return o;try{t.mountGoal(o,{app:Xe,skin:jo(),imageFor:qt,onOpen:()=>e("#/market")}),Fs(o)}catch{}return o}function Al(e){let t=ot();if(!t){e.append(s("p",null,"The Family Wallet did not load."));return}try{t.mountParent(e,{app:Xe,skin:jo()})}catch(o){e.append(s("p",null,"The Family Wallet could not open: "+o.message))}}function Tl(e,t){let o=ot();if(!o)return()=>{};try{return o.applyEquipped({setBackground:a=>{let n=document.getElementById("app"),i=a&&qt(a.image);n&&(n.style.backgroundImage=i?'linear-gradient(rgba(255,255,255,.35), rgba(255,255,255,.55)), url("'+i+'")':"")},setBuddy:a=>{let n=e.querySelector(".home-buddy");if(!n)return;W(n);let i=a&&(qt(a.portrait)||qt(a.image));i?n.append(s("img",{src:i,alt:""})):a&&a.emoji&&n.append(s("span",{class:"emo"},a.emoji))},setNaviColor:a=>{document.documentElement.style.setProperty("--navi-hue",a&&a.hue!=null?a.hue+"deg":"0deg")},setMusic:a=>{a&&a.track&&t&&t(a.track)},setTitle:a=>{let n=e.querySelector(".home-title");n&&(n.textContent=a?"\u{1F3F7}\uFE0F "+(ot().itemName?ot().itemName(a,jo()):a.name&&a.name.hyrule||""):"")}})||(()=>{})}catch{return()=>{}}}var vi=[{id:"collect",label:"Collect rupees",art:"item.rupee",bg:"bg.hub"},{id:"lava",label:"Jump over lava",art:"char.linkFull",bg:"unitbg.fire"},{id:"maze",label:"Escape the maze",art:"item.key",emoji:"\u{1F5DD}\uFE0F",bg:"unitbg.shadow"},{id:"boss",label:"Fight a boss",art:"boss.ganondorf",bg:"unitbg.tower"},{id:"space",label:"Space shooter",art:"char.navi",bg:"night"},{id:"catch",label:"Catch falling hearts",art:"item.heartContainer",bg:"sky"}],St={link:{label:"Link",art:"char.linkFull"},navi:{label:"Navi",art:"char.navi"},saria:{label:"Saria",art:"char.saria"},zelda:{label:"Zelda",art:"char.zelda"},cucco:{label:"Cucco",emoji:"\u{1F414}"},darklink:{label:"Dark Link",art:"boss.darkLink"}},bi={collect10:{label:"Collect 10 rupees",art:"item.rupee",value:{id:"collect",count:10,item:"rupee"}},keys3:{label:"Find 3 keys",emoji:"\u{1F5DD}\uFE0F",value:{id:"collect",count:3,item:"key"}},reach:{label:"Reach the door",emoji:"\u{1F6AA}",value:{id:"reach",count:1,item:"door"}},survive:{label:"Survive 30 seconds",emoji:"\u23F3",value:{id:"survive",count:30,item:"second"}},boss:{label:"Beat the boss",art:"boss.ganondorf",value:{id:"boss",count:5,item:"hit"}},catch15:{label:"Catch 15 hearts",art:"item.heartContainer",value:{id:"catch",count:15,item:"heart"}},catchRupees:{label:"Catch 10 rupees",art:"item.rupee",value:{id:"catch",count:10,item:"rupee"}},defeat:{label:"Defeat 15 baddies",emoji:"\u2728",value:{id:"score",count:15,item:"baddie"}}},Ot={keese:{label:"Keese bats",emoji:"\u{1F987}",value:{id:"keese",count:3}},octorok:{label:"Octoroks",emoji:"\u{1F419}",value:{id:"octorok",count:3}},skulltula:{label:"Skulltulas",emoji:"\u{1F577}\uFE0F",value:{id:"skulltula",count:3}},tektite:{label:"Hopping Tektites",emoji:"\u{1F997}",value:{id:"tektite",count:3}},fireballs:{label:"Fireballs",emoji:"\u{1F525}",value:{id:"fireballs",count:4}},lava:{label:"Lava pits",emoji:"\u{1F30B}",value:{id:"lava",count:3}},ganondorf:{label:"Ganondorf",art:"boss.ganondorf",value:{id:"ganondorf",count:1}},gohma:{label:"Queen Gohma",art:"boss.gohma",value:{id:"gohma",count:1}},darklink:{label:"Dark Link",art:"boss.darkLink",value:{id:"darklink",count:1}}},ki={hearts3:{label:"3 hearts",emoji:"\u2764\uFE0F\u2764\uFE0F\u2764\uFE0F",value:{id:"hearts",hearts:3}},hearts5:{label:"5 hearts",emoji:"\u2764\uFE0F\xD75",value:{id:"hearts",hearts:5}},time60:{label:"60 seconds",emoji:"\u23F1\uFE0F",value:{id:"time",seconds:60}},onehit:{label:"One hit",emoji:"\u{1F4A5}",value:{id:"onehit",hearts:1}}},Ll={arrows:{label:"Arrow keys",emoji:"\u2B05\uFE0F\u27A1\uFE0F"},jump:{label:"Arrows + space to jump",emoji:"\u2B06\uFE0F"},mouse:{label:"Mouse or finger",emoji:"\u{1F5B1}\uFE0F"},shoot:{label:"Arrows + space to zap",emoji:"\u2728"}},ze={forest:{label:"Kokiri Forest",art:"bg.hub",music:"field"},temple:{label:"Forest Temple",art:"unitbg.forest",music:"temple"},fire:{label:"Fire Temple",art:"unitbg.fire",music:"boss"},water:{label:"Water Temple",art:"unitbg.water",music:"calm"},night:{label:"Starry night",css:"radial-gradient(circle at 70% 25%, #fff6c2 0 6%, transparent 7%), radial-gradient(#2b3a8a, #0b1030)",music:"calm"},sky:{label:"Blue sky",css:"linear-gradient(#8fd3ff, #d7f1ff 70%, #9be28f 71%)",music:"field"}},Hs={score:{label:"Score",emoji:"\u{1F3C6}"},powerup:{label:"Speed fairy",emoji:"\u{1F9DA}"},levels:{label:"2 levels",emoji:"2\uFE0F\u20E3"},timer:{label:"Timer",emoji:"\u23F1\uFE0F"},sparkles:{label:"Extra sparkles",emoji:"\u2728"}},Fa={collect:{hero:["link","saria","zelda","cucco","navi"],goal:["collect10","keys3","reach","survive"],challenge:["keese","octorok","skulltula","fireballs"],lose:["hearts3","time60","hearts5","onehit"],controls:["arrows","mouse"],world:["forest","temple","water","sky"],extras:["score"]},lava:{hero:["link","saria","zelda","cucco"],goal:["reach","collect10"],challenge:["lava","tektite","keese","fireballs"],lose:["hearts3","onehit","time60"],controls:["jump"],world:["fire","forest","sky","night"],extras:[]},maze:{hero:["link","navi","saria","zelda"],goal:["reach","keys3"],challenge:["keese","skulltula","octorok"],lose:["time60","hearts3","hearts5"],controls:["arrows","mouse"],world:["temple","water","night"],extras:[]},boss:{hero:["link","zelda","saria","darklink"],goal:["boss"],challenge:["ganondorf","gohma","darklink"],lose:["hearts5","hearts3"],controls:["shoot","mouse"],world:["temple","fire","night"],extras:["powerup"]},space:{hero:["navi","link","zelda","cucco"],goal:["defeat","boss","survive"],challenge:["keese","octorok","fireballs","ganondorf"],lose:["hearts3","onehit","hearts5"],controls:["shoot","mouse"],world:["night","sky"],extras:["score"]},catch:{hero:["link","cucco","saria","navi"],goal:["catch15","catchRupees","survive"],challenge:["fireballs","keese"],lose:["hearts3","onehit","hearts5"],controls:["arrows","mouse"],world:["sky","forest","night"],extras:["score"]}},Ha=[{key:"hero",stage:"imagine",q:"Who is the hero?",say:"Imagine it first: every game needs a hero.",table:St},{key:"world",stage:"imagine",q:"Where does it happen?",say:"Imagine the place: the world sets the mood.",table:ze},{key:"goal",stage:"plan",q:"How do you win?",say:"Plan the rules: a goal says how to win.",table:bi},{key:"challenge",stage:"plan",q:"What makes it hard?",say:"Plan a challenge: hard parts make games fun.",table:Ot},{key:"lose",stage:"plan",q:"How can you lose?",say:"Plan for losing: it makes winning exciting.",table:ki},{key:"controls",stage:"plan",q:"How does the hero move?",say:"Plan the controls: keys tell the hero what to do.",table:Ll},{key:"extras",stage:"plan",q:"Pick up to 2 extras.",say:"Plan extras last, after the basics work.",table:Hs,multi:2}];function Ml(e){let t=String(e||"").toLowerCase();return/shoot|space|laser|zap|star ?ship|rocket/.test(t)?"space":/maze|escape|labyrinth|exit/.test(t)?"maze":/boss|fight|ganon|battle|dragon/.test(t)?"boss":/catch|fall|drop|basket/.test(t)?"catch":/jump|lava|platform|run|climb/.test(t)?"lava":"collect"}function Cl(e,t,o){let a=String(e||"").toLowerCase(),n={hero:{link:/link/,navi:/navi|fairy/,saria:/saria/,zelda:/zelda|princess/,cucco:/cucco|chicken|hen/,darklink:/dark link|shadow/},challenge:{keese:/bat|keese/,octorok:/octo/,skulltula:/spider|skull/,tektite:/tektite|bug|hop/,fireballs:/fire ?ball|fire/,lava:/lava/,ganondorf:/ganon/,gohma:/gohma/,darklink:/dark link/},world:{forest:/forest|tree|kokiri/,temple:/temple|dungeon/,fire:/fire|volcano|lava/,water:/water|sea|lake|ocean/,night:/night|space|star|moon/,sky:/sky|cloud/}}[t];return n&&o.find(i=>n[i]&&n[i].test(a))||null}function ja(e,t){let o=Fa[e]||Fa.collect,a={v:1,idea:t||(vi.find(n=>n.id===e)||{}).label||"",ideaCard:e||"collect",picks:{},own:{},extras:[],speed:1,title:"",checks:null,lines:{}};for(let n of Ha){let i=o[n.key];if(n.multi){a.picks.extras=i.slice(0,n.multi);continue}a.picks[n.key]=Cl(t,n.key,i)||Cl(t,n.key,Object.keys(n.table))||i[0]}return za(a)}var _a=e=>typeof e=="string"&&e.startsWith("pack:")?Object.values(yi).find(t=>"pack:"+t.id===e):null;function za(e){let t=e.picks;e.swaps={},e.packNames={};for(let u of["hero","challenge","world"]){let p=_a(t[u]);p&&(u==="hero"&&(e.swaps[p.as]=p.image,e.packNames.hero=p.label),u==="challenge"&&(e.swaps[p.as]=p.image,e.packNames.challenge=p.label),u==="world"&&(e.packNames.world=p.label),u==="world"&&(e.swaps["bg."+p.as]=p.image))}let o=_a(t.hero),a=o?{id:o.as,name:o.label,own:""}:St[t.hero]?{id:t.hero,name:St[t.hero].label,own:e.own.hero||""}:{id:"link",name:e.own.hero||"Link",own:e.own.hero||""};e.own.hero&&t.hero==="own"&&(a.name=e.own.hero.replace(/^(a|an|the)\s+/i,"").slice(0,20));let n=bi[t.goal]?{...bi[t.goal].value}:{id:"collect",count:10,item:"rupee"},i=_a(t.challenge),r=i?{...Ot[i.as].value}:Ot[t.challenge]?{...Ot[t.challenge].value}:{id:"keese",count:3},c=ki[t.lose]?{...ki[t.lose].value}:{id:"hearts",hearts:3},d=Ll[t.controls]?t.controls:"arrows",l=_a(t.world),h=l?{id:l.as,music:ze[l.as].music}:ze[t.world]?{id:t.world,music:ze[t.world].music}:{id:"forest",music:"field"};return e.hero=a,e.goal=n,e.challenge=r,e.lose=c,e.controls=d,e.world=h,e.extras=(t.extras||[]).filter(u=>Hs[u]).slice(0,2),e}function Il(e,t){let o=e==="extras"?null:t.picks[e],a=_a(o);if(a)return a.label;if(o==="own")return t.own[e]||"My own";let n=Ha.find(i=>i.key===e);return e==="extras"?t.extras.length?t.extras.map(i=>Hs[i].label).join(" + "):"No extras":n&&n.table[o]?n.table[o].label:""}var El=(e,t)=>e+" "+t+(e===1?"":"s");function xi(e){let t=e.hero.name,o=Ot[e.challenge&&e.challenge.id]||Ot[e.picks.challenge],a=e.picks.challenge==="own"&&e.own.challenge||e.packNames&&e.packNames.challenge||(o?o.label:"baddies"),n=e.own.goal||{collect:"Collect "+El(e.goal.count,e.goal.item)+" to win.",reach:"Reach the door at the end to win.",survive:"Survive "+e.goal.count+" seconds to win.",boss:"Hit the boss "+e.goal.count+" times to win.",catch:"Catch "+El(e.goal.count,e.goal.item)+" to win.",score:"Defeat "+e.goal.count+" baddies to win."}[e.goal.id],i=e.own.lose||(e.lose.id==="time"?"I lose if "+e.lose.seconds+" seconds run out.":e.lose.id==="onehit"?"One hit and I lose.":"I have "+e.lose.hearts+" hearts. A hit takes one."),r={arrows:"Arrow keys move "+t+".",jump:"Arrows move, space makes "+t+" jump.",mouse:t+" follows my mouse or finger.",shoot:"Arrows move, space zaps."}[e.controls],c=ze[e.world.id],d=e.own.extras||(e.extras.length?"Add "+e.extras.map(u=>Hs[u].label.toLowerCase()).join(" and ")+".":"No extras."),l=(e.checks||[]).map(u=>u.text).join(", ");return[["hero","Hero","I play as "+t+".","Who you play. The AI needs to know who moves."],["goal","Goal",n,"How to win. Without a goal, it\u2019s just wandering."],["challenge","Challenge",o&&/ganondorf|gohma|darklink/.test(e.challenge.id)?a+" is the boss.":(e.challenge.count?e.challenge.count+" ":"")+a+" get in my way.","What makes it hard. That\u2019s what makes it fun."],["lose","Lose",i,"How you can lose. It makes winning exciting."],["controls","Controls",r,"Which keys or taps do what."],["world","World","It happens in "+(e.packNames&&e.packNames.world||(c?c.label:"Kokiri Forest"))+", with "+({field:"happy",temple:"mysterious",boss:"epic",calm:"calm"}[e.world.music]||"happy")+" music.","The place and the music set the mood."],["extras","Extras",d,"Fun extras, if any."],["test","Test",l?"Done when: "+l+".":"Done when it works.","How we check it works. Done means testable!"]].map(([u,p,A,I])=>({key:u,label:p,text:e.lines[u]||A,why:I}))}function zo(e){return xi(e).map(t=>t.label+": "+t.text).join(`
`)}function ql(e){let t=te(),o=s("div",{class:"kid-settings","data-kid":"settings"},s("label",{class:"kid-switch"},s("span",null,"\u{1F50A} Sound and music"),s("input",{type:"checkbox",checked:t.sound||t.music,onChange:a=>{let n=te();n.sound=n.music=a.target.checked,ye(n),co(n),n.music&&Ae("hub")}})),yo()?null:Ce(Object.values(Gt).map(a=>({id:a.id,label:a.id==="hyrule"?"Hyrule look":"Starlit Grove look",emoji:a.id==="hyrule"?"\u{1F5E1}\uFE0F":"\u2728"})),yt(),a=>{let n=te();n.skin=a,ye(n),gt(a)},{label:"Look",cls:"look2"}),M("\u{1F512} For grown-ups",()=>{let a=document.querySelector(".modal-back");a&&a.remove(),e("#/parent")},"kid-btn"));Me({title:"Settings",body:o,cls:"kid-modal",actions:[{label:"Done",primary:!0,onClick:()=>{e(location.hash,!0)}}]})}var Iu=e=>({v:1,idea:String(e.idea||"").slice(0,80),ideaCard:e.ideaCard,hero:e.hero,goal:e.goal,challenge:e.challenge,lose:e.lose,controls:e.controls,world:e.world,extras:e.extras,speed:e.speed,enemySpeed:e.enemySpeed,title:e.title});function Ol(e,t,o){(o?ul(Iu(o)):Na(t)).then(a=>{let n="";if(a.length<=2200)try{let r=Ns(0,"L");r.addData(a),r.make(),n=r.createSvgTag({cellSize:3,margin:2})}catch{n=""}ee("sendToPhone",{projectId:e.id,qr:!!n,chars:a.length});let i=String(e.name||"my-game").replace(/[^\w-]+/g,"-").toLowerCase()+".html";Me({title:"Play on your phone",cls:"kid-modal",body:s("div",{class:"send-phone","data-kid":"phone"},n?s("div",null,s("div",{class:"qr",html:n}),s("p",{class:"kid-say"},"Point the phone camera here.")):s("div",null,s("p",{class:"kid-say"},"Too big for a code. Download it, then AirDrop it."),M("\u2B07 Download",()=>st(i,Ht(t,e.name),"text/html"),"kid-btn"))),actions:[{label:"Done",primary:!0}]})})}function Dl(e,t){let o=s("input",{class:"inp big kid-input",placeholder:"Your hero nickname",maxlength:16,autocomplete:"off","aria-label":"Nickname"}),a=()=>{let n=o.value.trim().replace(/[<>]/g,"").slice(0,16);if(!n){o.focus();return}let i=te();i.nickname=n,ye(i);let r=V();r.started=Date.now(),me(r),F("fairy"),t("#/home")};o.addEventListener("keydown",n=>{n.key==="Enter"&&a()}),W(e).append(be({name:"welcome",nav:t,gear:!1,q:"What should I call you?",say:"Hey, I\u2019m Navi!",body:[s("h2",{class:"logo kid-logo"},"Code Quest"),s("img",{class:"kid-hero",src:X("char.link"),alt:""}),o,s("div",{class:"kid-row"},ie("Start my quest \u25B6",a,"primary huge"))]})),setTimeout(()=>o.focus(),50)}function qu(e){let t=e.design||{},o=ze[t.world&&t.world.id||t.picks&&t.picks.world]||ze.forest,a=St[t.hero&&t.hero.id||"link"]||St.link,n=s("span",{class:"thumb"});if(o.art){let i=X(o.art);i&&(n.style.backgroundImage='url("'+i+'")')}else o.css&&(n.style.background=o.css);return n.appendChild(wo({art:a.art,emoji:a.emoji},"thumb-hero")),s("span",{class:"thumb-wrap"},n,s("span",{class:"thumb-name"},e.name))}async function Si(e,t){Ae("hub");let o=te(),a=location.hash||"#/home",n=(await U.all("projects")).filter(c=>c.v2).sort((c,d)=>d.updatedAt-c.updatedAt);if((location.hash||"#/home")!==a)return;let i=s("div",{class:"shelf",role:"group","aria-label":"My games"},n.length?n.slice(0,8).map(c=>M(qu(c),()=>t("#/game/"+c.id),"shelf-item",{title:c.name})):s("div",{class:"shelf-empty"},"\u{1F3AE}  Your games will live here."),Wa("shelf_chest",s("img",{src:X("item.chest"),alt:""}),"shelf-secret"));W(e).append(be({name:"home",nav:t,say:"Hi, "+(o.nickname||"hero")+"! What shall we do?",title:"Code Quest",body:[s("div",{class:"kid-home"},Sl(t),s("div",{class:"home-hero-row"},s("img",{class:"home-hero2",src:X("char.link"),alt:""}),s("span",{class:"home-buddy"})),s("p",{class:"home-title"}),ie("\u{1F3AE}  Make a game",()=>t("#/make/new"),"primary mega make-btn"),s("div",{class:"home-pair"},ie("\u2728  Learn the magic",()=>t("#/learn"),"learn-btn"),ie("\u{1F916}  Robot Lab",()=>t("#/robot"),"robot-btn")),s("div",{class:"shelf-wrap"},s("h2",{class:"shelf-title"},"My games"),i))]})),Pa(e.querySelector('[data-kid="home"] .kid-navi img'),"navi_tap",3);let r=Tl(e,Ae);t.onLeave=()=>{try{r()}catch{}let c=document.getElementById("app");c&&(c.style.backgroundImage="")},vo()}_e();Fe();rt();Pe();function Ql(e,t){let o=Object.assign({},e,{hero:t.hero,goal:t.goal,challenge:t.challenge,lose:t.lose,controls:t.controls,world:t.world,extras:t.extras,speed:t.speed,enemySpeed:t.enemySpeed,title:t.title||e.title});return o.picks=Object.assign({},e.picks,{world:t.world.id,controls:t.controls,extras:t.extras.slice()}),St[t.hero.id]&&e.picks.hero!=="own"&&(o.picks.hero=t.hero.id),Ot[t.challenge.id]&&(o.picks.challenge=t.challenge.id),o}var Ai=["Reading your song, line by line\u2026","Putting your hero into the world\u2026","Adding the rules: the goal and the challenge\u2026","Connecting the controls to the hero\u2026","Counting hearts and setting the timer\u2026","Testing every success check\u2026","Fixing anything that did not pass\u2026","Polishing: sounds, sparkles and music\u2026"],Ou='<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><ellipse cx="20" cy="23" rx="12" ry="13" fill="#9b6a3a" stroke="#5c3a1a" stroke-width="2"/><path d="M12 16 Q20 8 28 16" fill="#c08a52" stroke="#5c3a1a" stroke-width="2"/><ellipse cx="16" cy="20" rx="3" ry="4" fill="#d9a46a" opacity=".7"/></svg>',Ti="draft.v2",Du=/\b(better|cool|cooler|awesome|nice|good|stuff|something|things?|fix it|make it work|whatever|amazing|fun|funner|epic|more fun)\b/i;function Qu(e){let t=String(e||"").trim().split(/\s+/).filter(Boolean);return!t.length||Du.test(e)&&!/\d/.test(e)&&t.length<8?!0:t.length<2&&!/^(faster|slower|bigger|smaller|harder|easier|night|timer|score|hearts?|sparkles|levels?|music)$/i.test(t[0])}var Wu=e=>new Promise(t=>setTimeout(t,e));function Pu(){return nt.get(Ti,null)}function So(e){nt.set(Ti,e)}function Wl(e,t){let o=[];Ha.forEach((r,c)=>{if(c>=t)return;let d=r.table,l=e.picks[r.key],h=r.key==="extras"?{emoji:e.extras.length?e.extras.map(u=>d[u].emoji).join(""):"\u2014"}:d[l]||{emoji:"\u270D\uFE0F"};o.push(s("div",{class:"gc-row"},wo({art:h.art,emoji:h.emoji,css:h.css},"gc-pic"),s("span",null,Il(r.key,e))))});let a=ze[e.picks.world],n=s("div",{class:"gc-head"},s("b",null,e.title||Ft(e))),i=s("div",{class:"game-card","aria-label":"Your game so far"},n,o.length?o:s("div",{class:"gc-empty"},"\u{1F3AE}"));if(a&&t>1){let r=a.art?X(a.art):"";r&&(i.style.backgroundImage='linear-gradient(rgba(255,250,235,.88), rgba(255,250,235,.95)), url("'+r+'")')}return i}async function Pl(e,t,o=[]){let a=Pu();if((o[0]==="new"||!a)&&(a={step:0,design:null}),o[0]==="remix"&&o[1]){let y=await U.get("projects",o[1]);y&&y.design&&(a={step:9,design:JSON.parse(JSON.stringify(y.design)),remixOf:y.id})}if(o[0]==="lesson"&&(a={step:0,design:null,fromLesson:10}),o[0]==="improve"&&o[1]){let y=await U.get("projects",o[1]),{versions:C}=await Promise.resolve().then(()=>(Pe(),is)),T=y?await C(o[1]):[];if(y&&y.design&&T.length){let D=T[T.length-1].code;a={step:11,design:JSON.parse(JSON.stringify(y.design)),code:D,source:y.source||"practice",savedId:y.id,history:[{code:D,design:JSON.parse(JSON.stringify(y.design))}]}}}if(o.length){So(a);try{history.replaceState(null,"","#/make")}catch{}}let n=null,i=y=>{a.step=y,So(a),r(),window.scrollTo(0,0)};t.onLeave=()=>{n&&n.destroy()},Ae("hub");function r(){n&&(n.destroy(),n=null);let y=a.design,C=a.step;if(C===0||!y)return c();if(C>=1&&C<=7)return d(C);if(C===8)return l();if(C===9)return h();if(C===10)return u();if(C===11)return p();if(C===12)return v()}function c(){let y=s("textarea",{class:"kid-input idea-box",rows:2,maxlength:200,placeholder:"I want a game where\u2026  (press \u{1F3A4} or Fn twice to talk)","aria-label":"Your game idea"});a.design&&a.design.idea&&!a.design.ideaCard&&(y.value=a.design.idea);let C=ie("Next \u2192",()=>{let O=Je(y.value.trim()).text;if(!O){y.focus();return}a.design=ja(Ml(O),O),ee("v2idea",{text:O,card:a.design.ideaCard}),i(1)},"primary"),T=Ce(vi.map(O=>({id:O.id,label:O.label,art:O.art,emoji:O.emoji,bgArt:/^(bg|unitbg)\./.test(O.bg)?O.bg:null,css:ze[O.bg]?ze[O.bg].css:null})),null,O=>{a.design=ja(O,""),ee("v2idea",{card:O}),i(1)},{label:"Game ideas",cls:"ideas"}),D=Wa("deku_nut",s("span",{html:Ou}),"deku");W(e).append(be({name:"make-idea",nav:t,ring:"ask",back:()=>t("#/home"),q:"What game do you want to make?",say:"Engineers begin by asking what to build.",body:[y,T,s("div",{class:"kid-row"},C),D]}))}function d(y){let C=a.design,T=Ha[y-1],O=(Fa[C.ideaCard]||Fa.collect)[T.key].slice();!T.multi&&T.table[C.picks[T.key]]&&!O.includes(C.picks[T.key])&&(O=[C.picks[T.key]].concat(O).slice(0,5));let f={hero:["link","zelda","saria","navi","cucco"],goal:["survive","collect10","reach","defeat"],challenge:["keese","octorok","skulltula","fireballs"],lose:["hearts3","hearts5","time60","onehit"],controls:["arrows","mouse","jump","shoot"],world:["forest","temple","fire","water","sky","night"]}[T.key]||[];for(let q of f){if(O.length>=3)break;O.includes(q)||O.push(q)}let g=O.concat(T.multi?Object.keys(T.table).filter(q=>!O.includes(q)):[]).slice(0,(T.multi,5)).map(q=>({id:q,label:T.table[q].label,art:T.table[q].art,emoji:T.table[q].emoji,bgArt:T.key==="world"&&T.table[q].art?T.table[q].art:null,css:T.table[q].css})).map(q=>T.key==="world"?{...q,art:null,emoji:q.css?q.id==="night"?"\u{1F319}":"\u2601\uFE0F":null,sub:"\u{1F3B5} "+({field:"happy",temple:"mysterious",boss:"epic",calm:"calm"}[T.table[q.id].music]||"happy")}:q);for(let q of _s(T.key))g.unshift(T.key==="world"?{id:"pack:"+q.id,label:q.label,bgArt:null,css:q.url?'center/cover url("'+q.url+'")':null,emoji:q.url?null:"\u{1F30A}",sub:"\u{1F6CD}\uFE0F yours"}:{id:"pack:"+q.id,label:q.label,src:q.url,emoji:"\u{1F6CD}\uFE0F",sub:"\u{1F6CD}\uFE0F yours"});g.length>(T.multi?5:6)&&g.splice((T.multi,5),g.length-(T.multi?5:6)),T.multi||g.push({id:"own",label:"My own",emoji:"\u270D\uFE0F"});let m=s("input",{class:"kid-input",maxlength:40,placeholder:"Type your own\u2026","aria-label":"My own",hidden:C.picks[T.key]!=="own",value:C.own[T.key]||""});m.addEventListener("input",()=>{C.own[T.key]=Je(m.value).text,za(C),x()});let b=s("div",{class:"kid-side"}),x=()=>{W(b),b.appendChild(Wl(C,y))},k=Ce(g,T.multi?C.picks.extras:C.picks[T.key],q=>{T.multi?C.picks.extras=q:C.picks[T.key]=q,m.hidden=q!=="own",q==="own"&&setTimeout(()=>m.focus(),30),za(C),So(a),x()},{multi:T.multi||0,label:T.q}),L=ie("Next \u2192",()=>{if(C.picks[T.key]==="own"&&!m.value.trim()){m.focus();return}za(C),i(y+1)},"primary");x(),W(e).append(be({name:"make-"+T.key,nav:t,back:()=>i(y-1),ring:T.stage,q:T.q,say:T.say,body:[k,m,s("div",{class:"kid-row"},L)],side:b}))}function l(){let y=a.design;y.checks||(y.checks=Lt(y).map(m=>({id:m.id,text:m.text,run:m.run})));let C=s("div",{class:"kid-side"},Wl(y,7)),T=s("div",{class:"check-list",role:"group","aria-label":"Success checks"}),D=()=>{W(T),y.checks.forEach((m,b)=>T.appendChild(s("div",{class:"check-item"},s("span",{class:"ci-box"},"\u2610"),s("span",{class:"ci-t"},m.text),y.checks.length>2?M("\u2715",()=>{y.checks.splice(b,1),So(a),D()},"ci-x",{"aria-label":"Remove "+m.text}):null)))};D();let O=s("input",{class:"kid-input",maxlength:50,placeholder:"Add a check\u2026","aria-label":"Add a check"}),f=ie("+ Add",()=>{let m=Je(O.value.trim()).text;if(!m){O.focus();return}if(y.checks.length>=6){pe("6 checks is plenty!");return}y.checks.push({id:"mine"+Date.now(),text:m.slice(0,50),custom:!0}),O.value="",So(a),D()},"small"),g=ie("Next \u2192",()=>i(9),"primary");W(e).append(be({name:"make-checks",nav:t,back:()=>i(7),ring:"plan",q:"How will we know it works?",say:"Plan your tests: done means you can test it.",body:[T,s("div",{class:"kid-row add-row"},O,f),s("div",{class:"kid-row"},g)],side:C}))}function h(){let y=a.design;y.checks||(y.checks=Lt(y).map(f=>({id:f.id,text:f.text,run:f.run})));let C=xi(y),T=s("div",{class:"line-editor",hidden:!0}),D=s("div",{class:"song",role:"group","aria-label":"Your song"},C.map(f=>M(s("span",{class:"song-in"},s("span",{class:"song-label l-"+f.key},f.label),s("span",{class:"song-text"},f.text)),()=>{W(T),T.hidden=!1;let g=s("input",{class:"kid-input",value:f.text,maxlength:140,"aria-label":"Edit the "+f.label+" line"});T.append(s("p",{class:"why-line"},"\u{1F9DA} "+f.why),s("div",{class:"kid-row"},g,ie("\u2714 Save",()=>{let m=Je(g.value.trim()).text;if(m&&m!==f.text){if(y.lines[f.key]=m,!Vt()){let b=vn(y,m);b&&(a.design=Ql(y,b.design),a.design.checks=Lt(a.design).map(x=>({id:x.id,text:x.text,run:x.run})).concat((y.checks||[]).filter(x=>x.custom)))}So(a)}r()},"small"))),setTimeout(()=>g.focus(),30)},"song-line"))),O=ie("Build my game \u2728"+(Vt()?"  \xB7 \u{1F3B5} "+Ro():""),()=>i(10),"primary huge");W(e).append(be({name:"make-song",nav:t,back:()=>i(8),ring:"create",q:"Here is your song for the AI.",say:"Great songs say who, goal, challenge, controls and test.",body:[D,T,s("div",{class:"kid-row"},O)],wide:!0}))}async function u(){let y=a.design,C=ze[y.world.id]||ze.forest,T=s("div",{class:"forge-stage"});if(C.art){let N=X(C.art);N&&(T.style.backgroundImage='url("'+N+'")')}else C.css&&(T.style.background=C.css);let D=St[y.hero.id]||St.link,O=Ot[y.challenge.id];T.append(wo({art:D.art,emoji:D.emoji},"forge-hero"),O?wo({art:O.art,emoji:O.emoji},"forge-foe"):null,s("div",{class:"sparks"},s("i"),s("i"),s("i"),s("i"),s("i")));let f=s("p",{class:"build-tip",role:"status"},Ai[0]),g=s("div",{class:"build-bar"},s("i"));W(e).append(be({name:"make-build",nav:t,gear:!1,ring:"create",q:"Forging your game!",say:"Create: the AI builds from your plan.",body:[s("div",{class:"forge"},T,s("div",{class:"anvil"},"\u{1F528}")),g,f]})),Pa(T,"forge_tap",3),F("song");let m=Date.now(),b=0,x=setInterval(()=>{b=(b+1)%Ai.length,f.textContent=Ai[b],g.firstChild.style.width=Math.min(95,12*(b+1))+"%"},1100),k=null,L="practice",q="";if(Vt()){try{let N=await Dn({design:y,song:zo(y)}),Q=await I(N.code,y.checks);Q.ok||(N=await Dn({design:y,song:zo(y),fix:{code:N.code,failures:Q.failures}}),Q=await I(N.code,y.checks)),Q.ok?(k=N.code,L="ai"):q="fallback"}catch{q="error"}if(!document.body.contains(e)||a.step!==10){clearInterval(x);return}}k||(k=po(y));let B=4400-(Date.now()-m);B>0&&await Wu(B),clearInterval(x),g.firstChild.style.width="100%",y.title||(y.title=Ft(y)),a.code=k,a.source=L,a.note=q,a.history=[{code:k,design:JSON.parse(JSON.stringify(y))}],ee("v2build",{source:L,genre:ho(y),note:q}),we("finished",{kind:"build",id:ho(y)}),F("chest"),i(11),setTimeout(()=>{Ee("first_game"),ci(ho(y)),a.remixOf&&Ee("remix"),y.extras.length&&(y.checks||[]).length>=4&&Ee("song_8")},700)}function p(){let y=a.design,C=s("div",{class:"play-box demo-box"}),T=s("div",{class:"check-list live",role:"group","aria-label":"Success checks"}),D=Kt()?Bo()?"Practice build. No AI songs left today.":navigator.onLine===!1?"Practice build. The AI needs the internet.":"Practice build. Add the AI key for brand-new games.":"Practice build. Add the AI key for brand-new games.",O=a.source==="ai"?"Test: watch the demo and check every box.":a.note==="fallback"?"The AI game had a bug. Here is a practice build.":a.note==="error"?"Practice build. The AI could not answer.":D,f=be({name:"make-demo",nav:t,back:()=>i(9),ring:"test",say:O,wide:!0,body:[s("h2",{class:"demo-title"},"\u{1F3AC} "+(y.title||Ft(y))+" \xB7 demo"),s("div",{class:"play-wrap"},C,T,s("div",{class:"kid-row play-btns"},ie("\u21BB Watch again",()=>n&&n.run(a.code,{game:!0,demo:!0,assets:Ga(y)})),ie("\u2728 Make it better",()=>S(),"primary mega-ish"),ie("\u{1F4BE} Save",w)))]});W(e).append(f),n=He(C,{onSave:()=>{},onLoad:async()=>null}),n.run(a.code,{game:!0,demo:!0,assets:Ga(y)}),A(T,y.checks,a.code)}async function A(y,C,T){let D=a.design||{},O=C.map(m=>({c:m,s:m.custom?"todo":"run"})),f=()=>{W(y),O.forEach(m=>y.appendChild(s("div",{class:"check-item "+m.s},s("span",{class:"ci-box"},m.s==="pass"||m.s==="ok"?"\u2714":m.s==="run"?"\u2026":m.s==="fail"?"\u2716":"\u2610"),s("span",{class:"ci-t"},m.c.text),m.s==="todo"?M("I saw it \u2714",()=>{m.s="ok",f()},"ci-ok"):null,m.s==="fail"?M("\u{1F527} Fix it",()=>S("Make this work: "+m.c.text),"ci-fix"):null)))};f();let g=m=>bt(T,{run:m,timeout:5e3,delay:600});a.failed=a.failed||[];for(let m of O)m.s!=="run"||!y.isConnected||(m.s=m.c.run?await g(m.c.run)||await g(m.c.run)?"pass":"fail":"todo",m.s==="fail"&&!a.failed.includes(m.c.text)&&a.failed.push(m.c.text),m.s==="pass"&&we("answer",{correct:!0,lessonId:"build:"+(D.title||"game")}),m.s==="pass"&&a.failed.includes(m.c.text)&&(a.failed=a.failed.filter(b=>b!==m.c.text),Ee("fix_check"),we("comeback",{why:"fixed"})),f());So(a)}async function I(y,C){let T=[];await bt(y,{run:"await wait(700); return !!window.quest;",noErrors:!0,timeout:5e3})||T.push("The game must start with no errors and set window.quest.");for(let O of C||[])O.run&&!await bt(y,{run:O.run,timeout:5e3,delay:600})&&!await bt(y,{run:O.run,timeout:5e3,delay:600})&&T.push(O.text);return{ok:T.length===0,failures:T}}function S(y){let C=a.design;n&&(n.destroy(),n=null);let T=s("input",{class:"kid-input",maxlength:100,placeholder:"e.g. make it night","aria-label":"What should change?",value:typeof y=="string"?y:""}),D=null,O=Ce(kn(C).map(b=>({id:b.id,label:b.label,emoji:"\u2728"})),null,b=>{D=b,T.value=""},{label:"Ideas",cls:"chips4"}),f=()=>e.querySelector(".kid-say"),g=async()=>{let b=Je(T.value.trim()).text;if(!b&&!D){T.focus();return}let x=b||(kn(C).find(B=>B.id===D)||{}).label||D,k=Vt()&&a.source==="ai",L=!!b&&Qu(b),q=()=>{f().textContent="Say exactly what to change, like \u201Cfaster\u201D.",F("fairy")};if(k&&L)return q();if(k){f().textContent="Playing your song\u2026";try{let B=await xs({code:a.code,prompt:x,isGame:!0});a.history.push({code:a.code,design:JSON.parse(JSON.stringify(C))}),a.history.length>10&&a.history.splice(0,a.history.length-10),a.code=B.code}catch(B){f().textContent=B.message.slice(0,60);return}}else{let B=vn(C,b||D);if(!B&&L)return q();if(!B){f().textContent="Try faster, more, a timer, hearts or a world.",F("soft");return}a.history.push({code:a.code,design:JSON.parse(JSON.stringify(C))}),a.history.length>10&&a.history.splice(0,a.history.length-10),a.design=Ql(C,B.design),a.design.checks=Lt(a.design).map(N=>({id:N.id,text:N.text,run:N.run})).concat((C.checks||[]).filter(N=>N.custom)),a.code=po(a.design),pe(B.said)}ee("v2change",{change:x,source:a.source}),li("changes"),F("ok"),i(11)},m=a.history&&a.history.length>1?ie("\u21B6 Undo",()=>{let b=a.history.pop();a.code=b.code,a.design=b.design,pe("Back to before!"),i(11),Ee("undo")}):null;W(e).append(be({name:"make-change",nav:t,back:()=>i(11),ring:"improve",q:"What one thing should change?",say:"Improve: change one thing, then test again.",body:[O,T,s("div",{class:"kid-row"},ie("Change it \u2728",g,"primary"),m)]}))}async function w(){let y=a.design,C=y.title||Ft(y),T=a.savedId;T?await Lo(T,{code:a.code,prompt:zo(y),reply:"Saved",source:a.source}):(T=await pt({name:C,kind:"game",code:a.code,prompt:zo(y)}),a.savedId=T);let D=await U.get("projects",T);D&&(Object.assign(D,{v2:!0,inGallery:!0,design:JSON.parse(JSON.stringify(y)),song:zo(y),source:a.source,name:C}),await U.put("projects",D));let O=V();O.gamesMade=(O.gamesMade||0)+1,me(O),ee("v2save",{id:T,name:C}),we("saved",{id:T}),i(12),U.all("projects").then(f=>Qa("saves",f.filter(g=>g.v2).length)).catch(()=>{})}function v(){let y=a.design,C=s("input",{class:"kid-input name-input",maxlength:32,value:y.title||Ft(y),"aria-label":"Game name"}),T=s("img",{class:"chest-big",src:X("item.chest"),alt:"Treasure chest"});setTimeout(()=>{T.src=X("item.chestOpen"),T.classList.add("open"),F("win")},600);let D=async()=>{let f=Je(C.value.trim()).text.replace(/[<>]/g,"").slice(0,32)||Ft(y);if(y.title=f,a.savedId){let g=await U.get("projects",a.savedId);g&&(g.name=f,g.design.title=f,await U.put("projects",g),we("saved",{id:g.id}))}};C.addEventListener("change",D);let O=ie("Done \u2714",async()=>{if(await D(),a.fromLesson===10){let f=V();f.learn=f.learn||{},f.learn[10]={at:Date.now()},me(f),Ee("lesson_10")}nt.del(Ti),t("#/home")},"primary");W(e).append(be({name:"make-celebrate",nav:t,ring:"done",q:"Name your game!",say:a.fromLesson===10?"Lesson 10 done: you made a real game!":"You made a real game!",body:[T,C,s("div",{class:"kid-row"},O)]})),vo()}r()}async function Bl(e,t,o){let a=location.hash,n=await U.get("projects",o);if(location.hash!==a)return;if(!n){t("#/home");return}let{versions:i}=await Promise.resolve().then(()=>(Pe(),is)),r=await i(o),c=r.length?r[r.length-1].code:"",d=s("div",{class:"play-box big demo-box"}),l=He(d,{});t.onLeave=()=>l.destroy(),W(e).append(be({name:"my-game",nav:t,back:()=>t("#/home"),title:n.name,wide:!0,body:[d,s("div",{class:"kid-row play-btns"},ie("\u25B6 Watch demo",()=>l.run(c,{game:!0,demo:!0,assets:Ga(n.design)})),n.design?ie("\u{1F6E0} Improve it",()=>t("#/make/improve/"+o),"primary"):null,n.design?ie("\u{1F3A8} Remix",()=>t("#/make/remix/"+o)):null,ie("\u{1F5D1}",async()=>{let{confirmDialog:h}=await Promise.resolve().then(()=>(_e(),zi));if(await h('Delete "'+n.name+'"?',"Delete")){let{deleteProject:u}=await Promise.resolve().then(()=>(Pe(),is));await u(o),we("deleted",{id:o}),t("#/home")}},"ghost",{"aria-label":"Delete"}))]})),setTimeout(()=>l.run(c,{game:!0,demo:!0,assets:Ga(n.design)}),50)}_e();Fe();rt();Pe();var Rl=["Predict","Run","Investigate","Modify","Make"],Ci=[{n:1,title:"Algorithms: exact steps",topic:"Algorithms and sequencing",warm:"Tell a grown-up 5 exact steps to make a sandwich.",predict:{q:"Where does Link stop?",code:["right 2","down 1"],options:["Beside the tree","Back at the start","2 right and 1 down"],answer:2,run:"Link went right 2, then down 1."},investigate:{q:"Which step moves Link down?",options:["right 2","down 1"],answer:1},q:"Tell Link the way to the chest.",say:"Robots do exactly what you say.",refl:["Robots need exact steps","Robots can guess","Robots are slow"]},{n:2,title:"Clear songs for the AI",topic:"Precise instructions (vibe coding)",warm:"Describe your shoes so a friend could draw them.",predict:{q:"What will the AI build from \u201CMake it cool\u201D?",code:["Make it cool."],options:["Exactly what you pictured","Its own guess"],answer:1,run:"The AI had to guess: a purple box!"},investigate:{q:"Which part tells the AI WHEN?",options:["A green button","that says Hi","when it is clicked"],answer:2},q:"Which song gets the right button?",say:"Clear songs get what you want.",refl:["Clear songs work better","Vague songs are better","Songs don\u2019t matter"]},{n:3,title:"Events: when this happens\u2026",topic:"Events",warm:"Play Simon Says: move only when you hear \u201CSimon says\u201D.",predict:{q:"What happens when the robot presses Enter?",code:["when Space is pressed:","  Link jumps"],options:["Link jumps","Nothing happens"],answer:1,run:"Nothing! Only Space starts the jump."},investigate:{q:"Which line is the event?",options:["when Space is pressed:","  Link jumps"],answer:0},q:"Which key should make Link jump?",say:"An event is something that happens.",refl:["A key press is an event","Events are colors","Events never happen"]},{n:4,title:"Debugging: one change + Undo",topic:"Debugging",warm:"Build a block tower, changing only one block at a time.",predict:{q:"Five changes broke it: what is the fastest fix?",code:["change 1 \u2714","change 2 \u2714","change 3 \u2716","change 4 ?","change 5 ?"],options:["Undo and try one at a time","Guess which one broke it"],answer:0,run:"Undo brings back the version that worked."},investigate:{q:"Which line has the mistake?",options:['button id = "hiButton"','find "hi-button"','say "Hi, hero!"'],answer:1},q:"Press Undo to fix it.",say:"Five changes at once broke it.",refl:["Change one thing at a time","Change everything at once","Never test"]},{n:5,title:"Variables: a box that remembers",topic:"Variables",warm:"Keep score of claps on paper: the paper is a variable!",predict:{q:"After 3 clicks, what is in the box?",code:["let rupees = 0","on click: rupees = rupees + 1"],options:["0","1","3"],answer:2,run:"Each click adds 1, so the box holds 3."},investigate:{q:"Which line changes the box?",options:["let rupees = 0","rupees = rupees + 1"],answer:1},q:"Click the rupee 5 times.",say:"A variable is a box that remembers.",refl:["A variable remembers a number","A variable is a color","A variable is a sound"]},{n:6,title:"Conditionals: if this, then that",topic:"Conditionals",warm:"If it rains, take an umbrella: say 3 more if-rules.",predict:{q:"What happens when Link touches a Keese?",code:["if Link touches a Keese:","  lose a heart"],options:["Link loses a heart","Link gets a rupee"],answer:0,run:"The rule said: lose a heart."},investigate:{q:"Which part is the condition?",options:["if Link touches a Keese","lose a heart"],answer:0},q:"If Link touches a Keese, then what?",say:"A rule says: if this, then that.",refl:["If this happens, do that","Rules are random","Games have no rules"]},{n:7,title:"Loops: repeat it",topic:"Loops",warm:"Clap 3 times, four rounds: that is a loop!",predict:{q:"How many Keese will fly?",code:["repeat 3 times:","  make a Keese"],options:["1","3","4"],answer:1,run:"The loop ran 3 times: 3 Keese."},investigate:{q:"Which part sets how many?",options:["repeat 3 times","make a Keese"],answer:0},q:"How many Keese should fly?",say:"A loop repeats the same steps.",refl:["A loop repeats steps","A loop stops everything","A loop is a color"]},{n:8,title:"Functions: spells you reuse",topic:"Functions",warm:"Name a dance move, then say the name and do it!",predict:{q:"How many stars appear?",code:["spell sparkle: make 5 stars","cast sparkle 3 times"],options:["5","8","15"],answer:2,run:"3 casts of 5 stars: 15 stars!"},investigate:{q:"Change the spell once: where does it change?",options:["Only the first cast","Every cast"],answer:1},q:"What should your sparkle spell make?",say:"A spell is a name for steps you reuse.",refl:["A spell saves writing it again","A spell is random","Spells only work once"]},{n:9,title:"Debugging: read the error",topic:"Debugging",warm:"Find 3 differences between two drawings with a grown-up.",predict:{q:"What does \u201Ckeeese is not defined\u201D mean?",code:["enemy = keeese"],options:["A name is misspelled","The music is too loud"],answer:0,run:"Keese has one extra e: a typo!"},investigate:{q:"Which line has the bug?",options:["hero = link","enemy = keeese","world = forest"],answer:1},q:"Which fix makes the game work?",say:"Read Dark Link\u2019s error first.",refl:["Read the error, fix one thing","Change everything","Give up"]},{n:10,title:"Decomposition: plan in parts",topic:"Decomposition",warm:"Plan a picnic: list 4 small jobs.",predict:{q:"What should you do first in a big game?",code:["Big game = hero + world + rules + tests"],options:["Break it into small parts","Build everything at once"],answer:0,run:"Engineers break big jobs into small parts."},investigate:{q:"Which is ONE small part?",options:["A hero that moves","A whole 10-level game"],answer:0},q:"Ready to plan your own game?",say:"Big games start with a plan.",refl:[]}],Bu=()=>V().learn||{};function _l(e,t){Ae("hub");let o=Bu(),a=Ci.find(c=>!o[c.n]),n=s("div",{class:"learn-bar","aria-label":Object.keys(o).length+" of 10 lessons done"},Ci.map(c=>s("span",{class:"ld"+(o[c.n]?" done":a&&a.n===c.n?" now":"")},String(c.n)))),i=a?ie("\u25B6  "+a.n+". "+a.title,()=>t("#/learn/"+a.n),"primary mega"):ie("\u{1F3AE}  Make a game",()=>t("#/make/new"),"primary mega"),r=V().ocarina?M("\u{1F3B5} Fairy Ocarina",()=>t("#/ocarina"),"kid-link"):null;W(e).append(be({name:"learn",nav:t,back:()=>t("#/home"),title:"Learn the magic",q:a?null:"You learned all the magic!",say:a?"Ten short lessons. One big idea each.":null,body:[n,a?s("p",{class:"topic-tag"},"\u{1F4A1} Big idea: "+a.topic):null,s("div",{class:"kid-row"},i),r,M("More lessons (classic)",()=>t("#/classic"),"kid-link")]}))}var Ru=`<!DOCTYPE html><html><head><title>Rupees</title><style>body{font-family:sans-serif;background:#e8f8e0;text-align:center;padding-top:24px;margin:0} button{font-size:80px;background:none;border:none;cursor:pointer} p{font-size:36px;color:#1f4a2e;font-weight:bold}</style></head><body>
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
<\/script></body></html>`,Nu=e=>`<!DOCTYPE html><html><head><title>Events</title></head><body><script>
// EVENT: when this key is pressed, Link jumps
const JUMP_KEY = '`+e+`';
const NAMES = { a: 'Space', up: 'Up arrow', start: 'Enter' };
const CODES = { a: 'Space', up: 'ArrowUp', start: 'Enter' };
const link = { x: 222, y: 222, w: 36, h: 44, vy: 0 };
let jumps = 0, pressed = '', k = 0;
// the robot hand presses a key every second
setInterval(function () { const name = ['a', 'up', 'start'][k++ % 3]; pressed = NAMES[name]; window.dispatchEvent(new KeyboardEvent('keydown', { code: CODES[name], key: CODES[name] === 'Space' ? ' ' : CODES[name] })); setTimeout(function () { window.dispatchEvent(new KeyboardEvent('keyup', { code: CODES[name] })); }, 120); }, 1000);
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
    Q.text('Robot pressed: ' + pressed, 14, 20, { size: 20 });
    Q.text('Jumps: ' + jumps, 14, 46, { size: 20 });
  }
});
<\/script></body></html>`,Gu=e=>`<!DOCTYPE html><html><head><title>Rules</title></head><body><script>
// THE RULE: what happens IF Link touches the Keese
const RULE = '`+e+`';
const link = { x: 120, y: 150, w: 30, h: 34 };
const keese = { x: 420, y: 60, w: 30, h: 24, gone: false };
let hearts = 3, rupees = 0, wait = 0;
Q.game({ w: 480, h: 320, noTapToStart: true,
  update(dt) {
    link.x = 120 + Math.sin(Q.time) * 40; // Link walks back and forth
    if (!keese.gone) { keese.x += (link.x - keese.x) * 2.2 * dt; keese.y += (link.y - keese.y) * 2.2 * dt; }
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
<\/script></body></html>`,_u=e=>`<!DOCTYPE html><html><head><title>Loops</title></head><body><script>
const HOW_MANY = `+e+`;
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
<\/script></body></html>`,Nl={hearts:["\u{1F496} Hearts","heart","#ff6b9a"],stars:["\u2B50 Stars","star","#ffd43b"],rupees:["\u{1F48E} Rupees","rupee","#51cf66"]},Fu=e=>`<!DOCTYPE html><html><head><title>Spells</title></head><body><script>
// A SPELL (function): a name for steps we reuse
const SPELL = '`+e+`';
const bits = [];
function sparkle(x, y) {
  for (let i = 0; i < 5; i++) bits.push({ x: x, y: y, vx: Q.rand(-80, 80), vy: Q.rand(-120, -40), t: 1.6 });
  Q.particles(x, y, { color: '#ffd43b', count: 10 });
  console.log('spell');
}
// cast the same spell in 3 places
Q.after(0.6, function () { sparkle(100, 200); });
Q.after(1.4, function () { sparkle(240, 160); });
Q.after(2.2, function () { sparkle(380, 200); });
Q.game({ w: 480, h: 320, noTapToStart: true,
  update(dt) { for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 60 * dt; b.t -= dt; } },
  draw() {
    Q.bg('bg.forest', '#8fd3ff');
    Q.sprite('link', 222, 230, 36, 44);
    for (const b of bits) if (b.t > 0) Q.sprite(SPELL, b.x, b.y, 24, 24);
    Q.text('spell sparkle: 5 ' + SPELL + 's', 14, 20, { size: 20 });
  }
});
<\/script></body></html>`,Gl=e=>`<!DOCTYPE html><html><head><title>Bug hunt</title></head><body><script>
// Dark Link changed one word in this game...
const enemyName = `+(e?"'keese'":"keeese")+`;
const link = { x: 200, y: 150 };
Q.game({ w: 480, h: 320, noTapToStart: true,
  update(dt) { link.x = 200 + Math.sin(Q.time) * 80; },
  draw() {
    Q.bg('bg.forest', '#8fd3ff');
    Q.sprite('link', link.x, link.y, 34, 38);
    Q.sprite(enemyName, 360, 80, 34, 34);
    Q.text('It works!', 14, 20, { size: 20 });
  }
});
<\/script></body></html>`,Yo={game:!0,bot:!1};function Fl(e,t,o){let a=Ci.find(S=>S.n===Number(o));if(!a){t("#/learn");return}let n=[];t.onLeave=()=>n.forEach(S=>S.destroy());let i=(S,w)=>{let v=He(S,w||{});return n.push(v),v},r=[],c=S=>{W(e).append(be({name:S.name,nav:t,back:()=>t("#/learn"),chips:[Rl,S.i,"Lesson step"],q:S.q,say:S.say,body:S.body,wide:S.wide})),r.splice(0).forEach(v=>v())},d=V().learnWarm||{};function l(){W(e).append(be({name:"learn-"+a.n+"-warm",nav:t,back:()=>t("#/learn"),title:a.n+". "+a.title,q:"Warm-up: no screen needed!",say:a.warm,body:[s("div",{class:"warm-card"},"\u23F1\uFE0F 1 minute \xB7 \u{1F5E3}\uFE0F with a grown-up"),s("div",{class:"kid-row"},ie("\u2714 Done",()=>{let S=V();S.learnWarm={...S.learnWarm||{},[a.n]:Date.now()},me(S),h()},"primary"),ie("Skip",h))]}))}function h(){let S=a.predict,w=s("div",{class:"code-snip lines"},S.code.map(T=>s("code",{class:"cl"},T))),v=s("p",{class:"lesson-err run-out",hidden:!0}),y=ie("Next \u2192",p,"primary");y.hidden=!0;let C=Ce(S.options.map((T,D)=>({id:String(D),label:T,emoji:"ABC"[D]||"?"})),null,T=>{let D=Number(T)===S.answer;e.querySelectorAll(".choices .choice").forEach(O=>{O.disabled=!0}),v.hidden=!1,v.textContent=(D?"\u2714 You predicted it! ":"\u25B6 Run it: ")+S.run,v.classList.toggle("good",D),u(1),F(D?"ok":"soft"),ee("predict",{lessonId:"learn"+a.n,ok:D}),we("answer",{correct:D,lessonId:"learn"+a.n}),y.hidden=!1},{label:"Predict",cls:"refl"});c({name:"learn-"+a.n+"-predict",i:0,q:S.q,say:"Predict first, then run it.",body:[w,C,v,s("div",{class:"kid-row"},y)]})}let u=S=>{let w=e.querySelector(".primm");if(!w)return;w.querySelectorAll(".edp-steps i").forEach((y,C)=>{y.className=C<S?"done":C===S?"now":""});let v=w.querySelector(".edp-label");v&&(v.textContent=Rl[S])};function p(){let S=a.investigate,w=s("p",{class:"lesson-err run-out",hidden:!0}),v=ie("Next \u2192",A,"primary");v.hidden=!0;let y=Ce(S.options.map((C,T)=>({id:String(T),label:C,emoji:"\u{1F50D}"})),null,C=>{let T=Number(C)===S.answer;w.hidden=!1,w.textContent=T?"\u2714 Yes! That part does it.":"Look again: try another part.",w.classList.toggle("good",T),F(T?"ok":"soft"),we("answer",{correct:T,lessonId:"learn"+a.n}),T&&(v.hidden=!1)},{label:"Code parts",cls:"refl code-pick"});c({name:"learn-"+a.n+"-investigate",i:2,q:S.q,say:"Investigate: find the part that does it.",body:[y,w,s("div",{class:"kid-row"},v)]})}function A(){let S=!1,w=s("div",{class:"lesson-check"},s("span",{class:"ci-box"},"\u2610"),s("span",{class:"ci-t"},"")),v=(O,f)=>{w.querySelector(".ci-t").textContent=O,w.querySelector(".ci-box").textContent=f?"\u2714":"\u2610",w.classList.toggle("pass",!!f)},y=O=>{S||(S=!0,v(O,!0),F("ok"),we("answer",{correct:!0,lessonId:"learn"+a.n}),setTimeout(()=>I(),1100))},C=O=>s("div",{class:"lesson-preview "+(O||"")}),T=[],D=null;if(a.n===1){let O=["L...",".#..","...C","...."],f=s("div",{class:"robot-board"}),g={x:0,y:0};O.forEach(L=>[...L].forEach(q=>f.appendChild(s("div",{class:"rb-cell"+(q==="#"?" tree":"")},q==="C"?s("img",{src:X("item.chest"),alt:"chest"}):null))));let m=s("img",{class:"rb-hero",src:X("char.linkFull"),alt:"Link"});f.appendChild(m);let b=()=>{m.style.left=g.x*25+"%",m.style.top=g.y*25+"%"};b();let x=s("input",{class:"kid-input",placeholder:"right 3, down 2",maxlength:60,"aria-label":"Your words for Link"}),k=ie("Go \u2192",async()=>{let L=Un(x.value);if(!L.length){v("Use words like: right 3, down 2",!1);return}g={x:0,y:0},b();let q={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};for(let B of L){await new Promise(z=>setTimeout(z,380));let N=g.x+q[B][0],Q=g.y+q[B][1];if(N<0||Q<0||N>3||Q>3||O[Q][N]==="#"){v("Bonk! Count the squares again.",!1),F("soft");return}g={x:N,y:Q},b(),F("click")}O[g.y][g.x]==="C"?(ee("plan",{lessonId:"learn1",spec:"words: "+x.value}),y("Link reached the chest!")):v("Link stopped early. Count the squares!",!1)},"primary");v("Link reaches the chest",!1),T=[f,s("div",{class:"kid-row"},x,k),w]}if(a.n===2){let O=C();D=i(O);let f=Ce([{id:"vague",label:"\u201CMake it cool\u201D",emoji:"\u{1F937}"},{id:"clear",label:"\u201CA green button that says Hi\u201D",emoji:"\u{1F3AF}"}],null,g=>{g==="vague"?(D.run(bs(zt.hi0)),v("It guessed! Try the other song.",!1),F("soft")):(D.run(zt.hi2),y("The right button!"))},{label:"Songs",cls:"songs2"});v("The AI builds the right button",!1),T=[f,O,w]}if(a.n===3){let O=C("game");D=i(O,{onLog:(m,b)=>{b==="jump"&&y("Your event made Link jump!")}});let g=Ce(Object.entries({a:"Space",up:"\u2191 Up arrow",start:"Enter"}).map(([m,b])=>({id:m,label:b,emoji:"\u2328\uFE0F"})),null,m=>{D.run(Nu(m),Yo),v("Watch the robot hand press keys\u2026",!1)},{label:"Keys",cls:"keys3"});v("Pick a key, then watch",!1),T=[g,O,w]}if(a.n===4){let O=C(),f=s("p",{class:"lesson-err"},"\u26A0\uFE0F The button stopped working!");D=i(O),r.push(()=>D.run(zt.hi2messy));let g=ie("\u21B6 Undo",async()=>{D.run(zt.hi2),f.hidden=!0,await bt(zt.hi2,{run:'document.querySelector("button").click(); await wait(150); return /hero/i.test(text());'})&&y("It works again!")},"primary");v("The button works again",!1),T=[O,f,s("div",{class:"kid-row"},g),w]}if(a.n===5){let O=C(),f=s("b",null,"0"),g=s("div",{class:"var-box"},s("span",{class:"var-name"},"rupees"),s("span",{class:"var-eq"},"="),f);D=i(O,{onLog:(m,b)=>{let x=/rupees=(\d+)/.exec(b);x&&(f.textContent=x[1],g.classList.remove("bump"),g.offsetWidth,g.classList.add("bump"),Number(x[1])>=5&&y("The box remembers 5!"))}}),r.push(()=>D.run(Ru)),v("The box shows 5",!1),T=[g,O,w]}if(a.n===6){let O=C("game");D=i(O,{onLog:(g,m)=>{m==="touch"&&y("Your rule worked!")}});let f=Ce([{id:"heart",label:"Lose a heart",emoji:"\u{1F494}"},{id:"rupee",label:"Get a rupee",emoji:"\u{1F48E}"},{id:"flyaway",label:"Keese vanishes",emoji:"\u{1F4A8}"}],null,g=>{D.run(Gu(g),Yo),v("Watch for the Keese to touch Link\u2026",!1)},{label:"Rules",cls:"keys3"});v("Pick a rule, then watch",!1),T=[f,O,w]}if(a.n===7){let O=C("game"),f=0,g=s("div",{class:"code-snip"},s("code",null,"repeat "),s("code",{class:"hl"},"?"),s("code",null," times: make a Keese"));D=i(O,{onLog:(b,x)=>{let k=/keese=(\d+)/.exec(x);k&&Number(k[1])===f&&f>0&&y("The loop made "+f+" Keese!")}});let m=Ce([1,3,5,10].map(b=>({id:String(b),label:String(b),emoji:"\u{1F987}"})),null,b=>{f=Number(b),g.querySelector(".hl").textContent=b,D.run(_u(f),Yo)},{label:"How many",cls:"nums4"});v("The loop makes your Keese",!1),T=[m,g,O,w]}if(a.n===8){let O=C("game"),f=0;D=i(O,{onLog:(m,b)=>{b==="spell"&&(f++,f>=3&&y("One spell, used 3 times!"))}});let g=Ce(Object.entries(Nl).map(([m,[b]])=>({id:m,label:b,emoji:"\u2728"})),null,m=>{f=0,D.run(Fu(Nl[m][1]),Yo),v("Watch the spell cast 3 times\u2026",!1)},{label:"Spells",cls:"keys3"});v("The spell is cast 3 times",!1),T=[g,s("div",{class:"code-snip"},s("code",null,"spell sparkle: \u2026  \xB7  cast it 3 times")),O,w]}if(a.n===9){let O=C("game"),f=s("div",{class:"lesson-err big"},"\u2026");D=i(O,{onError:m=>{let b=ms(m);f.textContent="\u26A0\uFE0F "+b.title+": "+m.replace(/^Uncaught\s+\w*Error:\s*/,"")}}),r.push(()=>D.run(Gl(!1),Yo));let g=Ce([{id:"typo",label:"Change keeese to keese",emoji:"\u270F\uFE0F"},{id:"delete",label:"Delete Link",emoji:"\u{1F5D1}\uFE0F"},{id:"music",label:"Add more music",emoji:"\u{1F3B5}"}],null,async m=>{if(m!=="typo"){v("That won\u2019t fix the typo. Read the error!",!1),F("soft");return}let b=Gl(!0);D.run(b,Yo),f.textContent="\u2714 No more errors!",await bt(b,{run:"await wait(500); return true;",noErrors:!0})&&(y("You beat Dark Link\u2019s bug!"),Ee("dark_link"),we("finished",{kind:"boss",id:"darklink"}))},{label:"Fixes",cls:"keys3"});v("The game runs with no error",!1),T=[f,g,O,w]}a.n===10&&(v("Make your own game",!1),T=[s("img",{class:"kid-hero",src:X("char.linkCheer")||X("char.link"),alt:""}),s("div",{class:"kid-row"},ie("Plan my game \u2728",()=>t("#/make/lesson"),"primary mega")),w]),c({name:"learn-"+a.n,i:3,q:a.q,say:a.say,body:T,wide:[2,3,4,6,7,8,9].includes(a.n)})}function I(){n.forEach(v=>v.destroy()),n.length=0;let S=s("img",{class:"chest-big",src:X("item.chest"),alt:"Treasure chest"});r.push(()=>setTimeout(()=>{S.src=X("item.chestOpen"),S.classList.add("open"),F("chest")},400));let w=Ce(a.refl.map((v,y)=>({id:String(y),label:v,emoji:["\u{1F4A1}","\u{1F914}","\u{1F636}"][y]})),null,v=>{let y=V();y.learn=y.learn||{};let C=!y.learn[a.n];y.learn[a.n]={at:Date.now()},a.n>=4&&(y.ocarina=!0),me(y),a.n===3&&Ee("lesson_3"),a.n===6&&Ee("lesson_6"),we("finished",{kind:"lesson",id:a.n}),ee("reflection",{lessonId:"learn"+a.n,q:"What did you learn?",chip:a.refl[Number(v)],good:v==="0"}),F(v==="0"?"ok":"soft"),setTimeout(()=>t("#/learn"),500)},{label:"What did you learn?",cls:"refl"});c({name:"learn-"+a.n+"-chest",i:4,q:"What did you learn?",say:"Make it yours: use it in your next game!",body:[S,w]})}d[a.n]?h():l()}_e();Fe();rt();Pe();var Zo=["red","blue","green","yellow","purple"],Hu=["wall","lava","line","gem","goal","dark","color"],ju=["beep","chime","tada"],zu=/^[a-z][a-z0-9]{0,15}$/,Ko=500;function Yu(e){let t=0,o=new Set,a=l=>{throw new Error(l)},n=(l,h,u)=>Number.isInteger(l)&&l>=h&&l<=u,i=(l,h)=>{for(let u of Object.keys(l))h.includes(u)||a("extra key "+u)},r=l=>{(!l||typeof l!="object"||Array.isArray(l))&&a("bad cond"),i(l,["sense","color","not"]),Hu.includes(l.sense)||a("bad sense"),(l.sense==="color"?!Zo.includes(l.color):l.color!==void 0)&&a("bad color"),l.not!==void 0&&typeof l.not!="boolean"&&a("bad not");let h={sense:l.sense};return l.color&&(h.color=l.color),l.not&&(h.not=!0),h},c=(l,h,u)=>(Array.isArray(l)||a("not a list"),h>6&&a("too deep"),l.map(p=>d(p,h,u))),d=(l,h,u)=>{switch(++t>200&&a("too long"),(!l||typeof l!="object"||Array.isArray(l))&&a("bad step"),l.op){case"forward":case"back":return i(l,["op","n"]),n(l.n,1,10)||a("bad n"),{op:l.op,n:l.n};case"turn":return i(l,["op","dir"]),["left","right","around"].includes(l.dir)||a("bad dir"),{op:"turn",dir:l.dir};case"wait":return i(l,["op","n"]),l.n!==void 0&&!n(l.n,1,10)&&a("bad n"),{op:"wait",n:l.n||1};case"light":return i(l,["op","value"]),["on","off",...Zo].includes(l.value)||a("bad light"),{op:"light",value:l.value};case"sound":return i(l,["op","value"]),l.value!==void 0&&!ju.includes(l.value)&&a("bad sound"),{op:"sound",value:l.value||"beep"};case"stop":return i(l,["op"]),{op:"stop"};case"repeat":{i(l,["op","n","until","do"]),l.n===void 0==(l.until===void 0)&&a("repeat needs n or until"),l.n!==void 0&&!n(l.n,1,10)&&a("bad n");let p={op:"repeat"};return l.n!==void 0?p.n=l.n:p.until=r(l.until),p.do=c(l.do,h+1,!1),p.do.length||a("empty repeat"),p}case"if":{i(l,["op","cond","then","else"]);let p={op:"if",cond:r(l.cond),then:c(l.then,h+1,!1)};return l.else!==void 0&&(p.else=c(l.else,h+1,!1)),!p.then.length&&!(p.else&&p.else.length)&&a("empty if"),p}case"spell":{i(l,["op","name","do"]),u||a("spell inside"),(typeof l.name!="string"||!zu.test(l.name)||Xl.has(l.name))&&a("bad name");let p={op:"spell",name:l.name,do:c(l.do,h+1,!1)};return p.do.length||a("empty spell"),o.add(l.name),p}case"cast":return i(l,["op","name"]),(typeof l.name!="string"||!o.has(l.name))&&a("unknown spell"),{op:"cast",name:l.name};case"when":{i(l,["op","event","do"]),u||a("when inside"),["bump","gem"].includes(l.event)||a("bad event");let p={op:"when",event:l.event,do:c(l.do,h+1,!1)};return p.do.length||a("empty when"),p}default:a("bad op")}};try{(!e||typeof e!="object"||Array.isArray(e))&&a("not an object"),i(e,["steps","say"]),e.say!==void 0&&(typeof e.say!="string"||e.say.length>160)&&a("bad say");let l=c(e.steps,0,!0);return l.length||a("no steps"),{ok:!0,steps:l,say:e.say?e.say.replace(/[<>]/g,"").trim():""}}catch(l){return{ok:!1,why:l.message}}}var Oi={a:1,an:1,one:1,once:1,two:2,twice:2,three:3,thrice:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10},Vl=["forward","forwards","ahead","straight","fwd","go","move","drive","walk","roll","run","step","zoom","onward"],Zl=["back","backward","backwards","reverse","backup"],Hl=new Set(["please","robot","the","then","and","next","now","first","finally","also","so","just","you","it","to","do","will","should","can","lets","let","us","okay","ok","steps","squares","square","spaces","space","tiles","tile","cells","cell","blocks","block","more","again","after","that","by","up","on","your","my","little","bit","quickly","slowly","all","way","degrees","ninety","make","play","say","is","are","there","see","feel","sense","find","a","an","in","front","of","at","reach","reached","get","hit","touch","until","its","some"]),Jl=["goal","star","finish","exit","flag","target","end"],Xl=new Set([...Vl,...Zl,"turn","left","right","around","repeat","if","otherwise","else","until","wait","light","lights","sound","beep","spell","when","stop","use","cast","times",...Jl,...Zo,"wall","lava","line","gem","dark","not","no"]),We=class extends Error{constructor(t,o){super(t),this.word=o}},Ao=e=>new We("Hmm, I don\u2019t know the word \u201C"+e+"\u201D yet.",e);function jl(e){let t=String(e).toLowerCase().replace(/[\u2018\u2019']/g,"").replace(/[\u201C\u201D"]/g," ").replace(/u-turn/g,"uturn").replace(/back up/g,"backup"),o=[],a=/([a-z]+|\d+|[:,;.!?\n]|-)/g,n;for(;n=a.exec(t);)o.push(n[1]==="!"||n[1]==="?"?".":n[1]);return o}var zl=e=>/^\d+$/.test(e)||e in Oi&&e!=="a"&&e!=="an",Yl=e=>/^\d+$/.test(e)?Number(e):Oi[e];function Kl(e){let t=String(e||"").split(/\n/),o=new Set,a=[];for(let n=0;n<t.length;n++){let i=t[n];if(!i.trim())continue;let r=jl(i),c=r.indexOf(":");if(c>=0&&c===r.length-1){let d=[],l=(t[n].match(/^\s*/)||[""])[0].length;for(;n+1<t.length&&t[n+1].trim()&&!/^\s*(end|done)\s*\.?\s*$/i.test(t[n+1])&&((t[n+1].match(/^\s*/)||[""])[0].length>l||/^\s*[-*\u2022]/.test(t[n+1]));)d.push(t[++n].replace(/^\s*[-*\u2022]\s*/,""));n+1<t.length&&/^\s*(end|done)\s*\.?\s*$/i.test(t[n+1])&&n++,i=i+" "+d.join(", ")}a.push(...Ku(jl(i),o))}if(!a.length)throw new We("Write a song first, like: forward 3.");return{steps:a}}function Ku(e,t){let o=0,a=(I=0)=>e[o+I],n=new Set([",",";",".",`
`,"-"]),i=()=>{for(;o<e.length&&(n.has(a())||a()==="then"||a()==="and"&&(a(1)==="then"||n.has(a(1))));)o++},r=()=>o>=e.length;function c(){let I=!1;for(;;){let v=a();if(v==="not"||v==="no"||v==="dont"||v==="nothing"){I=!I,o++;continue}if(["there","is","a","an","the","you","see","feel","sense","find","reach","get","to","are","its","it","hit","touch","on","at","standing","over","robot","any","clear","color","colour","tile"].includes(v)){if(v==="clear")return I=!I,o++,d({sense:"wall",not:I});if((v==="color"||v==="colour"||v==="tile")&&Zo.includes(a(1))){o++;continue}if(v==="color"||v==="colour"||v==="tile")break;o++;continue}break}let S=a(),w=null;if(S==="wall"||S==="walls"||S==="bump"?w={sense:"wall"}:S==="lava"||S==="fire"?w={sense:"lava"}:S==="line"||S==="path"?w={sense:"line"}:S==="gem"||S==="gems"||S==="rupee"||S==="rupees"?w={sense:"gem"}:Jl.includes(S)?w={sense:"goal"}:S==="dark"||S==="darkness"||S==="cave"||S==="shadow"?w={sense:"dark"}:S==="light"||S==="bright"||S==="sunny"?w={sense:"dark",not:!0}:Zo.includes(S)&&(w={sense:"color",color:S}),!w)throw r()||n.has(S)||S===":"?new We("Tell me what to check, like: if wall."):Ao(S);return o++,I&&(w.not=!w.not),w.not||delete w.not,d(w)}function d(I){for(;["ahead","here","under","below","front","in","of","me","you","it","is","tile","square","spot","there","now","anymore"].includes(a());)o++;return I}function l(I){(a()===":"||a()===",")&&o++;let S=[];for(;;){for(;o<e.length&&(n.has(a())||a()==="and"||a()==="then");){if(I&&(n.has(a())||a()==="then"))return S;o++}if(r()||I&&(a()==="otherwise"||a()==="else"))break;if(S.push(...h(I)),I){if(a()==="and"&&a(1)!=="then"){o++;continue}break}}return S}function h(I){let S=a();if(S==="if"){o++;let w=c();(a()==="then"||a()===","||a()===":")&&o++;let v=l(!0),y,C=o;for(;e[C]===","||e[C]===";";)C++;if((e[C]==="otherwise"||e[C]==="else")&&(o=C+1,(a()===","||a()===":")&&o++,y=l(!0)),!v.length&&!(y&&y.length))throw new We("Tell me what to do after if.");let T={op:"if",cond:w,then:v};return y&&(T.else=y),[T]}if(S==="repeat"||S==="loop"||S==="keep"||S==="forever"||S==="until"||S==="while"){for(o++;["doing","this","going","on"].includes(a());)o++;let w;if(S==="until"||a()==="until")a()==="until"&&o++,w={op:"repeat",until:c()};else if(S==="while"||a()==="while"){a()==="while"&&o++;let v=c();v.not?delete v.not:v.not=!0,w={op:"repeat",until:v}}else if(zl(a())){let v=Yl(e[o++]);if(v>10)throw new We("Use numbers up to 10, like repeat 10 times.");w={op:"repeat",n:u(v)},(a()==="times"||a()==="time")&&o++}else a()==="forever"&&o++,w={op:"repeat",until:{sense:"goal"}};if(a()==="times"&&o++,w.do=l(I),w.until&&w.until.sense==="goal"&&!w.until.not&&w.do.length===1&&w.do[0].op==="repeat"&&w.do[0].until)return w.do;if(!w.do.length)throw new We("Tell me what to repeat, after the colon.");return[w]}if(S==="spell"||S==="magic"||S==="define"){o++;let w=a();if(!w||!/^[a-z]+$/.test(w)||Xl.has(w))throw new We("Give your spell a new name, like: spell spin.");o++,t.add(w);let v=l(!1);if(!v.length)throw new We("Tell me the spell steps after the colon.");return[{op:"spell",name:w,do:v}]}if(S==="when"||S==="whenever"){for(o++;["i","you","it","the","robot","a","an","into"].includes(a());)o++;let w=null;if(["bump","bumps","hit","hits","crash","crashes","touch","touches"].includes(a())?w="bump":["get","gets","find","finds","grab","grabs","collect","collects","pick"].includes(a())&&(w="gem"),!w)throw r()?new We("Say when, like: when I bump."):Ao(a());for(o++;["a","an","the","into","wall","walls","something","gem","gems","rupee","up","one"].includes(a());)o++;let v=l(!1);if(!v.length)throw new We("Tell me what to do when it happens.");return[{op:"when",event:w,do:v}]}return p()}function u(I){return Math.max(1,Math.min(10,I|0))}function p(){let I=[];for(;!r()&&!n.has(a())&&a()!==":"&&a()!=="then"&&a()!=="and"&&a()!=="otherwise"&&a()!=="else"&&a()!=="if";)I.push(e[o++]);if(!I.length){let g=a();if(o++,g&&!n.has(g)&&g!=="and"&&g!=="then")throw Ao(g);return[]}let S=I.indexOf("until"),w=null;if(S>=0){let g=o,b=I.splice(S).slice(1),x=e;e=b,o=0,w=c();let k=e.slice(o);e=x,o=g;let L=k.find(q=>!Hl.has(q));if(L)throw Ao(L)}let v=null,y=null,C=null,T=null,D=null,O=null;for(let g=0;g<I.length;g++){let m=I[g];if(t.has(m)){v=v||"cast",O=m;continue}if(m==="use"||m==="cast"||m==="say"&&!1){if(t.has(I[g+1]))continue;throw I[g+1]?Ao(I[g+1]):Ao(m)}if(zl(m)){let b=Yl(m);if(/^degrees?$/.test(I[g+1]||"")){if(g++,b=Math.round(b/90)%4,b===2){v="turn",T="around";continue}b===0&&(b=4),C=b;continue}if(b>10)throw new We("Use numbers up to 10, like forward 10.");I[g+1]==="times"||I[g+1]==="time"?(C=b,g++):y==null?y=b:C=b;continue}if(m==="twice"||m==="thrice"||m==="once"){C=Oi[m];continue}if(m==="turn"||m==="rotate"||m==="face"||m==="spin"||m==="pivot"){v=v==="turn"||!v?"turn":v;continue}if(m==="left"||m==="right"){v!=="light"&&(v="turn",T=m);continue}if(m==="around"||m==="uturn"||m==="about"){v="turn",T="around";continue}if(Zl.includes(m)){v="back";continue}if(Vl.includes(m)){(!v||v==="forward")&&(v="forward");continue}if(m==="wait"||m==="pause"||m==="rest"||m==="sleep"||m==="stay"){v="wait";continue}if(m==="stop"||m==="halt"||m==="park"){v="stop";continue}if(m==="light"||m==="lights"||m==="lamp"||m==="glow"||m==="shine"||m==="eyes"){v="light";continue}if((m==="off"||m==="on")&&(v==="light"||I.some(b=>["light","lights","lamp","glow","eyes"].includes(b)))){v="light",D=m;continue}if(Zo.includes(m)&&(v==="light"||I.some(b=>["light","lights","lamp","glow","shine","eyes"].includes(b)))){v="light",D=m;continue}if(["beep","sound","honk","chirp","ding","boop","bleep","sing","buzz","music","noise","chime","tada","whistle"].includes(m)){v="sound",D=m==="chime"||m==="tada"?m:D||"beep";continue}if(Hl.has(m)||m==="times"||m==="time"||m==="side"||m==="turning"||m==="seconds"||m==="second"||m==="beat"||m==="beats"||m==="for"||m==="with"||m==="clockwise"){m==="clockwise"&&(v="turn",T=T||"right");continue}throw Ao(m)}if(!v&&w&&(v="forward"),!v){if(y!=null||C!=null)throw new We("A number needs a word, like: forward 3.");return[]}let f;if(v==="forward"||v==="back")f={op:v,n:u(y??1)};else if(v==="turn"){if(!T)throw new We("Turn which way: left or right?");f={op:"turn",dir:T},y!=null&&C==null&&(C=y)}else v==="wait"?f={op:"wait",n:u(y??1)}:v==="stop"?f={op:"stop"}:v==="light"?f={op:"light",value:D||"on"}:v==="sound"?(f={op:"sound",value:D||"beep"},y!=null&&C==null&&(C=y)):f={op:"cast",name:O};return w?((f.op==="forward"||f.op==="back")&&(f.n=1),[{op:"repeat",until:w,do:[f]}]):C!=null&&C>1?[{op:"repeat",n:u(C),do:[f]}]:[f]}let A=[];for(;i(),!r();)A.push(...h(!1));return A}function Uu(e){let t=o=>Vu(o);switch(e.op){case"forward":return"forward "+e.n;case"back":return"back "+e.n;case"turn":return"turn "+e.dir;case"repeat":return e.n?"repeat "+e.n+" times":"repeat until "+t(e.until);case"if":return"if "+t(e.cond);case"wait":return"wait "+e.n;case"light":return"light "+e.value;case"sound":return e.value;case"stop":return"stop";case"spell":return"spell "+e.name;case"cast":return e.name;case"when":return e.event==="bump"?"when I bump":"when I get a gem"}return e.op}function Vu(e){let t=e.sense==="color"?e.color:e.sense==="goal"?"star":e.sense==="dark"?"dark":e.sense+(["wall","lava","line","gem"].includes(e.sense)?" ahead":"");return(e.not?"no ":"")+t}var Zu={forward:"move",back:"move",turn:"turn",repeat:"repeat",if:"if",spell:"spell",cast:"spell",when:"event",light:"fx",sound:"fx",wait:"fx",stop:"fx"},Ju={forward:"\u2B06",back:"\u2B07",turn:"\u21BB",repeat:"\u{1F501}",if:"\u2753",spell:"\u2728",cast:"\u2728",when:"\u26A1",light:"\u{1F4A1}",sound:"\u{1F514}",wait:"\u23F3",stop:"\u270B"},Ka=[{n:1,q:"Drive the robot to the star.",say:"Count the squares, then tell the robot.",hint:"Try forward and a number, like forward 2.",song:"forward 5",map:["......#","...G...","#......",".......","......#",".#.....","......."],start:[3,6,0],checks:[{t:"Drive forward",k:"moved"},{t:"Stop on the star",k:"goal"}],refl:["Robots do exactly what I say","Robots guess what I mean","Robots are slow"]},{n:2,q:"Follow the stone path to the star.",say:"Turn left or right, then drive on.",hint:"At the first corner, turn right.",song:"forward 3, turn right, forward 3, turn left, forward 2",map:[".....#.","#...G..","....p.#",".pppp..",".p..#..",".p....#","#p....."],start:[1,6,0],path:!0,checks:[{t:"Stay on the path",k:"onPath"},{t:"Stop on the star",k:"goal"}],refl:["A turn changes the way it drives","Turning moves it forward","Robots can\u2019t turn"]},{n:3,q:"Drive a square around the pond.",say:"A loop repeats the same steps.",hint:"Repeat 4 times: forward 4, turn right.",song:"repeat 4 times: forward 4, turn right",map:[".......",".......","..www..","..www..","..www..",".H.....","......."],start:[1,5,0],checks:[{t:"Visit all 4 corners",k:"cells",cells:[[1,1],[5,1],[5,5]]},{t:"Come back home",k:"home"},{t:"Use repeat",k:"uses",op:"repeat"}],refl:["A loop repeats steps","A loop stops the robot","A loop is a color"]},{n:4,q:"Find the way through the maze.",say:"The robot can feel a wall ahead.",hint:"Repeat until star: if wall turn right, otherwise forward.",song:"repeat until goal: if wall then turn right, otherwise forward 1",map:["#######","#......","#.####.","#.#..#.","#.#.G#.","#.#.##.","#.#...."],start:[1,6,0],checks:[{t:"Escape to the star",k:"goal"},{t:"Use if wall",k:"cond",sense:"wall"}],refl:["If checks before the robot acts","If is random","Walls don\u2019t matter"]},{n:5,q:"Follow the line to the star.",say:"Red tiles mean right; blue means left.",hint:"Repeat until star: forward, if red right, if blue left.",song:"repeat until goal: forward 1, if red then turn right, if blue then turn left",map:[".......","....r=G","#...=..",".r==b.#",".=...#.",".=.....",".=....."],start:[1,6,0],line:!0,checks:[{t:"Stay on the line",k:"onLine"},{t:"Stop on the star",k:"goal"},{t:"Use if color",k:"cond",sense:"color"}],refl:["Sensors read the floor","The robot guesses colors","Colors do nothing"]},{n:6,q:"Collect all 3 gems, then reach the star.",say:"The gems make a staircase pattern.",hint:"Repeat 4 times: forward, turn left, forward, turn right.",song:"repeat 4 times: forward 1, turn left, forward 1, turn right",map:[".......","...#...",".....G.","....*..","...*..#","..*....","#......"],start:[1,6,1],checks:[{t:"Collect 3 gems",k:"gems",n:3},{t:"Stop on the star",k:"goal"},{t:"Use repeat",k:"uses",op:"repeat"}],refl:["Patterns make songs shorter","Gems are random","Longer songs are better"]},{n:7,q:"Cross the volcano without touching lava.",say:"Lava ahead means turn right; walls mean left.",hint:"Until star: if lava turn right, if wall turn left, forward.",song:"repeat until goal: if lava then turn right, if wall then turn left, forward 1",map:[".......","...~~G.","......#",".~~.~..","~...#..","..~..~.","......."],start:[1,6,0],checks:[{t:"Never touch lava",k:"noLava"},{t:"Stop on the star",k:"goal"},{t:"Use if lava",k:"cond",sense:"lava"}],refl:["Look before you move","Lava is safe","Sensors are just for show"]},{n:8,q:"Guard the hall: patrol from post to post.",say:"An event is something that happens, like a bump.",hint:"Add a line: when I bump: turn around.",song:`when I bump: turn around
forward 10
forward 10`,map:[".......",".#...#.","#######","#y...y#","#######",".......","..#.#.."],start:[3,3,1],checks:[{t:"Visit both yellow posts",k:"cells",cells:[[1,3],[5,3]]},{t:"Bump the walls 4 times",k:"bumps",n:4},{t:"Use when I bump",k:"uses",op:"when"}],refl:["An event runs when something happens","Events never happen","Events are colors"]},{n:9,q:"Teach the robot a spin spell, then dance.",say:"A spell is a named list of steps, like a function.",hint:"First line: spell spin: turn right 4 times.",song:`spell spin: turn right 4 times
repeat 3 times: forward 2, spin`,map:[".......",".#...#.",".......","..v.v.v",".......",".#...#.","......."],start:[0,3,1],spinCells:[[2,3],[4,3],[6,3]],checks:[{t:"Spin on all 3 purple tiles",k:"spins"},{t:"Use your spell 3 times",k:"casts",n:3}],refl:["A spell is a list of steps I can reuse","Spells are random","Spells stop the robot"]},{n:10,q:"Rescue the fairy from the dark cave.",say:"Use everything: light, sensors and repeat.",hint:"Light on first, then repeat until star with if wall.",song:`light on
repeat until goal: if wall then turn right, otherwise forward 1`,map:["#######","#dddd.#","#d.~~*.","~*~G~..","..#....","..~..#.","......."],start:[1,6,0],fairy:!0,checks:[{t:"Light on in the dark cave",k:"lightDark"},{t:"Grab both gems",k:"gems",n:2},{t:"Never touch lava",k:"noLava"},{t:"Rescue the fairy",k:"goal"}],refl:["Big jobs mix small ideas","Big jobs need luck","Robots can\u2019t rescue"]}],Uo=[0,1,0,-1],Vo=[-1,0,1,0],Xu={r:"red",b:"blue",g:"green",y:"yellow",v:"purple"},zs=e=>e==="="||e==="r"||e==="b"||e==="G",dt=class{constructor(t,o){this.kind=t,this.msg=o}},Ei=e=>"row "+(e.y+1)+", column "+(e.x+1);function $u(e,t){let o=e.map.length,a=e.map[0].length,n=(k,L)=>k<0||L<0||k>=a||L>=o?"#":e.map[L][k],i=new Set,r=(k,L)=>{let q=n(k,L);return q==="*"&&i.has(k+","+L)?".":q},c=(k,L)=>{let q=n(k,L);return q==="#"||q==="w"},d={x:e.start[0],y:e.start[1],d:e.start[2],light:"off",gems:0,bumps:0,casts:0,moved:!1,burned:!1,offPath:!1,offLine:!1,darkSeen:!1,darkBad:!1,visited:[e.start[0]+","+e.start[1]],turnsAt:{}},l=[],h=(k,L,q)=>l.push({id:k,kind:L,x:d.x,y:d.y,d:d.d,light:d.light,gems:d.gems,bumps:d.bumps,casts:d.casts,moved:d.moved,burned:d.burned,offPath:d.offPath,offLine:d.offLine,darkSeen:d.darkSeen,darkBad:d.darkBad,visited:d.visited.slice(),turnsAt:{...d.turnsAt},...q||{}}),u={},p={},A=0,I=!1,S=0;for(let k of t)k.op==="spell"&&(u[k.name]=k.do),k.op==="when"&&(p[k.event]=k.do);let w=k=>{let L=d.x+Uo[d.d],q=d.y+Vo[d.d],B=r(d.x,d.y),N=r(L,q),Q=!1;return k.sense==="wall"?Q=c(L,q):k.sense==="lava"?Q=N==="~":k.sense==="line"?Q=zs(N):k.sense==="gem"?Q=N==="*":k.sense==="goal"?Q=B==="G":k.sense==="dark"?Q=B==="d":k.sense==="color"&&(Q=Xu[B]===k.color),k.not?!Q:Q},v=()=>{r(d.x,d.y)==="d"&&(d.darkSeen=!0,d.light==="off"&&(d.darkBad=!0))},y=k=>{for(let L of k)D(L)},C=k=>{if(p[k]&&!I){I=!0;try{y(p[k])}finally{I=!1}return!0}return!1};function T(k,L){v();let q=L>0?d.d:(d.d+2)%4,B=d.x+Uo[q],N=d.y+Vo[q];if(c(B,N)){if(d.bumps++,h(k._id,"bump",{bx:B,by:N}),!p.bump)throw new dt("bump","Bonk! The robot hit a wall at "+Ei(d)+".");C("bump");return}d.x=B,d.y=N,d.moved=!0;let Q=B+","+N;d.visited.includes(Q)||d.visited.push(Q);let z=r(B,N);if(e.path&&z!=="p"&&z!=="G"&&(d.offPath=!0),e.line&&!zs(z)&&(d.offLine=!0),z==="~")throw d.burned=!0,h(k._id,"lava"),new dt("lava","Ouch, lava! The robot stopped at "+Ei(d)+".");if(z==="*"){i.add(Q),d.gems++,h(k._id,"gem",{gem:Q}),C("gem");return}h(k._id,"move")}function D(k){if(++A>Ko)throw new dt("runaway","Runaway! I stopped the robot after "+Ko+" steps.");switch(k.op){case"forward":case"back":for(let L=0;L<k.n;L++){if(++A>Ko)throw new dt("runaway","Runaway! I stopped the robot after "+Ko+" steps.");T(k,k.op==="forward"?1:-1)}return;case"turn":{let L=k.dir==="around"?2:1;d.d=(d.d+(k.dir==="left"?3:L))%4;let q=d.x+","+d.y;d.turnsAt[q]=(d.turnsAt[q]||0)+L,h(k._id,"turn",{dir:k.dir});return}case"repeat":if(k.n)for(let L=0;L<k.n;L++)L&&A++,h(k._id,"check"),y(k.do);else for(;!w(k.until);){if(++A>Ko)throw new dt("runaway","Runaway! I stopped the robot after "+Ko+" steps.");h(k._id,"check"),y(k.do)}return;case"if":h(k._id,"check"),y(w(k.cond)?k.then:k.else||[]);return;case"cast":if(!u[k.name])throw new dt("error","Make the spell \u201C"+k.name+"\u201D before you use it.");if(S>8)throw new dt("runaway","Runaway! A spell keeps using itself.");d.casts++,h(k._id,"check"),S++;try{y(u[k.name])}finally{S--}return;case"light":d.light=k.value,h(k._id,"fx",{fx:"light"});return;case"sound":h(k._id,"fx",{fx:k.value});return;case"wait":h(k._id,"fx",{fx:"wait",beats:Math.min(4,k.n||1)});return;case"stop":throw new dt("stop","");case"spell":case"when":return}}let O=null;h(null,"start");try{y(t)}catch(k){if(k instanceof dt)O=k;else throw k}v();let f=l[l.length-1];Object.assign(f,{darkSeen:d.darkSeen,darkBad:d.darkBad});let g=O&&O.kind!=="stop",m=Ii(e,t,f,!0),b=!g&&m.every(k=>k==="pass"),x;if(b)x="\u2714 Mission complete!";else if(g)x=O.msg;else{let k=m.findIndex(L=>L!=="pass");x="\u2718 "+e.checks[k].t+" \u2014 stopped at "+Ei(f)+"."}return{frames:l,ok:b,line:x,halt:O?O.kind:null,end:f,checks:m}}var Di=(e,t)=>{for(let o of e){t(o);for(let a of["do","then","else"])o[a]&&Di(o[a],t)}};function eh(e,t){let o=!1;return Di(e,a=>{a.op===t&&(o=!0)}),o}function th(e,t){let o=!1;return Di(e,a=>{let n=a.cond||a.until;n&&n.sense===t&&(o=!0)}),o}function Ii(e,t,o,a){let n=e.map[o.y]&&e.map[o.y][o.x]==="G";return e.checks.map(i=>{switch(i.k){case"moved":return o.moved?"pass":a?"fail":"todo";case"goal":return n?"pass":a?"fail":"todo";case"onPath":return o.offPath?"fail":a&&o.moved?"pass":a?"fail":"todo";case"onLine":return o.offLine?"fail":a&&o.moved?"pass":a?"fail":"todo";case"noLava":return o.burned?"fail":a&&o.moved?"pass":a?"fail":"todo";case"cells":return i.cells.every(([r,c])=>o.visited.includes(r+","+c))?"pass":a?"fail":"todo";case"home":return o.moved&&o.x===e.start[0]&&o.y===e.start[1]?"pass":a?"fail":"todo";case"uses":return eh(t,i.op)?"pass":"fail";case"cond":return th(t,i.sense)?"pass":"fail";case"gems":return o.gems>=i.n?"pass":a?"fail":"todo";case"bumps":return o.bumps>=i.n?"pass":a?"fail":"todo";case"casts":return o.casts>=i.n?"pass":a?"fail":"todo";case"spins":return e.spinCells.every(([r,c])=>(o.turnsAt[r+","+c]||0)>=4)?"pass":a?"fail":"todo";case"lightDark":return o.darkBad?"fail":o.darkSeen&&(a||!0)?"pass":a?"fail":"todo"}return"todo"})}var oh=["You are the ROBOT LAB translator in a coding app for a 9-year-old. A friendly grid robot follows a list of steps.",'Turn the player\u2019s words (their "song") into steps. Do what the words say, even if it will not solve the mission. Never add steps they did not ask for.','Answer ONLY with JSON, no other text: {"steps":[...],"say":"one short kid-friendly sentence"} ("say" is optional).',"Step schema (use exactly these keys):",'{"op":"forward","n":1-10} {"op":"back","n":1-10} {"op":"turn","dir":"left"|"right"|"around"}','{"op":"repeat","n":1-10,"do":[steps]} or {"op":"repeat","until":COND,"do":[steps]}','{"op":"if","cond":COND,"then":[steps],"else":[steps]} (else optional)','{"op":"wait","n":1-10} {"op":"light","value":"on"|"off"|"red"|"blue"|"green"|"yellow"|"purple"} {"op":"sound","value":"beep"|"chime"|"tada"} {"op":"stop"}','{"op":"spell","name":"lowercase letters","do":[steps]} defines a reusable spell (top level only); {"op":"cast","name":"..."} uses it after it is defined.','{"op":"when","event":"bump"|"gem","do":[steps]} runs when the robot bumps a wall or picks up a gem (top level only).','COND = {"sense":"wall"|"lava"|"line"|"gem"|"goal"|"dark"|"color","color":"red"|"blue"|"green"|"yellow"|"purple" (only for color),"not":true (optional)}.',"wall, lava, line and gem look at the square ahead; goal (the star), dark and color look at the square under the robot.",'If the words make no sense for a robot, answer {"steps":[],"say":"..."} with a gentle question. Never ask for personal information.'].join(`
`),Li=new Map;async function ah(e,t){let o=e.n+"|"+t;if(Li.has(o))return Li.get(o);let a="Mission "+e.n+": "+e.q+`
The player\u2019s song:
`+t,n=await kt({role:"edit",system:oh,messages:[{role:"user",content:a}],maxTokens:1500}),i=String(n&&n.text||""),r=null;try{let l=i.indexOf("{"),h=i.lastIndexOf("}");l>=0&&h>l&&(r=JSON.parse(i.slice(l,h+1)))}catch{r=null}let c=r?Yu(r):{ok:!1},d=c.ok?c:null;return d&&Li.set(o,d),d}var sh="http://www.w3.org/2000/svg";function Y(e,t,...o){let a=document.createElementNS(sh,e);for(let[n,i]of Object.entries(t||{}))i!=null&&a.setAttribute(n,i);for(let n of o.flat())n&&a.appendChild(typeof n=="string"?document.createTextNode(n):n);return a}var Ya=280,nh=()=>V().robot||{},Mi={};function $l(e){return Y("g",{class:"rl-bot-art"},Y("ellipse",{cx:0,cy:6,rx:40,ry:40,fill:"rgba(30,40,20,.18)"}),Y("rect",{x:-44,y:-20,width:13,height:38,rx:5,fill:"#3d405b"}),Y("rect",{x:31,y:-20,width:13,height:38,rx:5,fill:"#3d405b"}),Y("circle",{r:35,fill:"#c98b4a",stroke:"#6b4423","stroke-width":5}),Y("circle",{r:25,fill:"#e3b77f",stroke:"#9c6b3a","stroke-width":2}),Y("path",{d:"M-25 0 H25 M0 -25 V25",stroke:"#9c6b3a","stroke-width":2,opacity:.5}),...[0,60,120,180,240,300].map(t=>Y("circle",{cx:30*Math.cos(t*Math.PI/180),cy:30*Math.sin(t*Math.PI/180),r:2.6,fill:"#6b4423"})),Y("polygon",{points:"-11,-36 11,-36 0,-54",fill:"#ffd166",stroke:"#8a5a12","stroke-width":3,"stroke-linejoin":"round"}),Y("circle",{cx:0,cy:-14,r:13,fill:"#1b263b"}),Y("circle",{cx:0,cy:-15,r:7.5,fill:"#4cc9f0",class:"rl-eye"}),Y("circle",{cx:2,cy:-17,r:2.4,fill:"#fff"}),Y("circle",{class:"rl-halo",cx:0,cy:12,r:58,fill:"transparent"}),Y("circle",{class:"rl-lamp",cx:0,cy:12,r:8,fill:"#6c757d",stroke:"#2b2d42","stroke-width":2}),e?Y("path",{d:"M0 35 V44",stroke:"#6b4423","stroke-width":4}):null)}function ec(){try{return(_s("hero")||[]).filter(e=>e&&e.id)}catch{return[]}}function qi(){let e=V().robotLook;if(!e||e==="robot")return null;let t=ec().find(o=>o.id===e);return t&&t.url||null}function tc(e){return Y("g",{class:"rl-bot-art rl-look"},Y("circle",{class:"rl-halo",cx:0,cy:0,r:60,fill:"transparent"}),Y("circle",{r:40,fill:"#fff8e7",stroke:"#c98b4a","stroke-width":6}),Y("polygon",{points:"-12,-38 12,-38 0,-58",fill:"#ffd166",stroke:"#8a5a12","stroke-width":3,"stroke-linejoin":"round"}),Y("circle",{class:"rl-lamp",cx:0,cy:40,r:8,fill:"#6c757d",stroke:"#2b2d42","stroke-width":2}))}function oc(e){let t="rlclip"+Math.random().toString(36).slice(2,8);return Y("g",{class:"rl-face"},Y("clipPath",{id:t},Y("circle",{r:34})),Y("image",{href:e,x:-36,y:-36,width:72,height:72,"clip-path":"url(#"+t+")",preserveAspectRatio:"xMidYMid slice"}))}function Ul(e){return Y("svg",{class:"rl-portrait",viewBox:"-70 -70 140 140",role:"img","aria-label":"The robot"},e?Y("g",{},tc(e),oc(e)):$l(!0))}var ih={on:"#fff3b0",red:"#ff4d6d",blue:"#4dabf7",green:"#69db7c",yellow:"#ffd43b",purple:"#c084fc"};function rh(e){let t=e.map.length,o=e.map[0].length,a=100,n=Y("svg",{class:"rl-arena",viewBox:"-44 -44 "+(o*a+52)+" "+(t*a+52),role:"img","aria-label":"The robot arena, "+o+" by "+t+" squares"}),i=Y("g",{}),r=Y("g",{}),c={};n.append(Y("rect",{x:-44,y:-44,width:o*a+52,height:t*a+52,rx:26,fill:"#fff8e7"}));for(let w=0;w<o;w++)n.append(Y("text",{x:w*a+50,y:-12,"text-anchor":"middle",class:"rl-lbl"},String(w+1)));for(let w=0;w<t;w++)n.append(Y("text",{x:-22,y:w*a+60,"text-anchor":"middle",class:"rl-lbl"},String(w+1)));let d=(w,v)=>w<0||v<0||w>=o||v>=t?"#":e.map[v][w];for(let w=0;w<t;w++)for(let v=0;v<o;v++)n.append(Y("rect",{x:v*a,y:w*a,width:a,height:a,fill:(v+w)%2?"#a8e08a":"#9fd97e"}));for(let w=0;w<t;w++)for(let v=0;v<o;v++){let y=e.map[w][v],C=v*a,T=w*a,D=C+50,O=T+50;if(y==="#"&&i.append(Y("rect",{x:C+5,y:T+5,width:90,height:90,rx:16,fill:"#7d8597",stroke:"#5c677d","stroke-width":4}),Y("rect",{x:C+16,y:T+14,width:68,height:30,rx:10,fill:"#979dac"}),Y("circle",{cx:C+72,cy:T+70,r:9,fill:"#6b9e4a",opacity:.8})),y==="w"&&i.append(Y("rect",{x:C,y:T,width:a,height:a,fill:"#4cb5f5"}),Y("path",{d:"M"+(C+14)+" "+(T+40)+" q 12 -10 24 0 t 24 0 t 24 0 M"+(C+14)+" "+(T+68)+" q 12 -10 24 0 t 24 0 t 24 0",stroke:"#d0ebff","stroke-width":5,fill:"none","stroke-linecap":"round"})),y==="p"&&i.append(Y("rect",{x:C+8,y:T+8,width:84,height:84,rx:20,fill:"#efdfb8",stroke:"#c9a96e","stroke-width":4})),y==="d"&&i.append(Y("rect",{x:C,y:T,width:a,height:a,fill:"#2b2d42"}),Y("circle",{cx:C+25,cy:T+30,r:3,fill:"#8d99ae"}),Y("circle",{cx:C+70,cy:T+65,r:2.5,fill:"#8d99ae"})),y==="~"&&i.append(Y("rect",{x:C,y:T,width:a,height:a,fill:"#ff6b35"}),Y("circle",{cx:C+30,cy:T+35,r:13,fill:"#ffb703"}),Y("circle",{cx:C+68,cy:T+64,r:16,fill:"#ffb703"}),Y("circle",{cx:C+70,cy:T+28,r:6,fill:"#ffd166"})),y==="H"&&i.append(Y("rect",{x:C+10,y:T+10,width:80,height:80,rx:18,fill:"#ffd6a5",stroke:"#e8a35a","stroke-width":4}),Y("path",{d:"M"+(C+30)+" "+(T+52)+" L"+(C+50)+" "+(T+32)+" L"+(C+70)+" "+(T+52)+" V"+(T+74)+" H"+(C+30)+" Z",fill:"#e8a35a"})),/[gyv]/.test(y)&&i.append(Y("rect",{x:C+8,y:T+8,width:84,height:84,rx:20,fill:{g:"#38d9a9",y:"#ffd43b",v:"#b197fc"}[y],stroke:"#fff","stroke-width":5})),e.line&&zs(y)){i.append(Y("circle",{cx:D,cy:O,r:17,fill:"#343a40"}));for(let f=0;f<4;f++)zs(d(v+Uo[f],w+Vo[f]))&&i.append(Y("rect",{x:D-17+(Uo[f]>0?17:Uo[f]<0?-50:0),y:O-17+(Vo[f]>0?17:Vo[f]<0?-50:0),width:Uo[f]?50:34,height:Vo[f]?50:34,fill:"#343a40"}));(y==="r"||y==="b")&&i.append(Y("circle",{cx:D,cy:O,r:27,fill:y==="r"?"#e63946":"#3a86ff",stroke:"#fff","stroke-width":5}))}if(y==="G"&&(e.fairy?r.append(Y("g",{transform:"translate("+D+" "+O+")"},Y("g",{class:"rl-goal"},Y("ellipse",{cx:-18,cy:-8,rx:16,ry:10,fill:"#e7f5ff",stroke:"#74c0fc","stroke-width":3}),Y("ellipse",{cx:18,cy:-8,rx:16,ry:10,fill:"#e7f5ff",stroke:"#74c0fc","stroke-width":3}),Y("circle",{r:15,fill:"#99e9f2",stroke:"#fff","stroke-width":4}),Y("circle",{cx:-4,cy:-4,r:4,fill:"#fff"})))):r.append(Y("polygon",{class:"rl-goal",points:lh(D,O,38,16),fill:"#ffd43b",stroke:"#e0a82e","stroke-width":5,"stroke-linejoin":"round"}))),y==="*"){let f=Y("polygon",{class:"rl-gem",points:[[D,O-34],[D+18,O-16],[D+18,O+16],[D,O+34],[D-18,O+16],[D-18,O-16]].map(g=>g.join(",")).join(" "),fill:"#2fbf71",stroke:"#14532d","stroke-width":4});c[v+","+w]=f,r.append(f)}}n.append(i,r);let l=qi(),h=Y("g",{},l?tc(l):$l(!1)),u=Y("g",{class:"rl-bot"+(l?" has-look":"")},h,l?oc(l):null),p=Y("g",{});n.append(u,p);let A={x:e.start[0],y:e.start[1],a:e.start[2]*90},I=w=>{u.setAttribute("transform","translate("+(w.x*a+50)+" "+(w.y*a+50)+")"),h.setAttribute("transform","rotate("+w.a+")")},S=w=>{let v=ih[w];u.querySelector(".rl-lamp").setAttribute("fill",v||"#6c757d"),u.querySelector(".rl-halo").setAttribute("fill",v||"transparent"),u.querySelector(".rl-halo").setAttribute("opacity",v?.35:0)};return I(A),{svg:n,gems:c,reset(){A={x:e.start[0],y:e.start[1],a:e.start[2]*90},I(A),S("off"),u.classList.remove("burn");for(let w of Object.values(c))w.style.opacity="";p.textContent=""},pose:()=>A,place:w=>{A=w,I(w)},setLight:S,burn(){u.classList.add("burn")},mark(w,v,y){p.append(Y("circle",{class:y,cx:w*a+50,cy:v*a+50,r:44,fill:"none","stroke-width":8}))},note(w,v,y){let C=Y("text",{x:w*a+50,y:v*a-4,"text-anchor":"middle",class:"rl-note"},y);p.append(C),setTimeout(()=>C.remove(),600)}}}function lh(e,t,o,a){let n=[];for(let i=0;i<10;i++){let r=-Math.PI/2+i*Math.PI/5,c=i%2?a:o;n.push((e+c*Math.cos(r)).toFixed(1)+","+(t+c*Math.sin(r)).toFixed(1))}return n.join(" ")}function js(e,t,o,a,n){return new Promise(i=>{let r=performance.now(),c=!1,d=()=>{c||(c=!0,n()&&a(t),i())},l=h=>{if(c||!n())return d();let u=Math.min(1,(h-r)/o),p=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;a({x:e.x+(t.x-e.x)*p,y:e.y+(t.y-e.y)*p,a:e.a+(t.a-e.a)*p}),u<1?requestAnimationFrame(l):d()};requestAnimationFrame(l),setTimeout(d,o+80)})}var ch=e=>new Promise(t=>setTimeout(t,e));function ac(e,t,o=[]){let a=Number(o&&o[0]);return a>=1&&a<=10?uh(e,t,a):dh(e,t)}function dh(e,t){Ae("hub");let o=nh(),a=Ka.find(h=>!o[h.n]),n=Ka.filter(h=>o[h.n]).length,i=s("div",{class:"learn-bar rl-bar",role:"group","aria-label":n+" of 10 missions done"},Ka.map(h=>M(String(h.n),()=>t("#/robot/"+h.n),"ld"+(o[h.n]?" done":a&&a.n===h.n?" now":""),{"aria-label":"Mission "+h.n,disabled:!o[h.n]&&!(a&&a.n===h.n)}))),r=ec(),c=s("div",{class:"rl-hero"},Ul(qi())),d=null;if(r.length){let h=r.some(u=>u.id===V().robotLook)?V().robotLook:"robot";d=Ce([{id:"robot",label:"Robot",emoji:"\u{1F916}"}].concat(r.map(u=>({id:u.id,label:u.label,css:u.url?'url("'+u.url+'") center / contain no-repeat, linear-gradient(180deg, #e9f7ff, #f6f0dc)':null,emoji:u.url?null:"\u{1F9B8}"}))),h,u=>{let p=V();p.robotLook=u,me(p),W(c).append(Ul(qi()))},{label:"Robot look",cls:"rl-looks"})}let l=a?ie("\u25B6  Mission "+a.n,()=>t("#/robot/"+a.n),"primary mega rl-go"):ie("\u21BB  Play again",()=>t("#/robot/1"),"primary mega rl-go");W(e).append(be({name:"robot",nav:t,back:()=>t("#/home"),title:"Robot Lab",q:a?null:"You finished all 10 missions!",say:a?"Teach the robot with your own words.":null,body:[c,d,i,s("div",{class:"kid-row"},l)]}))}function uh(e,t,o){let a=Ka[o-1];Ae("hub");let n=!1,i=!1,r=!1,c=!1,d=null,l={},h="words";t.onLeave=()=>{n=!0};let u=()=>!n,p=rh(a),A=s("p",{class:"rl-result",role:"status","aria-live":"polite"},"\xA0"),I=(J,le)=>{A.textContent=J||"\xA0",A.className="rl-result"+(le?" "+le:"")},S=s("textarea",{class:"kid-input rl-song",rows:3,maxlength:600,placeholder:"forward 3, turn right","aria-label":"Your robot song",spellcheck:"false"});S.value=Mi[o]||"";let w=s("div",{class:"rl-blocks","aria-label":"Your steps"}),v=a.checks.map(J=>s("div",{class:"rl-ck"},s("span",{class:"ci-box"},"\u2610"),s("span",{class:"ci-t"},J.t))),y=s("div",{class:"rl-checks"},v),C=J=>J.forEach((le,de)=>{let oe=v[de];oe.className="rl-ck "+le,oe.querySelector(".ci-box").textContent=le==="pass"?"\u2714":le==="fail"?"\u2718":"\u2610"}),T=[],D=S.value,O=0,f=0,g=(J,le)=>{W(w),l={};let de=0;w.dataset.source=le||"words";let oe=ue=>{ue._id=++de;let ut=s("div",{class:"rl-b rl-"+Zu[ue.op],"data-id":ue._id},s("div",{class:"rl-bh"},s("span",{class:"rl-bi","aria-hidden":"true"},Ju[ue.op]),s("span",{class:"rl-bt"},Uu(ue)))),ne=ue.do||ue.then;return ne&&ne.length&&ut.append(s("div",{class:"rl-kids"},ne.map(oe))),ue.else&&ue.else.length&&ut.append(s("div",{class:"rl-else"},"otherwise"),s("div",{class:"rl-kids"},ue.else.map(oe))),l[ue._id]=ut,ut};J&&J.length?w.append(...J.map(oe)):w.append(s("p",{class:"rl-empty"},"Your steps show up here."))},m=()=>{let J=Je(S.value).text;if(!J.trim()){d=null,g(null),I("");return}try{d=Kl(J).steps,g(d,"words"),I("")}catch(le){if(d=null,le instanceof We)I(le.message,"err");else throw le}};S.addEventListener("input",()=>{let J=Date.now();J-O>1200&&T.push(D),O=J,D=S.value,Mi[o]=S.value,x.disabled=!T.length,clearTimeout(f),f=setTimeout(()=>{!i&&u()&&m()},180)}),S.addEventListener("keydown",J=>{J.key==="Enter"&&(J.ctrlKey||J.metaKey)&&(J.preventDefault(),L())});let b=ie("\u25B6 Run",()=>L(),"primary rl-run"),x=ie("\u21B6 Undo",()=>{i||!T.length||(S.value=T.pop(),D=S.value,Mi[o]=S.value,O=0,x.disabled=!T.length,m(),F("click"))},"rl-undo");x.disabled=!0;let k=ie("\u{1F4A1} Hint",()=>{let J=e.querySelector(".kid-say");J&&(J.textContent=a.hint),F("fairy")},"rl-hint");async function L(){if(i||c)return;we("active");let J=Je(S.value).text;if(!J.trim()){I("Write a song first, like: forward 3.","err"),F("soft");return}i=!0,b.disabled=!0;let le=null,de="";h="words";try{if(Vt()){I("\u{1F916} Reading your song\u2026");try{let ue=await ah(a,J);ue&&(le=ue.steps,de=ue.say,h="ai")}catch{}if(!u())return}if(!le)try{le=Kl(J).steps}catch(ue){if(!(ue instanceof We))throw ue;I(ue.message,"err"),F("soft");return}if(d=le,g(le,h),aa())try{p.svg.scrollIntoView({block:"nearest",behavior:"smooth"})}catch{}let oe=$u(a,le);if(ee("robot-run",{mission:o,ok:oe.ok,ai:h==="ai",steps:oe.frames.length}),I(de?"\u{1F916} "+de:"Running\u2026"),await q(oe,le),!u())return;I(oe.line,oe.ok?"ok":"err"),C(oe.checks),oe.ok?N():(r=!0,F("soft"),oe.halt!=="bump"&&oe.halt!=="lava"&&oe.halt!=="runaway"&&oe.halt!=="error"&&p.mark(oe.end.x,oe.end.y,"rl-stopmark"))}finally{i=!1,u()&&(b.disabled=c)}}async function q(J,le){p.reset();for(let ne of Object.values(l))ne.classList.remove("now","in");C(Ii(a,le,J.frames[0],!1));let de=0,oe=!1,ue=J.halt==="runaway"?24:1/0,ut=a.start[0]===0&&a.start[1]===0;for(let ne of J.frames){if(!u())return;if(ne.kind==="start"||(B(ne.id),ne.kind==="check"))continue;if(++de>ue)break;let Le=p.pose();if(ne.kind==="move"||ne.kind==="gem"||ne.kind==="lava"){if(await js(Le,{x:ne.x,y:ne.y,a:Le.a},Ya,p.place,u),ne.kind==="gem"){let Dt=p.gems[ne.gem];Dt&&(Dt.style.opacity="0"),F("rupee")}ne.kind==="lava"&&(p.burn(),F("soft")),ne.x===0&&ne.y===0&&!ut&&!oe&&(oe=!0,Ee("robot_corner"))}else if(ne.kind==="turn"){let Dt=ne.dir==="left"?-90:ne.dir==="right"?90:180;await js(Le,{x:Le.x,y:Le.y,a:Le.a+Dt},Ya,p.place,u)}else if(ne.kind==="bump"){let ao={x:Le.x+(ne.bx-Le.x)*.22,y:Le.y+(ne.by-Le.y)*.22,a:Le.a};F("soft"),await js(Le,ao,Ya/2,p.place,u),await js(ao,{x:Le.x,y:Le.y,a:Le.a},Ya/2,p.place,u)}else ne.kind==="fx"&&(ne.fx==="light"?p.setLight(ne.light):ne.fx!=="wait"&&(p.note(ne.x,ne.y,"\u266A"),F(ne.fx==="tada"?"win":ne.fx==="chime"?"ok":"fairy")),await ch(Ya*(ne.beats||1)));C(Ii(a,le,ne,!1))}B(null),(J.halt==="bump"||J.halt==="lava")&&p.mark(J.end.x,J.end.y,"rl-stopmark")}function B(J){for(let oe of w.querySelectorAll(".rl-b.now, .rl-b.in"))oe.classList.remove("now","in");let le=J&&l[J];if(!le)return;le.classList.add("now");let de=le.parentElement&&le.parentElement.closest(".rl-b");for(;de;)de.classList.add("in"),de=de.parentElement&&de.parentElement.closest(".rl-b")}function N(){c=!0,F("win");let J=V();J.robot=J.robot||{},J.robot[o]={at:Date.now()},me(J);let le=Object.keys(J.robot).filter(de=>Ka.some(oe=>String(oe.n)===de)).length;Qa("robots",le),we("finished",{kind:"mission",id:o}),r&&we("comeback",{why:"fixed"}),setTimeout(()=>{u()&&Q()},1100)}function Q(){let J=s("img",{class:"chest-big",src:X("item.chest"),alt:"Treasure chest"});setTimeout(()=>{J.src=X("item.chestOpen"),J.classList.add("open"),F("chest")},400);let le=Ce(a.refl.map((de,oe)=>({id:String(oe),label:de,emoji:["\u{1F4A1}","\u{1F914}","\u{1F636}"][oe]})),null,de=>{ee("reflection",{lessonId:"robot"+o,q:"What did you learn?",chip:a.refl[Number(de)],good:de==="0"}),F(de==="0"?"ok":"soft"),setTimeout(()=>t("#/robot"),500)},{label:"What did you learn?",cls:"refl"});W(e).append(be({name:"robot-"+o+"-done",nav:t,back:()=>t("#/robot"),dots:[o,10],q:"What did you learn?",say:"Make it yours: use it in your next song!",body:[J,le]}))}let z=s("div",{class:"rl-stage"},p.svg,A),re=s("div",{class:"rl-side"},S,s("div",{class:"kid-row rl-btns"},b,x,k),w,y);W(e).append(be({name:"robot-"+o,nav:t,back:()=>t("#/robot"),dots:[o,10],q:a.q,say:a.say,wide:!0,body:[s("div",{class:"rl-wrap"},z,re)]})),m()}_e();Pe();Fe();var hh="Fan art inspired by The Legend of Zelda: Ocarina of Time. Not affiliated with or endorsed by Nintendo.",Qi="0000",Ys=0;function sc(e,t){if(Date.now()<Ys)return Wi(e,t);let o=ro.get(),a=La(),n=!a&&(!o||o.mustChange),i=s("input",{class:"inp pin",type:"password",inputmode:"numeric",maxlength:4,autocomplete:"off",placeholder:"\u2022\u2022\u2022\u2022","aria-label":"PIN"}),r=s("p",{class:"muted"},a?"Enter the family PIN (the one set in the Family Hub).":n?"First visit: the starting PIN is 0000. You\u2019ll choose your own PIN next.":"Enter the 4-digit parent PIN."),c=async()=>{let h=i.value.trim();if(!/^\d{4}$/.test(h)){r.textContent="Please enter 4 digits.";return}if(!(a?await Re().checkPin(h):n?h===Qi&&(!o||o.hash===await io(Qi)||o.mustChange):await io(h)===o.hash)){r.textContent="That PIN isn\u2019t right.",i.value="";return}if(n)return nc(e,t,!0);Ys=Date.now()+10*6e4,Wi(e,t)};i.addEventListener("keydown",h=>{h.key==="Enter"&&c()});let d=je("Parent corner","#/home",t);W(e).append(s("div",{class:"parent scene-plain"},d,s("div",{class:"card-panel pin-card"},s("h2",null,"\u{1F512} Grown-ups only"),r,i,M("Unlock",c,"primary big"))));let l=$n(d);t.onLeave=()=>l(),setTimeout(()=>i.focus(),50)}function nc(e,t,o){let a=s("input",{class:"inp pin",type:"password",inputmode:"numeric",maxlength:4,placeholder:"New PIN","aria-label":"New PIN"}),n=s("input",{class:"inp pin",type:"password",inputmode:"numeric",maxlength:4,placeholder:"Again","aria-label":"Repeat new PIN"}),i=s("p",{class:"muted"},o?"Choose your own 4-digit PIN (not 0000). The player shouldn\u2019t know it.":"Choose a new 4-digit PIN."),r=async()=>{if(!/^\d{4}$/.test(a.value)||a.value!==n.value){i.textContent="Both PINs must match and be 4 digits.";return}if(a.value===Qi){i.textContent="0000 is the starting PIN. Pick a different one.";return}ro.set({hash:await io(a.value),mustChange:!1,setAt:Date.now()}),Ys=Date.now()+10*6e4,pe("PIN saved."),Wi(e,t)};W(e).append(s("div",{class:"parent scene-plain"},je("Parent corner","#/home",t),s("div",{class:"card-panel pin-card"},s("h2",null,"Set your PIN"),i,a,n,M("Save PIN",r,"primary big")))),setTimeout(()=>a.focus(),50)}var ph={vague_prompt:"Vague prompt (growing: being specific)",too_many_changes:"Too many changes at once (growing: one change at a time)",didnt_test:"Didn\u2019t test (growing: testing first)",didnt_read_error:"Didn\u2019t read the error (growing: reading clues)",gave_up_fast:"Gave up too fast (growing: sticking with it)"};async function Wi(e,t){let o=[["report","Report"],["rewards","Rewards"],["ai","AI & key"],["data","Backup"],["settings","Settings"],["family","Family sync"],["about","About"]],a=()=>{},n="report",i=s("div",{class:"parent-body"}),r=s("div",{class:"tabs",role:"tablist"},o.map(([h,u])=>M(u,()=>{n=h,c()},"tab",{role:"tab","data-tab":h})));async function c(){r.querySelectorAll(".tab").forEach(h=>h.classList.toggle("on",h.dataset.tab===n)),W(i),n==="report"&&await gh(i),n==="ai"&&wh(i),n==="rewards"&&mh(i),n==="data"&&bh(i),n==="settings"&&vh(i,e,t),a(),a=()=>{},n==="family"&&(a=fh(i)),n==="about"&&i.append(s("div",{class:"card-panel"},s("h3",null,"About Code Quest"),s("p",null,"Code Quest teaches vibe coding (building software by describing it to an AI) and game making, step by step. All progress stays in this browser."),s("p",{class:"credit"},hh),s("p",{class:"small muted"},"Music is original. Fonts: SIL Open Font License. Version "+(window.CQ_VERSION||"dev")+"."),M("How to install",()=>t("#/help"),"ghost")))}let d=je("Parent corner","#/home",t);W(e).append(s("div",{class:"parent scene-plain"},d,s("div",{class:"row end"},M("Lock",()=>{Ys=0,t("#/home")},"ghost small")),r,i));let l=$n(d);t.onLeave=()=>{l(),a()},c()}function fh(e){let t=s("div",{class:"fs-connect-host"}),o=Ma();e.append(s("div",{class:"card-panel"},s("h3",null,"Family sync"),s("p",null,"Set everything up once in the Family Hub on the grown-up\u2019s laptop; this laptop picks it up: the PIN, rewards, the look and the AI key. His progress, games and lessons show on the grown-up\u2019s dashboard."),t,o.length?s("p",{class:"small warn"},"\u2601 Sync paused for "+o.join(", ")+": too big to sync. Everything is still saved on this laptop."):null,s("p",{class:"small muted fs-offnote",hidden:Ea()},"Not connected: Code Quest keeps working on its own, exactly as before.")));let a=Gr(t),n=e.querySelector(".fs-offnote"),i=setInterval(()=>{n&&(n.hidden=Ea())},1e3);return()=>{clearInterval(i),a()}}function mh(e){let t=Qe(),o=s("div",{class:"fw-parent-host"});e.append(s("div",{class:"card-panel"},s("h3",null,"Family Wallet"),s("p",null,"Code Quest earns Power shards (Math Arena: Wisdom, Language Quest: Courage). A reward costs a full Triforce. Gold Skulltulas each give +1 shard. Rupees are shared by all the apps and buy cosmetic items and maker packs in the Hyrule Market."),s("p",{class:"small muted"},"Shared by Math Arena, Language Quest and Code Quest on this browser."),s("p",{class:"small"},"Gold Skulltulas found in Code Quest: "+Object.keys(t.found).length+" of "+xt.length+".")),o),yo()?o.append(s("div",{class:"card-panel"},s("p",{class:"fs-readonly"},Is),s("p",{class:"small muted"},"Approving a ticket with the PIN still works on this laptop, in the Treasure Wallet."))):Al(o)}async function gh(e){let t=V(),[o,a,n,i,r,c,d,l,h,u,p,A]=await Promise.all([Ye("prompt"),Ye("reflection"),Ye("mistake"),Ye("coach"),U.all("projects"),Ye("override"),Ye("privacy"),Ye("complete"),Ye("spotted"),Ye("microedit"),Ye("v2idea"),Ye("v2change")]),I=r.filter(g=>g.v2),S=Object.keys(t.learn||{}).length,w=l.length?Math.round(c.length/l.length*100):0,v=h.length?"how he caught the AI being wrong (he did it "+h.length+" time"+(h.length>1?"s":"")+")":l.length?"his favorite thing he built, and the song (prompt) that made it":'the first lesson, and what a "song" for the AI is',y=ct("vibe"),C=ct("game"),T=g=>g.filter(m=>t.done[m.id]).length,D={};for(let g of n)D[g.kind]=(D[g.kind]||0)+1;let O=t.quiz.answered?Math.round(t.quiz.correct/t.quiz.answered*100)+"%":"\u2014",f=g=>(Wo.find(m=>m.id===g)||{}).title||g||"Workshop";e.append(s("div",{class:"stat-grid"},$e("Games made",String(I.length)),$e("Learn the magic",S+" / 10"),$e("Vibe Coding Trail (classic)",T(y)+" / "+y.length),$e("Game Builder Trail (classic)",T(C)+" / "+C.length),$e("Prompts played",String(o.length)),$e("Quiz",t.quiz.answered+" answered, "+O+" right"),$e("Treasures",(t.items||[]).length+" of "+fo.length),$e("Projects",String(r.length))),s("div",{class:"card-panel ask-line"},s("b",null,"\u{1F4AC} Ask him to show you\u2026 "),v+"."),s("div",{class:"card-panel"},s("h3",null,"Games he designed"),s("p",{class:"small muted"},'In the kid screens games run only as demos. "Send to phone" here opens the game on a phone with a QR code.'),I.length?s("table",{class:"tbl games-tbl"},s("tr",null,s("th",null,"Game"),s("th",null,"Idea"),s("th",null,"Built by"),s("th",null,"Versions"),s("th",null,"When"),s("th",null,"Phone")),I.sort((g,m)=>m.updatedAt-g.updatedAt).slice(0,20).map(g=>s("tr",null,s("td",null,g.name),s("td",null,g.design&&g.design.idea||""),s("td",null,g.source==="ai"?"AI (checked)":"Practice build"),s("td",null,String(g.versions||1)),s("td",null,Tt(g.updatedAt)),s("td",null,M("\u{1F4F1} Send to phone",async()=>{let m=await it(g.id),b=m.length?m[m.length-1].code:"";Ol(g,b,g.source==="ai"?null:g.design)},"tiny"))))):s("p",{class:"muted"},"None yet."),p.length?s("p",{class:"small"},"Ideas he typed: ",p.filter(g=>g.text).slice(0,8).map(g=>"\u201C"+g.text+"\u201D").join(", ")||"(he picked idea cards)"):null,A.length?s("p",{class:"small"},"Changes he asked for: ",A.slice(0,10).map(g=>"\u201C"+g.change+"\u201D").join(", ")):null),s("div",{class:"card-panel"},s("h3",null,"Checks and safety"),s("p",null,"\u201CIt works for me\u201D overrides: "+c.length+" in "+l.length+" finished lessons ("+w+"%). ",w>20?s("b",{class:"warn"},"Over 20%: worth sitting with him while he tests."):s("span",{class:"muted"},"Fine (under 20%).")),s("p",null,"Personal info removed from songs: "+d.length+(d.length?" ("+Array.from(new Set(d.flatMap(g=>g.found||[]))).join(", ")+")":"")+"."),s("p",null,"Times he caught the AI being wrong: "+h.length+" \u2022 values he changed himself in the code: "+u.length+".")),s("div",{class:"card-panel"},s("h3",null,"Growing habits"),s("p",{class:"small muted"},"Counted automatically as growth moments. The player never sees these as mistakes."),s("ul",{class:"mistakes"},Object.entries(ph).map(([g,m])=>{let b=n.find(x=>x.kind===g&&x.detail);return s("li",null,s("b",null,m+": "+(D[g]||0)),b?s("div",{class:"small muted"},"e.g. \u201C"+String(b.detail).slice(0,90)+"\u201D"):null)}))),s("div",{class:"card-panel"},s("h3",null,"Recent prompts"),o.length?s("table",{class:"tbl"},s("tr",null,s("th",null,"When"),s("th",null,"Lesson"),s("th",null,"Prompt"),s("th",null,"Ver."),s("th",null,"By")),o.slice(0,40).map(g=>s("tr",null,s("td",null,Tt(g.at)),s("td",null,f(g.lessonId)),s("td",null,g.prompt,g.issues&&g.issues.length?s("div",{class:"small warn"},"Navi noticed: "+g.issues.join(", ")):null),s("td",null,"v"+g.version),s("td",null,{ai:"AI",mock:"Practice",guess:"AI guessed",me:"Typed by him",template:"Remix"}[g.source]||g.source)))):s("p",{class:"muted"},"No prompts yet.")),s("div",{class:"card-panel"},s("h3",null,"Navi\u2019s coaching questions"),i.length?s("ul",{class:"small"},i.slice(0,15).map(g=>s("li",null,"\u201C"+g.prompt+"\u201D \u2192 ",s("i",null,g.question)))):s("p",{class:"muted"},"None yet.")),s("div",{class:"card-panel"},s("h3",null,"Why? reflections"),a.length?s("ul",null,a.slice(0,30).map(g=>s("li",null,s("b",null,f(g.lessonId)+": "),g.q+" \u2192 ",s("i",null,[g.chip,g.text].filter(Boolean).join(" / ")),g.good?"":s("span",{class:"small warn"}," (worth talking about)")))):s("p",{class:"muted"},"None yet.")),s("div",{class:"card-panel"},s("h3",null,"Projects and versions"),r.length?s("ul",null,r.sort((g,m)=>m.updatedAt-g.updatedAt).slice(0,30).map(g=>s("li",null,g.name+" \u2014 "+(g.versions||1)+" versions, "+Tt(g.updatedAt)+" ",M("Versions",()=>yh(g),"tiny ghost")))):s("p",{class:"muted"},"None yet.")))}async function yh(e){let t=await it(e.id);Me({title:e.name,body:s("div",{class:"ver-list"},t.slice().reverse().map(o=>s("div",{class:"ver"},s("b",null,"v"+o.n)," ",s("span",{class:"small"},o.prompt?"\u201C"+o.prompt+"\u201D":o.reply),s("div",{class:"small muted"},(o.source||"")+" \u2022 "+Tt(o.createdAt))))),actions:[{label:"Close"}]})}var $e=(e,t)=>s("div",{class:"stat card-panel"},s("div",{class:"stat-val"},t),s("div",{class:"stat-label"},e));function wh(e){let t=te(),o=s("input",{class:"inp",type:"password",placeholder:Kt()?"Saved: \u2022\u2022\u2022\u2022"+Po().slice(-4):"Paste your Anthropic API key (sk-ant-...)",autocomplete:"off","aria-label":"API key"}),a=s("p",{class:"small"}),n=s("input",{class:"inp",value:t.models.coach,"aria-label":"Coach model"}),i=s("input",{class:"inp",value:t.models.edit||qe.edit,"aria-label":"Edit model"}),r=s("input",{class:"inp",value:t.models.build,"aria-label":"Build model"}),c=s("input",{class:"inp",type:"number",min:"0",step:"0.1",value:String(t.dailyCapUSD),"aria-label":"Daily cap in dollars"}),d=s("input",{class:"inp",value:t.apiBase,"aria-label":"API base URL"}),l=s("input",{type:"checkbox",checked:t.aiOn!==!1}),h=qn(),u=mr(),p=vs(),A=M("Test key",async()=>{a.textContent="Testing...";try{let S=await va();n.value=S.coach,i.value=S.edit,r.value=S.build;let w=await kt({role:"coach",system:"Reply with the single word OK.",messages:[{role:"user",content:"Say OK"}],maxTokens:600,timeoutMs:3e4});a.textContent="It works! The AI said: "+w.text.slice(0,40)+" \u2022 Models picked: fast "+S.coach+" \u2022 strong "+S.build+"."}catch(S){a.textContent=S.message}},"ghost"),I=()=>{let S=te();S.models={coach:n.value.trim()||qe.coach,edit:i.value.trim()||qe.edit,build:r.value.trim()||qe.build},S.dailyCapUSD=Math.max(0,Number(c.value)||0),S.apiBase=d.value.trim()||Pt.apiBase,S.aiOn=l.checked,ye(S),pe("Saved.")};e.append(s("div",{class:"card-panel"},s("h3",null,"AI key"),s("p",{class:"small"},"With a key, the real AI builds exactly what the player asks (small edits with a fast model, a stronger model when a check fails), and free builds work. Without a key, all lessons, quizzes and the template playground still work in practice mode."),s("div",{class:"key-steps"},s("b",null,"Set up a safe key (5 minutes):"),s("ol",null,s("li",null,"In the Anthropic Console, create a separate workspace just for the family apps (a spend limit can\u2019t be set on the Default workspace)."),s("li",null,"Set a LOW monthly spend limit on that workspace, for example $5\u201310. This is the real protection."),s("li",null,"Create an API key inside that workspace (workspace-scoped) and paste it here."))),s("p",{class:"small muted"},"The key stays in this browser only (localStorage \u201C"+ka+"\u201D), shared with the other family apps on this site. Note: any page on the same site (sina2jp.github.io) can read it, so the Console spend limit is what really protects you. It is never put in backups, and the player\u2019s apps run in a locked sandbox that cannot read it."),yo()?s("p",{class:"fs-readonly"},"\u{1F511} "+(Kt()?"Set in Family Hub. ":"No key from the Family Hub yet. ")+Is):o,yo()?s("div",{class:"row"},A):s("div",{class:"row"},M("Save key",async()=>{let S=o.value.trim();if(!/^sk-/.test(S)){a.textContent="That doesn\u2019t look like an Anthropic key (it starts with sk-).";return}Mn(S),o.value="",o.placeholder="Saved: \u2022\u2022\u2022\u2022"+S.slice(-4),a.textContent="Key saved. Finding the newest models...";try{let w=await va();n.value=w.coach,i.value=w.edit,r.value=w.build,a.textContent="Key saved. Models: fast "+w.coach+" \u2022 strong "+w.build+"."}catch(w){a.textContent="Key saved. "+w.message}},"primary"),A,M("Remove key",async()=>{await Wt("Remove the AI key from this browser? (Other family apps here use it too.)","Remove")&&(Mn(""),o.placeholder="Paste your Anthropic API key (sk-ant-...)",a.textContent="Removed.")},"ghost danger-text")),a,s("label",{class:"switch-row"},s("span",null,"AI turned on"),l)),s("div",{class:"card-panel"},s("h3",null,"Usage"),s("div",{class:"stat-grid"},$e("Code Quest today","$"+h.cost.toFixed(3)),$e("All family apps today","$"+p.cost.toFixed(3)),$e("Today tokens",(h.inTok+h.outTok).toLocaleString()),$e("This month (Code Quest)","$"+u.cost.toFixed(2)),$e("Songs left today",String(Ro()))),s("div",{class:"meter"},s("div",{class:"meter-fill",style:{width:Math.min(100,t.dailyCapUSD?p.cost/t.dailyCapUSD*100:0)+"%"}})),s("p",{class:"small"},"The daily cap counts what ALL family apps spent today (shared record \u201CfamilyApps.usage.v1\u201D), so three apps can\u2019t spend three caps. Set the same cap in each app. The monthly spend limit on the key in the Anthropic Console is the real protection."),s("p",{class:"small muted"},"Estimated from token counts: "+t.models.coach+" $"+xa(t.models.coach).join(" / $")+", "+(t.models.edit||qe.edit)+" $"+xa(t.models.edit||qe.edit).join(" / $")+", "+t.models.build+" $"+xa(t.models.build).join(" / $")+" per million input / output tokens."),s("label",null,"Daily cap (USD, 0 = no cap)"),c),s("div",{class:"card-panel"},s("h3",null,"Models"),s("label",null,"Prompt coach and explanations (fast)"),n,s("label",null,"Small code edits (fast)"),i,s("label",null,"Stronger builder (when a check fails, or a whole new file)"),r,M("Reset to defaults",()=>{n.value=qe.coach,i.value=qe.edit,r.value=qe.build},"ghost small"),s("details",null,s("summary",null,"Advanced"),s("label",null,"API base URL"),d)),M("Save AI settings",I,"primary big"))}function bh(e){let t=te(),o=s("p",{class:"small"});e.append(s("div",{class:"card-panel"},s("h3",null,"Backup"),s("p",null,"Last backup: "+Tt(t.lastBackupAt)+(t.buildsSinceBackup?" \u2022 "+t.buildsSinceBackup+" builds since then":"")),s("p",{class:"small muted"},"A backup file has all projects, versions, progress and the report. It never contains the AI key or the PIN. Keep it in iCloud Drive or Downloads; use it to move to another device too."),M("\u2B07 Download backup",async()=>{try{let a=await sn();st("code-quest-backup-"+new Date().toISOString().slice(0,10)+".json",JSON.stringify(a),"application/json");let n=te();n.lastBackupAt=Date.now(),n.buildsSinceBackup=0,ye(n),o.textContent="Backup downloaded."}catch(a){o.textContent="Backup failed: "+a.message}},"primary"),M("Import a backup",async()=>{let a=await oa(".json,application/json");if(!a)return;let n;try{n=JSON.parse(await a.text())}catch{o.textContent="That file isn\u2019t a readable backup.";return}let i=as(n);if(i){o.textContent=i;return}if(await Wt("Replace everything on this device with the backup from "+new Date(n.exportedAt).toLocaleString()+" ("+n.db.projects.length+" projects, "+n.db.versions.length+" versions)? This can\u2019t be undone.","Replace"))try{await nn(n),pe("Backup restored."),setTimeout(()=>location.reload(),600)}catch(c){o.textContent="Restore failed: "+c.message}},"ghost"),o),s("div",{class:"card-panel"},s("h3",null,"Storage"),s("p",{class:"small"},"Projects and versions: IndexedDB \u201CcodeQuest.db\u201D. Settings: localStorage keys starting with \u201CcodeQuest.\u201D."),kh()))}function kh(){let e=s("p",{class:"small muted"},"Checking...");return navigator.storage&&navigator.storage.estimate?navigator.storage.estimate().then(t=>{e.textContent="Used about "+Math.round((t.usage||0)/1024)+" KB of "+Math.round((t.quota||0)/1048576)+" MB available."}):e.textContent="",e}function vh(e,t,o){let a=te(),n=s("select",{class:"inp",onChange:r=>{let c=te();c.difficulty=r.target.value,ye(c),pe("Saved.")}},[["auto","Auto (adapts to the player)"],["sprout","Sprout: more hints"],["hero","Hero: normal"],["master","Master: fewer hints, tighter bosses"]].map(([r,c])=>s("option",{value:r,selected:a.difficulty===r},c))),i=s("input",{class:"inp",value:a.nickname,maxlength:16});e.append(s("div",{class:"card-panel"},s("h3",null,"Learning"),s("label",null,"Difficulty"),n,s("label",{class:"switch-row"},s("span",null,"Unlock all lessons (skip ahead)"),s("input",{type:"checkbox",checked:!!a.unlockAll,onChange:r=>{let c=te();c.unlockAll=r.target.checked,ye(c)}})),s("label",null,"Player nickname"),i,M("Save nickname",()=>{let r=te();r.nickname=i.value.trim().replace(/[<>]/g,"").slice(0,16),ye(r),pe("Saved.")},"ghost small")),s("div",{class:"card-panel"},s("h3",null,"Look and sound"),yo()?s("p",{class:"small fs-readonly"},Is):s("div",{class:"chips"},Object.values(Gt).map(r=>M(r.name,()=>{let c=te();c.skin=r.id,ye(c),gt(r.id),pe("Look changed.")},"chip")))),s("div",{class:"card-panel"},s("h3",null,"PIN and reset"),La()?s("p",{class:"small fs-readonly"},Wr):M("Change PIN",()=>nc(t,o,!1),"ghost"),M("Reset all progress",async()=>{if(await Wt("Erase all progress, projects and the report on this device? Download a backup first if you might want it.","Erase everything")){for(let r of["projects","versions","log","kv"])await U.clear(r);localStorage.removeItem("codeQuest.progress.v1"),pe("Progress erased."),o("#/home")}},"ghost danger-text")))}window.FamilyWallet&&Qs(e=>xl(e));var cc=/^(make|learn|robot)/;["pointerdown","keydown"].forEach(e=>window.addEventListener(e,()=>{let t=document.querySelector("[data-kid]");t&&cc.test(t.dataset.kid)&&we("active",{screen:t.dataset.kid})},{passive:!0,capture:!0}));window.CQ_VERSION="202611270952";var ve=document.getElementById("app"),oo=e=>String(e||"").toLowerCase().replace(/[^a-z0-9]/g,"");function xh(){let e=window.HyruleKit,t=window.HK_PACK||{};if(!e||!e.skins)return!1;let o=l=>{if(!l)return null;if(typeof l=="string")return t[l]||null;let h=Object.keys(l).filter(u=>/^\d+$/.test(u));if(h.length){let u=h.filter(p=>t[l[p]]).sort((p,A)=>Number(A)-Number(p));return u.length?t[l[u[0]]]:null}for(let u of Object.values(l)){let p=o(u);if(p)return p}return null},a=(l,h)=>{let u=oo(h);return(l||[]).find(p=>oo(p.id)===u)||(l||[]).find(p=>oo(p.id).includes(u)||u.includes(oo(p.id)))},n=l=>{if(!l)return null;for(let h of["bust","portrait","icon","image","battle","full","poses","art"]){let u=o(l[h]);if(u)return u}return null},i=()=>window.innerHeight>window.innerWidth*1.2,r=l=>l&&l.bg?o(i()?l.bg.tall:l.bg.wide)||o(l.bg.wide)||o(l.bg.tall):null,c=l=>e.skins[l==="original"?"grove":"hyrule"]||null;Ji({art(l,h){let u=c(h);if(!u)return null;let[p,A]=l.split(".");if(l==="char.link")return o(u.hero&&u.hero.bust&&u.hero.bust.happy);if(l==="char.linkThinking")return o(u.hero&&u.hero.bust&&u.hero.bust.thinking);if(l==="char.linkCheer")return o(u.hero&&u.hero.bust&&u.hero.bust.cheering);if(l==="char.linkFull")return o(u.hero&&u.hero.full&&u.hero.full.happy);if(l==="char.navi")return o(u.guide&&u.guide.poses&&u.guide.poses.idle);if(l==="char.naviAlert")return o(u.guide&&u.guide.poses&&u.guide.poses.alert);if(p==="char")return n(a(u.mentors,A)||(h==="original"?(u.mentors||[])[0]:null));if(p==="boss"||p==="bossDefeated"){let I=a(u.bosses,A);if(!I&&h==="original"){let S=a((e.skins.hyrule||{}).bosses,A);S&&(I=(u.bosses||[]).find(w=>w.order===S.order))}return I?p==="boss"?n(I):o(I.defeated):null}if(l==="item.rupee")return o(u.currency&&u.currency.denominations&&u.currency.denominations[0]&&u.currency.denominations[0].icon);if(l==="item.rupeeBlue")return o(u.currency&&u.currency.denominations&&u.currency.denominations[1]&&u.currency.denominations[1].icon);if(l==="item.heartContainer"||l==="item.heart")return o(u.heart&&u.heart.container);if(l==="item.chest")return o(u.chest&&u.chest.closed);if(l==="item.chestOpen")return o(u.chest&&u.chest.open);if(l==="item.key")return o(u.key&&u.key.small);if(l==="item.ocarina")return o(u.items&&(u.items.ocarina_fairy||u.items.ocarina));if(p==="item"&&u.items){let I=[].concat(u.items.stones||[],u.items.medallions||[]),S=a(I,A)||I.find(w=>oo(A).startsWith(oo(w.id).replace(/medallion|stone/g,"")));if(S)return n(S)||o(S);if(u.items[A])return o(u.items[A])}if(l==="bg.hub")return r((u.places||[]).find(I=>I.role==="hub")||(u.places||[])[0]);if(l==="bg.map")return r(u.map);if(p==="unitbg"){let I=Sh[A]||A,S=(u.places||[]).find(w=>oo(w.id).includes(oo(I)))||(h==="original"?(u.places||[]).find(w=>w.id==="caves"):null);return S?r(S):null}return p==="bg"?r(a(u.places,A)):null},names(l){let h=c(l);if(!h||!h.hero)return null;let u=h.words||{};return{hero:h.hero.name||"Link",fairy:h.guide&&h.guide.name||"Navi",world:u.world||h.map&&h.map.name||"Hyrule",currency:String(u.currency||h.currency&&h.currency.plural||"rupees").toLowerCase()}},gameAssets:()=>dc});let d=window.HyruleMusic;if(d&&d.play){let l={hub:"forest",map:"field",boss:"boss",village:"village",victory:"victory","lesson:deku":"forest","lesson:dodongo":"fire","lesson:jabu":"water","lesson:forest":"forest","lesson:shadow":"shadow","lesson:spirit":"spirit","lesson:tower":"boss","lesson:fire":"fire","lesson:water":"water","lesson:gerudo":"spirit","lesson:castle":"village"};er({play:u=>d.play(l[u]||"forest",{fade:.8}),stop:()=>d.stop&&d.stop(.4)});let h={click:"tap",ok:"correct",soft:"wrong",rupee:"rupee",chest:"chest",fairy:"select",song:"secret",boss:"unlock",win:"levelup",item:"item"};or(u=>d.sfx?d.sfx(h[u]||"tap")!==!1:!1)}return!0}var Sh={deku:"deku_tree",dodongo:"dodongo",jabu:"jabu",forest:"forest_temple",shadow:"shadow",spirit:"spirit",tower:"ganon",fire:"fire",water:"water",gerudo:"spirit",castle:"ganon"},dc={};function ic(){let e=window.HyruleKit,t=window.HK_PACK||{};if(!e||!e.skins)return;let o=e.skins.hyrule,a=u=>{if(!u)return null;let p=Object.keys(u).filter(A=>t[u[A]]).sort((A,I)=>A-I);return p.length?t[u[p[0]]]:null},n={},i=(u,p)=>{p&&(n[u]=p)};i("link",a(o.hero&&o.hero.full&&o.hero.full.happy)),i("navi",a(o.guide&&o.guide.poses&&o.guide.poses.idle)),i("fairy",n.navi);let r=o.currency&&o.currency.denominations||[],c={green:0,blue:1,red:2,purple:3,gold:4};for(let[u,p]of Object.entries(c))r[p]&&i("rupee_"+u,a(r[p].icon));i("rupee",n.rupee_green),["green","blue","red","gold","purple"].forEach((u,p)=>i("gem"+p,n["rupee_"+u])),i("heart",a(o.heart&&o.heart.container)),i("chest",a(o.chest&&o.chest.closed)),i("chest_open",a(o.chest&&o.chest.open)),i("key",a(o.key&&o.key.small));let d=(o.places||[])[0];d&&d.bg&&(i("bg.forest",a(d.bg.wide)),i("bg.temple",n["bg.forest"]));let l=u=>(o.places||[]).find(p=>p.id===u);for(let[u,p]of[["bg.temple","forest_temple"],["bg.fire","fire_temple"],["bg.water","water_temple"],["bg.shadow","shadow_temple"]]){let A=l(p);A&&A.bg&&i(u,a(A.bg.wide))}let h=u=>(o.bosses||[]).find(p=>p.id===u);for(let[u,p]of[["ganondorf","ganondorf"],["gohma","gohma"],["darklink","dark_link"]]){let A=h(p);A&&i(u,a(A.battle))}dc=n,nr(n)}function Pi(){let e=document.documentElement.style,t=X("bg.hub"),o=X("bg.map"),a=n=>n&&/^data:image\/(webp|svg)/.test(n);e.setProperty("--bg-hub",a(t)?'url("'+t+'")':"none"),e.setProperty("--bg-map",a(o)?'url("'+o+'")':"none")}function fe(e,t){if(fe.onLeave){try{fe.onLeave()}catch{}fe.onLeave=null}t||location.hash===e?Ks():location.hash=e}async function Ks(){try{await Ah()}catch(e){console.error(e),window.CQ_SHOW_ERROR&&window.CQ_SHOW_ERROR("Render error: "+(e&&e.message),e&&e.stack)}setTimeout(()=>{try{Rr()}catch{}},0)}async function Ah(){if(fe.onLeave){try{fe.onLeave()}catch{}fe.onLeave=null}let e=te(),t=location.hash||"#/home";if(t.startsWith("#play="))return document.body.dataset.screen="play",gi(ve,fe,t.slice(6));if(t.startsWith("#playd="))return document.body.dataset.screen="play",gi(ve,fe,t.slice(7),a=>po(a));let o=t.slice(2).split("/");if(window.scrollTo(0,0),document.body.dataset.screen=o[0]||"home",fe.gear=()=>ql(fe),wl(fe),we("screen",{name:o[0]||"home",learning:cc.test(o[0]||"")}),document.documentElement.classList.toggle("kid-mode",!["trail","lesson","quiz","gallery","workshop","build","ocarina","parent","help","classic"].includes(o[0])),document.body.classList.toggle("kid-mode",!["trail","lesson","quiz","gallery","workshop","build","ocarina","parent","help","classic"].includes(o[0])),!e.nickname&&o[0]!=="parent"&&o[0]!=="help")return Dl(ve,fe);switch(o[0]){case"make":return Pl(ve,fe,o.slice(1));case"learn":return o[1]?Fl(ve,fe,o[1]):_l(ve,fe);case"game":return Bl(ve,fe,o[1]);case"games":return Si(ve,fe);case"classic":return Gs(ve,fe);case"secrets":return pi(ve,fe);case"wallet":return kl(ve,fe,hi);case"market":return vl(ve,fe);case"robot":return ac(ve,fe,o.slice(1));case"trail":return il(ve,fe,o[1]==="game"?"game":"vibe");case"lesson":{let a=Wo.find(n=>n.id===o[1]);return a?Ir(ve,a,fe):Gs(ve,fe)}case"quiz":return rl(ve,fe);case"gallery":return ll(ve,fe);case"workshop":return hl(ve,fe);case"build":return pl(ve,fe,o[1]);case"ocarina":return V().ocarina?fl(ve,fe):Gs(ve,fe);case"parent":return sc(ve,fe);case"help":return ml(ve,fe);default:return Si(ve,fe)}}window.addEventListener("hashchange",Ks);var rc=!1;tn(e=>{if(rc||!os())return;rc=!0;let t=s("div",{class:"save-warn",role:"alert"},s("b",null,"Saving isn\u2019t working on this device. "),"Your work may not be kept. ",M("Download backup",()=>{location.hash="#/parent"},"tiny"),M("\u2715",()=>t.remove(),"tiny ghost",{"aria-label":"Dismiss"}));document.body.prepend(t),console.warn("Code Quest save problem:",e&&e.message)});function lc(){if(document.querySelector(".preview-note"))return;let e=s("div",{class:"preview-note",role:"status"},"Preview mode: progress won\u2019t be saved here. ",M("\u2715",()=>e.remove(),"tiny ghost",{"aria-label":"Dismiss"}));document.body.prepend(e)}function Th(){let e=te();(e.buildsSinceBackup||0)>=15&&Date.now()-(e.lastBackupRemindAt||0)>3*864e5&&(e.lastBackupRemindAt=Date.now(),ye(e),pe("Grown-up tip: it\u2019s been a while. Download a backup in the Parent corner."))}window.CQ_DEBUG={secrets:fi,store:{getProgress:V,saveProgress:me,getSettings:te,saveSettings:ye,db:U},family:{indexGames:Ca,summaryData:Jn,oversize:Ma},design:{newDesign:ja,checksFor:Lt},probe(e,t){return new Promise(o=>{let a=document.createElement("div");a.style.cssText="position:fixed;left:-3000px;top:0;width:400px;height:300px",document.body.appendChild(a);let n=[],i=[],r=He(a,{onLog:(l,h)=>n.push(h),onError:l=>i.push(l),onLoad:async()=>null,onSave:()=>{}}),c=r.run(e),d={sandbox:c.getAttribute("sandbox"),srcdoc:c.hasAttribute("srcdoc"),src:c.getAttribute("src"),csp:(c.srcdoc.match(/Content-Security-Policy" content="([^"]+)"/)||[])[1]};setTimeout(()=>{r.destroy(),a.remove(),o({logs:n,errors:i,attrs:d})},t||2500)})},share:e=>Na(e),stress(e,t){return new Promise(o=>{let a=document.createElement("div");a.style.cssText="position:fixed;left:0;top:0;width:300px;height:200px;opacity:0;pointer-events:none;z-index:-1",document.body.appendChild(a);let n={runaway:null,errors:[],frames:0,t0:Date.now()},i=He(a,{onError:r=>n.errors.push(r),onRunaway:r=>{n.runaway=r,n.at=Date.now()-n.t0},onLoop:()=>n.errors.push("loop-guard")});i.run(e),setTimeout(()=>{n.frames=a.querySelectorAll("iframe").length,n.stoppedCard=!!a.querySelector(".sandbox-stopped"),i.destroy(),a.remove(),o(n)},t||4e3)})}};function Bi(){window.__stage="boot",window.__cqLog&&window.__cqLog("app.js running");let e=document.getElementById("poster");e&&e.remove();let t=te(),o=xh();gt(Fr()||t.skin||"hyrule"),o&&ic(),Pi(),window.addEventListener("resize",()=>{clearTimeout(Bi.rt),Bi.rt=setTimeout(Pi,200)}),co(t);let a=()=>{if(tr(),window.HyruleMusic&&window.HyruleMusic.unlock)try{window.HyruleMusic.unlock()}catch{}};["pointerdown","keydown","touchend"].forEach(n=>window.addEventListener(n,a,{passive:!0})),document.addEventListener("click",n=>{let i=n.target.closest&&n.target.closest("button");i&&!i.disabled&&!i.classList.contains("cmd")&&F("click")},!0),window.__stage="render",window.__cqLog&&window.__cqLog("first render"),Promise.resolve(Ks()).then(()=>{window.__stage="mounted",window.__cqLog&&window.__cqLog("mounted")}).catch(n=>{window.CQ_BOOT_OUT&&window.CQ_BOOT_OUT("Render failed: "+(n&&n.message))}).then(()=>{try{Hr({version:window.CQ_VERSION,onLookChange:()=>{ic(),Pi()},rerenderRoute:()=>Ks()})}catch{}}),Th();try{"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}on().then(n=>{(!os()||!n)&&lc()}).catch(()=>lc())}try{Bi()}catch(e){window.CQ_SHOW_ERROR&&window.CQ_SHOW_ERROR("Boot error: "+(e&&e.message),e&&e.stack)}})();
