import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LICOES, etapasDa } from '../src/data/licoes-bd.js';

// ---------- microetapas ----------
test('microetapas: lição 1 tem toque, checagem, conceito e as duas questões registradas', () => {
  const l = LICOES[0];
  const tipos = etapasDa(l).map((e) => e.tipo);
  for (const t of ['toque', 'checagem', 'conceito', 'analogia', 'exemplo']) assert.ok(tipos.includes(t), t);
  assert.deepEqual(etapasDa(l).filter((e) => e.tipo === 'questao').map((e) => e.papel), ['tentativa', 'aplicacao']);
  // o nome técnico só aparece depois da descoberta: a primeira etapa é concreta (tabela)
  assert.equal(tipos[0], 'toque');
});

test('microetapas: cada "toque" tem resposta válida e feedback para todas as colunas erradas', () => {
  for (const l of LICOES) for (const e of etapasDa(l)) {
    if (e.tipo !== 'toque') continue;
    const n = e.tabela.colunas.length;
    assert.ok(e.correta >= 0 && e.correta < n);
    for (let c = 0; c < n; c++) if (c !== e.correta) assert.ok(e.erros[c]?.[0] && e.erros[c]?.[1], `coluna ${c} sem feedback`);
    for (const r of e.tabela.linhas) assert.equal(r.length, n, 'linha com número de células errado');
    // a coluna correta da PK não pode ter repetição; colunas erradas devem mostrar repetição (é o que ensina)
    const vals = (c) => e.tabela.linhas.map((r) => r[c]);
    if (e.conceito.titulo.includes('primária')) {
      assert.equal(new Set(vals(e.correta)).size, e.tabela.linhas.length, 'PK com repetição');
      for (let c = 0; c < n; c++) if (c !== e.correta) assert.ok(new Set(vals(c)).size < e.tabela.linhas.length, `coluna ${c} deveria repetir`);
    }
    if (e.conceito.titulo.includes('estrangeira')) {
      const pks = new Set(e.contexto.linhas.map((r) => r[0]));
      assert.ok(vals(e.correta).every((v) => pks.has(v)), 'FK aponta para valor inexistente na tabela de referência');
      assert.ok(new Set(vals(e.correta)).size < e.tabela.linhas.length, 'exemplo deve mostrar que FK pode repetir');
    }
  }
});

test('microetapas: checagens têm exatamente uma opção correta e feedback em todas', () => {
  for (const l of LICOES) for (const e of etapasDa(l)) {
    if (e.tipo !== 'checagem') continue;
    assert.equal(e.opcoes.filter((o) => o.correta).length, 1);
    for (const o of e.opcoes) assert.ok(o.feedback.length > 20);
  }
});

test('microetapas: lição 2 também começa pelo concreto e cobre 1:N, N:N, 1:1 e obrigatoriedade', () => {
  const e = etapasDa(LICOES[1]);
  assert.equal(e[0].tipo, 'toque');
  const texto = JSON.stringify(e);
  for (const k of ['1:N', 'N:N', '1:1', 'NOT NULL', 'UNIQUE']) assert.ok(texto.includes(k), k);
  // no passo N:N, a coluna correta (atributo do par) não repete; as FKs repetem
  const nn = e.find((x) => x.tipo === 'toque' && x.conceito.titulo.includes('N:N'));
  const vals = (c) => nn.tabela.linhas.map((r) => r[c]);
  for (let c = 0; c < nn.tabela.colunas.length; c++) if (c !== nn.correta) assert.ok(new Set(vals(c)).size < nn.tabela.linhas.length, `FK ${c} deveria repetir`);
});

test('microetapas: lição sem etapas próprias vira uma ideia por tela', () => {
  const l = { ...LICOES[1], etapas: undefined };
  const conceitos = etapasDa(l).filter((e) => e.tipo === 'conceito');
  assert.equal(conceitos.length, l.explicacao.length);
  for (const c of conceitos) assert.equal(c.texto.length, 1);
});

// ---------- contraste (WCAG 2.2) calculado a partir do CSS ----------
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
function tokens(bloco) {
  const m = {}; for (const [, k, v] of bloco.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)) m[k] = v; return m;
}
const claro = tokens(css.slice(css.indexOf(':root {'), css.indexOf(':root[data-tema="escuro"]')));
const escuro = tokens(css.slice(css.indexOf(':root[data-tema="escuro"]'), css.indexOf('@media (prefers-color-scheme')));
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const PARES_TEXTO = [['text', 'bg'], ['text', 'surface'], ['text-2', 'surface'], ['text-2', 'surface-2'], ['muted', 'surface'], ['muted', 'bg'], ['muted', 'surface-2'],
  ['primary', 'surface'], ['primary', 'bg'], ['primary', 'surface-2'], ['on-accent', 'accent'], ['on-soft', 'primary-soft'], ['on-teal-soft', 'teal-soft'], ['teal', 'surface'], ['info', 'surface'], ['on-ok', 'surface'], ['on-ok', 'ok-soft'], ['on-bad', 'bad-soft'], ['on-warn', 'warn-soft'], ['warn', 'warn-soft']];

for (const [nome, t] of [['claro', claro], ['escuro', escuro]]) {
  test(`contraste ${nome}: texto normal ≥ 4,5:1; foco e bordas de estado ≥ 3:1`, () => {
    for (const [a, b] of PARES_TEXTO) {
      assert.ok(t[a] && t[b], `token ausente ${a}/${b}`);
      const r = ratio(t[a], t[b]);
      assert.ok(r >= 4.5, `${a} sobre ${b}: ${r.toFixed(2)}:1`);
    }
    for (const [a, b] of [['focus', 'bg'], ['focus', 'surface'], ['ok', 'surface'], ['bad', 'surface'], ['primary', 'surface']]) {
      const r = ratio(t[a], t[b]);
      assert.ok(r >= 3, `${a} sobre ${b}: ${r.toFixed(2)}:1`);
    }
  });
}

test('contraste: textos da capa (petróleo) legíveis nos dois temas', () => {
  for (const t of [claro, escuro]) for (const k of ['hero-a', 'hero-b']) {
    assert.ok(ratio('#ffffff', t[k]) >= 4.5, `branco sobre ${k}: ${ratio('#ffffff', t[k]).toFixed(2)}`);
    assert.ok(ratio(claro['hero-accent'], t[k]) >= 3, `laranja da capa (texto grande) sobre ${k}`);
    assert.ok(ratio(claro.mint, t[k]) >= 4.5, `menta sobre ${k}`);
  }
});
