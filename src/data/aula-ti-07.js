// Aula completa — TI-07 Programação: lógica de programação (variáveis, condição, repetição) com execução passo a passo.
// Estado editorial: "em_revisao" = conferida pelo autor contra as fontes; revisão humana PENDENTE.
// Os programas do visual são FIXOS e simulados em JavaScript; o app não executa código digitado pelo aluno.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'O tutorial do Python — 3. Uma introdução informal ao Python', autor: 'Python Software Foundation (documentação oficial, tradução pt-BR)', url: 'https://docs.python.org/pt-br/3/tutorial/introduction.html', publicacao: 'documentação 3.15', consulta: CONSULTA, trechos: '3.1.1 (operadores, atribuição com “=”, divisão / // %); 3.3 Primeiros passos para a programação (Fibonacci com while, atribuição múltipla com o lado direito avaliado antes, comparações < > == <= >= !=, indentação como bloco, print).' },
  { titulo: 'O tutorial do Python — 4. Mais ferramentas de controle de fluxo', autor: 'Python Software Foundation (documentação oficial, tradução pt-BR)', url: 'https://docs.python.org/pt-br/3/tutorial/controlflow.html', publicacao: 'documentação 3.15', consulta: CONSULTA, trechos: '4.1 if/elif/else (elif substitui switch/case); 4.2 for itera sobre os itens de uma sequência; 4.3 range() (o ponto de parada nunca é incluído); 4.4 break.' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra as fontes em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TI-07', versao: 1,
};
const SKILL = 'ti-logica-prog';
const base = { skill: SKILL, disciplina: 'TI', topico: 'TI-07', versao: 1, autoria: AUTORIA };

export const QUESTOES_TI07 = [
  {
    ...base, id: 'aula-ti07-q1',
    enunciado: 'Considere o programa em Python:\n\nx = 3\npassos = 0\nwhile x <= 50:\n    x = x * 2\n    passos = passos + 1\nprint(x, passos)\n\nO que será exibido?',
    pistas: [
      'Pista 1: monte uma tabela com as colunas x e passos e atualize a cada volta.',
      'Pista 2: a condição é testada ANTES de cada volta: enquanto x for menor ou igual a 50, o corpo roda.',
      'Pista 3: x vale 3, 6, 12, 24, 48… Quando x passa a 96, a condição fica falsa e o laço para.',
    ],
    simples: 'Faça o “teste de mesa”: anote os valores das variáveis linha por linha.',
    alternativas: [
      { texto: '48 4', comentario: 'Incorreta. Com x = 48, a condição 48 <= 50 ainda é verdadeira, então o corpo roda mais uma vez: x vira 96 e passos vira 5.' },
      { texto: '96 5', correta: true, comentario: 'Correta. Voltas: x = 6 (passos 1), 12 (2), 24 (3), 48 (4), 96 (5). Em seguida, 96 <= 50 é falso, o laço termina e print mostra 96 5.' },
      { texto: '96 6', comentario: 'Incorreta. passos começa em 0 e soma 1 a cada volta. Foram 5 voltas, não 6.' },
      { texto: '48 5', comentario: 'Incorreta. x e passos mudam juntos na mesma volta. Quando passos chega a 5, x já é 96.' },
      { texto: 'Nada: o laço nunca termina.', comentario: 'Incorreta. x dobra a cada volta e acaba passando de 50, o que torna a condição falsa. Laço infinito aconteceria se x nunca mudasse.' },
    ],
  },
  {
    ...base, id: 'aula-ti07-q2',
    enunciado: 'Considere o programa em Python:\n\ntotal = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)\n\nO valor exibido é',
    pistas: [
      'Pista 1: quais valores i assume? range(início, fim) vai do início até ANTES do fim.',
      'Pista 2: range(1, 5) gera 1, 2, 3, 4. O 5 não entra.',
      'Pista 3: some: 0 + 1 + 2 + 3 + 4.',
    ],
    simples: 'range(1, 5) = 1, 2, 3, 4: o número final nunca é incluído.',
    alternativas: [
      { texto: '15', comentario: 'Incorreta. Esse seria o resultado se o 5 entrasse (1+2+3+4+5). Na função range, o ponto de parada nunca é incluído.' },
      { texto: '6', comentario: 'Incorreta. 6 = 1+2+3: faltou o 4. range(1, 5) inclui o 4.' },
      { texto: '4', comentario: 'Incorreta. 4 é o último valor de i, não a soma acumulada em total.' },
      { texto: '0', comentario: 'Incorreta. total começa em 0, mas recebe a soma de i em cada volta do for.' },
      { texto: '10', correta: true, comentario: 'Correta. i vale 1, 2, 3 e 4, e total acumula 1, 3, 6 e 10. O tutorial oficial explica que o ponto de parada do range nunca é incluído.' },
    ],
  },
  {
    ...base, id: 'aula-ti07-q3',
    enunciado: 'Considere o programa em Python:\n\nnota = 6\nif nota >= 9:\n    print(\'A\')\nelif nota >= 6:\n    print(\'B\')\nelif nota >= 4:\n    print(\'C\')\nelse:\n    print(\'D\')\n\nO que será exibido?',
    pistas: [
      'Pista 1: as condições são testadas de cima para baixo.',
      'Pista 2: a primeira condição verdadeira executa o seu bloco, e as demais são puladas.',
      'Pista 3: 6 >= 9 é falso; 6 >= 6 é verdadeiro.',
    ],
    simples: 'No if/elif/else, só roda o bloco da PRIMEIRA condição verdadeira.',
    alternativas: [
      { texto: 'B e C, pois 6 também é maior ou igual a 4.', comentario: 'Incorreta. Depois que uma condição do if/elif é verdadeira, as demais nem são testadas. Por isso C não aparece.' },
      { texto: 'D', comentario: 'Incorreta. O else só roda se TODAS as condições anteriores forem falsas. Aqui, nota >= 6 é verdadeira.' },
      { texto: 'B', correta: true, comentario: 'Correta. 6 >= 9 é falso; 6 >= 6 é verdadeiro, então imprime B e encerra a estrutura. O elif é a abreviação de “else if” e substitui o switch/case de outras linguagens (tutorial oficial, 4.1).' },
      { texto: 'A, B e C', comentario: 'Incorreta. Mesmo se várias condições fossem verdadeiras, o if/elif executaria só a primeira. E 6 >= 9 é falso.' },
      { texto: 'Nada, pois nenhuma condição compara a nota com exatamente 6.', comentario: 'Incorreta. O operador >= significa “maior OU igual”: 6 >= 6 é verdadeiro.' },
    ],
  },
];

