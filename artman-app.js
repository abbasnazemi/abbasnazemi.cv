/* Artman cumulative update — additive layer, existing skeleton untouched */
(function(){
"use strict";
const WA="https://wa.me/989393938385", MAIL="hello@abbasnazemi.cv";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const icons={Home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',cutters:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 19M8.5 16.5 20 5"/>',etching:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',qa:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',contact:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/>',sample:'<path d="M20 12v9H4v-9"/><path d="M2 7h20v5H2z"/><path d="M12 21V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>'};
const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

/* menu icons + free sample + account */
const menu=$(".menu");
if(menu){
  const map=[["Home",icons.Home],["Clay Cutters",icons.cutters],["Etching",icons.etching],["Questions",icons.qa],["Contact",icons.contact]];
  $$(".menu a").forEach(a=>{const hit=map.find(m=>a.textContent.includes(m[0]));if(hit&&!a.querySelector("svg"))a.insertAdjacentHTML("afterbegin",svg(hit[1]));
    if(a.getAttribute("href")===location.pathname.split("/").pop())a.classList.add("active");});
  const sample=document.createElement("a");sample.href="#";sample.dataset.action="sample";
  sample.innerHTML=svg(icons.sample)+"<span>Free test sample</span><span class='count'>FREE</span>";menu.appendChild(sample);
  const acct=document.createElement("a");acct.href="#";acct.dataset.action="account";
  const prof=store.get("artman-profile",null);
  acct.innerHTML=svg(icons.user)+`<span>${prof?"My account":"Sign up / Register"}</span>`;menu.appendChild(acct);
}

/* photo strip on home / cutters / singles */
if(/index\.html$|\/$|cutters\.html$|singles\.html$/.test(location.pathname)){
  const codes=["CT01","CT07","CT18","CT25","CT36","CT42","CT47","CT53"];
  const strip=document.createElement("div");strip.className="photo-strip";strip.setAttribute("aria-label","Cutter designs");
  strip.innerHTML=codes.map(c=>`<a href="singles.html"><img src="images/${c}.jpg" alt="${c} clay cutter design" loading="lazy" decoding="async"><span>${c}</span></a>`).join("");
  const main=$("main");if(main)main.insertBefore(strip,main.firstChild);
  const wrap=document.createElement("div");wrap.style.textAlign="center";
  wrap.innerHTML=`<a class="free-sample" href="#" data-action="sample">${svg(icons.sample)} Get a free test sample first</a>`;
  if(main)main.insertBefore(wrap,strip.nextSibling);
}

/* Pro licence label — printed-cutter selling licence only on the 149 USDT Full/Pro package */
(function(){
  const label="★ OFFICIAL LICENCE — print & sell printed cutters in your shop (Pro 149 USDT only)";
  const add=(host)=>{if(!host||host.querySelector(".pro-licence-badge"))return;const b=document.createElement("div");b.className="pro-licence-badge";b.textContent=label;host.appendChild(b);};
  if(/package-full\.html$/.test(location.pathname))add($(".price")?.parentElement||$("main"));
  $$(".card,.design,section,article,li").forEach(el=>{if(/Full Catalogue/.test(el.textContent)&&/149/.test(el.textContent)&&el.textContent.length<900)add(el);});
})();

/* discount badge above crossed price */
$$("s").forEach(s=>{
  const old=parseFloat(s.textContent);if(!old)return;
  const host=s.closest(".design span,.price,.card")||s.parentElement;
  const nums=(host.textContent.match(/[\d.]+/g)||[]).map(Number).filter(n=>n>0&&n<old);
  if(!nums.length)return;const now=Math.max(...nums);
  const pct=Math.round((1-now/old)*100);if(pct<1)return;
  const b=document.createElement("span");b.className="off-badge";b.textContent="−"+pct+"%";
  s.parentNode.insertBefore(b,s);s.parentNode.insertBefore(document.createElement("br"),s);
});

/* glass modal shell */
const wrap=document.createElement("div");wrap.className="glass-wrap";wrap.setAttribute("role","dialog");wrap.setAttribute("aria-modal","true");
wrap.innerHTML=`<div class="glass"><button class="close" aria-label="Close">×</button><div class="glass-body"></div></div>`;
document.body.appendChild(wrap);
const body=wrap.querySelector(".glass-body");
const open=html=>{body.innerHTML=html;wrap.classList.add("open");const f=body.querySelector("input,button:not(.close)");if(f)f.focus();};
const close=()=>wrap.classList.remove("open");
wrap.addEventListener("click",e=>{if(e.target===wrap||e.target.closest(".close"))close();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});

/* terms & licence — version recorded with the customer's consent */
const TERMS_VERSION="2026-12-28";
function termsHTML(){
  return `<h3>Terms, privacy &amp; licence</h3>
  <p>Artman Studio · abbasnazemi.cv · version ${TERMS_VERSION}</p>
  <div class="terms-scroll">
  <h4>1. Agreement</h4>
  <p>By ticking “I agree to all the site terms and conditions” and creating an account or ordering, you accept these terms. If you do not agree, please do not register or order.</p>
  <h4>2. Contact details &amp; messages</h4>
  <p>The email address and/or WhatsApp number you give us may be used to contact you about your account, verification codes, your order, delivery of your files, support, and — because you agreed here — news, new designs and offers from Artman Studio. You can ask us to stop marketing messages at any time (reply “stop” on WhatsApp or email ${MAIL}); order and account messages will still be sent while you have an account or an open order.</p>
  <h4>3. Privacy</h4>
  <p>Your name, email and WhatsApp number are kept private between you and Artman Studio. We never sell your information and never give it to anyone else, except where the law requires it. It is stored securely, used only for the purposes above, and you may ask us at any time to show, correct or delete your details.</p>
  <h4>4. What you buy — licence, not ownership</h4>
  <p>All designs and files remain the intellectual property of Artman Studio / Abbas Nazemi. Buying a file gives you a personal, non-transferable licence to print the cutter for your own use and to sell the jewellery and clay pieces you make with it. <b>Only the Full Catalogue + Tools Pro package (149 USDT) includes the official licence to print cutters and sell the printed cutters in your own shop.</b> No other package or single design includes that printed-cutter selling licence, and there is no separate add-on. The licence belongs to you only and cannot be transferred to another person or shop.</p>
  <h4>5. Files must never be shared</h4>
  <p>You must not give, send, upload, publish, resell or share the digital files (STL or any other format) — or your download link or account — with anyone, in whole or in part, free or paid, including in groups, marketplaces, file-sharing sites and social media. Each delivered copy is personalised and traceable to its buyer.</p>
  <h4>6. Legal action</h4>
  <p>Sharing, reselling or redistributing the files breaks this agreement and copyright law. Artman Studio may cancel the licence and account immediately, revoke download links, and take legal action and claim damages and costs where the law allows.</p>
  <h4>7. Digital delivery &amp; refunds</h4>
  <p>Products are digital files only; nothing is shipped. Files are tested and a free test sample is available before buying, so please test first. Once a download link has been delivered there is no refund. If a file is faulty, contact us and we will fix or replace it.</p>
  <h4>8. Prices &amp; payment</h4>
  <p>Prices are shown in USDT (1 USDT = 1 USD). Your order is confirmed after payment is verified; files are sent only after verified payment.</p>
  <h4>9. Your account</h4>
  <p>Give correct contact details and keep your codes and account to yourself. We may suspend an account used for sharing files, fraud or abuse.</p>
  <h4>10. Changes &amp; contact</h4>
  <p>We may update these terms; the version you accepted is recorded with your account, and important changes will be announced on this site. Questions: ${MAIL}.</p>
  </div>`;
}
function showTerms(back){
  open(termsHTML()+`<div class="row"><button class="primary" id="terms-back">Back</button></div>`);
  $("#terms-back").onclick=back;
}
function selection(){
  const boxes=$$(".design input:checked");
  if(boxes.length)return boxes.map(b=>({name:b.value,price:+b.dataset.price||0}));
  const cardPrice=$(".price");const title=document.title;
  if(/package/.test(location.pathname)&&cardPrice){
    const nums=(cardPrice.textContent.match(/[\d.]+/g)||[]).map(Number);
    return [{name:location.pathname.includes("starter")?"Starter package":location.pathname.includes("signature")?"Signature package":"Full Collection package",price:Math.min(...nums)}];
  }
  return [];
}
function orderText(sel,prof){
  const total=sel.reduce((a,i)=>a+i.price,0);
  return `Hello Artman Studio,\nI would like to order:\n`+sel.map(i=>`• ${i.name} — ${i.price} USDT`).join("\n")+
   `\nTotal: ${total} USDT (${sel.length} item${sel.length>1?"s":""})\nName: ${prof?.name||""}\nEmail: ${prof?.email||""}\nWhatsApp: ${prof?.whatsapp||""}\nI confirm this list and accept the site terms.`;
}
function saveOrder(sel,channel){
  const orders=store.get("artman-orders",[]);
  orders.unshift({date:new Date().toISOString(),items:sel.map(i=>i.name),total:sel.reduce((a,i)=>a+i.price,0),channel});
  store.set("artman-orders",orders.slice(0,50));
}
function summary(sel){
  const prof=store.get("artman-profile",null), total=sel.reduce((a,i)=>a+i.price,0);
  open(`<h3>Order summary</h3><p>Please check your list before sending.</p>
   ${sel.map(i=>`<div class="summary-line"><span>${i.name}</span><b>${i.price} USDT</b></div>`).join("")}
   <div class="summary-line"><span>${sel.length} cutter design${sel.length>1?"s":""} · STL licence</span><b>Total ${total} USDT</b></div>
   <label class="terms"><input type="checkbox" id="terms-ok"><span>I confirm this list and accept the <a href="#" id="terms-link">site terms and licence</a>.</span></label>
   <div class="row"><button class="primary" id="send-wa" ${prof?.whatsapp?"":"disabled"}>Send via WhatsApp</button>
   <button class="blue" id="send-mail" ${prof?.email?"":"disabled"}>Send via email</button></div>
   ${prof?"":`<p style="margin-top:14px">First time? <a href="#" id="go-signup" style="color:#2ee6a8">Sign up</a> so we can send your files.</p>`}`);
  const terms=$("#terms-ok"), wa=$("#send-wa"), mail=$("#send-mail");
  const sync=()=>{wa.disabled=!(terms.checked&&prof?.whatsapp);mail.disabled=!(terms.checked&&prof?.email);};
  terms.addEventListener("change",sync);sync();
  $("#terms-link").onclick=e=>{e.preventDefault();e.stopPropagation();showTerms(()=>summary(sel));};
  wa.onclick=()=>{saveOrder(sel,"WhatsApp");location.href=WA+"?text="+encodeURIComponent(orderText(sel,prof));};
  mail.onclick=()=>{saveOrder(sel,"Email");location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Artman Studio order")}&body=${encodeURIComponent(orderText(sel,prof))}`;};
  const go=$("#go-signup");if(go)go.onclick=e=>{e.preventDefault();signup(()=>summary(sel));};
}
function signup(after,keep){
  const prof=keep||store.get("artman-profile",{})||{};
  open(`<h3>Sign up</h3><p>Your details are only used for your order and files.</p>
   <label>Name / username</label><input type="text" id="su-name" autocomplete="name" value="${prof.name||""}">
   <label>Email</label><input type="email" id="su-email" autocomplete="email" value="${prof.email||""}">
   <label>WhatsApp number (with country code)</label><input type="tel" id="su-wa" autocomplete="tel" value="${prof.whatsapp||""}">
   <label class="terms"><input type="checkbox" id="su-terms" ${prof.termsAgreed?"checked":""}><span><a href="#" id="su-terms-link">I agree to all the site terms and conditions</a></span></label>
   <div class="row"><button class="primary" id="su-next" ${prof.termsAgreed?"":"disabled"}>Send verification code</button></div>`);
  const agree=$("#su-terms"), next=$("#su-next");
  const capture=()=>({name:$("#su-name").value.trim(),email:$("#su-email").value.trim(),whatsapp:$("#su-wa").value.trim(),termsAgreed:agree.checked});
  agree.addEventListener("change",()=>{next.disabled=!agree.checked;});
  $("#su-terms-link").onclick=e=>{e.preventDefault();e.stopPropagation();const k=capture();showTerms(()=>signup(after,k));};
  next.onclick=async()=>{
    const p=capture();
    if(!p.termsAgreed){alert("Please tick that you agree to all the site terms and conditions.");return;}
    if(!p.name||(!p.email&&!p.whatsapp)){alert("Please add your name and an email or WhatsApp number.");return;}
    p.termsVersion=TERMS_VERSION;p.termsAcceptedAt=new Date().toISOString();
    store.set("artman-profile",p);
    const API="https://api.abbasnazemi.cv";
    let sent=[],unavailable=[],via={};
    try{
      const r=await fetch(API+"/send-code",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});
      const d=await r.json();sent=d.sent||[];unavailable=d.unavailable||[];via=d.via||{};
      if(r.status===429){alert(d.error||"Too many requests, please wait.");return;}
    }catch(e){unavailable=[p.email?"email":null,p.whatsapp?"whatsapp":null].filter(Boolean);}
    const req=`Hello Artman Studio, please send my verification code.\nName: ${p.name}\nEmail: ${p.email}\nWhatsApp: ${p.whatsapp}\nI agree to all the site terms and conditions (version ${TERMS_VERSION}).`;
    open(`<h3>Verification code</h3>
     ${sent.length?`<p>${Object.values(via).includes("brothers")?"Your request reached Artman — we are sending your 6-digit code":"We sent a 6-digit code"}${sent.includes("whatsapp")?" to your WhatsApp from Artman":""}${sent.includes("email")?" to your email from "+MAIL:""}. Keep this window open, then enter the code below to activate your account.</p>`:""}
     ${unavailable.length?`<p>Tap below and press send — Artman replies with your code${unavailable.includes("whatsapp")?" on WhatsApp":""}${unavailable.includes("email")?" by email":""}.</p>
     <div class="row">${unavailable.includes("whatsapp")?`<button class="primary" id="req-wa">Request code on WhatsApp</button>`:""}${unavailable.includes("email")?`<button class="blue" id="req-mail">Request code by email</button>`:""}</div>`:""}
     ${p.email?`<label>Email code</label><input type="text" id="su-code-email" inputmode="numeric" maxlength="6" placeholder="••••••">`:""}
     ${p.whatsapp?`<label>WhatsApp code</label><input type="text" id="su-code-wa" inputmode="numeric" maxlength="6" placeholder="••••••">`:""}
     <div class="row"><button class="primary" id="su-verify">Verify & continue</button></div>`);
    const rw=$("#req-wa");if(rw)rw.onclick=()=>window.open(WA+"?text="+encodeURIComponent(req),"_blank");
    const rm=$("#req-mail");if(rm)rm.onclick=()=>location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Verification code request")}&body=${encodeURIComponent(req)}`;
    $("#su-verify").onclick=async()=>{
      const emailCode=($("#su-code-email")?.value||"").trim(),whatsappCode=($("#su-code-wa")?.value||"").trim();
      if(!/^\d{6}$/.test(emailCode)&&!/^\d{6}$/.test(whatsappCode)){alert("Please enter the 6-digit code.");return;}
      if(sent.length){
        try{
          const r=await fetch(API+"/verify-code",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:p.email,whatsapp:p.whatsapp,emailCode,whatsappCode})});
          const d=await r.json();
          if(!d.ok){alert("That code is not correct or has expired. Please check and try again.");return;}
          p.verifiedChannels=d.verified;if(d.sessionToken)store.set('artman-session',d.sessionToken);
        }catch(e){alert("Could not reach the verification service. Please try again.");return;}
      }
      p.verified=true;store.set("artman-profile",p);close();
      if(after)after();else account();
    };
  };
}
function account(){
  const prof=store.get("artman-profile",null);
  if(!prof)return signup();
  const orders=store.get("artman-orders",[]);
  open(`<h3>My account</h3><p>${prof.name}${prof.verified?" · verified ✓":""}</p>
   <label>Email</label><input type="email" id="ac-email" value="${prof.email||""}">
   <label>WhatsApp number</label><input type="tel" id="ac-wa" value="${prof.whatsapp||""}">
   <div class="row"><button class="primary" id="ac-save">Save changes</button></div>
   <h3 style="margin-top:22px;font-size:16px">My downloads</h3>
   <div id="ac-downloads"><p>Loading your files…</p></div>
   <h3 style="margin-top:22px;font-size:16px">My orders</h3>
   ${orders.length?orders.map(o=>`<div class="summary-line"><span>${new Date(o.date).toLocaleDateString()} · ${o.items.join(", ")} · ${o.channel}</span><b>${o.total} USDT</b></div>`).join(""):"<p>No orders yet.</p>"}`);
  $("#ac-save").onclick=()=>{prof.email=$("#ac-email").value.trim();prof.whatsapp=$("#ac-wa").value.trim();store.set("artman-profile",prof);close();};
  loadDownloads(prof);
}
/* Downloads live only here, as buttons — no copyable link, no time limit.
   Each file allows 5 download clicks; after that the customer asks on
   WhatsApp/email and Artman reactivates one more click. Grant ids stay
   in this closure, never in the page text or a link href. */
