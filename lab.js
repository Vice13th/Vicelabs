"use strict";
const data = [
  {
    name:"Horizon Observatory", repo:"Horizon", field:["Satellite navigation","ناوبری ماهواره‌ای"],
    summary:["See the sky through an Android GNSS receiver and compare its readings with predicted satellite positions.","آسمان را از دریچهٔ گیرندهٔ GNSS گوشی ببینید و داده‌ها را با موقعیت پیش‌بینی‌شدهٔ ماهواره‌ها مقایسه کنید."],
    text:["Record time-stamped GNSS sessions, inspect Doppler shift and signal strength, then export the observations. Horizon uses orbital elements and SGP4/SDP4 propagation to draw the predicted sky alongside the receiver’s measurements. The Android app can run on its own.","هورایزن زمان دریافت، تغییر فرکانس داپلر و قدرت سیگنال را ثبت می‌کند. با استفاده از داده‌های مداری و مدل‌های SGP4 و SDP4، جای پیش‌بینی‌شدهٔ ماهواره‌ها را در کنار مشاهدات گوشی نشان می‌دهد. ثبت و خروجی گرفتن از داده‌ها به برد خارجی نیاز ندارد."],
    limits:["Development alpha 2.0.0-alpha.2. Galileo and SPP/WLS diagnostics cover parts of a position solution. Fusion uses rules. Full independent positioning and neural inference remain unverified.","نسخهٔ آزمایشی 2.0.0-alpha.2. محاسبات گالیله و SPP/WLS بخشی از فرایند تعیین موقعیت را پوشش می‌دهند. تحلیل تلفیقی بر اساس قواعد انجام می‌شود. موقعیت‌یابی کامل مستقل و استنتاج عصبی تأیید نشده‌اند."],
    more:["Capability notes","حدود قابلیت‌ها"], url:"blob/feature/gnss-gst-week-resolution/docs/STATUS_AND_LIMITATIONS.md"
  },
  {
    name:"QUANTA", repo:"QUANTA", field:["Embedded physics","فیزیک روی میکروکنترلر"],
    summary:["Follow a wave packet through barriers and wells on a 128 × 64 pixel Arduino display.","عبور بستهٔ موج از سدها و چاه‌های پتانسیل را روی نمایشگر کوچک آردوینو دنبال کنید."],
    text:["An Arduino UNO R3 evolves a one-dimensional wave packet across 128 cells. Eight experiments include tunnelling, resonance and the quantum bouncer. A 64-point FFT provides a second view in momentum space.","آردوینو UNO R3 رفتار بستهٔ موج یک‌بعدی را در ۱۲۸ خانه شبیه‌سازی می‌کند. هشت آزمایش از جمله تونل‌زنی، تشدید و جهش کوانتومی در دسترس‌اند. تبدیل فوریهٔ ۶۴ نقطه‌ای نمای دیگری در فضای تکانه می‌دهد."],
    limits:["This is a classical numerical simulation. Convergence and long-run stability are still being tested. The D2 long-press restart has a known issue.","این شبیه‌سازی عددی با سخت‌افزار کلاسیک اجرا می‌شود. همگرایی و پایداری بلندمدت در حال بررسی است و راه‌اندازی مجدد با نگه داشتن دکمهٔ D2 مشکل شناخته‌شده‌ای دارد."],
    more:["Build workflow","فرایند ساخت"],url:"actions/workflows/arduino-compile.yml"
  },
  {
    name:"LumenForge",repo:"Lumenforge",field:["Computational imaging","تصویربرداری محاسباتی"],
    summary:["Shape light and colour with a desktop editor that keeps every adjustment reversible.","نور و رنگ را در ویرایشگری دسکتاپ تنظیم کنید و هر تغییر را جداگانه به عقب برگردانید."],
    text:["A Windows x64 photo editor with camera profile matching, 3D LUTs, local masks and film finishing. Layered previews let you inspect how each stage changes the image.","ویرایشگر عکس ویندوز با تطبیق پروفایل دوربین، جدول رنگ سه‌بعدی، ماسک‌های موضعی و پرداخت فیلم. پیش‌نمایش لایه‌ای نشان می‌دهد در هر مرحله چه اتفاقی برای تصویر می‌افتد."],
    limits:["RAW support depends on available decoders. Proprietary camera profiles are approximate. Validation so far covers the build machine.","پشتیبانی RAW به رمزگشاهای نصب‌شده بستگی دارد. بازسازی پروفایل اختصاصی دوربین تقریبی است. آزمایش فعلی به سیستم ساخت محدود است."],
    more:["Release v2.0.0","نسخهٔ 2.0.0"],url:"releases/tag/v2.0.0"
  },
  {
    name:"GrabIt",repo:"Grabit",field:["Media acquisition","دریافت رسانه"],
    summary:["Watch a download move through engine selection, queuing, retries and completion.","مسیر دریافت یک فایل را از انتخاب موتور و صف‌بندی تا تلاش دوباره و تکمیل دنبال کنید."],
    text:["GrabIt routes media URLs to a suitable engine. A PySide6 workspace for Windows makes concurrent tasks, cancellation and retry state visible as they change.","گرب‌ایت برای هر نشانی رسانه، موتور مناسبی انتخاب می‌کند. محیط کار ویندوزی آن با PySide6 ساخته شده و وضعیت اجرای هم‌زمان، لغو و تلاش دوباره را نشان می‌دهد."],
    more:["Release v1.0.4","نسخهٔ 1.0.4"],url:"releases/tag/v1.0.4"
  },
  {
    name:"BLACKVEIL",field:["Network integrity","یکپارچگی شبکه"],
    summary:["Check how Windows routes traffic when adapters, DNS settings or network paths change.","با تغییر رابط شبکه، تنظیمات DNS یا مسیرها، رفتار ویندوز را در هدایت ترافیک بررسی کنید."],
    text:["A diagnostic tool for inspecting the active adapter, route changes, DNS and IPv6 state. It brings network evidence and process continuity into one view.","ابزاری برای بررسی رابط فعال، تغییر مسیرها و وضعیت DNS و IPv6 است. شواهد شبکه و وضعیت اجرای فرایندها را در یک نما کنار هم می‌گذارد."]
  },
  {
    name:"Cognisphere",field:["Cognitive simulation","شبیه‌سازی شناختی"],
    summary:["Trace how a simulated decision changes as memory and activation move through a graph.","اثر حافظه و فعال شدن گره‌ها را بر روند تصمیم‌گیری در یک شبیه‌سازی دنبال کنید."],
    text:["Cognisphere visualises a computational model as a changing graph. Follow the links between a memory, its activation and the next simulated choice.","کاگنیسفر مدل محاسباتی را در قالب گرافی پویا نمایش می‌دهد. می‌توانید ارتباط میان خاطره، فعال شدن آن و انتخاب بعدی مدل را ببینید."]
  }
];

