// Plan semanal de Juli. Para cambiar una actividad, editá estas listas.
// Índices: 0 = lunes ... 6 = domingo.
const INICIO = { y: 2026, m: 12, d: 21 }; // primer lunes del horario

const EJERCICIO = ['Full body', 'Tren inferior', 'Tren superior', 'Full body', null]; // viernes alterna
const TEMA = [
  'Anatomía y proporciones',
  'Rostros y expresiones',
  'Personajes y vestimenta',
  'Teoría del color, luces y sombras',
  'Perspectiva y fondos',
  'Composición e ilustración',
  'Dibujo libre y experimentación'
];

function semanaDesdeInicio(fecha) {
  const base = Date.UTC(INICIO.y, INICIO.m - 1, INICIO.d);
  const f = Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
  return Math.floor((f - base) / (7 * 864e5));
}

function ejercicioViernes(semana) {
  return ((semana % 2) + 2) % 2 === 0 ? 'Tren inferior' : 'Tren superior';
}

// Tema de dibujo del día (también sábado y domingo)
function temaDe(fecha) {
  return TEMA[(fecha.getDay() + 6) % 7];
}

// Devuelve los bloques de un día (vacío sábado y domingo: son de descanso).
function bloquesDe(fecha) {
  const wd = fecha.getDay();
  if (wd === 0 || wd === 6) return [];
  const i = wd - 1;
  const ex = EJERCICIO[i] || ejercicioViernes(semanaDesdeInicio(fecha));
  const tema = TEMA[i];
  return [
    { s: '09:00', e: '09:15', t: 'Despertar y rutina', d: 'Lavarse la cara y los dientes', k: 'rutina' },
    { s: '09:15', e: '09:45', t: 'Desayuno', d: '', k: 'rutina' },
    { s: '09:45', e: '10:00', t: 'Ordenar', d: '', k: 'tarea' },
    { s: '10:00', e: '12:00', t: 'Curso de diseño gráfico', d: '', k: 'tarea' },
    { s: '12:00', e: '16:00', t: 'Almuerzo y tiempo con mi hermanita 💙', d: 'Descanso · si se puede, un rato al aire libre', k: 'libre', star: true },
    { s: '16:00', e: '17:00', t: 'Estudio de dibujo', d: tema, k: 'tarea' },
    { s: '17:00', e: '17:15', t: 'Merienda', d: 'Estirar manos y espalda', k: 'rutina' },
    { s: '17:15', e: '19:15', t: 'Dibujar', d: 'Aplicá: ' + tema + ' · cada 50 min, 5 de pausa', k: 'tarea' },
    { s: '19:15', e: '19:45', t: 'Ejercicio', d: ex, k: 'tarea' },
    { s: '19:45', e: '20:15', t: 'Ducha', d: '', k: 'rutina' },
    { s: '20:15', e: '21:00', t: 'Tiempo libre', d: '', k: 'libre' },
    { s: '21:00', e: '21:45', t: 'Cena', d: '', k: 'rutina' },
    { s: '21:45', e: '23:00', t: 'Pelis o lo que quieras 🍿', d: '', k: 'libre' },
    { s: '23:00', e: '23:30', t: 'Sin pantallas', d: 'Música, leer o charlar', k: 'rutina' },
    { s: '23:30', e: '23:59', t: 'A dormir', d: 'Mañana se arranca 9:00', k: 'rutina' }
  ];
}

if (typeof module !== 'undefined') module.exports = { bloquesDe, temaDe };
