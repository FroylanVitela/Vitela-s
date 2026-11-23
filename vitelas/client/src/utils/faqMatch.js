// Elige la respuesta del asistente para un texto libre. Ver config/faq.js.

// Minúsculas, sin acentos ni signos, con espacios a los lados para buscar
// palabras completas o raíces al inicio de palabra.
export function normalize(text) {
  return ` ${text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;
}

function score(text, keywords) {
  let total = 0;
  for (const raw of keywords) {
    const weak = raw.startsWith('~');
    const kw = weak ? raw.slice(1) : raw;
    // La palabra clave debe empezar donde empieza una palabra del texto
    if (text.includes(` ${kw}`)) {
      // Las frases de varias palabras son más específicas: valen más
      const weight = kw.includes(' ') ? 1.5 : 1;
      total += weak ? weight / 2 : weight;
    }
  }
  return total;
}

// Devuelve { topic, answer } con el tema que mejor coincide, o null si ninguno.
export function findAnswer(input, faq, smallTalk = []) {
  const text = normalize(input);
  if (text.trim() === '') return null;

  let best = null;
  let bestScore = 0;
  for (const topic of faq) {
    const s = score(text, topic.keywords);
    if (s > bestScore) {
      best = topic;
      bestScore = s;
    }
  }
  // Una sola palabra genérica no basta para responder
  if (best && bestScore >= 1) return { topic: best, answer: best.answer, actions: best.actions };

  for (const item of smallTalk) {
    if (score(text, item.keywords) > 0) return { topic: null, answer: item.answer };
  }
  return null;
}
