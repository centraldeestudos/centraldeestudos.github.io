import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DISCIPLINAS, EDITAL } from '../sefaz/src/data/edital-2022.js';
import { LICOES, QUESTOES, DISCURSIVAS } from '../sefaz/src/data/licoes-bd.js';
import { pontuar, maxObjetiva, totalQuestoes, totalComDiscursiva } from '../sefaz/src/logic/scoring.js';
import * as pl from '../sefaz/src/logic/plano.js';
import { novoItem, aplicarRevisao, adiar, vencidos } from '../sefaz/src/logic/srs.js';
import { localDate, addDays, diffDays } from '../sefaz/src/logic/dates.js';
import { createStore, memoryBackend } from '../sefaz/src/logic/store.js';
import * as st from '../sefaz/src/logic/state.js';
import { recomendar } from '../sefaz/src/logic/recommend.js';

// ---------- matriz e pontuação ----------
// A disciplina complementar (LTBA, item 5 do roteiro) fica fora da matriz e vale 0 ponto.
const MATRIZ = DISCIPLINAS.filter((d) => !d.complementar);

test('matriz: 10 disciplinas, 70 questões, 175 pontos; específicos 105 e gerais 70', () => {
  assert.equal(MATRIZ.length, 10);
  assert.equal(DISCIPLINAS.filter((d) => d.complementar).map((d) => d.id).join(), 'LTBA');
  assert.equal(totalQuestoes(DISCIPLINAS), 70);
  assert.equal(maxObjetiva(DISCIPLINAS), 175);
  const esp = DISCIPLINAS.filter((d) => d.grupo === 'Específicos');
  assert.equal(maxObjetiva(esp), 105);
  assert.equal(maxObjetiva(DISCIPLINAS.filter((d) => d.grupo === 'Gerais')), 70);
  assert.equal(maxObjetiva(DISCIPLINAS) + EDITAL.discursiva.maxPontos, 200);
});

test('matriz: pesos por disciplina iguais ao documento', () => {
  const esperado = { TI: [20, 3], GEST: [8, 3], RLM: [7, 3], PORT: [7, 2], CONST: [5, 2], ADM: [5, 2], TRIB: [5, 2], CONT: [5, 2], EST: [5, 2], IGUAL: [3, 2] };
  for (const d of MATRIZ) assert.deepEqual([d.questoes, d.peso], esperado[d.id], d.id);
  const ids = MATRIZ.flatMap((d) => d.topicos.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, 'ids de tópico únicos');
  assert.equal(ids.length, 12 + 8 + 10 + 6 + 8 + 9 + 9 + 10 + 9 + 10);
});

test('matriz: nenhuma disciplina de outras áreas importada', () => {
  const nomes = MATRIZ.map((d) => d.nome.toLowerCase());
  assert.ok(!nomes.some((n) => n.includes('legislação tributária do estado') || n.includes('setor público') || n.includes('auditoria')));
});

test('pontuação: prova integral toda correta = 175; toda errada = 0; mista ponderada', () => {
  const todas = DISCIPLINAS.flatMap((d) => Array.from({ length: d.questoes }, () => ({ disciplina: d.id, correta: true })));
  assert.equal(pontuar(DISCIPLINAS, todas, { modo: 'integral' }).pontos, 175);
  assert.equal(pontuar(DISCIPLINAS, todas.map((r) => ({ ...r, correta: false })), { modo: 'integral' }).pontos, 0);
  // só específicos corretos → 105
  const esp = todas.map((r) => ({ ...r, correta: ['TI', 'GEST', 'RLM'].includes(r.disciplina) }));
  assert.equal(pontuar(DISCIPLINAS, esp, { modo: 'integral' }).pontos, 105);
  assert.equal(totalComDiscursiva(175, 30), 200, 'discursiva limitada a 25');
  assert.equal(totalComDiscursiva(100, -5), 100);
});

test('pontuação integral rejeita quantidade errada por disciplina', () => {
  assert.throws(() => pontuar(DISCIPLINAS, [{ disciplina: 'TI', correta: true }], { modo: 'integral' }));
  assert.throws(() => pontuar(DISCIPLINAS, [{ disciplina: 'XYZ', correta: true }]));
});

