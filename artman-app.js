/* Artman cumulative update — additive layer, existing skeleton untouched */
(function(){
"use strict";
/* Contact guard (30 Dec 2026): Telegram icon always opens order bot, never personal/Saved Messages. */
document.querySelectorAll('a[aria-label="Telegram"]').forEach(a=>{a.href="https://t.me/artmanstudio_bot";});

const WA="https://wa.me/989393938385", MAIL="hello@abbasnazemi.cv";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const icons={Home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',cutters:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 19M8.5 16.5 20 5"/>',etching:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',qa:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',contact:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/>',sample:'<path d="M20 12v9H4v-9"/><path d="M2 7h20v5H2z"/><path d="M12 21V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',cart:'<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.4a1 1 0 0 0 1 .6h8.9a1 1 0 0 0 1-.8L20 7H6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>'};
const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

/* Cache-proof critical geometry (Abbas screenshots, 31 Dec 2026): the float
   bar and card-footer price alignment live in JS-injected CSS with
   !important, so a stale cached artman-app.css on the phone (old nowrap
   stats pushed the Cart button off-screen) can never break them again. */
(function(){
  const st=document.createElement("style");st.id="artman-critical";
  st.textContent=[
   ".float-bar{position:fixed!important;left:12px!important;right:12px!important;width:auto!important;max-width:600px!important;margin:0 auto!important;transform:none!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;gap:8px!important;padding:10px!important;bottom:12px!important}",
   ".float-stats{flex:1 1 auto!important;min-width:0!important;white-space:normal!important;font-size:13px!important;line-height:1.3!important;text-align:left!important}",
   ".float-stats b{display:block;font-weight:800;white-space:normal}",
   ".float-stats small{display:block;font-size:11.5px;font-weight:600;opacity:.75;white-space:normal}",
   ".float-add{flex:0 0 auto!important;padding:11px 14px!important;font-size:14px!important;white-space:nowrap!important;min-height:48px!important}",
   ".float-cart{flex:0 0 auto!important;padding:10px 12px!important;font-size:14px!important;gap:6px!important;min-height:48px!important;white-space:nowrap!important}",
   ".float-cart[hidden]{display:none!important}",
   ".float-bar.cart-ready:not(.has-pending) .float-add{display:none!important}",
   "@media(max-width:380px){.float-stats{font-size:12px!important}.float-add{padding:10px 11px!important;font-size:13px!important}.float-cart{padding:9px 10px!important;font-size:13px!important}}",
   "@media(max-width:430px){.float-cart-label{display:none!important}}",
   ".design>span{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:3px!important;padding:8px 10px 10px!important;min-height:0!important;height:auto!important;box-sizing:border-box!important;white-space:normal!important}",
   ".card-row{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:center!important;gap:8px!important;min-height:24px!important;height:auto!important;padding:0!important;margin:0!important}",
   ".card-row-price{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:14px!important;min-height:20px!important}",
   ".card-row-price s{justify-self:end!important;text-align:right!important}",
   ".card-price{justify-self:start!important;text-align:left!important;color:#38b6ff!important}",
   ".card-row-price s,.card-price{white-space:nowrap!important;line-height:1.2!important;font-size:13px!important;display:inline-flex!important;align-items:baseline!important;padding:0!important;margin:0!important;min-height:0!important;height:auto!important}",
   ".card-code{padding:0!important}.card-row .off-badge{padding:2px 9px!important;flex:0 0 auto!important}.card-code,.card-row .off-badge{margin:0!important;min-height:0!important;height:auto!important;line-height:1.2!important}",
   "@media(min-width:900px){.card-row-price s,.card-price{font-size:12.5px!important}}",
   ".price small{vertical-align:baseline!important}"
  ].join("\n");
  document.head.appendChild(st);
})();

/* Payment networks: NO wallet address is ever shown on the site or kept in
   this code. The customer picks a network; the exact wallet address for that
   network is sent privately only after the order is confirmed. Brothers
   verify TXID + exact amount on TronScan (TRC20) / BscScan (BEP20) / PolygonScan (Polygon). */
const PAY_NETWORKS={TRC20:{label:"TRC20 \u2014 Tron",explorer:"TronScan"},BEP20:{label:"BEP20 \u2014 BNB Smart Chain",explorer:"BscScan"},POLYGON:{label:"Polygon \u2014 Polygon PoS",explorer:"PolygonScan"}};
const FREE_SAMPLES=[
 {code:"CT07",name:"Circle",size:"24 mm",href:"downloads/CT07_circle_24mm.stl"},
 {code:"CT01",name:"Half-circle",size:"44 × 24 mm",href:"downloads/CT01_half-circle_44x24mm.stl"},
 {code:"CT02",name:"Capsule",size:"44 × 24 mm",href:"downloads/CT02_capsule_44x24mm.stl"}];
const GIFT_SAMPLES=[
 {code:"CT03",name:"Teardrop"},{code:"CT31",name:"Oval"},{code:"CT35",name:"Egg"}];
const PACKAGES={
 "package-starter.html":{id:"PKG-ALL34-PERSONAL",name:"All 34 Designs package (personal licence)",price:49},
 "package-signature.html":{id:"PKG-COMPLETE-PERSONAL",name:"Complete 85 Files package (personal licence)",price:99},
 "package-full.html":{id:"PKG-COMPLETE-PRO",name:"Complete 85 Files Pro package (official printed-cutter licence)",price:149}};
const fmt=n=>String(Math.round(n*100)/100);

/* menu icons + free sample + account */
const menu=$(".menu");
if(menu){
  const map=[["Home",icons.Home],["Clay Cutters",icons.cutters],["Etching",icons.etching],["Questions",icons.qa],["Contact",icons.contact]];
  $$(".menu a").forEach(a=>{const hit=map.find(m=>a.textContent.includes(m[0]));if(hit&&!a.querySelector("svg"))a.insertAdjacentHTML("afterbegin",svg(hit[1]));
    if(a.getAttribute("href")===location.pathname.split("/").pop())a.classList.add("active");});
  /* Menu order (Abbas, 28 Dec 2026): no Home in menu (separate Home
     button exists); Sign up/Register first, divider, the rest, divider,
     Free samples, then Cart. */
  $$(".menu a").forEach(a=>{if(a.textContent.trim()==="Home")a.remove();});
  const rest=[...menu.querySelectorAll("a")];
  const cartLink=document.createElement("a");cartLink.href="cart.html";cartLink.dataset.action="cart";
  cartLink.innerHTML=svg(icons.cart)+"<span>Cart</span><span class='count' id='cart-count'>0</span>";
  const sample=document.createElement("a");sample.href="cutters.html#free-samples";
  sample.innerHTML=svg(icons.sample)+"<span>Free samples</span><span class='count'>3 + 3</span>";
  const acct=document.createElement("a");acct.href="#";acct.dataset.action="account";
  const prof=store.get("artman-profile",null);
  acct.innerHTML=svg(icons.user)+`<span>${prof?"My account":"Sign up / Register"}</span>`;
  const divider=()=>{const hr=document.createElement("div");hr.className="menu-divider";hr.setAttribute("aria-hidden","true");return hr;};
  menu.innerHTML="";
  menu.appendChild(acct);menu.appendChild(divider());
  rest.forEach(a=>menu.appendChild(a));
  menu.appendChild(divider());menu.appendChild(sample);menu.appendChild(cartLink);
  /* Same-page hash links (Artman, 31 Dec 2026): links created here
     (Free samples, Cart, Sign up) never got the inline close handler,
     so the open menu stayed over the page. Close on every menu click;
     a link to a section of the current page smooth-scrolls to it. */
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",e=>{
    const btn=document.querySelector(".menu-btn");
    menu.classList.remove("open");
    if(btn){btn.classList.remove("open");btn.setAttribute("aria-expanded","false");}
    if(a.dataset.action)return;
    const url=new URL(a.getAttribute("href"),location.href);
    if(url.hash&&url.pathname===location.pathname){
      const t=document.querySelector(url.hash);
      if(t){e.preventDefault();history.pushState(null,"",url.hash);
        t.scrollIntoView({behavior:"smooth",block:"start"});}
    }
  }));
}

