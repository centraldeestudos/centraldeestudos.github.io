// Lote econômico de aulas de Informática (texto + questões; visual interativo fica para depois).
// Estado editorial: "em_revisao" = conferidas pelo autor contra as fontes; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const autoria = (topico) => ({ tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra as fontes em 02/12/2026', validacaoHumana: null, edital: 'saeb-001-2022-ti', topico, versao: 1 });
const q = (skill, topico, id, enunciado, pistas, simples, alternativas) => ({ skill, disciplina: 'TI', topico, versao: 1, autoria: autoria(topico), id, enunciado, pistas, simples, alternativas });

// ============ TI-01 Gerência de projetos (PMBOK 6) e valor agregado ============
const F01 = [
  { titulo: 'Project Management Body of Knowledge (verbete)', autor: 'Wikipédia (em inglês), com referências ao Guia PMBOK do PMI', url: 'https://en.wikipedia.org/wiki/Project_Management_Body_of_Knowledge', publicacao: 'verbete on-line', consulta: CONSULTA, trechos: '6ª edição (setembro de 2017): 49 processos, 5 grupos de processos e 10 áreas de conhecimento; “Schedule” substituiu “Time” e “Resource” substituiu “Human Resource” na 6ª edição; a 7ª edição (2021) troca as áreas por 12 princípios.' },
  { titulo: 'Metodologia de Gerenciamento de Projetos do SISP (MGP-SISP), versão 1.0', autor: 'Ministério do Planejamento — SISP (gov.br)', url: 'https://www.gov.br/governodigital/pt-br/estrategias-e-governanca-digital/sisp/documentos/arquivos/mgp-sisp_versao_1-0.pdf', publicacao: '2011 (baseada no PMBOK 4ª edição)', consulta: CONSULTA, trechos: '10.1 (projeto: esforço temporário para criar produto, serviço ou resultado exclusivo); 10.8 e 10.9 (áreas de conhecimento; grupos de processos se sobrepõem e interagem); tabela 4 (descrição dos grupos de iniciação a encerramento).' },
  { titulo: 'Earned value management (verbete) e USPS Supplying Principles and Practices, 5-1.3', autor: 'Wikipédia (em inglês); U.S. Postal Service', url: 'https://about.usps.com/manuals/spp092022/html/spp5_004.htm', publicacao: 'verbete on-line; manual USPS (2022)', consulta: CONSULTA, trechos: 'CPI = EV/AC e SPI = EV/PV (USPS 5-1.3.3 e 5-1.3.4); CV = EV − AC e EAC = BAC/CPI (verbete). A fórmula SV = EV − PV é a convenção usual e não aparece literalmente nessas duas fontes.' },
];
const S01 = 'ti-projetos';
export const QUESTOES_TI01 = [
  q(S01, 'TI-01', 'aula-ti01-q1', 'Na 6ª edição do Guia PMBOK, os processos de gerenciamento de projetos estão organizados em',
    ['Pista 1: há grupos de processos (iniciação, planejamento…) e áreas de conhecimento (escopo, custos…).', 'Pista 2: na 6ª edição, entrou uma área a mais em relação à 4ª, e alguns nomes mudaram.', 'Pista 3: são 49 processos.'],
    'PMBOK 6: 49 processos, 5 grupos de processos, 10 áreas de conhecimento.',
    [
      { texto: '47 processos, 5 grupos e 9 áreas de conhecimento.', comentario: 'Incorreta. 47 processos eram da 5ª edição, e 9 áreas eram da 4ª. A 6ª tem 49 processos e 10 áreas.' },
      { texto: '49 processos, 5 grupos de processos e 10 áreas de conhecimento.', correta: true, comentario: 'Correta. É a estrutura da 6ª edição (setembro de 2017): 49 processos distribuídos em 5 grupos de processos e 10 áreas de conhecimento.' },
      { texto: '12 princípios, sem áreas de conhecimento.', comentario: 'Incorreta. Os 12 princípios são da 7ª edição (2021), que substituiu as áreas de conhecimento.' },
      { texto: '10 grupos de processos e 5 áreas de conhecimento.', comentario: 'Incorreta. Os números estão invertidos: 5 grupos e 10 áreas.' },
      { texto: '5 fases obrigatórias executadas uma única vez, em sequência.', comentario: 'Incorreta. Os grupos de processos não são fases: eles se sobrepõem, interagem e são repetidos ao longo do projeto (MGP-SISP, 10.9 e 10.10).' },
    ]),
  q(S01, 'TI-01', 'aula-ti01-q2', 'Num projeto de TI, o valor agregado (EV) é R$ 80 mil, o custo real (AC) é R$ 100 mil e o valor planejado (PV) é R$ 90 mil. Os índices de desempenho de custo (CPI) e de prazo (SPI) indicam que o projeto está',
    ['Pista 1: CPI = EV ÷ AC; SPI = EV ÷ PV.', 'Pista 2: CPI = 80 ÷ 100 = 0,8; SPI = 80 ÷ 90 ≈ 0,89.', 'Pista 3: índice menor que 1 é desfavorável.'],
    'CPI = EV/AC; SPI = EV/PV. Menor que 1 = ruim (acima do custo ou atrasado).',
    [
      { texto: 'abaixo do orçamento e adiantado.', comentario: 'Incorreta. CPI e SPI menores que 1 indicam o contrário: custo acima do planejado e atraso.' },
      { texto: 'acima do orçamento, mas adiantado.', comentario: 'Incorreta. O SPI ≈ 0,89 também é menor que 1: o projeto está atrasado.' },
      { texto: 'dentro do orçamento e do prazo, pois EV, AC e PV estão próximos.', comentario: 'Incorreta. Proximidade não basta: CPI = 0,8 e SPI ≈ 0,89 mostram desvios.' },
      { texto: 'acima do orçamento (CPI = 0,8) e atrasado (SPI ≈ 0,89).', correta: true, comentario: 'Correta. CPI = 80/100 = 0,8: cada real gasto entregou 80 centavos de valor. SPI = 80/90 ≈ 0,89: entregou-se cerca de 89% do que estava planejado até agora.' },
      { texto: 'abaixo do orçamento (CPI = 1,25) e atrasado (SPI ≈ 0,89).', comentario: 'Incorreta. 1,25 seria AC ÷ EV, a fórmula invertida. O CPI é EV ÷ AC = 0,8.' },
    ]),
  q(S01, 'TI-01', 'aula-ti01-q3', 'Sobre as áreas de conhecimento do Guia PMBOK 6ª edição, é correto afirmar que',
    ['Pista 1: a 6ª edição trocou o nome de duas áreas.', 'Pista 2: “Tempo” e “Recursos Humanos” ganharam nomes novos.', 'Pista 3: a área das partes interessadas existe desde antes da 6ª e continua nela.'],
    'Na 6ª edição: “Tempo” virou “Cronograma” e “Recursos Humanos” virou “Recursos”.',
    [
      { texto: 'a área de Gerenciamento do Tempo passou a se chamar Gerenciamento do Cronograma, e a de Recursos Humanos, Gerenciamento dos Recursos.', correta: true, comentario: 'Correta. Até a 6ª edição chamavam-se “Project Time Management” e “Project Human Resource Management”; na 6ª, “Schedule” e “Resource” Management.' },
      { texto: 'as partes interessadas deixaram de ser uma área de conhecimento.', comentario: 'Incorreta. O gerenciamento das partes interessadas é uma das 10 áreas da 6ª edição.' },
      { texto: 'a área de Aquisições foi incorporada à de Custos.', comentario: 'Incorreta. Aquisições continua sendo uma área própria.' },
      { texto: 'as áreas de conhecimento substituem os grupos de processos.', comentario: 'Incorreta. Na 6ª edição, cada processo pertence a uma área e a um grupo, numa estrutura de matriz.' },
      { texto: 'cada área de conhecimento corresponde a uma fase do ciclo de vida do projeto.', comentario: 'Incorreta. Fase é recorte do ciclo de vida; área de conhecimento é um campo de especialização (escopo, custos, riscos…) que atravessa as fases.' },
    ]),
];
export const AULA_TI01 = {
  id: 'ti-01-projetos', disciplina: 'TI', topico: 'TI-01', skill: S01, visual: null,
  titulo: 'Gerência de projetos: PMBOK 6 e valor agregado', subtitulo: 'Grupos de processos, áreas de conhecimento e os índices CPI e SPI', duracaoMin: 15, estado: 'em_revisao', autoria: autoria('TI-01'),
  desafioTitulo: 'O que mudou nas áreas da 6ª edição',
  objetivo: 'Reconhecer a estrutura do Guia PMBOK 6ª edição (grupos de processos e áreas de conhecimento) e calcular e interpretar os indicadores de valor agregado.',
  preRequisitos: [{ titulo: 'Projeto × operação', texto: 'Projeto é um esforço temporário para criar um produto, serviço ou resultado exclusivo (por exemplo, implantar um novo sistema). Operação é o trabalho contínuo e repetitivo (por exemplo, manter o sistema funcionando). O Guia PMBOK, do PMI, reúne boas práticas para gerenciar projetos. O edital cita a 6ª edição, de 2017.' }],
  situacao: 'O projeto do novo portal de serviços estourou o orçamento? Está atrasado? O gerente diz que “está tudo dentro do esperado”, mas o painel mostra três números: valor planejado, valor agregado e custo real. Ao fim da aula, você vai tirar a conclusão sozinho.',
  camadas: {
    zero: [
      'Um **projeto** tem começo, meio e fim e entrega algo único. O **Guia PMBOK** organiza o trabalho de gerenciar projetos em **processos**.',
      'Esses processos são agrupados de dois jeitos ao mesmo tempo: por **grupo de processos** (o “quando”: iniciação, planejamento, execução, monitoramento e controle, encerramento) e por **área de conhecimento** (o “assunto”: escopo, cronograma, custos, riscos…).',
      'Para saber se o projeto está no caminho, compara-se o que foi **planejado**, o que foi **entregue** e o que foi **gasto**. Essa técnica se chama **gerenciamento do valor agregado**.',
    ],
    melhor: [
      '**PMBOK 6 (2017):** 49 processos, 5 grupos de processos e 10 áreas de conhecimento. Cada processo pertence a um grupo e a uma área, formando uma matriz.',
      '**Grupos:** iniciação (autorização para começar o projeto ou fase), planejamento, execução, monitoramento e controle (acompanhar, revisar e regular o desempenho) e encerramento. Eles se sobrepõem e se repetem ao longo do projeto, não são fases estanques.',
      '**As 10 áreas:** integração, escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições e partes interessadas. Na 6ª edição, “Tempo” virou **Cronograma** e “Recursos Humanos” virou **Recursos**.',
      '**Valor agregado:** PV (valor planejado), EV (valor agregado: o orçamento do trabalho realmente concluído) e AC (custo real). **CPI = EV ÷ AC** (eficiência de custo); **SPI = EV ÷ PV** (eficiência de prazo). **CV = EV − AC**. **EAC = BAC ÷ CPI** é uma estimativa do custo final.',
    ],
    prova: [
      '**Índice < 1 é ruim; > 1 é bom.** CPI < 1: gastando mais do que o valor entregue. SPI < 1: entregando menos do que o planejado até a data.',
      '**Variações:** CV = EV − AC (negativa = acima do orçamento). A convenção usual de prazo é **SV = EV − PV** (negativa = atraso); essa fórmula não aparece literalmente nas fontes consultadas, mas segue a mesma lógica.',
      '**Edições:** 47 processos eram da 5ª edição; 9 áreas, da 4ª; a 7ª (2021) trocou as áreas por 12 princípios. O edital de 2022 pede a 6ª.',
      'O EV sempre está no numerador dos índices. Inverter a fração (AC ÷ EV) é a pegadinha mais comum.',
    ],
  },
  explicacoesAlternativas: [
    'Pense numa reforma orçada em R$ 100 mil para durar 10 semanas. Na semana 5, o plano era ter feito metade (PV = 50 mil). Se só 40% ficou pronto, o valor agregado é 40 mil (EV). Se já foram gastos 60 mil (AC), cada real gasto rendeu menos de um real de obra: CPI = 40/60 ≈ 0,67.',
    'Grupos de processos são as “etapas do ciclo de gestão” (começar, planejar, fazer, controlar, fechar). Áreas de conhecimento são as “matérias” (escopo, custos, riscos…). Um mesmo processo, como “estimar custos”, está na matéria Custos e na etapa Planejamento.',
    'Para não inverter os índices, lembre: EV é sempre o “herói”, em cima da fração. Custo: EV/AC. Prazo: EV/PV.',
  ],
  exemplos: [
    '**CPI = 1,1:** para cada R$ 1 gasto, entregou-se R$ 1,10 de valor (abaixo do orçamento).',
    '**SPI = 0,75:** entregou-se só 75% do valor que deveria estar pronto até agora (exemplo do manual do USPS).',
    '**EAC:** com BAC = R$ 200 mil e CPI = 0,8, a estimativa no fim é 200 ÷ 0,8 = R$ 250 mil.',
    '**Matriz:** “Identificar riscos” fica na área Riscos e no grupo Planejamento.',
  ],
  analogia: {
    situacao: 'Uma reforma de casa com orçamento e cronograma.', conceito: 'Valor planejado, valor agregado e custo real.',
    correspondencias: [['O que devia estar pronto até hoje, em reais', 'PV (valor planejado)'], ['O que realmente ficou pronto, em reais do orçamento', 'EV (valor agregado)'], ['O que já saiu do bolso', 'AC (custo real)'], ['Quanto de obra cada real comprou', 'CPI = EV ÷ AC']],
    limites: 'Numa reforma, é fácil ver o que está pronto; em software, medir o “quanto está pronto” (o EV) exige critérios combinados antes. E o valor agregado mede custo e prazo, não qualidade: um projeto com CPI e SPI ótimos pode entregar algo que ninguém quer usar.',
  },
  definicao: { titulo: 'Definições técnicas', itens: [
    'Projeto: esforço temporário empreendido para criar um produto, serviço ou resultado exclusivo (MGP-SISP, 10.1).',
    'Guia PMBOK 6ª edição: 49 processos em 5 grupos de processos e 10 áreas de conhecimento; cada processo relaciona-se a uma área e a um grupo.',
    'CPI = EV ÷ AC; SPI = EV ÷ PV (USPS, 5-1.3.3 e 5-1.3.4). CV = EV − AC; EAC = BAC ÷ CPI (verbete de EVM).',
  ] },
  exemploResolvido: { enunciado: 'Situação inicial: PV = R$ 120 mil, EV = R$ 100 mil e AC = R$ 125 mil. O projeto está acima do orçamento? Está atrasado?', passos: [
    '**Dados.** PV = 120, EV = 100, AC = 125 (em mil reais).', '**O que se quer.** Situação de custo e de prazo.',
    '**Fórmulas e por que usar.** CPI = EV/AC compara valor entregue com custo; SPI = EV/PV compara valor entregue com o planejado.',
    '**Cálculo.** CPI = 100/125 = 0,8. SPI = 100/120 ≈ 0,83. CV = 100 − 125 = −25.',
    '**Interpretação.** Os dois índices são menores que 1: acima do orçamento (R$ 25 mil a mais pelo que foi entregue) e atrasado (cerca de 83% do planejado).',
    '**Conferência.** CV negativo confirma o estouro; o gerente não estava certo ao dizer que “está tudo dentro do esperado”.',
  ] },
  exercicioAcompanhado: 'aula-ti01-q2', exercicioIndependente: 'aula-ti01-q1', exercicioExtra: 'aula-ti01-q3',
  errosFrequentes: [['Inverter a fração do CPI.', 'CPI = EV ÷ AC, não AC ÷ EV.'], ['Usar os números de outra edição.', '6ª edição: 49 processos e 10 áreas.'], ['Tratar grupos de processos como fases.', 'Eles se sobrepõem e se repetem ao longo do projeto.'], ['Achar que índice maior que 1 é ruim.', 'Maior que 1 é favorável; menor que 1, desfavorável.']],
  explique: 'Com suas palavras: o que significa um projeto ter CPI = 0,8? Use um exemplo do dia a dia.',
  revisao: [['Quantos grupos de processos e áreas tem o PMBOK 6?', '5 grupos e 10 áreas (49 processos).'], ['Fórmula do SPI?', 'EV ÷ PV.'], ['CPI = 1,2 é bom ou ruim?', 'Bom: entregou-se mais valor do que se gastou.'], ['De volta à situação inicial: o projeto estava bem?', 'Não: CPI 0,8 e SPI 0,83, acima do custo e atrasado.']],
  referencias: F01,
};

