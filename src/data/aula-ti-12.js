// Aula completa — TI-12 Business Intelligence: modelo dimensional, cubo OLAP e suas operações.
// Estado editorial: "em_revisao" = conferida pelo autor contra as fontes; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'What is OLAP (online analytical processing)?', autor: 'IBM (IBM Think)', url: 'https://www.ibm.com/think/topics/olap', publicacao: 'página on-line, sem data indicada', consulta: CONSULTA, trechos: 'Cubo OLAP e hierarquia de conceitos; drill-down, roll-up, slice, dice e pivot; MOLAP, ROLAP e HOLAP.' },
  { titulo: 'Web-enabled OLAP Tutorial — OLAP Operations', autor: 'Drexel University (College of Computing & Informatics)', url: 'https://cci.drexel.edu/faculty/song/courses/info%20607/tutorial_OLAP/operations.htm', publicacao: 'material de curso (INFO 607), sem data indicada', consulta: CONSULTA, trechos: 'Roll-up como agregação adicional (equivalente a GROUP BY pela hierarquia); drill-down como o oposto; slice como seleção em uma dimensão que reduz a dimensionalidade; dice como seleção de faixa ou em mais de uma dimensão; pivot como rotação dos eixos; drill-across e drill-through.' },
  { titulo: 'Star Schemas and OLAP Cubes — Kimball Dimensional Modeling Techniques', autor: 'Kimball Group', url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/star-schema-olap-cube/', publicacao: 'página on-line', consulta: CONSULTA, trechos: 'Modelo dimensional separa medidas (fatos) do contexto descritivo (dimensões: quem, o quê, onde, quando, por quê, como); esquema estrela = tabelas de fato ligadas a tabelas de dimensão por chaves primária/estrangeira; cubo OLAP costuma derivar de um esquema estrela.' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra as fontes em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TI-12', versao: 1,
};
const SKILL = 'ti-olap';
const base = { skill: SKILL, disciplina: 'TI', topico: 'TI-12', versao: 1, autoria: AUTORIA };

