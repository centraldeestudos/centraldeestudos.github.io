// Gera os pacotes de revisão humana a partir do conteúdo real do app.
// Uso: node scripts/gerar-revisao.mjs  →  pasta revisao/ com uma página (.html) por matéria,
// a auditoria detalhada e o lembrete do próximo edital. Depois, scripts/revisao-docx.sh converte para Word.
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { AULAS, QUESTOES_AULAS } from '../sefaz/src/data/aulas.js';
import { DISCIPLINAS, topico } from '../sefaz/src/data/edital-2022.js';
import { QUESTOES_ESPELHO, LOTES_EXTRA } from '../sefaz/src/data/espelho/index.js';
import { LICOES, QUESTOES as QUESTOES_BD } from '../sefaz/src/data/licoes-bd.js';
import { estadoLab } from '../sefaz/src/logic/lab.js';
import { GERAIS, MUDANCAS_NORMAS, POR_MATERIA } from './auditoria-dados.mjs';

const BASE = 'https://centraldeestudos.github.io/sefaz/';
const HOJE = '12/12/2026';
const OUT = new URL('../revisao/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
const lista = (arr, f = md) => `<ul>${arr.map((x) => `<li>${f(x)}</li>`).join('')}</ul>`;
const LETRAS = 'ABCDE';
const caixa = '☐';

const CSS = `html{background:#fff;color-scheme:light}body{background:#fff;font-family:Georgia,'Times New Roman',serif;font-size:11.5pt;line-height:1.45;color:#111;max-width:46rem;margin:2rem auto;padding:0 1rem}
h1{font-size:22pt;margin:0 0 .3rem}h2{font-size:16pt;border-bottom:2px solid #333;padding-bottom:.2rem;margin-top:2.2rem;page-break-before:always}h2.semquebra{page-break-before:auto}
h3{font-size:13pt;margin:1.3rem 0 .3rem}h4{font-size:11.5pt;margin:1rem 0 .2rem}
table{border-collapse:collapse;width:100%;margin:.4rem 0}td,th{border:1px solid #888;padding:.25rem .4rem;vertical-align:top;text-align:left;font-size:10.5pt}
.ficha{border:2px solid #333;padding:.6rem .8rem;margin:1rem 0}.ficha p{margin:.35rem 0}.linha{border-bottom:1px solid #999;height:1.4rem}
.correta{font-weight:bold}.meta{color:#444;font-size:10pt}.aviso{background:#f3f3f3;border-left:4px solid #555;padding:.4rem .7rem}
@media print{a{color:#111;text-decoration:none}}`;
const pagina = (titulo, corpo) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(titulo)}</title><style>${CSS}</style></head><body>${corpo}</body></html>`;

const ficha = (nome) => `<div class="ficha"><p><b>Ficha de revisão — ${esc(nome)}</b></p>
  <p>${caixa} Conteúdo correto e atualizado &nbsp; ${caixa} Fontes conferidas &nbsp; ${caixa} Questões e gabaritos corretos &nbsp; ${caixa} Exercício interativo correto</p>
  <p>Resultado: ${caixa} Aprovado sem ajustes &nbsp; ${caixa} Aprovado com os ajustes abaixo &nbsp; ${caixa} Refazer</p>
  <p>Correções (indique a seção e o texto):</p><div class="linha"></div><div class="linha"></div><div class="linha"></div><div class="linha"></div>
  <p>Revisor(a): ______________________________ &nbsp; Formação/registro: ________________ &nbsp; Data: ___/___/______</p></div>`;

function questaoHTML(q, n) {
  return `<div><p><b>Questão ${n}.</b> ${md(q.enunciado)} <span class="meta">(${esc(q.id)})</span></p>
  ${q.origem ? `<p class="meta">Tema inspirado em: ${esc(q.origem.prova)}, questão ${esc(q.origem.questao)} — ${esc(q.origem.tema || '')}</p>` : ''}
  <table><tr><th style="width:2rem"></th><th>Alternativa</th><th>Comentário mostrado ao aluno</th></tr>
  ${q.alternativas.map((a, i) => `<tr${a.correta ? ' class="correta"' : ''}><td>${LETRAS[i]}${a.correta ? ' ✔' : ''}</td><td>${md(a.texto)}</td><td>${md(a.comentario || '')}</td></tr>`).join('')}</table>
  <p class="meta">Gabarito: ${LETRAS[q.alternativas.findIndex((a) => a.correta)] || '—'}${q.pistas ? ` · Pistas: ${q.pistas.map(esc).join(' / ')}` : ''}${q.simples ? ` · Explicação simples: ${md(q.simples)}` : ''}</p></div>`;
}

function labHTML(a) {
  if (!a.visual) return '<p><i>Sem exercício interativo.</i></p>';
  if (a.visual !== 'lab') return `<p>Exercício interativo próprio (“${esc(a.visual)}”), com tela específica. <b>Revise direto no app:</b> <a href="${BASE}#/aula/${a.id}">${BASE}#/aula/${a.id}</a></p>`;
  const est = estadoLab(a.lab);
  return a.lab.map((p, i) => {
    let corpo = '';
    if (p.tipo === 'classificar') corpo = `<table><tr><th>Item</th><th>Resposta certa</th><th>Explicação mostrada</th></tr>${p.itens.map(([t, k, pq]) => `<tr><td>${md(t)}</td><td>${esc(p.categorias.find(([c]) => c === k)[1])}</td><td>${md(pq)}</td></tr>`).join('')}</table>`;
    else if (p.tipo === 'ordenar') corpo = `<p>Ordem correta:</p><ol>${p.passos.map(([t, pq]) => `<li>${md(t)}${pq ? ` — <i>${md(pq)}</i>` : ''}</li>`).join('')}</ol>`;
    else corpo = `<p>Campos (valor inicial; mínimo–máximo):</p>${lista(p.campos.map(([, r, v, mi, ma]) => `${r}: ${v} (${mi} a ${ma})`), esc)}
      <p>Resultado mostrado com os valores iniciais (confira as contas):</p>${lista(p.calc(est.vals[i]))}
      ${p.desafios?.length ? `<p>Desafios propostos:</p>${lista(p.desafios.map(([t]) => t))}` : ''}`;
    return `<h4>Parte ${i + 1}: ${esc(p.titulo)} <span class="meta">(${p.tipo})</span></h4><p>${md(p.instrucao)}</p>${corpo}`;
  }).join('') + `<p class="meta">Ver funcionando: <a href="${BASE}#/aula/${a.id}">${BASE}#/aula/${a.id}</a></p>`;
}

