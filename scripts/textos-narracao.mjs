// Exporta os textos que a voz neural vai ler: as 3 camadas de cada aula e o resumo de véspera de cada assunto.
// Vale para qualquer central. Uso: node scripts/textos-narracao.mjs <pasta do app> <saida.json>
// Cada texto leva um código (hash). Se a aula mudar, o hash muda e o app volta à voz do aparelho até regravar.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const raiz = resolve(process.argv[2] || 'sefaz');
const imp = (p) => import(pathToFileURL(`${raiz}/src/${p}`).href);
const { AULAS } = await imp('data/aulas.js');
const { textosNarracao, hashTexto } = await imp('logic/narracao.js');
const { blocosVespera } = await imp('logic/ouvir.js');
const { VOZ } = await imp('data/voz.js');
const { VESPERA, SECOES_VESPERA } = await imp('data/vespera/index.js');
try { await imp('data/trilhas.js'); } catch { /* central sem trilhas extras */ }
const { topico } = await imp('data/edital.js').catch(() => imp('data/edital-2022.js')); // na SEFAZ o arquivo leva o ano

const out = [];
const por = (id, blocos) => { const texto = blocos.join('\n\n'); out.push({ id, texto, h: hashTexto(texto) }); };
for (const a of AULAS) for (const camada of ['zero', 'melhor', 'prova']) por(`${a.id}-${camada}`, textosNarracao(a, camada));
for (const [id, r] of Object.entries(VESPERA)) {
  const t = topico(id);
  if (t && !VOZ.semVoz.includes(t.disciplina.id)) por(`v-${id}`, blocosVespera(t.titulo, r, SECOES_VESPERA));
}
writeFileSync(process.argv[3] || 'textos-narracao.json', JSON.stringify(out, null, 1));
console.log(out.length, 'textos;', out.reduce((s, x) => s + x.texto.length, 0), 'caracteres');
