import type { ClassProfile } from "../types";

export const classProfiles: ClassProfile[] = [
 {
  key: "sombra-estratega",
  name: "Sombra Estratega",
  tagline: "Pensás dos jugadas adelante y casi nadie te ve venir.",
  description:
    "Te movés con discreción, calculás riesgos y preferís ganar sin hacer ruido. Sos paciente, inteligente y muy bueno leyendo intenciones.",
  color: "#2b2d42",
  imagePath: "/images/classes/sombra-estratega.png",
  weights: { solo: 2, night: 2, calm: 2, land: 1 },
  animals: [
    {
      key: "serpiente",
      name: "Serpiente",
      blurb: "Precisión, silencio y timing quirúrgico.",
      emoji: "🐍",
      imagePath: "/images/animals/serpiente.png",
      weights: { calm: 2, solo: 2, night: 1 },
    },
    {
      key: "gato-negro",
      name: "Gato Negro",
      blurb: "Independencia total y reflejos mentales rápidos.",
      emoji: "🐈‍⬛",
      imagePath: "/images/animals/gato-negro.png",
      weights: { solo: 2, night: 2, calm: 1 },
    },
  ],
},
{
  key: "corazon-salvaje",
  name: "Corazón Salvaje",
  tagline: "Intenso, frontal y con fuego adentro.",
  description:
    "No te sirve lo tibio. Sos de decisión rápida, energía alta y presencia fuerte. Cuando te enfocás, arrasás.",
  color: "#b01c2e",
  imagePath: "/images/classes/corazon-salvaje.png",
  weights: { aggressive: 3, day: 1, land: 1, pack: 1 },
  animals: [
    {
      key: "tigre",
      name: "Tigre",
      blurb: "Poder puro y control cuando importa.",
      emoji: "🐯",
      imagePath: "/images/animals/tigre.png",
      weights: { aggressive: 3, solo: 1, land: 1 },
    },
    {
      key: "puma",
      name: "Puma",
      blurb: "Explosión rápida y dominio del terreno.",
      emoji: "🐆",
      imagePath: "/images/animals/puma.png",
      weights: { aggressive: 2, land: 2, calm: 1 },
    },
  ],
},
{
  key: "mente-alfa",
  name: "Mente Alfa",
  tagline: "Liderazgo frío: ordenás el caos y marcás dirección.",
  description:
    "Te nace coordinar. Sos directo, estratégico y bueno organizando personas y recursos. La presión te mejora.",
  color: "#374151",
  imagePath: "/images/classes/mente-alfa.png",
  weights: { pack: 3, calm: 2, land: 1, day: 1 },
  animals: [
    {
      key: "leon",
      name: "León",
      blurb: "Autoridad natural y presencia.",
      emoji: "🦁",
      imagePath: "/images/animals/leon.png",
      weights: { pack: 2, aggressive: 1, day: 1 },
    },
    {
      key: "elefante",
      name: "Elefante",
      blurb: "Memoria, sostén del grupo y fuerza estable.",
      emoji: "🐘",
      imagePath: "/images/animals/elefante.png",
      weights: { pack: 3, calm: 2, land: 2 },
    },
    {
      key: "perro",
      name: "Perro",
      blurb: "Lealtad total, energía social y liderazgo cercano.",
      emoji: "🐕",
      imagePath: "/images/animals/perro.png",
      weights: { pack: 3, day: 2, calm: 1, land: 1 },
    },
  ],
},
{
  key: "guardian-del-bosque",
  name: "Guardián del Bosque",
  tagline: "Protegés lo tuyo y elegís bien tus batallas.",
  description:
    "Sos territorial en el buen sentido: cuidás tu energía y tu gente. Tenés un instinto de protección fuerte y firmeza emocional.",
  color: "#1f6f3a",
  imagePath: "/images/classes/guardian-del-bosque.png",
  weights: { land: 2, calm: 2, pack: 2, night: 1 },
  animals: [
    {
      key: "ciervo",
      name: "Ciervo",
      blurb: "Sensibilidad alerta y elegancia defensiva.",
      emoji: "🦌",
      imagePath: "/images/animals/ciervo.png",
      weights: { calm: 2, land: 1, day: 1 },
    },
    {
      key: "lince-rojo",
      name: "Lince Rojo",
      blurb: "Protector silencioso con mirada filosa.",
      emoji: "🐈",
      imagePath: "/images/animals/lince-rojo.png",
      weights: { night: 2, solo: 1, calm: 1, land: 1 },
    },
    {
      key: "lobo",
      name: "Lobo",
      blurb: "Protección de manada, estrategia grupal y firmeza.",
      emoji: "🐺",
      imagePath: "/images/animals/lobo.png",
      weights: { pack: 3, land: 2, calm: 1, night: 1 },
    },
  ],
},
{
  key: "espiritu-del-mar",
  name: "Espíritu del Mar",
  tagline: "Emoción profunda, intuición alta, mente flexible.",
  description:
    "Sentís mucho, pero no te hundís: usás esa sensibilidad como radar. Leés el ambiente, te adaptás y encontrás el camino.",
  color: "#0a4c6a",
  imagePath: "/images/classes/espiritu-del-mar.png",
  weights: { water: 3, calm: 2, solo: 1, night: 1 },
  animals: [
    {
      key: "orca",
      name: "Orca",
      blurb: "Inteligencia social y control del entorno.",
      emoji: "🐋",
      imagePath: "/images/animals/orca.png",
      weights: { water: 3, pack: 2, calm: 1 },
    },
    {
      key: "tiburon",
      name: "Tiburón",
      blurb: "Enfoque brutal: detectás oportunidades y vas.",
      emoji: "🦈",
      imagePath: "/images/animals/tiburon.png",
      weights: { water: 3, aggressive: 2, solo: 1 },
    },
  ],
},
{
  key: "chispa-traviesa",
  name: "Chispa Traviesa",
  tagline: "Carisma, humor y caos controlado.",
  description:
    "Te gusta experimentar, romper rutinas y hacer que las cosas pasen. Sos social cuando querés, pero también muy libre.",
  color: "#f59e0b",
  imagePath: "/images/classes/chispa-traviesa.png",
  weights: { day: 2, pack: 1, calm: 1, solo: 1, land: 1 },
  animals: [
    {
      key: "mapache",
      name: "Mapache",
      blurb: "Creatividad pícaro-práctica para resolver todo.",
      emoji: "🦝",
      imagePath: "/images/animals/mapache.png",
      weights: { day: 2, solo: 1, calm: 1 },
    },
    {
      key: "mono",
      name: "Mono",
      blurb: "Energía social y curiosidad infinita.",
      emoji: "🐒",
      imagePath: "/images/animals/mono.png",
      weights: { pack: 2, day: 2, aggressive: 1 },
    },
  ],
},
];

export const classMap = new Map(classProfiles.map((entry) => [entry.key, entry]));
