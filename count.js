// দৈনিক গণনা: একই ব্রাউজার দিনে একবারই ধরা হয়। কোনো নাম বা কুকি রাখা হয় না।
// data-k="ai" বা "cyber" থাকলে ১৫ সেকেন্ড পড়ার পর ওই কোর্সের পাঠক হিসেবেও ধরা হয়।
{
const A="https://abacus.jasoncameron.dev/",NS="sohozai-github-io",course=document.currentScript.dataset.k;
const day=(n=0)=>new Date(Date.now()-n*864e5).toLocaleDateString("en-CA",{timeZone:"Asia/Dhaka"});
const ask=u=>fetch(A+u).then(r=>r.ok?r.json():Promise.reject(r.status));
const hit=async k=>{
  if(location.hostname!="sohozai.github.io"||navigator.webdriver)return;
  const m="seen-"+k,d=day();
  try{if(localStorage.getItem(m)==d)return;localStorage.setItem(m,d)}catch(e){return}
  try{await ask(`hit/${NS}/${k}-${d}`)}catch(e){localStorage.removeItem(m);return}
  ask(`hit/${NS}/${k}-total`).catch(()=>{});
};
window.Count={day,hit,
  get:k=>ask(`info/${NS}/${k}`).then(j=>Math.max(0,+j.value||0)),
  ready:hit("site")};
if(course){let s=0;const t=setInterval(()=>{if(!document.hidden&&++s==15){clearInterval(t);hit(course)}},1000)}
}
