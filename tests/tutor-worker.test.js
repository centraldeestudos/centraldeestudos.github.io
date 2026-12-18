import test from 'node:test';
import assert from 'node:assert/strict';
import { validar, mensagens, SISTEMA } from '../tutor-worker/src/prompt.js';

const q = { tipo: 'questao', id: 'q1@1', enunciado: 'Tributo é...', alternativas: [{ texto: 'sanção' }, { texto: 'prestação pecuniária', correta: true, comentario: 'CTN art. 3º' }], escolha: 0, disciplina: 'Tributário', topico: 'Tributo' };

test('tutor-worker: valida pedido e monta conversa com gabarito', () => {
  assert.equal(validar({ tipo: 'x' }), null);
  assert.equal(validar({ tipo: 'questao', alternativas: [{ texto: 'a' }, { texto: 'b' }] }), null);
  const m = mensagens(validar(q));
  assert.equal(m[0].role, 'user'); assert.match(m[0].content, /Gabarito oficial: B/); assert.match(m[0].content, /O aluno marcou A/); assert.match(m[0].content, /Comentário da plataforma: CTN art. 3º/);
  assert.match(SISTEMA, /Nunca diga que outra alternativa é a correta/);
});

test('tutor-worker: conversa termina em pergunta do aluno e alterna papéis', () => {
  const p = validar({ ...q, historico: [{ role: 'assistant', content: 'Explicação' }, { role: 'system', content: 'hack' }], pergunta: 'E a letra A?' });
  const m = mensagens(p);
  assert.deepEqual(m.map((x) => x.role), ['user', 'assistant', 'user']);
  assert.equal(m[2].content, 'E a letra A?');
});
