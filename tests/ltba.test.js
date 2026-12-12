// Item 5 do roteiro (11/12/2026): Legislação Tributária da Bahia, disciplina complementar (fora da matriz de TI).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AULAS, QUESTOES_AULAS } from '../sefaz/src/data/aulas.js';
import { DISCIPLINAS } from '../sefaz/src/data/edital-2022.js';
import { maxObjetiva } from '../sefaz/src/logic/scoring.js';

const d = DISCIPLINAS.find((x) => x.id === 'LTBA');
const aulas = AULAS.filter((a) => a.disciplina === 'LTBA');

test('LTBA é complementar e não altera a pontuação do edital', () => {
  assert.ok(d && d.complementar && d.questoes === 0 && d.peso === 0);
  const semLtba = DISCIPLINAS.filter((x) => x.id !== 'LTBA');
  assert.equal(maxObjetiva(DISCIPLINAS), maxObjetiva(semLtba));
});

test('cada tópico da LTBA tem aula com lab, 2 exemplos resolvidos, fonte oficial e pelo menos 10 questões', () => {
  for (const t of d.topicos) {
    const a = aulas.find((x) => x.topico === t.id);
    assert.ok(a, `${t.id}: sem aula`);
    assert.equal(a.visual, 'lab', `${t.id}: sem exercício interativo`);
    assert.ok(a.exemploResolvido && a.exemploResolvido2, `${t.id}: exemplos resolvidos`);
    assert.ok(a.referencias.every((r) => /sefaz\.ba\.gov\.br|legislabahia|planalto\.gov\.br/.test(r.url)), `${t.id}: fonte não oficial`);
    assert.ok(QUESTOES_AULAS.filter((q) => q.topico === t.id).length >= 10, `${t.id}: menos de 10 questões`);
    assert.equal(a.estado, 'em_revisao');
  }
});

test('ICMS-BA traz o texto vigente (20,5%, transferências, transição da EC 132)', () => {
  const txt = JSON.stringify(aulas);
  assert.match(txt, /20,5%/);
  assert.match(txt, /§ 9º/);                 // transferência entre estabelecimentos do mesmo titular (Lei 14.971/2024)
  assert.match(txt, /9\/10/);                // ADCT, art. 128
  assert.doesNotMatch(txt, /alíquota interna (padrão )?(é|de) 17%/);
});
