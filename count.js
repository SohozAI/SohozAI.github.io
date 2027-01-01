// দৈনিক গণনা: একই ব্রাউজার দিনে একবারই ধরা হয়। কোনো নাম বা কুকি রাখা হয় না।
// প্রতিবার পাতা খুললে সময়, আইপি ঠিকানা ও পাতার নাম সার্ভারে জমা হয়।
// data-k="ai", "cyber", "decision", "gis", "services", "excel", "writing" বা "procurement" থাকলে ১৫ সেকেন্ড পড়ার পর ওই কোর্সের পাঠক হিসেবেও ধরা হয়।
{
const self=document.currentScript,A="https://count.onedss.services/",course=self.dataset.k;
const day=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Dhaka"});
const hit=async k=>{
  if(location.hostname!="sohozai.github.io"||navigator.webdriver)return;
  const m="seen-"+k,d=day();
  try{if(localStorage.getItem(m)==d)return;localStorage.setItem(m,d)}catch(e){return}
  try{const r=await fetch(A+"hit",{method:"POST",body:new URLSearchParams({k})});if(!r.ok)throw r.status}catch(e){localStorage.removeItem(m)}
};
if(location.hostname=="sohozai.github.io"&&!navigator.webdriver)fetch(A+"hit",{method:"POST",keepalive:true,body:new URLSearchParams({k:"visit",p:location.pathname.replace("index.html","")})}).catch(()=>{});
window.Count={ready:hit("site"),stats:()=>fetch(A+"stats").then(r=>r.ok?r.json():Promise.reject(r.status))};
if(course){let s=0;const t=setInterval(()=>{if(!document.hidden&&++s==15){clearInterval(t);hit(course)}},1000)}
// অগ্রগতির আইডি
const m=document.createElement("script");m.src=self.src.replace(/count\.js.*/,"me.js?v=1");m.async=false;if(course)m.dataset.k=course;document.head.append(m)
}
