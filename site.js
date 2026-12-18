/* ===== EDIT THIS BLOCK FIRST ===== */
const SITE={name:"Nickson Online Store",tagline:"Phones, electronics and solar power, delivered across Uganda",
phone:"0792 335 280",whatsapp:"256792335280",email:"ogwangnicodemas@gmail.com",address:"Kampala, Uganda",hours:"Monday to Saturday, 8am–6pm",
momo:"0700 421 216 (Nicodemas Ogwang)",payLink:"",facebook:"",instagram:"",videoId:""};
/* ================================== */
const CATS={phones:"Phones & Accessories",electronics:"Electronics",solar:"Solar Products"};
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const money=n=>"UGX "+Number(n).toLocaleString("en-UG");
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let P=[];const find=id=>P.find(p=>p.id===id);
const item=k=>{const [id,i]=k.split("~"),p=find(id);if(!p)return null;const v=i!==undefined&&p.variants?p.variants[i]:null;return{k,p,name:p.name+(v?` (${v.label})`:""),price:v&&v.price!=null?v.price:p.price}};
const cart={items(){const c=store.get("cart",{});return Object.keys(c).map(k=>{const x=item(k);return x&&{...x,q:c[k]}}).filter(Boolean)},
add(id,q=1){const c=store.get("cart",{});c[id]=(c[id]||0)+q;store.set("cart",c);ui("Added to cart")},
set(id,q){const c=store.get("cart",{});q>0?c[id]=q:delete c[id];store.set("cart",c);ui("Cart updated")},
clear(){store.set("cart",{});ui("Cart emptied")},
count(){return this.items().reduce((s,x)=>s+x.q,0)},total(){return this.items().reduce((s,x)=>s+x.q*x.price,0)}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const img=p=>p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="400" height="300">`:`<img alt="${esc(p.name)}" width="400" height="300" src="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#0e3b43'/><text x='200' y='160' fill='#ffb703' font-size='26' font-family='Arial' text-anchor='middle'>${esc(p.name).slice(0,24)}</text></svg>`)}">`;
const low=p=>p.variants?Math.min(...p.variants.map(v=>v.price!=null?v.price:p.price)):p.price;
const card=p=>`<article class="card"><a href="product.html?id=${p.id}">${img(p)}<h3>${esc(p.name)}</h3></a>${p.brand&&!p.name.startsWith(p.brand)?`<p class="muted" style="margin:0">${esc(p.brand)}</p>`:""}<p class="price">${p.variants?"From ":""}${money(low(p))}</p>${p.variants?`<p class="muted">${p.variants.length} models available</p><a class="btn" href="product.html?id=${p.id}">Choose model</a>`:`<button class="btn" data-add="${p.id}">Add to cart</button>`}</article>`;
function layout(){
 const here=location.pathname.split("/").pop()||"index.html";
 const nav=[["index.html","Home"],["phones.html",CATS.phones],["electronics.html",CATS.electronics],["solar.html",CATS.solar],["about.html","About"],["faq.html","FAQ"],["contact.html","Contact"]].map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':""}>${t}</a>`).join("");
 $("#hdr").innerHTML=`<a class="logo" href="index.html"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="7" fill="#ffb703"/><path d="M15 1v5M15 24v5M1 15h5M24 15h5M5 5l3 3M22 22l3 3M25 5l-3 3M8 22l-3 3" stroke="#ffb703" stroke-width="2"/></svg>${esc(SITE.name)}</a><nav aria-label="Main">${nav}<a href="cart.html">Cart<span class="badge" id="count">0</span></a></nav>`;
 const soc=[["facebook","Facebook"],["instagram","Instagram"]].filter(([k])=>SITE[k]).map(([k,t])=>`<a href="${esc(SITE[k])}" rel="noopener">${t}</a>`).join(" · ");
 $("#ftr").innerHTML=`<div><h3>${esc(SITE.name)}</h3><p>${esc(SITE.tagline)}</p></div><div><h3>Contact</h3><p>${esc(SITE.phone)}</p><p><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></p>${SITE.address?`<p>${esc(SITE.address)}</p>`:""}${SITE.hours?`<p>${esc(SITE.hours)}</p>`:""}</div><div><h3>Help</h3><p><a href="delivery.html">Delivery and returns</a></p><p><a href="privacy.html">Privacy</a></p><p><a href="sitemap.html">Sitemap</a></p><p>${soc}</p></div><p class="muted">© ${new Date().getFullYear()} ${esc(SITE.name)}. Demonstration store created for an academic examination; no real orders are processed.</p>`;
 $("body").insertAdjacentHTML("beforeend",`<a class="wa" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello "+SITE.name+", I need help with an order.")}" rel="noopener">Chat on WhatsApp</a><div id="live" role="status" aria-live="polite" style="position:absolute;left:-999px"></div>`);
 $$("[data-s]").forEach(e=>{const v=SITE[e.dataset.s];if(v)e.textContent=v;else(e.closest(".opt")||e).hidden=true});$$("[data-mail]").forEach(e=>e.href="mailto:"+SITE.email);
 document.title=document.title.replace("Online Store",SITE.name);
}
function crumbs(parts){$("#crumbs").innerHTML=parts?`<a href="index.html">Home</a> / `+parts.map(([t,h])=>h?`<a href="${h}">${t}</a>`:`<span aria-current="page">${t}</span>`).join(" / "):""}
function ui(msg){const n=cart.count();$("#count").textContent=n;if(msg)$("#live").textContent=msg+". "+n+" items in cart.";if($("#cart"))renderCart();if($("#summary"))renderSummary()}
function renderCart(){const it=cart.items(),b=$("#cart");
 if(!it.length){b.innerHTML=`<p>Your cart is empty.</p><a class="btn" href="phones.html">Start shopping</a>`;return}
 b.innerHTML=`<table><thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr></thead><tbody>${it.map(({k,p,name,price,q})=>`<tr><td><a href="product.html?id=${p.id}">${esc(name)}</a></td><td>${money(price)}</td><td class="qty"><button data-q="${k}" data-d="-1" aria-label="Decrease quantity of ${esc(name)}">−</button><span>${q}</span><button data-q="${k}" data-d="1" aria-label="Increase quantity of ${esc(name)}">+</button></td><td>${money(price*q)}</td><td><button class="btn alt" data-rm="${k}">Remove</button></td></tr>`).join("")}</tbody></table><p class="price" style="font-size:1.3rem">Total: ${money(cart.total())}</p><p><button class="btn alt" id="clear">Empty cart</button> <a class="btn" href="checkout.html">Proceed to payment</a></p>`}
