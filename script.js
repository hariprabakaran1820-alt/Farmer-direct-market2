const products = [
 {id:1,name:"Tomato",cat:"Vegetables",emoji:"🍅",price:30,market:40},
 {id:2,name:"Potato",cat:"Vegetables",emoji:"🥔",price:28,market:35},
 {id:3,name:"Onion",cat:"Vegetables",emoji:"🧅",price:35,market:45},
 {id:4,name:"Carrot",cat:"Vegetables",emoji:"🥕",price:45,market:55},
 {id:5,name:"Cabbage",cat:"Vegetables",emoji:"🥬",price:32,market:40},
 {id:6,name:"Cauliflower",cat:"Vegetables",emoji:"🥦",price:48,market:60},
 {id:7,name:"Brinjal",cat:"Vegetables",emoji:"🍆",price:38,market:48},
 {id:8,name:"Ladies Finger",cat:"Vegetables",emoji:"🫛",price:42,market:52},
 {id:9,name:"Beans",cat:"Vegetables",emoji:"🫘",price:50,market:62},
 {id:10,name:"Green Chilli",cat:"Vegetables",emoji:"🌶️",price:60,market:75},
 {id:11,name:"Apple",cat:"Fruits",emoji:"🍎",price:140,market:165},
 {id:12,name:"Banana",cat:"Fruits",emoji:"🍌",price:55,market:65},
 {id:13,name:"Mango",cat:"Fruits",emoji:"🥭",price:100,market:125},
 {id:14,name:"Orange",cat:"Fruits",emoji:"🍊",price:80,market:95},
 {id:15,name:"Grapes",cat:"Fruits",emoji:"🍇",price:90,market:110},
 {id:16,name:"Watermelon",cat:"Fruits",emoji:"🍉",price:35,market:45},
 {id:17,name:"Papaya",cat:"Fruits",emoji:"🍈",price:45,market:55},
 {id:18,name:"Pomegranate",cat:"Fruits",emoji:"ザ",price:160,market:190},
 {id:19,name:"Pineapple",cat:"Fruits",emoji:"🍍",price:70,market:85},
 {id:20,name:"Guava",cat:"Fruits",emoji:"🍐",price:65,market:80}
];
let cart = JSON.parse(localStorage.getItem("fdm-cart")||"[]");
let orders = JSON.parse(localStorage.getItem("fdm-orders")||"[]");
let category = "All";
const money = n => "₹"+Number(n).toFixed(2);
function save(){localStorage.setItem("fdm-cart",JSON.stringify(cart));localStorage.setItem("fdm-orders",JSON.stringify(orders));}
function renderProducts(){
 const q=(document.getElementById("search")?.value||"").toLowerCase();
 const list=products.filter(p=>(category==="All"||p.cat===category)&&p.name.toLowerCase().includes(q));
 document.getElementById("products").innerHTML=list.map(p=>`<article class="product"><div class="product-emoji">${p.emoji}</div><div class="product-info"><h3>${p.name}</h3><small>${p.cat} • per kg</small><div class="price-row"><span class="price">${money(p.price)}/kg</span><button class="add" onclick="addToCart(${p.id})">+ Add</button></div></div></article>`).join("")||'<p class="empty">No products found.</p>';
}
function setCategory(c,el){category=c;document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));el.classList.add("active");renderProducts();}
function addToCart(id){let item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save();updateCartCount();toast("Added to cart");}
function updateCartCount(){document.getElementById("cart-count").textContent=cart.reduce((s,x)=>s+x.qty,0);}
function showCart(){document.getElementById("cart-modal").classList.add("open");renderCart();}
function closeCart(){document.getElementById("cart-modal").classList.remove("open");}
function changeQty(id,delta){let x=cart.find(i=>i.id===id);if(x){x.qty+=delta;if(x.qty<=0)cart=cart.filter(i=>i.id!==id);}save();renderCart();updateCartCount();}
function renderCart(){
 const box=document.getElementById("cart-items");
 if(!cart.length){box.innerHTML='<p class="empty">Your cart is empty. Add fresh produce from the shop.</p>';document.getElementById("cart-bill").innerHTML="";return;}
 box.innerHTML=cart.map(x=>{let p=products.find(z=>z.id===x.id);return `<div class="cart-line"><div><b>${p.emoji} ${p.name}</b><br><small>${money(p.price)} / kg</small></div><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button> ${x.qty} kg <button onclick="changeQty(${p.id},1)">+</button></div><b>${money(p.price*x.qty)}</b></div>`}).join("");
 let subtotal=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 document.getElementById("cart-bill").innerHTML=`<div><span>Subtotal</span><b>${money(subtotal)}</b></div><div><span>Delivery charge</span><b>Added at checkout</b></div>`;
}
function placeOrder(e){
 e.preventDefault();if(!cart.length){toast("Your cart is empty");return;}
 const name=document.getElementById("customer-name").value.trim(),phone=document.getElementById("customer-phone").value.trim(),address=document.getElementById("customer-address").value.trim();
 const fee=Number(document.getElementById("delivery-option").value),subtotal=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 const id="FDM"+Date.now().toString().slice(-6);
 const order={id,name,phone,address,items:cart.map(x=>({...x})),subtotal,fee,total:subtotal+fee,status:"Order Placed",created:Date.now(),history:[{status:"Order Placed",time:Date.now()}]};
 orders.unshift(order);cart=[];save();updateCartCount();closeCart();document.getElementById("checkout-form").reset();document.getElementById("track-id").value=id;trackOrder();renderAdmin();toast("Order placed! Your ID is "+id);
}
const statuses=["Order Placed","Order Confirmed","Processing","Packed","Out for Delivery","Delivered"];
function trackOrder(){
 const id=document.getElementById("track-id").value.trim().toUpperCase(),o=orders.find(x=>x.id.toUpperCase()===id),target=document.getElementById("tracking-result");
 if(!o){target.innerHTML='<p class="empty">Order not found. Check the order ID in this browser.</p>';return;}
 const current=statuses.indexOf(o.status);
 const steps=statuses.map((s,i)=>`<div class="step ${i<=current?"done":""}"><div class="dot">${i<=current?"✓":i+1}</div>${s}</div>`).join("");
 const remaining=Math.max(0,600-Math.floor((Date.now()-o.created)/1000));
 target.innerHTML=`<div class="tracking-card"><b>Order ${o.id}</b> <span class="small">• ${new Date(o.created).toLocaleString()}</span><h3>${o.status}</h3><div class="steps">${steps}</div><p><b>Preparation target:</b> 10 minutes from order placement. <span class="muted">${remaining?Math.floor(remaining/60)+"m "+remaining%60+"s target time remaining":"10-minute target elapsed"}</span></p><p class="small">Total: ${money(o.total)} • Delivery address: ${escapeHtml(o.address)}</p><p class="small">Latest status is updated by the store admin. This demo does not provide live GPS location.</p></div>`;
}
function renderAdmin(){
 document.getElementById("admin-stats").innerHTML=`<div class="stat"><strong>${orders.length}</strong><small>Total orders</small></div><div class="stat"><strong>${orders.filter(o=>o.status!=="Delivered").length}</strong><small>Active orders</small></div><div class="stat"><strong>${money(orders.reduce((s,o)=>s+o.total,0))}</strong><small>Order value</small></div>`;
 document.getElementById("orders-table").innerHTML=orders.map(o=>`<tr><td><b>${o.id}</b></td><td>${escapeHtml(o.name)}<br><small>${escapeHtml(o.phone)}</small></td><td>${o.items.map(x=>products.find(p=>p.id===x.id).name+" × "+x.qty+"kg").join(", ")}</td><td>${money(o.total)}</td><td>${o.status}</td><td><select onchange="updateStatus('${o.id}',this.value)">${statuses.map(s=>`<option ${s===o.status?"selected":""}>${s}</option>`).join("")}</select></td></tr>`).join("")||'<tr><td colspan="6">No orders yet. Place a test order to see it here.</td></tr>';
}
function updateStatus(id,status){let o=orders.find(x=>x.id===id);if(o){o.status=status;o.history.push({status,time:Date.now()});save();renderAdmin();if(document.getElementById("track-id").value.toUpperCase()===id)trackOrder();toast("Order status updated");}}
function calculateCompare(){
 const id=Number(document.getElementById("compare-product").value),p=products.find(x=>x.id===id),qty=Math.max(0,Number(document.getElementById("compare-qty").value)||0);
 const saving=(p.market-p.price)*qty;
 document.getElementById("savings").textContent=money(saving);
 document.getElementById("compare-detail").textContent=`Market estimate ${money(p.market*qty)} • Farmer-direct ${money(p.price*qty)} for ${qty} kg`;
}
function toast(msg){let t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.getElementById("compare-product").innerHTML=products.map(p=>`<option value="${p.id}">${p.name}</option>`).join("");
renderProducts();updateCartCount();renderAdmin();calculateCompare();
