// Item 3 do roteiro (11/12/2026): auditoria permanente de todas as questões
// (aulas, microlições de BD, espelho, lotes, pegadinhas, labs e perguntas relâmpago).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditar, coletar, NOMES, semelhanca, partes, cortado } from '../scripts/auditar-questoes.mjs';

const dados = coletar();
const problemas = auditar(dados);

test('a auditoria cobre todas as fontes de questões', () => {
  assert.ok(dados.mc.length >= 652, `só ${dados.mc.length} questões de múltipla escolha`);
  assert.ok(dados.aulas.length >= 90 && Object.keys(dados.labs).length >= 76);
});

for (const t of [1, 2, 3, 4, 5, 6, 7]) {
  test(`auditoria ${t}: ${NOMES[t]}`, () => {
    const l = problemas.filter((x) => x.tipo === t).map((x) => `${x.id}: ${x.msg}`);
    assert.deepEqual(l, []);
  });
}

test('os detectores acusam casos ruins', () => {
  const ruim = { q: { id: 'x', enunciado: 'Enunciado de teste suficientemente longo', alternativas: [
    { texto: 'Todas as anteriores', comentario: 'Incorreta. Texto que ficou cortado,' },
    { texto: 'Pela Lei 8.666/1993, a modalidade é o convite', comentario: 'Correta. Errou.', correta: true },
    { texto: 'pela lei 8.666/1993, a modalidade é o convite.', comentario: 'Incorreta. Ok.' },
  ] }, fonte: 'teste' };
  const p = auditar({ ...dados, mc: [ruim, ruim] });
  for (const t of [2, 4, 5, 6, 7]) assert.ok(p.some((x) => x.tipo === t && x.id === 'x'), `tipo ${t} não detectado`);
  const contra = auditar({ ...dados, mc: [{ q: { ...ruim.q, alternativas: [{ texto: 'a', comentario: 'Incorreta. x.', correta: true }, { texto: 'b', comentario: 'Correta. y.' }] }, fonte: 't' }] });
  assert.ok(contra.some((x) => x.tipo === 3) && contra.some((x) => x.tipo === 1) === false);
  assert.equal(semelhanca('abc', 'abc'), 1);
  assert.equal(partes('a, b e c'), partes('c, a e b'));
  assert.notEqual(partes('0,1'), partes('1,0'));
  assert.ok(cortado('termina com vírgula,') && !cortado('Frase completa.'));
});
