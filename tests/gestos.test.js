import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { NOMES_GESTOS } from '../sefaz/src/logic/boneco.js';

test('turma tem pelo menos 15 gestos de corpo inteiro', () => {
  assert.ok(NOMES_GESTOS.length >= 15, `só ${NOMES_GESTOS.length}`);
  for (const g of ['dancar', 'girar', 'acenar', 'pensar', 'cochilar', 'passear', 'cambalhota']) assert.ok(NOMES_GESTOS.includes(g), g);
});

test('gestos respeitam o modo de menos movimento (balões somem)', () => {
  const css = readFileSync(new URL('../sefaz/styles.css', import.meta.url), 'utf8');
  assert.match(css, /data-movimento="reduzido"\] \.personagem \.emote \{ display: none/);
  assert.match(css, /prefers-reduced-motion: reduce\) \{ \.personagem \.emote/);
});