// ============ TI-04 Testes e qualidade de software (ISTQB CTFL 4.0.1) ============
const F04 = [{ titulo: 'ISTQB Certified Tester Foundation Level Syllabus v4.0.1', autor: 'International Software Testing Qualifications Board (ISTQB)', url: 'https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf', publicacao: '15/09/2024', consulta: CONSULTA, trechos: '1.1 (verificação × validação; teste estático × dinâmico); 1.3 (sete princípios de teste); 2.2.1 (cinco níveis de teste); 2.2.2 (testes funcional, não funcional, caixa-preta e caixa-branca; características da ISO/IEC 25010); 2.2.3 (teste de confirmação e de regressão).' }];
const S04 = 'ti-testes';
export const QUESTOES_TI04 = [
  q(S04, 'TI-04', 'aula-ti04-q1', 'Um defeito no cálculo de juros foi corrigido. A equipe roda novamente o teste que falhou, para conferir a correção, e depois executa testes de outras funções para garantir que a mudança não quebrou nada. Esses testes são, respectivamente, de',
    ['Pista 1: o primeiro teste confere se O DEFEITO foi corrigido.', 'Pista 2: o segundo verifica se a mudança causou efeitos adversos EM OUTRAS partes.', 'Pista 3: confirmação e regressão.'],
    'Confirmação: o defeito sumiu? Regressão: a mudança quebrou outra coisa?',
    [
      { texto: 'regressão e confirmação.', comentario: 'Incorreta. A ordem está trocada: o primeiro confirma a correção; o segundo procura efeitos adversos.' },
      { texto: 'aceitação e sistema.', comentario: 'Incorreta. Aceitação e sistema são níveis de teste, não os tipos de teste motivados por uma mudança.' },
      { texto: 'confirmação e regressão.', correta: true, comentario: 'Correta. O teste de confirmação confirma que o defeito original foi corrigido; o de regressão confirma que a mudança não causou consequências adversas (ISTQB, 2.2.3).' },
      { texto: 'caixa-branca e caixa-preta.', comentario: 'Incorreta. Essas classificações dizem de onde vêm os testes (estrutura interna ou especificação), não o motivo de os executar após uma correção.' },
      { texto: 'estático e dinâmico.', comentario: 'Incorreta. Os dois testes executam o software, então ambos são dinâmicos.' },
    ]),
  q(S04, 'TI-04', 'aula-ti04-q2', 'Segundo os princípios de teste do ISTQB, é correto afirmar que',
    ['Pista 1: testar mostra que há defeitos, mas não prova que não há nenhum.', 'Pista 2: testar tudo é impossível, exceto em casos triviais.', 'Pista 3: testes repetidos muitas vezes perdem a eficácia.'],
    'Teste mostra defeitos, não prova ausência; testar tudo é impossível; testes se desgastam.',
    [
      { texto: 'se todos os testes passarem, fica provado que o software não tem defeitos.', comentario: 'Incorreta. Princípio 1: o teste mostra a presença de defeitos, não a ausência.' },
      { texto: 'o teste exaustivo é a melhor estratégia para qualquer sistema.', comentario: 'Incorreta. Princípio 2: o teste exaustivo é impossível, exceto em casos triviais; usam-se técnicas, priorização e riscos.' },
      { texto: 'os defeitos costumam se distribuir igualmente entre todos os componentes.', comentario: 'Incorreta. Princípio 4: os defeitos se agrupam; poucos componentes concentram a maioria (ideia de Pareto).' },
      { texto: 'repetir os mesmos testes muitas vezes os torna cada vez menos eficazes para encontrar defeitos novos.', correta: true, comentario: 'Correta. Princípio 5 (“tests wear out”): testes repetidos perdem eficácia, e podem ser necessários novos testes e dados. A exceção útil é a regressão automatizada.' },
      { texto: 'corrigir todos os defeitos garante que o sistema atenda às necessidades dos usuários.', comentario: 'Incorreta. Princípio 7 (falácia da ausência de defeitos): é preciso também validação.' },
    ]),
  q(S04, 'TI-04', 'aula-ti04-q3', 'Um teste verifica as interfaces entre o sistema de arrecadação e o webservice externo de um banco. Segundo o ISTQB, esse é um teste de',
    ['Pista 1: os cinco níveis são componente, integração de componentes, sistema, integração de sistemas e aceitação.', 'Pista 2: aqui as partes são o SISTEMA e um serviço EXTERNO.', 'Pista 3: não são componentes internos, então não é integração de componentes.'],
    'Interfaces com outros sistemas ou serviços externos = teste de integração de sistemas.',
    [
      { texto: 'integração de sistemas.', correta: true, comentario: 'Correta. O teste de integração de sistemas foca as interfaces do sistema sob teste com outros sistemas e serviços externos (ISTQB, 2.2.1).' },
      { texto: 'componente (unidade).', comentario: 'Incorreta. O teste de componente testa partes isoladas, normalmente pelos desenvolvedores.' },
      { texto: 'integração de componentes.', comentario: 'Incorreta. Esse nível testa interfaces entre componentes do mesmo sistema, não com serviços externos.' },
      { texto: 'aceitação.', comentario: 'Incorreta. A aceitação foca a validação e a prontidão para implantação, idealmente com os usuários.' },
      { texto: 'teste estático.', comentario: 'Incorreta. Testar interfaces em funcionamento exige executar o software: é teste dinâmico.' },
    ]),
];
export const AULA_TI04 = {
  id: 'ti-04-testes', disciplina: 'TI', topico: 'TI-04', skill: S04, visual: null,
  titulo: 'Testes de software: princípios, níveis e tipos', subtitulo: 'Como a banca cobra o vocabulário do ISTQB', duracaoMin: 14, estado: 'em_revisao', autoria: autoria('TI-04'),
  desafioTitulo: 'Qual nível de teste?',
  objetivo: 'Diferenciar verificação e validação, teste estático e dinâmico, os sete princípios, os cinco níveis e os tipos de teste, incluindo confirmação e regressão.',
  preRequisitos: [{ titulo: 'Defeito e falha', texto: 'Defeito é um erro no produto (por exemplo, uma fórmula errada no código). Falha é quando o defeito se manifesta durante o uso (o sistema calcula o imposto errado). Testar é procurar defeitos e reduzir o risco de falhas.' }],
  situacao: 'O sistema de emissão de guias passou em todos os testes, foi implantado e, no primeiro dia, os contribuintes reclamaram que a tela era confusa demais para usar. Os testes falharam? O que faltou? Ao fim da aula, você vai explicar com os termos do ISTQB.',
  camadas: {
    zero: [
      '**Testar** não é só rodar o programa para ver se dá erro. É conferir se o sistema faz o que foi especificado (**verificação**) e se atende às necessidades reais dos usuários (**validação**).',
      'Há teste **dinâmico** (executa o software) e **estático** (não executa: revisões de documentos e código, análise estática).',
      'Os testes acontecem em **níveis**, do pedaço pequeno ao sistema inteiro, e têm **tipos**, conforme o que se quer verificar (função, desempenho, segurança…).',
    ],
    melhor: [
      '**Sete princípios:** (1) teste mostra a presença de defeitos, não a ausência; (2) teste exaustivo é impossível; (3) testar cedo economiza tempo e dinheiro; (4) defeitos se agrupam; (5) testes se desgastam; (6) teste depende do contexto; (7) falácia da ausência de defeitos.',
      '**Cinco níveis:** componente (unidade, isolado); integração de componentes (interfaces entre componentes); sistema (comportamento do sistema inteiro); integração de sistemas (interfaces com outros sistemas e serviços externos); aceitação (validação e prontidão para implantação, idealmente com os usuários).',
      '**Tipos:** funcional (o que o sistema faz); não funcional (quão bem faz: desempenho, usabilidade, segurança, confiabilidade e outras características da ISO/IEC 25010); caixa-preta (deriva testes da especificação); caixa-branca (deriva testes da estrutura interna, como o código).',
      '**Depois de uma mudança:** teste de **confirmação** (o defeito foi corrigido?) e de **regressão** (a mudança causou efeitos adversos em outro lugar?).',
    ],
    prova: [
      '**Caixa-preta × caixa-branca:** especificação × estrutura interna. Os dois tipos podem ser aplicados em qualquer nível.',
      '**Confirmação × regressão:** o defeito sumiu × não quebrou mais nada. A regressão é a candidata natural à automação.',
      '**Aceitação** tem formas: UAT (usuário), operacional, contratual, regulatória, alfa e beta.',
      '**Usabilidade** é característica não funcional: um sistema pode passar em todos os testes funcionais e ainda ser difícil de usar (princípio 7).',
    ],
  },
  explicacoesAlternativas: [
    'Pense na construção de um carro: testar cada peça (componente), depois as peças encaixadas (integração de componentes), depois o carro inteiro (sistema), depois o carro com o posto de combustível e a garagem (integração de sistemas) e, por fim, o cliente dirigindo (aceitação).',
    'Caixa-preta é testar um controle remoto só apertando os botões e vendo se a TV responde, sem abrir. Caixa-branca é abrir o controle e testar cada trilha do circuito.',
    'Regressão é como, depois de consertar o encanamento da cozinha, conferir se o banheiro continua com água.',
  ],
  exemplos: [
    '**Estático:** revisar o documento de requisitos antes de escrever o código.',
    '**Componente:** testar sozinha a função que calcula a multa por atraso.',
    '**Não funcional:** medir se a consulta de débitos responde em até 2 segundos com mil acessos simultâneos.',
    '**Aceitação (UAT):** servidores da Secretaria usam o sistema em cenários reais antes da implantação.',
  ],
  analogia: {
    situacao: 'A montagem e a entrega de um carro novo.', conceito: 'Os níveis de teste.',
    correspondencias: [['Testar cada peça na bancada', 'Teste de componente'], ['Testar peças encaixadas', 'Integração de componentes'], ['Testar o carro completo', 'Teste de sistema'], ['Testar com posto, garagem e estrada', 'Integração de sistemas'], ['O cliente dirige e aprova', 'Teste de aceitação']],
    limites: 'Num carro, os níveis acontecem em sequência rígida; em software, especialmente em métodos ágeis, os níveis se repetem a cada ciclo e podem começar cedo (princípio 3). E o carro físico não “regride”: em software, uma mudança pequena pode quebrar algo longe dela, por isso a regressão é tão importante.',
  },
  definicao: { titulo: 'Definições técnicas (ISTQB CTFL v4.0.1)', itens: [
    'Verificação: checar se o sistema atende aos requisitos especificados. Validação: checar se atende às necessidades dos usuários e demais partes interessadas no ambiente de operação.',
    'Teste dinâmico envolve a execução do software; o estático não (revisões e análise estática).',
    'Teste de confirmação: confirma que o defeito original foi corrigido. Teste de regressão: confirma que a mudança não causou consequências adversas.',
    'Caixa-preta: baseado na especificação. Caixa-branca: baseado na estrutura interna (código, arquitetura, fluxos).',
  ] },
  exemploResolvido: { enunciado: 'Situação inicial: o sistema passou em todos os testes, mas os usuários acharam a tela confusa. O que faltou?', passos: [
    '**Dados.** Testes passaram; problema de uso apareceu na implantação.', '**O que se quer.** Identificar o tipo e o nível de teste que faltou.',
    '**Regra.** Usabilidade é característica não funcional (ISO/IEC 25010); validação com usuários é foco do teste de aceitação.',
    '**Aplicando.** Faltou teste não funcional de usabilidade e uma aceitação de usuário (UAT) com contribuintes ou servidores reais.',
    '**Princípio envolvido.** Falácia da ausência de defeitos (7): passar na verificação não garante atender às necessidades.',
    '**Conferência.** Os testes não “falharam”: testaram o que foi especificado (verificação), mas faltou validação.',
  ] },
  exercicioAcompanhado: 'aula-ti04-q1', exercicioIndependente: 'aula-ti04-q2', exercicioExtra: 'aula-ti04-q3',
  errosFrequentes: [['Trocar confirmação e regressão.', 'Confirmação: o defeito sumiu. Regressão: não quebrou outra coisa.'], ['Achar que teste prova ausência de defeitos.', 'Mostra presença, não ausência (princípio 1).'], ['Confundir integração de componentes com integração de sistemas.', 'Componentes do mesmo sistema × sistemas e serviços externos.'], ['Achar que revisão de documento não é teste.', 'É teste estático.']],
  explique: 'Com suas palavras: qual é a diferença entre verificação e validação? Use o caso do sistema com tela confusa.',
  revisao: [['Quais são os cinco níveis de teste?', 'Componente, integração de componentes, sistema, integração de sistemas e aceitação.'], ['Caixa-preta deriva testes de onde?', 'Da especificação, sem considerar a estrutura interna.'], ['O que diz o princípio 2?', 'O teste exaustivo é impossível, exceto em casos triviais.'], ['De volta à situação inicial: o que faltou?', 'Teste não funcional de usabilidade e aceitação com usuários (validação).']],
  referencias: F04,
};

