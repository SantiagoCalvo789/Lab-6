const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

const promptsByMode = {
  'Detectar errores':
    'Analiza el siguiente código en [lenguaje]. Busca errores de sintaxis, errores lógicos, malas prácticas y posibles causas. Explica cada problema de forma clara y propone soluciones.',
  'Corregir código':
    'Corrige el siguiente código en [lenguaje]. Devuelve una versión corregida y después explica qué cambios realizaste y por qué.',
  'Explicar código':
    'Explica el siguiente código en [lenguaje] paso a paso, de forma sencilla, como si el usuario estuviera aprendiendo programación.',
  'Mejorar código':
    'Revisa el siguiente código en [lenguaje] y sugiere mejoras de legibilidad, estructura, rendimiento y buenas prácticas. Incluye una versión mejorada si aplica.',
  'Modo profesor':
    'Actúa como profesor universitario de programación. Explica el siguiente código en [lenguaje], identifica conceptos importantes, errores comunes y consejos para entenderlo mejor.',
  'Generar quiz':
    'Genera un quiz de 5 preguntas sobre el siguiente código en [lenguaje]. Incluye las respuestas correctas al final.'
};

const codeFenceLanguages = {
  JavaScript: 'javascript',
  Python: 'python',
  Java: 'java',
  'C++': 'cpp',
  'C#': 'csharp',
  SQL: 'sql',
  HTML: 'html',
  CSS: 'css',
  Swift: 'swift',
  Otro: 'text'
};

function buildPrompt({ code, language, mode }) {
  const instruction = promptsByMode[mode] || promptsByMode['Detectar errores'];
  const languageForFence = codeFenceLanguages[language] || 'text';

  return `${instruction.replace('[lenguaje]', language)}

Lenguaje: ${language}
Modo: ${mode}

Código:
\`\`\`${languageForFence}
${code}
\`\`\``;
}

export async function analyzeCode({ code, language, mode }) {
  if (!API_KEY) {
    throw new Error('Falta configurar VITE_GEMINI_API_KEY en el archivo .env.');
  }

  const prompt = buildPrompt({ code, language, mode });

  const response = await fetch(GEMINI_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error('Falló la conexión con la API de Gemini. Revisa tu API key o intenta de nuevo.');
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error('Gemini no devolvió una respuesta legible.');
  }

  return text;
}
