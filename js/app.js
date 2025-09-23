// js/app.js
// ------------------------------------------------------------------
// Funciones globales de ayuda (formateo de CLP, año en footer),
// carga de destacados en la home, y render de la sesión en el header.
// ------------------------------------------------------------------

/** Formatea un número a CLP: 123456 -> $123.456 */
function clp(n){ return `$${Number(n).toLocaleString('es-CL')}`; }

// Pinta el año actual en el footer (elemento con id="year")
(function(){
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// En Home: pinta 3 productos destacados (los 3 primeros del catálogo)
// Solo corre si existe el contenedor #featured-list en la página actual.
(function(){
  const box = document.getElementById('featured-list');
  if (!box || !window.PRODUCTS) return;
  const featured = PRODUCTS.slice(0,3);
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
})();

// Carga opcional: pinta en el header la sesión (Hola, correo · Salir)
// Se importa de validations.js como módulo dinámico para no romper navegadores viejos.
(async () => {
  try {
    const { renderSessionUI } = await import('./validations.js');
    renderSessionUI();
  } catch {
    // si falla, ignoramos silenciosamente (no es crítico)
  }
})();
