// Estado de estudo de um perfil e operações puras sobre ele.
// Nada aqui inventa estudo: tudo nasce de ações registradas pelo aluno.
import { defaultSchedule } from './cycle.js';
import { novoItem, aplicarRevisao } from './srs.js';

export const VERSAO_ESTADO = 1;
export const CAUSAS = {
  desconhecimento: 'Desconhecimento',
  confusao: 'Confusão de regra',
  interpretacao: 'Interpretação',
  calculo: 'Cálculo',
  tempo: 'Falta de tempo',
};
export const CONFIANCAS = { certeza: 'Tenho certeza', duvida: 'Fiquei em dúvida', chute: 'Chutei' };

export function estadoInicial() {
  return {
    versao: VERSAO_ESTADO,
    editalSelecionado: 'saeb-001-2022-ti',
    ajustes: { fonte: 18, tema: 'sistema', movimento: 'sistema', vozVelocidade: 1 },
    escala: defaultSchedule(),
    licoes: {}, // id → { status, etapa, visitas, iniciadaEm, concluidaEm, duvida, respostas }
    tentativas: [], // { id, questao, versaoQuestao, skill, disciplina, escolha, correta, confianca, causa, duracaoMs, data, quando, contexto, nova }
    revisoes: {}, // skill → item SRS
    erros: [], // { id, tentativa, questao, causa, correcao, data }
    notas: [], // { id, topico, explicacao, exemplo, regra, excecao, pergunta, criadaEm, atualizadaEm }
    sessoes: [], // { inicio, fim, minutos, tipo, data }
    discursivas: [], // { id, discursiva, texto, enviadaEm, autoavaliacao, pontos }
    rascunhos: {},
    simulados: [], // { id, tipo, data, questoes, respostas, resultado }
  };
}

export function migrar(s) {
  if (!s || typeof s !== 'object') return estadoInicial();
  const base = estadoInicial();
  return { ...base, ...s, ajustes: { ...base.ajustes, ...(s.ajustes || {}) }, escala: { ...base.escala, ...(s.escala || {}) } };
}

let seq = 0;
export function uid(prefix = 'x') { seq += 1; return `${prefix}${Date.now().toString(36)}${seq.toString(36)}`; }

export function abrirLicao(s, id, quando) {
  const l = s.licoes[id] || { status: 'visitada', etapa: 0, visitas: 0, iniciadaEm: quando, respostas: {} };
  s.licoes[id] = { ...l, visitas: l.visitas + 1, ultimaVisita: quando };
  return s.licoes[id];
}

export function salvarEtapa(s, id, etapa) {
  const l = s.licoes[id];
  if (!l) return;
  l.etapa = etapa;
  if (l.status === 'visitada' && etapa > 0) l.status = 'em_andamento';
}

// "Questão nova" = primeira tentativa do aluno naquela questão.
export function registrarTentativa(s, q, { escolha, confianca, duracaoMs, data, quando, contexto }) {
  const correta = Boolean(q.alternativas[escolha]?.correta);
  const nova = !s.tentativas.some((t) => t.questao === q.id);
  const t = { id: uid('t'), questao: q.id, versaoQuestao: q.versao, skill: q.skill, disciplina: q.disciplina, topico: q.topico, escolha, correta, confianca, causa: null, duracaoMs, data, quando, contexto, nova };
  s.tentativas.push(t);
  if (!correta) s.erros.push({ id: uid('e'), tentativa: t.id, questao: q.id, topico: q.topico, causa: null, correcao: '', data });
  return t;
}

export function classificarErro(s, tentativaId, causa) {
  if (!CAUSAS[causa]) throw new Error('Causa inválida');
  const t = s.tentativas.find((x) => x.id === tentativaId);
  if (t) t.causa = causa;
  const e = s.erros.find((x) => x.tentativa === tentativaId);
  if (e) e.causa = causa;
}

export function concluirLicao(s, licao, data, quando) {
  const l = s.licoes[licao.id];
  l.status = 'concluida';
  l.concluidaEm = quando;
  l.etapa = 0;
  // Revisão só nasce de estudo concluído e registrado.
  if (!s.revisoes[licao.skill]) s.revisoes[licao.skill] = novoItem(licao.skill, data);
  return s.revisoes[licao.skill];
}

export function registrarRevisao(s, skill, resultado, data) {
  const item = s.revisoes[skill];
  if (!item) throw new Error('Revisão sem estudo registrado');
  s.revisoes[skill] = aplicarRevisao(item, resultado, data);
  return s.revisoes[skill];
}

export function registrarSessao(s, { inicio, fim, tipo, data }) {
  const minutos = Math.max(0, Math.min(90, Math.round((fim - inicio) / 60000)));
  if (minutos < 1) return null;
  const r = { inicio, fim, minutos, tipo, data };
  s.sessoes.push(r);
  return r;
}

export function minutosEntre(s, inicio, fim) {
  return s.sessoes.filter((x) => x.data >= inicio && x.data <= fim).reduce((a, x) => a + x.minutos, 0);
}

// Métricas com tamanho de amostra explícito.
export function metricasSkill(s, skill) {
  const ts = s.tentativas.filter((t) => t.skill === skill);
  const novas = ts.filter((t) => t.nova);
  const acertosNovas = novas.filter((t) => t.correta).length;
  const baixaConf = ts.filter((t) => t.correta && t.confianca !== 'certeza').length;
  const causas = {};
  for (const t of ts) if (t.causa) causas[t.causa] = (causas[t.causa] || 0) + 1;
  return { tentativas: ts.length, novas: novas.length, acertosNovas, acertosBaixaConfianca: baixaConf, causas };
}

export function conquistas(s) {
  const notasProprias = s.notas.length;
  return [
    { id: 'primeira-licao', nome: 'Primeira microlição', criterio: 'Concluir todas as etapas de uma microlição.', ok: Object.values(s.licoes).some((l) => l.status === 'concluida' || l.concluidaEm) },
    { id: 'primeira-retencao', nome: 'Retenção demonstrada', criterio: 'Acertar com certeza uma revisão feita pelo menos 7 dias depois do estudo anterior.', ok: Object.values(s.revisoes).some((r) => r.retencaoDemonstrada) },
    { id: 'erro-classificado', nome: 'Erro investigado', criterio: 'Classificar a causa de um erro e escrever a correção no caderno.', ok: s.erros.some((e) => e.causa && e.correcao.trim()) },
    { id: 'caderno', nome: 'Caderno ativo', criterio: 'Escrever 3 notas com suas próprias palavras.', ok: notasProprias >= 3 },
    { id: 'discursiva', nome: 'Discursiva entregue', criterio: 'Enviar uma resposta discursiva e fazer a autoavaliação.', ok: s.discursivas.some((d) => d.autoavaliacao) },
  ];
}
