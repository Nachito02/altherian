import type { Question } from "../types";

export const questions: Question[] = [
  {
    id: "q1",
    prompt: "Entrás a un grupo nuevo. ¿Cuál es tu primer movimiento?",
    options: [
      { label: "Escaneo todo en silencio antes de hablar.", scores: { solo: 2, calm: 2, night: 1 } },
      { label: "Rompo el hielo con energía y humor.", scores: { day: 2, pack: 1, calm: 1 } },
      { label: "Tomo control rápido y organizo a todos.", scores: { pack: 2, aggressive: 1, day: 1 } },
      { label: "Me pego al terreno: observo quién necesita protección.", scores: { land: 1, pack: 1, calm: 1 } },
    ],
  },
  {
    id: "q2",
    prompt: "¿Cuándo sentís que aparece tu versión más afilada?",
    options: [
      { label: "Noche cerrada, con todo en calma.", scores: { night: 3, solo: 1 } },
      { label: "Con luz de día y ritmo alto.", scores: { day: 3 } },
      { label: "En transiciones: amanecer/atardecer.", scores: { day: 1, night: 1, calm: 1 } },
      { label: "No importa la hora; importan las señales del entorno.", scores: { calm: 1, water: 1, solo: 1 } },
    ],
  },
  {
    id: "q3",
    prompt: "Aparece un obstáculo inesperado. ¿Qué hacés?",
    options: [
      { label: "Ajusto la ruta con cabeza fría.", scores: { calm: 2, solo: 1 } },
      { label: "Voy de frente y lo rompo en el acto.", scores: { aggressive: 3 } },
      { label: "Coordino al equipo para resolver en bloque.", scores: { pack: 2, calm: 1 } },
      { label: "Busco fluir y doblar el problema, no chocarlo.", scores: { water: 2, calm: 1 } },
    ],
  },
  {
    id: "q4",
    prompt: "¿Qué escenario te recarga más?",
    options: [
      { label: "Bosque/territorio natural y estable.", scores: { land: 3, calm: 1 } },
      { label: "Mar, río o costa con movimiento.", scores: { water: 3 } },
      { label: "Ciudad nocturna con foco total.", scores: { night: 2, solo: 1 } },
      { label: "Plaza/lugar social a plena luz.", scores: { day: 2, pack: 1 } },
    ],
  },
  {
    id: "q5",
    prompt: "En conflicto, tu reflejo principal es...",
    options: [
      { label: "Mediar para proteger vínculos.", scores: { calm: 2, pack: 1 } },
      { label: "Confrontar sin rodeos.", scores: { aggressive: 2, day: 1 } },
      { label: "Retirarme y atacar con estrategia después.", scores: { solo: 2, night: 1, calm: 1 } },
      { label: "Pararme delante de los míos.", scores: { pack: 2, land: 1, calm: 1 } },
    ],
  },
  {
    id: "q6",
    prompt: "¿Cómo avanzás mejor en un objetivo largo?",
    options: [
      { label: "Plan firme y pasos sostenidos.", scores: { land: 2, calm: 1 } },
      { label: "Improvisación inteligente sobre la marcha.", scores: { water: 1, day: 1, solo: 1 } },
      { label: "Roles claros y liderazgo activo.", scores: { pack: 2, day: 1 } },
      { label: "Trabajo en silencio con precisión quirúrgica.", scores: { solo: 2, calm: 1, night: 1 } },
    ],
  },
  {
    id: "q7",
    prompt: "¿Qué valor te define más?",
    options: [
      { label: "Lealtad a mi gente.", scores: { pack: 2, calm: 1 } },
      { label: "Libertad para moverme como quiero.", scores: { solo: 2, day: 1 } },
      { label: "Fuerza y resistencia.", scores: { land: 2, aggressive: 1 } },
      { label: "Intuición profunda.", scores: { water: 2, night: 1, calm: 1 } },
    ],
  },
  {
    id: "q8",
    prompt: "Si te toca liderar, ¿cómo lo hacés?",
    options: [
      { label: "Dirección clara, decisiones frías.", scores: { pack: 2, calm: 2, day: 1 } },
      { label: "Empujo fuerte y acelero al máximo.", scores: { aggressive: 2, day: 1 } },
      { label: "Guío desde la sombra.", scores: { solo: 2, calm: 1, night: 1 } },
      { label: "Lidero jugando, creando ambiente.", scores: { day: 2, pack: 1, solo: 1 } },
    ],
  },
  {
    id: "q9",
    prompt: "Tu energía social base suele ser...",
    options: [
      { label: "Alta, expresiva y grupal.", scores: { pack: 2, day: 2 } },
      { label: "Selectiva, profunda y reservada.", scores: { solo: 2, calm: 1, night: 1 } },
      { label: "Fluctuante: leo el ambiente y me adapto.", scores: { water: 2, calm: 1 } },
      { label: "Intensa cuando hay que imponer presencia.", scores: { aggressive: 2, solo: 1 } },
    ],
  },
  {
    id: "q10",
    prompt: "¿Dónde resolvés mejor bajo presión?",
    options: [
      { label: "En territorio conocido y estable.", scores: { land: 2, calm: 1 } },
      { label: "En escenarios cambiantes.", scores: { water: 2, solo: 1 } },
      { label: "Donde hay competencia directa.", scores: { aggressive: 2, day: 1 } },
      { label: "En calma total y foco individual.", scores: { calm: 2, solo: 1, night: 1 } },
    ],
  },
  {
    id: "q11",
    prompt: "Tu descanso ideal es...",
    options: [
      { label: "Silencio absoluto e introspección.", scores: { solo: 2, calm: 1 } },
      { label: "Movimiento al sol con gente.", scores: { day: 2, pack: 1 } },
      { label: "Contacto con agua y flujo.", scores: { water: 2, calm: 1 } },
      { label: "Rutina nocturna de baja exposición.", scores: { night: 2, solo: 1 } },
    ],
  },
  {
    id: "q12",
    prompt: "¿Qué frase te representa más?",
    options: [
      { label: "Nadie se queda atrás.", scores: { pack: 3, calm: 1 } },
      { label: "Veo primero, actúo después.", scores: { solo: 2, calm: 2, night: 1 } },
      { label: "Voy al frente y cierro el tema.", scores: { aggressive: 3 } },
      { label: "Me adapto y encuentro salida.", scores: { water: 2, calm: 1 } },
    ],
  },
  {
    id: "q13",
    prompt: "Si te dan un territorio nuevo, ¿qué hacés primero?",
    options: [
      { label: "Marco límites y puntos seguros.", scores: { land: 2, pack: 1, calm: 1 } },
      { label: "Busco rutas ocultas y ángulos ciegos.", scores: { solo: 2, night: 1, calm: 1 } },
      { label: "Identifico dónde está la oportunidad más grande.", scores: { aggressive: 2, day: 1 } },
      { label: "Siento el ritmo del lugar antes de decidir.", scores: { water: 2, calm: 1 } },
    ],
  },
  {
    id: "q14",
    prompt: "¿Qué rol tomás cuando el grupo se desordena?",
    options: [
      { label: "Ordeno el caos y reparto tareas.", scores: { pack: 3, calm: 2 } },
      { label: "Activo energía, subo ánimo y hago mover al grupo.", scores: { day: 2, pack: 1 } },
      { label: "Corto la discusión con una acción fuerte.", scores: { aggressive: 2, land: 1 } },
      { label: "Detecto patrones desde afuera y doy la jugada clave.", scores: { solo: 2, calm: 1, night: 1 } },
    ],
  },
  {
    id: "q15",
    prompt: "¿Qué te representa más en relaciones cercanas?",
    options: [
      { label: "Protección firme y presencia constante.", scores: { pack: 2, land: 1, calm: 1 } },
      { label: "Intensidad y pasión sin filtro.", scores: { aggressive: 2, day: 1 } },
      { label: "Profundidad emocional y lectura intuitiva.", scores: { water: 2, calm: 1, night: 1 } },
      { label: "Espacio personal y vínculo selectivo.", scores: { solo: 2, calm: 1 } },
    ],
  },
  {
    id: "q16",
    prompt: "Elegí tu mantra de acción:",
    options: [
      { label: "Silencio, cálculo, precisión.", scores: { solo: 2, calm: 2, night: 1 } },
      { label: "Potencia, impacto, avance.", scores: { aggressive: 3, land: 1 } },
      { label: "Equipo, estructura, liderazgo.", scores: { pack: 3, calm: 1, day: 1 } },
      { label: "Juego, carisma, movimiento.", scores: { day: 2, pack: 1, solo: 1 } },
    ],
  },
];
