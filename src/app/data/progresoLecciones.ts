// src/app/data/progresoLecciones.ts
// Guarda el avance de cada lección SOLO en este dispositivo (localStorage).
// Nada de lo que la persona escribe se manda a un servidor ni a una IA.
// Más adelante, cuando haya login, esto se puede sincronizar con Supabase.

export type Decision = 'acepto' | 'dudas' | 'hablar';

export interface ProgresoLeccion {
  respuestas: Record<number, string>; // índice de pregunta -> lo que escribió
  enviadas: Record<number, boolean>;  // índice de pregunta -> ya vio la respuesta
  hacer: Record<number, boolean>;     // casillas de "¿Qué debo hacer?"
  decision?: Decision;
  completadaEn?: string;
}

const CLAVE = 'sela-fe-de-jesus-v1';

type Todo = Record<number, ProgresoLeccion>;

function leerTodo(): Todo {
  try {
    return JSON.parse(localStorage.getItem(CLAVE) || '{}');
  } catch {
    return {};
  }
}

export function leerProgreso(numero: number): ProgresoLeccion {
  return leerTodo()[numero] || { respuestas: {}, enviadas: {}, hacer: {} };
}

export function guardarProgreso(numero: number, progreso: ProgresoLeccion) {
  try {
    const todo = leerTodo();
    todo[numero] = progreso;
    localStorage.setItem(CLAVE, JSON.stringify(todo));
  } catch {
    // Modo incógnito o almacenamiento lleno: el avance solo vive mientras la página esté abierta.
  }
}

export function estadoLeccion(numero: number, totalPreguntas: number): 'nueva' | 'en-progreso' | 'completada' {
  const p = leerTodo()[numero];
  if (!p) return 'nueva';
  if (p.completadaEn) return 'completada';
  const enviadas = Object.values(p.enviadas || {}).filter(Boolean).length;
  return enviadas > 0 && enviadas <= totalPreguntas ? 'en-progreso' : 'nueva';
}