function aulaHTML(a, n) {
  const t = topico(a.topico);
  const base = [a.exercicioAcompanhado, a.exercicioIndependente, a.exercicioExtra];
  // Aulas com mais de 3 questões (ex.: LTBA, com 11): entram todas as que têm o mesmo prefixo de id.
  const pref = String(a.exercicioAcompanhado || '').replace(/q\d+$/, 'q');
  const ids = [...base, ...QUESTOES_AULAS.filter((q) => pref.length > 1 && q.id.startsWith(pref) && !base.includes(q.id)).map((q) => q.id)];
  const qs = ids.map((id) => QUESTOES_AULAS.find((q) => q.id === id));
  return `<h2>Aula ${n} — ${esc(a.titulo)}</h2>
  <p class="meta">Identificador: ${esc(a.id)} · Tópico do edital: ${esc(a.topico)}${t ? ` — ${esc(t.titulo)} (escopo: ${esc(t.escopo)})` : ''} · Duração prevista: ${a.duracaoMin} min · Estado: em revisão · Link: <a href="${BASE}#/aula/${a.id}">${BASE}#/aula/${a.id}</a></p>
  <p><i>${md(a.subtitulo)}</i></p>
  <h3>1. Objetivo</h3><p>${md(a.objetivo)}</p>
  <h3>2. Pré-requisito</h3>${a.preRequisitos.map((p) => `<p><b>${esc(p.titulo)}:</b> ${md(p.texto)}</p>`).join('')}
  <h3>3. Situação inicial</h3><p>${md(a.situacao)}</p>
  <h3>4. Explicação em três camadas</h3>
  <h4>Começando do zero</h4>${lista(a.camadas.zero)}<h4>Entendendo melhor</h4>${lista(a.camadas.melhor)}<h4>Como aparece na prova</h4>${lista(a.camadas.prova)}
  <h3>5. Explicações alternativas</h3>${lista(a.explicacoesAlternativas)}
  <h3>6. Exemplos</h3>${lista(a.exemplos)}
  <h3>7. Comparação do dia a dia</h3><p><b>Situação:</b> ${md(a.analogia.situacao)} <b>Representa:</b> ${md(a.analogia.conceito)}</p>
  <table><tr><th>Na situação</th><th>No conteúdo</th></tr>${a.analogia.correspondencias.map(([x, y]) => `<tr><td>${md(x)}</td><td>${md(y)}</td></tr>`).join('')}</table>
  <p><b>Onde a comparação falha:</b> ${md(a.analogia.limites)}</p>
  <h3>8. Definição (termo de prova): ${esc(a.definicao.titulo)}</h3>${lista(a.definicao.itens)}
  <h3>9. Exemplo resolvido</h3><p>${md(a.exemploResolvido.enunciado)}</p><ol>${a.exemploResolvido.passos.map((p) => `<li>${md(p)}</li>`).join('')}</ol>
  ${a.exemploResolvido2 ? `<h3>9b. Segundo exemplo resolvido</h3><p>${md(a.exemploResolvido2.enunciado)}</p><ol>${a.exemploResolvido2.passos.map((p) => `<li>${md(p)}</li>`).join('')}</ol>` : ''}
  <h3>10. Exercício interativo</h3>${labHTML(a)}
  <h3>11. Questões da aula</h3>${qs.map((q, i) => (q ? questaoHTML(q, i + 1) : '')).join('')}
  <h3>12. Erros frequentes</h3><table><tr><th>Erro</th><th>Correção</th></tr>${a.errosFrequentes.map(([e, c]) => `<tr><td>${md(e)}</td><td>${md(c)}</td></tr>`).join('')}</table>
  <h3>13. Explique com suas palavras</h3><p>${md(a.explique)}</p>
  <h3>14. Revisão rápida</h3><table><tr><th>Pergunta</th><th>Resposta</th></tr>${a.revisao.map(([p, r]) => `<tr><td>${md(p)}</td><td>${md(r)}</td></tr>`).join('')}</table>
  <h3>15. Fontes consultadas</h3><ol>${a.referencias.map((r) => `<li><b>${esc(r.titulo)}</b> — ${esc(r.autor)} (${esc(r.publicacao)}). Consulta em ${esc(r.consulta)}. <a href="${esc(r.url)}">${esc(r.url)}</a><br><span class="meta">Trechos usados: ${esc(r.trechos)}</span></li>`).join('')}</ol>
  ${ficha(`aula ${a.id}`)}`;
}