const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const arrow = '<svg class="ico" aria-hidden="true"><use href="#arrow"/></svg>';
const dialog = $("#detail");
let fa = false;
let filter = "all";
const tr = pair => pair[+fa];
const icon = '<svg class="ico" aria-hidden="true"><use href="#plus"/></svg>';
const pad = i => String(i+1).padStart(2,"0");
function renderCards(){
  $("#projects").innerHTML = data.map((p,i) =>
    `<button class="card" data-project="${i}" aria-haspopup="dialog">
    <canvas width="840" height="488" aria-hidden="true"></canvas>
    <span class="tag" dir="ltr"><span>${pad(i)}</span> &nbsp;/&nbsp; ${tr(p.field)}</span>
    <span class="cardBody"><span class="topRow"><span class="projectTitle" dir="ltr">${p.name}</span>${icon}</span>
    <span class="summary">${tr(p.summary)}</span></span></button>`).join("");
  all(".card canvas").forEach(draw);
  showFilter();
}
function showFilter(){
  all(".filters button").forEach(b => b.setAttribute("aria-pressed", String(filter===b.dataset.f)));
  all(".card").forEach((card,i) => {
    card.hidden = filter!=="all" && filter!==(data[i].repo?"public":"private");
  });
}
function showDetails(i){
  const p=data[i], base="https://github.com/Vice13th/"+p.repo;
  const links=p.repo?`<div class="actions"><a class="lineLink" target="_blank" rel="noopener" href="${base}">${tr(["View source","کد پروژه"])} ${arrow}</a>
    <a class="lineLink" target="_blank" rel="noopener" href="${base}/${p.url}">${tr(p.more)} ${arrow}</a></div>`:"";
  $("#content").innerHTML=`<canvas width="840" height="488" aria-hidden="true"></canvas>
    <div class="details"><div class="mono">${tr(p.field)} &nbsp; / &nbsp; ${p.repo?tr(["Public source","کد عمومی"]):tr(["Private research","پژوهش خصوصی"])}</div>
    <h2 id="detail-title" dir="ltr">${p.name}</h2>
    <p>${tr(p.text)}</p>${p.limits?`<p class="limits">${tr(p.limits)}</p>`:""}${links}</div>`;
  draw($("#content canvas"),i);
  openDialog();
}
function openDialog(){ dialog.showModal(); dialog.scrollTop=0; }
document.addEventListener("click", e=>{
  const btn=e.target.closest("[data-project]");
  if(btn) showDetails(Number(btn.dataset.project));
  const f=e.target.closest("[data-f]");
  if(f){filter=f.dataset.f;showFilter()}
  if(!e.target.closest("#menu")) menu(false);
});
function menu(open){$("#nav").classList.toggle("open",open);$("#menu").setAttribute("aria-expanded",String(open))}
$("#menu").onclick=()=>menu(!$("#nav").classList.contains("open"));
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
$(".close").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$("#note").onclick=()=>{
  $("#content").innerHTML=`<div class="details dedication"><span style="color:var(--hot);font-size:40px">✦</span>
  <h2 id="detail-title" lang="fa" dir="rtl">برای تو</h2>
  <p lang="fa" dir="rtl">تو به آسمان نگاه کردی و از همان نگاه، یک رصدخانه ساختی.<br>این ستاره یادگاری من برای توست، برای تمام شب‌هایی که هنوز قرار است چیزی کشف کنی.</p><b>— Astra</b></div>`;
  openDialog();
};
function language(persian){
  fa=persian;
  document.documentElement.lang=fa?"fa":"en";
  document.documentElement.dir=fa?"rtl":"ltr";
  all("[data-fa]").forEach(el=>{
    el.dataset.en??=el.textContent;
    el.textContent=fa?el.dataset.fa:el.dataset.en;
  });
  const b=$("#language");
  b.textContent=fa?"EN":"فارسی";
  b.lang=fa?"en":"fa";
  b.setAttribute("aria-label",fa?"English":"فارسی");
  for(const [selector,en,ir] of [["#nav","Sections","بخش‌ها"],["#menu","Menu","منو"],[".close","Close","بستن"],[".filters","Project filter","فیلتر پروژه‌ها"],["#note","A note from Astra","یادداشتی از آسترا"]]){
    $(selector).setAttribute("aria-label",fa?ir:en);
  }
  renderCards();
}
$("#language").onclick=()=>{language(!fa);try{localStorage.setItem("vicelabs-lang",fa?"fa":"en")}catch{}};
function clock(){const now=new Date();$("#utc").dateTime=now.toISOString();$("#utc").textContent=now.toISOString().slice(11,19)+" UTC"}
clock();setInterval(clock,1000);

