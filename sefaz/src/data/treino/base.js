// Banco de treino (item 6 do roteiro, a partir de 12/12/2026): questões autorais para chegar a 30 por assunto.
// Estilo principal FGV (banca de 2022): casos concretos, "assinale a opção..."; algumas no estilo FCC e Cesgranrio.
// Cada questão usa a habilidade (skill) da aula do assunto, para contar na revisão daquele assunto.
import { AULAS } from '../aulas.js';
import { LICOES } from '../licoes-bd.js';

export const AUTORIA_TREINO = {
  tipo: 'autoral-treino', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, 12/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', versao: 1,
};

const skillDo = (topico) => AULAS.find((a) => a.topico === topico)?.skill || LICOES.find((l) => l.topico === topico)?.skill || `treino-${topico.toLowerCase()}`;

// Rotação determinística pelo id: a correta é escrita primeiro e muda de letra conforme a questão.
function rotacionar(id, alts) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const k = h % alts.length;
  return [...alts.slice(k), ...alts.slice(0, k)];
}

// Fábrica por matéria: t('id', 'TOPICO', 'enunciado', 'jeito simples', [[texto, comentário], ...]) — a 1ª alternativa é a correta.
export function criarTreino(disciplina) {
  return (id, topico, enunciado, simples, alts) => ({
    id, disciplina, topico, versao: 1, skill: skillDo(topico), autoria: AUTORIA_TREINO,
    enunciado, simples,
    alternativas: rotacionar(id, alts).map(([texto, comentario]) => ({ texto, comentario, ...(alts[0][0] === texto ? { correta: true } : {}) })),
  });
}
