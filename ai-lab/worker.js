// মডেল এই ব্রাউজারেই চলে। লেখা কোনো সার্ভারে যায় না, শুধু মডেলের ফাইল Hugging Face থেকে নামে।
import {AutoTokenizer,AutoModelForCausalLM,TextStreamer,InterruptableStoppingCriteria,pipeline,env} from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";
env.allowLocalModels=false;
let M={},gpu=null,f16=false,toks={},cur=null,model=null,last=null,emb=null;
const stop=new InterruptableStoppingCriteria();
const device=async()=>{if(gpu!=null)return;gpu=false;try{const a=await navigator.gpu?.requestAdapter();if(a){gpu=true;f16=a.features.has("shader-f16")}}catch(e){}};
const prog=(id,files={})=>p=>{if(p.status!="progress"||!p.total)return;files[p.file]=[p.loaded,p.total];const v=Object.values(files);postMessage({id,type:"progress",loaded:v.reduce((a,x)=>a+x[0],0),total:v.reduce((a,x)=>a+x[1],0)})};
const tok=(k,cb)=>toks[k]??=AutoTokenizer.from_pretrained(M[k].id,{revision:M[k].rev,progress_callback:cb}).catch(e=>{delete toks[k];throw e});
const load=async(k,cb)=>{
  await device();const t=await tok(k,cb);if(cur==k)return t;
  if(model){const m=model;model=null;cur=null;await m.dispose()}
  if(M[k].gpuOnly&&!gpu)throw Error("nogpu");
  model=await AutoModelForCausalLM.from_pretrained(M[k].id,{revision:M[k].rev,dtype:gpu?(f16?"q4f16":"q4"):M[k].cpu,device:gpu?"webgpu":"wasm",progress_callback:cb});cur=k;return t};
const top=(T,n=8)=>{const L=last.logits,mx=last.max;let s=0;const t=Math.max(T,.05);for(let i=0;i<L.length;i++)s+=Math.exp((L[i]-mx)/t);return last.top.slice(0,n).map(i=>({id:i,text:last.t.decode([i]),p:Math.exp((L[i]-mx)/t)/s}))};
const ops={
  async init({models,cpu}){M=models;if(cpu)gpu=false;await device();return{gpu,f16}},
  async tokens({key,text},cb){const t=await tok(key,cb),ids=t.encode(text,{add_special_tokens:false}),out=[];let done="",hold=0;
    for(let i=0;i<ids.length;i++){hold++;const s=t.decode(ids.slice(0,i+1),{clean_up_tokenization_spaces:false});if(s.endsWith("\ufffd")&&i<ids.length-1)continue;out.push({text:s.slice(done.length),n:hold});done=s;hold=0}
    return{count:ids.length,parts:out,ids}},
  async load({key},cb){await load(key,cb);return{gpu}},
  async next({key,text,T},cb){const t=await load(key,cb),a=performance.now(),o=await model(t(text)),[,n,v]=o.logits.dims;
    let d=o.logits.data;if(!(d instanceof Float32Array))d=Float32Array.from(o.logits.to("float32").data);const L=d.slice((n-1)*v,n*v);let mx=-1/0;for(const x of L)if(x>mx)mx=x;
    const sp=new Set(t.all_special_ids),best=[];for(let i=0;i<L.length;i++){if(sp.has(i)||best.length>=40&&L[i]<=L[best[39]])continue;let j=best.length;while(j&&L[best[j-1]]<L[i])j--;best.splice(j,0,i);if(best.length>40)best.pop()}
    last={logits:L,max:mx,top:best,t};return{list:top(T),vocab:v,ms:performance.now()-a}},
  async heat({T}){return{list:top(T)}},
  async chat({key,text,T,max=120},cb,id){const t=await load(key,cb);stop.reset();let n=0,a=0;
    const inp=t.apply_chat_template([{role:"user",content:text}],{add_generation_prompt:true,return_dict:true,enable_thinking:false});
    const st=new TextStreamer(t,{skip_prompt:true,skip_special_tokens:true,callback_function:s=>postMessage({id,type:"text",s}),token_callback_function:()=>{n++;a||=performance.now()}});
    const b=performance.now();await model.generate({...inp,max_new_tokens:max,do_sample:T>0,...(T>0?{temperature:T,top_k:50}:{}),repetition_penalty:1.1,streamer:st,stopping_criteria:stop});
    return{n,sec:(performance.now()-b)/1000}},
  async meaning({texts},cb){await device();emb??=await pipeline("feature-extraction",M.e5.id,{revision:M.e5.rev,dtype:"q8",device:"wasm",progress_callback:cb}).catch(e=>{emb=null;throw e});
    const o=(await emb(texts.map(s=>"query: "+s),{pooling:"mean",normalize:true})).tolist();return{sim:o.slice(1).map(v=>v.reduce((a,x,i)=>a+x*o[0][i],0))}}
};
let q=Promise.resolve();
onmessage=({data:d})=>{if(d.op=="stop"){stop.interrupt();return}
  q=q.then(async()=>{try{postMessage({id:d.id,type:"done",r:await ops[d.op](d,prog(d.id),d.id)})}catch(e){postMessage({id:d.id,type:"error",e:String(e?.message||e)})}})};
