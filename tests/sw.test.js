// O cache offline (sw.js) precisa listar todo módulo JS do app; senão, sem internet, a importação falha e o app não abre.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

test('sw.js guarda no cache todos os módulos de sefaz/src', () => {
  const raiz = fileURLToPath(new URL('../sefaz/', import.meta.url));
  const sw = readFileSync(join(raiz, 'sw.js'), 'utf8');
  const falta = [];
  const andar = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) andar(p); else if (p.endsWith('.js') && !sw.includes(`'./${relative(raiz, p)}'`)) falta.push(relative(raiz, p)); } };
  andar(join(raiz, 'src'));
  assert.deepEqual(falta, []);
});
