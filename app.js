const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const db=SHOP.supabaseUrl?supabase.createClient(SHOP.supabaseUrl,SHOP.supabaseKey):null;
let P=SEED,cart=JSON.parse(localStorage.getItem("cart")||"{}"),stop=()=>{};
const money=n=>"PKR "+Number(n).toLocaleString();
const wa=t=>`https://wa.me/${SHOP.wa}?text=${encodeURIComponent(t)}`;
const link=p=>location.href.split("#")[0]+"#product/"+encodeURIComponent(p.code);
const lines=(p,q)=>`Product: ${p.name}\nItem Code: ${p.code}\nPrice: ${money(p.price)}\nQuantity: ${q}\nLink: ${link(p)}`;
const order=(p,q=1)=>wa(`Hello! I want to purchase this product.\n\nShop: ${SHOP.name}\n${lines(p,q)}\n\nPlease confirm availability and delivery details.`);
const pic=p=>`<div class="pic">${p.image?`<img loading="lazy" src="${esc(p.image)}" alt="${esc(p.name)}">`:ICONS[CATS.indexOf(p.category)]||"⚡"}</div>`;
const card=p=>`<article class="card"><a href="#product/${encodeURIComponent(p.code)}">${pic(p)}<h3>${esc(p.name)}</h3></a><small>${esc(p.code)}</small><p>${esc(p.description)}</p><b>${money(p.price)}</b><br>${p.stock>0?`<button class="btn" data-add="${esc(p.code)}">Add to cart</button><a class="btn alt" target="_blank" href="${esc(order(p))}">Buy now</a>`:"Out of stock"}</article>`;
const grid=a=>a.length?`<div class="grid">${a.map(card).join("")}</div>`:"<p>No products match. Try another search or category.</p>";
const chat=`<a class="btn alt" target="_blank" href="${wa("Hello! I have a question.")}">Contact on WhatsApp</a>`;
const cats=()=>[...new Set([...CATS,...P.map(p=>p.category)])];
const tiles=()=>`<div class="grid">${cats().map(c=>`<a class="card" href="#shop/${encodeURIComponent(c)}"><div class="pic">${ICONS[CATS.indexOf(c)]||"⚡"}</div><h3>${esc(c)}</h3>${P.filter(p=>p.category===c).length} products</a>`).join("")}</div>`;
const items=()=>Object.entries(cart).map(([c,q])=>[P.find(p=>p.code===c),q]).filter(x=>x[0]);

const pages={
home:()=>`<section class="hero"><canvas id="wall"></canvas><div><h1>${esc(SHOP.name)}</h1><p>${esc(SHOP.tagline)}</p><a class="btn" href="#shop">Shop now</a>${chat}</div></section><h2>Categories</h2>${tiles()}`+[["Featured products","featured"],["New arrivals","is_new"],["Best sellers","bestseller"]].map(([t,k])=>`<h2>${t}</h2>${grid(P.filter(p=>p[k]))}`).join(""),
shop:c=>`<h1>Shop</h1><p><input id="q" placeholder="Search name or item code" aria-label="Search"> <select id="cat" aria-label="Category"><option value="">All categories</option>${cats().map(x=>`<option ${x===c?"selected":""}>${esc(x)}</option>`).join("")}</select> <select id="sort" aria-label="Sort"><option value="">Default order</option><option value="1">Price: low to high</option><option value="-1">Price: high to low</option></select> <label><input type="checkbox" id="in"> In stock only</label></p><br><div id="list"></div>`,
categories:()=>`<h1>Categories</h1><br>${tiles()}`,
product:code=>{const p=P.find(x=>x.code===code);return p?`<div class="detail"><div class="stage">${pic(p)}</div><div><h1>${esc(p.name)}</h1><p>Item code: ${esc(p.code)}</p><h2>${money(p.price)}</h2><p>${esc(p.description)}</p><p><b>Specifications:</b> ${esc(p.specs)}</p><p>${p.stock>0?p.stock+" in stock":"Out of stock"}</p>${p.stock>0?`<label>Quantity <input id="qty" type="number" min="1" max="${p.stock}" value="1"></label><br><a class="btn" id="buy" target="_blank" href="${esc(order(p))}">Buy now</a><a class="btn alt" id="wab" target="_blank" href="${esc(order(p))}">Order on WhatsApp</a><button class="btn alt" data-add="${esc(p.code)}">Add to cart</button>`:chat}</div></div>`:"<p>Product not found. <a href='#shop'>Browse the shop</a>.</p>"},
about:()=>`<h1>About ${esc(SHOP.name)}</h1><div class="grid">${[["Who we are","An electrical supply shop for homeowners, electricians and contractors."],["Our mission","To help every customer choose safe, suitable electrical equipment."],["Customer service","Message us on WhatsApp for advice, availability and delivery details."],["Quality and brands","Ask us about the brand, rating and warranty of any item before you buy."],["Why choose us","Clear item codes, listed prices and quick ordering."]].map(([a,b])=>`<div class="glass"><h3>${a}</h3><p>${b}</p></div>`).join("")}</div>`,
contact:()=>`<h1>Contact and order</h1><div class="detail"><div class="glass"><p>Phone: <a href="tel:${SHOP.phone}">${SHOP.phone}</a></p><p>Address: ${esc(SHOP.address)}</p><p>Hours: ${esc(SHOP.hours)}</p>${chat}</div><iframe title="Shop map" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(SHOP.mapQuery)}&output=embed"></iframe></div>`,
cart:()=>{const a=items();if(!a.length)return"<h1>Your cart is empty</h1><a class='btn' href='#shop'>Shop now</a>";const total=a.reduce((s,[p,q])=>s+p.price*q,0);return`<h1>Your cart</h1>${a.map(([p,q])=>`<p class="glass">${esc(p.name)} (${esc(p.code)}), ${money(p.price*q)}<br><button class="btn alt" data-q="-1" data-c="${esc(p.code)}" aria-label="Decrease">−</button> ${q} <button class="btn alt" data-q="1" data-c="${esc(p.code)}" aria-label="Increase">+</button> <button class="btn alt" data-q="0" data-c="${esc(p.code)}">Remove</button></p>`).join("")}<h2>Subtotal: ${money(total)}</h2><a class="btn" target="_blank" href="${esc(wa(`Hello! I want to order from ${SHOP.name}.\n\n${a.map(([p,q])=>lines(p,q)).join("\n\n")}\n\nSubtotal: ${money(total)}\nPlease confirm availability and delivery details.`))}">Send order on WhatsApp</a>`}};