/* samples: exactly 3 free + 3 after sign-up, ONLY on Clay Cutters page,
   never on homepage (Abbas, 29 Dec 2026) */
if(/cutters\.html$/.test(location.pathname)){
  const main=$("main");
  if(main){
    const sec=document.createElement("section");sec.className="samples-sec";sec.id="free-samples";
    sec.innerHTML=`<h2>Free samples</h2>
     <p>Print 3 designs free before you buy — and get 3 more as a special offer after sign-up.</p>
     <div class="samples-row">
      ${FREE_SAMPLES.map(f=>`<div class="sample-card"><img src="images/${f.code}.jpg" alt="${f.code} ${f.name} clay cutter" loading="lazy"><b>${f.code} · ${f.name}</b><span>${f.size}</span><em class="sample-tag free">Free</em></div>`).join("")}
      ${GIFT_SAMPLES.map(f=>`<div class="sample-card"><img src="images/${f.code}.jpg" alt="${f.code} ${f.name} clay cutter" loading="lazy"><b>${f.code} · ${f.name}</b><span>Special offer</span><em class="sample-tag">After sign-up</em></div>`).join("")}
     </div>
     <div class="samples-dots" aria-hidden="true">${"<i></i>".repeat(6)}</div>
     <p class="samples-hint">6 designs · swipe to see all <span>›</span></p>
     <button class="sample-btn samples-cta" data-action="sample">Download for free</button>`;
    const row=sec.querySelector(".samples-row"),dots=[...sec.querySelectorAll(".samples-dots i")];
    const mark=()=>{const max=row.scrollWidth-row.clientWidth;const i=max>4?Math.round(row.scrollLeft/max*5):0;dots.forEach((d,k)=>d.classList.toggle("on",k===i));};
    row.addEventListener("scroll",mark,{passive:true});requestAnimationFrame(mark);
    main.insertBefore(sec,main.firstChild);
  }
}

