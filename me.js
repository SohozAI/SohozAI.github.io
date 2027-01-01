// অগ্রগতির আইডি। গেম, রেস বা কোর্স শুরু করলে নিজে তৈরি হয়। নাম, ফোন নম্বর বা ইমেইল লাগে না, রাখাও হয় না।
{
const A=location.hostname=="sohozai.github.io"?"https://count.onedss.services":"http://"+location.hostname+":8098",AB="ABCDEFGHJKMNPQRSTUVWXYZ23456789",
K={ai:"aiPack",cyber:"cyber-pack-v1",decision:"decision-course-v1",gis:"gis-course-v1",services:"service-course-v1",excel:"excel-course-v1",writing:"writing-course-v1",procurement:"procurement-course-v1"};
const rd=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},wr=(k,v)=>{try{localStorage.setItem(k,typeof v=="string"?v:JSON.stringify(v));return true}catch(e){return false}},raw=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const fix=i=>String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,""),show=i=>i.replace(/(.{4})(?=.)/g,"$1-"),ok=i=>i.length==12&&[...i].every(c=>AB.includes(c));
const id=()=>{const i=fix(raw("me-id"));return ok(i)?i:""};
const data=()=>{const c={};for(const k in K){const d=Object.entries(rd(K[k],{})?.done||{}).filter(x=>x[1]).map(x=>x[0]);if(d.length)c[k]=d.sort()}const r=rd("road-v1",{})||{},o={};for(const k of["seen","ep","hs","tk","sm","hq","hi","acc","dhaka","win"])if(r[k]!=null)o[k]=r[k];return{c,r:o}};
// সার্ভারের হিসাব এই যন্ত্রের সঙ্গে মেলানো: কিছুই মোছে না, শুধু যোগ হয়
const put=d=>{for(const k in d.c||{})if(K[k]){const s=rd(K[k],{})||{};s.done=s.done||{};for(const l of d.c[k])s.done[l]=s.done[l]||1;wr(K[k],s)}const q=d.r||{},r={seen:[],hi:{},...rd("road-v1",{})};r.seen=[...new Set([...r.seen,...(q.seen||[])])];for(const k of["ep","hs","tk","sm"]){r[k]=r[k]||{};for(const i in q[k]||{})r[k][i]=Math.max(r[k][i]||0,q[k][i])}r.hq={...(q.hq||{}),...(r.hq||{})};for(const i in q.hi||{})r.hi[i]=Math.min(r.hi[i]||1e9,q.hi[i]);for(const k of["acc","dhaka","win"])if(q[k])r[k]=Math.max(r[k]||0,q[k]);wr("road-v1",r)};
const post=async(b,keepalive)=>{const r=await fetch(A+"/me",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b),keepalive});if(!r.ok)throw r.status;return r.json()};
let busy=0;const sync=async(force,ka)=>{const i=id();if(!i||busy)return false;const d=data(),s=JSON.stringify(d);if(!force&&raw("me-sent")==s)return true;busy=1;try{const r=await post({id:i,d},ka);wr("me-sent",s);return r.d}catch(e){return false}finally{busy=0}};
const start=()=>{let i=id();if(i)return{id:i};const b=new Uint8Array(64);crypto.getRandomValues(b);i=[...b].filter(x=>x<248).slice(0,12).map(x=>AB[x%31]).join("");if(!ok(i)||!wr("me-id",i))return{id:""};sync(true);return{id:i,fresh:true}};
const restore=async v=>{const i=fix(v);if(!ok(i))return"bad";try{const r=await post({id:i,q:1});put(r.d);wr("me-id",i);await sync(true);return"ok"}catch(e){return e===404?"none":"net"}};
const wipe=async()=>{const i=id();if(i)await post({id:i,x:1});for(const k of["me-id","me-sent"])localStorage.removeItem(k)};
window.Me={id,show,start,data,put,sync,restore,wipe};
// কোর্সের পাতা: একটা পাঠ শেষ হলে বা ১৫ সেকেন্ড পড়লে আইডি তৈরি, তখন একবার ছোট একটা কার্ড
const me=document.currentScript,course=me&&me.dataset.k;
const card=i=>{const d=document.createElement("div");d.setAttribute("role","status");d.style.cssText="position:fixed;right:16px;bottom:16px;z-index:9999;max-width:min(380px,calc(100vw - 32px));background:#fff;color:#0f172a;border:2px solid #0f172a;border-radius:12px;padding:14px 16px;font:18px/1.45 Kalpurush,serif;box-shadow:0 8px 28px #0f172a33";d.innerHTML=`আপনার অগ্রগতির আইডি<b style="display:block;font:700 22px/1.5 'Times New Roman',serif;letter-spacing:.04em">${show(i)}</b>অন্য ফোন বা কম্পিউটারে এই আইডি দিলে সব পড়া ফিরে পাবেন।<span style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"></span>`;const b=(t,f,dk)=>{const x=document.createElement("button");x.type="button";x.textContent=t;x.style.cssText=`font:inherit;min-height:44px;padding:4px 14px;border-radius:9px;border:1px solid #0f172a;cursor:pointer;${dk?"background:#0f172a;color:#fff":"background:#fff;color:#0f172a"}`;x.onclick=()=>f(x);d.lastChild.append(x)};b("কপি করুন",async x=>{try{await navigator.clipboard.writeText(show(i));x.textContent="কপি হয়েছে"}catch(e){x.textContent="নিজে লিখে রাখুন"}},1);b("ঠিক আছে",()=>d.remove());document.body.append(d)};
if(window.top===window||location.pathname.endsWith("/road/")){
  if(course){let s=0;const n0=JSON.stringify(data().c[course]||[]),t=setInterval(()=>{if(document.hidden)return;if(++s>=15||JSON.stringify(data().c[course]||[])!=n0){clearInterval(t);const r=start();if(r.fresh)card(r.id)}},1000)}
  setTimeout(()=>sync(),3000);setInterval(()=>{if(!document.hidden)sync()},30000);document.addEventListener("visibilitychange",()=>{if(document.hidden)sync(false,true)});
}
}