export const QUESTOES_TI12 = [
  {
    ...base, id: 'aula-ti12-q1',
    enunciado: 'Um analista da Secretaria da Fazenda consulta, num cubo OLAP, a arrecadação de ICMS por trimestre. Em seguida, passa a visualizar os mesmos dados por mês. A operação realizada foi',
    pistas: [
      'Pista 1: trimestre → mês é descer na hierarquia da dimensão tempo (ano > trimestre > mês > dia).',
      'Pista 2: descer na hierarquia mostra MAIS detalhe.',
      'Pista 3: a operação de “perfurar” rumo ao detalhe tem nome em inglês: drill-…',
    ],
    simples: 'Mais detalhe (trimestre → mês) = drill-down. Menos detalhe (mês → trimestre) = roll-up.',
    alternativas: [
      { texto: 'roll-up, porque os dados foram reorganizados por período.', comentario: 'Incorreta. Roll-up é o caminho inverso: sobe na hierarquia e agrega (de mês para trimestre), mostrando menos detalhe.' },
      { texto: 'slice, porque o tempo foi fixado em um único valor.', comentario: 'Incorreta. Nenhum valor foi fixado: o analista continua vendo todos os períodos, só que mais detalhados.' },
      { texto: 'drill-down, pois desceu na hierarquia da dimensão tempo, de dados menos detalhados para mais detalhados.', correta: true, comentario: 'Correta. Drill-down converte dados menos detalhados em mais detalhados, descendo na hierarquia de conceitos. O exemplo da IBM é justamente passar do trimestre para o mês.' },
      { texto: 'pivot, porque a visão do cubo foi girada.', comentario: 'Incorreta. Pivot troca os eixos (o que estava nas linhas vai para as colunas). Aqui o nível de detalhe mudou, não a posição dos eixos.' },
      { texto: 'dice, porque foi selecionado um subcubo com vários meses.', comentario: 'Incorreta. Dice filtra um subconjunto de valores, em uma faixa ou em várias dimensões. Aqui nada foi filtrado: todo o período continua na tela, só que mais detalhado.' },
    ],
  },
  {
    ...base, id: 'aula-ti12-q2',
    enunciado: 'Num cubo com as dimensões Tempo, Região e Tributo, o gestor fixa Tributo = “IPVA” e passa a analisar apenas Tempo × Região. Essa operação é chamada de',
    pistas: [
      'Pista 1: um único valor de UMA dimensão foi escolhido.',
      'Pista 2: o cubo perdeu uma dimensão: de 3 eixos para 2.',
      'Pista 3: é como cortar uma fatia do cubo.',
    ],
    simples: 'Fixar um valor de uma dimensão e “cortar uma fatia” do cubo = slice.',
    alternativas: [
      { texto: 'slice, que seleciona um valor em uma dimensão e gera um subcubo com uma dimensão a menos.', correta: true, comentario: 'Correta. O slice faz uma seleção em uma dimensão e reduz a dimensionalidade do cubo (Drexel). Fixando Tributo = IPVA, sobra a grade Tempo × Região.' },
      { texto: 'drill-across, que combina dois cubos com dimensões comuns.', comentario: 'Incorreta. Drill-across acessa mais de uma tabela de fatos ligadas por dimensões comuns. Aqui existe um único cubo.' },
      { texto: 'roll-up, que remove o tributo somando os seus valores.', comentario: 'Incorreta. Roll-up agregaria todos os tributos (IPVA + ICMS). Aqui só o IPVA foi mantido, os outros foram descartados.' },
      { texto: 'pivot, que troca o tributo de lugar com a região.', comentario: 'Incorreta. Pivot só gira os eixos e não descarta valores.' },
      { texto: 'drill-through, que vai até as tabelas relacionais de origem.', comentario: 'Incorreta. Drill-through desce até o nível mais baixo, nas tabelas relacionais de base. Não é o caso.' },
    ],
  },
  {
    ...base, id: 'aula-ti12-q3',
    enunciado: 'Num modelo dimensional de arrecadação montado em esquema estrela, os itens “valor arrecadado” e “região do contribuinte” correspondem, respectivamente, a',
    pistas: [
      'Pista 1: o modelo dimensional separa MEDIDAS (números que se somam) do CONTEXTO (quem, o quê, onde, quando).',
      'Pista 2: “valor arrecadado” é um número somável; “região” responde “onde”.',
      'Pista 3: no esquema estrela, a tabela de fatos fica no centro, ligada às tabelas de dimensão por chave primária/estrangeira.',
    ],
    simples: 'Número que se soma = fato. Contexto (onde, quando, o quê) = dimensão.',
    alternativas: [
      { texto: 'uma dimensão e um fato.', comentario: 'Incorreta. Está invertido: o valor é a medida (fato) e a região é o contexto (dimensão).' },
      { texto: 'duas dimensões, já que ambos descrevem a arrecadação.', comentario: 'Incorreta. O valor arrecadado é uma medição numérica que se agrega (soma). Isso é fato, não dimensão.' },
      { texto: 'dois fatos, já que ambos ficam na tabela central.', comentario: 'Incorreta. A região é descrição (“onde”) e fica numa tabela de dimensão, ligada à tabela de fatos por chave estrangeira.' },
      { texto: 'um cubo e um esquema floco de neve.', comentario: 'Incorreta. Cubo e esquema são formas de organizar o modelo inteiro, não papéis de atributos individuais.' },
      { texto: 'um fato (medida) e uma dimensão (contexto descritivo).', correta: true, comentario: 'Correta. O modelo dimensional divide os dados em medidas e contexto descritivo (Kimball). Valor arrecadado é a medida da tabela de fatos; região é atributo de uma tabela de dimensão.' },
    ],
  },
];

