// একবার খোলা পাতা ইন্টারনেট ছাড়াও খোলে। নেট থাকলে সব সময় নতুনটাই আসে।
const C='sohozai-2',OWN=/^\/($|index\.html|(ai-training|cyber-security|decision-making|gis|services|excel|office-writing|procurement|office-tools|situations|data|ai-lab|road|me|fonts|img)\/|(count|site|me)\.js)/;
const key=u=>{const x=new URL(u);x.hash='';if(!/^\/img\//.test(x.pathname))x.search='';return x.href.replace(/index\.html$/,'')};
const put=async(r,s)=>{if(s&&s.status===200&&s.type==='basic')await(await caches.open(C)).put(key(r.url||r),s)};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('sohozai-')&&k!=C)await caches.delete(k);await clients.claim()})()));
self.addEventListener('message',e=>{const L=(e.data&&e.data.keep||[]).filter(u=>{const x=new URL(u,location);return x.origin==location.origin&&OWN.test(x.pathname)});
 e.waitUntil(Promise.all(L.map(async u=>{try{if(!await(await caches.open(C)).match(key(new URL(u,location).href))){await put(new URL(u,location).href,await fetch(u))}}catch(x){}})).then(()=>e.source&&e.source.postMessage('kept')))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||!OWN.test(u.pathname)||r.headers.has('range'))return;
 e.respondWith((async()=>{const old=await(await caches.open(C)).match(key(r.url));if(old&&/^\/(fonts|img)\//.test(u.pathname))return old;
  const net=fetch(r).then(s=>{const c=s.clone();e.waitUntil(put(r,c).catch(()=>{}));return s});net.catch(()=>{});
  try{return old?await Promise.race([net,new Promise((_,n)=>setTimeout(n,6000))]):await net}
  catch(x){if(old)return old;if(r.mode=='navigate')return new Response('<!DOCTYPE html><html lang="bn"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>ইন্টারনেট নেই</title><body style="font:20px/1.6 sans-serif;padding:40px 20px;max-width:34em;margin:auto"><h1>ইন্টারনেট নেই</h1><p>এই পাতাটি আগে খোলা হয়নি, তাই এখন দেখানো যাচ্ছে না। নেট এলে একবার খুলে রাখলে পরে নেট ছাড়াও চলবে।</p><p><a href="/">হোম পাতা</a></p>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8'}});throw x||new Error('offline')}})())});
