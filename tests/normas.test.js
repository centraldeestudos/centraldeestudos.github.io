// Item 1 do roteiro (10/12/2026): normas posteriores ao edital incorporadas e conferidas no Planalto/CFC.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AULAS } from '../sefaz/src/data/aulas.js';
import { topico } from '../sefaz/src/data/edital-2022.js';

const txt = (t) => JSON.stringify(AULAS.filter((a) => a.topico === t));
const ATUALIZADOS = ['GEST-06', 'TRIB-05', 'TRIB-06', 'TRIB-07', 'TRIB-08', 'TRIB-09', 'CONT-10', 'IGUAL-04', 'IGUAL-07', 'IGUAL-08'];

test('tópicos atualizados não mostram mais o alerta normativo', () => {
  for (const t of ATUALIZADOS) assert.equal(topico(t).alertaNormativo, false, t);
});

test('aulas trazem a redação vigente das normas novas', () => {
  assert.match(txt('GEST-06'), /12\.462/);                 // RDC revogado (art. 193, II)
  assert.match(txt('TRIB-05'), /simplicidade/);            // art. 145, § 3º (EC 132)
  assert.match(txt('TRIB-06'), /CBS/);
  assert.match(txt('TRIB-07'), /IBS/);
  assert.match(txt('IGUAL-04'), /2º-A/);                   // Lei 14.532/2023
  assert.match(txt('IGUAL-07'), /vicária/i);               // Lei 15.384/2026
  assert.match(txt('IGUAL-08'), /15\.410/);                // Lei 9.455, art. 1º, III
  assert.match(txt('CONT-10'), /\(R1\)/);                  // NBC TSP EC (R1) 2026
  assert.doesNotMatch(txt('CONT-10'), /3\.2, 3\.3, 5\.6/);  // itens não confirmados no texto do CFC
  assert.match(txt('IGUAL-07'), /12-D/);                   // monitoração eletrônica (Lei 15.383/2026)
  assert.match(txt('IGUAL-07'), /16-A/);                   // decadência de 12 meses (Lei 15.438/2026)
});

test('nada foi marcado como validado', () => {
  for (const a of AULAS.filter((x) => ATUALIZADOS.includes(x.topico))) assert.notEqual(a.estado, 'validado', a.id);
});