// ---------- Programas do executor passo a passo (simulados) ----------
// Cada passo: { linha (índice da linha recém-executada), vars, saida, nota }
function fib(separado) {
  const passos = []; let a = 0; let b = 1; const saida = [];
  const snap = (linha, nota) => passos.push({ linha, vars: { a, b }, saida: [...saida], nota });
  snap(0, separado ? 'a recebe 0.' : 'Atribuição múltipla: a recebe 0 e b recebe 1 ao mesmo tempo.');
  if (separado) snap(1, 'b recebe 1.');
  const L = separado ? { cond: 2, pr: 3, l1: 4, l2: 5 } : { cond: 1, pr: 2, l1: 3 };
  for (;;) {
    if (!(a < 10)) { snap(L.cond, `Teste: ${a} < 10 é FALSO. O laço termina.`); break; }
    snap(L.cond, `Teste: ${a} < 10 é verdadeiro. Entra no corpo do laço.`);
    saida.push(String(a)); snap(L.pr, `print(a) mostra ${a}.`);
    if (separado) {
      const antigo = a; a = b; snap(L.l1, `a = b → a passa a valer ${a}. O valor antigo de a (${antigo}) se perdeu!`);
      b = a + b; snap(L.l2, `b = a + b usa o a NOVO: ${a} + ${b - a} = ${b}.`);
    } else {
      const [na, nb] = [b, a + b];
      snap(L.l1, `Lado direito avaliado primeiro: (b, a + b) = (${b}, ${a} + ${b}) = (${na}, ${nb}). Depois a = ${na} e b = ${nb}.`);
      a = na; b = nb; passos[passos.length - 1].vars = { a, b };
    }
  }
  return passos;
}
function aprovados() {
  const passos = []; const notas = [7, 4, 9]; let aprov = 0; const saida = []; let n = '—';
  const snap = (linha, nota) => passos.push({ linha, vars: { notas: '[7, 4, 9]', aprovados: aprov, n }, saida: [...saida], nota });
  snap(0, 'notas recebe a lista [7, 4, 9].');
  snap(1, 'aprovados começa em 0 (contador).');
  for (const x of notas) {
    n = x; snap(2, `O for pega o próximo item da lista: n = ${n}.`);
    if (n >= 6) { snap(3, `Teste: ${n} >= 6 é verdadeiro.`); aprov += 1; snap(4, `aprovados = aprovados + 1 → ${aprov}.`); } else snap(3, `Teste: ${n} >= 6 é falso. Pula o bloco do if.`);
  }
  snap(2, 'Acabaram os itens da lista: o for termina.');
  saida.push(String(aprov)); snap(5, `print(aprovados) mostra ${aprov}.`);
  return passos;
}
function dobra() {
  const passos = []; let x = 3; let p = 0; const saida = [];
  const snap = (linha, nota) => passos.push({ linha, vars: { x, passos: p }, saida: [...saida], nota });
  snap(0, 'x recebe 3.'); snap(1, 'passos recebe 0.');
  for (;;) {
    if (!(x <= 50)) { snap(2, `Teste: ${x} <= 50 é FALSO. O laço termina.`); break; }
    snap(2, `Teste: ${x} <= 50 é verdadeiro.`);
    x *= 2; snap(3, `x = x * 2 → ${x}.`);
    p += 1; snap(4, `passos = passos + 1 → ${p}.`);
  }
  saida.push(`${x} ${p}`); snap(5, `print(x, passos) mostra ${x} ${p}.`);
  return passos;
}

