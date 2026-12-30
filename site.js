// সব পাতার সাধারণ কাজ: ভুল জানানো, সমাপনী পত্র, ইন্টারনেট ছাড়া খোলা
{
const me=document.currentScript.dataset,MAIL="",ISSUE="https://github.com/SohozAI/SohozAI.github.io/issues/new",en=()=>document.documentElement.dataset.lang=="en",L=(a,b)=>en()?b:a,bn=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]),you=!!me.key;
/* ভুল জানান */
let dg;const ask=()=>{dg?.remove();dg=document.createElement("dialog");dg.className="sbd";dg.setAttribute("aria-labelledby","sbh");
dg.innerHTML=`<h2 id="sbh">${L("ভুল জানান","Report a mistake")}</h2><label>${L(you?"কোথায়, কী ভুল দেখলে?":"কোথায়, কী ভুল দেখলেন?","What is wrong, and where?")}<textarea rows="5"></textarea></label><p>${L("গিটহাবে লেখাটা সবাই দেখতে পায়, অ্যাকাউন্টও লাগে। কারও নাম, এনআইডি বা ফোন নম্বর দেবেন না।","GitHub needs an account and the text is public. Do not include names, ID or phone numbers.")}</p><div class="sbr">${MAIL?`<button data-m class="p">${L("ইমেইলে পাঠান","Send by email")}</button>`:""}<button data-g${MAIL?"":' class="p"'}>${L("গিটহাবে পাঠান","Send on GitHub")}</button><button data-c>${L("লেখাটা কপি করুন","Copy the text")}</button><button data-x>${L("বন্ধ করুন","Close")}</button></div><p role="status"></p>`;
document.body.append(dg);const ta=dg.querySelector("textarea"),st=dg.querySelector("[role=status]"),sec=document.querySelector("main>section.on h2,article.ch:not([hidden]) h1")?.textContent||"",page=location.origin+location.pathname+location.hash,body=()=>`${ta.value.trim()}\n\n${L("পাতা","Page")}: ${page}${sec?`\n${L("অংশ","Section")}: ${sec}`:""}`,title=()=>L("ভুল জানানো: ","Mistake: ")+(sec||document.title);
dg.onclick=async e=>{const b=e.target.closest("button");if(!b)return;if("x"in b.dataset)return dg.close();if(!ta.value.trim()){st.textContent=L("আগে কী ভুল, লিখুন।","Write what is wrong first.");ta.focus();return}
if("g"in b.dataset)open(`${ISSUE}?title=${encodeURIComponent(title())}&body=${encodeURIComponent(body())}`,"_blank","noopener");
if("m"in b.dataset)location.href=`mailto:${MAIL}?subject=${encodeURIComponent(title())}&body=${encodeURIComponent(body())}`;
if("c"in b.dataset){try{await navigator.clipboard.writeText(body());st.textContent=L("কপি হয়েছে।","Copied.")}catch(x){ta.select();st.textContent=L("কপি হয়নি, লেখাটা নিজে কপি করুন।","Could not copy. Copy it by hand.")}}};
dg.showModal();ta.focus()};
document.addEventListener("click",e=>{if(e.target.closest("[data-err]"))ask()});
/* সমাপনী পত্র */
if(me.key){const n=+me.n,box=document.getElementById("sbc"),done=()=>{try{return Object.values(JSON.parse(localStorage.getItem(me.key)||"{}").done||{}).filter(Boolean).length}catch(e){return 0}};
const show=()=>{const ok=done()>=n;if(!ok){box.hidden=true;return}if(box.childElementCount){box.hidden=false;return}
box.innerHTML=`<h2>${bn(n)}টি ${me.u} শেষ। দারুণ!</h2><p>নামটা লিখে সমাপনী পত্র ছাপিয়ে নাও। নাম কোথাও জমা হয় না।</p><div class="sbr"><label>তোমার নাম<input maxlength="60" autocomplete="name"></label><button class="p">পত্র ছাপাও</button></div><p role="status"></p>`;box.hidden=false;
box.querySelector("button").onclick=()=>{const v=box.querySelector("input").value.trim(),st=box.querySelector("[role=status]");if(!v){st.textContent="আগে নাম লেখো।";box.querySelector("input").focus();return}st.textContent="ছাপার জানালায় “Save as PDF” নির্বাচন করলে ফাইল হিসেবেও রাখা যায়।";
document.getElementById("cert")?.remove();const c=document.createElement("div");c.id="cert";c.innerHTML=`<div><small>সহজ এআই</small><h1>সমাপনী পত্র</h1><p><b></b></p><p>“${me.t}” কোর্সের ${bn(n)}টি ${me.u} নিজে পড়ে শেষ করেছেন।</p><p class="d">${new Date().toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Dhaka"})}</p><small>sohozai.github.io${location.pathname}</small></div>`;c.querySelector("b").textContent=v;document.body.append(c);
const pg=document.createElement("style");pg.textContent="@page{size:A4 landscape;margin:0}";document.head.append(pg);const shut=[...document.querySelectorAll("details:not([open])")];document.body.classList.add("certp");
/* ফোনে ছাপা শেষ হওয়ার খবর আগেই চলে আসে, তাই পরের ছোঁয়ায় গোছানো */const tidy=()=>{["pointerdown","keydown"].forEach(k=>removeEventListener(k,tidy,true));document.body.classList.remove("certp");pg.remove();c.remove();shut.forEach(d=>d.open=false)};["pointerdown","keydown"].forEach(k=>addEventListener(k,tidy,true));setTimeout(()=>print(),60)}};
show();document.addEventListener("click",()=>setTimeout(show,60));addEventListener("hashchange",()=>setTimeout(show,60))}
/* একবার খুললে পরে ইন্টারনেট ছাড়াও খোলে */
if("serviceWorker"in navigator&&(location.hostname=="sohozai.github.io"&&!navigator.webdriver||/[?&]sw=1/.test(location.search)))addEventListener("load",async()=>{try{await navigator.serviceWorker.register("/sw.js");const r=await navigator.serviceWorker.ready;r.active.postMessage({keep:["/",location.pathname,...performance.getEntriesByType("resource").map(x=>x.name).filter(u=>u.startsWith(location.origin))]})}catch(e){}});
}
