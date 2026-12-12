// Item 2 do roteiro (10/12/2026): ADM-04 segue a Lei estadual 6.677/1994 (Bahia), com a Lei 14.803/2024.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AULAS } from '../sefaz/src/data/aulas.js';

const aula = AULAS.find((a) => a.topico === 'ADM-04');
const txt = JSON.stringify(aula);

test('ADM-04 usa o estatuto baiano e deixa a 8.112 só como comparação', () => {
  assert.match(txt, /6\.677/);
  assert.match(txt, /14\.803/);                       // TCD, prescrição e art. 197 (2024)
  assert.match(txt, /relotação/i);                    // art. 49 (não há "redistribuição" na 6.677)
  assert.match(txt, /3 anos/);                        // estágio probatório, art. 27
  assert.match(txt, /180 dias/);                      // prescrição da advertência, art. 203, III
  assert.doesNotMatch(txt, /24 meses no texto da lei/);
  assert.doesNotMatch(txt, /Modelo da Lei 8\.112/);
  assert.ok(aula.referencias.some((r) => /6\.677/.test(r.titulo)));
});

test('ADM-04 segue em revisão', () => {
  assert.notEqual(aula.estado, 'validado');
});

// Item 5 do roteiro (11/12/2026): ADM-03 também segue a Lei 6.677/1994 (arts. 2º, 3º, 175, 176, 181 a 186).
const a03 = AULAS.find((a) => a.topico === 'ADM-03');
const t03 = JSON.stringify(a03);

test('ADM-03 ensina pelo estatuto baiano e deixa a 8.112 só como comparação', () => {
  assert.match(t03, /art\. 175, IV/);                 // dever de obediência
  assert.match(t03, /número certo/);                  // art. 3º da 6.677
  assert.match(t03, /art\. 181/);                     // três esferas
  assert.doesNotMatch(t03, /Texto normativo \(Lei 8\.112/);
  assert.ok(a03.referencias.some((r) => /6\.677/.test(r.titulo)));
  assert.notEqual(a03.estado, 'validado');
});