/* Pro licence label — printed-cutter selling licence only on the 149 USDT Full/Pro package */
(function(){
  const label="★ OFFICIAL LICENCE — print & sell printed cutters in your shop (Pro 149 USDT only)";
  const add=(host)=>{if(!host||host.querySelector(".pro-licence-badge"))return;const b=document.createElement("div");b.className="pro-licence-badge";b.textContent=label;host.appendChild(b);};
  if(/package-full\.html$/.test(location.pathname)){const sub=$("main .sub");const b=document.createElement("div");b.className="pro-licence-badge";b.textContent=label;if(sub)sub.after(b);else add($("main"));}
  if(!/package-full\.html$/.test(location.pathname))$$(".card").forEach(el=>{if(/Complete 85 Files — Pro|Pro Commercial/.test(el.textContent)&&/149/.test(el.textContent))add(el);});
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
/* Card footer fixed rows (Abbas, 31 Dec 2026): row 1 checkbox+code+badge,
   row 2 crossed price + price on one line in fixed grid columns, so USDT
   sits at the same height/place on every card, mobile and desktop. */
$$(".design>span").forEach(foot=>{
  const input=foot.querySelector("input[type=checkbox]");
  const badge=foot.querySelector(".off-badge");
  const s=foot.querySelector("s");
  const price=[...foot.querySelectorAll(":scope>span")].filter(x=>x!==badge).pop();
  if(!input||!s||!price)return;
  const code=(input.value||"").trim();
  const top=document.createElement("span");top.className="card-row card-row-top";
  top.appendChild(input);
  const codeEl=document.createElement("span");codeEl.className="card-code";codeEl.textContent=code;
  top.appendChild(codeEl);
  if(badge)top.appendChild(badge);
  const prow=document.createElement("span");prow.className="card-row card-row-price";
  price.className="card-price";price.removeAttribute("style");
  prow.appendChild(s);prow.appendChild(price);
  foot.innerHTML="";foot.appendChild(top);foot.appendChild(prow);
});

/* glass modal shell */
const wrap=document.createElement("div");wrap.className="glass-wrap";wrap.setAttribute("role","dialog");wrap.setAttribute("aria-modal","true");
wrap.innerHTML=`<div class="glass"><button class="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="glass-body"></div></div>`;
document.body.appendChild(wrap);
const body=wrap.querySelector(".glass-body");
/* Scroll lock (Abbas, 30 Dec 2026): page behind a glass window must not scroll */
let lockedY=null;
const lockScroll=()=>{if(lockedY!==null)return;lockedY=window.scrollY||0;document.documentElement.classList.add("modal-lock");document.body.classList.add("modal-lock");document.body.style.top=(-lockedY)+"px";};
const unlockScroll=()=>{if(lockedY===null)return;const y=lockedY;lockedY=null;document.documentElement.classList.remove("modal-lock");document.body.classList.remove("modal-lock");document.body.style.top="";window.scrollTo(0,y);};
/* Sign-up window (Abbas, 31 Dec 2026): clicking outside (or Escape) must
   NOT close it — only the X button closes sign-up. Other windows keep
   their usual outside-click close. */
const open=(html,opts)=>{body.innerHTML=html;wrap.dataset.locked=(opts&&opts.locked)?"1":"";wrap.classList.add("open");lockScroll();const f=body.querySelector("input,button:not(.close)");if(f)f.focus({preventScroll:true});};
const close=()=>{wrap.classList.remove("open");unlockScroll();const t=document.querySelector(".cart-toast");if(t)t.classList.remove("show");};
wrap.addEventListener("click",e=>{if(e.target.closest(".close"))close();else if(e.target===wrap&&wrap.dataset.locked!=="1")close();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&wrap.dataset.locked!=="1")close();});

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
  <p>All designs and files remain the intellectual property of Artman Studio / Abbas Nazemi. Buying a file gives you a personal, non-transferable licence to print the cutter for your own use and to sell the jewellery and clay pieces you make with it. <b>Only the Complete 85 Files Pro package (149 USDT) includes the official licence to print cutters and sell the printed cutters in your own shop.</b> No other package or single design includes that printed-cutter selling licence, and there is no separate add-on. The licence belongs to you only and cannot be transferred to another person or shop.</p>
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
    return [{name:location.pathname.includes("starter")?"All 34 Designs package (personal licence)":location.pathname.includes("signature")?"Complete 85 Files package (personal licence)":"Complete 85 Files Pro package (official printed-cutter licence)",price:Math.min(...nums)}];
  }
  return [];
}
function orderText(sel,prof){
  const total=sel.reduce((a,i)=>a+i.price,0);
  return `Hello Artman Studio,\nI would like to order:\n`+sel.map(i=>`• ${i.name} — ${i.price} USDT`).join("\n")+
   `\nTotal: ${fmt(total)} USDT (${sel.length} item${sel.length!==1?"s":""})\nName: ${prof?.name||""}\nEmail: ${prof?.email||""}\nWhatsApp: ${prof?.whatsapp||""}\nI confirm this list and accept the site terms.`;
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
   <div class="summary-line"><span>${sel.length} cutter design${sel.length!==1?"s":""} · STL licence</span><b>Total ${fmt(total)} USDT</b></div>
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
function signup(after,keep,note){
  const prof=keep||store.get("artman-profile",{})||{};
  open(`<h3>Sign up</h3><p>${note||"Your details are only used for your order and files."}</p>
   <label>Name / username</label><input type="text" id="su-name" autocomplete="name" value="${prof.name||""}">
   <label>Email</label><input type="email" id="su-email" autocomplete="email" value="${prof.email||""}">
   <label>WhatsApp number (with country code)</label><input type="tel" id="su-wa" autocomplete="tel" value="${prof.whatsapp||""}">
   <label class="terms"><input type="checkbox" id="su-terms" ${prof.termsAgreed?"checked":""}><span><a href="#" id="su-terms-link">I agree to all the site terms and conditions</a></span></label>
   <div class="row"><button class="primary" id="su-next" ${prof.termsAgreed?"":"disabled"}>Continue to verification</button></div>`,{locked:true});
  const agree=$("#su-terms"), next=$("#su-next");
  const capture=()=>({name:$("#su-name").value.trim(),email:$("#su-email").value.trim(),whatsapp:$("#su-wa").value.trim(),termsAgreed:agree.checked});
  agree.addEventListener("change",()=>{next.disabled=!agree.checked;});
  $("#su-terms-link").onclick=e=>{e.preventDefault();e.stopPropagation();const k=capture();showTerms(()=>signup(after,k));};
  next.onclick=async()=>{
    const p=capture();
    if(!p.termsAgreed){alert("Please tick that you agree to all the site terms and conditions.");return;}
    if(!p.name||(!p.email&&!p.whatsapp)){alert("Please add your name and an email or WhatsApp number.");return;}
    p.termsVersion=TERMS_VERSION;p.termsAcceptedAt=new Date().toISOString();
    /* Preserve an already-verified profile when the same contact re-signs up. */
    const prev=store.get("artman-profile",null);
    if(prev&&prev.verified&&((p.email&&prev.email===p.email)||(p.whatsapp&&prev.whatsapp===p.whatsapp))){
      p.verified=true;p.verifiedChannels=prev.verifiedChannels;p.verification="verified";
    }
    store.set("artman-profile",p);
    const API="https://api.abbasnazemi.cv";
    let sent=[],unavailable=[],via={};
    try{
      const r=await fetch(API+"/send-code",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});
      const d=await r.json().catch(()=>({}));
      if(r.status===429){alert(d.error||"Too many requests, please wait.");return;}
      if(r.ok){sent=d.sent||[];unavailable=d.unavailable||[];via=d.via||{};}
      else unavailable=[p.email?"email":null,p.whatsapp?"whatsapp":null].filter(Boolean);
    }catch(e){unavailable=[p.email?"email":null,p.whatsapp?"whatsapp":null].filter(Boolean);}
    const req=`Hello Artman Studio, please verify my account manually.\nName: ${p.name}\nEmail: ${p.email}\nWhatsApp: ${p.whatsapp}\nI agree to all the site terms and conditions (version ${TERMS_VERSION}).`;
    if(!sent.length){
      /* CRITICAL (31 Dec 2026): the verification API is not reachable, so
         NO code can be checked here. Never mark the profile verified and
         never accept a typed code. Details are saved as pending and
         verification happens manually on WhatsApp/email. */
      if(!p.verified){p.verified=false;p.verification="pending-manual";store.set("artman-profile",p);}
      open(`<h3>Details saved — verification is manual</h3>
       <p>Thank you, ${p.name}. Your details are saved, but your account is <b>not verified yet</b>: automatic code verification is not available right now, so we verify accounts manually. Please send us the ready-made message below${p.whatsapp?" on WhatsApp":""}${p.whatsapp&&p.email?" or":""}${p.email?" by email":""} and we will confirm your account there. You can continue ordering meanwhile — your order will show as <b>verification pending</b> until we confirm you.</p>
       <div class="row">${p.whatsapp?`<button class="primary" id="req-wa">Verify on WhatsApp</button>`:""}${p.email?`<button class="blue" id="req-mail">Verify by email</button>`:""}</div>
       <div class="row"><button class="ghost" id="su-continue">Continue</button></div>`,{locked:true});
      const rw=$("#req-wa");if(rw)rw.onclick=()=>window.open(WA+"?text="+encodeURIComponent(req),"_blank");
      const rm=$("#req-mail");if(rm)rm.onclick=()=>location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Manual account verification")}&body=${encodeURIComponent(req)}`;
      $("#su-continue").onclick=()=>{close();if(after)after();else account();};
      return;
    }
    open(`<h3>Verification code</h3>
     <p>${Object.values(via).includes("brothers")?"Your request reached Artman — we are sending your 6-digit code":"We sent a 6-digit code"}${sent.includes("whatsapp")?" to your WhatsApp from Artman":""}${sent.includes("email")?" to your email from "+MAIL:""}. Keep this window open, then enter the code below to activate your account.</p>
     ${p.email?`<label>Email code</label><input type="text" id="su-code-email" inputmode="numeric" maxlength="6" placeholder="••••••">`:""}
     ${p.whatsapp?`<label>WhatsApp code</label><input type="text" id="su-code-wa" inputmode="numeric" maxlength="6" placeholder="••••••">`:""}
     <div class="row"><button class="primary" id="su-verify">Verify & continue</button></div>`,{locked:true});
    $("#su-verify").onclick=async()=>{
      const emailCode=($("#su-code-email")?.value||"").trim(),whatsappCode=($("#su-code-wa")?.value||"").trim();
      if(!/^\d{6}$/.test(emailCode)&&!/^\d{6}$/.test(whatsappCode)){alert("Please enter the 6-digit code.");return;}
      try{
        const r=await fetch(API+"/verify-code",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:p.email,whatsapp:p.whatsapp,emailCode,whatsappCode})});
        const d=await r.json().catch(()=>({}));
        if(!r.ok||!d.ok){alert("That code is not correct or has expired. Please check and try again.");return;}
        p.verifiedChannels=d.verified;if(d.sessionToken)store.set('artman-session',d.sessionToken);
      }catch(e){alert("Could not reach the verification service. Your account is not verified yet — please try again, or ask us on WhatsApp/email.");return;}
      /* verified is set ONLY here, after the API confirmed the code. */
      p.verified=true;p.verification="verified";store.set("artman-profile",p);close();
      if(after)after();else account();
    };
  };
}
function account(){
  const prof=store.get("artman-profile",null);
  if(!prof)return signup();
  const orders=store.get("artman-orders",[]);
  open(`<h3>My account</h3><p>${prof.name}${prof.verified?" · verified ✓":" · verification pending (manual)"}</p>
   <label>Email</label><input type="email" id="ac-email" value="${prof.email||""}">
   <label>WhatsApp number</label><input type="tel" id="ac-wa" value="${prof.whatsapp||""}">
   <div class="row"><button class="primary" id="ac-save">Save changes</button></div>
   <h3 style="margin-top:22px;font-size:16px">My downloads</h3>
   <div id="ac-downloads"><p>Loading your files…</p></div>
   <h3 style="margin-top:22px;font-size:16px">My orders</h3>
   ${orders.length?orders.map(o=>`<div class="summary-line"><span>${new Date(o.date).toLocaleDateString()} · ${o.items.join(", ")} · ${o.channel}</span><b>${fmt(o.total)} USDT</b></div>`).join(""):"<p>No orders yet.</p>"}`);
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
  if(!session){box.innerHTML=manualDownloadsHTML(prof);bindManualDownloads(prof);return;}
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
  open(`<div class="sample-modal"><h3>Free samples</h3><p>3 designs are free for everyone. Sign up and 3 more designs are yours as a special offer, in your profile.</p>
   <h4 class="sample-h">Free now — download &amp; print</h4>
   ${FREE_SAMPLES.map(f=>`<div class="summary-line sample-row"><span class="sample-name"><b>${f.code} · ${f.name}</b><small>${f.size}</small></span><a class="primary sample-dl" href="${f.href}" download>Download STL</a></div>`).join("")}
   <h4 class="sample-h">Special offer after sign-up</h4>
   ${GIFT_SAMPLES.map(f=>`<div class="summary-line sample-row"><span class="sample-name"><b>${f.code} · ${f.name}</b><small>Special offer</small></span><span class="sample-state">${prof?.verified?"In your profile ✓":prof?"After manual verification":"After sign-up"}</span></div>`).join("")}
   <p style="margin-top:12px">Print guide: PLA+, 40% infill, 0.2 mm layer height.</p>
   ${prof?.verified?`<div class="row"><button class="primary" id="sm-account">Open my profile</button></div>`
    :`<div class="row"><button class="primary" id="sm-signup">Sign up &amp; get 3 more free</button></div>`}</div>`);
  const su=$("#sm-signup");if(su)su.onclick=()=>signup(()=>account());
  const ac=$("#sm-account");if(ac)ac.onclick=()=>account();
}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-action]");if(!a)return;e.preventDefault();
  if(menu)menu.classList.remove("open");const mb=document.querySelector(".menu-btn");if(mb){mb.classList.remove("open");mb.setAttribute("aria-expanded","false");}
  if(a.dataset.action==="cart"){location.href="cart.html";return;} a.dataset.action==="sample"?sample():account();
});
/* Image protection (Abbas): block right-click / drag / long-press save on
   site images, as far as the browser allows. Screenshots and devtools
   cannot be stopped — this stops the ordinary save paths. */
