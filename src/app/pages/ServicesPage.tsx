import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { BibleStudyForm } from '../components/BibleStudyForm';
import { lecciones } from '../data/feDeJesus';
import { estadoLeccion } from '../data/progresoLecciones';

export function ServicesPage() {
  const location = useLocation();
  const [estados, setEstados] = useState<Record<number, string>>({});

  useEffect(() => {
    const e: Record<number, string> = {};
    lecciones.forEach((l) => {
      if (l.disponible) e[l.numero] = estadoLeccion(l.numero, l.preguntas?.length || 0);
    });
    setEstados(e);
  }, []);

  // sela.mx/services#solicitar baja directo al formulario
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, [location.hash]);

  const disponibles = lecciones.filter((l) => l.disponible);
  const completadas = disponibles.filter((l) => estados[l.numero] === 'completada').length;

  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl md:text-8xl tracking-tighter mb-8">La Fe de Jesús</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Estudia la Biblia a tu ritmo. En cada lección lees el texto, escribes tu respuesta con tus
            propias palabras y luego descubres lo que enseña, con su explicación.
          </p>
          {completadas > 0 && (
            <p className="mt-6 text-sm text-gray-500">
              Llevas {completadas} de {disponibles.length} lecciones disponibles completadas.
            </p>
          )}
        </motion.div>
      </div>

      {/* Lecciones */}
      <div className="max-w-4xl mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-3">
            {lecciones.map((l) => {
              const estado = estados[l.numero];
              const contenido = (
                <div className="flex items-center gap-4">
                  <span className="text-2xl tracking-tighter text-gray-300 w-10 shrink-0">
                    {String(l.numero).padStart(2, '0')}
                  </span>
                  <span className={`flex-1 tracking-tight ${l.disponible ? '' : 'text-gray-400'}`}>{l.titulo}</span>
                  {!l.disponible && <span className="text-xs text-gray-400">Próximamente</span>}
                  {l.disponible && estado === 'completada' && (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-600">
                      <Check className="w-3.5 h-3.5" /> Completada
                    </span>
                  )}
                  {l.disponible && estado === 'en-progreso' && <span className="text-xs text-gray-600">Continuar</span>}
                  {l.disponible && <ArrowRight className="w-4 h-4 text-gray-400" />}
                </div>
              );
              return l.disponible ? (
                <Link
                  key={l.numero}
                  to={`/lecciones/${l.numero}`}
                  className="block border border-gray-200 rounded-lg px-6 py-5 hover:border-black transition-colors"
                >
                  {contenido}
                </Link>
              ) : (
                <div key={l.numero} className="border border-gray-100 rounded-lg px-6 py-5">
                  {contenido}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Formulario de estudio bíblico */}
      <div id="solicitar" className="bg-gray-50 py-20 scroll-mt-24">
        <div className="max-w-xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl tracking-tight mb-4 text-center">
              Solicita tu estudio bíblico
            </h2>
            <p className="text-gray-600 mb-10 text-center">
              Completa tus datos y alguien de nuestro equipo se pondrá en contacto contigo para
              acompañarte en tu estudio.
            </p>
            <BibleStudyForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
