// js/app.js
// -----------------------------------------------------------
// Utilidades base
function clp(n){ return `$${Number(n).toLocaleString('es-CL')}`; }
window.clp = clp; // por si lo usas en otros archivos

// Año en el footer
(function(){
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// -----------------------------------------------------------
// DESTACADOS (Home): pinta 3–4 productos en #featured-list
function renderFeatured(){
  const box = document.getElementById('featured-list');
  if (!box) return; // esta página no tiene destacados

  // Verifica que el catálogo esté cargado
  if (!window.PRODUCTS || !Array.isArray(PRODUCTS)) {
    box.innerHTML = '<p style="opacity:.7">No se pudo cargar el catálogo (js/products.js).</p>';
    return;
  }

  // Toma los primeros 4 como destacados (ajusta si quieres)
  const featured = PRODUCTS.slice(0, 4);

  box.innerHTML = featured.map(p => `
    <article class="card">
      <img src="${p.img}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="price">${clp(p.price)}</p>
        <a class="btn" href="detalle-producto.html?id=${encodeURIComponent(p.id)}">Ver detalle</a>
      </div>
    </article>
  `).join('');
}

// Lanza al cargar el DOM
document.addEventListener('DOMContentLoaded', renderFeatured);