document.addEventListener("contextmenu",e=>{if(e.target.closest("img"))e.preventDefault();});
document.addEventListener("dragstart",e=>{if(e.target.closest("img"))e.preventDefault();});
$$("img").forEach(im=>{im.draggable=false;});
if(typeof MutationObserver!=="undefined")new MutationObserver(()=>$$("img").forEach(im=>{im.draggable=false;}))
  .observe(document.body,{childList:true,subtree:true});

/* ===== Cart & checkout (Abbas, 28 Dec 2026) =====
   Individual/Packages: only "Add to cart". Cart page: list + total,
   tick terms, Continue -> payment page: exact amount + wallet details,
   upload/register payment proof + transaction hash. After Artman verifies
   payment, downloads appear in the profile: profile-only, 5 clicks,
   no public paid link, reactivation on request. Until the Worker/R2
   backend is live, verification & activation are done by Artman manually
   from the order/proof message — the site never fakes a download. */
const getCart=()=>store.get("artman-cart",[]);
const setCart=c=>{store.set("artman-cart",c);updateCartCount();};
function updateCartCount(){const n=getCart().length,el=$("#cart-count");if(el){el.textContent=n;el.classList.toggle("filled",n>0);}const link=document.querySelector('[data-action="cart"]');if(link)link.classList.toggle("cart-filled",n>0);}
function toast(msg,link=true){
  let t=$(".cart-toast");if(!t){t=document.createElement("div");t.className="cart-toast";document.body.appendChild(t);}
  const showLink=link&&!/cart\.html$/.test(location.pathname);
  t.innerHTML=msg+(showLink?` <a href="cart.html">View cart</a>`:"");t.classList.add("show");
  clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),4200);
}
function addToCart(item){
  const cart=getCart();
  if(cart.some(i=>i.id===item.id)){toast(item.name+" is already in your cart.");return;}
  cart.push(item);setCart(cart);toast("Added to cart: <b>"+item.name+"</b>");
}
function manualDownloadsHTML(prof){
  const orders=store.get("artman-orders",[]);
  const gift=prof?.verified?GIFT_SAMPLES.map(f=>`<div class="summary-line"><span><b>${f.code}</b> ${f.name} — sign-up gift</span><button class="primary gift-req" data-code="${f.code}" style="flex:none;min-height:44px">Get in profile</button></div>`).join(""):"";
  const bought=orders.filter(o=>o.status).map(o=>`<div class="summary-line"><span>${o.items.join(", ")}<br><small>${o.status==="verified"?"Payment verified — download active in profile · 5 clicks · no time limit":"Payment proof received — Artman is verifying; download appears here after verification · 5 clicks · no time limit"}</small></span><b>${fmt(o.total)} USDT</b></div>`).join("");
  return (gift+bought)||"<p>Your sign-up gift and purchased files will appear here. Downloads live only in your profile: 5 download clicks per file, no time limit, one more click reactivated on request.</p>";
}
function bindManualDownloads(prof){
  $$(".gift-req").forEach(b=>b.onclick=()=>{
    const msg=`Hello Artman Studio, I signed up and would like my free sign-up gift design ${b.dataset.code} activated in my profile.\nName: ${prof.name||""}\nEmail: ${prof.email||""}\nWhatsApp: ${prof.whatsapp||""}`;
    location.href=WA+"?text="+encodeURIComponent(msg);
  });
}
/* Floating glass selection bar (Abbas, 28 Dec 2026): NO Add to cart
   button on any card. Customer ticks cards; the floating glass bar shows
   how many files are selected and the total, with ONE Add to cart button.
   After adding, the floating glass cart button appears and the menu cart
   badge fills. Same logic on Individual, Packages list and package pages. */
