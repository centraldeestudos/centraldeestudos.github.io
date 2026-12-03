// Exercícios interativos de Raciocínio Lógico (RLM-02 a RLM-10). Baseados no conteúdo de cada aula.
const br = (n, d = 2) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: d });
const fat = (n) => (n <= 1 ? 1 : n * fat(n - 1));
const comb = (n, k) => (k < 0 || k > n ? 0 : fat(n) / (fat(k) * fat(n - k)));
const arr = (n, k) => (k < 0 || k > n ? 0 : fat(n) / fat(n - k));
const mdc = (a, b) => (b ? mdc(b, a % b) : a);
const fr = (a, b) => { const g = mdc(a, b) || 1; return `${a / g}/${b / g}`; };

export const LABS_RLM = {
  'rlm-02-conjuntos': [{ tipo: 'calcular', titulo: 'Diagrama de Venn com números', instrucao: 'Mude o total e os grupos e veja cada região do diagrama. A situação inicial (40, 25, 18, 7) já está carregada.',
    campos: [['t', 'Total de servidores', 40, 1, 500, 1], ['a', 'Fizeram Excel (A)', 25, 0, 500, 1], ['b', 'Fizeram SQL (B)', 18, 0, 500, 1], ['ab', 'Fizeram os dois (A ∩ B)', 7, 0, 500, 1]],
    calc: ({ t, a, b, ab }) => {
      if (ab > a || ab > b) return ['A interseção não pode ser maior que A ou B.'];
      const u = a + b - ab; const nenhum = t - u;
      return [`Só A: ${a} − ${ab} = **${a - ab}**`, `Só B: ${b} − ${ab} = **${b - ab}**`, `União: ${a} + ${b} − ${ab} = **${u}**`, nenhum < 0 ? `Nenhum: ${t} − ${u} < 0 → os dados são incompatíveis com o total.` : `Nenhum dos dois: ${t} − ${u} = **${nenhum}**`];
    },
    desafios: [['Faça “nenhum dos dois” ficar igual a zero.', ({ t, a, b, ab }) => ab <= a && ab <= b && t - (a + b - ab) === 0], ['Monte dois conjuntos **disjuntos** (sem interseção) com A e B maiores que zero.', ({ a, b, ab }) => ab === 0 && a > 0 && b > 0], ['Deixe A contido em B (todo A também é B).', ({ a, b, ab }) => a > 0 && ab === a && b >= a]] }],

  'rlm-03-numeros': [{ tipo: 'calcular', titulo: 'Aumentos e descontos sucessivos', instrucao: 'Escolha um preço e duas variações (use negativo para desconto). Veja por que +20% e −20% não voltam ao início.',
    campos: [['p', 'Preço inicial (R$)', 100, 1, 100000, 1], ['x', '1ª variação (%)', 20, -99, 500, 1], ['y', '2ª variação (%)', -20, -99, 500, 1]],
    calc: ({ p, x, y }) => { const f = (1 + x / 100) * (1 + y / 100); return [`Fatores: ${br(1 + x / 100, 4)} × ${br(1 + y / 100, 4)} = **${br(f, 4)}**`, `Preço final: R$ ${br(p * f)}`, `Variação total: **${br((f - 1) * 100)}%** (não é ${br(x + y)}%, a soma das variações)`]; },
    desafios: [['Encontre duas variações não nulas que, juntas, deem exatamente 0% de variação total.', ({ x, y }) => x !== 0 && Math.abs((1 + x / 100) * (1 + y / 100) - 1) < 1e-9], ['Mostre um caso em que um aumento seguido de um desconto **de mesmo percentual** dá perda.', ({ x, y }) => x > 0 && y === -x], ['Faça a variação total passar de +50% usando duas variações positivas abaixo de 25%.', ({ x, y }) => x > 0 && y > 0 && x < 25 && y < 25 && (1 + x / 100) * (1 + y / 100) > 1.5]] },
    { tipo: 'classificar', titulo: 'Racional ou irracional?', instrucao: 'Classifique cada número.', categorias: [['r', 'Racional'], ['i', 'Irracional']],
      itens: [['0,333…', 'r', 'Dízima periódica: é 1/3.'], ['√2', 'i', 'Não pode ser escrito como fração de inteiros.'], ['−5', 'r', 'Todo inteiro é racional (−5/1).'], ['√9', 'r', '√9 = 3, um número inteiro.'], ['π', 'i', 'Não é quociente de inteiros.'], ['7/4', 'r', 'Já é fração de inteiros.']] }],

  'rlm-04-proporcoes': [{ tipo: 'calcular', titulo: 'Regra de três composta pela taxa unitária', instrucao: 'Primeiro a taxa por fiscal por dia, depois a nova situação.',
    campos: [['f1', 'Fiscais (situação 1)', 6, 1, 100, 1], ['d1', 'Dias (situação 1)', 5, 1, 100, 1], ['p1', 'Processos (situação 1)', 90, 1, 10000, 1], ['f2', 'Fiscais (situação 2)', 10, 1, 100, 1], ['d2', 'Dias (situação 2)', 3, 1, 100, 1]],
    calc: ({ f1, d1, p1, f2, d2 }) => { const taxa = p1 / (f1 * d1); return [`Taxa: ${p1} ÷ (${f1} × ${d1}) = **${br(taxa)} processos por fiscal-dia**`, `Situação 2: ${f2} × ${d2} × ${br(taxa)} = **${br(f2 * d2 * taxa)} processos**`, `Trabalho: ${f1 * d1} fiscal-dias → ${f2 * d2} fiscal-dias`]; },
    desafios: [['Ajuste a situação 2 para produzir o **dobro** de processos da situação 1.', ({ f1, d1, f2, d2 }) => f2 * d2 === 2 * f1 * d1], ['Mantenha o mesmo total de processos usando **menos dias** e mais fiscais.', ({ f1, d1, f2, d2 }) => f2 * d2 === f1 * d1 && d2 < d1]] },
    { tipo: 'classificar', titulo: 'Direta ou inversa?', instrucao: 'Se uma grandeza aumenta, a outra aumenta (direta) ou diminui (inversa)?', categorias: [['d', 'Diretamente proporcional'], ['i', 'Inversamente proporcional']],
      itens: [['Quantidade de café e preço pago', 'd', 'Mais café, mais dinheiro.'], ['Número de máquinas e tempo para o serviço', 'i', 'Mais máquinas, menos tempo.'], ['Velocidade e tempo de viagem (mesma distância)', 'i', 'Mais rápido, menos tempo.'], ['Fiscais e processos analisados (mesmo prazo)', 'd', 'Mais fiscais, mais processos.'], ['Pintores e dias para pintar o prédio', 'i', 'Mais pintores, menos dias.']] }],

  'rlm-05-deducoes': [{ tipo: 'classificar', titulo: 'Conclusão necessária ou só possível?', instrucao: 'Premissas: “Todo auditor é servidor” e “Nenhum servidor é estagiário”. Cada frase abaixo é **obrigatória**, **possível** (pode ser, pode não ser) ou **impossível**?', categorias: [['n', 'Necessária'], ['p', 'Possível'], ['x', 'Impossível']],
    itens: [['Nenhum auditor é estagiário.', 'n', 'Auditores estão dentro de servidores, que não têm interseção com estagiários.'], ['Algum servidor não é auditor.', 'p', 'As premissas não dizem se há servidores fora do grupo dos auditores.'], ['Algum auditor é estagiário.', 'x', 'Contraria as duas premissas juntas.'], ['Todo servidor é auditor.', 'p', '“Todo A é B” não permite inverter; pode ou não ocorrer.'], ['Algum estagiário é servidor.', 'x', 'Contraria “nenhum servidor é estagiário”.']] },
    { tipo: 'ordenar', titulo: 'Monte a fila', instrucao: 'Pistas: Gil está à frente de Davi; Davi à frente de Eva; Fábio atrás de Eva. Toque na ordem, do primeiro ao último.',
      passos: [['Gil', 'à frente de Davi'], ['Davi', 'entre Gil e Eva'], ['Eva', 'à frente de Fábio'], ['Fábio', 'atrás de Eva: último']] }],

  'rlm-06-sequencias': [{ tipo: 'calcular', titulo: 'PA, PG e calendário', instrucao: 'Teste o termo geral e o ciclo da semana.',
    campos: [['a1', 'Primeiro termo', 3, -1000, 1000, 1], ['r', 'Razão da PA', 4, -100, 100, 1], ['q', 'Razão da PG', 3, -10, 10, 1], ['n', 'Termo desejado (n)', 10, 1, 30, 1], ['dias', 'Dias a partir de terça', 100, 0, 3650, 1]],
    calc: ({ a1, r, q, n, dias }) => { const sem = ['terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo', 'segunda']; return [`PA: a${n} = ${a1} + (${n} − 1)·${r} = **${a1 + (n - 1) * r}**`, `PG: a${n} = ${a1}·${q}^${n - 1} = **${br(a1 * q ** (n - 1), 0)}**`, `${dias} = ${Math.floor(dias / 7)}·7 + **${dias % 7}** → cai numa **${sem[dias % 7]}**`]; },
    desafios: [['Faça o calendário cair de novo numa terça.', ({ dias }) => dias > 0 && dias % 7 === 0], ['Monte a PA 5, 8, 11… e encontre o 20º termo (62).', ({ a1, r, n }) => a1 === 5 && r === 3 && n === 20], ['Monte a PG 2, 6, 18, 54… e mostre o 5º termo (162).', ({ a1, q, n }) => a1 === 2 && q === 3 && n === 5]] }],

  'rlm-07-dados': [{ tipo: 'calcular', titulo: 'Variação percentual e valor que falta', instrucao: 'A base da variação é sempre o valor inicial.',
    campos: [['i', 'Valor inicial', 150, 0.01, 1e6, 1], ['f', 'Valor final', 90, 0, 1e6, 1], ['m', 'Média de 4 meses', 125, 0, 1e6, 1], ['s3', 'Soma dos 3 meses conhecidos', 360, 0, 1e6, 1]],
    calc: ({ i, f, m, s3 }) => [`Diferença absoluta: ${br(f - i)}`, `Variação: (${br(f)} − ${br(i)}) ÷ ${br(i)} = **${br(((f - i) / i) * 100)}%**`, `Base errada (dividir pelo final): ${f ? br(((f - i) / f) * 100) + '%' : '—'} ← cuidado`, `Valor que falta: ${br(m)} × 4 − ${br(s3)} = **${br(m * 4 - s3)}**`],
    desafios: [['Crie uma queda de exatamente 25%.', ({ i, f }) => Math.abs((f - i) / i + 0.25) < 1e-9], ['Mostre que +25% de 80 é 100.', ({ i, f }) => i === 80 && f === 100]] }],

  'rlm-08-contagem': [{ tipo: 'calcular', titulo: 'Arranjo, combinação e probabilidade', instrucao: 'Compare quando a ordem importa e quando não importa.',
    campos: [['n', 'Total de elementos (n)', 10, 1, 15, 1], ['k', 'Escolhidos (k)', 3, 0, 15, 1], ['v', 'Bolas vermelhas na urna', 3, 0, 20, 1], ['z', 'Bolas azuis na urna', 2, 0, 20, 1]],
    calc: ({ n, k, v, z }) => { const t = v + z; return [`Arranjo (ordem importa): ${n}!/(${n}−${k})! = **${br(arr(n, k), 0)}**`, `Combinação (ordem não importa): **${br(comb(n, k), 0)}**`, `Cada grupo aparece ${k}! = ${fat(k)} vezes no arranjo`, t >= 2 && v >= 2 ? `Duas vermelhas sem reposição: ${v}/${t} × ${v - 1}/${t - 1} = **${fr(v * (v - 1), t * (t - 1))}**` : 'Duas vermelhas: impossível com esses números.']; },
    desafios: [['Calcule as senhas de 3 dígitos distintos (resultado 720).', ({ n, k }) => n === 10 && k === 3], ['Mostre as comissões de 3 entre 6 (resultado 20).', ({ n, k }) => n === 6 && k === 3], ['Monte uma urna em que a chance de tirar duas vermelhas seja exatamente 1/2.', ({ v, z }) => v >= 2 && 2 * v * (v - 1) === (v + z) * (v + z - 1)]] }],

  'rlm-09-geometria': [{ tipo: 'calcular', titulo: 'Cerca, gramado, Pitágoras e ângulos', instrucao: 'Mude as medidas e acompanhe as fórmulas.',
    campos: [['b', 'Lado/base do retângulo (m)', 20, 0, 1000, 0.5], ['h', 'Altura do retângulo (m)', 35, 0, 1000, 0.5], ['c1', 'Cateto 1', 6, 0, 1000, 0.5], ['c2', 'Cateto 2', 8, 0, 1000, 0.5], ['lados', 'Lados do polígono', 6, 3, 20, 1]],
    calc: ({ b, h, c1, c2, lados }) => [`Perímetro: 2 × (${br(b)} + ${br(h)}) = **${br(2 * (b + h))} m**`, `Área: ${br(b)} × ${br(h)} = **${br(b * h)} m²**`, `Hipotenusa: √(${br(c1)}² + ${br(c2)}²) = **${br(Math.hypot(c1, c2), 3)}**`, `Ângulos internos: (${lados} − 2) × 180° = **${(lados - 2) * 180}°**; cada um, se regular: ${br(((lados - 2) * 180) / lados)}°`],
    desafios: [['Ache um retângulo com área 100 m² e perímetro 40 m.', ({ b, h }) => b * h === 100 && 2 * (b + h) === 40], ['Monte o triângulo 5-12-13.', ({ c1, c2 }) => Math.hypot(c1, c2) === 13 && Math.min(c1, c2) === 5], ['Mostre o polígono cuja soma é 540°.', ({ lados }) => lados === 5]] }],

  'rlm-10-estatistica': [{ tipo: 'calcular', titulo: 'Média, mediana e o valor extremo', instrucao: 'Cinco tempos de processos (dias). Mude o maior valor e veja quem se mexe: média ou mediana?',
    campos: [['x1', 'Valor 1', 2, 0, 1000, 1], ['x2', 'Valor 2', 4, 0, 1000, 1], ['x3', 'Valor 3', 4, 0, 1000, 1], ['x4', 'Valor 4', 5, 0, 1000, 1], ['x5', 'Valor 5', 10, 0, 1000, 1], ['c', 'Somar a todos', 0, -100, 100, 1]],
    calc: (v) => { const d = [v.x1, v.x2, v.x3, v.x4, v.x5].map((x) => x + v.c).sort((p, q) => p - q); const m = d.reduce((s, x) => s + x, 0) / 5; const dp = Math.sqrt(d.reduce((s, x) => s + (x - m) ** 2, 0) / 5); const cont = {}; d.forEach((x) => { cont[x] = (cont[x] || 0) + 1; }); const max = Math.max(...Object.values(cont)); const moda = max > 1 ? Object.keys(cont).filter((x) => cont[x] === max).join(' e ') : 'não há'; return [`Ordenados: ${d.join(', ')}`, `Média: **${br(m)}** · Mediana: **${d[2]}** · Moda: **${moda}**`, `Desvio padrão (populacional): **${br(dp)}**`]; },
    desafios: [['Faça a média passar de 20 **sem mudar a mediana**.', (v) => { const d = [v.x1, v.x2, v.x3, v.x4, v.x5].sort((p, q) => p - q); return d[2] === 4 && (d.reduce((s, x) => s + x, 0)) / 5 > 20 && v.c === 0; }], ['Some 10 a todos e confira: a média sobe 10, o desvio padrão não muda.', (v) => v.c === 10], ['Deixe média, mediana e moda iguais (com uma única moda).', (v) => { const d = [v.x1, v.x2, v.x3, v.x4, v.x5].map((x) => x + v.c).sort((p, q) => p - q); const m = d.reduce((s, x) => s + x, 0) / 5; const n = (y) => d.filter((x) => x === y).length; const max = Math.max(...d.map(n)); const modas = [...new Set(d.filter((y) => n(y) === max))]; return max > 1 && modas.length === 1 && modas[0] === d[2] && m === d[2]; }]] }],
};
