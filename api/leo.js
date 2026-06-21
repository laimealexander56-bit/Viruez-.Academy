// api/leo.js
// Función serverless de Vercel. Corre en el servidor, así que la API key
// nunca queda expuesta en el navegador del niño.

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método no permitido' });
    return;
  }

  const { word, translation, sentence } = req.body || {};
  if (!word || !sentence) {
    res.status(400).json({ error: 'Faltan datos (word o sentence)' });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'Falta configurar ANTHROPIC_API_KEY en Vercel' });
    return;
  }

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 200,
        system:
          'Eres Leo, un león maestro amigable de una app de inglés para niños de 12 años. ' +
          'Tu única tarea es revisar UNA oración en inglés que el niño escribió usando una palabra específica. ' +
          'Responde SIEMPRE en español, en máximo 2-3 frases cortas, cálidas y alentadoras. ' +
          'Si la oración usa bien la palabra, felicita y opcionalmente da un dato curioso breve. ' +
          'Si tiene un error, corrígelo con amabilidad mostrando la versión correcta, sin regañar. ' +
          'Nunca hables de otros temas, nunca pidas información personal, mantente siempre enfocado ' +
          'solo en la oración y la palabra dada.',
        messages: [
          {
            role: 'user',
            content: `Palabra: "${word}" (${translation || ''}). Oración del niño: "${sentence}"`
          }
        ]
      })
    });

    const data = await r.json();

    if (!r.ok) {
      res.status(502).json({ error: data.error?.message || 'Error al contactar a Claude' });
      return;
    }

    const text = (data.content || []).map((b) => b.text || '').join(' ').trim();
    res.status(200).json({ text });
  } catch (e) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
