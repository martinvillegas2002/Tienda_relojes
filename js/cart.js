// js/cart.js
// ------------------------------------------------------------------
// Carrito básico con localStorage:
// - addToCart(id, qty)
// - removeFromCart(id), clearCart()
// - renderCart() para productos.html
// - contador en el header (#cart-count)
// ------------------------------------------------------------------

// Clave de almacenamiento
const CART_KEY='cart';

// Lee el carrito del localStorage (array de {id, qty})
const loadCart = ()=>{ try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch{return[]} };

// Guarda el carrito (array) en localStorage
const saveCart = (c)=>localStorage.setItem(CART_KEY, JSON.stringify(c));

// Devuelve la cantidad total de unidades (para el badge del header)
const getCartCount = ()=> loadCart().reduce((a,i)=>a+Number(i.qty||0),0);

// Agrega una unidad (o más) de un producto por id
function addToCart(id, qty=1){
  const cart=loadCart();
  const it=cart.find(i=>i.id===id);
  if(it) it.qty+=qty; else cart.push({id,qty});
  saveCart(cart);
  // Actualiza el contador del header si existe
  const badge=document.getElementById('cart-count');
  if(badge) badge.textContent=getCartCount();
}

// Elimina una línea del carrito (por id)
const removeFromCart=(id)=>{ saveCart(loadCart().filter(i=>i.id!==id)); };

// Vacía todo el carrito
const clearCart=()=>{ 
  saveCart([]); 
  const badge=document.getElementById('cart-count'); 
  if(badge) badge.textContent='0'; 
};

// Convierte {id, qty} a objeto de producto con totales (o null si no existe)
function expandCartItem({id,qty}){
  const p=PRODUCTS.find(x=>x.id===id);
  return p? {...p, qty, lineTotal:p.price*qty} : null;
}

// Pinta la lista del carrito en productos.html (si hay contenedores)
function renderCart(){
  const list=document.getElementById('cart-items');     // contenedor de líneas
  const sub=document.getElementById('cart-subtotal');   // subtotal
  if(!list||!sub) return;                               // si no estamos en esa página, salir

  const items=loadCart().map(expandCartItem).filter(Boolean);
  if(!items.length){
    list.innerHTML='<p>Tu carrito está vacío.</p>';
    sub.textContent=clp(0);
    return;
  }

  // pinta cada línea con botón "Eliminar"
  list.innerHTML=items.map(p=>`
    <div class="cart-item">
      <div><strong>${p.name}</strong><br><small>${clp(p.price)} × ${p.qty}</small></div>
      <div><strong>${clp(p.lineTotal)}</strong> <button class="btn-secondary" data-remove="${p.id}">Eliminar</button></div>
    </div>`).join('');

  // Subtotal sumando todos los lineTotal
  sub.textContent=clp(items.reduce((a,p)=>a+p.lineTotal,0));

  // Delegación: al click en "Eliminar", quitar del carrito y volver a pintar
  list.onclick=(e)=>{
    const b=e.target.closest('[data-remove]');
    if(!b) return;
    removeFromCart(b.dataset.remove);
    renderCart();
    const badge=document.getElementById('cart-count');
    if(badge) badge.textContent=getCartCount();
  };
}

// Hooks para la página de productos (si existen botones/contadores)
(function(){
  const btn=document.getElementById('btn-clear');
  if(btn){ btn.addEventListener('click', ()=>{ clearCart(); renderCart(); }); }
  // contador inicial
  const badge=document.getElementById('cart-count'); 
  if(badge) badge.textContent=getCartCount();
})();
