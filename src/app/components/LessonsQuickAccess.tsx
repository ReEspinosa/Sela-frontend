// Acceso rápido a las lecciones de La Fe de Jesús desde la página de inicio.
// Si la persona ya empezó alguna lección, le ofrece continuar donde se quedó.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { lecciones } from '../data/feDeJesus';
import { estadoLeccion } from '../data/progresoLecciones';

// Temas que se muestran como accesos directos (número de lección).
const DESTACADAS = [1, 2, 7, 11, 13, 17];

export function LessonsQuickAccess() {
  const [continuar, setContinuar] = useState<{ numero: number; titulo: string } | null>(null);

  useEffect(() => {
    // Primera lección en progreso; si no hay, la siguiente después de la última completada.
    const estados = lecciones.map((l) => ({ l, e: estadoLeccion(l.numero, l.preguntas?.length || 0) }));
    const enProgreso = estados.find((x) => x.e === 'en-progreso');
    const algunaHecha = estados.some((x) => x.e === 'completada');
    const siguiente = algunaHecha ? estados.find((x) => x.e === 'nueva') : undefined;
    const elegida = enProgreso || siguiente;
    if (elegida) setContinuar({ numero: elegida.l.numero, titulo: elegida.l.titulo });
  }, []);

  return (
    <section className="py-24 px-6 bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="text-xs tracking-wide text-gray-500 mb-6">Lecciones · La Fe de Jesús</div>
        <h2 className="text-3xl md:text-5xl tracking-tight leading-tight mb-4">¿Qué quieres aprender hoy?</h2>
        <p className="text-gray-600 text-lg mb-10">
          20 lecciones para estudiar la Biblia a tu ritmo: lees el texto, escribes tu respuesta y descubres lo que
          enseña.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {DESTACADAS.map((n) => {
            const l = lecciones.find((x) => x.numero === n);
            if (!l) return null;
            return (
              <Link
                key={n}
                to={`/lecciones/${n}`}
                className="px-4 py-2 rounded-full border border-gray-300 bg-white text-sm hover:border-black transition-colors"
              >
                {l.titulo}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {continuar ? (
            <Link
              to={`/lecciones/${continuar.numero}`}
              className="inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 rounded-full tracking-wide hover:bg-gray-800 transition-colors"
            >
              Continuar: {continuar.titulo} <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              to="/lecciones/1"
              className="inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 rounded-full tracking-wide hover:bg-gray-800 transition-colors"
            >
              Empezar la lección 1 <ArrowRight className="w-4 h-4" />
            </Link>
          )}
          <Link to="/services" className="text-sm tracking-wide underline underline-offset-4 hover:text-gray-600">
            Ver las 20 lecciones
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