async function loadDownloads(prof){
  const box=$("#ac-downloads");if(!box)return;
  const session=store.get("artman-session",null);
  if(!session){box.innerHTML="<p>Sign in again to see your files here.</p>";return;}
  let downloads=[];
  try{
    const r=await fetch("https://api.abbasnazemi.cv/my-downloads",{method:"POST",
      headers:{"Content-Type":"application/json",Authorization:"Bearer "+session},body:"{}"});
    const d=await r.json();downloads=d.downloads||[];
    if(!r.ok)throw new Error(d.error||"");
  }catch(e){box.innerHTML="<p>Your files will appear here after sign-up or purchase. If a file is missing, message Artman on WhatsApp or email.</p>";return;}
  if(!downloads.length){box.innerHTML="<p>No files yet — your free sign-up gift and purchased files will appear here.</p>";return;}
  box.innerHTML=downloads.map((d,i)=>`<div class="summary-line"><span>${d.fileName}<br><small>${d.clicksLeft>0?d.clicksLeft+" download click"+(d.clicksLeft>1?"s":"")+" left · no time limit":"No clicks left"}</small></span>
   ${d.clicksLeft>0?`<button class="primary dl-btn" data-i="${i}" style="flex:none;min-height:44px">Download</button>`
    :`<span><button class="primary dl-req" data-i="${i}" data-ch="wa" style="flex:none;min-height:44px">Ask on WhatsApp</button>
      <button class="blue dl-req" data-i="${i}" data-ch="mail" style="flex:none;min-height:44px">Ask by email</button></span>`}
   </div>`).join("");
  box.querySelectorAll(".dl-btn,.dl-req").forEach(btn=>{
    btn.addEventListener("contextmenu",e=>e.preventDefault());
    btn.addEventListener("dragstart",e=>e.preventDefault());
  });
  box.querySelectorAll(".dl-btn").forEach(btn=>btn.onclick=async()=>{
    const d=downloads[+btn.dataset.i];btn.disabled=true;btn.textContent="Downloading…";
    try{
      const r=await fetch("https://api.abbasnazemi.cv/download-click",{method:"POST",
        headers:{"Content-Type":"application/json",Authorization:"Bearer "+session},
        body:JSON.stringify({id:d.id})});
      if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||"Download failed");
      const blob=await r.blob(),a=document.createElement("a");
      a.href=URL.createObjectURL(blob);a.download=d.fileName;document.body.appendChild(a);a.click();
      setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},4000);
      loadDownloads(prof);
    }catch(e){alert(e.message);btn.disabled=false;btn.textContent="Download";}
  });
  box.querySelectorAll(".dl-req").forEach(btn=>btn.onclick=()=>{
    const d=downloads[+btn.dataset.i];
    const msg=`Hello Artman Studio, my 5 download clicks for ${d.fileName} are finished. Please reactivate one more download click in my profile.\nName: ${prof.name||""}\nEmail: ${prof.email||""}\nWhatsApp: ${prof.whatsapp||""}`;
    if(btn.dataset.ch==="wa")location.href=WA+"?text="+encodeURIComponent(msg);
    else location.href=`mailto:${MAIL}?subject=${encodeURIComponent("One more download click: "+d.fileName)}&body=${encodeURIComponent(msg)}`;
  });
}
function sample(){
  const prof=store.get("artman-profile",null);
  const msg=`Hello Artman Studio, I would like the free test sample before buying.\nName: ${prof?.name||""}\nEmail: ${prof?.email||""}\nWhatsApp: ${prof?.whatsapp||""}`;
  open(`<h3>Free test sample</h3><p>Print one design on your own printer first — free, before you buy. Circle cutter CT07, print guide: PLA+, 40% infill, 0.2 mm layer height.</p>
   <div class="row"><a class="primary sample-dl" href="downloads/CT07_circle_24mm.stl" download>Download CT07 · 24 mm STL</a><a class="blue sample-dl" href="downloads/CT07_circle_34mm.stl" download>Download CT07 · 34 mm STL</a></div>
   <p style="margin-top:14px">Prefer we send it to you?</p>
   <div class="row"><button class="primary" id="sm-wa">Request on WhatsApp</button><button class="blue" id="sm-mail">Request by email</button></div>`);
  $("#sm-wa").onclick=()=>location.href=WA+"?text="+encodeURIComponent(msg);
  $("#sm-mail").onclick=()=>location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Free test sample")}&body=${encodeURIComponent(msg)}`;
}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-action]");if(!a)return;e.preventDefault();
  if(menu)menu.classList.remove("open");
  a.dataset.action==="sample"?sample():account();
});
/* intercept existing basket / order buttons -> summary first */
document.addEventListener("click",e=>{
  const a=e.target.closest("#basket-send,.email-btn");if(!a)return;
  const sel=selection();if(!sel.length)return;
  e.preventDefault();summary(sel);
},true);
/* Image protection (Abbas): block right-click / drag / long-press save on
   site images, as far as the browser allows. Screenshots and devtools
   cannot be stopped — this stops the ordinary save paths. */
document.addEventListener("contextmenu",e=>{if(e.target.closest("img"))e.preventDefault();});
document.addEventListener("dragstart",e=>{if(e.target.closest("img"))e.preventDefault();});
$$("img").forEach(im=>{im.draggable=false;});
if(typeof MutationObserver!=="undefined")new MutationObserver(()=>$$("img").forEach(im=>{im.draggable=false;}))
  .observe(document.body,{childList:true,subtree:true});
})();
