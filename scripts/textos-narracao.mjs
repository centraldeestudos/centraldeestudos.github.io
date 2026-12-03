// Exporta, para cada aula e camada, o texto que a voz neural vai ler (já preparado para a fala) e um código
// de versão (hash) do texto. Se a aula mudar, o hash muda e o app volta a usar a voz do aparelho até regerar o áudio.
import { writeFileSync } from 'node:fs';
import { AULAS } from '../sefaz/src/data/aulas.js';
import { textosNarracao, hashTexto } from '../sefaz/src/logic/narracao.js';

const out = [];
for (const a of AULAS) for (const camada of ['zero', 'melhor', 'prova']) {
  const texto = textosNarracao(a, camada).join('\n\n');
  out.push({ id: `${a.id}-${camada}`, texto, h: hashTexto(texto) });
}
writeFileSync(process.argv[2] || 'textos-narracao.json', JSON.stringify(out, null, 1));
console.log(out.length, 'textos;', out.reduce((s, x) => s + x.texto.length, 0), 'caracteres');