const pontoHTML = (p) => `<table><tr><th style="width:9rem">Ponto</th><td><b>${esc(p.titulo)}</b></td></tr><tr><th>Onde</th><td>${esc(p.onde)}</td></tr><tr><th>O que é</th><td>${esc(p.oque)}</td></tr><tr><th>Por que importa</th><td>${esc(p.porque)}</td></tr><tr><th>O que fazer</th><td>${esc(p.fazer)}</td></tr><tr><th>Fonte para conferir</th><td>${/^https?:/.test(p.fonte) ? `<a href="${esc(p.fonte)}">${esc(p.fonte)}</a>` : esc(p.fonte)}</td></tr></table>`;
const tabelaMudancas = (filtro) => { const l = MUDANCAS_NORMAS.filter(([d]) => !filtro || d === filtro); return l.length ? `<table><tr><th>Norma</th><th>O que mudou</th><th>Aulas</th></tr>${l.map(([, n, o, a]) => `<tr><td>${esc(n)}</td><td>${esc(o)}</td><td>${esc(a)}</td></tr>`).join('')}</table>` : '<p>Nenhuma mudança de norma registrada para esta matéria.</p>'; };

const resumo = [];
DISCIPLINAS.forEach((d, idx) => {
  const aulas = AULAS.filter((a) => a.disciplina === d.id).sort((x, y) => x.topico.localeCompare(y.topico, 'pt', { numeric: true }));
  const esp = [...QUESTOES_ESPELHO, ...LOTES_EXTRA].filter((q) => q.disciplina === d.id);
  const pts = POR_MATERIA[d.id] || [];
  const bd = d.id === 'TI';
  let corpo = `<h1>Central de Estudos — Pacote de revisão</h1><p style="font-size:15pt"><b>${esc(d.nome)}</b></p>
  <p class="meta">Gerado em ${HOJE} a partir do conteúdo publicado (versão v106). Curso baseado no edital SEFAZ-BA 2022 (SAEB nº 001/2022).</p>
  <div class="aviso"><p><b>Para o(a) revisor(a).</b> Este material foi escrito por um assistente de inteligência artificial e conferido contra as fontes citadas em cada aula, mas ainda não teve revisão humana. Pedimos que confira:</p>
  <ol><li>se o conteúdo está correto e atualizado (leis, números, prazos, fórmulas);</li><li>se as fontes citadas dizem o que a aula afirma;</li><li>se cada questão tem uma única alternativa correta e se os comentários de todas as alternativas estão certos;</li><li>se o exercício interativo ensina o certo;</li><li>se a linguagem está clara para estudantes do ensino médio ao concurso.</li></ol>
  <p>Anote as correções na ficha ao fim de cada aula (ou direto no arquivo Word, com controle de alterações). Ao terminar, preencha a ficha geral abaixo.</p></div>
  <h3>Conteúdo deste pacote</h3><ul><li>Parte 1: ${aulas.length} aulas completas (com ${QUESTOES_AULAS.filter((q) => q.disciplina === d.id).length} questões comentadas e exercício interativo)</li><li>Parte 2: ${esp.length} questões espelho da matéria</li>${bd ? `<li>Parte 3: ${LICOES.length} microlições de Banco de dados (tópico TI-06) e ${QUESTOES_BD.length} questões</li>` : ''}</ul>
  <h3>Pontos de atenção desta matéria</h3>${pts.length ? pts.map(pontoHTML).join('') : '<p>Nenhum ponto específico além da revisão geral.</p>'}
  <h3>Normas que mudaram depois do edital de 2022</h3>${tabelaMudancas(d.id)}
  <div class="ficha"><p><b>Ficha geral da matéria — ${esc(d.nome)}</b></p><p>Aulas aprovadas: ____ de ${aulas.length} &nbsp; Questões espelho conferidas: ____ de ${esp.length}</p>
  <p>Observações gerais:</p><div class="linha"></div><div class="linha"></div><div class="linha"></div>
  <p>Revisor(a): ______________________________ &nbsp; Formação/registro: ________________</p><p>Autorizo constar meu nome como revisor(a) no app: ${caixa} Sim ${caixa} Não &nbsp; Data: ___/___/______ &nbsp; Assinatura: ____________________</p></div>
  <h2>Parte 1 — Aulas</h2><p>Lista: ${aulas.map((a, i) => `${i + 1}. ${esc(a.titulo)} (${esc(a.topico)})`).join('; ')}.</p>
  ${aulas.map((a, i) => aulaHTML(a, i + 1)).join('')}
  <h2>Parte 2 — Questões espelho</h2><p>Questões autorais inspiradas no tema de questões de provas anteriores. Confira o gabarito, os comentários e se nenhuma reproduz o texto original da banca.</p>
  ${esp.map((q, i) => questaoHTML(q, i + 1)).join('')}
  <div class="ficha"><p><b>Ficha das questões espelho</b></p><p>Questões com problema (número e motivo):</p><div class="linha"></div><div class="linha"></div><div class="linha"></div><p>Revisor(a): ______________________ Data: ___/___/______</p></div>`;
  if (bd) {
    corpo += `<h2>Parte 3 — Microlições de Banco de dados (TI-06)</h2><p class="aviso">Atenção: estas microlições não citam fonte externa. Indique um livro de referência.</p>
    ${LICOES.map((l) => `<h3>${esc(l.titulo)} <span class="meta">(${esc(l.id)})</span></h3><p><b>Objetivo:</b> ${md(l.objetivo)}</p>${lista(l.explicacao)}
      ${l.analogia ? `<p><b>Comparação:</b> ${md(l.analogia.texto || '')}</p>${l.analogia.limites ? `<p><b>Limites da comparação:</b> ${md(l.analogia.limites)}</p>` : ''}` : ''}
      ${l.exemplo ? `<p><b>Exemplo:</b> ${md(l.exemplo.enunciado || '')}</p><ol>${(l.exemplo.passos || []).map((x) => `<li>${md(x)}</li>`).join('')}</ol>` : ''}
      <p><b>Etapas interativas:</b></p><ol>${(l.etapas || []).map((e) => `<li>${esc(e.eyebrow || e.tipo)}: ${md(e.pergunta || e.texto || '')}</li>`).join('')}</ol>
      <p class="meta">Ver no app: <a href="${BASE}#/licao/${l.id}">${BASE}#/licao/${l.id}</a></p>${ficha(`microlição ${l.id}`)}`).join('')}
    <h3>Questões de Banco de dados</h3>${QUESTOES_BD.map((q, i) => questaoHTML(q, i + 1)).join('')}`;
  }
  const nome = `${String(idx + 1).padStart(2, '0')}-${d.id}-${d.nome.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/-$/, '')}`;
  writeFileSync(new URL(`${nome}.html`, OUT), pagina(`Revisão — ${d.nome}`, corpo));
  resumo.push([nome, d.nome, aulas.length, esp.length, pts.length]);
});

// Auditoria completa
const audit = `<h1>Central de Estudos — Auditoria do conteúdo</h1><p class="meta">Levantamento de ${HOJE}, versão v106. Tudo o que precisa ser conferido antes de o app ser considerado pronto.</p>
<h2 class="semquebra">1. Pontos gerais</h2>${GERAIS.map(pontoHTML).join('')}
<h2>2. Normas que mudaram depois do edital de 2022</h2>${tabelaMudancas()}
<h2>3. Pontos por matéria</h2>${DISCIPLINAS.map((d) => `<h3>${esc(d.nome)}</h3>${(POR_MATERIA[d.id] || []).map(pontoHTML).join('') || '<p>Nenhum ponto específico.</p>'}`).join('')}
<h2>4. Situação técnica do app</h2><table><tr><th>Item</th><th>Situação</th></tr>
<tr><td>Tópicos do edital com conteúdo</td><td>91 de 91 (90 aulas + microlições de BD no TI-06)</td></tr>
<tr><td>Aulas com exercício interativo</td><td>90 de 90 (14 telas próprias + 76 do motor genérico)</td></tr>
<tr><td>Questões</td><td>270 das aulas + 367 espelho + 12 de BD</td></tr>
<tr><td>Testes automáticos</td><td>101 passando (npm test)</td></tr>
<tr><td>Funciona sem internet</td><td>Sim, depois da primeira visita (service worker)</td></tr>
<tr><td>Publicação atual</td><td>GitHub Pages: ${BASE}</td></tr>
<tr><td>Revisão humana</td><td>Pendente em todo o conteúdo</td></tr>
<tr><td>Configurações estilo Duolingo, Termos e Cancelamento</td><td>Visíveis e desligados, aguardando decisão</td></tr></table>
<h2>5. Registro de auditoria (preencher)</h2><table><tr><th>Data</th><th>Matéria/item</th><th>Responsável</th><th>Resultado</th></tr>${'<tr><td>&nbsp;</td><td></td><td></td><td></td></tr>'.repeat(12)}</table>`;
writeFileSync(new URL('AUDITORIA.html', OUT), pagina('Auditoria — Central de Estudos', audit));

// Leia-me
const leia = `<h1>Pacotes de revisão — Central de Estudos</h1><p class="meta">Gerado em ${HOJE} (versão v106).</p>
<h2 class="semquebra">O que levar a cada professor</h2><p>Cada matéria tem um arquivo próprio, em duas versões com o mesmo conteúdo: <b>.docx</b> (Word, para o professor anotar com controle de alterações) e <b>.html</b> (abre no navegador e imprime bem).</p>
<table><tr><th>Arquivo</th><th>Matéria</th><th>Aulas</th><th>Questões espelho</th><th>Pontos de atenção</th></tr>${resumo.map(([f, n, a, e, p]) => `<tr><td>${esc(f)}</td><td>${esc(n)}</td><td>${a}</td><td>${e}</td><td>${p}</td></tr>`).join('')}</table>
<h2 class="semquebra">Como cada pacote está organizado</h2><ol><li>Capa com instruções ao revisor, pontos de atenção da matéria, normas que mudaram e ficha geral para assinatura.</li><li>Parte 1: cada aula completa (objetivo, explicação em três camadas, comparação e seus limites, definição, exemplo resolvido, exercício interativo com respostas, as 3 questões com gabarito e comentário de todas as alternativas, erros frequentes, revisão rápida, fontes com links) e uma ficha de revisão.</li><li>Parte 2: questões espelho da matéria.</li><li>Informática tem ainda a Parte 3, com as microlições de Banco de dados.</li></ol>
<h2 class="semquebra">Outros arquivos</h2><ul><li><b>AUDITORIA</b>: todos os pontos a conferir, em detalhe, com onde estão e o que fazer.</li><li><b>PROXIMO-EDITAL.md</b>: lembrete do que comparar quando sair o novo edital.</li></ul>
<h2 class="semquebra">Depois da revisão</h2><p>Traga as fichas preenchidas ou os arquivos Word anotados. As correções entram no app e, com a autorização do revisor, o nome dele passa a constar como validador da aula.</p>
<p class="meta">Para gerar de novo após mudanças no conteúdo: <code>node scripts/gerar-revisao.mjs && sh scripts/revisao-docx.sh</code></p>`;
writeFileSync(new URL('00-LEIA-ME.html', OUT), pagina('Leia-me — Pacotes de revisão', leia));
copyFileSync(new URL('../PROXIMO-EDITAL.md', import.meta.url), new URL('PROXIMO-EDITAL.md', OUT));
console.log(resumo.map((r) => r.join(' | ')).join('\n'));
