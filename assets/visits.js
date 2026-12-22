/* visitor counter: eye button in the header, counts stored in the shop's own Google Sheet */
(()=>{
const URL_="https://script.google.com/macros/s/AKfycbxJthN1xnl33k0ShRWEegh_cIBzzlmRAMHuPipA4StERVPwICd0HPvbey8H3FcjmV40dw/exec";
const host=document.querySelector("header .right");if(!host)return;
let id;try{id=localStorage.getItem("sm_vid");if(!id){id=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);localStorage.setItem("sm_vid",id);}}catch(e){return;}
const L={my:{btn:"ဝင်ကြည့်သူ မှတ်တမ်း",total:"စုစုပေါင်း ဝင်ကြည့်သူ",today:"ဒီနေ့",unit:" ယောက်",days:"နောက်ဆုံး ရက်များ"},
 en:{btn:"Visitor record",total:"Total visitors",today:"Today",unit:"",days:"Recent days"},
 ko:{btn:"방문자 기록",total:"전체 방문자",today:"오늘",unit:"명",days:"최근 날짜"}};
const css=document.createElement("style");css.textContent=`
.vis{display:inline-flex;align-items:center;gap:6px;height:40px;min-width:40px;padding:0 11px;border:1px solid #c9a86a;border-radius:999px;background:rgba(26,18,14,.75);color:#e8cf98;cursor:pointer;font:600 .82rem Montserrat,"Noto Sans Myanmar",sans-serif;white-space:nowrap}
.vis svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7}
.visBox{position:fixed;z-index:200;width:min(270px,calc(100vw - 24px));padding:16px 18px;border:1px solid #c9a86a;border-radius:14px;background:#1a120e;color:#f4ead9;box-shadow:0 18px 44px rgba(0,0,0,.6);font-family:"Noto Sans Myanmar","Noto Sans KR",sans-serif}
.visBox[hidden]{display:none}
.visBox h4{margin:0 0 6px;font:600 .86rem/1.8 "Noto Sans Myanmar","Noto Sans KR",sans-serif;color:#c9a86a}
.visBox .big{font:600 2.1rem/1.3 "Cormorant Garamond","Noto Sans Myanmar",serif;color:#e8cf98;margin:0 0 6px}
.visBox div.r{display:flex;justify-content:space-between;gap:12px;padding:5px 0;border-top:1px solid rgba(201,168,106,.25);font-size:.84rem}
.visBox small{display:block;margin-top:10px;font-size:.72rem;color:#b8a78c}
@media(max-width:600px){header .right{gap:6px}header .nav{gap:8px}.vis{padding:0 9px;gap:4px;font-size:.74rem}}`;
document.head.appendChild(css);
const btn=document.createElement("button");btn.type="button";btn.className="vis";btn.hidden=true;btn.style.display="none";
btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><b></b>';
const box=document.createElement("div");box.className="visBox";box.hidden=true;
host.prepend(btn);document.body.appendChild(box);
let data=null;
const lang=()=>L[document.documentElement.lang]||L.my;
const n=v=>Number(v||0).toLocaleString("en-US");
function draw(){if(!data)return;const l=lang();
 btn.querySelector("b").textContent=n(data.total);btn.setAttribute("aria-label",l.btn+": "+data.total);btn.title=l.btn;
 box.innerHTML=`<h4>${l.total}</h4><p class="big">${n(data.total)}${l.unit}</p><div class="r"><span>${l.today}</span><b>${n(data.today)}${l.unit}</b></div>`
  +(data.days.length?`<small>${l.days}</small>`+data.days.map(d=>`<div class="r"><span>${String(d.date).replace(/[^\d-]/g,"")}</span><b>${n(d.count)}${l.unit}</b></div>`).join(""):"");}
/* the button stays hidden until the sheet answers with real numbers */
function load(){return fetch(URL_,{method:"POST",body:JSON.stringify({action:"visit",id})}).then(r=>r.json()).then(j=>{
 if(!j||!j.ok||typeof j.total!=="number"||!Array.isArray(j.days))return;data=j;btn.hidden=false;btn.style.display="";draw();}).catch(()=>{});}
btn.onclick=e=>{e.stopPropagation();if(!box.hidden){box.hidden=true;return;}draw();box.hidden=false;
 const r=btn.getBoundingClientRect();box.style.top=r.bottom+8+"px";box.style.left=Math.max(12,Math.min(r.right-box.offsetWidth,innerWidth-box.offsetWidth-12))+"px";load();};
box.onclick=e=>e.stopPropagation();
document.addEventListener("click",()=>box.hidden=true);
addEventListener("scroll",()=>box.hidden=true,{passive:true});
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
load();
})();
