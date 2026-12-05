// src/app/data/feDeJesus.ts
// Lecciones interactivas basadas en la estructura y los temas de la serie "La Fe de Jesús".
// Preguntas y explicaciones redactadas para Selá. Versículos: Reina-Valera 1909 (dominio público),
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
    "disponible": false
  },
  {
    "numero": 2,
    "titulo": "La Santa Biblia",
    "disponible": true,
    "intro": "La Biblia no es solo un libro antiguo: es la manera en que Dios decidió hablarnos. En esta lección vas a descubrir quién la inspiró, para qué sirve y qué promete a quien la lee.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Quién inspiró la Biblia y cómo llegó a escribirse?",
        "versiculos": [
          {
            "ref": "2 Timoteo 3:16",
            "texto": "Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia,"
          },
          {
            "ref": "2 Pedro 1:21",
            "texto": "Porque la profecía no fué en los tiempos pasados traída por voluntad humana, sino los santos hombres de Dios hablaron siendo inspirados del Espíritu Santo."
          }
        ],
        "respuesta": "Dios la inspiró. Hombres guiados por el Espíritu Santo la escribieron.",
        "explicacion": "Pablo dice que toda la Escritura es \"inspirada divinamente\", que en el original griego significa literalmente respirada por Dios. Pedro explica cómo pasó: no fue idea de los profetas, sino que hablaron \"siendo inspirados del Espíritu Santo\". Por eso, aunque la escribieron unos 40 autores durante más de mil años, tiene un solo mensaje: el de Dios."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Para qué sirve la Escritura en nuestra vida?",
        "versiculos": [
          {
            "ref": "2 Timoteo 3:16-17",
            "texto": "Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia, Para que el hombre de Dios sea perfecto, enteramente instruído para toda buena obra."
          }
        ],
        "respuesta": "Para enseñar, corregir, guiar y formarnos para hacer el bien.",
        "explicacion": "La Biblia no se escribió solo para informarnos, sino para transformarnos. Enseña lo que necesitamos saber, nos señala lo que está mal, nos corrige con amor y nos prepara \"para toda buena obra\". Es un manual para vivir, no solo para conocer."
      },
      {
        "tipo": "texto",
        "pregunta": "¿A qué compara el salmista la Palabra de Dios?",
        "versiculos": [
          {
            "ref": "Salmos 119:105",
            "texto": "NUN. Lámpara es á mis pies tu palabra, y lumbrera á mi camino."
          }
        ],
        "respuesta": "A una lámpara y una lumbrera, una luz que guía.",
        "explicacion": "En tiempos bíblicos se caminaba de noche con una lámpara de aceite que alumbraba solo unos pasos. Así funciona la Palabra: ilumina el paso de hoy (\"á mis pies\") y también el rumbo de tu vida (\"á mi camino\"). No siempre muestra todo el futuro, pero siempre da luz suficiente para el siguiente paso."
      },
      {
        "tipo": "texto",
        "pregunta": "¿De quién da testimonio principalmente la Biblia?",
        "versiculos": [
          {
            "ref": "Juan 5:39",
            "texto": "Escudriñad las Escrituras, porque á vosotros os parece que en ellas tenéis la vida eterna; y ellas son las que dan testimonio de mí."
          }
        ],
        "respuesta": "De Jesús.",
        "explicacion": "Jesús les dijo a los maestros religiosos que las Escrituras \"dan testimonio de mí\". Toda la Biblia, desde Génesis hasta Apocalipsis, apunta a Él: las promesas, los sacrificios y las profecías. Leer la Biblia es, al final, conocer a Jesús."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué pasa con la Palabra de Dios con el paso del tiempo?",
        "versiculos": [
          {
            "ref": "Isaías 40:8",
            "texto": "Sécase la hierba, cáese la flor: mas la palabra del Dios nuestro permanece para siempre."
          }
        ],
        "respuesta": "Permanece para siempre.",
        "explicacion": "Isaías compara la vida humana con la hierba y las flores, que se secan. En cambio, \"la palabra del Dios nuestro permanece para siempre\". Imperios, ideas y modas han pasado, y la Biblia sigue siendo el libro más leído y traducido del mundo."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué promete Jesús a quien oye la Palabra y la vive?",
        "versiculos": [
          {
            "ref": "Lucas 11:28",
            "texto": "Y él dijo: Antes bienaventurados los que oyen la palabra de Dios, y la guardan."
          }
        ],
        "respuesta": "Que será bienaventurado, es decir, feliz y bendecido.",
        "explicacion": "Jesús no dice que es feliz el que solo escucha, sino el que oye y además guarda la Palabra. La bendición viene cuando lo que leemos se vuelve parte de cómo vivimos."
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
        "cita": "No debemos conformarnos con el testimonio de hombre alguno en cuanto a lo que enseñan las Santas Escrituras, sino que debemos estudiar las palabras de Dios por nosotros mismos.",
        "obra": "El camino a Cristo",
        "ref": "CC 89-90"
      }
    ],
    "hacer": [
      "Leer la Biblia cada día, aunque sean unos minutos.",
      "Orar antes de leer, pidiendo que Dios me hable.",
      "Poner en práctica lo que aprendo."
    ],
    "decision": "Creo que la Biblia es la Palabra de Dios y deseo estudiarla para conocer a Jesús."
  },
  {
    "numero": 3,
    "titulo": "La oración y la fe",
    "disponible": false
  },
  {
    "numero": 4,
    "titulo": "La segunda venida de Jesús",
    "disponible": false
  },
  {
    "numero": 5,
    "titulo": "Las señales de la segunda venida",
    "disponible": false
  },
  {
    "numero": 6,
    "titulo": "El origen del pecado",
    "disponible": false
  },
  {
    "numero": 7,
    "titulo": "La salvación",
    "disponible": false
  },
  {
    "numero": 8,
    "titulo": "El perdón de los pecados",
    "disponible": false
  },
  {
    "numero": 9,
    "titulo": "El juicio",
    "disponible": false
  },
  {
    "numero": 10,
    "titulo": "La santa ley de Dios",
    "disponible": false
  },
  {
    "numero": 11,
    "titulo": "El día de descanso",
    "disponible": true,
    "intro": "Desde el principio, Dios apartó un día para descansar y estar con nosotros. En esta lección vas a ver cuál es ese día, por qué lo bendijo y qué significa hoy.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Qué hizo Dios en el séptimo día de la creación?",
        "versiculos": [
          {
            "ref": "Génesis 2:2-3",
            "texto": "Y acabó Dios en el día séptimo su obra que hizo, y reposó el día séptimo de toda su obra que había hecho. Y bendijo Dios al día séptimo, y santificólo, porque en él reposó de toda su obra que había Dios criado y hecho."
          }
        ],
        "respuesta": "Reposó, lo bendijo y lo santificó.",
        "explicacion": "Dios no descansó porque estuviera cansado, sino para darnos un ejemplo. Hizo tres cosas con el séptimo día: reposó en él, lo bendijo y lo santificó, es decir, lo apartó para un uso especial. Esto pasó en la creación, mucho antes de que existiera el pueblo judío: el sábado es un regalo para toda la humanidad."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué pide el cuarto mandamiento?",
        "versiculos": [
          {
            "ref": "Éxodo 20:8-11",
            "texto": "Acordarte has del día del reposo, para santificarlo: Seis días trabajarás, y harás toda tu obra; Mas el séptimo día será reposo para Jehová tu Dios: no hagas en él obra alguna, tú, ni tu hijo, ni tu hija, ni tu siervo, ni tu criada ni tu bestia, ni tu extranjero que está dentro de tus puertas: Porque en seis días hizo Jehová los cielos y la tierra, la mar y todas las cosas que en ellos hay, y reposó en el séptimo día: por tanto Jehová bendijo el día del reposo y lo santificó."
          }
        ],
        "respuesta": "Acordarnos del sábado para santificarlo: trabajar seis días y descansar el séptimo.",
        "explicacion": "El mandamiento empieza con \"Acordarte has\", como algo que ya existía y no se debía olvidar. Pide trabajar seis días y reposar el séptimo, e incluye a la familia, a los trabajadores y hasta a los animales. Y da la razón: \"en seis días hizo Jehová los cielos y la tierra\". El sábado nos recuerda que Dios es nuestro Creador."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué es el sábado entre Dios y su pueblo?",
        "versiculos": [
          {
            "ref": "Ezequiel 20:12",
            "texto": "Y díles también mis sábados, que fuesen por señal entre mí y ellos, para que supiesen que yo soy Jehová que los santifico."
          }
        ],
        "respuesta": "Una señal de que Él es quien nos santifica.",
        "explicacion": "Una señal identifica a quién pertenece algo. Dios dice que sus sábados son una señal \"para que supiesen que yo soy Jehová que los santifico\". Guardar el sábado no nos hace santos por mérito propio: es reconocer que es Dios quien nos transforma."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué costumbre tenía Jesús en el día sábado?",
        "versiculos": [
          {
            "ref": "Lucas 4:16",
            "texto": "Y vino á Nazaret, donde había sido criado; y entró, conforme á su costumbre, el día del sábado en la sinagoga, y se levantó á leer."
          }
        ],
        "respuesta": "Ir a la sinagoga a adorar, como era su costumbre.",
        "explicacion": "Lucas dice que Jesús entró en la sinagoga el sábado \"conforme á su costumbre\". No fue algo ocasional: era su forma de vivir. Jesús guardó el sábado, y lo hizo un día de adoración, de enseñanza y de sanar a las personas."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Para quién fue hecho el sábado?",
        "versiculos": [
          {
            "ref": "Marcos 2:27",
            "texto": "También les dijo: El sábado por causa del hombre es hecho; no el hombre por causa del sábado."
          }
        ],
        "respuesta": "Para el hombre, es decir, para el bien de todas las personas.",
        "explicacion": "Jesús corrigió a quienes habían convertido el sábado en una lista pesada de reglas. Dijo: \"El sábado por causa del hombre es hecho\": es un regalo para nuestro descanso y bienestar, no una carga."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Se seguirá guardando el sábado en la tierra nueva?",
        "versiculos": [
          {
            "ref": "Isaías 66:22-23",
            "texto": "Porque como los cielos nuevos y la nueva tierra, que yo hago, permanecen delante de mí, dice Jehová, así permanecerá vuestra simiente y vuestro nombre. Y será que de mes en mes, y de sábado en sábado, vendrá toda carne á adorar delante de mí, dijo Jehová."
          }
        ],
        "respuesta": "Sí, todos vendrán a adorar a Dios de sábado en sábado.",
        "explicacion": "Isaías describe los cielos nuevos y la tierra nueva, y dice que \"de sábado en sábado\" vendrá toda carne a adorar a Dios. El sábado empezó en el Edén y seguirá en la eternidad: es un día que une la creación con la restauración final."
      },
      {
        "tipo": "reflexion",
        "pregunta": "¿Qué cambiaría en tu semana si apartaras un día completo para descansar con Dios y con tu familia?",
        "versiculos": [],
        "respuesta": "",
        "explicacion": "No hay una respuesta correcta. Muchas personas descubren que el sábado se vuelve el mejor día de la semana: un espacio sin prisas para Dios, la familia y el descanso. Puedes empezar preparando todo desde el viernes para recibirlo con calma."
      }
    ],
    "egw": [
      {
        "cita": "El sábado fué incorporado en la ley dada desde el Sinaí; pero no fué entonces cuando se dió a conocer por primera vez como día de reposo.",
        "obra": "El Deseado de todas las gentes",
        "ref": "DTG 249-250"
      },
      {
        "cita": "Dios requiere que hoy su santo día se observe tan sagradamente como en el tiempo de Israel.",
        "obra": "Patriarcas y profetas",
        "ref": "PP 302-303"
      }
    ],
    "hacer": [
      "Acordarme del sábado desde el inicio de la semana.",
      "Preparar el viernes lo necesario para descansar.",
      "Dedicar el sábado a Dios, a la familia y a hacer el bien."
    ],
    "decision": "Creo que el sábado es el día que Dios bendijo y deseo guardarlo como señal de que Él es mi Creador."
  },
  {
    "numero": 12,
    "titulo": "Cómo guardar el sábado",
    "disponible": false
  },
  {
    "numero": 13,
    "titulo": "La muerte",
    "disponible": true,
    "intro": "La muerte es una de las preguntas más profundas que tenemos. En esta lección vas a ver qué enseña la Biblia sobre lo que pasa al morir y cuál es la esperanza que Dios nos da.",
    "preguntas": [
      {
        "tipo": "texto",
        "pregunta": "¿Cómo formó Dios al ser humano?",
        "versiculos": [
          {
            "ref": "Génesis 2:7",
            "texto": "Formó, pues, Jehová Dios al hombre del polvo de la tierra, y alentó en su nariz soplo de vida; y fué el hombre en alma viviente."
          }
        ],
        "respuesta": "Del polvo de la tierra y con el soplo de vida que Él le dio.",
        "explicacion": "Dios formó el cuerpo del polvo y le sopló \"soplo de vida\", y entonces \"fué el hombre en alma viviente\". Fíjate: el ser humano no tiene un alma separada, sino que es un alma viviente, una persona completa. Polvo más aliento de Dios es igual a una persona viva."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué pasa con la persona cuando muere?",
        "versiculos": [
          {
            "ref": "Eclesiastés 12:7",
            "texto": "Y el polvo se torne á la tierra, como era, y el espíritu se vuelva á Dios que lo dió."
          }
        ],
        "respuesta": "El cuerpo vuelve al polvo y el aliento de vida vuelve a Dios.",
        "explicacion": "Es el proceso de Génesis 2:7 al revés: el polvo vuelve a la tierra y \"el espíritu\" vuelve a Dios. En la Biblia esta palabra significa aliento de vida, no una persona consciente que sigue existiendo. Al morir, la persona deja de vivir hasta que Dios la vuelva a llamar."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Saben algo los muertos?",
        "versiculos": [
          {
            "ref": "Eclesiastés 9:5-6",
            "texto": "Porque los que viven saben que han de morir: mas los muertos nada saben, ni tienen más paga; porque su memoria es puesta en olvido. También su amor, y su odio y su envidia, feneció ya: ni tiene ya más parte en el siglo, en todo lo que se hace debajo del sol."
          }
        ],
        "respuesta": "No, los muertos nada saben.",
        "explicacion": "El texto es muy directo: \"los muertos nada saben\". No sienten, no sufren y no observan lo que pasa en la tierra. Por eso los seres queridos que han muerto no están sufriendo ni preocupados por nosotros: están descansando."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Con qué comparó Jesús la muerte?",
        "versiculos": [
          {
            "ref": "Juan 11:11-14",
            "texto": "Dicho esto, díceles después: Lázaro nuestro amigo duerme; mas voy á despertarle del sueño. Dijeron entonces sus discípulos: Señor, si duerme, salvo estará. Mas esto decía Jesús de la muerte de él: y ellos pensaron que hablaba del reposar del sueño. Entonces, pues, Jesús les dijo claramente: Lázaro es muerto;"
          }
        ],
        "respuesta": "Con un sueño.",
        "explicacion": "Cuando murió su amigo Lázaro, Jesús dijo: \"Lázaro nuestro amigo duerme\". Los discípulos no entendieron, y Jesús les aclaró que había muerto. Para Jesús la muerte es como un sueño profundo del que Él puede despertarnos, y eso fue lo que hizo con Lázaro."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Cuándo resucitarán los que murieron confiando en Cristo?",
        "versiculos": [
          {
            "ref": "1 Tesalonicenses 4:16-17",
            "texto": "Porque el mismo Señor con aclamación, con voz de arcángel, y con trompeta de Dios, descenderá del cielo; y los muertos en Cristo resucitarán primero: Luego nosotros, los que vivimos, los que quedamos, juntamente con ellos seremos arrebatados en las nubes á recibir al Señor en el aire, y así estaremos siempre con el Señor."
          }
        ],
        "respuesta": "Cuando Jesús regrese en su segunda venida.",
        "explicacion": "Pablo explica que cuando el Señor descienda del cielo \"los muertos en Cristo resucitarán primero\", y junto con los que estén vivos serán llevados a encontrarse con Él. La esperanza cristiana no es ir al cielo al morir, sino la resurrección cuando Jesús vuelva."
      },
      {
        "tipo": "texto",
        "pregunta": "¿Qué promete Dios sobre la muerte al final de la historia?",
        "versiculos": [
          {
            "ref": "Apocalipsis 21:4",
            "texto": "Y limpiará Dios toda lágrima de los ojos de ellos; y la muerte no será más; y no habrá más llanto, ni clamor, ni dolor: porque las primeras cosas son pasadas."
          }
        ],
        "respuesta": "Que ya no habrá muerte, ni llanto, ni dolor.",
        "explicacion": "En la tierra nueva \"limpiará Dios toda lágrima\" y \"la muerte no será más\". La muerte es un enemigo, pero no tiene la última palabra: Dios la va a eliminar para siempre."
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
        "cita": "Salomón piensa que los muertos están dormidos y no sienten absolutamente nada.",
        "obra": "El conflicto de los siglos",
        "ref": "CS 605"
      }
    ],
    "hacer": [
      "Confiar en la promesa de la resurrección.",
      "Consolar a otros con la esperanza bíblica.",
      "Prepararme para el regreso de Jesús."
    ],
    "decision": "Creo que la muerte es un sueño y que Jesús resucitará a los que confían en Él cuando regrese."
  },
  {
    "numero": 14,
    "titulo": "La iglesia",
    "disponible": false
  },
  {
    "numero": 15,
    "titulo": "El don de profecía",
    "disponible": false
  },
  {
    "numero": 16,
    "titulo": "Las normas cristianas",
    "disponible": false
  },
  {
    "numero": 17,
    "titulo": "El bautismo",
    "disponible": false
  },
  {
    "numero": 18,
    "titulo": "El plan de Dios para el sostén de la iglesia",
    "disponible": false
  },
  {
    "numero": 19,
    "titulo": "La vida cristiana",
    "disponible": false
  },
  {
    "numero": 20,
    "titulo": "Dios nos llama",
    "disponible": false
  }
];