(function(){
  /* Defensive (Abbas screenshots 28 Dec): never leave a per-card Add to
     cart button — but ONLY that button. Sample download/unlock buttons,
     checkboxes, discount badges and prices must stay. */
  $$(".design .add-cart-btn,.card .add-cart-btn").forEach(el=>el.remove());
  $$(".add-cart-btn").forEach(el=>{if(!el.closest(".samples-sec")&&/^Add to cart/.test(el.textContent.trim()))el.remove();});
  const page=location.pathname.split("/").pop();
  const items=[]; /* {box, item:{id,name,price}} */
  $$(".design input[type=checkbox]").forEach(box=>{
    items.push({box,item:{id:box.value,name:box.value+" clay cutter design (STL)",price:+box.dataset.price||0}});
  });
  /* Packages list (cutters.html): tick overlay on each package card */
  const PKG_CARDS={"package-starter.html":PACKAGES["package-starter.html"],"package-signature.html":PACKAGES["package-signature.html"],"package-full.html":PACKAGES["package-full.html"]};
  $$("a.card").forEach(card=>{
    const pkg=PKG_CARDS[(card.getAttribute("href")||"").split("/").pop()];
    if(!pkg)return;
    card.classList.add("selectable-card");
    const tick=document.createElement("div");tick.className="card-tick";tick.setAttribute("role","checkbox");tick.setAttribute("aria-checked","false");tick.tabIndex=0;
    tick.innerHTML='<input type="checkbox" tabindex="-1" aria-label="Select '+pkg.name+'"><span>Select</span>';
    /* Bug fix (Abbas, 30 Dec 2026): a <label> inside the card <a> double-toggled
       the box (label activation + preventDefault revert), so the card showed
       selected while the checkbox stayed empty. One explicit toggle only. */
    const flip=()=>{const b=tick.querySelector("input");const want=tick.getAttribute("aria-checked")!=="true";tick.setAttribute("aria-checked",String(want));setTimeout(()=>{b.checked=want;b.dispatchEvent(new Event("change"));},0);};
    tick.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();flip();});
    tick.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();e.stopPropagation();flip();}});
    card.appendChild(tick);
    items.push({box:tick.querySelector("input"),item:{id:pkg.id,name:pkg.name,price:pkg.price}});
  });
  /* Single package page: the package itself is the selectable item */
  const pkg=PACKAGES[page];
  if(pkg){
    $$(".hero-cta").forEach(a=>{if(/Order on WhatsApp|Order by email/.test(a.textContent))a.style.display="none";});
    const host=$("main")||document.body;
    const tick=document.createElement("label");tick.className="pkg-select";
    tick.innerHTML='<input type="checkbox" aria-label="Select '+pkg.name+'"><span>Select this package — <b>'+pkg.price+' USDT</b></span>';
    const grid=$(".design-grid");
    if(grid)grid.parentElement.insertBefore(tick,grid);else host.appendChild(tick);
    items.push({box:tick.querySelector("input"),item:{id:pkg.id,name:pkg.name,price:pkg.price}});
  }
  const basket=$(".basket");if(basket)basket.style.display="none";
  if(!items.length)return;
  const bar=document.createElement("div");bar.className="float-bar";bar.id="float-bar";
  bar.innerHTML='<span class="float-stats" id="float-stats">0 selected · 0 USDT</span>'+
    '<button type="button" class="float-add" id="float-add" disabled>Add to cart</button>'+
    '<a class="float-cart" id="float-cart" href="cart.html" hidden>'+svg(icons.cart)+'<span class="float-cart-label">Cart</span><span class="count filled" id="float-cart-count">0</span></a>';
  document.body.appendChild(bar);
  const stats=$("#float-stats"), addBtn=$("#float-add"), floatCart=$("#float-cart");
  const selected=()=>items.filter(x=>x.box.checked);
  const isCT=x=>/^CT\d+$/.test(x.item.id);
  const isMini=sel=>sel.length===10&&sel.every(isCT);
  /* Cart state on cards (Abbas, 30 Dec 2026): anything already in the cart
     stays ticked on every page, so returning from the cart (Keep shopping)
     shows previous choices and they cannot be picked twice by mistake.
     Unticking a cart item removes it from the cart at once; new ticks are
     a pending selection added with the one Add to cart button. */
  const miniCodes=cart=>{const m=cart.find(i=>/^PKG-MINI10-/.test(i.id));return m?m.id.replace("PKG-MINI10-","").split("-"):[];};
  const inCart=x=>{const cart=getCart();return cart.some(i=>i.id===x.item.id)||miniCodes(cart).includes(x.item.id);};
  function syncCard(x){
    const card=x.box.closest(".design,.card,.pkg-select");
    if(card)card.classList.toggle("selected",x.box.checked);
    const tick=x.box.closest(".card-tick");
    if(tick)tick.setAttribute("aria-checked",String(x.box.checked));
  }
  function syncFloatCart(){
    const cart=getCart();
    const n=cart.reduce((a,i)=>a+(/^PKG-MINI10-/.test(i.id)?10:1),0);
    $("#float-cart-count").textContent=n;
    floatCart.hidden=!n;
    bar.classList.toggle("cart-ready",n>0);
  }
  function refresh(){
    const sel=selected(), pending=sel.filter(x=>!inCart(x)), inSel=sel.filter(inCart);
    if(pending.length){
      /* Pending price: reaching 10 ticked designs in total (cart + new)
         becomes the 19 USDT mini-bundle. */
      const mini=isMini(sel)&&!getCart().some(i=>/^PKG-MINI10-/.test(i.id));
      const total=mini?19:pending.reduce((a,x)=>a+x.item.price,0);
      stats.innerHTML="<b>"+pending.length+" selected · "+fmt(total)+" USDT</b>"+
        ((mini||inSel.length)?"<small>"+(mini?"Mini-bundle":"")+(mini&&inSel.length?" · ":"")+(inSel.length?inSel.length+" in cart":"")+"</small>":"");
    }else if(inSel.length){
      const cart=getCart(),total=cart.reduce((a,i)=>a+i.price,0);
      stats.innerHTML="<b>"+inSel.length+" in cart · "+fmt(total)+" USDT</b>";
    }else stats.innerHTML="<b>0 selected · 0 USDT</b>";
    addBtn.disabled=!pending.length;
    bar.classList.toggle("has-selection",sel.length>0);
    bar.classList.toggle("has-pending",pending.length>0);
    syncFloatCart();
  }
  /* Restore ticks from the cart on page load (singles, packages, package
     pages, cutters home): previous choices stay selected. */
  items.forEach(x=>{if(inCart(x)){x.box.checked=true;syncCard(x);}});
  items.forEach(x=>x.box.addEventListener("change",()=>{
    if(!x.box.checked&&inCart(x)){
      /* Unticking removes it from the cart. Removing one design of a
         mini-bundle dissolves the bundle; the other nine stay ticked as a
         pending selection the customer can re-add or adjust. */
      let cart=getCart();
      if(miniCodes(cart).includes(x.item.id))cart=cart.filter(i=>!/^PKG-MINI10-/.test(i.id));
      else cart=cart.filter(i=>i.id!==x.item.id);
      setCart(cart);
      toast(x.item.name+" removed from your cart.");
    }
    syncCard(x);
    refresh();
  }));
  addBtn.onclick=()=>{
    const sel=selected(), pending=sel.filter(x=>!inCart(x));
    if(!pending.length)return;
    let cart=getCart();let added=0;
    if(isMini(sel)&&!cart.some(i=>/^PKG-MINI10-/.test(i.id))){
      /* 10 ticked designs -> one mini-bundle item; any of them already in
         the cart individually are replaced by the bundle, never duplicated. */
      const codes=sel.map(x=>x.item.id);
      cart=cart.filter(i=>!codes.includes(i.id));
      cart.push({id:"PKG-MINI10-"+codes.join("-"),name:"Mini-bundle — any 10 designs ("+codes.join(", ")+") (personal licence)",price:19});
      added=pending.length;
    }else{
      pending.forEach(x=>{if(!cart.some(i=>i.id===x.item.id)){cart.push(x.item);added++;}});
    }
    setCart(cart);
    /* Ticks stay on: they now show what is in the cart. */
    sel.forEach(syncCard);
    refresh();
    toast(added?(isMini(sel)&&getCart().some(i=>/^PKG-MINI10-/.test(i.id))?"Mini-bundle (10 designs) added to your cart.":added+" item"+(added!==1?"s":"")+" added to your cart."):"Already in your cart.");
  };
  /* No shopping float bar over the Free samples section (Abbas, 28 Dec):
     samples are direct download / sign-up gift, not cart items. The bar
     returns as soon as the order section is on screen. */
  const samplesSec=$(".samples-sec");
  if(samplesSec&&typeof IntersectionObserver!=="undefined"){
    new IntersectionObserver(es=>{bar.classList.toggle("float-hidden",es.some(e=>e.isIntersecting));},
      {threshold:0.08}).observe(samplesSec);
  }
  refresh();
})();
/* Cutters page wording: cart, not WhatsApp list */
/* Text-node only: setting p.textContent here destroyed crossed prices,
   discount badges and markup inside package-page paragraphs (Abbas, 28 Dec). */