export const PROGRAMAS = [
  {
    id: 'fib', titulo: 'Fibonacci (exemplo do tutorial oficial)',
    linhas: ['a, b = 0, 1', 'while a < 10:', '    print(a)', '    a, b = b, a + b'],
    previsao: { pergunta: 'Antes de executar: quais números serão impressos?', opcoes: ['0 1 1 2 3 5 8', '0 1 2 3 4 5 6 7 8 9', '0 1 1 2 3 5 8 13'], certa: 0 },
    passos: fib(false),
  },
  {
    id: 'fib-errado', titulo: 'Fibonacci com atribuições separadas (armadilha)',
    linhas: ['a = 0', 'b = 1', 'while a < 10:', '    print(a)', '    a = b', '    b = a + b'],
    previsao: { pergunta: 'Mudou só a forma de atribuir. A saída continua igual à do Fibonacci?', opcoes: ['Sim, imprime 0 1 1 2 3 5 8', 'Não, imprime 0 1 2 4 8'], certa: 1 },
    passos: fib(true),
  },
  {
    id: 'aprov', titulo: 'Contar aprovados (for + if)',
    linhas: ['notas = [7, 4, 9]', 'aprovados = 0', 'for n in notas:', '    if n >= 6:', '        aprovados = aprovados + 1', 'print(aprovados)'],
    previsao: { pergunta: 'Antes de executar: quanto vale aprovados no final?', opcoes: ['3', '2', '1'], certa: 1 },
    passos: aprovados(),
  },
  {
    id: 'dobra', titulo: 'Dobrar até passar de 50 (while com contador)',
    linhas: ['x = 3', 'passos = 0', 'while x <= 50:', '    x = x * 2', '    passos = passos + 1', 'print(x, passos)'],
    previsao: { pergunta: 'Antes de executar: o que será impresso?', opcoes: ['48 4', '96 5', '96 6'], certa: 1 },
    passos: dobra(),
  },
];