test('pontuação parcial: minissimulado de Informática usa peso 3', () => {
  const r = pontuar(DISCIPLINAS, [{ disciplina: 'TI', correta: true }, { disciplina: 'TI', correta: false }]);
  assert.equal(r.pontos, 3); assert.equal(r.max, 6);
});

// ---------- conteúdo ----------
test('questões: 5 alternativas, exatamente 1 correta, comentário em todas', () => {
  for (const q of QUESTOES) {
    assert.equal(q.alternativas.length, EDITAL.alternativasPorQuestao, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    for (const a of q.alternativas) assert.ok(a.comentario && a.comentario.length > 20, `${q.id}: comentário ausente`);
    assert.equal(q.autoria.tipo, 'autoral'); assert.equal(q.autoria.edital, EDITAL.id); assert.ok(q.topico && q.versao);
    const corretaIdx = q.alternativas.findIndex((a) => a.correta);
    assert.ok(q.alternativas[corretaIdx].comentario.startsWith('Correta'), `${q.id}: comentário da correta`);
    q.alternativas.forEach((a, i) => { if (i !== corretaIdx) assert.ok(a.comentario.startsWith('Incorreta'), `${q.id}/${i}`); });
  }
});

test('lições: estrutura completa da microlição e questões existentes', () => {
  for (const l of LICOES) {
    for (const k of ['objetivo', 'explicacao', 'analogia', 'exemplo']) assert.ok(l[k], `${l.id}.${k}`);
    assert.ok(l.analogia.limites.includes('Limites'));
    const qs = QUESTOES.filter((q) => q.skill === l.skill);
    assert.ok(qs.length >= 4, 'pool para revisões com questões diferentes');
    assert.ok(qs.some((q) => q.id === l.questaoTentativa) && qs.some((q) => q.id === l.questaoAplicacao));
    assert.notEqual(l.questaoTentativa, l.questaoAplicacao);
    assert.equal(l.autoria.validacaoHumana, null, 'não marcar validado sem revisor');
  }
  assert.equal(DISCURSIVAS[0].rubrica.reduce((s, c) => s + c.max, 0), 25);
  assert.ok(!DISCURSIVAS[0].enunciado.includes(DISCURSIVAS[0].modelo.slice(0, 30)), 'modelo separado do enunciado');
});

test('gabaritos de BD: posição da alternativa correta varia (sem padrão fixo)', () => {
  const pos = new Set(QUESTOES.map((q) => q.alternativas.findIndex((a) => a.correta)));
  assert.ok(pos.size >= 2);
});

// ---------- datas ----------
test('datas em America/Bahia: 01/12/2026 02:00Z ainda é 30/11 na Bahia', () => {
  assert.equal(localDate(new Date('2026-12-01T02:00:00Z')), '2026-11-30');
  assert.equal(localDate(new Date('2026-12-01T03:00:00Z')), '2026-12-01');
  assert.equal(addDays('2026-11-30', 1), '2026-12-01');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(diffDays('2026-11-27', '2026-12-02'), 5);
});

// ---------- rotina: ofensiva, XP, meta, ciclo semanal, domínio ----------
const tent = (questao, data, correta, extra = {}) => ({ questao, data, correta, confianca: 'certeza', disciplina: 'TI', nova: true, ...extra });

test('ofensiva: conta dias seguidos e não quebra antes do fim de hoje', () => {
  const S = st.estadoInicial();
  assert.equal(pl.ofensiva(S, '2026-12-05').dias, 0);
  S.tentativas.push(tent('a', '2026-12-02', true), tent('b', '2026-12-03', false), tent('c', '2026-12-04', true));
  assert.deepEqual(pl.ofensiva(S, '2026-12-05'), { dias: 3, estudouHoje: false }, 'ontem ainda mantém a ofensiva');
  assert.equal(pl.ofensiva(S, '2026-12-06').dias, 3, 'uma falta isolada usa o dia de folga');
  assert.equal(pl.ofensiva(S, '2026-12-07').dias, 0, 'dois dias inteiros sem estudo recomeçam');
  S.sessoes.push({ data: '2026-12-05', minutos: 5 });
  assert.deepEqual(pl.ofensiva(S, '2026-12-05'), { dias: 4, estudouHoje: true });
  assert.equal(pl.maiorOfensiva(S), 4);
});

test('XP premia acerto e prática, não tempo de tela', () => {
  const S = st.estadoInicial();
  assert.equal(pl.xpTotal(S), 0);
  S.sessoes.push({ data: '2026-12-05', minutos: 90 });
  assert.equal(pl.xpTotal(S), 0, 'tempo sozinho não gera XP');
  S.tentativas.push(tent('a', '2026-12-05', true), tent('a', '2026-12-05', true, { nova: false }), tent('b', '2026-12-05', false));
  assert.equal(pl.xpTotal(S), 10 + 5 + 1);
});

test('meta do dia, missões e semana usam só o que foi registrado', () => {
  const S = st.estadoInicial();
  S.plano = { questoesDia: 5, dias: [1, 3, 5] };
  for (let i = 0; i < 3; i++) S.tentativas.push(tent(`q${i}`, '2026-12-02', i < 2));
  const m = pl.metaDoDia(S, '2026-12-02');
  assert.deepEqual([m.feitas, m.meta, m.ok, m.pct], [3, 5, false, 60]);
  assert.equal(pl.missoes(S, '2026-12-02')[1].feito, 2);
  const w = pl.semana(S, '2026-12-02'); // quarta-feira
  assert.equal(w.inicio, '2026-11-29'); assert.equal(w.fim, '2026-12-05');
  assert.equal(w.metaSemana, 15); assert.equal(w.feitas, 3);
  assert.deepEqual(w.dias.map((d) => d.planejado), [false, true, false, true, false, true, false]);
  assert.ok(w.dias[3].hoje && w.dias[3].estudou && w.dias[4].futuro);
  assert.equal(pl.algumDiaBateuMeta(S), false);
  for (let i = 3; i < 5; i++) S.tentativas.push(tent(`q${i}`, '2026-12-02', true));
  assert.equal(pl.algumDiaBateuMeta(S), true);
});

test('domínio: vale a última tentativa; chute não domina', () => {
  const S = st.estadoInicial();
  S.tentativas.push(tent('a', '2026-12-01', true), tent('a', '2026-12-02', false), tent('b', '2026-12-02', true, { confianca: 'chute' }), tent('c', '2026-12-02', true));
  assert.deepEqual([...pl.dominadas(S)], ['c']);
  const pr = pl.progressoPorDisciplina(S, [{ id: 'TI', nome: 'TI' }], [{ id: 'a', disciplina: 'TI' }, { id: 'b', disciplina: 'TI' }, { id: 'c', disciplina: 'TI' }, { id: 'd', disciplina: 'TI' }]);
  assert.deepEqual([pr[0].dominadas, pr[0].feitas, pr[0].total, pr[0].pct], [1, 3, 4, 25]);
});

test('ciclo de matérias: sem histórico começa pela de maior valor; depois equilibra', () => {
  const S = st.estadoInicial();
  let c = pl.proximaDoCiclo(S, DISCIPLINAS, '2026-12-02');
  const maior = [...DISCIPLINAS].sort((a, b) => b.questoes * b.peso - a.questoes * a.peso)[0];
  assert.equal(c.proxima.id, maior.id);
  assert.ok(Math.abs(c.linhas.reduce((a, l) => a + l.alvo, 0) - 1) < 1e-9);
  for (let i = 0; i < 30; i++) S.tentativas.push(tent(`x${i}`, '2026-12-01', true, { disciplina: maior.id }));
  c = pl.proximaDoCiclo(S, DISCIPLINAS, '2026-12-02');
  assert.notEqual(c.proxima.id, maior.id, 'depois de muito ' + maior.id + ', sugere outra');
});

test('migração v1 → v2: remove a escala, preserva o progresso e não reabre as boas-vindas', () => {
  const v1 = { versao: 1, escala: { ancoras: [] }, tentativas: [tent('a', '2026-11-30', true)], ajustes: { fonte: 20 } };
  const S = st.migrar(v1);
  assert.equal(S.escala, undefined); assert.equal(S.versao, 2);
  assert.equal(S.tentativas.length, 1); assert.equal(S.ajustes.fonte, 20);
  assert.ok(S.onboarding.concluidoEm); assert.equal(S.plano.questoesDia, 10);
  assert.equal(st.migrar(null).onboarding.concluidoEm, null, 'perfil novo vê as boas-vindas');
});

// ---------- revisão espaçada ----------
test('revisão: D+1, D+7, D+30 a partir da data efetiva, com retenção após ≥7 dias', () => {
  let it = novoItem('bd-pk-fk', '2026-11-30');
  assert.equal(it.vence, '2026-12-01');
  it = aplicarRevisao(it, { correta: true, confianca: 'certeza' }, '2026-12-01');
  assert.equal(it.vence, '2026-12-08'); assert.equal(it.retencaoDemonstrada, false);
  it = aplicarRevisao(it, { correta: true, confianca: 'certeza' }, '2026-12-10'); // feita com atraso
  assert.equal(it.vence, '2027-01-09', 'conta a partir da data real da revisão');
  assert.equal(it.retencaoDemonstrada, true);
  it = aplicarRevisao(it, { correta: true, confianca: 'certeza' }, '2027-01-09');
  assert.equal(it.vence, addDays('2027-01-09', 90));
});

test('revisão: chute e erro voltam para D+1; dúvida repete o intervalo', () => {
  let it = novoItem('x', '2026-11-30');
  it = aplicarRevisao(it, { correta: true, confianca: 'certeza' }, '2026-12-01'); // estágio 1
  const chute = aplicarRevisao(it, { correta: true, confianca: 'chute' }, '2026-12-08');
  assert.equal(chute.estagio, 0); assert.equal(chute.vence, '2026-12-09'); assert.equal(chute.lapsos, 1); assert.equal(chute.retencaoDemonstrada, false);
  const erro = aplicarRevisao(it, { correta: false, confianca: 'certeza' }, '2026-12-08');
  assert.equal(erro.vence, '2026-12-09');
  const duvida = aplicarRevisao(it, { correta: true, confianca: 'duvida' }, '2026-12-08');
  assert.equal(duvida.estagio, 1); assert.equal(duvida.vence, '2026-12-15'); assert.equal(duvida.retencaoDemonstrada, false);
});

test('revisão: adiar muda só a data e não conta como revisão', () => {
  const it = novoItem('x', '2026-11-30');
  const a = adiar(it, '2026-12-03');
  assert.equal(a.estagio, 0); assert.equal(a.vence, '2026-12-03');
  assert.equal(a.historico.filter((h) => h.tipo === 'revisao').length, 0);
  assert.equal(vencidos({ x: a }, '2026-12-01').length, 0);
  assert.equal(vencidos({ x: a }, '2026-12-03').length, 1);
});

// ---------- jornada completa (sem UI) ----------
test('jornada: abrir → responder → erro classificado → concluir → revisão D+1 → recarregar preserva', () => {
  const store = createStore(memoryBackend());
  const id = store.criarPerfil('Sézar');
  const P = store.perfil(id);
  let S = st.estadoInicial();
  const l = LICOES[0];
  const hoje = '2026-11-30';
  assert.equal(Object.keys(S.revisoes).length, 0, 'nenhuma revisão sem estudo');

  st.abrirLicao(S, l.id, '2026-11-30T20:00:00Z');
  st.salvarEtapa(S, l.id, 4);
  const q1 = QUESTOES.find((q) => q.id === l.questaoTentativa);
  const errada = q1.alternativas.findIndex((a) => !a.correta);
  const t1 = st.registrarTentativa(S, q1, { escolha: errada, confianca: 'certeza', duracaoMs: 40000, data: hoje, quando: 'x', contexto: 'licao' });
  assert.equal(t1.correta, false); assert.equal(t1.nova, true);
  assert.equal(S.erros.length, 1);
  st.classificarErro(S, t1.id, 'confusao');
  assert.equal(S.erros[0].causa, 'confusao');
  assert.equal(Object.keys(S.revisoes).length, 0, 'responder não agenda: só concluir');

  const q2 = QUESTOES.find((q) => q.id === l.questaoAplicacao);
  st.registrarTentativa(S, q2, { escolha: q2.alternativas.findIndex((a) => a.correta), confianca: 'chute', duracaoMs: 30000, data: hoje, quando: 'y', contexto: 'licao' });
  st.concluirLicao(S, l, hoje, 'z');
  assert.equal(S.revisoes[l.skill].vence, '2026-12-01');

  P.set('estado', S); // "sair"
  const S2 = st.migrar(P.get('estado')); // "voltar / recarregar"
  assert.equal(S2.licoes[l.id].status, 'concluida');
  assert.equal(S2.tentativas.length, 2);
  assert.equal(S2.erros[0].causa, 'confusao');
  assert.equal(S2.revisoes[l.skill].vence, '2026-12-01');

  // tentativa repetida na mesma questão não é "nova"
  const t3 = st.registrarTentativa(S2, q1, { escolha: 0, confianca: 'certeza', duracaoMs: 1, data: '2026-12-01', quando: 'w', contexto: 'revisao' });
  assert.equal(t3.nova, false);
  const m = st.metricasSkill(S2, l.skill);
  assert.equal(m.novas, 2); assert.equal(m.acertosNovas, 1); assert.equal(m.acertosBaixaConfianca, 1);
});

test('recomendação: explica o motivo e respeita pré-requisitos e revisões', () => {
  const S = st.estadoInicial();
  const base = { licoes: LICOES, discursivas: DISCURSIVAS, hoje: '2026-11-30', fase: { minutos: 60 } };
  let r = recomendar({ estado: S, ...base });
  assert.equal(r.principal.href, '#/licao/bd-01', 'bd-02 exige bd-01');
  assert.ok(r.principal.motivo.length > 20);
  st.abrirLicao(S, 'bd-01', 'x'); st.concluirLicao(S, LICOES[0], '2026-11-30', 'x');
  r = recomendar({ estado: S, ...base });
  assert.equal(r.principal.href, '#/licao/bd-02');
  r = recomendar({ estado: S, ...base, hoje: '2026-12-01' });
  assert.equal(r.principal.tipo, 'revisao');
  assert.doesNotMatch(r.principal.motivo, /errou|confundiu/, 'sem erro registrado, não inventa erro');
  S.tentativas.push({ skill: 'bd-pk-fk', data: '2026-11-30', correta: false, causa: 'confusao', confianca: 'certeza' });
  r = recomendar({ estado: S, ...base, hoje: '2026-12-01' });
  assert.match(r.principal.motivo, /confundiu .* prevista para hoje/);
  assert.ok(r.alternativas.length >= 1, 'permite trocar a atividade');
});

test('conquistas dependem de critérios registrados, nunca presumidos', () => {
  const S = st.estadoInicial();
  assert.ok(st.conquistas(S, '2026-12-01').every((c) => !c.ok));
  assert.equal(st.conquistas(S).length, 30);
  S.tentativas.push(tent('a', '2026-12-01', true));
  assert.deepEqual(st.conquistas(S, '2026-12-01').filter((c) => c.ok).map((c) => c.id), ['primeiro-passo']);
});

// ---------- isolamento entre perfis ----------
test('isolamento: perfil B não lê, não lista e não apaga dados do perfil A', () => {
  const store = createStore(memoryBackend());
  const a = store.criarPerfil('A'); const b = store.criarPerfil('B');
  assert.notEqual(a, b);
  const PA = store.perfil(a); const PB = store.perfil(b);
  PA.set('estado', { segredo: 'nota de A' });
  assert.equal(PB.get('estado'), null);
  assert.deepEqual(PB.keys(), []);
  PB.set('estado', { x: 1 });
  PB.clear();
  assert.deepEqual(PA.get('estado'), { segredo: 'nota de A' });
  store.removerPerfil(b);
  assert.deepEqual(PA.get('estado'), { segredo: 'nota de A' });
  assert.deepEqual(store.perfis().map((p) => p.id), [a]);
  assert.throws(() => store.perfil(`${a}:x`), /inválido/, 'id malicioso não escapa do prefixo');
  assert.throws(() => store.perfil(''), /inválido/);
});