$$("p").forEach(p=>{
  if(!/send your list on WhatsApp/.test(p.textContent))return;
  const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);
  let n;while((n=walker.nextNode()))n.nodeValue=n.nodeValue
    .replace("and send your list on WhatsApp","and add them to your cart")
    .replace("then send your list on WhatsApp","then add them to your cart");
});
/* No Send via WhatsApp/email order buttons on cutter/package pages */
if(/singles\.html$|cutters\.html$|package-/.test(location.pathname)){
  $$("a,button").forEach(el=>{
    if(el.id==="basket-send"||el.classList.contains("add-cart-btn")||el.classList.contains("view-cart"))return;
    if(/^(Send via WhatsApp|Send via email|Send list on WhatsApp|Order on WhatsApp|Order by email)$/.test(el.textContent.trim()))el.style.display="none";
  });
}
updateCartCount();

/* ---- Cart / checkout / payment page (cart.html) ---- */
function orderId(){return "ART-"+Date.now().toString(36).toUpperCase();}
/* Pending single-item removals: row shows a 5-second Undo countdown in
   place (Telegram-style, Abbas 30 Dec 2026); expiry makes it final. */
const pendingRemovals=new Map();
function removeCartItem(ix){
  const cart=getCart(), item=cart[ix]; if(!item)return;
  cart.splice(ix,1); setCart(cart);
  const key=item.id+"|"+Date.now()+"|"+ix;
  const entry={key,item,index:ix,deadline:Date.now()+5000};
  entry.timer=setTimeout(()=>{pendingRemovals.delete(key);renderCartPage();},5000);
  entry.tick=setInterval(()=>{
    const el=document.querySelector('[data-undo-count="'+key+'"]');
    const left=Math.max(0,entry.deadline-Date.now());
    if(el)el.textContent=Math.ceil(left/1000);
    if(left<=0)clearInterval(entry.tick);
  },100);
  pendingRemovals.set(key,entry);
  renderCartPage();
}
function undoCartItem(key){
  const entry=pendingRemovals.get(key); if(!entry)return;
  clearTimeout(entry.timer); clearInterval(entry.tick);
  pendingRemovals.delete(key);
  const cart=getCart();
  if(!cart.some(i=>i.id===entry.item.id))cart.splice(Math.min(entry.index,cart.length),0,entry.item);
  setCart(cart); renderCartPage();
}
function renderCartPage(){
  const host=$("#cart-page");if(!host)return;
  const cart=getCart(), total=cart.reduce((a,i)=>a+i.price,0);
  if(!cart.length&&!pendingRemovals.size){
    host.innerHTML=`<h1 class="cart-title"><svg class="cart-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6"/></svg>Your cart</h1><p class="cart-intro">Your cart is empty.</p>
     <div class="row cart-row"><a class="primary cart-btn" href="singles.html">Individual designs</a>
     <a class="blue cart-btn" href="cutters.html">Packages</a></div>`;
    return;
  }
  host.innerHTML=`<h1 class="cart-title"><svg class="cart-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6"/></svg>Your cart</h1><p class="cart-intro">Check your order list, accept the site terms, then continue to payment.</p>
   <div class="cart-list-head"><span>${cart.length} item${cart.length!==1?"s":""}</span><button class="remove-all" id="cart-remove-all" type="button">Remove all</button></div>
   <div class="cart-list">
   ${(()=>{const rows=cart.map((i,ix)=>`<div class="summary-line cart-line"><span class="cart-item-name"><b>${i.name}</b></span><span class="cart-item-side"><b class="cart-item-price">${i.price} USDT</b> <button class="remove-item" data-ix="${ix}" aria-label="Remove ${i.name}">Remove</button></span></div>`);
   [...pendingRemovals.values()].sort((a,b)=>a.index-b.index).forEach(e=>{const left=Math.max(0,e.deadline-Date.now());rows.splice(Math.min(e.index,rows.length),0,`<div class="summary-line cart-line undo-line"><span class="cart-item-name"><b>${e.item.name}</b></span><span class="cart-item-side"><b class="cart-item-price">${e.item.price} USDT</b> <button class="undo-item" data-undo="${e.key}" type="button" style="--undo-elapsed:${5000-left}ms;position:relative;width:104px;height:38px;min-height:38px;padding:0;margin-left:10px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:6px;font:inherit;font-weight:700;flex:0 0 104px;background:rgba(46,230,168,.16);color:#7df0c6;border:0;border-radius:999px;cursor:pointer;white-space:nowrap;overflow:visible" aria-label="Undo remove ${e.item.name}"><svg class="undo-ring" viewBox="0 0 104 38" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible"><path class="undo-ring-track" fill="none" stroke="rgba(46,230,168,.22)" stroke-width="2.5" d="M52 2.5 H84.5 a16.5 16.5 0 0 1 0 33 H19.5 a16.5 16.5 0 0 1 0-33 Z"/><path class="undo-ring-line" fill="none" stroke="#2ee6a8" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="0" pathLength="100" d="M52 2.5 H84.5 a16.5 16.5 0 0 1 0 33 H19.5 a16.5 16.5 0 0 1 0-33 Z"><animate attributeName="stroke-dashoffset" from="0" to="100" dur="5s" begin="-${(5000-left)/1000}s" fill="freeze"/></path></svg><span style="position:relative;z-index:1">Undo</span> <span class="undo-count" data-undo-count="${e.key}" style="position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;border-radius:50%;background:rgba(46,230,168,.25);font-size:12.5px">${Math.max(1,Math.ceil(left/1000))}</span></button></span></div>`)});
   return rows.join("");})()}
   </div>
   <div class="summary-line total-line"><span>${cart.length} item${cart.length!==1?"s":""} · STL licence</span><b>Total ${fmt(total)} USDT</b></div>
   <label class="terms"><input type="checkbox" id="cart-terms"><span>I accept the <a href="#" id="cart-terms-link">site terms, privacy &amp; licence</a>.</span></label>
   <div class="row cart-row"><button class="primary cart-btn" id="cart-continue" disabled>Continue</button>
   <a class="ghost cart-btn" href="cutters.html">Keep shopping</a></div>`;
  $$(".remove-item").forEach(b=>b.onclick=()=>removeCartItem(+b.dataset.ix));
  $$(".undo-item").forEach(b=>b.onclick=()=>undoCartItem(b.dataset.undo));
  const ra=$("#cart-remove-all"); if(ra)ra.onclick=()=>{
    const n=getCart().length; if(!n)return;
    open(`<h3>Are you sure?</h3><p>This will remove all ${n} item${n!==1?"s":""} from your cart. This cannot be undone.</p>
    <div class="row"><button class="ghost" id="remove-all-cancel" type="button">Cancel</button><button class="danger" id="remove-all-confirm" type="button">Remove all</button></div>`);
    $("#remove-all-cancel").onclick=close;
    $("#remove-all-confirm").onclick=()=>{
      pendingRemovals.forEach(e=>{clearTimeout(e.timer);clearInterval(e.tick);});
      pendingRemovals.clear(); setCart([]); close(); renderCartPage();
    };
  };
  const terms=$("#cart-terms"), cont=$("#cart-continue");
  terms.addEventListener("change",()=>{cont.disabled=!(terms.checked&&getCart().length);});
  $("#cart-terms-link").onclick=e=>{e.preventDefault();showTerms(close);};
  cont.onclick=()=>{
    if(!getCart().length){alert("Your cart is empty — add a design before continuing to payment.");return;}
    const prof=store.get("artman-profile",null);
    if(!prof){signup(()=>renderPaymentPage(),null,"Sign up first so your downloads can live in your profile. Your details are only used for your order and files.");return;}
    renderPaymentPage();
  };
}
function renderPaymentPage(){
  const host=$("#cart-page");if(!host)return;
  if(!getCart().length){renderCartPage();return;}
  const cart=getCart(), total=cart.reduce((a,i)=>a+i.price,0), prof=store.get("artman-profile",{})||{};
  const oid=store.get("artman-current-order",null)||orderId();store.set("artman-current-order",oid);
  let payNet=store.get("artman-pay-network","TRC20");if(!PAY_NETWORKS[payNet])payNet="TRC20";
  const orderMsg=()=>`Hello Artman Studio, I confirmed my cart order ${oid}:\n`+cart.map(i=>`• ${i.name} — ${i.price} USDT`).join("\n")+
    `\nTotal: ${fmt(total)} USDT\nPayment network: USDT ${PAY_NETWORKS[payNet].label}\nName: ${prof.name||""}\nEmail: ${prof.email||""}\nWhatsApp: ${prof.whatsapp||""}\nAccount verification: ${prof.verified?"verified":"pending — please verify me manually"}\nI accepted the site terms (version ${TERMS_VERSION}). Please send me the USDT wallet address for the ${payNet} network privately so I can pay.`;
  host.innerHTML=`<h1>Payment</h1>
   <p>Order <b>${oid}</b> · ${cart.length} item${cart.length!==1?"s":""}</p>
   ${cart.map(i=>`<div class="summary-line"><span>${i.name}</span><b>${i.price} USDT</b></div>`).join("")}
   <div class="summary-line total-line"><span>Exact amount to pay</span><b>${fmt(total)} USDT</b></div>
   ${prof.verified?"":`<div class="pay-warn"><b>Verification pending:</b> your account is not verified yet. We verify manually on WhatsApp/email — please send the order message below so we can confirm you and send the wallet details.</div>`}
   <div class="pay-note">After your payment is verified, your purchased files will be ready in your profile — open <b>Dashboard</b> and use the <b>Download</b> option for your purchased package.</div>
   <div class="pay-box">
    <h3>Choose your USDT payment network</h3>
    <div class="net-choice" role="radiogroup" aria-label="USDT payment network">
      <label class="net-opt"><input type="radio" name="pay-network" value="TRC20" ${payNet==="TRC20"?"checked":""}><span><b>TRC20</b><small>Tron network</small></span></label>
      <label class="net-opt"><input type="radio" name="pay-network" value="BEP20" ${payNet==="BEP20"?"checked":""}><span><b>BEP20</b><small>BNB Smart Chain</small></span></label>
      <label class="net-opt"><input type="radio" name="pay-network" value="POLYGON" ${payNet==="POLYGON"?"checked":""}><span><b>Polygon</b><small>Polygon PoS network</small></span></label>
    </div>
    <p class="pay-warn"><b>Please choose the network carefully.</b> Send USDT only on the network you select here, to the exact address we send you for that network. A payment sent on the wrong network or to a wrong address may not be recoverable, and responsibility for such a transfer rests with the sender.</p>
    <p>For your security, no wallet address is shown on this site. After you confirm this order, Artman sends the exact USDT wallet address for your selected network to you privately. Tap below, press send, and we reply with the wallet details for order ${oid}. Please pay only on the network you selected here.</p>
    <div class="row cart-row"><button class="primary cart-btn" id="pay-wa">Get wallet details on WhatsApp</button>
    <button class="blue cart-btn" id="pay-mail">Get wallet details by email</button></div>
   </div>
   <div class="pay-box">
    <h3>After paying — register your payment proof</h3>
    <p>Paste the transaction hash (TXID) so we can check the token transfer, and attach your payment screenshot.</p>
    <label>Transaction hash / TXID</label>
    <input type="text" id="proof-hash" placeholder="Paste transaction hash here" autocomplete="off">
    <label>Payment screenshot / receipt (image or PDF)</label>
    <input type="file" id="proof-file" accept="image/*,.pdf">
    <div class="row cart-row"><button class="primary cart-btn" id="proof-wa">Send proof on WhatsApp</button>
    <button class="blue cart-btn" id="proof-mail">Send proof by email</button></div>
    <p class="small">On WhatsApp, attach the screenshot in the chat after pressing send. Artman verifies the transfer, then your download appears in your profile — profile-only, 5 download clicks per file, no time limit, one more click reactivated on request.</p>
   </div>
   <div class="row cart-row"><button class="ghost cart-btn" id="back-cart">Back to cart</button>
   <button class="ghost cart-btn" id="open-profile">My profile &amp; downloads</button></div>`;
  $$('input[name="pay-network"]').forEach(r=>r.addEventListener("change",()=>{payNet=r.value;store.set("artman-pay-network",payNet);toast("Payment network: USDT "+payNet,false);}));
  const pw=$("#pay-wa");if(pw)pw.onclick=()=>location.href=WA+"?text="+encodeURIComponent(orderMsg());
  const pm=$("#pay-mail");if(pm)pm.onclick=()=>location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Order "+oid+" \u2014 wallet details ("+payNet+")")}&body=${encodeURIComponent(orderMsg())}`;
  $("#back-cart").onclick=()=>{if(/[?&]pay=1/.test(location.search))history.replaceState(null,"",location.pathname);renderCartPage();};
  $("#open-profile").onclick=()=>account();
  const proofText=()=>{
    const hash=$("#proof-hash").value.trim(), file=$("#proof-file").files[0];
    return {hash,fileName:file?file.name:"",
      text:`Hello Artman Studio, I paid for order ${oid} (${fmt(total)} USDT on ${PAY_NETWORKS[payNet].label}).\nTransaction hash / TXID: ${hash||"(attached screenshot)"}\nReceipt file: ${file?file.name:""}\nItems: ${cart.map(i=>i.name).join(", ")}\nName: ${prof.name||""}\nEmail: ${prof.email||""}\nWhatsApp: ${prof.whatsapp||""}\nPlease verify the TXID and exact amount on ${PAY_NETWORKS[payNet].explorer} and activate my download in my profile.`};
  };
  const submitProof=async channel=>{
    const {hash,fileName,text}=proofText();
    if(!hash&&!fileName){alert("Please paste the transaction hash or attach your payment screenshot first.");return;}
    const orders=store.get("artman-orders",[]);
    orders.unshift({date:new Date().toISOString(),id:oid,items:cart.map(i=>i.name),total,network:payNet,channel,status:"proof-sent",txHash:hash,proofFile:fileName});
    store.set("artman-orders",orders.slice(0,50));
    try{await fetch("https://api.abbasnazemi.cv/order-proof",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({orderId:oid,total,network:payNet,items:cart,txHash:hash,proofFile:fileName,name:prof.name,email:prof.email,whatsapp:prof.whatsapp,termsVersion:TERMS_VERSION})});}catch(e){}
    if(channel==="wa")location.href=WA+"?text="+encodeURIComponent(text);
    else location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Payment proof — order "+oid)}&body=${encodeURIComponent(text)}`;
  };
  $("#proof-wa").onclick=()=>submitProof("WhatsApp");
  $("#proof-mail").onclick=()=>submitProof("Email");
}
renderCartPage();
if(/[?&]pay=1/.test(location.search)&&getCart().length)renderPaymentPage();
})();

