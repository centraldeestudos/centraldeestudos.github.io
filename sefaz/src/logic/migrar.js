// Leva o progresso salvo no endereço antigo (jrsezar.github.io) para o novo (centraldeestudos.github.io).
// A página de redirecionamento do endereço antigo empacota as chaves "cde:" do aparelho no fragmento (#migrar=...)
// e este módulo as grava no endereço novo. O fragmento nunca é enviado ao servidor: os dados só passam pelo aparelho.

const PREFIXO = 'cde:';
const PERFIS = 'cde:v1:perfis';

export function empacotar(dados) {
  const json = JSON.stringify(dados);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function desempacotar(txt) {
  const b64 = txt.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const dados = JSON.parse(new TextDecoder().decode(bytes));
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) throw new Error('Pacote inválido');
  return dados;
}

const lerPerfis = (ls) => { try { return JSON.parse(ls.getItem(PERFIS) || '[]'); } catch { return []; } };

// Grava os dados trazidos sem apagar nada que já exista no endereço novo.
// Perfis que já existem aqui (mesmo id) são mantidos como estão; os demais são acrescentados.
export function mesclar(dados, ls) {
  const atuais = lerPerfis(ls);
  const ids = new Set(atuais.map((p) => p.id));
  let novos = [];
  try { novos = JSON.parse(dados[PERFIS] || '[]'); } catch { novos = []; }
  const entram = novos.filter((p) => p && /^[a-z0-9]{6,32}$/.test(p.id) && !ids.has(p.id));
  for (const p of entram) {
    const pre = `cde:v1:p:${p.id}:`;
    for (const [k, v] of Object.entries(dados)) if (k.startsWith(pre) && typeof v === 'string') ls.setItem(k, v);
  }
  if (entram.length) ls.setItem(PERFIS, JSON.stringify([...atuais, ...entram]));
  for (const [k, v] of Object.entries(dados)) if (k.startsWith(PREFIXO) && !k.startsWith('cde:v1:p:') && k !== PERFIS && ls.getItem(k) == null && typeof v === 'string') ls.setItem(k, v);
  return entram.length;
}

// Chamada na abertura do app. Devolve quantos perfis foram trazidos (ou null se não havia migração).
export function migrarDoFragmento(loc = globalThis.location, ls = globalThis.localStorage, hist = globalThis.history) {
  const m = /^#migrar=([A-Za-z0-9_-]+)/.exec(loc.hash || '');
  if (!m) return null;
  let n = 0;
  try { n = mesclar(desempacotar(m[1]), ls); } catch { n = -1; }
  hist.replaceState(null, '', loc.pathname + loc.search + '#/hoje');
  return n;
}
