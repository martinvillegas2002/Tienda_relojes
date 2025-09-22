// js/validations.js
// ======================================================
// Validaciones usadas en login/registro/contacto
// - domains permitidos: duoc.cl, profesor.duoc.cl, gmail.com
// - password: 4 a 10 caracteres
// - utilidades: guardar sesión simple en localStorage
// ======================================================

const ALLOWED_DOMAINS = /@(?:duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;

export function isAllowedEmail(email) {
  return ALLOWED_DOMAINS.test(String(email || '').trim());
}

export function isValidPassword(pwd) {
  const s = String(pwd || '');
  return s.length >= 4 && s.length <= 10;
}

// ================= Sesión simple ======================
// Guardamos solo el correo para "simular login".
const SESSION_KEY = 'sessionUser';

export function setSession(email) {
  localStorage.setItem(SESSION_KEY, String(email || ''));
}

export function getSession() {
  return localStorage.getItem(SESSION_KEY) || '';
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// Pintar “Hola, correo” o “Login” en el header si existe el contenedor
export function renderSessionUI() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  // Elimina si ya hay uno previo
  const old = nav.querySelector('#session-box');
  if (old) old.remove();

  const span = document.createElement('span');
  span.id = 'session-box';
  span.style.marginLeft = '8px';
  span.style.opacity = '0.9';

  const email = getSession();
  if (email) {
    span.innerHTML = `| Hola, <strong>${email}</strong> · <a href="#" id="btn-logout">Salir</a>`;
  } else {
    span.innerHTML = `| <a href="login.html">Login</a> / <a href="registro.html">Registro</a>`;
  }
  nav.appendChild(span);

  const logout = document.getElementById('btn-logout');
  if (logout) {
    logout.addEventListener('click', (e) => {
      e.preventDefault();
      clearSession();
      renderSessionUI();
    });
  }
}
