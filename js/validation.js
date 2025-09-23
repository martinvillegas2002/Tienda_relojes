// js/validations.js
// ------------------------------------------------------------------
// Validaciones reutilizables + "sesión" simple con localStorage.
// - isAllowedEmail: restringe dominios
// - isValidPassword: 4 a 10 caracteres
// - isLengthBetween: largo de textos
// - setFieldState: pone clases .is-valid / .is-invalid
// - setSession/getSession/clearSession: maneja sesión por correo
// - renderSessionUI: pinta "Hola, correo · Salir" o "Login/Registro" en el header
// ------------------------------------------------------------------

// RegEx de dominios permitidos (duoc.cl / profesor.duoc.cl / gmail.com)
const ALLOWED_DOMAINS = /@(?:duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;

// Valida si el correo tiene uno de esos dominios
export function isAllowedEmail(email) {
  return ALLOWED_DOMAINS.test(String(email || '').trim());
}

// Password entre 4 y 10 caracteres
export function isValidPassword(pwd) {
  const s = String(pwd || '');
  return s.length >= 4 && s.length <= 10;
}

// Texto con largo dentro de [min,max]
export function isLengthBetween(text, min, max) {
  const s = String(text || '').trim();
  return s.length >= min && s.length <= max;
}

// Pinta borde rojo/verde en inputs (usa clases del CSS)
export function setFieldState(inputEl, ok) {
  if (!inputEl) return;
  inputEl.classList.remove('is-valid', 'is-invalid');
  inputEl.classList.add(ok ? 'is-valid' : 'is-invalid');
}

// ---------- Sesión (localStorage) ----------
const SESSION_KEY = 'sessionUser';

// Guarda el correo como "sesión"
export function setSession(email) { localStorage.setItem(SESSION_KEY, String(email || '')); }

// Devuelve el correo de la sesión (o vacío si no hay)
export function getSession() { return localStorage.getItem(SESSION_KEY) || ''; }

// Cierra sesión
export function clearSession() { localStorage.removeItem(SESSION_KEY); }

// Pinta en el header el estado de sesión (requiere .nav en el HTML)
export function renderSessionUI() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  // elimina render previo si existe
  const old = nav.querySelector('#session-box');
  if (old) old.remove();

  // crea un span con el contenido dinámico
  const span = document.createElement('span');
  span.id = 'session-box';
  span.style.marginLeft = '8px';
  span.style.opacity = '0.9';

  const email = getSession();
  span.innerHTML = email
    ? `| Hola, <strong>${email}</strong> · <a href="#" id="btn-logout">Salir</a>`
    : `| <a href="login.html">Login</a> / <a href="registro.html">Registro</a>`;

  nav.appendChild(span);

  // si hay botón salir, lo activamos
  const logout = document.getElementById('btn-logout');
  if (logout) {
    logout.addEventListener('click', (e) => {
      e.preventDefault();
      clearSession();
      renderSessionUI(); // refresca el header
    });
  }
}