/* Auto-grow every textarea with its text (Abbas 30 Dec 2026): no manual
   resize handle; height follows content up to 220px, then subtle scroll. */
(function(){
  const MAX=220;
  const grow=t=>{
    t.style.height='auto';
    const h=Math.min(t.scrollHeight,MAX);
    t.style.height=h+'px';
    t.style.overflowY=t.scrollHeight>MAX?'auto':'hidden';
  };
  const init=()=>document.querySelectorAll('textarea').forEach(t=>{
    if(t.dataset.autogrow)return;
    t.dataset.autogrow='1';
    t.addEventListener('input',()=>grow(t));
    grow(t);
  });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
  addEventListener('resize',()=>document.querySelectorAll('textarea').forEach(grow));
})();

/* Thin manual scroll line + banners never hidden (Abbas, 31 Dec 2026).
   The custom thumb is always visible when the page can scroll and can
   be dragged by hand on mobile and desktop; it is fixed at the edge
   so it never shifts the layout. Banner reveal is also undone here so
   a stale cached CSS cannot keep the home third-banner edge invisible. */
(function(){
  document.querySelectorAll('.banner').forEach(b=>{
    b.classList.remove('reveal');
    b.style.opacity='1'; b.style.transform='none';
  });
  const thumb=document.createElement('div');
  thumb.id='scroll-thumb'; thumb.setAttribute('aria-hidden','true');
  document.body.appendChild(thumb);
  let dragging=false, startY=0, startScroll=0;
  const update=()=>{
    const doc=document.documentElement;
    const max=doc.scrollHeight-innerHeight;
    if(max<=0||document.body.classList.contains('modal-lock')){
      thumb.style.display='none'; return;
    }
    thumb.style.display='block';
    const h=Math.max(44, innerHeight*innerHeight/doc.scrollHeight);
    const y=(scrollY/max)*(innerHeight-h);
    thumb.style.height=h+'px';
    thumb.style.transform='translateY('+y+'px)';
  };
  thumb.addEventListener('pointerdown',e=>{
    dragging=true; startY=e.clientY; startScroll=scrollY;
    thumb.classList.add('dragging');
    thumb.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  thumb.addEventListener('pointermove',e=>{
    if(!dragging)return;
    const doc=document.documentElement;
    const max=doc.scrollHeight-innerHeight;
    const h=thumb.offsetHeight;
    const ratio=max/Math.max(1,innerHeight-h);
    scrollTo({top:startScroll+(e.clientY-startY)*ratio,behavior:'instant'});
  });
  const end=()=>{dragging=false;thumb.classList.remove('dragging');update();};
  thumb.addEventListener('pointerup',end);
  thumb.addEventListener('pointercancel',end);
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  update(); setTimeout(update,400); setTimeout(update,1500);
})();
