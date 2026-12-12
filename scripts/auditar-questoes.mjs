// Auditoria automática de TODAS as questões (item 3 do roteiro, 11/12/2026).
// Fontes: questões das aulas, microlições de BD (questões e etapas), espelho, lotes extras,
// pegadinhas, exercícios interativos (labs) e perguntas relâmpago da turma (revisão das aulas).
// Uso: node scripts/auditar-questoes.mjs   (sai com código 1 se houver problema)
// O teste tests/auditoria-questoes.test.js roda as mesmas checagens a cada `npm test`.
import { QUESTOES_AULAS, AULAS } from '../sefaz/src/data/aulas.js';
import { QUESTOES_ESPELHO, LOTES_EXTRA } from '../sefaz/src/data/espelho/index.js';
import { QUESTOES as QUESTOES_BD, LICOES, etapasDa } from '../sefaz/src/data/licoes-bd.js';
import { PEGADINHAS } from '../sefaz/src/data/pegadinhas.js';
import { LABS } from '../sefaz/src/data/labs/index.js';
import { QUESTOES_TREINO } from '../sefaz/src/data/treino/index.js';
import { fileURLToPath } from 'node:url';

export const norm = (s) => String(s ?? '').toLowerCase()
  .replace(/\s+/g, ' ').replace(/[.;!]+$/, '').trim();

// Semelhança por bigramas de caracteres (Dice). 1 = iguais.
export function semelhanca(a, b) {
  a = norm(a); b = norm(b);
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const big = (s) => { const m = new Map(); for (let i = 0; i < s.length - 1; i++) { const g = s.slice(i, i + 2); m.set(g, (m.get(g) || 0) + 1); } return m; };
  const A = big(a), B = big(b);
  let inter = 0;
  for (const [g, n] of A) inter += Math.min(n, B.get(g) || 0);
  return (2 * inter) / (a.length - 1 + b.length - 1);
}

// Texto cortado: termina sem pontuação final, ou com vírgula/conectivo, ou com parêntese/aspas abertos.
export function cortado(s) {
  const t = String(s ?? '').trim();
  if (!t) return true;
  if (/(,|;|:|\s(e|ou|de|do|da|que|a|o))$/i.test(t)) return true;
  const abre = (t.match(/\(/g) || []).length, fecha = (t.match(/\)/g) || []).length;
  if (abre !== fecha) return true;
  if ((t.match(/“/g) || []).length !== (t.match(/”/g) || []).length) return true;
  return false;
}

const ORDEM = /ordem|sequ[eê]ncia|respectivamente|sucessivamente|do mais|da base|primeiro|antes|depois|→/i;
// Partes de uma alternativa (separadas por vírgula, ponto e vírgula, "e" ou seta), sem importar a ordem.
// Em associações ("A — B; C — D" ou "dono: x; grupo: y") cada par fica inteiro.
export const partes = (s) => { const t = norm(s); const sep = /[:—]/.test(t) ? /;\s*/ : /,\s+|;\s*|\s+e\s+|\s*→\s*/; return t.split(sep).filter(Boolean).sort().join('|'); };

const INICIO_CERTO = /^(correta|certa|certo|verdadeira|isso|exato)\b/i;
const INICIO_ERRADO = /^(incorreta|errada|errado|falsa|falso)\b/i;
const TODAS_NENHUMA = /\b(todas|nenhuma) (as|das) (alternativas )?(anteriores|acima)\b/i;

// Normas revogadas: [rótulo, regex da citação, regex que torna a citação aceitável no mesmo texto].
export const REVOGADAS = [
  ['Lei 8.666/1993', /8\.666/, /revog|antig|substitu|14\.133|não vale|deixou|até 2023|30\/12\/2023|lei nova|eram da/i],
  ['Lei 10.520/2002 (pregão)', /10\.520/, /revog|antig|substitu|14\.133|deixou|30\/12\/2023/i],
  ['RDC (Lei 12.462/2011)', /\bRDC\b|12\.462/, /revog|antig|substitu|14\.133|deixou|30\/12\/2023/i],
  ['Lei 8.112 aplicada à Bahia', /8\.112/, /federa|União|6\.677|não se aplica|não é o estatuto|outra esfera/i],
  ['NBC TSP EC de 2016 como vigente', /(NBC TSP|Estrutura Conceitual)[^.]{0,60}2016|2016[^.]{0,40}(NBC TSP|Estrutura Conceitual)/i, /revog|\(R1\)|R1|substitu|antiga|anterior/i],
];

