import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TREINO_CESGRANRIO as Q } from '../sefaz/src/data/treino/cesgranrio.js';
import { topico } from '../sefaz/src/data/edital-2022.js';

test('simulado Cesgranrio: 40 questões, cinco alternativas, uma certa e comentário em todas', () => {
  assert.equal(Q.length, 40); assert.equal(new Set(Q.map((q) => q.id)).size, 40);
  for (const q of Q) {
    assert.ok(topico(q.topico), q.id); assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    assert.ok(q.alternativas.every((a) => a.comentario.length > 10), q.id);
    assert.equal(new Set(q.alternativas.map((a) => a.texto)).size, 5, q.id);
  }
});
test('simulado Cesgranrio: a certa é a mais longa em no máximo 30% e as letras são variadas', () => {
  const longa = Q.filter((q) => { const c = q.alternativas.find((a) => a.correta).texto.length; return q.alternativas.every((a) => a.correta || a.texto.length < c); }).length;
  assert.ok(longa <= 12, `${longa} de 40`);
  const letras = [0, 0, 0, 0, 0]; for (const q of Q) letras[q.alternativas.findIndex((a) => a.correta)] += 1;
  assert.ok(Math.min(...letras) >= 3 && Math.max(...letras) <= 14, letras.join('/'));
});
