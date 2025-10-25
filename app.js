(function(){
  const CART_KEY = "mirane_cart_v1";
  function loadCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch(e){return[]}}
  function saveCart(c){localStorage.setItem(CART_KEY,JSON.stringify(c));updateCartCount();}
  function addToCart(id,qty=1){const cart=loadCart();const item=cart.find(i=>i.id===id);
    if(item)item.qty+=qty;else{const p=PRODUCTS.find(p=>p.id===id);cart.push({id,title:p.title,price:p.price,qty});}
    saveCart(cart);}
  function updateCartCount(){const cart=loadCart();const total=cart.reduce((s,i)=>s+i.qty,0);
    document.querySelectorAll('#cart-link').forEach(el=>el.textContent=`Cart (${total})`);}
  function renderGrid(){const grid=document.getElementById('product-grid');if(!grid)return;
    grid.innerHTML=PRODUCTS.map(p=>`
    <article class='card'>
      <img src='${p.img}' alt='${p.title}'>
      <h3>${p.title}</h3>
      <p>$${p.price.toFixed(2)}</p>
      <button class='btn' data-id='${p.id}' data-action='add'>Add to Cart</button>
    </article>`).join('');}
  document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    const action=b.dataset.action;const id=b.dataset.id;if(action==='add')addToCart(id,1);});
  document.addEventListener('DOMContentLoaded',()=>{renderGrid();updateCartCount();
    const cartEl=document.getElementById('cart-contents');if(cartEl){const cart=loadCart();
      if(cart.length===0)cartEl.innerHTML='<p>Your cart is empty.</p>';else{
        const rows=cart.map(i=>`<div>${i.title} x ${i.qty} - $${(i.price*i.qty).toFixed(2)}</div>`).join('');
        const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
        cartEl.innerHTML=rows+`<p><strong>Total: $${total.toFixed(2)}</strong></p>`;
        document.getElementById('place-order').addEventListener('click',()=>{
          alert('Demo order placed!');localStorage.removeItem(CART_KEY);updateCartCount();window.location='index.html';
        });}}});})();