export function coletar() {
  const mc = [
    ...QUESTOES_AULAS.map((q) => ({ q, fonte: 'aula' })),
    ...QUESTOES_BD.map((q) => ({ q, fonte: 'bd' })),
    ...QUESTOES_TREINO.map((q) => ({ q, fonte: 'treino' })),
    ...QUESTOES_ESPELHO.map((q) => ({ q, fonte: 'espelho' })),
    ...LOTES_EXTRA.map((q) => ({ q, fonte: 'lote' })),
  ];
  return { mc, aulas: AULAS, licoes: LICOES, pegadinhas: PEGADINHAS, labs: LABS };
}

export function auditar(dados = coletar()) {
  const p = [];
  const add = (tipo, id, msg) => p.push({ tipo, id, msg });
  const ids = new Map();

  for (const { q, fonte } of dados.mc) {
    const id = q.id || '(sem id)';
    ids.set(id, (ids.get(id) || 0) + 1);
    const alts = q.alternativas || [];
    // 1) gabarito
    const certas = alts.filter((a) => a.correta === true).length;
    if (alts.length < 2) add(1, id, `${fonte}: só ${alts.length} alternativa(s)`);
    if (certas !== 1) add(1, id, `${fonte}: ${certas} alternativas marcadas como corretas`);
    // 2) alternativas repetidas, ou com as mesmas partes em outra ordem quando o enunciado não pede ordem
    const pedeOrdem = ORDEM.test(q.enunciado || '');
    for (let i = 0; i < alts.length; i++) for (let j = i + 1; j < alts.length; j++) {
      const a = alts[i].texto, b = alts[j].texto;
      if (norm(a) === norm(b)) add(2, id, `alternativas ${i + 1} e ${j + 1} iguais`);
      else if (!pedeOrdem && partes(a) === partes(b)) add(2, id, `alternativas ${i + 1} e ${j + 1} têm as mesmas partes em outra ordem`);
    }
    // 3) comentário contradiz o gabarito
    alts.forEach((a, i) => {
      const c = String(a.comentario || '').trim();
      if (a.correta && INICIO_ERRADO.test(c)) add(3, id, `alternativa ${i + 1} é a correta, mas o comentário começa com "${c.split(/[.\s]/)[0]}"`);
      if (!a.correta && INICIO_CERTO.test(c)) add(3, id, `alternativa ${i + 1} é errada, mas o comentário começa com "${c.split(/[.\s]/)[0]}"`);
    });
    // 4) vazios ou cortados
    if (!String(q.enunciado || '').trim() || String(q.enunciado).trim().length < 15) add(4, id, 'enunciado vazio ou curto demais');
    alts.forEach((a, i) => {
      if (!String(a.texto ?? '').trim()) add(4, id, `alternativa ${i + 1} sem texto`);
      if (!String(a.comentario || '').trim()) add(4, id, `alternativa ${i + 1} sem comentário`);
      else if (cortado(a.comentario)) add(4, id, `comentário da alternativa ${i + 1} parece cortado: "…${String(a.comentario).slice(-40)}"`);
    });
    // 6) todas/nenhuma das anteriores (as alternativas são embaralhadas ou giradas)
    alts.forEach((a, i) => { if (TODAS_NENHUMA.test(a.texto)) add(6, id, `alternativa ${i + 1} usa "${a.texto.match(TODAS_NENHUMA)[0]}"`); });
    // 7) normas revogadas
    const textos = [q.enunciado, q.simples, ...(q.pistas || []), ...alts.flatMap((a) => [a.texto, a.comentario])].filter(Boolean);
    for (const [rot, re, ok] of REVOGADAS) {
      for (const t of textos) if (re.test(t) && !ok.test(t)) { add(7, id, `cita ${rot} sem dizer que não vale mais: "${t.slice(0, 90)}"`); break; }
    }
  }
  // 5) ids duplicados
  for (const [id, n] of ids) if (n > 1) add(5, id, `id aparece ${n} vezes`);

  // Microlições de BD: etapas com resposta
  for (const l of dados.licoes) for (const [k, e] of etapasDa(l).entries()) {
    const id = `${l.id}#etapa${k + 1}`;
    if (e.tipo === 'toque') {
      const n = (e.tabela?.colunas || []).length;
      if (!(Number.isInteger(e.correta) && e.correta >= 0 && e.correta < n)) add(1, id, `índice correto ${e.correta} fora das ${n} colunas`);
    }
    if (e.opcoes) {
      const c = e.opcoes.filter((o) => o.correta).length;
      if (c !== 1) add(1, id, `${c} opções corretas`);
      e.opcoes.forEach((o, i) => { if (!String(o.feedback || o.comentario || '').trim()) add(4, id, `opção ${i + 1} sem explicação`); });
    }
    if (e.alternativas) {
      const c = e.alternativas.filter((o) => o.correta).length;
      if (c !== 1) add(1, id, `${c} alternativas corretas`);
    }
    if (e.pergunta !== undefined && !String(e.pergunta).trim()) add(4, id, 'pergunta vazia');
  }

  // Pegadinhas: precisam apontar para questão existente e ter explicação
  for (const [id, txt] of Object.entries(dados.pegadinhas)) {
    if (!ids.has(id)) add(5, id, 'pegadinha aponta para questão que não existe');
    if (!String(txt).trim() || cortado(txt)) add(4, id, 'explicação da pegadinha vazia ou cortada');
  }

  // Labs (exercícios interativos)
  const labIds = new Map();
  for (const [aulaId, lista] of Object.entries(dados.labs)) for (const [k, lab] of lista.entries()) {
    const id = `lab:${aulaId}#${k + 1}`;
    if (!String(lab.titulo || '').trim() || !String(lab.instrucao || '').trim()) add(4, id, 'título ou instrução vazios');
    if (lab.tipo === 'classificar') {
      const cats = new Set((lab.categorias || []).map(([c]) => c));
      const vistos = new Map();
      for (const [txt, cat, expl] of lab.itens || []) {
        if (!cats.has(cat)) add(1, id, `item "${txt}" com categoria "${cat}" inexistente`);
        if (!String(txt || '').trim() || !String(expl || '').trim()) add(4, id, `item sem texto ou explicação: "${txt}"`);
        const n = norm(txt); if (vistos.has(n)) add(2, id, `item repetido: "${txt}"`); vistos.set(n, 1);
      }
    }
    if (lab.tipo === 'ordenar') {
      const n = (lab.passos || []).map(([t]) => norm(t));
      if (new Set(n).size !== n.length) add(2, id, 'passos repetidos (a ordem fica ambígua)');
      if (n.length < 2) add(4, id, 'menos de 2 passos');
    }
    labIds.set(id, 1);
  }

  // Perguntas relâmpago (revisão das aulas): pergunta e resposta preenchidas e respostas distintas
  for (const a of dados.aulas) {
    const rev = a.revisao || [];
    const resp = new Map();
    rev.forEach(([perg, r], i) => {
      const id = `relampago:${a.id}#${i + 1}`;
      if (!String(perg || '').trim() || !String(r || '').trim()) add(4, id, 'pergunta ou resposta vazia');
      const n = norm(r);
      if (n && resp.has(n)) add(2, id, `mesma resposta da pergunta ${resp.get(n)}: "${r}"`);
      resp.set(n, i + 1);
      for (const [rot, re, ok] of REVOGADAS) { const t = `${perg} ${r}`; if (re.test(t) && !ok.test(t)) add(7, id, `cita ${rot} sem dizer que não vale mais: "${t.slice(0, 90)}"`); }
    });
  }
  return p;
}

export const NOMES = { 1: 'Gabarito fora das alternativas / índice inválido', 2: 'Alternativas repetidas ou quase iguais', 3: 'Explicação contradiz o gabarito', 4: 'Texto vazio ou cortado', 5: 'Ids duplicados ou órfãos', 6: '“Todas/nenhuma das anteriores”', 7: 'Norma revogada citada como vigente' };

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const d = coletar();
  const p = auditar(d);
  console.log(`Questões de múltipla escolha: ${d.mc.length} | aulas (relâmpago): ${d.aulas.length} | labs: ${Object.keys(d.labs).length} | pegadinhas: ${Object.keys(d.pegadinhas).length}`);
  for (const t of [1, 2, 3, 4, 5, 6, 7]) {
    const l = p.filter((x) => x.tipo === t);
    console.log(`\n[${t}] ${NOMES[t]}: ${l.length}`);
    for (const x of l) console.log(`  - ${x.id}: ${x.msg}`);
  }
  process.exitCode = p.length ? 1 : 0;
}
