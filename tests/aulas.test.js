import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AULAS, QUESTOES_AULAS } from '../sefaz/src/data/aulas.js';
import { REMEDIOS, TRIAGEM, CASOS } from '../sefaz/src/data/aula-const-02.js';
import { DISCIPLINAS, topico } from '../sefaz/src/data/edital-2022.js';
import { FRASES_CRASE } from '../sefaz/src/data/aula-port-05.js';
import { FATOS, MESES, REGIOES } from '../sefaz/src/data/aula-ti-12.js';
import { DOMINIOS, ATIVIDADES } from '../sefaz/src/data/aula-ti-03.js';
import { PROGRAMAS } from '../sefaz/src/data/aula-ti-07.js';
import { CAMADAS, PROTOCOLOS } from '../sefaz/src/data/aula-ti-11.js';
import { rotear } from '../sefaz/src/data/aula-ti-02.js';
import { TRIBUTOS_ANT, dataMinima } from '../sefaz/src/data/aula-trib-05.js';
import { estadoITCMD, QUEM_COBRA } from '../sefaz/src/data/aula-trib-07.js';
import { octal, deOctal, lsString, simbolico } from '../sefaz/src/data/aula-ti-10.js';
import { CASOS_OBRIG, CASOS_CAPAC, ANATOMIA } from '../sefaz/src/data/aula-trib-04.js';
import { EVENTOS, ORDEM_EVENTOS, PAPEIS, RESPONSABILIDADES } from '../sefaz/src/data/aula-ti-05.js';
import { CHAVES, RESULTADO_CHAVE, OBJETIVOS_CRIPTO } from '../sefaz/src/data/aula-ti-09.js';

