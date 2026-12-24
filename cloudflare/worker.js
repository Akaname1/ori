// Ori: passa le domande del sito all'IA di Cloudflare (Workers AI) e rimanda la risposta.
// Non contiene chiavi: l'IA arriva dal collegamento "AI" impostato nel pannello di Cloudflare.
// Non salva e non registra le domande.
const SITE = 'https://akaname1.github.io'; // l'unico sito che può usarlo
const MODEL = '@cf/google/gemma-4-26b-a4b-it';
const MAX_SYSTEM = 30000; // caratteri: regole più schede
const MAX_TEXT = 4000; // caratteri per messaggio
const MAX_TURNS = 9; // messaggi per richiesta
const PER_MINUTE = 20; // domande al minuto dalla stessa rete

// Freno semplice agli abusi: vale finché Cloudflare tiene accesa questa copia del programma
const hits = new Map();
const tooMany = ip => {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (recent.length >= PER_MINUTE) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
};

const isText = (s, max) => typeof s === 'string' && s.trim() !== '' && s.length <= max;
const valid = b => isText(b?.system, MAX_SYSTEM) && Array.isArray(b.messages) &&
  b.messages.length > 0 && b.messages.length <= MAX_TURNS &&
  b.messages.every((m, i) => m?.role === (i % 2 ? 'assistant' : 'user') && isText(m.content, MAX_TEXT)) &&
  b.messages.at(-1).role === 'user';

export default {
  async fetch(request, env) {
    const cors = { 'Access-Control-Allow-Origin': SITE, Vary: 'Origin' };
    const fail = (status, error) => Response.json({ error }, { status, headers: cors });

    if (request.headers.get('Origin') !== SITE) return fail(403, 'origin');
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors,
      'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    if (request.method !== 'POST') return fail(405, 'method');
    if (tooMany(request.headers.get('CF-Connecting-IP') || '')) return fail(429, 'rate');

    let body;
    try { body = JSON.parse(await request.text()); } catch { return fail(400, 'json'); }
    if (!valid(body)) return fail(400, 'input');

    try {
      const stream = await env.AI.run(MODEL, {
        messages: [{ role: 'system', content: body.system }, ...body.messages.map(({ role, content }) => ({ role, content }))],
        max_completion_tokens: 700,
        temperature: 0,
        chat_template_kwargs: { enable_thinking: false },
        stream: true
      });
      return new Response(stream, { headers: { ...cors, 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' } });
    } catch (e) {
      // 3036: quota gratuita del giorno finita. 3040: troppe richieste in questo momento
      const m = String(e?.message || e);
      if (/\b3036\b|daily free allocation/i.test(m)) return fail(429, 'quota');
      if (/\b3040\b|capacity/i.test(m)) return fail(503, 'busy');
      return fail(502, 'ai');
    }
  }
};
