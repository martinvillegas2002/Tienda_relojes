// js/products.js
// ------------------------------------------------------------------
// Este archivo define el CATALOGO de productos y las CATEGORÍAS.
// Son arrays globales (PRODUCTS y CATEGORIES) que otras páginas usan.
// ------------------------------------------------------------------

// Lista de categorías disponibles (para filtros)
const CATEGORIES = ["Clásico", "Deportivo", "Smartwatch"];

// Catálogo (id único, nombre, precio en CLP, stock, categoría, imagen y descripción)
const PRODUCTS = [
  { id:"rolx-sub",      name:"Rolex Submariner",     price:12500000, stock:5,  category:"Clásico",   img:"https://picsum.photos/seed/rolx/900/700",   desc:"Icónico reloj de buceo con bisel cerámico." },
  { id:"seiko-5",       name:"Seiko 5 Sports",       price:350000,   stock:20, category:"Deportivo", img:"https://picsum.photos/seed/seiko/900/700",  desc:"Automático, resistente y con gran relación precio/calidad." },
  { id:"casio-ae1200",  name:"Casio AE-1200",        price:45000,    stock:50, category:"Deportivo", img:"https://picsum.photos/seed/casio/900/700",  desc:"El legendario 'Casio Royale' digital." },
  { id:"apple-ultra",   name:"Apple Watch Ultra",    price:899000,   stock:8,  category:"Smartwatch",img:"https://picsum.photos/seed/ultra/900/700",  desc:"Smartwatch premium para deporte y aventura." },
  { id:"orient-bambino",name:"Orient Bambino",       price:210000,   stock:12, category:"Clásico",   img:"https://picsum.photos/seed/bambino/900/700",desc:"Vestir elegante con cristal abombado." }
];

// Nota: usa tus imágenes en /assets si prefieres. Aquí uso picsum de ejemplo.
