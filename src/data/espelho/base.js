// Questões "espelho": autorais, escritas no mesmo assunto de cada questão de uma prova real,
// com situação e texto próprios. Não reproduzem a questão original.
export const AUTORIA_ESPELHO = {
  tipo: 'autoral-espelho',
  autor: 'Claude (assistente de IA)',
  revisaoTecnica: 'Autor, 01/12/2026',
  validacaoHumana: null,
  edital: 'saeb-001-2022-ti',
  versao: 1,
};

export const PROVA_BA_2022_TI = 'sefaz-ba-2022-ti';

// q('id', 'DISC', 'TOPICO', nº da questão original, 'tema', 'enunciado', 'jeito simples de entender', [[texto, comentário, correta?], ...])
// Questões cujas opções seguem uma ordem natural (números crescentes, níveis 1–5) não são embaralhadas.
const ORDEM_FIXA = new Set(['esp-est-01', 'esp-est-02', 'esp-est-05', 'esp-rlm-01', 'esp-rlm-04', 'esp-rlm-05', 'esp-rlm-07', 'esp-ti-11', 'rj11-port-10', 'ma16p1-rlm-03', 'ma16p1-rlm-06', 'rs19-rlm-01', 'rs19-rlm-04', 'rs19-rlm-06', 'rs19-rlm-10', 'rs19-rlm-11', 'rs19-rlm-14', 'rs19-rlm-16', 'rs19-rlm-17', 'rs19b2-cont-02', 'rs19b2-cont-05', 'sp10-rlm-03', 'sp10-rlm-07', 'sp10-rlm-09']);

// Rotação determinística: a mesma questão sempre aparece na mesma ordem, mas o gabarito não fica preso a uma letra.
function rotacionar(id, alts) {
  if (ORDEM_FIXA.has(id)) return alts;
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const k = h % alts.length;
  return [...alts.slice(k), ...alts.slice(0, k)];
}

// Fábrica: cria o construtor de questões espelho de uma prova específica.
export function criarQ(prova) {
  return (...args) => montar(prova, ...args);
}
export const q = criarQ(PROVA_BA_2022_TI);

function montar(prova, id, disciplina, topico, numeroOriginal, tema, enunciado, simples, altsOriginais) {
  const alts = rotacionar(id, altsOriginais);
  return {
    id, disciplina, topico, versao: 1, skill: `espelho-${disciplina.toLowerCase()}`,
    autoria: AUTORIA_ESPELHO,
    origem: { prova, questao: numeroOriginal, tema },
    enunciado, simples,
    alternativas: alts.map(([texto, comentario, correta]) => ({ texto, comentario, ...(correta ? { correta: true } : {}) })),
  };
}
