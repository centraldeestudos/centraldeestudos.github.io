import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_ESPELHO, LOTES_EXTRA } from '../sefaz/src/data/espelho/index.js';
import { QUESTOES_TREINO } from '../sefaz/src/data/treino/index.js';
import { QUESTOES } from '../sefaz/src/data/licoes-bd.js';
import { PROVAS } from '../sefaz/src/data/provas.js';
import { DISCIPLINAS, topico } from '../sefaz/src/data/edital-2022.js';
import { pontuar } from '../sefaz/src/logic/scoring.js';

test('espelho: 70 questões com a distribuição exata da matriz 2022', () => {
  assert.equal(QUESTOES_ESPELHO.length, 70);
  for (const d of DISCIPLINAS) {
    assert.equal(QUESTOES_ESPELHO.filter((q) => q.disciplina === d.id).length, d.questoes, d.id);
  }
});

test('espelho: cada questão espelha uma questão diferente da prova (1 a 70), em ordem', () => {
  const nums = QUESTOES_ESPELHO.map((q) => q.origem.questao);
  assert.deepEqual(nums, Array.from({ length: 70 }, (_, i) => i + 1));
  for (const q of QUESTOES_ESPELHO) assert.equal(q.origem.prova, 'sefaz-ba-2022-ti');
});

test('espelho: ordem das disciplinas igual à prova real', () => {
  const blocos = [['PORT', 1, 7], ['CONST', 8, 12], ['ADM', 13, 17], ['TRIB', 18, 22], ['CONT', 23, 27], ['EST', 28, 32], ['IGUAL', 33, 35], ['TI', 36, 55], ['GEST', 56, 63], ['RLM', 64, 70]];
  for (const [disc, ini, fim] of blocos) {
    for (let n = ini; n <= fim; n++) assert.equal(QUESTOES_ESPELHO[n - 1].disciplina, disc, `Q${n}`);
  }
});