test('aulas: estrutura completa do padrão (camadas, comparação, exercícios, revisão, referências)', () => {
  for (const a of AULAS) {
    assert.ok(topico(a.topico), `${a.id}: tópico fora da matriz`);
    assert.ok(DISCIPLINAS.some((d) => d.id === a.disciplina));
    for (const k of ['zero', 'melhor', 'prova']) assert.ok(a.camadas[k].length >= 3, `${a.id}: camada ${k}`);
    assert.ok(a.explicacoesAlternativas.length >= 2 && a.exemplos.length >= 3);
    assert.ok(a.analogia.limites.length > 40 && a.analogia.correspondencias.length >= 3, `${a.id}: analogia sem limites ou correspondências`);
    assert.ok(a.visual === null || ['tabela-verdade', 'qual-remedio', 'crase', 'chaves', 'cubo', 'cobit', 'executor', 'camadas', 'gateways', 'sprint', 'obrigacao', 'anterioridade', 'estados', 'permissoes', 'lab'].includes(a.visual), `${a.id}: visual desconhecido`);
    assert.ok(a.exemploResolvido.passos.length >= 4);
    assert.ok(a.errosFrequentes.length >= 3 && a.revisao.length >= 3);
    assert.equal(a.estado, 'em_revisao', 'nenhuma aula aparece como validada sem revisor humano');
    assert.equal(a.autoria.validacaoHumana, null);
    for (const r of a.referencias) { assert.match(r.url, /^https:\/\//); assert.match(r.consulta, /^\d{4}-\d{2}-\d{2}$/); assert.ok(r.trechos.length > 10); }
    for (const qid of [a.exercicioAcompanhado, a.exercicioIndependente, a.exercicioExtra]) {
      const q = QUESTOES_AULAS.find((x) => x.id === qid);
      assert.ok(q, `${a.id}: questão ${qid} ausente`);
      assert.equal(q.skill, a.skill); assert.equal(q.topico, a.topico);
    }
  }
});

test('questões das aulas: 5 alternativas, 1 correta, comentário em todas, pistas graduais, gabarito variado', () => {
  const ids = new Set();
  for (const q of QUESTOES_AULAS) {
    assert.ok(!ids.has(q.id), `id repetido ${q.id}`); ids.add(q.id);
    assert.equal(q.alternativas.length, 5, q.id);
    assert.equal(q.alternativas.filter((x) => x.correta).length, 1, q.id);
    for (const alt of q.alternativas) assert.match(alt.comentario, alt.correta ? /^Correta\./ : /^Incorreta\./, `${q.id}: ${alt.texto}`);
    for (const alt of q.alternativas) assert.ok(alt.comentario.trim().length > 14, `${q.id}: comentário sem explicação em “${alt.texto}”`);
    assert.ok(q.pistas.length >= 3, `${q.id}: pistas`);
    assert.ok(q.simples.length > 30);
  }
  for (const a of AULAS) {
    const pos = [a.exercicioAcompanhado, a.exercicioIndependente, a.exercicioExtra].map((id) => QUESTOES_AULAS.find((q) => q.id === id).alternativas.findIndex((x) => x.correta));
    assert.ok(new Set(pos).size >= 2, `${a.id}: gabaritos na mesma posição`);
  }
});

test('visual de remédios: triagem termina no mandado de segurança (residual) e todos os casos têm resposta válida', () => {
  assert.deepEqual(TRIAGEM.map((t) => t.sim), ['hc', 'hd', 'mi', 'ap', 'ms']);
  for (const c of CASOS) { assert.ok(REMEDIOS[c.certo], c.texto); assert.ok(c.porque.length > 20); }
  assert.ok(new Set(CASOS.map((c) => c.certo)).size === 5, 'os casos cobrem os cinco remédios');
  for (const m of Object.values(REMEDIOS)) assert.match(m.base, /CF, art\. 5º/);
});

test('laboratório da crase: cada frase tem resposta entre as opções, teste e regra', () => {
  assert.ok(FRASES_CRASE.length >= 6);
  for (const f of FRASES_CRASE) { assert.ok(f.opcoes.includes(f.certo), f.antes); assert.ok(f.teste.length > 20 && f.regra.length > 15); }
  const comAcento = FRASES_CRASE.filter((f) => /[àÀ]/.test(f.certo)).length;
  assert.ok(comAcento >= 3 && FRASES_CRASE.length - comAcento >= 3, 'equilíbrio entre casos com e sem crase');
});

test('laboratório das chaves: sigilo = pública do destinatário; assinatura = privada do remetente', () => {
  assert.equal(OBJETIVOS_CRIPTO.sigilo.certo, 'pubB');
  assert.equal(OBJETIVOS_CRIPTO.assinatura.certo, 'privA');
  for (const c of CHAVES) assert.ok(RESULTADO_CHAVE[c.id], c.id);
  assert.deepEqual(CHAVES.filter((c) => RESULTADO_CHAVE[c.id].sigilo).map((c) => c.id), ['pubB']);
  assert.deepEqual(CHAVES.filter((c) => RESULTADO_CHAVE[c.id].assinatura).map((c) => c.id), ['privA']);
});

test('cubo OLAP: 6 meses × 2 regiões × 2 tributos e roll-up preserva o total', () => {
  assert.equal(FATOS.length, MESES.length * REGIOES.length * 2);
  const total = FATOS.reduce((a, f) => a + f.valor, 0);
  const porTri = ['1º tri', '2º tri'].reduce((a, t) => a + FATOS.filter((f) => f.trimestre === t).reduce((b, f) => b + f.valor, 0), 0);
  assert.equal(porTri, total, 'agregar por trimestre não muda o total');
  assert.ok(FATOS.every((f) => f.valor > 0));
});

test('COBIT: 1 domínio de governança (EDM) e 4 de gestão; atividades com domínio válido e cobrindo os 5', () => {
  assert.deepEqual(Object.keys(DOMINIOS), ['EDM', 'APO', 'BAI', 'DSS', 'MEA']);
  assert.deepEqual(Object.entries(DOMINIOS).filter(([, d]) => d.tipo === 'governanca').map(([k]) => k), ['EDM']);
  for (const a of ATIVIDADES) { assert.ok(DOMINIOS[a.certo]); if (a.certo !== 'EDM') assert.match(a.obj, new RegExp(`^${a.certo}\\d{2}`)); }
  assert.equal(new Set(ATIVIDADES.map((a) => a.certo)).size, 5);
  for (const d of Object.values(DOMINIOS)) for (const ex of d.ex) assert.ok(ex.startsWith(Object.keys(DOMINIOS).find((k) => DOMINIOS[k] === d)));
});

test('executor: as saídas simuladas batem com o que o Python imprimiria', () => {
  const saida = (id) => PROGRAMAS.find((p) => p.id === id).passos.at(-1).saida.join(' ');
  assert.equal(saida('fib'), '0 1 1 2 3 5 8', 'igual ao tutorial oficial');
  assert.equal(saida('fib-errado'), '0 1 2 4 8');
  assert.equal(saida('aprov'), '2');
  assert.equal(saida('dobra'), '96 5');
  for (const p of PROGRAMAS) {
    assert.ok(p.previsao.opcoes[p.previsao.certa]);
    for (const s of p.passos) assert.ok(s.linha >= 0 && s.linha < p.linhas.length && s.nota.length > 5, `${p.id}: passo inválido`);
  }
});

test('camadas TCP/IP: quatro camadas na ordem do RFC 1122 e protocolos classificados nelas', () => {
  assert.deepEqual(CAMADAS.map((c) => c.nome), ['Aplicação', 'Transporte', 'Internet', 'Enlace']);
  const de = (n) => PROTOCOLOS.find((p) => p.nome === n).certo;
  assert.equal(de('TCP'), 'tra'); assert.equal(de('UDP'), 'tra'); assert.equal(de('IP'), 'int'); assert.equal(de('ICMP'), 'int'); assert.equal(de('ARP'), 'enl'); assert.equal(de('DNS'), 'apl');
  assert.equal(new Set(PROTOCOLOS.map((p) => p.certo)).size, 4);
});

test('gateways BPMN: XOR = primeira verdadeira; OR = todas as verdadeiras; AND = todas; padrão só sem verdadeiras', () => {
  const v = (aud, doc, fis) => ({ aud, doc, fis });
  assert.deepEqual(rotear('xor', v(true, true, false)).saidas, ['aud']);
  assert.deepEqual(rotear('xor', v(false, true, true)).saidas, ['doc']);
  assert.deepEqual(rotear('xor', v(false, false, false)).saidas, ['pad']);
  assert.deepEqual(rotear('or', v(true, false, true)).saidas, ['aud', 'fis']);
  assert.deepEqual(rotear('or', v(false, false, false)).saidas, ['pad']);
  assert.deepEqual(rotear('and', v(false, false, false)).saidas, ['aud', 'doc', 'fis', 'pad']);
});

test('Scrum: ordem e timeboxes do Guia 2020; responsabilidades cobrindo os três papéis', () => {
  assert.deepEqual(ORDEM_EVENTOS, ['plan', 'daily', 'review', 'retro']);
  assert.deepEqual(ORDEM_EVENTOS.map((id) => EVENTOS.find((e) => e.id === id).timebox), ['até 8 h', '15 min', 'até 4 h', 'até 3 h']);
  for (const r of RESPONSABILIDADES) assert.ok(PAPEIS[r.certo]);
  assert.equal(new Set(RESPONSABILIDADES.map((r) => r.certo)).size, 3);
});

test('obrigação tributária: casos citam o CTN; há principais e acessórias; multa é principal', () => {
  assert.ok(CASOS_OBRIG.some((c) => c.certo === 'principal') && CASOS_OBRIG.some((c) => c.certo === 'acessoria'));
  assert.equal(CASOS_OBRIG.find((c) => /multa/i.test(c.texto)).certo, 'principal');
  for (const c of [...CASOS_OBRIG, ...CASOS_CAPAC]) assert.match(c.porque, /art\. \d+/);
  for (const a of ANATOMIA) assert.match(a.art, /Arts?\. \d+/);
});

test('anterioridade: exceções do art. 150, § 1º, e do art. 195, § 6º, aplicadas corretamente', () => {
  const r = (id, d) => dataMinima(TRIBUTOS_ANT.find((x) => x.id === id), d).data;
  assert.equal(r('icms', '2026-12-20'), '2027-03-21', 'regra geral: vale a data mais tardia (noventena)');
  assert.equal(r('icms', '2026-03-10'), '2027-01-01', 'regra geral: vale a data mais tardia (anual)');
  assert.equal(r('ir', '2026-12-30'), '2027-01-01', 'IR: só anual');
  assert.equal(r('ipi', '2026-09-15'), '2026-12-15', 'IPI: só noventena');
  assert.equal(r('cs', '2026-09-15'), '2026-12-15', 'contribuição social: só noventena');
  assert.equal(r('iof', '2026-05-05'), '2026-05-05', 'IOF: imediata');
  assert.equal(r('ipva-base', '2026-12-30'), '2027-01-01', 'base de cálculo do IPVA: só anual');
  assert.equal(r('ipva-aliq', '2026-12-30'), '2027-03-31', 'alíquota do IPVA: as duas');
  const de = (id) => TRIBUTOS_ANT.find((x) => x.id === id);
  for (const id of ['ii', 'iof', 'ec']) assert.ok(!de(id).anual && !de(id).noventena);
});

test('ITCMD: imóvel → situação do bem; móvel → domicílio do de cujus ou do doador; exterior → lei complementar', () => {
  const b = { ufBem: 'PE', ufFalecido: 'BA', ufInventario: 'SP', ufDoador: 'MG', exterior: false };
  assert.equal(estadoITCMD({ ...b, tipo: 'imovel', evento: 'heranca' }).uf, 'PE');
  assert.equal(estadoITCMD({ ...b, tipo: 'movel', evento: 'heranca' }).uf, 'BA', 'não é o Estado do inventário (redação antiga)');
  assert.equal(estadoITCMD({ ...b, tipo: 'movel', evento: 'doacao' }).uf, 'MG');
  assert.equal(estadoITCMD({ ...b, tipo: 'movel', evento: 'heranca', exterior: true }).uf, null);
  assert.equal(estadoITCMD({ ...b, tipo: 'imovel', evento: 'heranca', exterior: true }).uf, 'PE');
  assert.equal(QUEM_COBRA.find((q) => q.nome.startsWith('ITBI')).certo, 'M');
});

test('permissões Linux: exemplos do manual GNU (4751 e 664), ls -l e ida e volta octal', () => {
  assert.equal(simbolico(deOctal('4751')), 'u=srwx,g=rx,o=x');
  assert.equal(lsString(deOctal('4751')), '-rwsr-x--x');
  assert.equal(simbolico(deOctal('664')), 'u=rw,g=rw,o=r');
  assert.equal(lsString(deOctal('640')), '-rw-r-----');
  assert.equal(lsString(deOctal('1777'), 'd'), 'drwxrwxrwt');
  assert.equal(lsString(deOctal('1776'), 'd'), 'drwxrwxrwT');
  assert.equal(lsString(deOctal('4644')), '-rwSr--r--');
  for (const m of ['0', '600', '644', '755', '2750', '1777']) assert.equal(octal(deOctal(m)), m === '0' ? '000' : m);
  assert.equal(deOctal('0755') && octal(deOctal('0755')), '755');
  assert.equal(deOctal('8'), null);
});

test('aprofundamento: entradas válidas, segundo exemplo resolvido e explicação no nível das aulas piloto', async () => {
  const { APROFUNDAR } = await import('../sefaz/src/data/aprofundar/index.js');
  for (const [id, x] of Object.entries(APROFUNDAR)) {
    const a = AULAS.find((y) => y.id === id);
    assert.ok(a, `${id}: aula inexistente`);
    for (const k of ['zero', 'melhor', 'prova']) for (const t of x[k] || []) assert.ok(t.length > 60, `${id}: item curto em ${k}`);
    assert.ok(x.resolvido2 && x.resolvido2.passos.length >= 4 && x.resolvido2.enunciado.length > 40, `${id}: segundo exemplo resolvido`);
    const tam = JSON.stringify({ c: a.camadas, e: a.explicacoesAlternativas, x: a.exemplos, r: a.exemploResolvido, r2: a.exemploResolvido2 }).length;
    assert.ok(tam >= 3600, `${id}: explicação abaixo do nível mínimo das aulas piloto (${tam} caracteres)`);
  }
});