// ============ TI-08 Arquitetura de software: SOA e web services (W3C) ============
const F08 = [{ titulo: 'Web Services Architecture — W3C Working Group Note', autor: 'W3C (D. Booth, H. Haas, F. McCabe et al., eds.)', url: 'https://www.w3.org/TR/ws-arch/', publicacao: '11/02/2004', consulta: CONSULTA, trechos: '1.4 (definição de web service: interoperabilidade máquina a máquina; interface em WSDL; mensagens SOAP, tipicamente via HTTP com XML); 1.4.1 (agente × serviço); 3.1 (SOA: visão lógica, orientação a mensagens, orientação à descrição, granularidade, orientação à rede, neutralidade de plataforma; serviços REST-compliant × arbitrários); 2.3.3.2 e 3.4 (descoberta; registro como UDDI).' }];
const S08 = 'ti-soa';
export const QUESTOES_TI08 = [
  q(S08, 'TI-08', 'aula-ti08-q1', 'Segundo a definição do W3C (Web Services Architecture, 2004), um web service',
    ['Pista 1: o foco é a interação entre MÁQUINAS, pela rede.', 'Pista 2: a interface é descrita num formato que a máquina processa: WSDL.', 'Pista 3: as mensagens usam SOAP, normalmente sobre HTTP com XML.'],
    'Web service (W3C): interação máquina a máquina; interface em WSDL; mensagens SOAP, tipicamente via HTTP e XML.',
    [
      { texto: 'é uma página web feita para ser lida por pessoas no navegador.', comentario: 'Incorreta. A definição fala em interação máquina a máquina, não em páginas para pessoas.' },
      { texto: 'é um sistema de software projetado para apoiar a interação interoperável entre máquinas por uma rede, com interface descrita em WSDL e troca de mensagens SOAP.', correta: true, comentario: 'Correta. É a definição do documento: interface em formato processável por máquina (WSDL), mensagens SOAP, tipicamente transportadas por HTTP com serialização XML.' },
      { texto: 'exige que provedor e consumidor usem a mesma linguagem de programação.', comentario: 'Incorreta. A ideia é justamente a interoperabilidade: o consumidor não precisa saber como o agente foi construído.' },
      { texto: 'é o mesmo que o agente, isto é, o programa concreto que envia e recebe mensagens.', comentario: 'Incorreta. O W3C distingue: o serviço é uma noção abstrata, implementada por um agente concreto.' },
      { texto: 'só pode ser encontrado por meio de um registro UDDI.', comentario: 'Incorreta. A descoberta é opcional: a descrição pode vir diretamente do provedor, de um terceiro ou de outras formas.' },
    ]),
  q(S08, 'TI-08', 'aula-ti08-q2', 'Entre as propriedades que caracterizam uma Arquitetura Orientada a Serviços (SOA), segundo o W3C, está',
    ['Pista 1: na SOA, o consumidor não deve precisar saber como o serviço foi construído por dentro.', 'Pista 2: o serviço é definido pelas MENSAGENS trocadas.', 'Pista 3: isso facilita incorporar sistemas legados “embrulhados”.'],
    'SOA: o que importa são as mensagens e a descrição do serviço, não a implementação interna.',
    [
      { texto: 'a obrigação de conhecer a estrutura interna do agente que implementa o serviço.', comentario: 'Incorreta. É o oposto: a estrutura interna é deliberadamente abstraída.' },
      { texto: 'a definição do serviço pelas propriedades internas dos agentes, como a linguagem usada.', comentario: 'Incorreta. O serviço é definido pelas mensagens trocadas, não pelas propriedades dos agentes.' },
      { texto: 'a dependência de uma plataforma específica.', comentario: 'Incorreta. A neutralidade de plataforma é uma das propriedades: mensagens em formato padronizado e neutro.' },
      { texto: 'o uso de muitas operações pequenas e simples, em vez de poucas operações com mensagens maiores.', comentario: 'Incorreta. O W3C diz o contrário: os serviços tendem a usar poucas operações, com mensagens relativamente grandes e complexas.' },
      { texto: 'a orientação a mensagens: o serviço é definido formalmente pelas mensagens trocadas entre provedor e solicitante, abstraindo a estrutura interna dos agentes.', correta: true, comentario: 'Correta. É a propriedade “message orientation”, que permite inclusive incorporar sistemas legados “embrulhados” em código de tratamento de mensagens.' },
    ]),
  q(S08, 'TI-08', 'aula-ti08-q3', 'O documento do W3C identifica duas grandes classes de web services. Uma delas é a dos serviços compatíveis com REST, que',
    ['Pista 1: REST manipula representações de RECURSOS.', 'Pista 2: usa um conjunto uniforme de operações.', 'Pista 3: as operações são “sem estado” (stateless).'],
    'REST: manipular representações de recursos com operações uniformes e sem estado.',
    [
      { texto: 'têm como objetivo principal manipular representações de recursos web usando um conjunto uniforme de operações sem estado.', correta: true, comentario: 'Correta. É a descrição do W3C para os REST-compliant Web services; a outra classe é a dos serviços que expõem um conjunto arbitrário de operações.' },
      { texto: 'expõem um conjunto arbitrário de operações, cada uma com um nome diferente.', comentario: 'Incorreta. Essa é a outra classe, a dos serviços “arbitrários”.' },
      { texto: 'não usam URIs para identificar recursos.', comentario: 'Incorreta. O W3C diz que as duas classes usam URIs para identificar recursos.' },
      { texto: 'são incompatíveis com SOAP em qualquer situação.', comentario: 'Incorreta. O documento observa que o SOAP 1.2 pode ser usado de modo consistente com REST.' },
      { texto: 'dependem de manter o estado da sessão do cliente no servidor em cada operação.', comentario: 'Incorreta. As operações são justamente “stateless” (sem estado).' },
    ]),
];
export const AULA_TI08 = {
  id: 'ti-08-soa', disciplina: 'TI', topico: 'TI-08', skill: S08, visual: null,
  titulo: 'Arquitetura orientada a serviços (SOA) e web services', subtitulo: 'Sistemas diferentes conversando por mensagens padronizadas', duracaoMin: 14, estado: 'em_revisao', autoria: autoria('TI-08'),
  desafioTitulo: 'REST e serviços arbitrários',
  objetivo: 'Reconhecer a definição de web service do W3C, as propriedades de uma SOA, o papel de WSDL, SOAP e descoberta, e as duas classes de web services (REST e arbitrários).',
  preRequisitos: [{ titulo: 'Cliente, servidor e mensagem', texto: 'Na web, um programa (cliente) pede algo a outro (servidor) enviando uma mensagem pela rede, normalmente via HTTP. Quando os dois lados são programas, e não pessoas, eles precisam combinar um formato que ambos entendam. Esta aula cobre a parte de SOA e web services do tópico TI-08; GED e portais terão aula própria.' }],
  situacao: 'O sistema de arrecadação, feito há 20 anos, precisa informar pagamentos ao novo aplicativo do contribuinte, feito em outra linguagem, e a um banco parceiro. Reescrever tudo? Ou expor o que o sistema já faz como serviços? Ao fim da aula, você vai saber o que a arquitetura orientada a serviços propõe.',
  camadas: {
    zero: [
      'Um **web service** é um jeito de um programa oferecer uma função para outros programas pela rede, como um “balcão de atendimento” para máquinas.',
      'Para funcionar entre sistemas diferentes, tudo é padronizado: a **descrição** do serviço (o que ele faz e como chamar) e o **formato das mensagens**.',
      'Na **SOA (arquitetura orientada a serviços)**, a organização monta os sistemas como um conjunto desses serviços, que conversam por mensagens, sem um precisar saber como o outro foi construído por dentro.',
    ],
    melhor: [
      '**Definição do W3C (2004):** web service é um sistema de software projetado para apoiar a interação interoperável máquina a máquina numa rede. Tem interface descrita em formato processável por máquina (**WSDL**), e os outros sistemas interagem por mensagens **SOAP**, tipicamente transportadas por **HTTP** com **XML**.',
      '**Agente × serviço:** o serviço é a noção abstrata (o que se oferece); o agente é o software ou hardware concreto que envia e recebe as mensagens.',
      '**Propriedades da SOA:** visão lógica (o serviço é definido pelo que faz); orientação a mensagens; orientação à descrição (metadados processáveis por máquina); granularidade (poucas operações, mensagens maiores); orientação à rede; neutralidade de plataforma.',
      '**Descoberta:** um serviço de descoberta permite publicar e buscar descrições; pode ser um registro (como o **UDDI**), um índice ou peer-to-peer. A descoberta é opcional: a descrição pode chegar por outros meios.',
      '**Duas classes:** serviços **compatíveis com REST** (manipulam representações de recursos com operações uniformes e sem estado) e serviços **arbitrários** (expõem um conjunto qualquer de operações). Ambos usam URIs e protocolos web.',
    ],
    prova: [
      '**Siglas:** WSDL = descrição da interface; SOAP = formato das mensagens; UDDI = registro para descoberta; XML = serialização; HTTP = transporte típico.',
      '**SOA abstrai a implementação:** a principal vantagem citada pelo W3C é incorporar sistemas legados, “embrulhando-os” em código de tratamento de mensagens.',
      '**REST:** operações uniformes e **sem estado** sobre representações de recursos. O documento observa que o SOAP 1.2 também pode ser usado de modo consistente com REST.',
      '**Data da fonte:** o documento do W3C é de 2004. As ideias de SOA continuam cobradas, mas tecnologias mais recentes (como APIs REST com JSON) não fazem parte desse texto.',
    ],
  },
  explicacoesAlternativas: [
    'Pense numa central de atendimento por telefone com um menu padronizado. Quem liga não sabe se do outro lado há uma pessoa, um robô ou um sistema antigo: basta seguir o roteiro (a descrição) e falar no formato combinado (as mensagens). Isso é a SOA.',
    'O WSDL é o “cardápio” do restaurante (o que se pode pedir e como); o SOAP é o “formulário de pedido” padronizado; o UDDI seria um “guia de restaurantes” onde se procura quem oferece o prato.',
    'REST é como uma biblioteca com regras iguais para todos os livros: pegar, devolver, consultar. Os serviços “arbitrários” são como balcões em que cada atendente tem o seu próprio conjunto de pedidos possíveis.',
  ],
  exemplos: [
    '**Legado embrulhado:** o sistema antigo de arrecadação ganha uma camada que recebe mensagens SOAP e devolve o status de pagamento, sem reescrever o núcleo.',
    '**Interoperabilidade:** um aplicativo em uma linguagem consulta um serviço escrito em outra, porque ambos seguem a mesma descrição e o mesmo formato de mensagem.',
    '**Descoberta:** a equipe do banco parceiro obtém a descrição WSDL diretamente com a Secretaria, sem usar registro.',
  ],
  analogia: {
    situacao: 'Uma central de atendimento com roteiro e formulários padronizados.', conceito: 'SOA e web services.',
    correspondencias: [['Roteiro do atendimento (o que dá para pedir)', 'Descrição do serviço (WSDL)'], ['Formulário padronizado do pedido', 'Mensagem SOAP em XML'], ['Linha telefônica', 'Rede e protocolo HTTP'], ['Atendente, robô ou sistema antigo do outro lado', 'Agente que implementa o serviço'], ['Guia com as centrais disponíveis', 'Serviço de descoberta (por exemplo, UDDI)']],
    limites: 'Numa central, um atendente humano interpreta pedidos fora do roteiro; um web service só entende mensagens no formato descrito. E a central atende pessoas, enquanto web services são feitos para máquinas conversarem entre si.',
  },
  definicao: { titulo: 'Definições técnicas (W3C, 2004)', itens: [
    'Web service: sistema de software projetado para apoiar a interação interoperável máquina a máquina numa rede, com interface em formato processável por máquina (WSDL) e interação por mensagens SOAP, tipicamente via HTTP com XML.',
    'SOA: forma de arquitetura de sistemas distribuídos tipicamente caracterizada por visão lógica, orientação a mensagens, orientação à descrição, granularidade, orientação à rede e neutralidade de plataforma.',
    'Serviço de descoberta: serviço que permite a agentes recuperar descrições de recursos relacionados a web services.',
  ] },
  exemploResolvido: { enunciado: 'Situação inicial: como integrar o sistema antigo de arrecadação ao novo aplicativo e ao banco sem reescrevê-lo?', passos: [
    '**Dados.** Sistema legado; consumidores em outras linguagens; comunicação pela rede.', '**O que se quer.** Uma abordagem de arquitetura que permita a integração.',
    '**Regra.** Na SOA, o serviço é definido pelas mensagens e pela descrição, abstraindo a implementação interna; isso permite “embrulhar” legados.',
    '**Aplicando.** Expor as funções do sistema antigo (por exemplo, “consultar pagamento”) como web services descritos em WSDL, recebendo e devolvendo mensagens padronizadas.',
    '**Consumo.** O aplicativo e o banco chamam o serviço pela descrição, sem conhecer a linguagem nem o banco de dados do sistema antigo.',
    '**Conferência.** Atende às propriedades de visão lógica, orientação a mensagens e neutralidade de plataforma.',
  ] },
  exercicioAcompanhado: 'aula-ti08-q1', exercicioIndependente: 'aula-ti08-q2', exercicioExtra: 'aula-ti08-q3',
  errosFrequentes: [['Confundir WSDL com SOAP.', 'WSDL descreve a interface; SOAP é o formato das mensagens.'], ['Achar que UDDI é obrigatório.', 'A descoberta é opcional.'], ['Dizer que SOA exige a mesma linguagem nos dois lados.', 'A neutralidade de plataforma é justamente uma propriedade da SOA.'], ['Achar que REST mantém estado da sessão.', 'As operações REST são sem estado.']],
  explique: 'Com suas palavras: por que a SOA ajuda a aproveitar sistemas antigos?',
  revisao: [['O que é o WSDL?', 'O formato processável por máquina que descreve a interface do web service.'], ['Cite duas propriedades da SOA.', 'Orientação a mensagens e neutralidade de plataforma (também: visão lógica, descrição, granularidade, rede).'], ['O que caracteriza os serviços REST?', 'Manipulação de representações de recursos com operações uniformes e sem estado.'], ['De volta à situação inicial: reescrever ou expor como serviço?', 'Expor como serviço: a SOA permite “embrulhar” o legado em mensagens padronizadas.']],
  referencias: F08,
};