// Cubo fictício de arrecadação (R$ milhões) — DADOS FICTÍCIOS, só para a aula.
export const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun'];
export const TRIMESTRE_DO_MES = { jan: '1º tri', fev: '1º tri', mar: '1º tri', abr: '2º tri', mai: '2º tri', jun: '2º tri' };
export const REGIOES = ['Capital', 'Interior'];
export const TRIBUTOS = ['ICMS', 'IPVA'];
const V = {
  Capital: { ICMS: [520, 480, 510, 530, 500, 540], IPVA: [180, 150, 60, 40, 35, 30] },
  Interior: { ICMS: [610, 590, 600, 620, 605, 630], IPVA: [140, 120, 50, 35, 30, 25] },
};
export const FATOS = MESES.flatMap((mes, i) => REGIOES.flatMap((regiao) => TRIBUTOS.map((tributo) => ({ mes, trimestre: TRIMESTRE_DO_MES[mes], regiao, tributo, valor: V[regiao][tributo][i] }))));

export const DESAFIOS_CUBO = [
  { id: 'mes', texto: 'Veja a arrecadação mês a mês.', dica: 'Desça na hierarquia do tempo.' },
  { id: 'icms', texto: 'Mostre só o ICMS, comparando tempo e região.', dica: 'Fixe um valor de uma dimensão.' },
  { id: 'girar', texto: 'Coloque as regiões nas linhas.', dica: 'Gire os eixos.' },
  { id: 'dice', texto: 'Mostre só o 1º trimestre na Capital.', dica: 'Filtre em mais de uma dimensão.' },
];

