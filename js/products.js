// js/products.js
// Deja el catálogo y categorías en window para que otros scripts (app.js) las vean.

window.CATEGORIES = ["Clásico", "Deportivo", "Smartwatch"];

window.PRODUCTS = [
  { id:"rolx-sub",      name:"Rolex Submariner",  price:12500000, stock:5,  category:"Clásico",   img:"assets/rolex.jpeg", desc:"Icónico reloj de buceo con bisel cerámico." },
  { id:"seiko-5",       name:"Seiko 5 Sports",    price:350000,   stock:20, category:"Deportivo", img:"assets/rolex.jpeg",  desc:"Automático, resistente y con gran relación precio/calidad." },
  { id:"casio-ae1200",  name:"Casio AE-1200",     price:45000,    stock:50, category:"Deportivo", img:"assets/rolex.jpeg",  desc:"El legendario 'Casio Royale' digital." },
  { id:"apple-ultra",   name:"Apple Watch Ultra", price:899000,   stock:8,  category:"Smartwatch",img:"assets/rolex.jpeg",  desc:"Smartwatch premium para deporte y aventura." },
  { id:"orient-bambino",name:"Orient Bambino",    price:210000,   stock:12, category:"Clásico",   img:"assets/rolex.jpeg",  desc:"Vestir elegante con cristal abombado." }
];
