// src/app/data/feDeJesus.ts
// Lecciones interactivas basadas en la estructura y los temas de la serie "La Fe de Jesús".
// Preguntas y citas bíblicas: La Fe de Jesús (curso básico, 20 lecciones). Respuestas y explicaciones redactadas para Selá. Versículos: Reina-Valera 1909 (dominio público),
// copiados exactos de la base. Citas de Elena G. de White exactas, con su referencia.
// ARCHIVO GENERADO: para editar el contenido, cambia el script y vuelve a generarlo,
// o edita aquí con cuidado de no tocar el texto de los versículos.

export interface Versiculo { ref: string; texto: string }
export interface Pregunta {
  tipo: 'texto' | 'reflexion';
  pregunta: string;
  versiculos: Versiculo[];
  respuesta: string;      // respuesta estándar (vacía en reflexión)
  explicacion: string;
}
export interface CitaEgw { cita: string; obra: string; ref: string }
export interface Leccion {
  numero: number;
  titulo: string;
  disponible: boolean;
  intro?: string;
  preguntas?: Pregunta[];
  egw?: CitaEgw[];
  hacer?: string[];
  decision?: string;
}

export const lecciones: Leccion[] = [
  {
    "numero": 1,
    "titulo": "Lo que la Biblia enseña acerca de Dios",
    "disponible": true,
    "intro": "Todo empieza aquí: ¿quién es Dios y cómo es? En esta lección vas a descubrir qué dice la Biblia sobre su naturaleza, su carácter y lo que siente por ti.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Cuántos dioses hay?",
        "versiculos": [
          {
            "ref": "Efesios 4:6",
            "texto": "Un Dios y Padre de todos, el cual es sobre todas las cosas, y por todas las cosas, y en todos vosotros."
          }
        ],
        "respuesta": "Un solo Dios, Padre de todos.",
        "explicacion": "Pablo lo resume en una frase: \"Un Dios y Padre de todos\". No hay muchos dioses compitiendo entre sí; hay un solo Dios que está \"sobre todas las cosas\" y a la vez cerca de cada persona."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es la naturaleza de Dios?",
        "versiculos": [
          {
            "ref": "Juan 4:24",
            "texto": "Dios es Espíritu; y los que le adoran, en espíritu y en verdad es necesario que adoren."
          }
        ],
        "respuesta": "Dios es Espíritu.",
        "explicacion": "Jesús le explicó a la mujer samaritana que \"Dios es Espíritu\". No está limitado a un templo, una imagen o un lugar: se le puede adorar en cualquier parte, siempre que sea \"en espíritu y en verdad\", es decir, de corazón y conforme a lo que Él ha revelado."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuáles son las tres personas de la Trinidad?",
        "versiculos": [
          {
            "ref": "2 Corintios 13:13",
            "texto": "La gracia del Señor Jesucristo, y el amor de Dios, y la participación del Espíritu Santo sea con vosotros todos. Amén. La segunda Epístola á los Corintios fué enviada de Filipos de Macedonia con Tito y Lucas."
          }
        ],
        "respuesta": "El Padre, el Hijo (Jesucristo) y el Espíritu Santo.",
        "explicacion": "En su despedida, Pablo bendice a la iglesia en nombre de los tres: \"La gracia del Señor Jesucristo, y el amor de Dios, y la participación del Espíritu Santo\". Son tres personas distintas que forman un solo Dios, unidas en el mismo propósito de salvarnos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo es el carácter de Dios?",
        "versiculos": [
          {
            "ref": "1 Juan 4:8",
            "texto": "El que no ama, no conoce á Dios; porque Dios es amor."
          }
        ],
        "respuesta": "Dios es amor.",
        "explicacion": "Juan no dice solo que Dios ama, sino que \"Dios es amor\": el amor es su esencia. Todo lo que Dios hace, incluso cuando corrige, nace de ese amor. Y por eso quien no ama todavía no le conoce de verdad."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo nos considera Dios?",
        "versiculos": [
          {
            "ref": "1 Juan 3:1-2",
            "texto": "Mirad cuál amor nos ha dado el Padre, que seamos llamados hijos de Dios: por esto el mundo no nos conoce, porque no le conoce á él. Muy amados, ahora somos hijos de Dios, y aun no se ha manifestado lo que hemos de ser; pero sabemos que cuando él apareciere, seremos semejantes á él, porque le veremos como él es."
          }
        ],
        "respuesta": "Como sus hijos.",
        "explicacion": "\"Mirad cuál amor nos ha dado el Padre, que seamos llamados hijos de Dios\". Dios no nos ve como extraños ni como sirvientes, sino como familia. Y promete algo más: cuando Jesús venga, \"seremos semejantes á él\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Se preocupa Dios por nuestros problemas?",
        "versiculos": [
          {
            "ref": "Salmos 40:1-3",
            "texto": "Resignadamente esperé á Jehová, é inclinóse á mí, y oyó mi clamor. E hízome sacar de un lago de miseria, del lodo cenagoso; y puso mis pies sobre peña, y enderezó mis pasos. Puso luego en mi boca canción nueva, alabanza á nuestro Dios. Verán esto muchos, y temerán, y esperarán en Jehová."
          }
        ],
        "respuesta": "Sí, Dios escucha y actúa en nuestros problemas.",
        "explicacion": "David cuenta su experiencia: esperó en Dios y Él \"oyó mi clamor\", lo sacó \"del lodo cenagoso\" y \"puso mis pies sobre peña\". Dios no es indiferente a lo que vives: escucha, levanta y da una \"canción nueva\"."
      },
      {
        "tipo": "reflexion",
        "pregunta": "Si Dios es amor y te considera su hijo o hija, ¿cómo cambia eso la forma en que te hablas a ti mismo?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Muchas personas cargan una imagen de Dios como juez lejano. Esta lección te invita a verlo como un Padre que te busca, te escucha y quiere lo mejor para ti."
      }
    ],
    "egw": [
      {
        "cita": "Nuestro Padre Celestial es la fuente de vida, sabiduría y gozo.",
        "obra": "El camino a Cristo",
        "ref": "CC 9-10"
      },
      {
        "cita": "¡Incomparable amor de Dios para con un mundo que no le amaba!",
        "obra": "El camino a Cristo",
        "ref": "CC 15-16"
      }
    ],
    "hacer": [
      "Respetar el nombre de Dios (Éxodo 20:7)",
      "Obedecer a Dios (Hechos 5:29)",
      "Poner a Dios en primer lugar (Mateo 6:33)",
      "Amar a Dios de todo corazón (Mateo 22:37)"
    ],
    "decision": "Creo en Dios Padre, el Hijo y el Espíritu Santo. Prometo amarle y obedecerle como a mi Padre celestial."
  },
  {
    "numero": 2,
    "titulo": "La Santa Biblia",
    "disponible": true,
    "intro": "La Biblia no es solo un libro antiguo: es la manera en que Dios decidió hablarnos. En esta lección vas a ver quién la inspiró, para qué sirve y cuánto va a durar.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Quién reveló la Santa Escritura?",
        "versiculos": [
          {
            "ref": "2 Timoteo 3:16",
            "texto": "Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia,"
          }
        ],
        "respuesta": "Dios mismo, por inspiración divina.",
        "explicacion": "Pablo afirma que \"Toda Escritura es inspirada divinamente\", que en el original griego significa literalmente respirada por Dios. Aunque la escribieron personas, el mensaje viene de Él."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quiénes recibieron la revelación?",
        "versiculos": [
          {
            "ref": "Hebreos 1:1",
            "texto": "Dios, habiendo hablado muchas veces y en muchas maneras en otro tiempo á los padres por los profetas,"
          }
        ],
        "respuesta": "Los profetas, a quienes Dios habló de muchas maneras.",
        "explicacion": "Dios habló \"muchas veces y en muchas maneras\" a través de \"los profetas\". Fueron unos 40 escritores durante más de mil años, de épocas y oficios distintos, y aun así la Biblia tiene un solo mensaje coherente."
      },
      {
        "tipo": "texto",
        "pregunta": "¿A qué se compara la Santa Biblia?",
        "versiculos": [
          {
            "ref": "Salmos 119:105",
            "texto": "Lámpara es á mis pies tu palabra, y lumbrera á mi camino."
          }
        ],
        "respuesta": "A una lámpara y una lumbrera que guía.",
        "explicacion": "En tiempos bíblicos se caminaba de noche con una lámpara de aceite que alumbraba solo unos pasos. Así es la Palabra: \"Lámpara es á mis pies\", ilumina el paso de hoy, \"y lumbrera á mi camino\", también el rumbo de tu vida."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué beneficio proporciona el estudio de la Santa Biblia?",
        "versiculos": [
          {
            "ref": "2 Timoteo 3:15-17",
            "texto": "Y que desde la niñez has sabido las Sagradas Escrituras, las cuales te pueden hacer sabio para la salud por la fe que es en Cristo Jesús. Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia, Para que el hombre de Dios sea perfecto, enteramente instruído para toda buena obra."
          }
        ],
        "respuesta": "Nos hace sabios para la salvación y nos prepara para toda buena obra.",
        "explicacion": "Timoteo conoció las Escrituras desde niño, y Pablo dice que pueden \"hacer sabio para la salud por la fe que es en Cristo Jesús\". Además enseñan, corrigen y forman a la persona \"para toda buena obra\". La Biblia no solo informa: transforma."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué bendiciones da la Santa Biblia?",
        "versiculos": [
          {
            "ref": "Romanos 15:4",
            "texto": "Porque las cosas que antes fueron escritas, para nuestra enseñanza fueron escritas; para que por la paciencia, y por la consolación de las Escrituras, tengamos esperanza."
          }
        ],
        "respuesta": "Paciencia, consuelo y esperanza.",
        "explicacion": "Lo que está escrito en la Biblia fue escrito \"para nuestra enseñanza\", y de ahí vienen \"la paciencia\", \"la consolación de las Escrituras\" y la esperanza. Cuando la vida pesa, la Biblia da algo firme de dónde agarrarse."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuánto tiempo perdurará la Santa Biblia?",
        "versiculos": [
          {
            "ref": "Isaías 40:8",
            "texto": "Sécase la hierba, cáese la flor: mas la palabra del Dios nuestro permanece para siempre."
          }
        ],
        "respuesta": "Para siempre.",
        "explicacion": "Isaías compara la vida humana con la hierba que se seca, pero \"la palabra del Dios nuestro permanece para siempre\". Imperios y modas han pasado; la Biblia sigue siendo el libro más traducido y leído del mundo."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué te gustaría que Dios te enseñara cuando lees su Palabra?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "Aquí no hay una respuesta correcta: es tu conversación con Dios. Te animamos a empezar cada lectura con una oración sencilla, pidiéndole que te hable a través de lo que vas a leer."
      }
    ],
    "egw": [
      {
        "cita": "Si deseáis conocer al Salvador, estudiad las Santas Escrituras.",
        "obra": "El camino a Cristo",
        "ref": "CC 88-89"
      },
      {
        "cita": "La Biblia no fué escrita solamente para el hombre erudito; al contrario, fué destinada a la gente común.",
        "obra": "El camino a Cristo",
        "ref": "CC 89-90"
      }
    ],
    "hacer": [
      "Tener una Santa Biblia y leerla todos los días (Deuteronomio 17:19)",
      "Escudriñarla asiduamente (Juan 5:39)",
      "Aceptarla con gozo y alegría (Jeremías 15:16)",
      "Practicar ardientemente sus enseñanzas (Apocalipsis 1:3)"
    ],
    "decision": "Creo que la Santa Biblia es inspirada por Dios. La acepto como regla de fe. Prometo estudiarla diariamente."
  },
  {
    "numero": 3,
    "titulo": "La oración y la fe",
    "disponible": true,
    "intro": "¿Se puede hablar con Dios? ¿Realmente escucha? En esta lección vas a descubrir qué es la oración, por qué funciona y cómo crece la fe.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Cómo nos comunicamos con Dios?",
        "versiculos": [
          {
            "ref": "Daniel 9:3",
            "texto": "Y volví mi rostro al Señor Dios, buscándole en oración y ruego, en ayuno, y cilicio, y ceniza."
          }
        ],
        "respuesta": "Por medio de la oración.",
        "explicacion": "Daniel volvió su rostro \"al Señor Dios, buscándole en oración y ruego\". La oración es el canal directo con Dios: no necesitas intermediarios humanos ni palabras especiales."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué es la oración?",
        "versiculos": [
          {
            "ref": "1 Samuel 1:9-15",
            "texto": "Y levantóse Anna después que hubo comido y bebido en Silo; y mientras el sacerdote Eli estaba sentado en una silla junto á un pilar del templo de Jehová, Ella con amargura de alma oró á Jehová, y lloró abundantemente. E hizo voto, diciendo: Jehová de los ejércitos, si te dignares mirar la aflicción de tu sierva, y te acordares de mí, y no te olvidares de tu sierva, mas dieres á tu sierva un hijo varón, yo lo dedicaré á Jehová todos los días de su vida, y no subirá navaja sobre su cabeza. Y fué que como ella orase largamente delante de Jehová, Eli estaba observando la boca de ella. Mas Anna hablaba en su corazón, y solamente se movían sus labios, y su voz no se oía; y túvola Eli por borracha. Entonces le dijo Eli: ¿Hasta cuándo estarás borracha?; digiere tu vino. Y Anna le respondió, diciendo: No, señor mío: mas yo soy una mujer trabajada de espíritu: no he bebido vino ni sidra, sino que he derramado mi alma delante de Jehová."
          }
        ],
        "respuesta": "Abrirle el corazón a Dios con sinceridad.",
        "explicacion": "Ana estaba tan afligida que oraba en silencio, solo movía los labios. Cuando el sacerdote creyó que estaba borracha, ella explicó: \"he derramado mi alma delante de Jehová\". Eso es orar: decirle a Dios lo que realmente hay en tu corazón."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuánto poder tiene la oración sincera?",
        "versiculos": [
          {
            "ref": "Santiago 5:16",
            "texto": "Confesaos vuestras faltas unos á otros, y rogad los unos por los otros, para que seáis sanos; la oración del justo, obrando eficazmente, puede mucho."
          }
        ],
        "respuesta": "Mucho poder.",
        "explicacion": "Santiago dice que \"la oración del justo, obrando eficazmente, puede mucho\". No es una fórmula mágica, sino que conecta nuestra debilidad con el poder de Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿En nombre de quién debemos orar?",
        "versiculos": [
          {
            "ref": "Juan 14:13",
            "texto": "Y todo lo que pidiereis al Padre en mi nombre, esto haré, para que el Padre sea glorificado en el Hijo."
          }
        ],
        "respuesta": "En el nombre de Jesús.",
        "explicacion": "Jesús prometió: \"todo lo que pidiereis al Padre en mi nombre, esto haré\". Orar en su nombre significa acercarnos confiando en lo que Él hizo por nosotros, no en nuestros méritos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Contesta Dios las oraciones?",
        "versiculos": [
          {
            "ref": "Mateo 7:7-11",
            "texto": "Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá. Porque cualquiera que pide, recibe; y el que busca, halla; y al que llama, se abrirá. ¿Qué hombre hay de vosotros, á quien si su hijo pidiere pan, le dará una piedra? ¿Y si le pidiere un pez, le dará una serpiente? Pues si vosotros, siendo malos, sabéis dar buenas dádivas á vuestros hijos, ¿cuánto más vuestro Padre que está en los cielos, dará buenas cosas á los que le piden?"
          }
        ],
        "respuesta": "Sí, Dios contesta como un Padre que da lo mejor.",
        "explicacion": "Jesús invita: \"Pedid, y se os dará\". Y explica que si un padre humano no le da una piedra a su hijo que pide pan, \"¿cuánto más vuestro Padre que está en los cielos, dará buenas cosas á los que le piden?\" A veces la respuesta es sí, a veces espera, y a veces algo mejor."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué es la fe?",
        "versiculos": [
          {
            "ref": "Hebreos 11:1",
            "texto": "Es pues la fe la sustancia de las cosas que se esperan, la demostración de las cosas que no se ven."
          },
          {
            "ref": "Hebreos 11:6",
            "texto": "Empero sin fe es imposible agradar á Dios; porque es menester que el que á Dios se allega, crea que le hay, y que es galardonador de los que le buscan."
          }
        ],
        "respuesta": "Confiar en lo que Dios promete aunque todavía no se vea.",
        "explicacion": "La fe es \"la demostración de las cosas que no se ven\": una certeza que se apoya en Dios, no en lo que vemos. Y es esencial, porque \"sin fe es imposible agradar á Dios\". Creer que Él existe y que premia a quienes lo buscan es el primer paso."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo se desarrolla la fe?",
        "versiculos": [
          {
            "ref": "Romanos 10:17",
            "texto": "Luego la fe es por el oir; y el oir por la palabra de Dios."
          }
        ],
        "respuesta": "Escuchando y leyendo la Palabra de Dios.",
        "explicacion": "Pablo es muy claro: \"la fe es por el oir; y el oir por la palabra de Dios\". La fe no se fabrica a fuerza de voluntad; crece cuando pasamos tiempo con la Biblia."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué te gustaría platicarle hoy a Dios en oración?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Puedes empezar con algo tan sencillo como contarle cómo te sientes. A Dios no le impresionan las palabras bonitas: le importa tu corazón."
      }
    ],
    "egw": [
      {
        "cita": "Orar es el acto de abrir nuestro corazón a Dios como a un amigo.",
        "obra": "El camino a Cristo",
        "ref": "CC 93-94"
      },
      {
        "cita": "La oración no baja a Dios hacia nosotros, antes bien nos eleva a El.",
        "obra": "El camino a Cristo",
        "ref": "CC 93-94"
      }
    ],
    "hacer": [
      "Orar tres veces al día (Salmos 55:17)",
      "Practicar la oración privada (Mateo 6:6)",
      "Pedir cosas convenientes (Santiago 4:3)",
      "Pedir con fe (Mateo 21:22)"
    ],
    "decision": "Creo que Dios escucha y contesta las oraciones. Resuelvo orar con fe todos los días."
  },
  {
    "numero": 4,
    "titulo": "El regreso de Cristo",
    "disponible": true,
    "intro": "La promesa más esperada de la Biblia es que Jesús va a regresar. En esta lección vas a ver cómo será su venida, quiénes la verán y qué pasará ese día.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Qué maravillosa promesa hizo Jesús?",
        "versiculos": [
          {
            "ref": "Juan 14:1-3",
            "texto": "No se turbe vuestro corazón: creéis en Dios, creed también en mí. En la casa de mi Padre muchas moradas hay: de otra manera os lo hubiera dicho: voy, pues, á preparar lugar para vosotros. Y si me fuere, y os aparejare lugar, vendré otra vez, y os tomaré á mí mismo: para que donde yo estoy, vosotros también estéis."
          }
        ],
        "respuesta": "Que vendría otra vez para llevarnos con Él.",
        "explicacion": "Antes de irse, Jesús dijo: \"voy, pues, á preparar lugar para vosotros\" y \"vendré otra vez, y os tomaré á mí mismo\". No es una idea abstracta: es una promesa personal de reencuentro."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo debemos considerar esta promesa?",
        "versiculos": [
          {
            "ref": "Tito 2:13",
            "texto": "Esperando aquella esperanza bienaventurada, y la manifestación gloriosa del gran Dios y Salvador nuestro Jesucristo,"
          }
        ],
        "respuesta": "Como una esperanza bienaventurada.",
        "explicacion": "Pablo la llama \"aquella esperanza bienaventurada\", es decir, una esperanza que llena de alegría. No es algo para temer, sino el día en que por fin veremos a nuestro Salvador."
      },
      {
        "tipo": "texto",
        "pregunta": "¿En qué forma regresará Jesús?",
        "versiculos": [
          {
            "ref": "Mateo 24:30",
            "texto": "Y entonces se mostrará la señal del Hijo del hombre en el cielo; y entonces lamentarán todas las tribus de la tierra, y verán al Hijo del hombre que vendrá sobre las nubes del cielo, con grande poder y gloria."
          }
        ],
        "respuesta": "De forma visible y gloriosa, sobre las nubes.",
        "explicacion": "Jesús describió su regreso así: verán \"al Hijo del hombre que vendrá sobre las nubes del cielo, con grande poder y gloria\". No será secreto ni en un lugar escondido: será un evento real, visible y majestuoso."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuántos verán su glorioso advenimiento?",
        "versiculos": [
          {
            "ref": "Apocalipsis 1:7",
            "texto": "He aquí que viene con las nubes, y todo ojo le verá, y los que le traspasaron; y todos los linajes de la tierra se lamentarán sobre él. Así sea. Amén."
          }
        ],
        "respuesta": "Todos.",
        "explicacion": "Apocalipsis lo dice sin rodeos: \"todo ojo le verá\". Ninguna persona en la tierra se lo perderá. Por eso no hay que creerle a nadie que diga que Cristo ya vino en secreto."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es el objeto de la venida de Jesús?",
        "versiculos": [
          {
            "ref": "Mateo 16:27",
            "texto": "Porque el Hijo del hombre vendrá en la gloria de su Padre con sus ángeles, y entonces pagará á cada uno conforme á sus obras."
          }
        ],
        "respuesta": "Venir por los suyos y dar a cada uno su recompensa.",
        "explicacion": "Jesús vendrá \"con sus ángeles\" y \"pagará á cada uno conforme á sus obras\". La salvación es por gracia, pero nuestras obras muestran si aceptamos esa gracia. Su venida es el día de la recompensa para quienes lo esperan."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué sucederá con los muertos justos?",
        "versiculos": [
          {
            "ref": "1 Tesalonicenses 4:13-16",
            "texto": "Tampoco, hermanos, queremos que ignoréis acerca de los que duermen, que no os entristezcáis como los otros que no tienen esperanza. Porque si creemos que Jesús murió y resucitó, así también traerá Dios con él á los que durmieron en Jesús. Por lo cual, os decimos esto en palabra del Señor: que nosotros que vivimos, que habremos quedado hasta la venida del Señor, no seremos delanteros á los que durmieron. Porque el mismo Señor con aclamación, con voz de arcángel, y con trompeta de Dios, descenderá del cielo; y los muertos en Cristo resucitarán primero:"
          }
        ],
        "respuesta": "Resucitarán.",
        "explicacion": "Pablo consuela a los que han perdido seres queridos: no hay que entristecerse \"como los otros que no tienen esperanza\", porque cuando el Señor descienda \"los muertos en Cristo resucitarán primero\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué ocurrirá con todos los justos?",
        "versiculos": [
          {
            "ref": "1 Tesalonicenses 4:17",
            "texto": "Luego nosotros, los que vivimos, los que quedamos, juntamente con ellos seremos arrebatados en las nubes á recibir al Señor en el aire, y así estaremos siempre con el Señor."
          }
        ],
        "respuesta": "Serán llevados al encuentro con Jesús para estar siempre con Él.",
        "explicacion": "Los justos que estén vivos y los que resuciten \"seremos arrebatados en las nubes á recibir al Señor en el aire\". Y lo mejor: \"así estaremos siempre con el Señor\"."
      },
      {
        "tipo": "reflexion",
        "pregunta": "Si supieras que Jesús viene pronto, ¿a quién te gustaría hablarle de Él?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. La esperanza de la segunda venida no es para guardarla: muchas personas a tu alrededor necesitan saber que esta historia tiene un final feliz."
      }
    ],
    "egw": [
      {
        "cita": "Una de las verdades más solemnes y más gloriosas que revela la Biblia, es la de la segunda venida de Cristo para completar la gran obra de la redención.",
        "obra": "El conflicto de los siglos",
        "ref": "CS 344"
      },
      {
        "cita": "Es únicamente por causa de su muerte por lo que nosotros podemos considerar con gozo su segunda venida.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 614-615"
      }
    ],
    "hacer": [
      "Amar la venida de Jesús (2 Timoteo 4:8)",
      "Prepararme para estar listo (1 Juan 3:2-3)",
      "Ayudar en la predicación del Evangelio (Mateo 24:14)"
    ],
    "decision": "Creo en el Segundo Advenimiento de Jesús. Quiero prepararme para estar con él en el cielo."
  },
  {
    "numero": 5,
    "titulo": "Señales del regreso de Cristo",
    "disponible": true,
    "intro": "¿Cómo podemos saber que el regreso de Jesús está cerca? En esta lección vas a ver las señales que Él mismo anunció y cómo vivir atento a ellas.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Qué preguntaron los discípulos de Jesús?",
        "versiculos": [
          {
            "ref": "Mateo 24:3",
            "texto": "Y sentándose él en el monte de las Olivas, se llegaron á él los discípulos aparte, diciendo: Dinos, ¿cuándo serán estas cosas, y qué señal habrá de tu venida, y del fin del mundo?"
          }
        ],
        "respuesta": "Cuándo vendría y qué señal anunciaría su venida.",
        "explicacion": "Los discípulos le preguntaron directamente: \"¿cuándo serán estas cosas, y qué señal habrá de tu venida, y del fin del mundo?\" Es la misma pregunta que muchos se hacen hoy, y Jesús la respondió con detalle."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Se sabe la fecha del regreso de Jesús?",
        "versiculos": [
          {
            "ref": "Mateo 24:36",
            "texto": "Empero del día y hora nadie sabe, ni aun los ángeles de los cielos, sino mi Padre solo."
          }
        ],
        "respuesta": "No, solo el Padre la conoce.",
        "explicacion": "Jesús fue claro: \"del día y hora nadie sabe, ni aun los ángeles de los cielos\". Por eso hay que desconfiar de cualquiera que ponga fechas. Lo que sí podemos conocer son las señales."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Estamos en tinieblas respecto a la venida de Jesús?",
        "versiculos": [
          {
            "ref": "1 Tesalonicenses 5:1-4",
            "texto": "Empero acerca de los tiempos y de los momentos, no tenéis, hermanos, necesidad de que yo os escriba: Porque vosotros sabéis bien, que el día del Señor vendrá así como ladrón de noche, Que cuando dirán, Paz y seguridad, entonces vendrá sobre ellos destrucción de repente, como los dolores á la mujer preñada; y no escaparán. Mas vosotros, hermanos, no estáis en tinieblas, para que aquel día os sobrecoja como ladrón;"
          }
        ],
        "respuesta": "No, los creyentes pueden estar preparados.",
        "explicacion": "Para el mundo, ese día llegará \"como ladrón de noche\". Pero Pablo dice a los creyentes: \"no estáis en tinieblas, para que aquel día os sobrecoja como ladrón\". Quien conoce la Biblia puede vivir preparado."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué señales predijo Jesús?",
        "versiculos": [
          {
            "ref": "Mateo 24:6-7",
            "texto": "Y oiréis guerras, y rumores de guerras: mirad que no os turbéis; porque es menester que todo esto acontezca; mas aún no es el fin. Porque se levantará nación contra nación, y reino contra reino; y habrá pestilencias, y hambres, y terremotos por los lugares."
          }
        ],
        "respuesta": "Guerras, hambres, pestes y terremotos.",
        "explicacion": "Jesús anunció \"guerras, y rumores de guerras\", y también \"pestilencias, y hambres, y terremotos por los lugares\". Pero añadió: \"mirad que no os turbéis\". Las señales no son para asustarnos, sino para recordarnos que Él viene."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué condiciones sociales prevalecerían?",
        "versiculos": [
          {
            "ref": "Santiago 5:1-5",
            "texto": "Ea ya ahora, oh ricos, llorad aullando por vuestras miserias que os vendrán. Vuestras riquezas están podridas: vuestras ropas están comidas de polilla. Vuestro oro y plata están corrompidos de orín; y su orín os será en testimonio, y comerá del todo vuestras carnes como fuego. Os habéis allegado tesoro para en los postreros días. He aquí, el jornal de los obreros que han segado vuestras tierras, el cual por engaño no les ha sido pagado de vosotros, clama; y los clamores de los que habían segado, han entrado en los oídos del Señor de los ejércitos. Habéis vivido en deleites sobre la tierra, y sido disolutos; habéis cebado vuestros corazones como en el día de sacrificios."
          }
        ],
        "respuesta": "Injusticia y acumulación de riquezas.",
        "explicacion": "Santiago describe a ricos que acumulan \"tesoro para en los postreros días\" mientras \"el jornal de los obreros\" no se paga. La desigualdad y la injusticia económica también son señales del tiempo del fin."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál sería la condición moral de la humanidad?",
        "versiculos": [
          {
            "ref": "2 Timoteo 3:1-5",
            "texto": "Esto también sepas, que en los postreros días vendrán tiempos peligrosos: Que habrá hombres amadores de sí mismos, avaros, vanagloriosos, soberbios, detractores, desobedientes á los padres, ingratos, sin santidad, Sin afecto, desleales, calumniadores, destemplados, crueles, aborrecedores de lo bueno, Traidores, arrebatados, hinchados, amadores de los deleites más que de Dios; Teniendo apariencia de piedad, mas habiendo negado la eficacia de ella: y á éstos evita."
          }
        ],
        "respuesta": "Una sociedad egoísta, aunque con apariencia religiosa.",
        "explicacion": "Pablo anunció \"tiempos peligrosos\" con personas \"amadores de sí mismos\", \"desobedientes á los padres\", \"amadores de los deleites más que de Dios\". Y lo más serio: \"Teniendo apariencia de piedad\", pero sin el poder de Dios en su vida."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué ocurriría con la ciencia?",
        "versiculos": [
          {
            "ref": "Daniel 12:4",
            "texto": "Tú empero Daniel, cierra las palabras y sella el libro hasta el tiempo del fin: pasarán muchos, y multiplicaráse la ciencia."
          }
        ],
        "respuesta": "Aumentaría muchísimo.",
        "explicacion": "A Daniel se le dijo que en \"el tiempo del fin\" se multiplicaría la ciencia. En las últimas generaciones el conocimiento ha crecido como nunca antes en la historia."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué señales se verían en los astros?",
        "versiculos": [
          {
            "ref": "Mateo 24:29",
            "texto": "Y luego después de la aflicción de aquellos días, el sol se obscurecerá, y la luna no dará su lumbre, y las estrellas caerán del cielo, y las virtudes de los cielos serán conmovidas."
          }
        ],
        "respuesta": "Señales en el sol, la luna y las estrellas.",
        "explicacion": "Jesús dijo que \"el sol se obscurecerá, y la luna no dará su lumbre, y las estrellas caerán del cielo\". Los adventistas entienden que estas señales comenzaron a cumplirse en eventos históricos (como el día oscuro de 1780 y la lluvia de estrellas de 1833) y que señalan que su venida está cerca."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué significa para ti estar \"preparado\" para el regreso de Jesús?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Estar preparado no es vivir con miedo, sino vivir cerca de Jesús hoy: conocerlo, confiar en Él y dejar que transforme tu vida."
      }
    ],
    "egw": [
      {
        "cita": "No sólo predecían las profecías cómo ha de producirse la venida de Cristo y el objeto de ella, sino también las señales que iban a anunciar a los hombres cuándo se acercaría ese acontecimiento.",
        "obra": "El conflicto de los siglos",
        "ref": "CS 349"
      },
      {
        "cita": "El tiempo exacto de la segunda venida del Hijo del hombre es un misterio de Dios.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 586"
      }
    ],
    "hacer": [
      "Estar atento a las señales de los tiempos (Lucas 21:28-31)",
      "Velar y estar apercibido (Mateo 24:42-44)"
    ],
    "decision": "Creo que Jesús vendrá muy pronto. Decido prepararme para estar listo e ir con Jesús a la tierra nueva."
  },
  {
    "numero": 6,
    "titulo": "El origen del pecado",
    "disponible": true,
    "intro": "Si Dios es amor, ¿de dónde salió el mal? En esta lección vas a ver dónde empezó el pecado, cómo llegó a la tierra y cuál es su resultado.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Dónde y cuándo comenzó el pecado?",
        "versiculos": [
          {
            "ref": "Apocalipsis 12:7-10",
            "texto": "Y fué hecha una grande batalla en el cielo: Miguel y sus ángeles lidiaban contra el dragón; y lidiaba el dragón y sus ángeles, Y no prevalecieron, ni su lugar fué más hallado en el cielo. Y fué lanzado fuera aquel gran dragón, la serpiente antigua, que se llama Diablo y Satanás, el cual engaña á todo el mundo; fué arrojado en tierra, y sus ángeles fueron arrojados con él. Y oí una grande voz en el cielo que decía: Ahora ha venido la salvación, y la virtud, y el reino de nuestro Dios, y el poder de su Cristo; porque el acusador de nuestros hermanos ha sido arrojado, el cual los acusaba delante de nuestro Dios día y noche."
          }
        ],
        "respuesta": "En el cielo, con una rebelión.",
        "explicacion": "Apocalipsis describe que \"fué hecha una grande batalla en el cielo\" y que el dragón, \"que se llama Diablo y Satanás\", fue arrojado a la tierra. El mal no empezó en la tierra ni con Dios: empezó con una rebelión en el cielo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿En quién se originó el pecado?",
        "versiculos": [
          {
            "ref": "Ezequiel 28:14-17",
            "texto": "Tú, querubín grande, cubridor: y yo te puse; en el santo monte de Dios estuviste; en medio de piedras de fuego has andado. Perfecto eras en todos tus caminos desde el día que fuiste criado, hasta que se halló en ti maldad. A causa de la multitud de tu contratación fuiste lleno de iniquidad, y pecaste: por lo que yo te eché del monte de Dios, y te arrojé de entre las piedras del fuego, oh querubín cubridor. Enaltecióse tu corazón á causa de tu hermosura, corrompiste tu sabiduría á causa de tu resplandor: yo te arrojaré por tierra; delante de los reyes te pondré para que miren en ti."
          }
        ],
        "respuesta": "En Lucifer, un ángel que se llenó de orgullo.",
        "explicacion": "Ezequiel describe a un querubín \"Perfecto\" en todos sus caminos \"hasta que se halló en ti maldad\". La causa fue el orgullo: \"Enaltecióse tu corazón á causa de tu hermosura\". Dios no creó un diablo; creó un ángel perfecto que eligió rebelarse."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué señal de obediencia dio Dios a Adán y Eva?",
        "versiculos": [
          {
            "ref": "Génesis 2:15-17",
            "texto": "Tomó, pues, Jehová Dios al hombre, y le puso en el huerto de Edén, para que lo labrara y lo guardase. Y mandó Jehová Dios al hombre, diciendo: De todo árbol del huerto comerás; Mas del árbol de ciencia del bien y del mal no comerás de él; porque el día que de él comieres, morirás."
          }
        ],
        "respuesta": "No comer del árbol de la ciencia del bien y del mal.",
        "explicacion": "Dios dio a Adán y Eva todo el huerto, con una sola restricción: \"del árbol de ciencia del bien y del mal no comerás de él\". Era una prueba sencilla de confianza y de libertad: podían elegir obedecer por amor."
      },
      {
        "tipo": "texto",
        "pregunta": "¿En qué consistió el primer pecado?",
        "versiculos": [
          {
            "ref": "Génesis 3:1-6",
            "texto": "Empero la serpiente era astuta, más que todos los animales del campo que Jehová Dios había hecho; la cual dijo á la mujer: ¿Conque Dios os ha dicho: No comáis de todo árbol del huerto? Y la mujer respondió á la serpiente: Del fruto de los árboles del huerto comemos; Mas del fruto del árbol que está en medio del huerto dijo Dios: No comeréis de él, ni le tocaréis, porque no muráis. Entonces la serpiente dijo á la mujer: No moriréis; Mas sabe Dios que el día que comiereis de él, serán abiertos vuestros ojos, y seréis como dioses sabiendo el bien y el mal. Y vió la mujer que el árbol era bueno para comer, y que era agradable á los ojos, y árbol codiciable para alcanzar la sabiduría; y tomó de su fruto, y comió; y dió también á su marido, el cual comió así como ella."
          }
        ],
        "respuesta": "En desconfiar de Dios y desobedecer su palabra.",
        "explicacion": "La serpiente sembró duda (\"¿Conque Dios os ha dicho\") y luego contradijo a Dios: \"No moriréis\". Eva miró el fruto, lo deseó, \"tomó de su fruto, y comió\". El primer pecado fue creerle a la mentira antes que a Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué es pecado?",
        "versiculos": [
          {
            "ref": "1 Juan 3:4",
            "texto": "Cualquiera que hace pecado, traspasa también la ley; pues el pecado es transgresión de la ley."
          }
        ],
        "respuesta": "La transgresión de la ley de Dios.",
        "explicacion": "Juan lo define con precisión: \"el pecado es transgresión de la ley\". Pecar no es solo hacer algo malo, sino romper la relación de confianza y obediencia con Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿A quién se somete el pecador?",
        "versiculos": [
          {
            "ref": "1 Juan 3:8",
            "texto": "El que hace pecado, es del diablo; porque el diablo peca desde el principio. Para esto apareció el Hijo de Dios, para deshacer las obras del diablo."
          }
        ],
        "respuesta": "Al diablo.",
        "explicacion": "Juan dice que \"El que hace pecado, es del diablo\", pero añade la buena noticia: \"Para esto apareció el Hijo de Dios, para deshacer las obras del diablo\". Jesús vino a liberarnos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es el resultado final del pecado?",
        "versiculos": [
          {
            "ref": "Romanos 6:23",
            "texto": "Porque la paga del pecado es muerte: mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro."
          }
        ],
        "respuesta": "La muerte, pero Dios ofrece vida eterna.",
        "explicacion": "\"la paga del pecado es muerte\", ese es el resultado natural de separarse de la fuente de vida. Pero el versículo no termina ahí: \"mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro\"."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿En qué área de tu vida te gustaría pedirle a Jesús que te ayude a vencer?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta y no tienes que compartirlo con nadie. Lo importante es saber que no luchas solo: Jesús vino precisamente para deshacer las obras del enemigo en tu vida."
      }
    ],
    "egw": [
      {
        "cita": "Poco a poco, Lucifer se abandonó al deseo de la propia exaltación.",
        "obra": "El conflicto de los siglos",
        "ref": "CS 548-549"
      },
      {
        "cita": "Satanás no puede vencer a aquel cuyo corazón está así apoyado en Dios.",
        "obra": "El camino a Cristo",
        "ref": "CC 98-99"
      }
    ],
    "hacer": [
      "Resistir a Satanás en nombre de Dios (Santiago 4:7)",
      "No transigir con el pecado (Romanos 6:12)",
      "Vencer con la ayuda de Jesús (Romanos 8:37)"
    ],
    "decision": "Procuraré, con la ayuda de Dios, limpiar mi vida de todo pecado."
  },
  {
    "numero": 7,
    "titulo": "La salvación",
    "disponible": true,
    "intro": "El pecado trajo muerte, pero Dios no se quedó de brazos cruzados. En esta lección vas a descubrir el plan que Dios preparó para salvarte.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es la consecuencia final del pecado?",
        "versiculos": [
          {
            "ref": "Romanos 5:12",
            "texto": "De consiguiente, vino la reconciliación por uno, así como el pecado entró en el mundo por un hombre, y por el pecado la muerte, y la muerte así pasó á todos los hombres, pues que todos pecaron."
          }
        ],
        "respuesta": "La muerte, que pasó a toda la humanidad.",
        "explicacion": "Pablo explica que \"el pecado entró en el mundo por un hombre, y por el pecado la muerte\", y que la muerte \"pasó á todos los hombres, pues que todos pecaron\". Todos estamos en el mismo problema."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Puede el hombre resolver el problema del pecado?",
        "versiculos": [
          {
            "ref": "Jeremías 2:22",
            "texto": "Aunque te laves con lejía, y amontones jabón sobre ti, tu pecado está sellado delante de mí, dijo el Señor Jehová."
          }
        ],
        "respuesta": "No, por sí mismo no puede.",
        "explicacion": "Dios lo ilustra con una imagen fuerte: \"Aunque te laves con lejía, y amontones jabón sobre ti, tu pecado está sellado delante de mí\". Ningún esfuerzo humano puede borrar el pecado. Necesitamos a alguien más."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué provisión hizo Dios para salvar al hombre?",
        "versiculos": [
          {
            "ref": "Juan 3:16",
            "texto": "Porque de tal manera amó Dios al mundo, que ha dado á su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna."
          }
        ],
        "respuesta": "Dio a su Hijo para que quien crea en Él tenga vida eterna.",
        "explicacion": "Es el corazón de la Biblia: \"de tal manera amó Dios al mundo, que ha dado á su Hijo unigénito\". La salvación no fue idea nuestra: nació del amor de Dios, y está disponible para \"todo aquel que en él cree\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo describió Jesús su misión?",
        "versiculos": [
          {
            "ref": "Lucas 19:10",
            "texto": "Porque el Hijo del hombre vino á buscar y á salvar lo que se había perdido."
          }
        ],
        "respuesta": "Buscar y salvar a los perdidos.",
        "explicacion": "Jesús resumió su misión en una frase: \"vino á buscar y á salvar lo que se había perdido\". No esperó a que lo buscáramos: Él salió a buscarnos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cometió Jesús algún pecado?",
        "versiculos": [
          {
            "ref": "Hebreos 4:15",
            "texto": "Porque no tenemos un Pontífice que no se pueda compadecer de nuestras flaquezas; mas tentado en todo según nuestra semejanza, pero sin pecado."
          }
        ],
        "respuesta": "No, nunca pecó.",
        "explicacion": "Hebreos dice que fue \"tentado en todo según nuestra semejanza, pero sin pecado\". Por eso puede comprendernos (sabe lo que es la tentación) y puede salvarnos (nunca cayó)."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo pagó Jesús la deuda del hombre?",
        "versiculos": [
          {
            "ref": "Isaías 53:3-7",
            "texto": "Despreciado y desechado entre los hombres, varón de dolores, experimentado en quebranto: y como que escondimos de él el rostro, fué menospreciado, y no lo estimamos. Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores; y nosotros le tuvimos por azotado, por herido de Dios y abatido. Mas él herido fué por nuestras rebeliones, molido por nuestros pecados: el castigo de nuestra paz sobre él; y por su llaga fuimos nosotros curados. Todos nosotros nos descarriamos como ovejas, cada cual se apartó por su camino: mas Jehová cargó en él el pecado de todos nosotros. Angustiado él, y afligido, no abrió su boca: como cordero fué llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca."
          }
        ],
        "respuesta": "Muriendo en nuestro lugar.",
        "explicacion": "Isaías lo anunció siglos antes: \"él herido fué por nuestras rebeliones, molido por nuestros pecados\", y \"Jehová cargó en él el pecado de todos nosotros\". Jesús tomó el castigo que nos correspondía, y \"por su llaga fuimos nosotros curados\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué acto aseguró nuestra salvación?",
        "versiculos": [
          {
            "ref": "1 Corintios 15:20-22",
            "texto": "Mas ahora Cristo ha resucitado de los muertos; primicias de los que durmieron es hecho. Porque por cuanto la muerte entró por un hombre, también por un hombre la resurrección de los muertos. Porque así como en Adam todos mueren, así también en Cristo todos serán vivificados."
          }
        ],
        "respuesta": "Su resurrección.",
        "explicacion": "\"Cristo ha resucitado de los muertos\", dice Pablo, y eso garantiza que \"en Cristo todos serán vivificados\". Si Jesús se hubiera quedado en la tumba, no habría esperanza; su resurrección es la prueba de que venció a la muerte."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué sientes al saber que Jesús murió por ti personalmente?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Algunas personas sienten gratitud, otras asombro, otras se sienten indignas. Lo hermoso es que la salvación es un regalo: solo hay que recibirlo."
      }
    ],
    "egw": [
      {
        "cita": "No ganamos la salvación con nuestra obediencia; porque la salvación es el don gratuito de Dios, que se recibe por la fe.",
        "obra": "El camino a Cristo",
        "ref": "CC 61-62"
      },
      {
        "cita": "Si os entregáis a El y le aceptáis como vuestro Salvador, por pecaminosa que haya sido vuestra vida, seréis contados entre los justos, por consideración hacia El.",
        "obra": "El camino a Cristo",
        "ref": "CC 62-63"
      }
    ],
    "hacer": [
      "Creer en Jesús (Hechos 16:30-31)",
      "Aceptarlo como único Salvador (Hechos 4:12)",
      "Abrirle la puerta del corazón (Apocalipsis 3:20)"
    ],
    "decision": "Creo que Jesús murió por mí. Lo acepto como mi único Salvador. Le entrego mi vida y mi corazón."
  },
  {
    "numero": 8,
    "titulo": "El perdón de los pecados",
    "disponible": true,
    "intro": "¿Hay algo que Dios no pueda perdonar? En esta lección vas a ver cuánto cuesta el perdón, cómo se recibe y qué tan completo es.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Gracias a quién y a qué somos salvos?",
        "versiculos": [
          {
            "ref": "1 Pedro 2:24",
            "texto": "El cual mismo llevó nuestros pecados en su cuerpo sobre el madero, para que nosotros siendo muertos á los pecados, vivamos á la justicia: por la herida del cual habéis sido sanados."
          }
        ],
        "respuesta": "Gracias a Jesús y a su sacrificio en la cruz.",
        "explicacion": "Pedro dice que Jesús \"llevó nuestros pecados en su cuerpo sobre el madero\", y que \"por la herida del cual habéis sido sanados\". Somos salvos por lo que Él hizo, no por lo que nosotros hacemos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuánto cuesta la salvación?",
        "versiculos": [
          {
            "ref": "Romanos 3:24",
            "texto": "Siendo justificados gratuitamente por su gracia, por la redención que es en Cristo Jesús;"
          }
        ],
        "respuesta": "Nada, es gratis.",
        "explicacion": "Somos \"justificados gratuitamente por su gracia\". A Jesús le costó todo, pero a nosotros nos la ofrece sin costo. No se puede comprar ni ganar: solo se recibe."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué reconocimiento sincero debe experimentar el pecador?",
        "versiculos": [
          {
            "ref": "Lucas 18:10-14",
            "texto": "Dos hombres subieron al templo á orar: el uno Fariseo, el otro publicano. El Fariseo, en pie, oraba consigo de esta manera: Dios, te doy gracias, que no soy como los otros hombres, ladrones, injustos, adúlteros, ni aun como este publicano; Ayuno dos veces á la semana, doy diezmos de todo lo que poseo. Mas el publicano estando lejos no quería ni aun alzar los ojos al cielo, sino que hería su pecho, diciendo: Dios, sé propicio á mí pecador. Os digo que éste descendió á su casa justificado antes que el otro; porque cualquiera que se ensalza, será humillado; y el que se humilla, será ensalzado."
          }
        ],
        "respuesta": "Reconocer con humildad que es pecador.",
        "explicacion": "En la parábola, el fariseo presumía su bondad, pero el publicano solo decía: \"Dios, sé propicio á mí pecador\". Jesús dijo que este \"descendió á su casa justificado\". El primer paso hacia el perdón es reconocer que lo necesitamos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué sentimiento profundo es indispensable?",
        "versiculos": [
          {
            "ref": "Hechos 2:37-38",
            "texto": "Entonces oído esto, fueron compungidos de corazón, y dijeron á Pedro y á los otros apóstoles: Varones hermanos, ¿qué haremos? Y Pedro les dice: Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo."
          }
        ],
        "respuesta": "El arrepentimiento.",
        "explicacion": "Cuando la gente escuchó el mensaje, \"fueron compungidos de corazón\" y preguntaron qué hacer. Pedro respondió: \"Arrepentíos\". Arrepentirse es más que sentirse mal: es dolerse por el pecado y decidir dar la vuelta hacia Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué se debe hacer con los pecados?",
        "versiculos": [
          {
            "ref": "Salmos 32:3-5",
            "texto": "Mientras callé, envejeciéronse mis huesos en mi gemir todo el día. Porque de día y de noche se agravó sobre mí tu mano; volvióse mi verdor en sequedades de estío. (Selah.) Mi pecado te declaré, y no encubrí mi iniquidad. Confesaré, dije, contra mí mis rebeliones á Jehová; y tú perdonaste la maldad de mi pecado. (Selah.)"
          }
        ],
        "respuesta": "Confesarlos a Dios.",
        "explicacion": "David cuenta que \"Mientras callé\", la culpa lo consumía. Pero cuando dijo \"Mi pecado te declaré\", la respuesta fue inmediata: \"tú perdonaste la maldad de mi pecado\". Ocultar el pecado pesa; confesarlo libera."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué maravilloso ofrecimiento hace Dios?",
        "versiculos": [
          {
            "ref": "Isaías 1:18",
            "texto": "Venid luego, dirá Jehová, y estemos á cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos: si fueren rojos como el carmesí, vendrán á ser como blanca lana."
          }
        ],
        "respuesta": "Limpiar por completo nuestros pecados.",
        "explicacion": "Dios invita: \"Venid luego, dirá Jehová, y estemos á cuenta\". Y promete que aunque los pecados sean \"como la grana\", rojos intensos, \"como la nieve serán emblanquecidos\". No hay mancha demasiado profunda para Él."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuán completo es el perdón divino?",
        "versiculos": [
          {
            "ref": "Isaías 43:25",
            "texto": "Yo, yo soy el que borro tus rebeliones por amor de mí; y no me acordaré de tus pecados."
          }
        ],
        "respuesta": "Total: Dios los borra y no se acuerda más de ellos.",
        "explicacion": "Dios dice: \"Yo, yo soy el que borro tus rebeliones\" y \"no me acordaré de tus pecados\". Cuando Dios perdona, no lleva una lista para recordártela después."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Hay algo que te cueste creer que Dios te puede perdonar?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No tienes que escribir el detalle. Si sientes que algo es demasiado grande, vuelve a leer Isaías 1:18. Y si quieres hablarlo con alguien, puedes pedir que una persona de nuestro equipo te acompañe."
      }
    ],
    "egw": [
      {
        "cita": "El Señor no nos exige que hagamos alguna cosa penosa para obtener el perdón de nuestros pecados.",
        "obra": "El camino a Cristo",
        "ref": "CC 37-38"
      },
      {
        "cita": "La confesión que brota de lo íntimo del alma sube al Dios de piedad infinita.",
        "obra": "El camino a Cristo",
        "ref": "CC 38"
      }
    ],
    "hacer": [
      "Arrepentirme de todo corazón (Hechos 3:19)",
      "Confesar todos los pecados (1 Juan 1:9)",
      "Experimentar la conversión (Ezequiel 36:25-27)"
    ],
    "decision": "Pido humildemente perdón por mis pecados. Creo que Dios me perdonará. Quiero vivir una vida santa en Jesús."
  },
  {
    "numero": 9,
    "titulo": "El juicio",
    "disponible": true,
    "intro": "La palabra \"juicio\" asusta a muchos, pero la Biblia la presenta de otra forma. En esta lección vas a ver quién juzga, cómo, y por qué quien está con Jesús no tiene que temer.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Sobre qué hará Dios el juicio?",
        "versiculos": [
          {
            "ref": "Eclesiastés 12:14",
            "texto": "Porque Dios traerá toda obra á juicio, el cual se hará sobre toda cosa oculta, buena ó mala."
          }
        ],
        "respuesta": "Sobre todo lo que hacemos, incluso lo oculto.",
        "explicacion": "\"Dios traerá toda obra á juicio\", incluyendo \"toda cosa oculta, buena ó mala\". Nada pasa desapercibido para Dios, ni lo malo que escondemos ni lo bueno que nadie vio."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuántos comparecerán ante el juicio?",
        "versiculos": [
          {
            "ref": "2 Corintios 5:10",
            "texto": "Porque es menester que todos nosotros parezcamos ante el tribunal de Cristo, para que cada uno reciba según lo que hubiere hecho por medio del cuerpo, ora sea bueno ó malo."
          }
        ],
        "respuesta": "Todos.",
        "explicacion": "Pablo incluye a todos: \"es menester que todos nosotros parezcamos ante el tribunal de Cristo\". Nadie queda fuera, pero tampoco nadie tiene que enfrentarlo solo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quién es el juez?",
        "versiculos": [
          {
            "ref": "Juan 5:22",
            "texto": "Porque el Padre á nadie juzga, mas todo el juicio dió al Hijo;"
          }
        ],
        "respuesta": "Jesús.",
        "explicacion": "El Padre \"todo el juicio dió al Hijo\". La buena noticia es que el Juez es el mismo que murió por nosotros: el que mejor nos conoce y más nos ama."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Dónde están registradas nuestras acciones?",
        "versiculos": [
          {
            "ref": "Apocalipsis 20:12",
            "texto": "Y vi los muertos, grandes y pequeños, que estaban delante de Dios; y los libros fueron abiertos: y otro libro fué abierto, el cual es de la vida: y fueron juzgados los muertos por las cosas que estaban escritas en los libros, según sus obras."
          }
        ],
        "respuesta": "En los libros del cielo.",
        "explicacion": "Juan vio que \"los libros fueron abiertos\", y también \"el cual es de la vida\". Dios lleva un registro fiel. Y para quien acepta a Jesús, sus pecados confesados son borrados y su nombre está en el libro de la vida."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quiénes son los testigos?",
        "versiculos": [
          {
            "ref": "Mateo 18:10",
            "texto": "Mirad no tengáis en poco á alguno de estos pequeños; porque os digo que sus ángeles en los cielos ven siempre la faz de mi Padre que está en los cielos."
          }
        ],
        "respuesta": "Los ángeles.",
        "explicacion": "Jesús dijo que los ángeles de los pequeños \"en los cielos ven siempre la faz de mi Padre\". Los ángeles conocen nuestra vida y son testigos de la obra de Dios en nosotros."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quién es el abogado?",
        "versiculos": [
          {
            "ref": "1 Juan 2:1",
            "texto": "Hijitos míos, estas cosas os escribo, para que no pequéis; y si alguno hubiere pecado, abogado tenemos para con el Padre, á Jesucristo el justo;"
          }
        ],
        "respuesta": "Jesucristo.",
        "explicacion": "Juan dice: \"abogado tenemos para con el Padre, á Jesucristo el justo\". El mismo que juzga es también nuestro defensor. Con un abogado así, quien confía en Él no tiene por qué temer."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Por cuál código seremos juzgados?",
        "versiculos": [
          {
            "ref": "Santiago 2:12",
            "texto": "Así hablad, y así obrad, como los que habéis de ser juzgados por la ley de libertad."
          }
        ],
        "respuesta": "Por la ley de Dios, la ley de libertad.",
        "explicacion": "Santiago dice que seremos juzgados \"por la ley de libertad\". Los mandamientos de Dios no son una cárcel, sino el retrato de una vida libre y plena."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál será la sentencia?",
        "versiculos": [
          {
            "ref": "Mateo 25:31-46",
            "texto": "Y cuando el Hijo del hombre venga en su gloria, y todos los santos ángeles con él, entonces se sentará sobre el trono de su gloria. Y serán reunidas delante de él todas las gentes: y los apartará los unos de los otros, como aparta el pastor las ovejas de los cabritos. Y pondrá las ovejas á su derecha, y los cabritos á la izquierda. Entonces el Rey dirá á los que estarán á su derecha: Venid, benditos de mi Padre, heredad el reino preparado para vosotros desde la fundación del mundo: Porque tuve hambre, y me disteis de comer; tuve sed, y me disteis de beber; fuí huésped, y me recogisteis; Desnudo, y me cubristeis; enfermo, y me visitasteis; estuve en la cárcel, y vinisteis á mí. Entonces los justos le responderán, diciendo: Señor, ¿cuándo te vimos hambriento, y te sustentamos? ¿ó sediento, y te dimos de beber? ¿Y cuándo te vimos huésped, y te recogimos? ¿ó desnudo, y te cubrimos? ¿O cuándo te vimos enfermo, ó en la cárcel, y vinimos á ti? Y respondiendo el Rey, les dirá: De cierto os digo que en cuanto lo hicisteis á uno de estos mis hermanos pequeñitos, á mí lo hicisteis. Entonces dirá también á los que estarán á la izquierda: Apartaos de mí, malditos, al fuego eterno preparado para el diablo y para sus ángeles: Porque tuve hambre, y no me disteis de comer; tuve sed, y no me disteis de beber; Fuí huésped, y no me recogisteis; desnudo, y no me cubristeis; enfermo, y en la cárcel, y no me visitasteis. Entonces también ellos le responderán, diciendo: Señor, ¿cuándo te vimos hambriento, ó sediento, ó huésped, ó desnudo, ó enfermo, ó en la cárcel, y no te servimos? Entonces les responderá, diciendo: De cierto os digo que en cuanto no lo hicisteis á uno de estos pequeñitos, ni á mí lo hicisteis. E irán éstos al tormento eterno, y los justos á la vida eterna."
          }
        ],
        "respuesta": "Vida eterna para quienes vivieron el amor de Jesús.",
        "explicacion": "Jesús separa a las personas como un pastor y dice a unos: \"Venid, benditos de mi Padre, heredad el reino\". Lo que los distingue es el amor práctico: \"en cuanto lo hicisteis á uno de estos mis hermanos pequeñitos, á mí lo hicisteis\". El resultado de esa decisión es definitivo."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué cambia en tu forma de ver el juicio saber que Jesús es tu abogado?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Para quien está con Jesús, el juicio no es una amenaza sino una buena noticia: el Juez está de nuestro lado."
      }
    ],
    "egw": [
      {
        "cita": "Jesús estaba adquiriendo el derecho a ser abogado de los hombres en la presencia del Padre.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 693-694"
      },
      {
        "cita": "El juicio de los hombres es parcial e imperfecto; mas Dios ve todas las cosas como son realmente.",
        "obra": "El camino a Cristo",
        "ref": "CC 29-30"
      }
    ],
    "hacer": [
      "Creer y obedecer a Jesús (Juan 5:24)",
      "Temer a Dios y guardar sus Mandamientos (Eclesiastés 12:13)"
    ],
    "decision": "Acepto a Jesús como mi abogado. Deseo respetar los Mandamientos."
  },
  {
    "numero": 10,
    "titulo": "La Ley de Dios",
    "disponible": true,
    "intro": "Los Diez Mandamientos no son reglas viejas: son el retrato del carácter de Dios. En esta lección vas a ver quién los escribió, para qué sirven y si han cambiado.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Quién y cómo se escribió la Santa Ley?",
        "versiculos": [
          {
            "ref": "Éxodo 31:18",
            "texto": "Y dió á Moisés, como acabó de hablar con él en el monte de Sinaí, dos tablas del testimonio, tablas de piedra escritas con el dedo de Dios."
          }
        ],
        "respuesta": "Dios mismo, con su dedo, en tablas de piedra.",
        "explicacion": "Dios le dio a Moisés \"tablas de piedra escritas con el dedo de Dios\". Es la única parte de la Biblia que Dios escribió personalmente, y en piedra, para mostrar que es permanente."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué revela la Santa Ley?",
        "versiculos": [
          {
            "ref": "1 Juan 3:4",
            "texto": "Cualquiera que hace pecado, traspasa también la ley; pues el pecado es transgresión de la ley."
          }
        ],
        "respuesta": "El pecado.",
        "explicacion": "Juan dice que \"el pecado es transgresión de la ley\". La ley funciona como un espejo: nos muestra dónde estamos fallando, aunque no puede limpiarnos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿A quién nos conduce la Ley?",
        "versiculos": [
          {
            "ref": "Gálatas 3:24",
            "texto": "De manera que la ley nuestro ayo fué para llevarnos á Cristo, para que fuésemos justificados por la fe."
          }
        ],
        "respuesta": "A Cristo.",
        "explicacion": "Pablo dice que \"la ley nuestro ayo fué para llevarnos á Cristo\". El ayo era el que llevaba a los niños a la escuela. La ley nos lleva a Jesús, porque al ver nuestro pecado entendemos que necesitamos un Salvador."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué dicen los Diez Mandamientos?",
        "versiculos": [
          {
            "ref": "Éxodo 20:3-17",
            "texto": "No tendrás dioses ajenos delante de mí. No te harás imagen, ni ninguna semejanza de cosa que esté arriba en el cielo, ni abajo en la tierra, ni en las aguas debajo de la tierra: No te inclinarás á ellas, ni las honrarás; porque yo soy Jehová tu Dios, fuerte, celoso, que visito la maldad de los padres sobre los hijos, sobre los terceros y sobre los cuartos, á los que me aborrecen, Y que hago misericordia en millares á los que me aman, y guardan mis mandamientos. No tomarás el nombre de Jehová tu Dios en vano; porque no dará por inocente Jehová al que tomare su nombre en vano. Acordarte has del día del reposo, para santificarlo: Seis días trabajarás, y harás toda tu obra; Mas el séptimo día será reposo para Jehová tu Dios: no hagas en él obra alguna, tú, ni tu hijo, ni tu hija, ni tu siervo, ni tu criada ni tu bestia, ni tu extranjero que está dentro de tus puertas: Porque en seis días hizo Jehová los cielos y la tierra, la mar y todas las cosas que en ellos hay, y reposó en el séptimo día: por tanto Jehová bendijo el día del reposo y lo santificó. Honra á tu padre y á tu madre, porque tus días se alarguen en la tierra que Jehová tu Dios te da. No matarás. No cometerás adulterio. No hurtarás. No hablarás contra tu prójimo falso testimonio. No codiciarás la casa de tu prójimo, no codiciarás la mujer de tu prójimo, ni su siervo, ni su criada, ni su buey, ni su asno, ni cosa alguna de tu prójimo."
          }
        ],
        "respuesta": "Diez principios de amor a Dios y al prójimo.",
        "explicacion": "Los primeros cuatro hablan de nuestra relación con Dios (no tener otros dioses, no hacer imágenes, no tomar su nombre en vano y guardar el sábado). Los otros seis, de nuestra relación con los demás (honrar a los padres, no matar, no adulterar, no robar, no mentir y no codiciar)."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál fue la actitud de Jesús hacia la Ley?",
        "versiculos": [
          {
            "ref": "Juan 15:10",
            "texto": "Si guardareis mis mandamientos, estaréis en mi amor; como yo también he guardado los mandamientos de mi Padre, y estoy en su amor."
          }
        ],
        "respuesta": "La obedeció.",
        "explicacion": "Jesús dijo: \"yo también he guardado los mandamientos de mi Padre\". Y conectó la obediencia con el amor: \"Si guardareis mis mandamientos, estaréis en mi amor\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Realizó Jesús cambios en los Mandamientos?",
        "versiculos": [
          {
            "ref": "Mateo 5:17-18",
            "texto": "No penséis que he venido para abrogar la ley ó los profetas: no he venido para abrogar, sino á cumplir. Porque de cierto os digo, que hasta que perezca el cielo y la tierra, ni una jota ni un tilde perecerá de la ley, hasta que todas las cosas sean hechas."
          }
        ],
        "respuesta": "No, vino a cumplirla.",
        "explicacion": "Jesús fue directo: \"No penséis que he venido para abrogar la ley\". Y añadió que \"ni una jota ni un tilde perecerá de la ley\". Jesús no la abolió: la vivió perfectamente."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Puede alguien cambiar los Santos Mandamientos?",
        "versiculos": [
          {
            "ref": "Eclesiastés 3:14",
            "texto": "He entendido que todo lo que Dios hace, eso será perpetuo: sobre aquello no se añadirá, ni de ello se disminuirá; y hácelo Dios, para que delante de él teman los hombres."
          }
        ],
        "respuesta": "No, lo que Dios hace es perpetuo.",
        "explicacion": "Salomón escribió que \"todo lo que Dios hace, eso será perpetuo: sobre aquello no se añadirá, ni de ello se disminuirá\". Ninguna persona ni institución tiene autoridad para cambiar lo que Dios escribió."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Cuál de los Diez Mandamientos sientes que más necesita tu familia o tu comunidad hoy?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Cada mandamiento protege algo valioso: a Dios, a la familia, la vida, la verdad. Guardarlos con amor hace la vida mejor para todos."
      }
    ],
    "egw": [
      {
        "cita": "La ley de Dios es una expresión de la misma naturaleza de su Autor; es la personificación del gran principio del amor, y es, por lo tanto, el fundamento de su gobierno en los cielos y en la tierra.",
        "obra": "El camino a Cristo",
        "ref": "CC 60-61"
      },
      {
        "cita": "Su vida testifica que para nosotros también es posible obedecer la ley de Dios.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 15-16"
      }
    ],
    "hacer": [
      "Amar a Dios y guardar su ley (Juan 14:15)",
      "Guardar los Mandamientos (Salmos 119:44)",
      "Respetar todos los Mandamientos (Santiago 2:10)"
    ],
    "decision": "Acepto la Santa Ley de Dios. Procuraré con la ayuda de Dios respetar todos los Mandamientos."
  },
  {
    "numero": 11,
    "titulo": "El día de descanso",
    "disponible": true,
    "intro": "Desde el principio, Dios apartó un día para descansar y estar con nosotros. En esta lección vas a ver cuál es ese día, desde cuándo existe y quiénes lo guardaron.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es el día de descanso según la Ley de Dios?",
        "versiculos": [
          {
            "ref": "Éxodo 20:8-11",
            "texto": "Acordarte has del día del reposo, para santificarlo: Seis días trabajarás, y harás toda tu obra; Mas el séptimo día será reposo para Jehová tu Dios: no hagas en él obra alguna, tú, ni tu hijo, ni tu hija, ni tu siervo, ni tu criada ni tu bestia, ni tu extranjero que está dentro de tus puertas: Porque en seis días hizo Jehová los cielos y la tierra, la mar y todas las cosas que en ellos hay, y reposó en el séptimo día: por tanto Jehová bendijo el día del reposo y lo santificó."
          }
        ],
        "respuesta": "El séptimo día, el sábado.",
        "explicacion": "El cuarto mandamiento dice: \"Acordarte has del día del reposo, para santificarlo\", y aclara cuál es: \"el séptimo día será reposo para Jehová tu Dios\". Además da la razón: \"en seis días hizo Jehová los cielos y la tierra\". El sábado nos recuerda que Dios es nuestro Creador."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Para beneficio de quién se dio el sábado?",
        "versiculos": [
          {
            "ref": "Marcos 2:27",
            "texto": "También les dijo: El sábado por causa del hombre es hecho; no el hombre por causa del sábado."
          }
        ],
        "respuesta": "Del ser humano, de todas las personas.",
        "explicacion": "Jesús dijo: \"El sábado por causa del hombre es hecho\". No es un regalo solo para un pueblo, sino para toda la humanidad: un día para descansar, para la familia y para Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quién instituyó el sábado, y cuándo lo hizo?",
        "versiculos": [
          {
            "ref": "Génesis 2:1-3",
            "texto": "Y fueron acabados los cielos y la tierra, y todo su ornamento. Y acabó Dios en el día séptimo su obra que hizo, y reposó el día séptimo de toda su obra que había hecho. Y bendijo Dios al día séptimo, y santificólo, porque en él reposó de toda su obra que había Dios criado y hecho."
          }
        ],
        "respuesta": "Dios mismo, en la creación.",
        "explicacion": "Al terminar la creación, Dios \"reposó el día séptimo\", y además \"bendijo Dios al día séptimo, y santificólo\". Esto pasó en el Edén, mucho antes de que existiera el pueblo judío."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué día respetó nuestro Señor Jesucristo?",
        "versiculos": [
          {
            "ref": "Lucas 4:16",
            "texto": "Y vino á Nazaret, donde había sido criado; y entró, conforme á su costumbre, el día del sábado en la sinagoga, y se levantó á leer."
          }
        ],
        "respuesta": "El sábado.",
        "explicacion": "Lucas dice que Jesús entró \"conforme á su costumbre, el día del sábado en la sinagoga\". Para Jesús, guardar el sábado no era algo ocasional: era su forma de vivir."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué día guardaron María y las mujeres que seguían a Jesús?",
        "versiculos": [
          {
            "ref": "Lucas 23:56",
            "texto": "Y vueltas, aparejaron drogas aromáticas y ungüentos; y reposaron el sábado, conforme al mandamiento."
          }
        ],
        "respuesta": "El sábado, aun después de la muerte de Jesús.",
        "explicacion": "Las mujeres que seguían a Jesús prepararon los perfumes para su cuerpo, pero \"reposaron el sábado, conforme al mandamiento\". Aun en ese momento de dolor, respetaron el día que Dios bendijo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué día respetaban los santos apóstoles?",
        "versiculos": [
          {
            "ref": "Hechos 17:2",
            "texto": "Y Pablo, como acostumbraba, entró á ellos, y por tres sábados disputó con ellos de las Escrituras,"
          }
        ],
        "respuesta": "El sábado.",
        "explicacion": "Pablo, \"como acostumbraba\", enseñaba \"por tres sábados\" en la sinagoga. Los apóstoles siguieron guardando el sábado después de la resurrección de Jesús."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué día se guardará en el cielo?",
        "versiculos": [
          {
            "ref": "Isaías 66:22-23",
            "texto": "Porque como los cielos nuevos y la nueva tierra, que yo hago, permanecen delante de mí, dice Jehová, así permanecerá vuestra simiente y vuestro nombre. Y será que de mes en mes, y de sábado en sábado, vendrá toda carne á adorar delante de mí, dijo Jehová."
          }
        ],
        "respuesta": "El sábado.",
        "explicacion": "Isaías describe los cielos nuevos y la tierra nueva, y dice que \"de sábado en sábado, vendrá toda carne á adorar delante de mí\". El sábado empezó en el Edén y seguirá en la eternidad."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué cambiaría en tu semana si apartaras un día completo para descansar con Dios y con tu familia?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Muchas personas descubren que el sábado se vuelve el mejor día de la semana: un espacio sin prisas para Dios, la familia y el descanso."
      }
    ],
    "egw": [
      {
        "cita": "De esa manera la institución del sábado era enteramente conmemorativa, y fué dada para toda la humanidad.",
        "obra": "Patriarcas y profetas",
        "ref": "PP 28-29"
      },
      {
        "cita": "El sábado fué incorporado en la ley dada desde el Sinaí; pero no fué entonces cuando se dió a conocer por primera vez como día de reposo.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 249-250"
      }
    ],
    "hacer": [
      "Tener cuidado para no profanar el sábado (Isaías 56:2)",
      "Venerar el sábado, haciendo la voluntad de Dios (Isaías 58:13-14)",
      "Obedecer a Dios antes que a los hombres (Hechos 5:29)"
    ],
    "decision": "Creo que el sábado es el día del Señor. Prometo respetarlo fielmente."
  },
  {
    "numero": 12,
    "titulo": "Cómo se debe guardar el sábado",
    "disponible": true,
    "intro": "Ya sabes cuál es el día de descanso. Ahora la pregunta práctica: ¿cómo se guarda? En esta lección vas a ver cuándo empieza, cómo prepararlo y qué hacer en él.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Qué hizo Dios con el sábado?",
        "versiculos": [
          {
            "ref": "Génesis 2:1-3",
            "texto": "Y fueron acabados los cielos y la tierra, y todo su ornamento. Y acabó Dios en el día séptimo su obra que hizo, y reposó el día séptimo de toda su obra que había hecho. Y bendijo Dios al día séptimo, y santificólo, porque en él reposó de toda su obra que había Dios criado y hecho."
          }
        ],
        "respuesta": "Lo bendijo y lo santificó.",
        "explicacion": "Dios \"bendijo\" al día séptimo y \"santificólo\", es decir, lo apartó para un propósito especial. No es un día cualquiera: tiene una bendición que los otros días no tienen."
      },
      {
        "tipo": "texto",
        "pregunta": "¿En qué día se deben hacer los preparativos?",
        "versiculos": [
          {
            "ref": "Éxodo 16:22-23",
            "texto": "En el sexto día recogieron doblada comida, dos gomeres para cada uno: y todos los príncipes de la congregación vinieron á Moisés, y se lo hicieron saber. Y él les dijo: Esto es lo que ha dicho Jehová: Mañana es el santo sábado, el reposo de Jehová: lo que hubiereis de cocer, cocedlo hoy, y lo que hubiereis de cocinar, cocinadlo; y todo lo que os sobrare, guardadlo para mañana."
          }
        ],
        "respuesta": "El viernes, el día antes.",
        "explicacion": "En el desierto, \"En el sexto día recogieron doblada comida\", y Moisés explicó: \"lo que hubiereis de cocer, cocedlo hoy\". El viernes es el día de preparación: dejar listo lo necesario para disfrutar el sábado sin prisas."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuándo comienza el sábado?",
        "versiculos": [
          {
            "ref": "Levítico 23:32",
            "texto": "Sábado de reposo será á vosotros, y afligiréis vuestras almas, comenzando á los nueve del mes en la tarde: de tarde á tarde holgaréis vuestro sábado."
          }
        ],
        "respuesta": "Al ponerse el sol del viernes.",
        "explicacion": "La Biblia cuenta los días \"de tarde á tarde\". Por eso el sábado empieza el viernes a la puesta del sol y termina el sábado a la puesta del sol."
      },
      {
        "tipo": "texto",
        "pregunta": "¿De qué hay que abstenerse el sábado?",
        "versiculos": [
          {
            "ref": "Éxodo 20:10",
            "texto": "Mas el séptimo día será reposo para Jehová tu Dios: no hagas en él obra alguna, tú, ni tu hijo, ni tu hija, ni tu siervo, ni tu criada ni tu bestia, ni tu extranjero que está dentro de tus puertas:"
          }
        ],
        "respuesta": "Del trabajo y las actividades comunes.",
        "explicacion": "El mandamiento dice: \"no hagas en él obra alguna\", y lo extiende a toda la casa, a los trabajadores y hasta a los animales. Es un día para soltar el trabajo y las preocupaciones de la semana."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Dónde hay que asistir el sábado?",
        "versiculos": [
          {
            "ref": "Lucas 4:16",
            "texto": "Y vino á Nazaret, donde había sido criado; y entró, conforme á su costumbre, el día del sábado en la sinagoga, y se levantó á leer."
          }
        ],
        "respuesta": "A la iglesia, a adorar a Dios.",
        "explicacion": "Jesús iba a la sinagoga \"conforme á su costumbre, el día del sábado\". El sábado es un día para reunirse con otros creyentes, estudiar la Biblia y adorar juntos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué se puede hacer el sábado?",
        "versiculos": [
          {
            "ref": "Mateo 12:12",
            "texto": "Pues ¿cuánto más vale un hombre que una oveja? Así que, lícito es en los sábados hacer bien."
          }
        ],
        "respuesta": "Hacer el bien.",
        "explicacion": "Jesús dijo: \"lícito es en los sábados hacer bien\". Visitar enfermos, ayudar a alguien, convivir con la familia, disfrutar la naturaleza: el sábado es para hacer el bien, no para una lista de prohibiciones."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué promesa hace Dios al que es fiel?",
        "versiculos": [
          {
            "ref": "Salmos 37:25",
            "texto": "Mozo fuí, y he envejecido, y no he visto justo desamparado, ni su simiente que mendigue pan."
          }
        ],
        "respuesta": "Que nunca lo desamparará.",
        "explicacion": "David, ya anciano, dice: \"no he visto justo desamparado, ni su simiente que mendigue pan\". A quien teme perder algo por obedecer a Dios, Él le promete cuidar de él y de su familia."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué protección brindará Dios a quien le obedece?",
        "versiculos": [
          {
            "ref": "Deuteronomio 11:13-15",
            "texto": "Y será que, si obedeciereis cuidadosamente mis mandamientos que yo os prescribo hoy, amando á Jehová vuestro Dios, y sirviéndolo con todo vuestro corazón, y con toda vuestra alma, Yo daré la lluvia de vuestra tierra en su tiempo, la temprana y la tardía; y cogerás tu grano, y tu vino, y tu aceite. Daré también hierba en tu campo para tus bestias; y comerás, y te hartarás."
          }
        ],
        "respuesta": "Su provisión y bendición en lo material.",
        "explicacion": "Dios promete a quien le obedece \"Yo daré la lluvia de vuestra tierra en su tiempo\" y que tendrá su grano, su vino y su aceite. Dios se compromete a sostener a quienes ponen su confianza en Él."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué tendrías que preparar el viernes para recibir el sábado con calma?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Algunas familias dejan la comida lista, la casa ordenada y la ropa preparada desde el viernes, y reciben el sábado con un pequeño momento de oración juntos."
      }
    ],
    "egw": [
      {
        "cita": "El día anterior al sábado debe ser un día de preparación a fin de que todo esté listo para sus horas sagradas.",
        "obra": "Patriarcas y profetas",
        "ref": "PP 302-303"
      },
      {
        "cita": "Dios quiere que el sábado dirija la mente de los hombres hacia la contemplación de las obras que él creó.",
        "obra": "Patriarcas y profetas",
        "ref": "PP 28-29"
      }
    ],
    "hacer": [
      "Obedecer fielmente lo que Dios manda (Santiago 4:17)",
      "Confiar plenamente en Jesús (Filipenses 4:13)"
    ],
    "decision": "Decido guardar fielmente el santo sábado, siguiendo el ejemplo de Jesús."
  },
  {
    "numero": 13,
    "titulo": "¿Qué es la muerte?",
    "disponible": true,
    "intro": "La muerte es una de las preguntas más profundas que tenemos. En esta lección vas a ver qué enseña la Biblia sobre lo que pasa al morir y cuál es la esperanza que Dios nos da.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Quién creó al hombre y cómo lo hizo?",
        "versiculos": [
          {
            "ref": "Génesis 1:27",
            "texto": "Y crió Dios al hombre á su imagen, á imagen de Dios lo crió; varón y hembra los crió."
          },
          {
            "ref": "Génesis 2:7",
            "texto": "Formó, pues, Jehová Dios al hombre del polvo de la tierra, y alentó en su nariz soplo de vida; y fué el hombre en alma viviente."
          }
        ],
        "respuesta": "Dios, a su imagen, del polvo y con su soplo de vida.",
        "explicacion": "Dios creó al ser humano \"á su imagen\". Formó su cuerpo \"del polvo de la tierra\", le dio \"soplo de vida\", y entonces \"fué el hombre en alma viviente\". La persona no tiene un alma separada: es un alma viviente, un ser completo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué es la muerte?",
        "versiculos": [
          {
            "ref": "Eclesiastés 12:7",
            "texto": "Y el polvo se torne á la tierra, como era, y el espíritu se vuelva á Dios que lo dió."
          }
        ],
        "respuesta": "El cuerpo vuelve al polvo y el aliento de vida vuelve a Dios.",
        "explicacion": "Es el proceso de la creación al revés: \"el polvo se torne á la tierra\" y \"el espíritu se vuelva á Dios que lo dió\". En la Biblia, ese espíritu es el aliento de vida, no una persona consciente que sigue existiendo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿A qué compara Jesús la muerte?",
        "versiculos": [
          {
            "ref": "Juan 11:11-13",
            "texto": "Dicho esto, díceles después: Lázaro nuestro amigo duerme; mas voy á despertarle del sueño. Dijeron entonces sus discípulos: Señor, si duerme, salvo estará. Mas esto decía Jesús de la muerte de él: y ellos pensaron que hablaba del reposar del sueño."
          }
        ],
        "respuesta": "A un sueño.",
        "explicacion": "Cuando murió Lázaro, Jesús dijo: \"Lázaro nuestro amigo duerme; mas voy á despertarle del sueño\". Para Jesús, la muerte es como un sueño profundo del que Él puede despertarnos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Sabe algo quien ha muerto?",
        "versiculos": [
          {
            "ref": "Eclesiastés 9:5-6",
            "texto": "Porque los que viven saben que han de morir: mas los muertos nada saben, ni tienen más paga; porque su memoria es puesta en olvido. También su amor, y su odio y su envidia, feneció ya: ni tiene ya más parte en el siglo, en todo lo que se hace debajo del sol."
          }
        ],
        "respuesta": "No, los muertos nada saben.",
        "explicacion": "El texto es directo: \"los muertos nada saben\". No sienten, no sufren y no observan lo que pasa en la tierra. Los seres queridos que han muerto están descansando."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué ocurre con el \"alma\"?",
        "versiculos": [
          {
            "ref": "Ezequiel 18:4",
            "texto": "He aquí que todas las almas son mías; como el alma del padre, así el alma del hijo es mía; el alma que pecare, esa morirá."
          }
        ],
        "respuesta": "El alma puede morir.",
        "explicacion": "Dios dice: \"el alma que pecare, esa morirá\". En la Biblia, \"alma\" es la persona completa, y no es inmortal por naturaleza. La inmortalidad es un regalo que Dios dará en la resurrección."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Debemos consultar a los muertos?",
        "versiculos": [
          {
            "ref": "Deuteronomio 18:10-11",
            "texto": "No sea hallado en ti quien haga pasar su hijo ó su hija por el fuego, ni practicante de adivinaciones, ni agorero, ni sortílego, ni hechicero, Ni fraguador de encantamentos, ni quien pregunte á pitón, ni mágico, ni quien pregunte á los muertos."
          }
        ],
        "respuesta": "No, Dios lo prohíbe.",
        "explicacion": "Dios prohíbe a quien \"pregunte á los muertos\". Si los muertos nada saben, cualquier aparición o mensaje que diga venir de ellos no viene de Dios. Esta verdad también nos protege del engaño."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué esperanza te da saber que, para quien confía en Jesús, la muerte es como un sueño?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Si estás pensando en alguien que ya no está, esta enseñanza puede traerte paz: no está sufriendo, está descansando, y la próxima voz que escuche será la de Jesús llamándolo."
      }
    ],
    "egw": [
      {
        "cita": "¡Descanso bendito para los exhaustos justos! Largo o corto, el tiempo no les parecerá más que un momento.",
        "obra": "El conflicto de los siglos",
        "ref": "CS 605-607"
      },
      {
        "cita": "En ocasión de la resurrección de Cristo, unas pocas tumbas fueron abiertas; pero en su segunda venida, todos los preciosos muertos oirán su voz y surgirán a una vida gloriosa e inmortal.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 730-732"
      }
    ],
    "hacer": [
      "Consolarme en la esperanza de la resurrección (1 Tesalonicenses 4:13-18)",
      "Creer en Jesús (Juan 11:25)",
      "Perseverar hasta lograr la inmortalidad que Dios nos dará (Romanos 2:7)"
    ],
    "decision": "Confío en las maravillosas promesas de Dios. Entrego mi vida a Jesús para obtener la vida eterna."
  },
  {
    "numero": 14,
    "titulo": "La Iglesia de Cristo",
    "disponible": true,
    "intro": "Jesús no solo vino a salvar personas, sino a formar una familia. En esta lección vas a ver quién fundó la iglesia, cómo se organiza y cómo reconocer a la iglesia verdadera.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Quién fundó la Iglesia cristiana?",
        "versiculos": [
          {
            "ref": "Mateo 16:16-18",
            "texto": "Y respondiendo Simón Pedro, dijo: Tú eres el Cristo, el Hijo del Dios viviente. Entonces, respondiendo Jesús, le dijo: Bienaventurado eres, Simón, hijo de Jonás; porque no te lo reveló carne ni sangre, mas mi Padre que está en los cielos. Mas yo también te digo, que tú eres Pedro, y sobre esta piedra edificaré mi iglesia; y las puertas del infierno no prevalecerán contra ella."
          }
        ],
        "respuesta": "Jesucristo.",
        "explicacion": "Jesús dijo: \"sobre esta piedra edificaré mi iglesia\". La iglesia es de Él: la fundó, la sostiene y \"las puertas del infierno no prevalecerán contra ella\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quién es el fundamento de la Iglesia?",
        "versiculos": [
          {
            "ref": "Efesios 2:20",
            "texto": "Edificados sobre el fundamento de los apóstoles y profetas, siendo la principal piedra del ángulo Jesucristo mismo;"
          }
        ],
        "respuesta": "Jesucristo mismo.",
        "explicacion": "La iglesia está edificada sobre la enseñanza de los apóstoles y profetas, \"siendo la principal piedra del ángulo Jesucristo mismo\". La piedra del ángulo sostiene todo el edificio: sin Cristo no hay iglesia."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quiénes son los dirigentes de la Iglesia?",
        "versiculos": [
          {
            "ref": "Efesios 4:11-12",
            "texto": "Y él mismo dió unos, ciertamente apóstoles; y otros, profetas; y otros, evangelistas; y otros, pastores y doctores; Para perfección de los santos, para la obra del ministerio, para edificación del cuerpo de Cristo;"
          }
        ],
        "respuesta": "Las personas a quienes Dios da dones de servicio.",
        "explicacion": "Dios dio \"apóstoles\", \"profetas\", \"evangelistas\" y \"pastores y doctores\", y explica para qué: \"Para perfección de los santos, para la obra del ministerio\". Los líderes existen para servir y edificar a la iglesia."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es la triple misión de la Iglesia?",
        "versiculos": [
          {
            "ref": "Mateo 4:23",
            "texto": "Y rodeó Jesús toda Galilea, enseñando en las sinagogas de ellos, y predicando el evangelio del reino, y sanando toda enfermedad y toda dolencia en el pueblo."
          }
        ],
        "respuesta": "Enseñar, predicar y sanar.",
        "explicacion": "Jesús recorría Galilea \"enseñando\", \"predicando el evangelio del reino\" y \"sanando toda enfermedad\". Esa sigue siendo la misión de la iglesia: educar, compartir el evangelio y cuidar la salud de las personas."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo debe gobernarse la Iglesia?",
        "versiculos": [
          {
            "ref": "Hechos 6:1-4",
            "texto": "En aquellos días, creciendo el número de los discípulos, hubo murmuración de los Griegos contra los Hebreos, de que sus viudas eran menospreciadas en el ministerio cotidiano. Así que, los doce convocaron la multitud de los discípulos, y dijeron: No es justo que nosotros dejemos la palabra de Dios, y sirvamos á las mesas. Buscad pues, hermanos, siete varones de vosotros de buen testimonio, llenos de Espíritu Santo y de sabiduría, los cuales pongamos en esta obra. Y nosotros persistiremos en la oración, y en el ministerio de la palabra."
          }
        ],
        "respuesta": "Con organización y participación de todos.",
        "explicacion": "Cuando surgió un problema, los apóstoles convocaron a todos y les pidieron elegir \"siete varones de vosotros de buen testimonio\". La iglesia se organiza con orden, eligiendo a personas llenas \"de Espíritu Santo y de sabiduría\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué ejemplo debe seguir la Iglesia?",
        "versiculos": [
          {
            "ref": "Juan 13:15",
            "texto": "Porque ejemplo os he dado, para que como yo os he hecho, vosotros también hagáis."
          }
        ],
        "respuesta": "El de Jesús.",
        "explicacion": "Jesús lavó los pies de sus discípulos y dijo: \"ejemplo os he dado, para que como yo os he hecho, vosotros también hagáis\". La iglesia se distingue por servir como Jesús sirvió."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál será la norma de conducta de la Iglesia?",
        "versiculos": [
          {
            "ref": "Apocalipsis 12:17",
            "texto": "Entonces el dragón fué airado contra la mujer; y se fué á hacer guerra contra los otros de la simiente de ella, los cuales guardan los mandamientos de Dios, y tienen el testimonio de Jesucristo."
          }
        ],
        "respuesta": "Guardar los mandamientos de Dios.",
        "explicacion": "Apocalipsis describe al pueblo de Dios del tiempo del fin como quienes \"guardan los mandamientos de Dios, y tienen el testimonio de Jesucristo\". Obedecer a Dios es una marca de la iglesia verdadera."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué don poseerá la Iglesia?",
        "versiculos": [
          {
            "ref": "Apocalipsis 19:10",
            "texto": "Y yo me eché á sus pies para adorarle. Y él me dijo: Mira que no lo hagas: yo soy siervo contigo, y con tus hermanos que tienen el testimonio de Jesús: adora á Dios; porque el testimonio de Jesús es el espíritu de la profecía."
          }
        ],
        "respuesta": "El espíritu de profecía.",
        "explicacion": "El ángel explica que \"el testimonio de Jesús es el espíritu de la profecía\". La iglesia del tiempo del fin tendrá el don profético para guiarla."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué te gustaría encontrar en una iglesia?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Ninguna iglesia es perfecta porque está formada por personas, pero Jesús la formó para que nadie camine solo en la fe."
      }
    ],
    "egw": [
      {
        "cita": "La iglesia de Cristo es la intermediaria elegida por Dios para salvar a los hombres.",
        "obra": "El camino a Cristo",
        "ref": "CC 81-82"
      },
      {
        "cita": "Mientras Jesús ministra en el santuario celestial, es siempre por su Espíritu el ministro de la iglesia en la tierra.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 138-140"
      }
    ],
    "hacer": [
      "Unirme con la Iglesia verdadera (Hechos 2:41)",
      "Permanecer fiel y firme (2 Pedro 1:10-12)"
    ],
    "decision": "Creo que Jesús fundó la Iglesia. Deseo unirme a ella y ser fiel hasta el fin."
  },
  {
    "numero": 15,
    "titulo": "El don de profecía",
    "disponible": true,
    "intro": "A lo largo de la historia, Dios ha hablado a su pueblo por medio de profetas. En esta lección vas a ver cómo funciona el don de profecía y cómo se manifestó en el tiempo del fin.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿A quién revela Dios sus designios?",
        "versiculos": [
          {
            "ref": "Amós 3:7",
            "texto": "Porque no hará nada el Señor Jehová, sin que revele su secreto á sus siervos los profetas."
          }
        ],
        "respuesta": "A sus siervos los profetas.",
        "explicacion": "Amós dice que Dios \"no hará nada\" sin revelar \"su secreto á sus siervos los profetas\". Dios no deja a su pueblo a oscuras: le habla y le advierte."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo se comunica Dios con el profeta?",
        "versiculos": [
          {
            "ref": "Números 12:6",
            "texto": "Y él les dijo: Oid ahora mis palabras: si tuviereis profeta de Jehová, le apareceré en visión, en sueños hablaré con él."
          }
        ],
        "respuesta": "Por medio de visiones y sueños.",
        "explicacion": "Dios mismo lo explica: \"le apareceré en visión, en sueños hablaré con él\". Así habló a profetas como Daniel, Isaías o Juan."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Puede una mujer ser profeta?",
        "versiculos": [
          {
            "ref": "Joel 2:28",
            "texto": "Y será que después de esto, derramaré mi Espíritu sobre toda carne, y profetizarán vuestros hijos y vuestras hijas; vuestros viejos soñarán sueños, y vuestros mancebos verán visiones."
          }
        ],
        "respuesta": "Sí.",
        "explicacion": "Joel anunció que Dios derramaría su Espíritu y que profetizarían \"vuestros hijos y vuestras hijas\". En la Biblia hubo profetisas como María, Débora y Hulda, y Dios prometió seguir dando este don a hombres y mujeres."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Tuvo profetas la iglesia primitiva?",
        "versiculos": [
          {
            "ref": "1 Corintios 12:28",
            "texto": "Y á unos puso Dios en la iglesia, primeramente apóstoles, luego profetas, lo tercero doctores; luego facultades; luego dones de sanidades, ayudas, gobernaciones, géneros de lenguas."
          }
        ],
        "respuesta": "Sí.",
        "explicacion": "Pablo dice que Dios puso en la iglesia \"primeramente apóstoles, luego profetas\". El don de profecía no terminó con el Antiguo Testamento: siguió en la iglesia cristiana."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué estaba predicho acerca del don profético en la iglesia verdadera?",
        "versiculos": [
          {
            "ref": "Apocalipsis 12:17",
            "texto": "Entonces el dragón fué airado contra la mujer; y se fué á hacer guerra contra los otros de la simiente de ella, los cuales guardan los mandamientos de Dios, y tienen el testimonio de Jesucristo."
          },
          {
            "ref": "Apocalipsis 19:10",
            "texto": "Y yo me eché á sus pies para adorarle. Y él me dijo: Mira que no lo hagas: yo soy siervo contigo, y con tus hermanos que tienen el testimonio de Jesús: adora á Dios; porque el testimonio de Jesús es el espíritu de la profecía."
          }
        ],
        "respuesta": "Que tendría el testimonio de Jesús, el espíritu de profecía.",
        "explicacion": "Apocalipsis describe a la iglesia del tiempo del fin como quienes \"guardan los mandamientos de Dios, y tienen el testimonio de Jesucristo\", y explica que \"el testimonio de Jesús es el espíritu de la profecía\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿En quién se cumplió la promesa del don profético en la Iglesia Adventista del Séptimo Día?",
        "versiculos": [],
        "respuesta": "En Elena G. de White.",
        "explicacion": "Los adventistas creemos que Dios dio el don profético a Elena G. de White (1827–1915), quien recibió visiones desde 1844 y escribió libros como El camino a Cristo, El Deseado de todas las gentes y El conflicto de los siglos. Sus escritos no reemplazan a la Biblia: nos ayudan a entenderla y siempre se someten a ella."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué te gustaría preguntarle a Dios sobre el futuro?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Dios no nos revela todo, pero sí lo suficiente para vivir con esperanza y confianza en Él."
      }
    ],
    "egw": [
      {
        "cita": "Fué Cristo quien habló a su pueblo por medio de los profetas.",
        "obra": "Patriarcas y profetas",
        "ref": "PP 382-383"
      },
      {
        "cita": "Dios había hablado al mundo por medio de la naturaleza, las figuras, los símbolos, los patriarcas y los profetas.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 25"
      }
    ],
    "hacer": [
      "Apreciar las profecías (1 Tesalonicenses 5:20)",
      "Estar atento a las profecías (2 Pedro 1:19)",
      "Creer en los profetas (2 Crónicas 20:20)"
    ],
    "decision": "Acepto el maravilloso don de profecía otorgado por Dios a su iglesia."
  },
  {
    "numero": 16,
    "titulo": "Las normas cristianas",
    "disponible": true,
    "intro": "A Dios le importa todo de ti, también tu cuerpo y tu salud. En esta lección vas a ver los principios bíblicos para cuidar tu cuerpo y vivir de una forma que honre a Dios.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Cómo considera Dios el cuerpo humano?",
        "versiculos": [
          {
            "ref": "1 Corintios 6:19-20",
            "texto": "¿O ignoráis que vuestro cuerpo es templo del Espíritu Santo, el cual está en vosotros, el cual tenéis de Dios, y que no sois vuestros? Porque comprados sois por precio: glorificad pues á Dios en vuestro cuerpo y en vuestro espíritu, los cuales son de Dios."
          }
        ],
        "respuesta": "Como templo del Espíritu Santo.",
        "explicacion": "Pablo pregunta: \"¿O ignoráis que vuestro cuerpo es templo del Espíritu Santo\" Y concluye: \"glorificad pues á Dios en vuestro cuerpo y en vuestro espíritu\". Cuidar el cuerpo es una forma de adorar a Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿En qué dos aspectos de la salud se interesa Dios?",
        "versiculos": [
          {
            "ref": "3 Juan 1:2",
            "texto": "Amado, yo deseo que tú seas prosperado en todas cosas, y que tengas salud, así como tu alma está en prosperidad."
          }
        ],
        "respuesta": "En la salud física y la espiritual.",
        "explicacion": "Juan desea que su amigo \"tengas salud, así como tu alma está en prosperidad\". Dios se interesa por las dos: no quiere solo almas salvadas, sino personas completas y sanas."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es el principio básico en la alimentación?",
        "versiculos": [
          {
            "ref": "1 Corintios 10:31",
            "texto": "Si pues coméis, ó bebéis, ó hacéis otra cosa, haced lo todo á gloria de Dios."
          }
        ],
        "respuesta": "Hacerlo todo para la gloria de Dios.",
        "explicacion": "El principio es sencillo: \"Si pues coméis, ó bebéis, ó hacéis otra cosa, haced lo todo á gloria de Dios\". La pregunta no es solo si algo está permitido, sino si honra a Dios y te hace bien."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué carnes son inconvenientes?",
        "versiculos": [
          {
            "ref": "Levítico 11:3-20",
            "texto": "De entre los animales, todo el de pezuña, y que tiene las pezuñas hendidas, y que rumia, éste comeréis. Estos empero no comeréis de los que rumian, y de los que tienen pezuña: el camello, porque rumia mas no tiene pezuña hendida, habéis de tenerlo por inmundo; También el conejo, porque rumia, mas no tiene pezuña, tendréislo por inmundo; Asimismo la liebre, porque rumia, mas no tiene pezuña, tendréisla por inmunda; También el puerco, porque tiene pezuñas, y es de pezuñas hendidas, mas no rumia, tendréislo por inmundo. De la carne de ellos no comeréis, ni tocaréis su cuerpo muerto: tendréislos por inmundos. Esto comeréis de todas las cosas que están en las aguas: todas las cosas que tienen aletas y escamas en las aguas de la mar, y en los ríos, aquellas comeréis; Mas todas las cosas que no tienen aletas ni escamas en la mar y en los ríos, así de todo reptil de agua como de toda cosa viviente que está en las aguas, las tendréis en abominación. Os serán, pues, en abominación: de su carne no comeréis, y abominaréis sus cuerpos muertos. Todo lo que no tuviere aletas y escamas en las aguas, tendréislo en abominación. Y de las aves, éstas tendréis en abominación; no se comerán, serán abominación: el águila, el quebrantahuesos, el esmerejón, El milano, y el buitre según su especie; Todo cuervo según su especie; El avestruz, y la lechuza, y el laro, y el gavilán según su especie, Y el buho, y el somormujo, y el ibis, Y el calamón, y el cisne, y el onocrótalo, Y el herodión, y el caradrión, según su especie, y la abubilla, y el murciélago. Todo reptil alado que anduviere sobre cuatro pies, tendréis en abominación."
          }
        ],
        "respuesta": "Las de animales que la Biblia llama inmundos.",
        "explicacion": "Dios permite comer animales que tienen pezuña hendida y rumian, y peces con \"aletas y escamas\". En cambio, señala como inmundos al cerdo, al conejo, a los mariscos y a varias aves. Seguir estas indicaciones es confiar en que el Creador sabe lo que es mejor para nuestro cuerpo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Por qué prescindimos de las bebidas alcohólicas?",
        "versiculos": [
          {
            "ref": "Proverbios 20:1",
            "texto": "El vino es escarnecedor, la cerveza alborotadora; y cualquiera que por ello errare, no será sabio."
          }
        ],
        "respuesta": "Porque engañan y hacen perder el buen juicio.",
        "explicacion": "Proverbios dice que \"El vino es escarnecedor, la cerveza alborotadora\", y que quien se deja llevar por ellos \"no será sabio\". El alcohol nubla la mente con la que nos comunicamos con Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Por qué no conviene usar tabaco, café y otras bebidas estimulantes?",
        "versiculos": [
          {
            "ref": "1 Corintios 3:16-17",
            "texto": "¿No sabéis que sois templo de Dios, y que el Espíritu de Dios mora en vosotros? Si alguno violare el templo de Dios, Dios destruirá al tal: porque el templo de Dios, el cual sois vosotros, santo es."
          }
        ],
        "respuesta": "Porque dañan el templo de Dios, que es nuestro cuerpo.",
        "explicacion": "Pablo recuerda: \"sois templo de Dios\" y \"el templo de Dios, el cual sois vosotros, santo es\". Lo que crea adicción o daña la salud, como el tabaco y los estimulantes, no ayuda a cuidar ese templo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo debe ser el arreglo personal?",
        "versiculos": [
          {
            "ref": "1 Timoteo 2:9-10",
            "texto": "Asimismo también las mujeres, ataviándose en hábito honesto, con vergüenza y modestia; no con cabellos encrespados, ú oro, ó perlas, ó vestidos costosos, Sino de buenas obras, como conviene á mujeres que profesan piedad."
          }
        ],
        "respuesta": "Modesto y sencillo.",
        "explicacion": "Pablo aconseja un arreglo \"con vergüenza y modestia\", destacando más las \"buenas obras\" que lo exterior. La verdadera belleza está en el carácter, sin dejar de presentarse con dignidad."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Por qué no asistimos a espectáculos inconvenientes?",
        "versiculos": [
          {
            "ref": "1 Pedro 2:21",
            "texto": "Porque para esto sois llamados; pues que también Cristo padeció por nosotros, dejándonos ejemplo, para que vosotros sigáis sus pisadas:"
          }
        ],
        "respuesta": "Porque seguimos el ejemplo de Jesús.",
        "explicacion": "Pedro dice que Cristo nos dejó \"ejemplo, para que vosotros sigáis sus pisadas\". Antes de ver o asistir a algo, podemos preguntarnos: ¿iría Jesús conmigo? ¿Me acerca a Dios o me aleja?"
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué hábito te gustaría cambiar para cuidar mejor tu cuerpo?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Los cambios grandes empiezan con pasos pequeños. Pídele a Dios fuerza para el primero: Él quiere que vivas pleno y sano."
      }
    ],
    "egw": [
      {
        "cita": "Todos los que quieran alcanzar la santidad en el temor de Dios deben aprender las lecciones de temperancia y dominio propio.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 75-76"
      },
      {
        "cita": "Su misión era traer a los hombres una restauración completa; vino a darles salud, paz y perfección de carácter.",
        "obra": "El ministerio de curación",
        "ref": "MC 19"
      }
    ],
    "hacer": [
      "Procurar vivir una vida cristiana perfecta (Mateo 5:48)",
      "Seguir en todo el ejemplo de Jesús (1 Juan 2:6)"
    ],
    "decision": "Creo que mi cuerpo es templo del Espíritu Santo. Por lo tanto me abstendré de todo alimento y bebida perjudicial."
  },
  {
    "numero": 17,
    "titulo": "El bautismo",
    "disponible": true,
    "intro": "El bautismo es uno de los pasos más hermosos de la vida cristiana. En esta lección vas a ver quién lo instituyó, cómo se hace y qué significa.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Quién mandó a bautizar?",
        "versiculos": [
          {
            "ref": "Mateo 28:18-20",
            "texto": "Y llegando Jesús, les habló, diciendo: Toda potestad me es dada en el cielo y en la tierra. Por tanto, id, y doctrinad á todos los Gentiles, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo: Enseñándoles que guarden todas las cosas que os he mandado: y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo. Amén."
          }
        ],
        "respuesta": "Jesús.",
        "explicacion": "Antes de ascender, Jesús ordenó: \"id, y doctrinad á todos los Gentiles, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo\". El bautismo es un mandato de Jesús, no una tradición humana."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es la forma correcta de bautizar?",
        "versiculos": [
          {
            "ref": "Mateo 3:13-16",
            "texto": "Entonces Jesús vino de Galilea á Juan al Jordán, para ser bautizado de él. Mas Juan lo resistía mucho, diciendo: Yo he menester ser bautizado de ti, ¿y tú vienes á mí? Empero respondiendo Jesús le dijo: Deja ahora; porque así nos conviene cumplir toda justicia. Entonces le dejó. Y Jesús, después que fué bautizado, subió luego del agua; y he aquí los cielos le fueron abiertos, y vió al Espíritu de Dios que descendía como paloma, y venía sobre él."
          }
        ],
        "respuesta": "Por inmersión, como Jesús.",
        "explicacion": "Jesús fue bautizado en el Jordán y \"subió luego del agua\". Para salir del agua primero hay que entrar en ella. Por eso el bautismo bíblico es por inmersión: la persona es sumergida completamente."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Es indispensable el bautismo para salvarse?",
        "versiculos": [
          {
            "ref": "Marcos 16:16",
            "texto": "El que creyere y fuere bautizado, será salvo; mas el que no creyere, será condenado."
          }
        ],
        "respuesta": "Sí, junto con la fe.",
        "explicacion": "Jesús dijo: \"El que creyere y fuere bautizado, será salvo\". El bautismo no salva por sí mismo, pero es la respuesta pública de quien cree en Jesús y quiere seguirlo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué dos maravillosas bendiciones se reciben con el bautismo?",
        "versiculos": [
          {
            "ref": "Hechos 2:38",
            "texto": "Y Pedro les dice: Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo."
          }
        ],
        "respuesta": "El perdón de los pecados y el don del Espíritu Santo.",
        "explicacion": "Pedro invitó a bautizarse \"para perdón de los pecados\" y prometió: \"recibiréis el don del Espíritu Santo\". Es el inicio de una vida limpia y acompañada por Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿A qué institución divina se unen los bautizados?",
        "versiculos": [
          {
            "ref": "Hechos 2:41-42",
            "texto": "Así que, los que recibieron su palabra, fueron bautizados: y fueron añadidas á ellos aquel día como tres mil personas. Y perseveraban en la doctrina de los apóstoles, y en la comunión, y en el partimiento del pan, y en las oraciones."
          },
          {
            "ref": "Hechos 2:47",
            "texto": "Alabando á Dios, y teniendo gracia con todo el pueblo. Y el Señor añadía cada día á la iglesia los que habían de ser salvos."
          }
        ],
        "respuesta": "A la iglesia.",
        "explicacion": "Los que creyeron \"fueron bautizados\" y \"el Señor añadía cada día á la iglesia los que habían de ser salvos\". Por el bautismo pasas a ser parte de la familia de la fe."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué gloriosa experiencia obtiene el bautizado?",
        "versiculos": [
          {
            "ref": "Romanos 6:4",
            "texto": "Porque somos sepultados juntamente con él á muerte por el bautismo; para que como Cristo resucitó de los muertos por la gloria del Padre, así también nosotros andemos en novedad de vida."
          }
        ],
        "respuesta": "Una vida nueva.",
        "explicacion": "Pablo explica que en el bautismo \"somos sepultados juntamente con él\", para que \"andemos en novedad de vida\". Entrar al agua es sepultar la vida pasada; salir del agua es resucitar a una vida nueva con Jesús."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué te gustaría dejar atrás y qué te gustaría empezar si decidieras bautizarte?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. El bautismo no es para personas perfectas, sino para quienes quieren empezar de nuevo con Jesús. Si lo estás pensando, puedes platicarlo con alguien de nuestro equipo."
      }
    ],
    "egw": [
      {
        "cita": "Su vida de sufrimiento y paciente tolerancia después de su bautismo, fué también un ejemplo para nosotros.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 84-85"
      },
      {
        "cita": "en todos los pasajes relativos al bautismo, la condición impuesta para recibirlo era que se manifestase arrepentimiento y fe.",
        "obra": "El conflicto de los siglos",
        "ref": "CS 279-280"
      }
    ],
    "hacer": [
      "Creer en el Señor Jesús (Hechos 8:37)",
      "Abandonar el pecado (Romanos 6:11-13)",
      "Pedir el santo bautismo (Hechos 8:35-38)",
      "Responder prestamente al llamado de Dios (Hebreos 3:15)"
    ],
    "decision": "Creo en el santo bautismo por inmersión. Deseo ser bautizado siguiendo el ejemplo de nuestro Señor Jesucristo."
  },
  {
    "numero": 18,
    "titulo": "Socios de Dios",
    "disponible": true,
    "intro": "Todo lo que tenemos viene de Dios. En esta lección vas a ver cómo administrar lo que Él nos confía y la invitación a ser sus socios en la misión.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿A quién pertenece el universo?",
        "versiculos": [
          {
            "ref": "Salmos 24:1",
            "texto": "De Jehová es la tierra y su plenitud; el mundo, y los que en él habitan."
          }
        ],
        "respuesta": "A Dios.",
        "explicacion": "David declara: \"De Jehová es la tierra y su plenitud; el mundo, y los que en él habitan\". Todo, incluyéndonos a nosotros, le pertenece a Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué enormes riquezas posee Dios?",
        "versiculos": [
          {
            "ref": "Hageo 2:8",
            "texto": "Mía es la plata, y mío el oro, dice Jehová de los ejércitos."
          }
        ],
        "respuesta": "La plata y el oro.",
        "explicacion": "Dios dice: \"Mía es la plata, y mío el oro\". Dios no necesita nuestro dinero; somos nosotros quienes necesitamos aprender a confiar en Él."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Gracias a quién obtenemos nuestros bienes?",
        "versiculos": [
          {
            "ref": "Deuteronomio 8:17-18",
            "texto": "Y digas en tu corazón: Mi poder y la fortaleza de mi mano me han traído esta riqueza. Antes acuérdate de Jehová tu Dios: porque él te da el poder para hacer las riquezas, á fin de confirmar su pacto que juró á tus padres, como en este día."
          }
        ],
        "respuesta": "A Dios, que nos da la capacidad.",
        "explicacion": "Dios advierte contra pensar \"Mi poder y la fortaleza de mi mano me han traído esta riqueza\", y recuerda: \"él te da el poder para hacer las riquezas\". La salud, el talento y las oportunidades para trabajar vienen de Él."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué proporción de nuestros ingresos pertenece a Dios?",
        "versiculos": [
          {
            "ref": "Levítico 27:30",
            "texto": "Y todas las décimas de la tierra, así de la simiente de la tierra como del fruto de los árboles, de Jehová son: es cosa consagrada á Jehová."
          },
          {
            "ref": "Levítico 27:32",
            "texto": "Y toda décima de vacas ó de ovejas, de todo lo que pasa bajo la vara, la décima será consagrada á Jehová."
          }
        ],
        "respuesta": "La décima parte, el diezmo.",
        "explicacion": "La Biblia dice que \"todas las décimas\" de la cosecha \"de Jehová son\". El diezmo es devolverle a Dios el 10% de lo que recibimos, reconociendo que todo viene de Él."
      },
      {
        "tipo": "texto",
        "pregunta": "¿De cuánto tenemos que dar el diezmo?",
        "versiculos": [
          {
            "ref": "Génesis 28:20-22",
            "texto": "E hizo Jacob voto, diciendo: Si fuere Dios conmigo, y me guardare en este viaje que voy, y me diere pan para comer y vestido para vestir, Y si tornare en paz á casa de mi padre, Jehová será mi Dios, Y esta piedra que he puesto por título, será casa de Dios: y de todo lo que me dieres, el diezmo lo he de apartar para ti."
          }
        ],
        "respuesta": "De todo lo que Dios nos da.",
        "explicacion": "Jacob prometió: \"de todo lo que me dieres, el diezmo lo he de apartar para ti\". El diezmo se da de todos los ingresos, como una respuesta de gratitud."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Para qué se emplea el diezmo?",
        "versiculos": [
          {
            "ref": "1 Corintios 9:13-14",
            "texto": "¿No sabéis que los que trabajan en el santuario, comen del santuario; y que los que sirven al altar, del altar participan? Así también ordenó el Señor á los que anuncian el evangelio, que vivan del evangelio."
          }
        ],
        "respuesta": "Para sostener la obra de predicar el evangelio.",
        "explicacion": "Pablo explica que \"ordenó el Señor á los que anuncian el evangelio, que vivan del evangelio\". El diezmo sostiene a los pastores y la misión de llevar el mensaje a más personas."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué maravillosa bendición promete Dios?",
        "versiculos": [
          {
            "ref": "Malaquías 3:10",
            "texto": "Traed todos los diezmos al alfolí, y haya alimento en mi casa; y probadme ahora en esto, dice Jehová de los ejércitos, si no os abriré las ventanas de los cielos, y vaciaré sobre vosotros bendición hasta que sobreabunde."
          }
        ],
        "respuesta": "Abrir las ventanas de los cielos y derramar bendición.",
        "explicacion": "Es el único lugar donde Dios dice \"probadme\". Promete que \"os abriré las ventanas de los cielos, y vaciaré sobre vosotros bendición hasta que sobreabunde\". Ser fiel es confiar en que Dios cumple."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué te ha confiado Dios (tiempo, talentos, recursos) que podrías usar para bendecir a otros?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Ser socio de Dios no es solo dar dinero: es poner todo lo que somos y tenemos a su servicio, con alegría."
      }
    ],
    "egw": [
      {
        "cita": "Cristo fué quien dió todas las indicaciones de la ley acerca de los diezmos y las ofrendas.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 362-363"
      },
      {
        "cita": "Nunca, ni por sus palabras ni por sus acciones, menoscabó Jesús la obligación del hombre de presentar dones y ofrendas a Dios.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 362-363"
      }
    ],
    "hacer": [
      "Ser un fiel administrador de los bienes de Dios (1 Pedro 4:10)",
      "Ser socio de Dios (Proverbios 11:24-25)",
      "Dar con alegría (2 Corintios 9:6-7)"
    ],
    "decision": "Quiero ser socio de Dios. Prometo dar con alegría lo que pertenece a Dios."
  },
  {
    "numero": 19,
    "titulo": "La vida cristiana",
    "disponible": true,
    "intro": "Aceptar a Jesús es el comienzo de una vida nueva. En esta lección vas a ver cómo crecer en ella: la oración, la Biblia, la adoración y la misión.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Qué cambio ocurre en la vida al aceptar a Jesús?",
        "versiculos": [
          {
            "ref": "2 Corintios 5:17",
            "texto": "De modo que si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron; he aquí todas son hechas nuevas."
          }
        ],
        "respuesta": "Nos volvemos una nueva criatura.",
        "explicacion": "Pablo dice que \"si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron\". No es solo mejorar un poco: Dios hace algo nuevo en nosotros."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué nueva experiencia maravillosa tendremos?",
        "versiculos": [
          {
            "ref": "1 Tesalonicenses 5:23",
            "texto": "Y el Dios de paz os santifique en todo; para que vuestro espíritu y alma y cuerpo sea guardado entero sin reprensión para la venida de nuestro Señor Jesucristo."
          }
        ],
        "respuesta": "La santificación de todo nuestro ser.",
        "explicacion": "Pablo ora para que Dios \"os santifique en todo\", es decir, en \"vuestro espíritu y alma y cuerpo\". Es un proceso de toda la vida en el que Dios nos va pareciendo más a Jesús."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es la actitud correcta ante las pruebas?",
        "versiculos": [
          {
            "ref": "1 Pedro 4:12-13",
            "texto": "Carísimos, no os maravilléis cuando sois examinados por fuego, lo cual se hace para vuestra prueba, como si alguna cosa peregrina os aconteciese; Antes bien gozaos en que sois participantes de las aflicciones de Cristo; para que también en la revelación de su gloria os gocéis en triunfo."
          }
        ],
        "respuesta": "No extrañarnos y mantener el gozo.",
        "explicacion": "Pedro dice: \"no os maravilléis cuando sois examinados por fuego\", y propone algo sorprendente: \"gozaos\". Las pruebas no significan que Dios nos abandonó; son parte del camino y nos acercan a Cristo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuál es el indispensable alimento espiritual diario?",
        "versiculos": [
          {
            "ref": "Deuteronomio 17:19",
            "texto": "Y lo tendrá consigo, y leerá en él todos los días de su vida, para que aprenda á temer á Jehová su Dios, para guardar todas las palabras de aquesta ley y estos estatutos, para ponerlos por obra:"
          }
        ],
        "respuesta": "La lectura diaria de la Palabra de Dios.",
        "explicacion": "Dios pedía que su Palabra se leyera \"todos los días de su vida\". Así como el cuerpo necesita alimento cada día, el alma necesita la Biblia cada día."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo establecemos comunión con Dios?",
        "versiculos": [
          {
            "ref": "1 Pedro 4:7",
            "texto": "Mas el fin de todas las cosas se acerca: sed pues templados, y velad en oración."
          }
        ],
        "respuesta": "Por medio de la oración.",
        "explicacion": "Pedro aconseja: \"sed pues templados, y velad en oración\". La oración mantiene viva nuestra relación con Dios, sobre todo cuando \"el fin de todas las cosas se acerca\"."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué día está dedicado a la adoración a Dios?",
        "versiculos": [
          {
            "ref": "Isaías 58:13-14",
            "texto": "Si retrajeres del sábado tu pie, de hacer tu voluntad en mi día santo, y al sábado llamares delicias, santo, glorioso de Jehová; y lo venerares, no haciendo tus caminos, ni buscando tu voluntad, ni hablando tus palabras: Entonces te deleitarás en Jehová; y yo te haré subir sobre las alturas de la tierra, y te daré á comer la heredad de Jacob tu padre: porque la boca de Jehová lo ha hablado."
          }
        ],
        "respuesta": "El sábado.",
        "explicacion": "Dios invita a llamar al sábado \"delicias, santo, glorioso de Jehová\", y promete: \"Entonces te deleitarás en Jehová\". Es el día dedicado especialmente a la adoración."
      },
      {
        "tipo": "texto",
        "pregunta": "¿En qué lugar se presta la adoración a Dios?",
        "versiculos": [
          {
            "ref": "Lucas 4:16",
            "texto": "Y vino á Nazaret, donde había sido criado; y entró, conforme á su costumbre, el día del sábado en la sinagoga, y se levantó á leer."
          }
        ],
        "respuesta": "En la iglesia, con los demás creyentes.",
        "explicacion": "Jesús iba a la sinagoga \"conforme á su costumbre, el día del sábado\". Adorar junto a otros fortalece la fe y nos hace parte de una familia."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué trascendental misión confió Dios a sus hijos?",
        "versiculos": [
          {
            "ref": "Mateo 24:14",
            "texto": "Y será predicado este evangelio del reino en todo el mundo, por testimonio á todos los Gentiles; y entonces vendrá el fin."
          },
          {
            "ref": "Mateo 28:19",
            "texto": "Por tanto, id, y doctrinad á todos los Gentiles, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo:"
          }
        ],
        "respuesta": "Predicar el evangelio a todo el mundo.",
        "explicacion": "Jesús dijo que \"será predicado este evangelio del reino en todo el mundo\" y nos envió: \"id, y doctrinad á todos los Gentiles\". Todo creyente es parte de esa misión."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué preparación esencial debemos poseer?",
        "versiculos": [
          {
            "ref": "1 Pedro 3:15",
            "texto": "Sino santificad al Señor Dios en vuestros corazones, y estad siempre aparejados para responder con mansedumbre y reverencia á cada uno que os demande razón de la esperanza que hay en vosotros:"
          }
        ],
        "respuesta": "Estar listos para explicar nuestra esperanza.",
        "explicacion": "Pedro pide estar \"siempre aparejados para responder con mansedumbre y reverencia\" a quien pregunte por nuestra fe. No hace falta saberlo todo: basta con conocer a Jesús y compartirlo con humildad."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quiénes son nuestros guías espirituales humanos?",
        "versiculos": [
          {
            "ref": "1 Tesalonicenses 5:12-13",
            "texto": "Y os rogamos, hermanos, que reconozcáis á los que trabajan entre vosotros, y os presiden en el Señor, y os amonestan: Y que los tengáis en mucha estima por amor de su obra. Tened paz los unos con los otros."
          }
        ],
        "respuesta": "Los pastores y líderes de la iglesia.",
        "explicacion": "Pablo pide reconocer \"á los que trabajan entre vosotros, y os presiden en el Señor\", y tenerlos \"en mucha estima por amor de su obra\". Dios usa a personas para guiarnos y acompañarnos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Quién es nuestro guía supremo?",
        "versiculos": [
          {
            "ref": "Colosenses 2:6-7",
            "texto": "Por tanto, de la manera que habéis recibido al Señor Jesucristo, andad en él: Arraigados y sobreedificados en él, y confirmados en la fe, así como habéis aprendido, creciendo en ella con hacimiento de gracias."
          }
        ],
        "respuesta": "Jesucristo.",
        "explicacion": "Pablo dice: \"de la manera que habéis recibido al Señor Jesucristo, andad en él\", estando \"Arraigados y sobreedificados en él\". Jesús es el guía que nunca falla."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué paso pequeño puedes dar esta semana para crecer en tu vida con Dios?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Puede ser leer un capítulo de la Biblia cada mañana, orar antes de dormir o invitar a alguien a la iglesia. Lo importante es empezar."
      }
    ],
    "egw": [
      {
        "cita": "El espíritu de Cristo en el corazón es como un manantial en un desierto, que se derrama para refrescarlo todo, y despertar en los que ya están por perecer ansias de beber del agua de la vida.",
        "obra": "El camino a Cristo",
        "ref": "CC 77-78"
      },
      {
        "cita": "Como la rama depende del tronco principal para su crecimiento y fructificación, así también vosotros necesitáis el auxilio de Cristo para poder vivir una vida santa.",
        "obra": "El camino a Cristo",
        "ref": "CC 68-69"
      }
    ],
    "hacer": [
      "Vivir una nueva vida en Cristo (2 Corintios 5:17)",
      "Estudiar la Biblia y orar cada día (1 Pedro 4:7)",
      "Compartir el evangelio (Mateo 28:19)"
    ],
    "decision": "Con la ayuda de Dios y siguiendo a Jesús, procuraré vivir como un cristiano cabal."
  },
  {
    "numero": 20,
    "titulo": "Dios nos llama",
    "disponible": true,
    "intro": "Has recorrido toda la serie. Ahora Jesús te hace una invitación personal. En esta última lección vas a ver cómo llama Dios y cómo responder.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Qué paso es indispensable para la salvación?",
        "versiculos": [
          {
            "ref": "Marcos 16:16",
            "texto": "El que creyere y fuere bautizado, será salvo; mas el que no creyere, será condenado."
          }
        ],
        "respuesta": "Creer y ser bautizado.",
        "explicacion": "Jesús lo dijo con claridad: \"El que creyere y fuere bautizado, será salvo\". Creer es aceptar a Jesús en el corazón; bautizarse es decirlo públicamente."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué llamado dirigió Jesús a Leví?",
        "versiculos": [
          {
            "ref": "Lucas 5:27",
            "texto": "Y después de estas cosas salió, y vió á un publicano llamado Leví, sentado al banco de los públicos tributos, y le dijo: Sígueme."
          }
        ],
        "respuesta": "Sígueme.",
        "explicacion": "Leví era un cobrador de impuestos, alguien a quien la gente despreciaba. Jesús lo vio y le dijo una sola palabra: \"Sígueme\". Jesús no espera a que seamos perfectos para llamarnos."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cómo respondió Leví?",
        "versiculos": [
          {
            "ref": "Lucas 5:28",
            "texto": "Y dejadas todas las cosas, levantándose, le siguió."
          }
        ],
        "respuesta": "Lo dejó todo y lo siguió.",
        "explicacion": "La respuesta de Leví fue inmediata: \"dejadas todas las cosas, levantándose, le siguió\". No pidió tiempo ni puso condiciones. Ese fue el inicio de una vida nueva: Leví llegó a ser Mateo, el que escribió uno de los evangelios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué otro tierno llamado hace Jesús?",
        "versiculos": [
          {
            "ref": "Apocalipsis 3:20",
            "texto": "He aquí, yo estoy á la puerta y llamo: si alguno oyere mi voz y abriere la puerta, entraré á él, y cenaré con él, y él conmigo."
          }
        ],
        "respuesta": "Él toca a la puerta de nuestro corazón.",
        "explicacion": "Jesús dice: \"yo estoy á la puerta y llamo: si alguno oyere mi voz y abriere la puerta, entraré á él\". Jesús no fuerza la puerta: espera con paciencia a que le abras."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué decisión debemos tomar ahora?",
        "versiculos": [
          {
            "ref": "Hechos 22:16",
            "texto": "Ahora pues, ¿por qué te detienes? Levántate, y bautízate, y lava tus pecados, invocando su nombre."
          }
        ],
        "respuesta": "Levantarnos y bautizarnos sin demora.",
        "explicacion": "Ananías le preguntó a Pablo: \"¿por qué te detienes? Levántate, y bautízate, y lava tus pecados\". Cuando entendemos el llamado de Dios, no hay razón para esperar."
      },
      {
        "tipo": "reflexion",
        "pregunta": "Después de estas 20 lecciones, ¿qué te está diciendo Dios?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Esta decisión es entre tú y Dios. Si quieres dar el siguiente paso, prepararte para el bautismo o simplemente platicar tus dudas, alguien de nuestro equipo puede acompañarte."
      }
    ],
    "egw": [
      {
        "cita": "Este es un asunto que debe decidirse entre Dios y vuestra alma, y es una decisión para la eternidad.",
        "obra": "El camino a Cristo",
        "ref": "CC 34-35"
      },
      {
        "cita": "Jamás enunciaron los labios humanos invitaciones más tiernas que las dirigidas por El al extraviado.",
        "obra": "El camino a Cristo",
        "ref": "CC 35"
      }
    ],
    "hacer": [
      "No postergar la decisión por el Señor (Hechos 24:25)",
      "Junto con la familia decidirse por Dios (Josué 24:15)",
      "Hacer la decisión ahora mismo (Hebreos 3:15)",
      "Pedir el santo bautismo (Hechos 8:36)",
      "Confiar plenamente en Jesús (Filipenses 4:13)"
    ],
    "decision": "Creo que el Señor me llama para unirme con su Iglesia. Gozoso respondo a su llamamiento."
  }
];
