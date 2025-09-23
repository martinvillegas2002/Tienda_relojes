// js/validations.js
// ------------------------------------------------------------------
// VALIDACIONES + SESIÓN + ROLES
// - isAllowedEmail: restringe dominios
// - isValidPassword: 4 a 10 caracteres
// - isLengthBetween: largo de textos
// - setFieldState: pone clases .is-valid / .is-invalid
// - RUN (Chile): limpiar y validar dígito verificador
// - Sesión: guarda correo + rol inferido (Admin/Vendedor/Cliente)
// - renderSessionUI: pinta "Hola, correo (ROL) · Salir" o "Login/Registro"
// ------------------------------------------------------------------

// Dominios permitidos
const ALLOWED_DOMAINS = /@(?:duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;

// Correo con dominio permitido
export function isAllowedEmail(email) {
  return ALLOWED_DOMAINS.test(String(email || '').trim());
}

// Password 4 a 10 chars
export function isValidPassword(pwd) {
  const s = String(pwd || '');
  return s.length >= 4 && s.length <= 10;
}

// Largo dentro de [min,max]
export function isLengthBetween(text, min, max) {
  const s = String(text || '').trim();
  return s.length >= min && s.length <= max;
}

// Aplica estado visual (verde/rojo)
export function setFieldState(inputEl, ok) {
  if (!inputEl) return;
  inputEl.classList.remove('is-valid', 'is-invalid');
  inputEl.classList.add(ok ? 'is-valid' : 'is-invalid');
}

// -------------------- RUN (Chile) --------------------
// Limpia un RUN/RUT: quita puntos y guiones, devuelve "XXXXXXXXX" (sin DV)
export function cleanRun(run) {
  return String(run || '').replace(/[.\-]/g, '').toUpperCase();
}

// Calcula DV del RUN (método clásico)
export function dvRun(numStr) {
  let M = 0, S = 1;
  for (; numStr; numStr = Math.floor(numStr / 10)) {
    S = (S + (numStr % 10) * (9 - (M++ % 6))) % 11;
  }
  return S ? String(S - 1) : 'K';
}

// Valida un RUN escrito como "12.345.678-5" o "12345678-5" o "123456785"
export function isValidRun(run) {
  const r = cleanRun(run);
  if (r.length < 2) return false;
  const cuerpo = r.slice(0, -1);
  const dv = r.slice(-1);
  if (!/^\d+$/.test(cuerpo)) return false;
  return dvRun(Number(cuerpo)) === dv;
}

// -------------------- Sesión + Rol --------------------
// Claves de localStorage
const SESSION_EMAIL = 'sessionUser';
const SESSION_ROLE  = 'sessionRole';

// Inferimos rol por correo (simple y suficiente para esta evaluación)
// - profesor.duoc.cl → Admin
// - duoc.cl → Vendedor
// - otros (incluye gmail.com) → Cliente
function inferRoleFromEmail(email) {
  const e = String(email || '').toLowerCase();
  if (/@profesor\.duoc\.cl$/.test(e)) return 'Admin';
  if (/@duoc\.cl$/.test(e))           return 'Vendedor';
  return 'Cliente';
}

export function setSession(email) {
  localStorage.setItem(SESSION_EMAIL, String(email || ''));
  localStorage.setItem(SESSION_ROLE,  inferRoleFromEmail(email));
}
export function getSession() {
  return localStorage.getItem(SESSION_EMAIL) || '';
}
export function getRole() {
  return localStorage.getItem(SESSION_ROLE) || '';
}
export function clearSession() {
  localStorage.removeItem(SESSION_EMAIL);
  localStorage.removeItem(SESSION_ROLE);
}

// Pinta estado en header (requiere .nav en el HTML)
export function renderSessionUI() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const old = nav.querySelector('#session-box');
  if (old) old.remove();

  const span = document.createElement('span');
  span.id = 'session-box';
  span.style.marginLeft = '8px';
  span.style.opacity = '0.9';

  const email = getSession();
  const role  = getRole();

  // Si Admin, mostramos link al módulo de administración
  const adminLink = role === 'Admin' ? ` · <a href="admin/admin.html">Admin</a>` : '';

  span.innerHTML = email
    ? `| Hola, <strong>${email}</strong> <em>(${role})</em> · <a href="#" id="btn-logout">Salir</a>${adminLink}`
    : `| <a href="login.html">Login</a> / <a href="registro.html">Registro</a>`;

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
