import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as jg from '../sefaz/src/logic/jogo.js';
import { xpTotal, XP } from '../sefaz/src/logic/plano.js';
import { PEGADINHAS, marcarPegadinhas } from '../sefaz/src/data/pegadinhas.js';
import { QUESTOES } from '../sefaz/src/data/licoes-bd.js';
import { QUESTOES_AULAS } from '../sefaz/src/data/aulas.js';
import { QUESTOES_ESPELHO, LOTES_EXTRA } from '../sefaz/src/data/espelho/index.js';

const TODAS = [...QUESTOES, ...QUESTOES_AULAS, ...QUESTOES_ESPELHO, ...LOTES_EXTRA];
const qs = [
  ...['a', 'b', 'c'].map((x) => ({ id: `t1-${x}`, topico: 'T1', disciplina: 'D' })),
  ...['a', 'b'].map((x) => ({ id: `t2-${x}`, topico: 'T2', disciplina: 'D' })),
  ...['a', 'b', 'c'].map((x) => ({ id: `t9-${x}`, topico: 'T9', disciplina: 'D' })),
];

test('trecho pega o tópico e os vizinhos sem passar das bordas', () => {
  const tops = [{ id: 'T0' }, { id: 'T1' }, { id: 'T2' }];
  assert.deepEqual(jg.topicosDoTrecho(tops, 0, 2), ['T0', 'T1', 'T2']);
  assert.deepEqual(jg.topicosDoTrecho(tops, -3, 0), ['T0']);
});

test('rodada escolhe 5 questões: primeiro do trecho, depois da matéria, sem repetir', () => {
  const ids = jg.escolherQuestoes(qs, ['T1', 'T2'], { semente: 3, disciplina: 'D' });
  assert.equal(ids.length, 5);
  assert.equal(new Set(ids).size, 5);
  assert.ok(ids.every((id) => id.startsWith('t1') || id.startsWith('t2')));
  const comMateria = jg.escolherQuestoes(qs, ['T2'], { semente: 3, disciplina: 'D' });
  assert.deepEqual(comMateria.slice(0, 2).sort(), ['t2-a', 't2-b']);
  assert.equal(comMateria.length, 5);
});

test('rodada prefere as questões ainda não feitas', () => {
  const ids = jg.escolherQuestoes(qs, ['T1'], { n: 2, semente: 1, feitas: new Set(['t1-a']) });
  assert.ok(!ids.includes('t1-a'));
});

test('estrelinhas: amarela só para acerto; erro e sem resposta ficam brancas', () => {
  const s = {};
  assert.deepEqual(jg.estrelasPersonagem(s, 'X'), [false, false, false, false, false]);
  assert.equal(jg.registrarRodada(s, 'X', [true, false, true], '2026-12-05'), 2);
  assert.deepEqual(jg.estrelasPersonagem(s, 'X'), [true, false, true, false, false]);
  assert.ok(jg.rodadaFeitaHoje(s, 'X', '2026-12-05'));
  assert.ok(!jg.rodadaFeitaHoje(s, 'X', '2026-12-06'));
});

test('XP da rodada e do baú vem só dos acertos (erro não dá o XP de tentativa)', () => {
  const t = (correta, contexto) => ({ correta, nova: true, contexto, data: '2026-12-05' });
  assert.equal(xpTotal({ tentativas: [t(false, 'personagem'), t(false, 'bau')] }), 0);
  assert.equal(xpTotal({ tentativas: [t(true, 'personagem')] }), XP.acertoNova);
  assert.equal(xpTotal({ tentativas: [t(false, 'banco')] }), XP.tentativa);
});

test('baú liga XP em dobro só no dia em que foi aberto', () => {
  const s = { tentativas: [{ correta: true, nova: true, data: '2026-12-05' }, { correta: true, nova: true, data: '2026-12-04' }], bonus: [{ tipo: 'bau', id: 'b', xp: 15, data: '2026-12-05' }] };
  const antes = xpTotal(s);
  jg.ativarXPDobro(s, '2026-12-05'); jg.ativarXPDobro(s, '2026-12-05');
  assert.deepEqual(s.xpDobro, ['2026-12-05']);
  assert.ok(jg.xpDobroHoje(s, '2026-12-05'));
  assert.equal(xpTotal(s), antes + XP.acertoNova + 15);
});

test('Modo Pegadinha: marcas apontam para questões que existem e explicam a armadilha', () => {
  const ids = new Set(TODAS.map((q) => q.id));
  for (const [id, txt] of Object.entries(PEGADINHAS)) {
    assert.ok(ids.has(id), `questão ${id} não existe`);
    assert.ok(txt.length > 40, `explicação curta em ${id}`);
  }
  const marcadas = jg.questoesPegadinha(marcarPegadinhas([...TODAS]));
  assert.equal(marcadas.length, Object.keys(PEGADINHAS).length);
  assert.ok(marcadas.every((q) => q.armadilha && q.autoria?.validacaoHumana == null));
  assert.ok(marcadas.length >= 10);
});
