// Exercícios interativos de Estatística (EST-01 a EST-09). Baseados no conteúdo de cada aula.
const br = (n, d = 2) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: d });
const fat = (n) => (n <= 1 ? 1 : n * fat(n - 1));
const comb = (n, k) => fat(n) / (fat(k) * fat(n - k));
const mediana = (d) => { const n = d.length; return n % 2 ? d[(n - 1) / 2] : (d[n / 2 - 1] + d[n / 2]) / 2; };
const ord = (v, ks) => ks.map((k) => v[k]).sort((a, b) => a - b);
const oito = [['x1', 'Valor 1', 2], ['x2', 'Valor 2', 4], ['x3', 'Valor 3', 6], ['x4', 'Valor 4', 8], ['x5', 'Valor 5', 10], ['x6', 'Valor 6', 12], ['x7', 'Valor 7', 14], ['x8', 'Valor 8', 16]];
const K8 = oito.map(([k]) => k);
const quartis = (d) => { const h = d.length / 2; return [mediana(d.slice(0, Math.floor(h))), mediana(d), mediana(d.slice(Math.ceil(h)))]; };

export const LABS_EST = {
  'est-01-dados': [{ tipo: 'classificar', titulo: 'Que tipo de variável?', instrucao: 'Contar → discreta; medir → contínua; categorias → qualitativa (com ordem: ordinal).', categorias: [['qn', 'Qualitativa nominal'], ['qo', 'Qualitativa ordinal'], ['d', 'Quantitativa discreta'], ['c', 'Quantitativa contínua']],
    itens: [['Município do contribuinte', 'qn', 'Categoria sem ordem.'], ['Porte da empresa (micro, pequena, média)', 'qo', 'Categorias com ordem natural.'], ['Número de veículos', 'd', 'Resultado de contagem.'], ['Faturamento anual', 'c', 'Resultado de medida.'], ['CEP do endereço', 'qn', 'Número usado como código: qualitativo.'], ['Tempo de atendimento em minutos', 'c', 'Medida que pode ter qualquer valor no intervalo.'], ['Escolaridade', 'qo', 'Fundamental < médio < superior.']] }],

  'est-02-frequencias': [{ tipo: 'calcular', titulo: 'Tabela de frequências', instrucao: 'Informe a frequência absoluta de quatro classes e veja relativas e acumuladas.',
    campos: [['f1', 'Classe 1 (fi)', 4, 0, 1000, 1], ['f2', 'Classe 2 (fi)', 6, 0, 1000, 1], ['f3', 'Classe 3 (fi)', 10, 0, 1000, 1], ['f4', 'Classe 4 (fi)', 20, 0, 1000, 1]],
    calc: ({ f1, f2, f3, f4 }) => { const f = [f1, f2, f3, f4]; const n = f.reduce((s, x) => s + x, 0); if (!n) return ['Coloque pelo menos uma observação.', 'n = 0']; let ac = 0; return [`Total n = **${n}**`, ...f.map((x, i) => { ac += x; return `Classe ${i + 1}: fi = ${x} · fr = ${br((x / n) * 100, 1)}% · Fi = **${ac}**`; })]; },
    desafios: [['Faça a classe 1 ter frequência relativa de exatamente 20% (como 8 de 40).', ({ f1, f2, f3, f4 }) => f1 > 0 && f1 / (f1 + f2 + f3 + f4) === 0.2], ['Deixe as quatro classes com 25% cada.', ({ f1, f2, f3, f4 }) => f1 > 0 && f1 === f2 && f2 === f3 && f3 === f4]] }],

  'est-03-posicao': [{ tipo: 'calcular', titulo: 'Quartis pelo método das metades', instrucao: 'Oito valores (a ordem não importa: o cálculo ordena). Comece com 2, 4, …, 16.',
    campos: oito.map(([k, r, v]) => [k, r, v, 0, 1000, 1]),
    calc: (v) => { const d = ord(v, K8); const [q1, q2, q3] = quartis(d); const m = d.reduce((s, x) => s + x, 0) / 8; return [`Ordenados: ${d.join(', ')}`, `Q1 = **${br(q1)}** · Mediana (Q2) = **${br(q2)}** · Q3 = **${br(q3)}**`, `Média = ${br(m)}`]; },
    desafios: [['Faça a média ficar maior que Q3 mexendo em um só valor.', (v) => { const d = ord(v, K8); return d.reduce((s, x) => s + x, 0) / 8 > quartis(d)[2]; }], ['Deixe Q1, mediana e Q3 iguais.', (v) => { const [a, b, c] = quartis(ord(v, K8)); return a === b && b === c; }]] }],

  'est-04-dispersao': [{ tipo: 'calcular', titulo: 'Coeficiente de variação: quem varia mais?', instrucao: 'Compare dois setores com médias diferentes.',
    campos: [['ma', 'Média do setor A', 50, 0.01, 1e6, 1], ['sa', 'Desvio padrão de A', 5, 0, 1e6, 0.5], ['mb', 'Média do setor B', 200, 0.01, 1e6, 1], ['sb', 'Desvio padrão de B', 10, 0, 1e6, 0.5]],
    calc: ({ ma, sa, mb, sb }) => { const a = (sa / ma) * 100; const b = (sb / mb) * 100; return [`CV de A = ${br(sa)} ÷ ${br(ma)} = **${br(a)}%**`, `CV de B = ${br(sb)} ÷ ${br(mb)} = **${br(b)}%**`, a === b ? 'Mesma dispersão relativa.' : `Mais homogêneo: **setor ${a < b ? 'A' : 'B'}**`, `Variâncias: A = ${br(sa ** 2)} · B = ${br(sb ** 2)}`]; },
    desafios: [['Deixe A com desvio padrão maior que B, mas com CV menor.', ({ ma, sa, mb, sb }) => sa > sb && sa / ma < sb / mb], ['Iguale os CVs com médias diferentes.', ({ ma, sa, mb, sb }) => ma !== mb && sa > 0 && Math.abs(sa / ma - sb / mb) < 1e-12]] }],

  'est-05-exploracao': [{ tipo: 'calcular', titulo: 'Caça ao valor atípico', instrucao: 'Mude um valor para fora da faixa e veja a regra de 1,5 × IQR acusá-lo.',
    campos: oito.map(([k, r, v]) => [k, r, v, -1000, 1000, 1]),
    calc: (v) => { const d = ord(v, K8); const [q1, , q3] = quartis(d); const iqr = q3 - q1; const li = q1 - 1.5 * iqr; const ls = q3 + 1.5 * iqr; const at = d.filter((x) => x < li || x > ls); return [`Q1 = ${br(q1)} · Q3 = ${br(q3)} · IQR = **${br(iqr)}**`, `Limites: ${br(li)} a ${br(ls)}`, at.length ? `Possíveis atípicos: **${at.join(', ')}** (investigue antes de excluir)` : 'Nenhum possível atípico.']; },
    desafios: [['Crie um atípico **acima** do limite superior.', (v) => { const d = ord(v, K8); const [q1, , q3] = quartis(d); return d.some((x) => x > q3 + 1.5 * (q3 - q1)); }], ['Crie um atípico **abaixo** do limite inferior.', (v) => { const d = ord(v, K8); const [q1, , q3] = quartis(d); return d.some((x) => x < q1 - 1.5 * (q3 - q1)); }]] },
    { tipo: 'classificar', titulo: 'Leia o coeficiente de correlação', instrucao: 'r vai de −1 a +1; o sinal dá a direção e o módulo, a força.', categorias: [['pf', 'Positiva forte'], ['nf', 'Negativa forte'], ['fr', 'Fraca ou quase nula'], ['inv', 'Valor impossível']],
      itens: [['r = −0,9', 'nf', 'Perto de −1: relação linear negativa forte.'], ['r = 0,95', 'pf', 'Perto de +1: positiva forte.'], ['r = 0,1', 'fr', 'Perto de 0: pouca relação linear.'], ['r = 1,3', 'inv', 'r nunca passa de 1.'], ['r = −0,05', 'fr', 'Muito perto de zero.']] }],

  'est-06-distribuicoes': [{ tipo: 'calcular', titulo: 'Binomial e regra 68-95-99,7', instrucao: 'Parte de cima: experimento binomial. Parte de baixo: normal com média e desvio padrão.',
    campos: [['n', 'Tentativas (n)', 20, 1, 30, 1], ['p', 'Probabilidade de sucesso (p)', 0.5, 0, 1, 0.01], ['k', 'Sucessos exatos (k)', 10, 0, 30, 1], ['mu', 'Média da normal', 100, -1e4, 1e4, 1], ['sd', 'Desvio padrão da normal', 10, 0.01, 1e4, 1], ['x', 'Valor x', 115, -1e5, 1e5, 1]],
    calc: ({ n, p, k, mu, sd, x }) => { const q = 1 - p; const pk = k <= n ? comb(n, k) * p ** k * q ** (n - k) : 0; return [`Média np = **${br(n * p)}** · Variância npq = **${br(n * p * q)}**`, `P(exatamente ${k}) = **${br(pk * 100, 2)}%**`, `≈68% entre ${br(mu - sd)} e ${br(mu + sd)} · ≈95% entre ${br(mu - 2 * sd)} e ${br(mu + 2 * sd)} · ≈99,7% entre ${br(mu - 3 * sd)} e ${br(mu + 3 * sd)}`, `z de ${br(x)} = (${br(x)} − ${br(mu)}) ÷ ${br(sd)} = **${br((x - mu) / sd)}**`]; },
    desafios: [['Calcule 2 caras em 3 lançamentos (3/8 = 37,5%).', ({ n, p, k }) => n === 3 && p === 0.5 && k === 2], ['Escolha um x com z = −2.', ({ mu, sd, x }) => Math.abs((x - mu) / sd + 2) < 1e-9]] }],

  'est-07-inferencia': [{ tipo: 'calcular', titulo: 'Intervalo de confiança', instrucao: 'Estimativa pontual ± margem de erro.',
    campos: [['m', 'Média amostral (x̄)', 10, -1e6, 1e6, 0.5], ['e', 'Margem de erro (E)', 2, 0, 1e6, 0.5]],
    calc: ({ m, e }) => [`Intervalo: (${br(m)} − ${br(e)}; ${br(m)} + ${br(e)}) = **(${br(m - e)}; ${br(m + e)})**`, `Amplitude: ${br(2 * e)} · centro: ${br(m)}`, 'Mais confiança → margem maior → intervalo mais largo.'],
    desafios: [['Monte o intervalo (47; 53).', ({ m, e }) => m === 50 && e === 3]] },
    { tipo: 'classificar', titulo: 'Decisão certa ou erro?', instrucao: 'Compare a realidade (H0 verdadeira ou falsa) com a decisão do teste.', categorias: [['ok', 'Decisão correta'], ['e1', 'Erro tipo I (α)'], ['e2', 'Erro tipo II (β)']],
      itens: [['H0 verdadeira e o analista rejeita H0.', 'e1', 'Rejeitar H0 verdadeira é erro tipo I.'], ['H0 falsa e o analista não rejeita H0.', 'e2', 'Não rejeitar H0 falsa é erro tipo II.'], ['H0 falsa e o analista rejeita H0.', 'ok', 'É o poder do teste (1 − β).'], ['H0 verdadeira e o analista não rejeita H0.', 'ok', 'Decisão correta.'], ['No tribunal (H0 = inocente), condenar um inocente.', 'e1', 'Corresponde a rejeitar H0 verdadeira.']] }],

  'est-08-regressao': [{ tipo: 'calcular', titulo: 'Usando a reta para prever', instrucao: 'ŷ = a + b·x. Mude os coeficientes e o x.',
    campos: [['a', 'Intercepto (a)', 2, -1e4, 1e4, 0.5], ['b', 'Coeficiente angular (b)', 3, -1e4, 1e4, 0.5], ['x', 'Valor de x', 4, -1e4, 1e4, 0.5]],
    calc: ({ a, b, x }) => [`ŷ = ${br(a)} + ${br(b)} × ${br(x)} = **${br(a + b * x)}**`, `Cada unidade a mais em x muda ŷ em **${br(b)}**`, `Para x = 0, ŷ = ${br(a)} (o intercepto)`],
    desafios: [['Use ŷ = 10 + 0,5x com x = 20 (resultado 20).', ({ a, b, x }) => a === 10 && b === 0.5 && x === 20], ['Monte uma reta decrescente.', ({ b }) => b < 0]] },
    { tipo: 'classificar', titulo: 'Que tipo de amostragem?', instrucao: 'Estratos: sorteio dentro de cada um. Conglomerados: sorteio de grupos inteiros.', categorias: [['s', 'Aleatória simples'], ['e', 'Estratificada'], ['c', 'Por conglomerados'], ['si', 'Sistemática']],
      itens: [['Sortear servidores em cada secretaria, na proporção de cada uma.', 'e', 'Cada secretaria é um estrato.'], ['Sortear 5 escolas e entrevistar todos os alunos delas.', 'c', 'Grupos inteiros sorteados.'], ['Toda amostra de 50 pessoas tem a mesma chance de sair.', 's', 'Definição de aleatória simples.'], ['Começar num ponto sorteado e pegar a cada 10º da lista.', 'si', 'Intervalo fixo após início aleatório.']] }],

  'est-09-series': [{ tipo: 'calcular', titulo: 'Média móvel de 3 meses', instrucao: 'Seis meses de arrecadação. A média móvel suaviza os solavancos.',
    campos: [['m1', 'Mês 1', 9, 0, 1e6, 1], ['m2', 'Mês 2', 8, 0, 1e6, 1], ['m3', 'Mês 3', 9, 0, 1e6, 1], ['m4', 'Mês 4', 12, 0, 1e6, 1], ['m5', 'Mês 5', 9, 0, 1e6, 1], ['m6', 'Mês 6', 12, 0, 1e6, 1]],
    calc: (v) => { const s = [v.m1, v.m2, v.m3, v.m4, v.m5, v.m6]; const mm = s.slice(2).map((_, i) => (s[i] + s[i + 1] + s[i + 2]) / 3); return [`Série: ${s.join(', ')}`, `MM3: ${mm.map((x, i) => `mês ${i + 3}: **${br(x, 3)}**`).join(' · ')}`, mm[3] > mm[0] ? 'A média móvel sobe: sinal de tendência de alta.' : mm[3] < mm[0] ? 'A média móvel cai: sinal de tendência de baixa.' : 'Média móvel estável.']; },
    desafios: [['Crie uma série crescente em todos os meses.', (v) => { const s = [v.m1, v.m2, v.m3, v.m4, v.m5, v.m6]; return s.every((x, i) => i === 0 || x > s[i - 1]); }], ['Deixe a média móvel constante mesmo com valores diferentes (padrão que se repete a cada 3 meses).', (v) => v.m4 === v.m1 && v.m5 === v.m2 && v.m6 === v.m3 && !(v.m1 === v.m2 && v.m2 === v.m3)]] }],
};
