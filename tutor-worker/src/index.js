// Tutor da Central de Estudos: Cloudflare Worker que guarda a chave da API da Anthropic em segredo,
// limita perguntas por aparelho por dia e guarda em cache a primeira explicação de cada questão
// (o segundo aluno que pede a mesma explicação não gasta nada).
import Anthropic from '@anthropic-ai/sdk';
import { SISTEMA, validar, mensagens } from './prompt.js';

const MODELO = 'claude-opus-5-5';

function cors(origem, env) {
  const ok = (env.ORIGENS || 'https://centraldeestudos.github.io,http://localhost:5173').split(',').map((s) => s.trim());
  return { 'Access-Control-Allow-Origin': ok.includes(origem) ? origem : ok[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'content-type, x-aparelho', Vary: 'Origin' };
}
const json = (obj, status, h) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...h } });
const hoje = () => new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); // dia no horário de Brasília
async function hash(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(d)].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join(''); }

export default {
  async fetch(req, env) {
    const h = cors(req.headers.get('Origin') || '', env);
    if (req.method === 'OPTIONS') return new Response(null, { headers: h });
    if (req.method !== 'POST') return json({ erro: 'Use POST.' }, 405, h);
    const corpo = validar(await req.json().catch(() => null));
    if (!corpo) return json({ erro: 'Pedido inválido.' }, 400, h);

    const limite = Number(env.LIMITE_DIARIO || 5);
    const aparelho = (req.headers.get('x-aparelho') || '').slice(0, 64);
    const ip = req.headers.get('CF-Connecting-IP') || '';
    const chaveCota = `cota:${hoje()}:${await hash(`${aparelho}|${ip}`)}`;
    const usadas = Number((await env.TUTOR_KV.get(chaveCota)) || 0);

    // Cache só da primeira explicação (sem conversa), por questão
    const semConversa = !corpo.pergunta && !corpo.historico.length && corpo.id;
    const chaveCache = semConversa ? `exp:${corpo.tipo}:${corpo.id}` : null;
    if (chaveCache) {
      const salvo = await env.TUTOR_KV.get(chaveCache);
      if (salvo) return json({ resposta: salvo, cache: true, restantes: Math.max(0, limite - usadas), limite }, 200, h);
    }
    if (usadas >= limite) return json({ erro: `Você já usou as ${limite} perguntas de hoje. Amanhã tem mais.`, restantes: 0, limite }, 429, h);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    let r;
    try {
      r = await client.beta.messages.create({
        model: MODELO,
        max_tokens: 4000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: 'high' },
        system: SISTEMA,
        messages: mensagens(corpo),
      });
    } catch (e) {
      if (e instanceof Anthropic.RateLimitError) return json({ erro: 'O tutor está muito procurado agora. Tente de novo em instantes.' }, 503, h);
      if (e instanceof Anthropic.APIError) return json({ erro: 'O tutor não respondeu agora. Tente de novo mais tarde.' }, 502, h);
      return json({ erro: 'Falha de conexão com o tutor.' }, 502, h);
    }
    console.log(JSON.stringify({ uso: { entrada: r.usage?.input_tokens, saida: r.usage?.output_tokens }, modelo: r.model })); // só números, nunca o texto do aluno
    if (r.stop_reason === 'refusal') return json({ erro: 'O tutor não pode responder a esse pedido. Reformule a dúvida sobre a questão.' }, 200, h);
    const texto = r.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
    if (!texto) return json({ erro: 'O tutor não conseguiu responder. Tente de novo.' }, 502, h);

    await env.TUTOR_KV.put(chaveCota, String(usadas + 1), { expirationTtl: 60 * 60 * 30 });
    if (chaveCache) await env.TUTOR_KV.put(chaveCache, texto, { expirationTtl: 60 * 60 * 24 * 365 });
    return json({ resposta: texto, restantes: Math.max(0, limite - usadas - 1), limite }, 200, h);
  },
};
