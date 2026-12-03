import { test } from 'node:test';
import assert from 'node:assert/strict';
import { empacotar, desempacotar, mesclar, migrarDoFragmento } from '../sefaz/src/logic/migrar.js';
import { memoryBackend } from '../sefaz/src/logic/store.js';

const dadosAntigos = () => ({ 'cde:v1:perfis': JSON.stringify([{ id: 'abc123def456', nome: 'Ana Júlia' }]), 'cde:v1:p:abc123def456:estado': JSON.stringify({ xp: 40, nome: 'Ação' }), 'cde:v1:atual': '"abc123def456"' });

test('migração: empacota e desempacota com acentos, sem perder nada', () => {
  const d = dadosAntigos();
  assert.deepEqual(desempacotar(empacotar(d)), d);
  assert.match(empacotar(d), /^[A-Za-z0-9_-]+$/, 'seguro para o fragmento da URL');
});

test('migração: traz perfis novos e nunca sobrescreve um perfil que já existe aqui', () => {
  const ls = memoryBackend();
  ls.setItem('cde:v1:perfis', JSON.stringify([{ id: 'zzz999zzz999', nome: 'Já aqui' }]));
  ls.setItem('cde:v1:p:zzz999zzz999:estado', '"local"');
  const d = { ...dadosAntigos(), 'cde:v1:p:zzz999zzz999:estado': '"antigo"', 'cde:v1:perfis': JSON.stringify([{ id: 'abc123def456', nome: 'Ana Júlia' }, { id: 'zzz999zzz999', nome: 'Antigo' }]) };
  assert.equal(mesclar(d, ls), 1);
  assert.equal(JSON.parse(ls.getItem('cde:v1:perfis')).length, 2);
  assert.equal(ls.getItem('cde:v1:p:zzz999zzz999:estado'), '"local"');
  assert.equal(JSON.parse(ls.getItem('cde:v1:p:abc123def456:estado')).xp, 40);
});

test('migração: lê o fragmento, limpa a URL e ignora pacote inválido sem quebrar', () => {
  const ls = memoryBackend(); let url = null;
  const hist = { replaceState: (a, b, u) => { url = u; } };
  assert.equal(migrarDoFragmento({ hash: `#migrar=${empacotar(dadosAntigos())}`, pathname: '/sefaz/', search: '' }, ls, hist), 1);
  assert.equal(url, '/sefaz/#/hoje');
  assert.equal(migrarDoFragmento({ hash: '#migrar=@@@', pathname: '/sefaz/', search: '' }, ls, hist), null);
  assert.equal(migrarDoFragmento({ hash: '#migrar=bm9wZQ', pathname: '/sefaz/', search: '' }, ls, hist), -1);
  assert.equal(migrarDoFragmento({ hash: '#/hoje', pathname: '/sefaz/', search: '' }, ls, hist), null);
});
