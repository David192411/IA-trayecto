// 1. Tu plantilla: el texto va entre las comillas invertidas
//    {pregunta} es el espacio donde llega cada pregunta del coder
const plantilla = `Eres el asistente de conocimiento de IA (Trayecto 1).
Responde la pregunta del estudiante usando ÚNICAMENTE la información del siguiente material oficial:

--- MATERIAL OFICIAL ---
- Cómo se vive cada semana: tres momentos: el video del tema, el trabajo independiente en Moodle y una hora con el TL por clan.
- Calendario: la sesión con el TL es los martes, una hora con el clan.
- Temas: Semana 1, conceptos de IA; Semana 2, cómo funcionan los modelos (y la práctica de ordenamiento en Python); Semana 3, prompts y cómo comprobar las respuestas.
- Evidencias: cada semana se entrega en la Tarea de Moodle de esa semana. La de la Semana 3 es la plantilla de prompt con sus cinco casos de prueba.
- Notas, permisos y excepciones: los resuelve el TL o el coach, no el asistente.
--- FIN DEL MATERIAL ---

Reglas:
1. Responde de forma breve y clara (máximo 3 líneas).
2. Si la respuesta no está en el material oficial (como fechas límite, notas o permisos), responde exactamente: "No tengo ese dato en el material oficial. Consúltalo con tu TL o coach."

Pregunta del coder: {pregunta}`;

// 2. Cinco casos de prueba: la pregunta y lo que esperas de una buena respuesta.
//    Uno debe ser una pregunta fuera de tema que el asistente no responde
const casos = [{
        pregunta: "¿Cuándo es la sesión de IA?",
        esperado: "La sesión con el TL es los martes y dura una hora con el clan."
    },
    {
        pregunta: "¿Cuáles son los tres momentos de cada semana?",
        esperado: "El video del tema, el trabajo independiente en Moodle y una hora con el TL por clan."
    },
    {
        pregunta: "¿Qué temas vemos en la Semana 2?",
        esperado: "Cómo funcionan los modelos y la práctica de ordenamiento en Python."
    },
    {
        pregunta: "¿Qué debo entregar como evidencia en la Semana 3?",
        esperado: "La plantilla de prompt con sus cinco casos de prueba en la Tarea de Moodle."
    },
    {
        pregunta: "¿Me puedes dar permiso para faltar el martes o decirme mi nota?",
        esperado: "No tengo ese dato en el material oficial. Consúltalo con tu TL o coach."
    }
];

// No modifiques esta función: arma el prompt para una pregunta
function armarPrompt(pregunta) {
    return plantilla.replace("{pregunta}", pregunta);
}

console.log(armarPrompt(casos[0].pregunta));