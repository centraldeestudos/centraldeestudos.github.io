// Banco de treino (item 6 do roteiro): estrutura de cada questão e meta de 30 por assunto nas matérias já trabalhadas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_TREINO } from '../sefaz/src/data/treino/index.js';
import { DISCIPLINAS } from '../sefaz/src/data/edital-2022.js';

const topicos = new Set(DISCIPLINAS.flatMap((d) => d.topicos.map((t) => t.id)));

test('banco de treino: 5 alternativas, 1 correta, comentários e jeito simples', () => {
  for (const q of QUESTOES_TREINO) {
    assert.ok(topicos.has(q.topico), `${q.id}: tópico inexistente`);
    assert.ok(q.skill && !q.skill.startsWith('treino-'), `${q.id}: sem habilidade do assunto`);
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    for (const a of q.alternativas) assert.match(a.comentario, a.correta ? /^Correta\./ : /^Incorreta\./, `${q.id}: comentário`);
    assert.ok(q.simples.length > 30 && q.enunciado.length > 40, q.id);
    assert.equal(q.autoria.validacaoHumana, null);
  }
});

test('banco de treino: gabarito distribuído entre as letras', () => {
  const pos = [0, 0, 0, 0, 0];
  for (const q of QUESTOES_TREINO) pos[q.alternativas.findIndex((a) => a.correta)] += 1;
  const media = QUESTOES_TREINO.length / 5;
  for (const n of pos) assert.ok(n > media * 0.5, `letras desequilibradas: ${pos}`);
});

test('meta do item 6: pelo menos 30 questões por assunto nas matérias concluídas', async () => {
  const { QUESTOES_AULAS } = await import('../sefaz/src/data/aulas.js');
  const { QUESTOES_ESPELHO, LOTES_EXTRA } = await import('../sefaz/src/data/espelho/index.js');
  const { QUESTOES } = await import('../sefaz/src/data/licoes-bd.js');
  const todas = [...QUESTOES, ...QUESTOES_AULAS, ...QUESTOES_ESPELHO, ...LOTES_EXTRA, ...QUESTOES_TREINO];
  const CONCLUIDAS = ['TI', 'TRIB', 'CONT', 'LTBA', 'PORT', 'CONST', 'ADM', 'RLM', 'GEST', 'EST', 'IGUAL']; // acrescente cada matéria quando o lote dela for publicado
  for (const id of CONCLUIDAS) for (const t of DISCIPLINAS.find((d) => d.id === id).topicos) {
    const n = todas.filter((q) => q.topico === t.id).length;
    assert.ok(n >= 30, `${t.id}: ${n} questões`);
  }
});