function save(){localStorage.setItem("cart",JSON.stringify(cart));$("#count").textContent=items().reduce((s,x)=>s+x[1],0)}
function list(){const q=$("#q").value.toLowerCase(),c=$("#cat").value,s=+$("#sort").value;
let a=P.filter(p=>(p.name+p.code).toLowerCase().includes(q)&&(!c||p.category===c)&&(!$("#in").checked||p.stock>0));
if(s)a.sort((x,y)=>s*(x.price-y.price));$("#list").innerHTML=grid(a)}
function route(){stop();stop=()=>{};const [n,...r]=location.hash.slice(1).split("/"),name=pages[n]?n:"home";
$("#app").innerHTML=pages[name](decodeURIComponent(r.join("/")));save();scrollTo(0,0);
if(name==="shop")list();if(name==="home")wall();gsap.from("#app",{opacity:0,y:20,duration:.5})}

function wall(){const el=$("#wall"),R=new THREE.WebGLRenderer({canvas:el,alpha:true,antialias:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.1,100);
C.position.z=11;const G=new THREE.Group();S.add(G);
for(let i=0;i<28;i++){const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");x.fillStyle="#0b1a3d";x.fillRect(0,0,128,128);x.strokeStyle="#22f3ff";x.lineWidth=5;x.strokeRect(3,3,122,122);x.font="64px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(ICONS[i%12],64,68);
const m=new THREE.Mesh(new THREE.BoxGeometry(1.7,1.7,.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set((i%7-3)*2.1,(1.5-Math.floor(i/7))*2.1,0);G.add(m)}
const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(Array.from({length:600},()=>(Math.random()-.5)*18),3));
const sparks=new THREE.Points(g,new THREE.PointsMaterial({color:0x22f3ff,size:.07}));S.add(sparks);
let mx=0,my=0,id;const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener("pointermove",move);
const size=()=>{const w=el.clientWidth,h=el.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.position.z=Math.max(11,13/C.aspect);C.updateProjectionMatrix()};size();addEventListener("resize",size);
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
(function loop(t=0){G.rotation.y+=(mx*.8-.25-G.rotation.y)*.05;G.rotation.x+=(my*.4-G.rotation.x)*.05;
if(!still){G.children.forEach((m,i)=>m.rotation.y=Math.sin(t/900+i)*.35);sparks.rotation.z=t/9000;sparks.material.opacity=Math.random()}
sparks.material.transparent=true;R.render(S,C);id=requestAnimationFrame(loop)})();
stop=()=>{cancelAnimationFrame(id);removeEventListener("pointermove",move);removeEventListener("resize",size);R.dispose()}}

document.addEventListener("click",e=>{const d=e.target.dataset;
if(d.add){const p=P.find(x=>x.code===d.add),q=Math.max(1,Math.floor($("#qty")?.value)||1);cart[d.add]=Math.min(p.stock,(cart[d.add]||0)+q);save();e.target.textContent="Added to cart"}
if(d.c){const p=P.find(x=>x.code===d.c);cart[d.c]=+d.q?Math.min(p.stock,cart[d.c]+ +d.q):0;if(cart[d.c]<1)delete cart[d.c];route()}});
document.addEventListener("input",e=>{if($("#list"))list();if(e.target.id==="qty"){const p=P.find(x=>x.code===decodeURIComponent(location.hash.split("/")[1])),q=Math.max(1,Math.min(p.stock,Math.floor(e.target.value)||1));$("#buy").href=$("#wab").href=order(p,q)}});
(async()=>{if(db){const{data,error}=await db.from("products").select("*").order("code");if(!error)P=data;else alert("Could not load products. Please refresh.")}
$("#brand").textContent=SHOP.logo+" "+SHOP.name;$("#foot").textContent=`${SHOP.name}. WhatsApp ${SHOP.phone}`;addEventListener("hashchange",route);route()})();