export const AULA_TI07 = {
  id: 'ti-07-logica',
  disciplina: 'TI',
  topico: 'TI-07',
  skill: SKILL,
  titulo: 'Lógica de programação: variáveis, decisões e repetições',
  subtitulo: 'Fazendo o “teste de mesa” linha por linha, como a banca cobra',
  duracaoMin: 18,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'executor',
  desafioTitulo: 'Qual bloco do if/elif roda?',
  objetivo: 'Acompanhar a execução de um programa curto linha por linha, prevendo os valores das variáveis e a saída em estruturas de atribuição, decisão (if/elif/else) e repetição (while e for).',
  preRequisitos: [
    { titulo: 'O que é um algoritmo', texto: 'Algoritmo é uma sequência finita de passos para resolver um problema, como uma receita. Um programa é um algoritmo escrito numa linguagem que o computador executa. Os exemplos desta aula estão em Python, mas a lógica vale para o pseudocódigo das provas.' },
  ],
  situacao: 'Uma questão mostra 6 linhas de código e pergunta: “o que será impresso?”. Não dá para rodar o programa na prova. O jeito é fazer o “teste de mesa”: executar com lápis, linha por linha, anotando os valores das variáveis. Nesta aula, você vai treinar isso, e o app mostra cada passo para você conferir.',
  camadas: {
    zero: [
      '**Variável** é uma caixinha com nome que guarda um valor. Em Python, o sinal **=** significa “recebe”: `x = 3` coloca 3 na caixinha x. Não é o “igual” da matemática: `x = x + 1` quer dizer “x recebe o valor atual de x mais 1”.',
      'Um programa roda **de cima para baixo**, uma linha de cada vez. Duas estruturas mudam esse caminho: a **decisão** (`if`: “se isto for verdade, faça aquilo”) e a **repetição** (`while` e `for`: “repita enquanto…” ou “para cada item…”).',
      'O **teste de mesa** é fazer uma tabela com uma coluna para cada variável e anotar o novo valor sempre que uma linha mudar alguma coisa. É assim que se responde “o que será impresso?”.',
    ],
    melhor: [
      '**Comparações** dão verdadeiro ou falso: `<`, `>`, `==` (igual), `<=`, `>=`, `!=` (diferente). Atenção: `=` atribui; `==` compara.',
      '**if / elif / else:** as condições são testadas de cima para baixo, e só o bloco da **primeira** verdadeira roda. O `else` roda se nenhuma for verdadeira. O `elif` (“else if”) substitui o switch/case de outras linguagens.',
      '**while:** testa a condição **antes** de cada volta. Se for falsa logo de início, o corpo não roda nenhuma vez. Se nada no corpo mudar a condição, o laço nunca termina (laço infinito).',
      '**for:** percorre os itens de uma sequência (lista, texto). Com `range(início, fim)`, gera números do início até **antes** do fim: `range(1, 5)` dá 1, 2, 3, 4; `range(5)` dá 0 a 4.',
      '**Indentação:** em Python, o recuo à esquerda define o bloco. As linhas com o mesmo recuo depois de `if`, `while` ou `for` fazem parte dele.',
    ],
    prova: [
      '**Atribuição múltipla:** em `a, b = b, a + b`, todo o lado direito é calculado **antes** de atribuir. Fazer `a = b` e depois `b = a + b` dá outro resultado, porque o valor antigo de a se perde.',
      '**Contador × acumulador:** o contador soma 1 (`passos = passos + 1`); o acumulador soma um valor variável (`total = total + i`). Ambos precisam começar com um valor inicial, normalmente 0.',
      '**Pegadinhas com range:** o último número nunca entra. `range(0, 10, 3)` gera 0, 3, 6, 9 (o terceiro número é o passo).',
      '**Operadores:** `/` sempre dá número com casas decimais (17 / 3 = 5,666…); `//` é a divisão inteira (17 // 3 = 5); `%` é o resto (17 % 3 = 2).',
    ],
  },
  explicacoesAlternativas: [
    'Pense numa receita com “mexa ATÉ engrossar”. Antes de cada mexida você confere se já engrossou: é o while. “Para cada ovo da caixa, quebre o ovo” é o for: ele passa por cada item. “Se a massa estiver seca, acrescente leite” é o if.',
    'Imagine as variáveis como post-its colados na geladeira. Atribuir é riscar o número antigo e escrever o novo. O teste de mesa é só ir trocando os post-its na ordem em que as linhas mandam.',
    'Leia o código em voz alta trocando os símbolos por palavras: “=” vira “recebe”, “==” vira “é igual a?”, “while” vira “enquanto”, “for n in notas” vira “para cada n em notas”.',
  ],
  exemplos: [
    '`x = 10` e depois `x = x - 3`: x passa a valer 7. O valor 10 foi substituído.',
    '`for letra in "SEFAZ":` repete 5 vezes, uma para cada letra.',
    '`while saldo > 0:` sem nada que diminua o saldo dentro do bloco é um laço infinito.',
    '`17 // 3` dá 5 e `17 % 3` dá 2, porque 5 × 3 + 2 = 17 (exemplo do tutorial oficial).',
  ],
  analogia: {
    situacao: 'Seguir uma receita de bolo com um caderno de anotações ao lado.',
    conceito: 'Execução sequencial, decisões, repetições e o teste de mesa.',
    correspondencias: [
      ['Ingredientes anotados no caderno', 'Variáveis e seus valores atuais'],
      ['Ler a receita de cima para baixo', 'Execução sequencial, linha por linha'],
      ['“Se estiver seco, acrescente leite”', 'if: decisão por uma condição'],
      ['“Mexa até engrossar” (confere antes de mexer)', 'while: repete enquanto a condição for verdadeira'],
      ['“Para cada ovo, quebre”', 'for: percorre cada item de uma sequência'],
    ],
    limites: 'Na cozinha, você interpreta instruções vagas (“até engrossar”); o computador só entende condições exatas (`a < 10`). Uma receita também não tem a atribuição múltipla, em que vários valores mudam “ao mesmo tempo”. E o computador nunca se cansa: se a condição nunca ficar falsa, ele repete para sempre.',
  },
  definicao: {
    titulo: 'Definições técnicas',
    itens: [
      'Atribuição: o sinal “=” atribui um valor a uma variável; usar uma variável sem valor atribuído gera erro (tutorial Python, 3.1.1).',
      'Atribuição múltipla: as expressões do lado direito são avaliadas primeiro, da esquerda para a direita, antes da atribuição (tutorial, 3.3).',
      'while: executa enquanto a condição permanece verdadeira; o corpo do laço é definido pela indentação (tutorial, 3.3).',
      'if/elif/else: pode haver zero ou mais elif, e o else é opcional; a sequência substitui o switch/case (tutorial, 4.1).',
      'for: itera sobre os itens de qualquer sequência, na ordem em que aparecem; range() gera progressões aritméticas sem incluir o ponto de parada (tutorial, 4.2 e 4.3).',
    ],
  },
  exemploResolvido: {
    enunciado: 'Teste de mesa:\n\ns = 0\nfor k in range(3):\n    s = s + k * 2\nprint(s)',
    passos: [
      '**Dados.** Uma variável acumuladora s, que começa em 0, e um for com range(3).',
      '**O que se quer.** O valor impresso no final.',
      '**Regra e por que usar.** range(3) gera 0, 1 e 2 (sem o 3). A cada volta, s recebe s + k × 2.',
      '**Volta 1 (k = 0):** s = 0 + 0 = 0. **Volta 2 (k = 1):** s = 0 + 2 = 2. **Volta 3 (k = 2):** s = 2 + 4 = 6.',
      '**Fim do for:** não há mais valores. print(s) mostra 6.',
      '**Conferência.** Soma dos dobros de 0, 1 e 2: 0 + 2 + 4 = 6. Bate.',
    ],
  },
  exercicioAcompanhado: 'aula-ti07-q1',
  exercicioIndependente: 'aula-ti07-q2',
  exercicioExtra: 'aula-ti07-q3',
  errosFrequentes: [
    ['Incluir o último número do range.', 'range(1, 5) para no 4.'],
    ['Achar que o elif testa tudo.', 'Só o bloco da primeira condição verdadeira roda.'],
    ['Confundir = com ==.', '= atribui um valor; == compara dois valores.'],
    ['Trocar a atribuição múltipla por linhas separadas.', 'Em a, b = b, a + b, o lado direito usa os valores antigos; em linhas separadas, não.'],
    ['Esquecer de testar a condição do while depois da última volta.', 'O laço só para quando a condição é testada e dá falso, e isso pode acontecer depois de uma volta a mais do que você imagina.'],
  ],
  explique: 'Com suas palavras: qual é a diferença entre while e for? Dê um exemplo do dia a dia para cada um.',
  revisao: [
    ['O que significa x = x + 1?', 'x recebe o valor atual de x mais 1 (atribuição, não igualdade matemática).'],
    ['Quais valores range(2, 6) gera?', '2, 3, 4 e 5 (o 6 não entra).'],
    ['Num if/elif/else, quantos blocos podem rodar?', 'No máximo um: o da primeira condição verdadeira (ou o else).'],
    ['Quando o corpo de um while não roda nenhuma vez?', 'Quando a condição já é falsa no primeiro teste.'],
    ['De volta à situação inicial: como responder “o que será impresso?” sem computador?', 'Com o teste de mesa: tabela das variáveis atualizada linha por linha até o print.'],
  ],
  referencias: FONTES,
};
