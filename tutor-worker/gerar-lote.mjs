// Gera de uma vez (Batch API, 50% mais barato) a primeira explicação do tutor para todas as questões
// e prepara o arquivo para o cache do Worker (KV). Uso, dentro de tutor-worker/:
//   node gerar-lote.mjs estimar          -> conta as questões e estima o custo
//   node gerar-lote.mjs enviar [N]       -> envia o lote (N = só as N primeiras, para testar)
//   node gerar-lote.mjs buscar           -> quando terminar, grava kv-explicacoes.json
//   npx wrangler kv bulk put --binding TUTOR_KV kv-explicacoes.json   -> sobe para o cache
import Anthropic from '@anthropic-ai/sdk';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { SISTEMA, validar, mensagens } from './src/prompt.js';
import { QUESTOES } from '../sefaz/src/data/licoes-bd.js';
import { QUESTOES_AULAS } from '../sefaz/src/data/aulas.js';
import { QUESTOES_ESPELHO, LOTES_EXTRA } from '../sefaz/src/data/espelho/index.js';
import { QUESTOES_TREINO } from '../sefaz/src/data/treino/index.js';
import { disciplina, topico } from '../sefaz/src/data/edital-2022.js';

const MODELO = 'claude-opus-5-5';
const ESTADO = new URL('./lote-estado.json', import.meta.url);

// Mesmo formato que o app envia (sefaz/src/app.js, feedbackHTML), sem a escolha do aluno.
export function pedidoDe(q) {
  return validar({ tipo: 'questao', id: `${q.id}@${q.versao || 1}`, enunciado: q.enunciado, alternativas: q.alternativas.map((a) => ({ texto: a.texto, correta: Boolean(a.correta), comentario: a.comentario })), escolha: null, armadilha: q.armadilha || '', disciplina: disciplina(q.disciplina)?.nome || '', topico: topico(q.topico)?.titulo || '' });
}
const vistos = new Set();
const todas = [...QUESTOES, ...QUESTOES_AULAS, ...QUESTOES_ESPELHO, ...LOTES_EXTRA, ...QUESTOES_TREINO].filter((q) => q?.id && !vistos.has(q.id) && vistos.add(q.id));
const pedidos = todas.map(pedidoDe).filter(Boolean);
// custom_id só aceita letras, números, _ e - (até 64): guardamos o mapa para voltar ao id do app.
const cid = (i) => `q${String(i).padStart(5, '0')}`;

const acao = process.argv[2];
if (acao === 'estimar') {
  console.log(`${pedidos.length} questões. Estimativa no lote (50% off, Opus 5.5): ~US$ ${(pedidos.length * 0.025).toFixed(0)} (≈ 1,5 mil tokens de entrada e 2 mil de saída por questão).`);
} else if (acao === 'enviar') {
  const n = Number(process.argv[3]) || pedidos.length;
  const lista = pedidos.slice(0, n);
  const client = new Anthropic();
  const lote = await client.messages.batches.create({
    requests: lista.map((p, i) => ({ custom_id: cid(i), params: { model: MODELO, max_tokens: 4000, output_config: { effort: 'high' }, system: SISTEMA, messages: mensagens(p) } })),
  });
  writeFileSync(ESTADO, JSON.stringify({ lote: lote.id, criadoEm: new Date().toISOString(), ids: lista.map((p) => p.id) }, null, 1));
  console.log(`Lote enviado: ${lote.id} (${lista.length} questões). Rode "node gerar-lote.mjs buscar" daqui a algumas horas.`);
} else if (acao === 'buscar') {
  if (!existsSync(ESTADO)) throw new Error('Nenhum lote enviado ainda.');
  const est = JSON.parse(readFileSync(ESTADO, 'utf8'));
  const client = new Anthropic();
  const b = await client.messages.batches.retrieve(est.lote);
  if (b.processing_status !== 'ended') { console.log(`Ainda processando: ${JSON.stringify(b.request_counts)}`); process.exit(0); }
  const kv = []; let erros = 0;
  for await (const r of await client.messages.batches.results(est.lote)) {
    const id = est.ids[Number(r.custom_id.slice(1))];
    if (r.result.type !== 'succeeded' || r.result.message.stop_reason === 'refusal') { erros += 1; continue; }
    const texto = r.result.message.content.filter((c) => c.type === 'text').map((c) => c.text).join('\n').trim();
    if (texto) kv.push({ key: `exp:questao:${id}`, value: texto, expiration_ttl: 60 * 60 * 24 * 365 });
  }
  writeFileSync(new URL('./kv-explicacoes.json', import.meta.url), JSON.stringify(kv));
  console.log(`${kv.length} explicações prontas em kv-explicacoes.json (${erros} falharam e ficam para o tutor ao vivo).`);
} else {
  console.log('Use: estimar | enviar [N] | buscar');
}