// Each plate uses illustrative geometry. No location or live measurements are requested.
function draw(canvas,id){
  const ctx=canvas.getContext("2d"), tau=Math.PI*2, {cos,sin,exp}=Math;
  const orange="#ff6940", white="#d7e1e9";
  let seed=31+id;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  ctx.scale(2,2);ctx.translate(210,133);
  function dot(x,y,r,c,a=1){
    ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
  }
  function line(points,c,a=1,w=.6){
    ctx.strokeStyle=c;ctx.lineWidth=w;ctx.globalAlpha=a;ctx.beginPath();
    for(const [x,y] of points)ctx.lineTo(x,y);
    ctx.stroke();
  }
  function loop(n,fn){return Array.from({length:n+1},(_,j)=>fn(j/n))}
  function beacon(x,y){
    for(let j=14;j>1;j--)dot(x,y,j,orange,.022);
    dot(x,y,2.6,orange);dot(x,y,1,"#fff");
  }
  for(let i=0;i<470;i++)dot(random()*420-210,random()*244-133,.2+random()*.55,white,random()*.45);
  if(id===0){
    ctx.rotate(-.32);
    for(let j=0;j<4900;j++){
      let v=1-j/2450,t=j*2.39996323,r=Math.sqrt(1-v*v),x=r*cos(t),z=r*sin(t);
      dot(x*78,v*78,.26+Math.abs(z)*.53,white,z<0?.08:.2+.7*(x+1)*.5);
    }
    for(let i=0;i<3;i++){
      const orbit=t=>[136*cos(t*tau),34*sin(t*tau)];
      ctx.rotate(i===0?-.2:1.08);
      line(loop(160,orbit),i===0?orange:white,i===0?.98:.55,i===0?1:.55);
      beacon(...orbit([.4,.05,.60][i]));
    }
  }
  if(id===1){
    for(let j=-20;j<=20;j++){
      const wave=t=>{
        const x=t*330-165, r=x-j*.8;
        return [x+j*1.25,j*2.7-49*exp(-r*r/5500)*cos(r*.075+j*.135)-x*.085];
      };
      line(loop(200,wave),Math.abs(j)<4?orange:white,.82-Math.abs(j)*.024,.8);
    }
  }
  if(id===2){
    ctx.rotate(-.18);
    for(let i=0;i<70;i++){
      const t=i/70;
      line([[-215,4+t*6],[-37,-4+t*7],[34,-2+t*17],[225,130*t-69]],`hsl(${255-255*t},92%,65%)`,.64,1.45);
    }
    line([[-73,59],[-3,-73],[74,59],[-73,59]],white,.95,1.15);
    line([[-3,-73],[7,39],[-73,59],[74,59],[7,39]],white,.49);
    line([[-210,10],[-37,0]],white,.95,2.7);
  }
  if(id===3){
    for(let i=-9;i<=9;i++){
      const lane=t=>[365*t-182,i*8.5*(.14+Math.pow(cos(Math.PI*t),2))+sin(t*tau)*12];
      line(loop(95,lane),i%4===0?orange:white,.55,.8);
      const [x,y]=lane(.04+.92*random());
      if(i%4===0)beacon(x,y);else dot(x,y,1.7,white);
    }
  }
  if(id===4){
    for(let j=0;j<64;j++){
      const t=j/63;
      line(loop(108,f=>{const a=tau*f;return [(64+14*sin(3*a+t*4))*cos(a)+114*t-57,(70+12*cos(4*a+5*t))*sin(a)+32*t-16]}),j===42||j===43?orange:white,j===42?1:.35+.17*cos(j/6),.6);
    }
  }
  if(id===5){
    let nodes=loop(92,()=>[random()*260-130,random()*155-77]).filter(([x,y])=>x*x/17000+y*y/6300<1.16);
    nodes.forEach(([x,y],j)=>{
      for(let k=0;k<j;k++){
        const d=Math.hypot(x-nodes[k][0],y-nodes[k][1]);
        if(d<56)line([[x,y],nodes[k]],white,.74-d/87);
      }
    });
    nodes.forEach(([x,y],j)=>{if(j%9===0)beacon(x,y);else dot(x,y,random()*2+.6,white,.88)});
  }
}
let saved=false;
try{saved=localStorage.getItem("vicelabs-lang")==="fa"}catch{}
language(saved);