export const AULA_TI12 = {
  id: 'ti-12-olap',
  disciplina: 'TI',
  topico: 'TI-12',
  skill: SKILL,
  titulo: 'Cubo OLAP: drill-down, roll-up, slice, dice e pivot',
  subtitulo: 'Como o BI responde perguntas olhando os dados de vários ângulos',
  duracaoMin: 16,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'cubo',
  desafioTitulo: 'Fato ou dimensão?',
  objetivo: 'Reconhecer fatos e dimensões num modelo dimensional e identificar, em uma situação, qual operação OLAP foi usada: drill-down, roll-up, slice, dice ou pivot.',
  preRequisitos: [
    { titulo: 'Tabela, linha e coluna', texto: 'Uma tabela organiza dados em linhas e colunas, como uma planilha. Somar uma coluna por grupo (por exemplo, total por região) é o tipo de pergunta que o BI faz o tempo todo. Se ainda não viu, a microlição de Banco de Dados ajuda.' },
  ],
  situacao: 'A secretária pergunta: “Quanto arrecadamos de IPVA no interior no primeiro trimestre? E como isso se compara mês a mês com a capital?”. A planilha tem milhares de linhas, uma por pagamento. Que operações de “girar e cortar” os dados levam até essas respostas? Ao fim da aula, você vai saber nomeá-las.',
  camadas: {
    zero: [
      '**BI (Business Intelligence)** é usar os dados da organização para responder perguntas e tomar decisões. Para isso, os dados são organizados de um jeito próprio para análise.',
      'No **modelo dimensional**, cada dado vira **fato** ou **dimensão**. **Fato** é a medida, o número que se soma (valor arrecadado). **Dimensão** é o contexto: quando (tempo), onde (região), o quê (tributo).',
      'Imagine um **cubo** de cubinhos: cada eixo é uma dimensão (tempo, região, tributo), e dentro de cada cubinho está o fato (o valor). Analisar é girar, cortar e aproximar esse cubo.',
    ],
    melhor: [
      '**Drill-down:** vai do menos detalhado para o mais detalhado, descendo na hierarquia (trimestre → mês) ou acrescentando uma dimensão.',
      '**Roll-up:** é o oposto. Agrega subindo na hierarquia (mês → trimestre, cidade → país) ou retirando uma dimensão. Em SQL, equivale a agrupar num nível mais alto (GROUP BY).',
      '**Slice:** seleciona um valor em **uma** dimensão (Tributo = ICMS) e gera um subcubo com uma dimensão a menos. É a “fatia”.',
      '**Dice:** seleciona um subcubo filtrando **várias** dimensões ou uma faixa de valores (1º trimestre **e** Capital). É o “cubinho” recortado.',
      '**Pivot (rotate):** gira os eixos para ver os mesmos dados de outro ângulo, trocando o que está nas linhas com o que está nas colunas.',
    ],
    prova: [
      '**Truque de memória:** drill-**down** desce para o detalhe; roll-**up** sobe para o resumo. Slice é uma fatia (uma dimensão fixada); dice é um dado, um cubinho (várias dimensões filtradas). Pivot gira.',
      'A banca troca slice por dice. Pergunte: fixou um valor de **uma** dimensão (slice) ou restringiu **mais de uma** dimensão ou uma faixa (dice)?',
      'Também aparecem: **drill-across** (combina cubos que têm dimensões comuns) e **drill-through** (desce até as tabelas relacionais de origem).',
      '**Esquema estrela:** tabela de fatos no centro, ligada às tabelas de dimensão por chave primária/estrangeira (Kimball). Tipos de OLAP: **MOLAP** (cubo multidimensional), **ROLAP** (direto nas tabelas relacionais) e **HOLAP** (híbrido).',
    ],
  },
  explicacoesAlternativas: [
    'Pense num mapa no celular. Dar zoom para ver as ruas é drill-down; afastar para ver o estado inteiro é roll-up. Escolher “mostrar só farmácias” é um filtro (slice). Mostrar só farmácias abertas no centro é dice. Girar o mapa é pivot.',
    'Pense num relatório de notas da escola. Ver a nota de cada prova em vez da média do bimestre é drill-down; voltar à média é roll-up. Olhar só Matemática é slice. Olhar só Matemática do 1º bimestre da turma A é dice. Trocar alunos nas linhas por matérias nas linhas é pivot.',
    'Fato é o número da conta; dimensões são as perguntas “quando, onde, o quê” que você faz sobre esse número. As operações OLAP só mudam como você agrupa e filtra as dimensões.',
  ],
  exemplos: [
    '**Drill-down:** arrecadação de 2026 → por trimestre → por mês.',
    '**Roll-up:** arrecadação por município → por região → total do estado.',
    '**Slice:** só o ICMS (fixando a dimensão tributo), olhando tempo × região.',
    '**Dice:** IPVA e ICMS do 1º trimestre apenas da Capital e da Região Metropolitana.',
  ],
  analogia: {
    situacao: 'Um cubo mágico em que cada cubinho guarda um número.',
    conceito: 'O cubo OLAP: dimensões nos eixos e fatos nas células.',
    correspondencias: [
      ['Cada eixo do cubo mágico', 'Uma dimensão (tempo, região, tributo)'],
      ['O número dentro de cada cubinho', 'O fato (valor arrecadado)'],
      ['Cortar uma fatia inteira', 'Slice: fixar um valor de uma dimensão'],
      ['Recortar um bloco menor', 'Dice: filtrar várias dimensões'],
      ['Virar o cubo na mão', 'Pivot: trocar os eixos de lugar'],
    ],
    limites: 'Um cubo mágico tem só três eixos, mas um cubo OLAP pode ter muitas dimensões (o “hipercubo”, segundo a IBM). Também não existe “zoom” num cubo mágico: drill-down e roll-up dependem da hierarquia de cada dimensão (ano > trimestre > mês), algo que o brinquedo não representa.',
  },
  definicao: {
    titulo: 'Definições técnicas',
    itens: [
      'Modelo dimensional: divide os dados em medidas (fatos) e contexto descritivo (dimensões: quem, o quê, onde, quando, por quê, como). Em banco relacional, é implementado como esquema estrela; em banco multidimensional, como cubo OLAP (Kimball).',
      'Drill-down: converte dados menos detalhados em mais detalhados, descendo na hierarquia de conceitos ou acrescentando uma dimensão (IBM).',
      'Roll-up: agrega dados subindo na hierarquia de conceitos ou reduzindo o número de dimensões (IBM; Drexel: equivale a GROUP BY pela hierarquia).',
      'Slice: seleção em uma dimensão do cubo, resultando num subcubo e reduzindo a dimensionalidade (Drexel).',
      'Dice: define um subcubo por seleção de faixa em uma dimensão ou por seleção em mais de uma dimensão (Drexel).',
      'Pivot (rotate): gira os eixos para ver os dados de outra perspectiva (Drexel; IBM).',
    ],
  },
  exemploResolvido: {
    enunciado: 'A partir de um cubo Tempo × Região × Tributo, responda: “Quanto se arrecadou de IPVA no Interior em cada mês do 1º trimestre?”. Quais operações levam até essa visão?',
    passos: [
      '**Dados.** Três dimensões: Tempo (trimestre > mês), Região (Capital, Interior) e Tributo (ICMS, IPVA). O fato é o valor arrecadado.',
      '**O que se quer.** Valores de IPVA, só no Interior, mês a mês, só no 1º trimestre.',
      '**Tributo = IPVA.** Fixar um valor de uma dimensão é um **slice**: o cubo perde a dimensão tributo.',
      '**Interior e 1º trimestre.** Restringir duas dimensões (região e tempo) é um **dice**. Se esse dice for feito de uma vez junto com o filtro de tributo, tudo é um dice com três condições.',
      '**Mês a mês.** Descer de trimestre para mês é um **drill-down** na dimensão tempo.',
      '**Conferência.** O resultado tem 3 linhas (jan, fev, mar) e um único valor por linha. Nenhum dado de outro tributo, região ou trimestre aparece. Bate com a pergunta.',
    ],
  },
  exercicioAcompanhado: 'aula-ti12-q1',
  exercicioIndependente: 'aula-ti12-q2',
  exercicioExtra: 'aula-ti12-q3',
  errosFrequentes: [
    ['Trocar drill-down por roll-up.', 'Down desce para o detalhe (trimestre → mês); up sobe para o resumo (mês → trimestre).'],
    ['Chamar qualquer filtro de slice.', 'Slice fixa um valor de uma dimensão; filtrar várias dimensões ou uma faixa é dice.'],
    ['Achar que pivot muda os números.', 'Pivot só reposiciona os eixos; os valores continuam os mesmos.'],
    ['Colocar medida como dimensão.', 'Número que se soma (valor, quantidade) é fato; contexto (data, região, tributo) é dimensão.'],
    ['Confundir drill-through com drill-down.', 'Drill-through vai até as tabelas relacionais de origem, abaixo do nível mais detalhado do cubo.'],
  ],
  explique: 'Com suas palavras: qual é a diferença entre slice e dice? Dê um exemplo de cada um usando dados que você conhece (notas, vendas, contas de casa).',
  revisao: [
    ['O que é um fato num modelo dimensional?', 'A medida numérica que se agrega, como o valor arrecadado.'],
    ['Trimestre → mês é qual operação?', 'Drill-down: desce na hierarquia, para mais detalhe.'],
    ['Fixar Tributo = ICMS é qual operação?', 'Slice: seleção em uma dimensão, com um subcubo de uma dimensão a menos.'],
    ['Trocar regiões das colunas para as linhas é qual operação?', 'Pivot (rotate): os valores não mudam, só a perspectiva.'],
    ['De volta à situação inicial: quais operações respondem à secretária?', 'Slice ou dice para isolar IPVA, Interior e 1º trimestre; drill-down para ver mês a mês; e um pivot, se quiser comparar com a Capital lado a lado.'],
  ],
  referencias: FONTES,
};
