'use strict';
const categories=[
 {label:'All Medicines',key:'All',image:'all-medicines.webp'},
 {label:'Healthcare Devices',key:'Devices',image:'devices.webp'},
 {label:'Vitamins & Supplements',key:'Vitamins',image:'vitamins.webp'},
 {label:'First Aid',key:'First Aid',image:'first-aid.webp'},
 {label:'Personal Care',key:'Personal Care',image:'personal-care.webp'},
 {label:'Baby Care',key:'Baby Care',image:'baby-care.webp'},
 {label:'Skincare',key:'Skincare',image:'skincare.webp'},
 {label:'Wellness & Fitness',key:'Wellness',image:'wellness.webp'}
];
const products=[
 {id:1,name:'Paracetamol 500 mg',category:'Medicine',image:'pain-relief.webp',price:320,old:360,discount:'11% OFF',rating:'4.8',reviews:'2,530'},
 {id:2,name:'Vitamin C 1000 mg',category:'Vitamins',image:'vitamin-c.webp',price:220,old:250,discount:'12% OFF',rating:'4.7',reviews:'1,890'},
 {id:3,name:'Omeprazole 20 mg',category:'Medicine',image:'omeprazole.webp',price:180,old:220,discount:'18% OFF',rating:'4.6',reviews:'1,240'},
 {id:4,name:'Cough Syrup 100 ml',category:'Medicine',image:'cough-syrup.webp',price:150,old:180,discount:'17% OFF',rating:'4.5',reviews:'980'},
 {id:5,name:'Multivitamin 30 Tablets',category:'Vitamins',image:'multivitamin.webp',price:195,old:225,discount:'13% OFF',rating:'4.7',reviews:'560'},
 {id:6,name:'First Aid Kit',category:'First Aid',image:'first-aid-kit.webp',price:145,old:170,discount:'15% OFF',rating:'4.7',reviews:'240'},
 {id:7,name:'Hand Sanitizer 500 ml',category:'Personal Care',image:'sanitizer.webp',price:65,old:80,discount:'19% OFF',rating:'4.6',reviews:'315'},
 {id:8,name:'Aloe Vera Lotion 400 ml',category:'Baby Care',image:'aloe-lotion.webp',price:115,old:140,discount:'18% OFF',rating:'4.8',reviews:'420'},
 {id:9,name:'Herbal Wellness Tea',category:'Wellness',image:'herbal-tea.webp',price:85,old:100,discount:'15% OFF',rating:'4.5',reviews:'190'},
 {id:10,name:'Adhesive Bandages',category:'First Aid',image:'bandages.webp',price:45,old:55,discount:'18% OFF',rating:'4.7',reviews:'300'},
 {id:11,name:'Omega 3 Supplement',category:'Vitamins',image:'omega-3.webp',price:260,old:300,discount:'13% OFF',rating:'4.7',reviews:'510'},
 {id:12,name:'Gentle Facial Cleanser',category:'Skincare',image:'face-wash.webp',price:130,old:160,discount:'19% OFF',rating:'4.6',reviews:'205'},
 {id:13,name:'Blood Pressure Monitor',category:'Devices',image:'blood-pressure-monitor.svg',price:550,old:620,discount:'11% OFF',rating:'4.6',reviews:'78'},
 {id:14,name:'Digital Thermometer',category:'Devices',image:'blood-pressure-monitor.svg',price:95,old:120,discount:'21% OFF',rating:'4.6',reviews:'128'}
];
let selectedCategory='All',searchTerm='',showAll=false;
let cart=JSON.parse(localStorage.getItem('wellcare_cart_v3')||'[]');
const categoryList=document.getElementById('categoryList'),grid=document.getElementById('productGrid');
const currency=n=>'M'+Number(n).toFixed(0);
function categoryMatches(product){
 if(selectedCategory==='All')return true;
 if(selectedCategory==='All Medicines')return product.category==='Medicine';
 return product.category===selectedCategory;
}
function renderCategories(){
 categoryList.innerHTML=categories.map(c=>`<button type="button" class="category-item ${selectedCategory===c.key?'active':''}" data-category="${c.key}"><img src="assets/categories/${c.image}" alt="" loading="lazy"><span>${c.label}</span></button>`).join('');
}
function getFiltered(){
 return products.filter(p=>categoryMatches(p)&&(`${p.name} ${p.category}`.toLowerCase().includes(searchTerm)));
}
function renderProducts(){
 const list=getFiltered();
 const displayed=(showAll||selectedCategory!=='All'||searchTerm)?list:list.slice(0,8);
 grid.innerHTML=displayed.map(p=>`<article class="product-card"><div class="product-image"><img src="assets/products/${p.image}" alt="${p.name} packshot" loading="lazy"></div><div class="product-info"><h3 class="product-name">${p.name}</h3><div class="rating"><i class="fa-solid fa-star"></i> ${p.rating} <span>(${p.reviews})</span></div><div class="price-row"><strong class="price">${currency(p.price)}</strong><span class="old-price">${currency(p.old)}</span><span class="discount">${p.discount}</span></div><button class="add-cart" type="button" data-add="${p.id}"><i class="fa-solid fa-cart-shopping me-2"></i>Add to Cart</button></div></article>`).join('');
 document.getElementById('noResults').classList.toggle('d-none',list.length>0);
 document.getElementById('viewAll').innerHTML=showAll?'Show Less <i class="fa-solid fa-arrow-up"></i>':'View All <i class="fa-solid fa-arrow-right"></i>';
}
function persist(){localStorage.setItem('wellcare_cart_v3',JSON.stringify(cart));renderCart();}
function addCart(id){const p=products.find(p=>p.id===id);const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});persist();toast(`${p.name} added to your cart`);}
function renderCart(){
 document.getElementById('cartCount').textContent=cart.reduce((n,x)=>n+x.qty,0);
 let sum=0;
 document.getElementById('cartItems').innerHTML=cart.length?cart.map(x=>{let p=products.find(p=>p.id===x.id);if(!p)return '';sum+=p.price*x.qty;return `<div class="cart-line"><img src="assets/products/${p.image}" alt="${p.name}"><div class="cart-line-content"><strong>${p.name}</strong><div>${currency(p.price)} each</div><div class="qty"><button type="button" data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button type="button" data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button><button type="button" data-remove="${p.id}" class="btn btn-sm text-danger">Remove</button></div></div></div>`}).join(''):'<p class="text-muted py-4">Your cart is empty.</p>';
 document.getElementById('subtotal').textContent='M'+sum.toFixed(2);
}
function toast(message){document.getElementById('toastText').textContent=message;bootstrap.Toast.getOrCreateInstance(document.getElementById('toast'),{delay:2400}).show();}
categoryList.addEventListener('click',e=>{const btn=e.target.closest('[data-category]');if(!btn)return;selectedCategory=btn.dataset.category;showAll=true;renderCategories();renderProducts();document.getElementById('products').scrollIntoView({behavior:'smooth',block:'start'});});
document.getElementById('searchForm').addEventListener('submit',e=>{e.preventDefault();searchTerm=document.getElementById('searchInput').value.trim().toLowerCase();showAll=true;renderProducts();document.getElementById('products').scrollIntoView({behavior:'smooth'});});
document.getElementById('searchInput').addEventListener('input',e=>{searchTerm=e.target.value.trim().toLowerCase();showAll=!!searchTerm;renderProducts();});
document.getElementById('viewAll').addEventListener('click',()=>{if(selectedCategory!=='All'||searchTerm){selectedCategory='All';searchTerm='';document.getElementById('searchInput').value='';showAll=false;renderCategories();}else showAll=!showAll;renderProducts();});
grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)addCart(Number(b.dataset.add));});
document.getElementById('cartItems').addEventListener('click',e=>{const q=e.target.closest('[data-qty]'),r=e.target.closest('[data-remove]');if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));if(item){item.qty+=Number(q.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);persist();}}if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));persist();}});
document.getElementById('checkout').addEventListener('click',()=>toast('Demo checkout: connect your payment and order backend to complete purchases.'));
document.getElementById('subscribe').addEventListener('submit',e=>{e.preventDefault();toast('Thank you for subscribing!');e.target.reset();});
document.getElementById('year').textContent=new Date().getFullYear();renderCategories();renderProducts();renderCart();