test('espelho: 5 alternativas, 1 correta, comentário em todas e explicação simples', () => {
  for (const q of QUESTOES_ESPELHO) {
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => {
      assert.ok(a.texto && a.texto.length > 1, `${q.id}/${i} sem texto`);
      assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i} comentário`);
      assert.ok(a.comentario.length > 25, `${q.id}/${i} comentário curto`);
    });
    assert.ok(q.simples && q.simples.length > 40, `${q.id} sem explicação simples`);
    assert.ok(topico(q.topico), `${q.id}: tópico ${q.topico} fora do edital`);
    assert.equal(topico(q.topico).disciplina.id, q.disciplina, `${q.id}: tópico de outra disciplina`);
    assert.equal(q.autoria.tipo, 'autoral-espelho');
    assert.equal(q.autoria.validacaoHumana, null, 'não marcar validado sem revisor');
  }
});

test('espelho: ids únicos e sem colisão com as questões das lições', () => {
  const ids = [...QUESTOES, ...QUESTOES_ESPELHO, ...LOTES_EXTRA, ...QUESTOES_TREINO].map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('espelho: gabaritos variados (sem padrão fixo de letra)', () => {
  const cont = [0, 0, 0, 0, 0];
  for (const q of QUESTOES_ESPELHO) cont[q.alternativas.findIndex((a) => a.correta)] += 1;
  assert.ok(cont.every((c) => c >= 5), `distribuição de letras: ${cont.join(',')}`);
  assert.ok(Math.max(...cont) <= 30, `letra concentrada demais: ${cont.join(',')}`);
});

test('espelho: simulado integral todo certo = 175; só específicas certas = 105', () => {
  const tudo = QUESTOES_ESPELHO.map((q) => ({ disciplina: q.disciplina, correta: true }));
  assert.equal(pontuar(DISCIPLINAS, tudo, { modo: 'integral' }).pontos, 175);
  const esp = QUESTOES_ESPELHO.map((q) => ({ disciplina: q.disciplina, correta: ['TI', 'GEST', 'RLM'].includes(q.disciplina) }));
  assert.equal(pontuar(DISCIPLINAS, esp, { modo: 'integral' }).pontos, 105);
});

test('espelho: cálculos de Estatística e RLM conferem', () => {
  const corr = (id) => QUESTOES_ESPELHO.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  assert.equal(corr('esp-est-01'), `${(0 * 0.1 + 2 * 0.3 + 4 * 0.4 + 8 * 0.2).toFixed(1).replace('.', ',')}.`);
  assert.equal(corr('esp-est-02'), '0,375.'); // C(3,2)/8
  assert.ok(corr('esp-est-04').includes('46,08') && corr('esp-est-04').includes('53,92')); // 50 ± 1,96·20/10
  assert.equal(corr('esp-est-05'), '4.'); // 16/4
  assert.equal(corr('esp-rlm-01'), '48 cm.'); // 3·2(12+4) − 4·12
  const mult = (k) => Math.floor(30 / k);
  assert.equal(corr('esp-rlm-04'), `${mult(2) + mult(3) - mult(6)}.`);
  assert.equal(corr('esp-rlm-05'), `${6 * 6 + 1}.`);
  assert.equal(corr('esp-rlm-06'), `${(10 * 6) / 2} cm².`);
  assert.equal(corr('esp-rlm-07'), '4.'); // 1 + C(3,2)
});

test('catálogo: provas com banca, ano e status; BA 2022 TI disponível', () => {
  assert.ok(PROVAS.length >= 10);
  for (const p of PROVAS) assert.ok(p.id && p.banca && p.ano && p.cargo && ['disponivel', 'planejado'].includes(p.espelho), p.id);
  const ba = PROVAS.find((p) => p.id === 'sefaz-ba-2022-ti');
  assert.equal(ba.espelho, 'disponivel');
  assert.deepEqual(ba.anuladas, [9, 20, 50]);
});

test('lote SEFAZ-MA 2016 TI: 25 questões de Informática (Q46–Q70), completas e comentadas', () => {
  const ma = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-ma-2016-ti' && q.disciplina === 'TI');
  assert.equal(ma.length, 25);
  assert.deepEqual(ma.map((q) => q.origem.questao), Array.from({ length: 25 }, (_, i) => 46 + i));
  for (const q of ma) {
    assert.equal(q.disciplina, 'TI');
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
    assert.equal(topico(q.topico).disciplina.id, 'TI', q.id);
  }
  const cont = [0, 0, 0, 0, 0];
  for (const q of ma) cont[q.alternativas.findIndex((a) => a.correta)] += 1;
  assert.ok(Math.max(...cont) <= 10, `letras: ${cont.join(',')}`);
  const corr = (id) => ma.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  assert.equal(corr('ma16-ti-08'), `${Math.trunc(7 / 2)} ${7 % 2}`);
  assert.equal(corr('ma16-ti-09'), `${[1, 2, 3, 4, 5, 6].filter((i) => i % 2 === 1).reduce((a, b) => a + b)}`);
  assert.equal(corr('ma16-ti-10'), '−128 a 127.');
});

test('lote SEFAZ-MA 2016 Contabilidade: 10 questões (Q36–Q45) com cálculos conferidos', () => {
  const c = LOTES_EXTRA.filter((q) => q.disciplina === 'CONT' && q.origem.prova === 'sefaz-ma-2016-ti');
  assert.equal(c.length, 10);
  assert.deepEqual(c.map((q) => q.origem.questao), Array.from({ length: 10 }, (_, i) => 36 + i));
  for (const q of c) {
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.equal(topico(q.topico).disciplina.id, 'CONT', q.id);
    assert.ok(q.simples.length > 40, q.id);
  }
  const brl = (n) => `R$ ${n.toLocaleString('pt-BR')}`;
  const corr = (id) => c.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  assert.ok(corr('ma16-cont-02').startsWith(brl(500000 - 20000 - 5000 - 75000 - 220000)));
  const d1 = (500000 - 50000) / 10; const d2 = (500000 - d1 - 30000) / 5;
  assert.ok(corr('ma16-cont-03').startsWith(brl(d1 + d2)));
  assert.ok(corr('ma16-cont-04').startsWith(brl(300000 - Math.max(250000, 270000))));
  assert.ok(corr('ma16-cont-05').startsWith(`${brl(100000 * 1.01)} e ${brl(196000)}`));
  assert.ok(corr('ma16-cont-06').startsWith(brl(400000 + 6000 + 4000 + 20000)));
  assert.ok(corr('ma16-cont-08').includes(`${(0.25 * 200000 - 0.6 * 100000) < 0 ? 'R$ 10.000 negativo' : ''}`));
  assert.ok(corr('ma16-cont-09').startsWith(brl(20000 + 50000 + 40000)));
  const compras = 500000 + 60000 - 40000;
  assert.ok(corr('ma16-cont-10').startsWith(brl(70000 + compras - 50000)));
});

test('lote SEFAZ-BA 2022 outras áreas: 15 questões só de disciplinas da matriz de TI', () => {
  const at = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-ba-2022-at');
  const af = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-ba-2022-af');
  assert.equal(at.length, 10); assert.equal(af.length, 5);
  assert.deepEqual(at.map((q) => q.origem.questao), [61, 62, 63, 64, 65, 66, 67, 68, 69, 70]);
  assert.deepEqual(af.map((q) => q.origem.questao), [66, 67, 68, 69, 70]);
  for (const q of [...at, ...af]) {
    assert.ok(['TI', 'RLM'].includes(q.disciplina), `${q.id}: disciplina fora da matriz de TI`);
    assert.equal(topico(q.topico).disciplina.id, q.disciplina, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(!/anteriores/i.test(q.alternativas.map((a) => a.texto).join(' ')), `${q.id}: alternativa que depende da ordem`);
  }
  const corr = (id) => at.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  // par ou ímpar com 1..3 dedos: somas pares
  let pares = 0; for (let a = 1; a <= 3; a++) for (let b = 1; b <= 3; b++) if ((a + b) % 2 === 0) pares++;
  assert.equal(corr('ba22at-rlm-02'), `${pares}/9.`);
  assert.equal(corr('ba22at-rlm-05'), `${(45 / 3) * 2 / 3}`);
});

test('lote SEFAZ-RJ (FGV): 16 questões da matriz de TI com cálculos conferidos', () => {
  const rj = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rj-2011-af' && ['TI', 'GEST', 'EST'].includes(q.disciplina));
  assert.equal(rj.length, 16);
  assert.equal(new Set(rj.map((q) => q.origem.questao)).size, 16);
  for (const q of rj) {
    assert.ok(['TI', 'GEST', 'EST'].includes(q.disciplina), q.id);
    assert.equal(topico(q.topico).disciplina.id, q.disciplina, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
  }
  const corr = (id) => rj.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  const m = 1.96 * 8 / Math.sqrt(64);
  assert.equal(corr('rj11-est-01'), `[${(100 - m).toFixed(2).replace('.', ',')} ; ${(100 + m).toFixed(2).replace('.', ',')}].`);
  assert.equal(corr('rj11-est-02'), `${(-20 / (10 * 5)).toString().replace('.', ',').replace('-', '−')}.`);
});

test('lote SEFAZ-RJ Prova 1 — Português e Direito: 23 questões completas', () => {
  const l = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rj-2011-af' && ['PORT', 'CONST', 'ADM', 'TRIB'].includes(q.disciplina));
  assert.equal(l.length, 23);
  const cont = (d) => l.filter((q) => q.disciplina === d).length;
  assert.deepEqual([cont('PORT'), cont('CONST'), cont('ADM'), cont('TRIB')], [10, 5, 7, 1]);
  const todasRj = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rj-2011-af');
  assert.equal(new Set(todasRj.map((q) => q.origem.questao)).size, todasRj.length, 'cada questão original espelhada uma vez');
  for (const q of l) {
    assert.equal(topico(q.topico).disciplina.id, q.disciplina, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
  }
  const crase = l.find((q) => q.id === 'rj11-port-10');
  assert.equal(crase.alternativas.find((a) => a.correta).texto, 'Dois.');
  assert.deepEqual(crase.alternativas.map((a) => a.texto), ['Nenhum.', 'Um.', 'Dois.', 'Três.', 'Quatro.'], 'ordem natural mantida');
});

test('lote SEFAZ-RJ Prova 2 — Tributário e Contabilidade: 19 questões, prova registrada à parte', () => {
  const l = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rj-2011-af-p2');
  assert.equal(l.length, 19);
  assert.equal(l.filter((q) => q.disciplina === 'TRIB').length, 14);
  assert.equal(l.filter((q) => q.disciplina === 'CONT').length, 5);
  assert.equal(new Set(l.map((q) => q.origem.questao)).size, 19, 'cada questão da P2 espelhada uma vez');
  assert.ok(PROVAS.find((p) => p.id === 'sefaz-rj-2011-af-p2'), 'Prova 2 no catálogo');
  for (const q of l) {
    assert.equal(topico(q.topico).disciplina.id, q.disciplina, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
  }
});

test('lote SEFAZ-MA 2016 P1 — Conhecimentos Gerais: 27 questões com cálculos conferidos', () => {
  const l = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-ma-2016-ti-p1');
  assert.equal(l.length, 27);
  const cont = (d) => l.filter((q) => q.disciplina === d).length;
  assert.deepEqual([cont('PORT'), cont('RLM'), cont('ADM'), cont('CONST'), cont('IGUAL')], [7, 10, 5, 4, 1]);
  assert.equal(new Set(l.map((q) => q.origem.questao)).size, 27, 'cada questão da P1 espelhada uma vez');
  assert.ok(PROVAS.find((p) => p.id === 'sefaz-ma-2016-ti-p1' && p.rotulo), 'P1 no catálogo com rótulo');
  for (const q of l) {
    assert.equal(topico(q.topico).disciplina.id, q.disciplina, q.id);
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
  }
  const corr = (id) => l.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  const [A, B, C] = [10 ** 4, 26 ** 3, 26 * 26 * 100];
  assert.ok(A < B && B < C); assert.equal(corr('ma16p1-rlm-01'), 'A; B; C.');
  assert.equal(corr('ma16p1-rlm-02'), `${(250 / A * 100).toString().replace('.', ',')}%.`);
  let n = 1, t = 1 / 3; while (t <= 100) { t *= 3; n++; } assert.equal(corr('ma16p1-rlm-03'), `${n}.`);
  assert.equal(corr('ma16p1-rlm-05'), `${20 * 30 / 25} dias.`);
  assert.equal(corr('ma16p1-rlm-06'), `${(18 / 4 - 12 / 3).toString().replace('.', ',')}.`);
  const media = (5 * 4 + 4 * 3 + 3 * 2 + 1) / 10;
  assert.equal(corr('ma16p1-rlm-07'), `${(5 - media).toFixed(1).replace('.', ',')}.`);
  assert.equal(corr('ma16p1-rlm-08'), `${180 / 9 * 4} processos.`);
});

test('lote SEFAZ-RS 2019 Bloco I — TI: 25 questões, versões atuais de ITIL e COBIT', () => {
  const l = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rs-2019-afre' && q.disciplina === 'TI');
  assert.equal(l.length, 25);
  assert.deepEqual(l.map((q) => q.origem.questao), Array.from({ length: 25 }, (_, i) => 55 + i));
  assert.ok(PROVAS.find((p) => p.id === 'sefaz-rs-2019-afre' && p.espelho === 'disponivel' && p.rotulo), 'Bloco I no catálogo');
  for (const q of l) {
    assert.equal(q.disciplina, 'TI', q.id);
    assert.equal(topico(q.topico).disciplina.id, 'TI', q.id);
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
    assert.ok(!/ITIL v3|COBIT 5/.test(q.enunciado), `${q.id}: ensina pela versão da matriz`);
  }
});

test('lote SEFAZ-RS 2019 Bloco I — RLM: 17 questões com cálculos conferidos', () => {
  const l = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rs-2019-afre' && q.disciplina === 'RLM');
  assert.equal(l.length, 17);
  const todas = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rs-2019-afre');
  assert.equal(new Set(todas.map((q) => q.origem.questao)).size, todas.length, 'cada questão do Bloco I espelhada uma vez');
  assert.ok(l.every((q) => q.origem.questao >= 81 && q.origem.questao <= 100 && ![95, 97, 99].includes(q.origem.questao)));
  for (const q of l) {
    assert.equal(topico(q.topico).disciplina.id, 'RLM', q.id);
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
  }
  const corr = (id) => l.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  const br = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  assert.equal(corr('rs19-rlm-01'), `${6 * 5 / 2}.`);
  assert.ok(corr('rs19-rlm-02').includes('1,5√3') && Math.abs(1.5 / Math.tan(Math.PI / 6) - 1.5 * Math.sqrt(3)) < 1e-9);
  assert.equal(corr('rs19-rlm-04'), `${Math.sqrt(8 * 18)} cm².`);
  assert.equal(corr('rs19-rlm-06'), `${(Math.sqrt(6250 / 4000) - 1) * 100}%.`);
  assert.equal(corr('rs19-rlm-07'), `R$ ${br(1030 + 1030 / 1.03)}.`);
  assert.equal(corr('rs19-rlm-08'), `${7 + -1}.`);
  assert.equal(corr('rs19-rlm-09'), `R$ ${(3000 * (1 - 0.02 * 3)).toLocaleString('pt-BR')}.`);
  assert.equal(corr('rs19-rlm-10'), `${String(6 * (450 / 240) * (8 / 10) * (5 / 6)).replace('.', ',')} dias.`);
  // fila: simula a única configuração consistente
  const fila = [true]; for (let i = 1; i < 50; i++) fila.push(!fila[i - 1]); // true = sonegador
  assert.ok(fila[0] && fila.slice(1).some((s) => !s), 'a 1ª mente');
  assert.equal(corr('rs19-rlm-11'), `${fila.filter(Boolean).length}.`);
  assert.equal(corr('rs19-rlm-14'), `${120 / 4 + 1}ª a voltar.`);
  let max = 0; for (let c = 0; c <= 30; c++) { const e = 3 * c - 50; if (e >= 0 && c + e <= 30) max = c; }
  assert.equal(corr('rs19-rlm-16'), `${max}.`);
  assert.equal(corr('rs19-rlm-17'), `${24 * 2 / 8} empresas.`);
});

test('lote SEFAZ-RS 2019 Bloco I — Português: 26 questões sobre textos próprios', () => {
  const l = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rs-2019-afre' && q.disciplina === 'PORT');
  assert.equal(l.length, 26);
  assert.deepEqual(l.map((q) => q.origem.questao), Array.from({ length: 26 }, (_, i) => i + 1));
  const todas = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rs-2019-afre');
  assert.equal(new Set(todas.map((q) => q.origem.questao)).size, todas.length);
  for (const q of l) {
    assert.equal(topico(q.topico).disciplina.id, 'PORT', q.id);
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
    assert.ok(!/Pixis|Liszt|guerra fiscal|Hobbes/.test(q.enunciado), `${q.id}: texto de apoio próprio`);
  }
});

test('lote SEFAZ-RS 2019 Bloco II: 55 questões, prova registrada à parte, cálculos conferidos', () => {
  const l = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-rs-2019-afre-b2');
  assert.equal(l.length, 55);
  const cont = (d) => l.filter((q) => q.disciplina === d).length;
  assert.deepEqual([cont('CONT'), cont('ADM'), cont('CONST'), cont('TRIB')], [11, 10, 8, 26]);
  assert.equal(new Set(l.map((q) => q.origem.questao)).size, 55, 'cada questão do Bloco II espelhada uma vez');
  assert.ok(l.every((q) => ![16, 47, 70].includes(q.origem.questao)), 'questões de gabarito discutível ficam fora');
  assert.ok(PROVAS.find((p) => p.id === 'sefaz-rs-2019-afre-b2' && p.rotulo), 'Bloco II no catálogo');
  for (const q of l) {
    assert.equal(topico(q.topico).disciplina.id, q.disciplina, q.id);
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
    assert.ok(!/tomada de preço|Lei nº 8\.666/i.test(q.alternativas.find((a) => a.correta).texto), `${q.id}: licitação pela lei nova`);
  }
  const corr = (id) => l.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  const brl = (n) => `R$ ${n.toLocaleString('pt-BR')}.`;
  assert.equal(corr('rs19b2-cont-02'), brl((1000 - 100) + 200 + 500));
  assert.equal(corr('rs19b2-cont-05'), brl(40000 + 120000 - (200000 - 90000)));
  assert.equal(corr('rs19b2-cont-08'), brl(200000 - 2 * ((200000 - 20000) / 10) * 1.5));
  assert.ok(corr('rs19b2-cont-09').includes(`R$ ${(80000 - Math.max(70000, 75000)).toLocaleString('pt-BR')}`));
  assert.ok(corr('rs19b2-cont-11').includes(`${(212000 - 200000).toLocaleString('pt-BR')}`));
});

test('lote SEFAZ-SP 2010 (FCC): 39 questões, anuladas fora, cálculos conferidos', () => {
  const l = LOTES_EXTRA.filter((q) => q.origem.prova === 'sefaz-sp-2010-tefe');
  assert.equal(l.length, 39);
  const cont = (d) => l.filter((q) => q.disciplina === d).length;
  assert.deepEqual([cont('PORT'), cont('RLM'), cont('CONST') + cont('IGUAL'), cont('GEST'), cont('TRIB')], [12, 9, 10, 1, 7]);
  assert.equal(new Set(l.map((q) => q.origem.questao)).size, 39);
  assert.ok(l.every((q) => ![71, 72, 74].includes(q.origem.questao)), 'anuladas e superada ficam fora');
  assert.ok(PROVAS.find((p) => p.id === 'sefaz-sp-2010-tefe' && p.espelho === 'disponivel'));
  for (const q of l) {
    assert.equal(topico(q.topico).disciplina.id, q.disciplina, q.id);
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    q.alternativas.forEach((a, i) => assert.ok(a.correta ? a.comentario.startsWith('Correta') : a.comentario.startsWith('Incorreta'), `${q.id}/${i}`));
    assert.ok(q.simples.length > 40, q.id);
  }
  const corr = (id) => l.find((q) => q.id === id).alternativas.find((a) => a.correta).texto;
  const raizes = [7, -1].map((s) => (7 + s * Math.sqrt(49 + 32)) / 4);
  assert.ok(raizes[0] * raizes[1] < 0); assert.equal(corr('sp10-rlm-01'), 'têm sinais opostos.');
  const nota = 630 / 15; const real = Number(String(nota).split('').reverse().join(''));
  assert.equal(corr('sp10-rlm-02'), `R$ ${(real * 15).toFixed(2).replace('.', ',')}.`);
  let t = 0, a = 20, b = 8; while (a !== b) { a += 1; b += 3; t += 10; } assert.equal(corr('sp10-rlm-03'), `${8 + Math.floor(t / 60)}h${String(t % 60).padStart(2, '0')}.`);
  const op = (x, y) => 3 * x - y; assert.ok(op(5, 4) === 11 && op(7, 2) === 19 && op(10, 9) === 21 && op(4, 12) === 0 && op(6, 5) === 13);
  let M = 0; for (let m = 1; m < 80; m++) if (5 * m === 3 * (80 - m)) M = m; const T = 80 - M;
  assert.equal((2 * M / 3 + 3 * T / 5) - (M / 3 + 2 * T / 5), 20);
  assert.equal(corr('sp10-rlm-06'), `R$ ${(2000 * 1.10 + 2000 * 1.05 ** 2).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}.`);
  const fav = [0, 2, 4, 6, 8].filter((d) => ![2, 5, 8].includes(d)).length; assert.equal(corr('sp10-rlm-07'), `${fav * 10}%.`);
  let tot = 0; for (let h = 1; h < 10; h++) for (let m = 1; m < 10; m++) if (m === 2 * (h - 1) && h === m - 1) tot = h + m;
  assert.equal(corr('sp10-rlm-09'), `${tot} filhos.`);
});