function renderSummary(){const it=cart.items();$("#summary").innerHTML=it.length?`<ul>${it.map(({name,price,q})=>`<li>${q} × ${esc(name)} — ${money(price*q)}</li>`).join("")}</ul><p class="price">Total: ${money(cart.total())}</p>`:`<p>Your cart is empty. <a href="phones.html">Start shopping</a>.</p>`;
 const pl=$("#pay");if(pl&&SITE.payLink){pl.href=SITE.payLink;pl.rel="noopener"}}
function waOrder(){const f=$("#orderform");if(!f.reportValidity()||!cart.count())return;const d=new FormData(f);
 const t=`New order from ${d.get("name")} (${d.get("phone")})\n`+cart.items().map(({name,price,q})=>`${q} x ${name} = ${money(price*q)}`).join("\n")+`\nTotal: ${money(cart.total())}\nDelivery: ${d.get("address")}`;
 window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`,"_blank","noopener")}
function waPaid(){const o=store.get("order",{});if(!cart.count())return;const t=`Payment confirmation from ${o.name||"customer"} (${o.phone||""})\nI have paid ${money(cart.total())} by mobile money for:\n`+cart.items().map(({name,price,q})=>`${q} x ${name} = ${money(price*q)}`).join("\n")+`\nDelivery: ${o.address||""}`;window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`,"_blank","noopener")}
function poll(){const o=["Smartphones","Power banks","Solar lighting kits","Solar panels"],b=$("#poll");if(!b)return;const v=store.get("poll",{}),voted=store.get("voted",null);
 b.innerHTML=voted===null?o.map((x,i)=>`<p><button class="btn alt" data-v="${i}">${x}</button></p>`).join(""):(()=>{const tot=o.reduce((s,_,i)=>s+(v[i]||0),0)||1;return o.map((x,i)=>`<p>${x}: ${Math.round(100*(v[i]||0)/tot)}%</p><div class="bar" style="width:${Math.round(100*(v[i]||0)/tot)}%"></div>`).join("")+`<p class="muted">Thanks for voting.</p>`})()}
document.addEventListener("click",e=>{const t=e.target;
 if(t.dataset.add)cart.add(t.dataset.add);if(t.dataset.q){const x=cart.items().find(i=>i.k===t.dataset.q);cart.set(t.dataset.q,x.q+Number(t.dataset.d))}
 if(t.dataset.rm)cart.set(t.dataset.rm,0);if(t.id==="clear")cart.clear();if(t.id==="wa")waOrder();if(t.id==="wa2")waPaid();if(t.id==="pay"){e.preventDefault();const f=$("#orderform");if(!cart.count()||!f.reportValidity())return;store.set("order",Object.fromEntries(new FormData(f)));location.href=t.href}
 if(t.dataset.v!==undefined){const v=store.get("poll",{});v[t.dataset.v]=(v[t.dataset.v]||0)+1;store.set("poll",v);store.set("voted",Number(t.dataset.v));poll()}});
