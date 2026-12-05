// Una lección interactiva de La Fe de Jesús.
// La persona escribe su respuesta; al enviarla ve, junto a lo que escribió,
// la respuesta de la lección y su explicación. No se califica: es la misma
// explicación para todos, revisada de antemano.

import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen, Check, MessageCircle, Pencil } from 'lucide-react';
import { lecciones, type Pregunta } from '../data/feDeJesus';
import { guardarProgreso, leerProgreso, type Decision, type ProgresoLeccion } from '../data/progresoLecciones';
import { useChatbot } from '../context/ChatbotContext';

const DECISIONES: { valor: Decision; texto: string }[] = [
  { valor: 'acepto', texto: 'Sí, lo acepto' },
  { valor: 'dudas', texto: 'Todavía tengo dudas' },
  { valor: 'hablar', texto: 'Quiero hablar con alguien' },
];

export function LessonPage() {
  const { numero } = useParams();
  const navigate = useNavigate();
  const { openChatbot } = useChatbot();
  const n = Number(numero);
  const leccion = lecciones.find((l) => l.numero === n);
  const [progreso, setProgreso] = useState<ProgresoLeccion>(() => leerProgreso(n));

  useEffect(() => {
    setProgreso(leerProgreso(n));
    window.scrollTo(0, 0);
  }, [n]);

  function actualizar(cambio: (p: ProgresoLeccion) => ProgresoLeccion) {
    setProgreso((prev) => {
      const nuevo = cambio(prev);
      guardarProgreso(n, nuevo);
      return nuevo;
    });
  }

  const siguiente = useMemo(() => lecciones.find((l) => l.numero > n && l.disponible), [n]);

  if (!leccion || !leccion.disponible || !leccion.preguntas) {
    return (
      <div className="pt-32 pb-20 max-w-2xl mx-auto px-6 text-center">
        <h1 className="text-4xl tracking-tight mb-4">{leccion ? leccion.titulo : 'Lección no encontrada'}</h1>
        <p className="text-gray-600 mb-8">
          {leccion ? 'Esta lección estará disponible muy pronto.' : 'No encontramos esta lección.'}
        </p>
        <Link to="/services" className="underline">
          Ver todas las lecciones
        </Link>
      </div>
    );
  }

  const preguntas = leccion.preguntas;
  const totalEnviadas = preguntas.filter((_, i) => progreso.enviadas[i]).length;
  const todasEnviadas = totalEnviadas === preguntas.length;

  return (
    <div className="pt-28 pb-24">
      {/* Encabezado */}
      <div className="max-w-3xl mx-auto px-6 mb-12">
        <Link to="/services" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-8">
          <ArrowLeft className="w-4 h-4" /> Todas las lecciones
        </Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-3">La Fe de Jesús · Lección {leccion.numero}</p>
          <h1 className="text-5xl md:text-6xl tracking-tighter mb-6">{leccion.titulo}</h1>
          <p className="text-lg text-gray-600">{leccion.intro}</p>
        </motion.div>

        {/* Progreso */}
        <div className="mt-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Tu avance</span>
            <span>
              {totalEnviadas} de {preguntas.length} preguntas
            </span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-black transition-all duration-500"
              style={{ width: `${(totalEnviadas / preguntas.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Preguntas */}
      <div className="max-w-3xl mx-auto px-6 space-y-8">
        {preguntas.map((p, i) => (
          <TarjetaPregunta
            key={i}
            indice={i}
            pregunta={p}
            respuesta={progreso.respuestas[i] || ''}
            enviada={!!progreso.enviadas[i]}
            onEscribir={(texto) => actualizar((prev) => ({ ...prev, respuestas: { ...prev.respuestas, [i]: texto } }))}
            onEnviar={() => actualizar((prev) => ({ ...prev, enviadas: { ...prev.enviadas, [i]: true } }))}
            onEditar={() => actualizar((prev) => ({ ...prev, enviadas: { ...prev.enviadas, [i]: false } }))}
            onDuda={() =>
              openChatbot(
                `Estoy estudiando la lección "${leccion.titulo}" de La Fe de Jesús. Explícame más sobre esta pregunta: ${p.pregunta}${
                  p.versiculos.length ? ` (${p.versiculos.map((v) => v.ref).join('; ')})` : ''
                }`,
              )
            }
          />
        ))}
      </div>

      {/* Cierre: aparece cuando ya respondió todo */}
      {todasEnviadas && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto px-6 mt-16 space-y-12"
        >
          {leccion.egw && leccion.egw.length > 0 && (
            <section>
              <h2 className="text-2xl tracking-tight mb-4">Para profundizar</h2>
              <div className="space-y-4">
                {leccion.egw.map((c, k) => (
                  <blockquote key={k} className="border-l-2 border-gray-300 pl-5 text-gray-700">
                    <p className="italic">“{c.cita}”</p>
                    <footer className="text-sm text-gray-500 mt-1">
                      Elena G. de White, {c.obra} ({c.ref})
                    </footer>
                  </blockquote>
                ))}
              </div>
            </section>
          )}

          {leccion.hacer && (
            <section>
              <h2 className="text-2xl tracking-tight mb-4">¿Qué debo hacer?</h2>
              <div className="space-y-3">
                {leccion.hacer.map((h, k) => (
                  <label key={k} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-1 w-4 h-4 accent-black"
                      checked={!!progreso.hacer[k]}
                      onChange={(e) =>
                        actualizar((prev) => ({ ...prev, hacer: { ...prev.hacer, [k]: e.target.checked } }))
                      }
                    />
                    <span className="text-gray-700">{h}</span>
                  </label>
                ))}
              </div>
            </section>
          )}

          {leccion.decision && (
            <section className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-2xl tracking-tight mb-2">Mi decisión</h2>
              <p className="text-sm text-gray-500 mb-4">
                Después de haber leído y entendido lo que enseña la Biblia:
              </p>
              <p className="text-lg mb-6">“{leccion.decision}”</p>
              <div className="flex flex-col sm:flex-row gap-3">
                {DECISIONES.map((d) => (
                  <button
                    key={d.valor}
                    onClick={() =>
                      actualizar((prev) => ({
                        ...prev,
                        decision: d.valor,
                        completadaEn: prev.completadaEn || new Date().toISOString(),
                      }))
                    }
                    className={`px-5 py-3 rounded-full border text-sm transition-colors ${
                      progreso.decision === d.valor
                        ? 'bg-black text-white border-black'
                        : 'border-gray-300 hover:border-black'
                    }`}
                  >
                    {d.texto}
                  </button>
                ))}
              </div>

              {progreso.decision === 'acepto' && (
                <p className="mt-6 text-gray-700">
                  Qué alegría. Esta decisión es entre tú y Dios, y Él te acompaña en cada paso.
                </p>
              )}
              {progreso.decision === 'dudas' && (
                <p className="mt-6 text-gray-700">
                  Está perfecto tener dudas: así se estudia en serio. Puedes preguntarle al{' '}
                  <button className="underline" onClick={() => openChatbot()}>
                    Asistente Bíblico
                  </button>{' '}
                  o pedir que alguien te acompañe.
                </p>
              )}
              {progreso.decision === 'hablar' && (
                <p className="mt-6 text-gray-700">
                  Con gusto alguien de nuestro equipo te acompaña.{' '}
                  <button className="underline" onClick={() => navigate('/services#solicitar')}>
                    Deja tus datos aquí
                  </button>{' '}
                  y te contactamos.
                </p>
              )}
            </section>
          )}

          <div className="flex justify-between items-center pt-4">
            <Link to="/services" className="text-sm text-gray-500 hover:text-black">
              Todas las lecciones
            </Link>
            {siguiente && (
              <Link
                to={`/lecciones/${siguiente.numero}`}
                className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm"
              >
                Siguiente: {siguiente.titulo} <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </motion.div>
      )}

      <p className="max-w-3xl mx-auto px-6 mt-16 text-xs text-gray-400">
        Tus respuestas se guardan solo en este dispositivo. Versículos: Reina-Valera 1909. Preguntas del curso
        básico La Fe de Jesús; respuestas y explicaciones preparadas por Selá.
      </p>
    </div>
  );
}

interface TarjetaProps {
  indice: number;
  pregunta: Pregunta;
  respuesta: string;
  enviada: boolean;
  onEscribir: (texto: string) => void;
  onEnviar: () => void;
  onEditar: () => void;
  onDuda: () => void;
}

function TarjetaPregunta({ indice, pregunta, respuesta, enviada, onEscribir, onEnviar, onEditar, onDuda }: TarjetaProps) {
  const esReflexion = pregunta.tipo === 'reflexion';

  return (
    <div className="border border-gray-200 rounded-2xl p-6 md:p-8">
      <div className="flex gap-4">
        <span className="text-2xl tracking-tighter text-gray-300 shrink-0">{String(indice + 1).padStart(2, '0')}</span>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl tracking-tight mb-4">
            {esReflexion && <span className="text-sm text-gray-400 block mb-1">Para reflexionar</span>}
            {pregunta.pregunta}
          </h3>

          {/* Versículos */}
          {pregunta.versiculos.map((v) => (
            <div key={v.ref} className="bg-gray-50 rounded-xl p-4 mb-3">
              <p className="flex items-center gap-2 text-sm font-medium mb-1">
                <BookOpen className="w-4 h-4" /> {v.ref}
              </p>
              <p className="text-gray-700 leading-relaxed">{v.texto}</p>
            </div>
          ))}

          {!enviada ? (
            <div className="mt-4">
              <textarea
                value={respuesta}
                onChange={(e) => onEscribir(e.target.value)}
                maxLength={1000}
                rows={3}
                placeholder={esReflexion ? 'Escribe lo que piensas…' : 'Escribe tu respuesta con tus propias palabras…'}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black resize-y"
              />
              <button
                onClick={onEnviar}
                disabled={!respuesta.trim()}
                className="mt-3 px-6 py-2.5 bg-black text-white rounded-full text-sm disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {esReflexion ? 'Guardar mi reflexión' : 'Ver la respuesta'}
              </button>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Tú escribiste</p>
                <p className="text-gray-700 whitespace-pre-wrap">{respuesta}</p>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-1 flex items-center gap-1">
                  <Check className="w-3 h-3" /> {esReflexion ? 'Para tu reflexión' : 'Lo que enseña el texto'}
                </p>
                {!esReflexion && <p className="font-medium mb-2">{pregunta.respuesta}</p>}
                <p className="text-gray-600 leading-relaxed">{pregunta.explicacion}</p>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <button onClick={onDuda} className="inline-flex items-center gap-1.5 text-sm underline underline-offset-4">
                  <MessageCircle className="w-4 h-4" /> Tengo una duda sobre esto
                </button>
                <button onClick={onEditar} className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-black">
                  <Pencil className="w-3.5 h-3.5" /> Editar mi respuesta
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
