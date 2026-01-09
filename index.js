// Products and cart with images
const products = {
  skin: [
    {name:"Vitamin C Serum", price:20, img:"img/vitamin c.jpg"},
    {name:"Glow Moisturizer", price:22, img:"img/moisturizer.jpg"},
    {name:"Night Repair Cream", price:24, img:"img/repair.jpg"}
  ],
  hair: [
    {name:"Hair Oil", price:20, img:"img/hair oil.jpg"},
    {name:"Anti Hairfall Shampoo", price:22, img:"img/shampoo.jpg"},
    {name:"Conditioner", price:24, img:"img/condinar.jpg"}
  ],
  lip: [
    {name:"Lip Balm", price:20, img:"img/lip.jpg"},
    {name:"Lip Scrub", price:22, img:"img/lip1.jpg"},
    {name:"Matte Lipstick", price:24, img:"img/lip2.jpg"}
  ],
  body: [
    {name:"Body Lotion", price:20, img:"img/lotion.jpg"},
    {name:"Body Butter", price:22, img:"img/butter.jpg"},
    {name:"Body Wash", price:24, img:"img/body wash.jpg"}
  ]
};

let cart=[];

function render(cat,el){
  el.innerHTML="";
  products[cat].forEach((item,i)=>{
    el.innerHTML+=`
      <div class="card">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p class="price">$${item.price}</p>
        <button class="btn small" onclick="addToCart('${item.name}',${item.price},'${item.img}')">Add ✚</button>
      </div>`;
  });
}

render("skin",skinGrid);
render("hair",hairGrid);
render("lip",lipGrid);
render("body",bodyGrid);

function addToCart(name,price,img){
  let existing = cart.find(i=>i.name===name);
  if(existing){existing.qty+=1;}
  else{cart.push({name,price,qty:1,img});}
  updateCart();
}

function updateCart(){
  const countEl=document.getElementById("count");
  const cartItems=document.getElementById("cartItems");
  const totalEl=document.getElementById("total");
  countEl.innerText=cart.reduce((acc,i)=>acc+i.qty,0);
  cartItems.innerHTML="";
  let sum=0;
  cart.forEach((i,index)=>{
    sum+=i.price*i.qty;
    cartItems.innerHTML+=`
      <div class="cart-item">
        <div>
          <img src="${i.img}" width="50" height="50" style="border-radius:8px; margin-right:5px;">
          ${i.name} $${i.price} 
          <div class="qty">Qty: <button onclick="changeQty(${index},-1)">−</button> ${i.qty} <button onclick="changeQty(${index},1)">+</button></div>
        </div>
        <span class="remove" onclick="removeItem(${index})">✖</span>
      </div>`;
  });
  totalEl.innerText=sum;
}
function toggleCart(){document.getElementById("cart").classList.toggle("open")}
function changeQty(i,delta){cart[i].qty+=delta;if(cart[i].qty<1)cart[i].qty=1;updateCart();}
function removeItem(i){cart.splice(i,1);updateCart();}
function checkout(){if(cart.length===0){alert("Cart empty"); return;}cart=[];updateCart();toggleCart();document.getElementById("modal").style.display="flex";}
function closeModal(){document.getElementById("modal").style.display="none";}

// Search filter
document.getElementById("search").addEventListener("input",e=>{
let val=e.target.value.toLowerCase();
Object.keys(products).forEach(cat=>{
let el=document.getElementById(cat+"Grid");
let filtered=products[cat].filter(p=>p.toLowerCase().includes(val));
renderCat(cat,el,filtered);
});
});
function renderCat(cat,el,list){
el.innerHTML="";
list.forEach((name,i)=>{
el.innerHTML+=`
<div class="card">
<img src="https://via.placeholder.com/300x200?text=${name}">
<h3>${name}</h3>
<p class="price">$${20+i}</p>
<button class="btn small" onclick="addToCart('${name}',${20+i})">Add ✚</button>
</div>`;
});
}
function explore(cat){window.location.href=`${cat}-explore.html`}

// Dropdown click
const catToggle = document.getElementById('catToggle');
const catMenu = document.getElementById('catMenu');
catToggle.addEventListener('click', e => {
  e.preventDefault();
  catMenu.classList.toggle('show');
});

// Mobile dropdown
const catToggleMobile = document.getElementById('catToggleMobile');
const catMenuMobile = document.getElementById('catMenuMobile');
catToggleMobile.addEventListener('click', e => {
  e.preventDefault();
  catMenuMobile.classList.toggle('show');
});

// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', ()=>{
  mobileMenu.classList.toggle('show');
});

// Close dropdown if click outside
document.addEventListener('click', e => {
  if(!catToggle.contains(e.target) && !catMenu.contains(e.target)){
    catMenu.classList.remove('show');
  }
  if(!catToggleMobile.contains(e.target) && !catMenuMobile.contains(e.target)){
    catMenuMobile.classList.remove('show');
  }
  if(!hamburger.contains(e.target) && !mobileMenu.contains(e.target)){
    mobileMenu.classList.remove('show');
  }
});