(async()=>{layout();try{P=await (await fetch("products.json")).json()}catch(e){$("#main").insertAdjacentHTML("afterbegin",`<p class="box">Products could not load. Open the site through a web server, not by double-clicking the file.</p>`)}
 const pg=document.body.dataset.page,cat=document.body.dataset.cat;
 if(pg==="home"){$("#featured").innerHTML=(P.filter(p=>p.featured).length?P.filter(p=>p.featured):P).slice(0,8).map(card).join("");poll();if(SITE.videoId)$("#video").innerHTML=`<iframe width="100%" height="315" src="https://www.youtube.com/embed/${esc(SITE.videoId)}" title="${esc(SITE.name)} video" loading="lazy" allowfullscreen></iframe>`}
 if(pg==="cat"){crumbs([[CATS[cat]]]);const mk=(key,lab)=>{const vals=[...new Set(P.filter(p=>p.category===cat&&p[key]).map(p=>p[key]))];if(vals.length>1)$("#sort").parentElement.insertAdjacentHTML("beforebegin",`<p><label for="f-${key}">${lab}</label><select id="f-${key}"><option value="">All</option>${vals.map(v=>`<option>${esc(v)}</option>`).join("")}</select></p>`)};mk("type","Type");mk("brand","Brand");const draw=()=>{const s=$("#sort").value,tf=$("#f-type")?$("#f-type").value:"",bf=$("#f-brand")?$("#f-brand").value:"",l=P.filter(p=>p.category===cat&&(!tf||p.type===tf)&&(!bf||p.brand===bf));if(s==="lo")l.sort((a,b)=>a.price-b.price);if(s==="hi")l.sort((a,b)=>b.price-a.price);if(s==="az")l.sort((a,b)=>a.name.localeCompare(b.name));$("#list").innerHTML=l.map(card).join("")};$("#sort").onchange=draw;["#f-type","#f-brand"].forEach(s=>{if($(s))$(s).onchange=draw});draw()}
 if(pg==="product"){const p=find(new URLSearchParams(location.search).get("id"));if(!p){$("#product").innerHTML="<p>Product not found. <a href='index.html'>Back to home</a>.</p>";crumbs()}else{document.title=p.name+" | "+SITE.name;crumbs([[CATS[p.category],p.category+".html"],[p.name]]);
  const V=p.variants||null;
  $("#product").innerHTML=`<div class="cols"><div id="pimg"></div><div><h1>${esc(p.name)}</h1>${V?`<label for="variant">Choose model</label><select id="variant">${V.map((v,i)=>`<option value="${i}">${esc(v.label)}</option>`).join("")}</select>`:""}<p class="price" id="pprice" style="font-size:1.4rem"></p><p>${esc(p.description)}</p><ul id="pspecs"></ul><p id="pstock"></p><button class="btn" id="padd">Add to cart</button></div></div>`;
  const show=()=>{const i=V?Number($("#variant").value):0,v=V?V[i]:{},pr=v.price!=null?v.price:p.price,st=v.stock!=null?v.stock:p.stock;$("#pimg").innerHTML=img({name:p.name+(V?" "+v.label:""),image:v.image||p.image});$("#pprice").textContent=money(pr);$("#pspecs").innerHTML=(v.specs||p.specs||[]).map(s=>`<li>${esc(s)}</li>`).join("");$("#pstock").textContent=st>0?"In stock":"Out of stock";const b=$("#padd");b.dataset.add=V?p.id+"~"+i:p.id;b.disabled=!(st>0)};
  if(V)$("#variant").onchange=show;show()}}
 if(pg==="cart"){crumbs([["Cart"]]);renderCart()}
 if(pg==="checkout"){crumbs([["Cart","cart.html"],["Checkout"]]);renderSummary();const o=store.get("order",{});["name","phone","email","address"].forEach(k=>{const f=$("[name="+k+"]");if(o[k]&&f)f.value=o[k]})}
 if(pg==="payment"){crumbs([["Cart","cart.html"],["Checkout","checkout.html"],["Payment"]]);renderSummary();const o=store.get("order",null);if(o)$("#details").innerHTML=`<p><strong>Deliver to:</strong> ${esc(o.name)}, ${esc(o.phone)}, ${esc(o.address)}</p>`}
 if(!["home","cat","product","cart","checkout","payment"].includes(pg))crumbs([[document.title.split(" | ")[0]]]);
 ui()})();
