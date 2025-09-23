// js/geo.js
// ------------------------------------------------------------------
// Arreglos de REGIONES y COMUNAS (subset suficiente para la evaluación).
// Se usan en Admin Usuarios para poblar <select> región y comuna.
// ------------------------------------------------------------------

export const REGIONES = [
  { id: 'RM',   nombre: 'Región Metropolitana' },
  { id: 'V',    nombre: 'Valparaíso' },
  { id: 'VIII', nombre: 'Biobío' }
];

export const COMUNAS = {
  RM: [
    'Santiago', 'Providencia', 'Las Condes', 'La Florida', 'Maipú', 'Puente Alto'
  ],
  V: [
    'Valparaíso', 'Viña del Mar', 'Quilpué', 'Villa Alemana', 'Quillota'
  ],
  VIII: [
    'Concepción', 'Talcahuano', 'San Pedro de la Paz', 'Chiguayante', 'Los Ángeles'
  ]
};
