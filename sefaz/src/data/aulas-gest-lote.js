// Lote econômico de Gestão Organizacional (texto + questões; visual fica para depois).
// Estado editorial: "em_revisao" = conferidas pelo autor contra as fontes; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const autoria = (topico) => ({ tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra as fontes em 02/12/2026', validacaoHumana: null, edital: 'saeb-001-2022-ti', topico, versao: 1 });
const q = (skill, topico, id, enunciado, pistas, simples, alternativas) => ({ skill, disciplina: 'GEST', topico, versao: 1, autoria: autoria(topico), id, enunciado, pistas, simples, alternativas });

// ============ GEST-06 Licitações — Lei nº 14.133/2021 ============
const F06 = [{ titulo: 'Lei nº 14.133, de 1º de abril de 2021 — Lei de Licitações e Contratos Administrativos (texto compilado)', autor: 'Presidência da República — Planalto', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm', publicacao: 'texto compilado', consulta: CONSULTA, trechos: 'Art. 5º (princípios); art. 6º, XXXVIII a XLII (definições de concorrência, concurso, leilão, pregão e diálogo competitivo); art. 17 (fases e possibilidade de habilitação antes do julgamento; forma eletrônica preferencial); art. 28 (cinco modalidades; vedada a criação de outras ou combinação); art. 29 (pregão para padrões objetivamente definidos); art. 33 (critérios de julgamento); art. 74 (inexigibilidade); art. 193 (revogação dos arts. 89 a 108 da Lei 8.666 na publicação; da Lei 8.666/1993, da Lei 10.520/2002 e dos arts. 1º a 47-A da Lei 12.462/2011 em 30/12/2023, redação da LC 198).' }];
const S06 = 'gest-licitacoes';
export const QUESTOES_GEST06 = [
  q(S06, 'GEST-06', 'aula-gest06-q1', 'Segundo a Lei nº 14.133/2021, são modalidades de licitação:',
    ['Pista 1: o art. 28 lista cinco modalidades.', 'Pista 2: tomada de preços e convite eram da Lei 8.666/1993 e não estão na lei nova.', 'Pista 3: a novidade é o diálogo competitivo.'],
    'Lei 14.133: pregão, concorrência, concurso, leilão e diálogo competitivo.',
    [
      { texto: 'concorrência, tomada de preços, convite, concurso e leilão.', comentario: 'Incorreta. Essa era a lista da Lei 8.666/1993. Tomada de preços e convite não existem na Lei 14.133/2021.' },
      { texto: 'pregão, concorrência, concurso, leilão e diálogo competitivo.', correta: true, comentario: 'Correta. É a lista do art. 28. O § 2º proíbe criar outras modalidades ou combinar as existentes.' },
      { texto: 'pregão, concorrência, credenciamento, leilão e concurso.', comentario: 'Incorreta. O credenciamento é um procedimento auxiliar (art. 78), não uma modalidade.' },
      { texto: 'pregão, concorrência, leilão, consulta e diálogo competitivo.', comentario: 'Incorreta. A consulta não está no art. 28; a quinta modalidade é o concurso.' },
      { texto: 'pregão, concorrência e outras que o edital criar ou combinar.', comentario: 'Incorreta. O art. 28, § 2º, veda criar outras modalidades ou combinar as existentes.' },
    ]),
  q(S06, 'GEST-06', 'aula-gest06-q2', 'Pela Lei nº 14.133/2021, as fases do processo de licitação, em sequência, são:',
    ['Pista 1: começa pela fase preparatória e termina na homologação.', 'Pista 2: na regra da lei nova, o julgamento vem ANTES da habilitação.', 'Pista 3: a habilitação pode ser antecipada, por ato motivado e com previsão no edital.'],
    'Preparatória → edital → propostas e lances → julgamento → habilitação → recursos → homologação.',
    [
      { texto: 'divulgação do edital, preparatória, apresentação de propostas e lances, habilitação, julgamento, homologação e recursal.', comentario: 'Incorreta. A fase preparatória é a primeira, antes do edital, e a homologação é a última, depois da recursal.' },
      { texto: 'preparatória, edital, habilitação, propostas e lances, julgamento, recursal e homologação, sem exceção.', comentario: 'Incorreta. Na regra do art. 17, a habilitação vem DEPOIS do julgamento. Ela só pode ser antecipada por ato motivado e com previsão no edital (§ 1º).' },
      { texto: 'preparatória, divulgação do edital, apresentação de propostas e lances, julgamento e homologação.', comentario: 'Incorreta. Faltam a habilitação e a recursal: o art. 17 lista sete fases.' },
      { texto: 'preparatória, divulgação do edital, apresentação de propostas e lances, julgamento, habilitação, recursal e homologação.', correta: true, comentario: 'Correta. É a sequência do art. 17, I a VII.' },
      { texto: 'preparatória, divulgação do edital, julgamento, recursal, habilitação e homologação, obrigatoriamente presenciais.', comentario: 'Incorreta. A ordem não é essa, e a forma preferencial é a eletrônica; a presencial é admitida desde que motivada (art. 17, § 2º).' },
    ]),
  q(S06, 'GEST-06', 'aula-gest06-q3', 'A Secretaria precisa comprar computadores de configuração comum no mercado, com especificações objetivas no edital. Pela Lei nº 14.133/2021, a modalidade e os critérios de julgamento cabíveis são',
    ['Pista 1: bens comuns, com padrões de desempenho e qualidade definidos objetivamente.', 'Pista 2: o art. 29 manda adotar uma modalidade específica nesses casos.', 'Pista 3: essa modalidade usa menor preço ou maior desconto.'],
    'Bem ou serviço comum → pregão, com menor preço ou maior desconto.',
    [
      { texto: 'pregão, com julgamento por menor preço ou maior desconto.', correta: true, comentario: 'Correta. O pregão é obrigatório para bens e serviços comuns, com critério de menor preço ou maior desconto (art. 6º, XLI), e deve ser adotado quando os padrões podem ser objetivamente definidos (art. 29).' },
      { texto: 'concurso, com julgamento por melhor técnica ou conteúdo artístico.', comentario: 'Incorreta. O concurso serve para escolher trabalho técnico, científico ou artístico, com prêmio ou remuneração ao vencedor.' },
      { texto: 'leilão, com julgamento por maior lance entre os interessados.', comentario: 'Incorreta. O leilão serve para ALIENAR (vender) bens, não para comprar.' },
      { texto: 'diálogo competitivo, com julgamento por técnica e preço.', comentario: 'Incorreta. O diálogo competitivo serve para desenvolver alternativas com licitantes pré-selecionados quando a Administração precisa disso. Computadores comuns não exigem esse caminho.' },
      { texto: 'inexigibilidade, com escolha direta entre os fornecedores.', comentario: 'Incorreta. A inexigibilidade ocorre quando a competição é INVIÁVEL (art. 74). Computadores comuns têm muitos fornecedores: há competição.' },
    ]),
];
export const AULA_GEST06 = {
  id: 'gest-06-licitacoes', disciplina: 'GEST', topico: 'GEST-06', skill: S06, visual: null,
  titulo: 'Licitações: o essencial da Lei nº 14.133/2021', subtitulo: 'Modalidades, fases, critérios de julgamento e contratação direta', duracaoMin: 16, estado: 'em_revisao', autoria: autoria('GEST-06'),
  desafioTitulo: 'Qual modalidade usar?',
  objetivo: 'Identificar as modalidades, as fases e os critérios de julgamento da Lei nº 14.133/2021, distinguindo-os do regime antigo da Lei nº 8.666/1993, e reconhecer a inexigibilidade.',
  preRequisitos: [{ titulo: 'Por que licitar', texto: 'A Administração Pública não escolhe fornecedores livremente: precisa de um procedimento que garanta igualdade entre os interessados e a melhor contratação. Esse procedimento é a licitação. A lei geral atual é a Lei nº 14.133/2021; as Leis nº 8.666/1993 e nº 10.520/2002 (pregão) e os arts. 1º a 47-A da Lei nº 12.462/2011 (RDC) foram revogados em 30/12/2023 (art. 193, II, redação da LC 198/2023); os crimes da 8.666 (arts. 89 a 108) já tinham sido revogados em 1º/04/2021 e hoje estão no Código Penal (arts. 337-E a 337-P). O edital citava as três leis, por estar na transição.' }],
  situacao: 'A Secretaria precisa (1) comprar 200 computadores comuns, (2) vender veículos velhos e (3) escolher o melhor projeto arquitetônico para a nova sede, com prêmio ao vencedor. É a mesma licitação para tudo? Ao fim da aula, você vai indicar a modalidade de cada caso.',
  camadas: {
    zero: [
      '**Licitação** é a “disputa organizada” que a Administração faz antes de contratar, para tratar todos os interessados com igualdade e escolher a proposta mais vantajosa.',
      'A lei nova tem **cinco modalidades** (tipos de disputa): **pregão**, **concorrência**, **concurso**, **leilão** e **diálogo competitivo**. Cada uma serve para um tipo de objeto.',
      'A disputa segue **fases** em ordem, da preparação até a homologação, e a proposta vencedora é escolhida por um **critério de julgamento** definido no edital (por exemplo, menor preço).',
    ],
    melhor: [
      '**Modalidades (art. 6º e art. 28):** **pregão** (obrigatório para bens e serviços comuns; menor preço ou maior desconto); **concorrência** (bens e serviços especiais e obras e serviços de engenharia); **concurso** (trabalho técnico, científico ou artístico, com prêmio); **leilão** (venda de imóveis ou de móveis inservíveis ou apreendidos, a quem der o maior lance); **diálogo competitivo** (a Administração dialoga com licitantes pré-selecionados para desenvolver alternativas, e depois eles apresentam a proposta final).',
      '**Fases (art. 17):** preparatória → divulgação do edital → apresentação de propostas e lances → **julgamento** → **habilitação** → recursal → homologação. A habilitação pode vir antes, por ato motivado e com previsão no edital. A forma eletrônica é a preferencial.',
      '**Critérios de julgamento (art. 33):** menor preço; maior desconto; melhor técnica ou conteúdo artístico; técnica e preço; maior lance (leilão); maior retorno econômico.',
      '**Inexigibilidade (art. 74):** quando a competição é inviável, por exemplo fornecedor exclusivo, artista consagrado ou serviço técnico especializado de natureza intelectual com notória especialização (vedada para publicidade e divulgação).',
    ],
    prova: [
      '**Morreram na lei nova:** tomada de preços e convite. **Nasceu:** diálogo competitivo. É proibido criar modalidades ou combiná-las (art. 28, § 2º).',
      '**Julgamento antes da habilitação** é a regra (inversão em relação ao modelo clássico da Lei 8.666). Antecipar a habilitação é exceção motivada.',
      '**Credenciamento, pré-qualificação e registro de preços** são procedimentos auxiliares, não modalidades.',
      '**Princípios (art. 5º):** além dos clássicos (legalidade, impessoalidade, moralidade, publicidade, eficiência), a lei cita planejamento, transparência, eficácia, segregação de funções, competitividade, celeridade, economicidade, desenvolvimento nacional sustentável, entre outros. **Valores de dispensa** são atualizados periodicamente; confira o valor vigente antes da prova.',
    ],
  },
  explicacoesAlternativas: [
    'Pense em comprar algo “de prateleira” (pregão: ganha quem cobra menos), contratar algo sob medida ou uma obra (concorrência), premiar a melhor ideia (concurso), vender o que não serve mais (leilão) ou, quando nem você sabe exatamente a solução, conversar com especialistas antes de pedir propostas (diálogo competitivo).',
    'Lembre a ordem das fases como uma prova: primeiro se prepara a prova (preparatória), publica-se o edital, os candidatos fazem a prova (propostas), corrige-se (julgamento), confere-se a documentação de quem passou (habilitação), abrem-se os recursos e, por fim, homologa-se o resultado.',
    'Inexigibilidade é “não tem com quem competir”. Se só uma empresa fornece o item, não há disputa possível.',
  ],
  exemplos: [
    '**Pregão:** compra de papel, computadores comuns, serviços de limpeza com especificação de mercado.',
    '**Concorrência:** contratação de obra de engenharia para a nova sede.',
    '**Concurso:** escolha do projeto arquitetônico da sede, com prêmio ao vencedor.',
    '**Leilão:** venda de veículos inservíveis da frota.',
  ],
  analogia: {
    situacao: 'Uma seleção de candidatos com prova e conferência de documentos.', conceito: 'As fases da licitação.',
    correspondencias: [['Preparar a prova', 'Fase preparatória'], ['Publicar o edital do concurso', 'Divulgação do edital'], ['Candidatos fazem a prova', 'Apresentação de propostas e lances'], ['Correção', 'Julgamento'], ['Conferir os documentos dos aprovados', 'Habilitação'], ['Prazo de recursos e resultado final', 'Fase recursal e homologação']],
    limites: 'Num concurso de pessoas, os documentos às vezes são conferidos antes; na licitação, a regra é julgar primeiro e habilitar depois, e a inversão precisa de motivação e previsão no edital. Além disso, a licitação escolhe uma proposta de contratação, não uma pessoa para um cargo.',
  },
  definicao: { titulo: 'Texto da Lei nº 14.133/2021', itens: [
    'Art. 28: são modalidades de licitação: pregão; concorrência; concurso; leilão; diálogo competitivo. É vedada a criação de outras modalidades ou a combinação delas.',
    'Art. 6º, XLI: pregão — modalidade obrigatória para aquisição de bens e serviços comuns, cujo critério de julgamento poderá ser o de menor preço ou o de maior desconto.',
    'Art. 17: fases — preparatória; divulgação do edital; apresentação de propostas e lances; julgamento; habilitação; recursal; homologação.',
    'Art. 74: é inexigível a licitação quando inviável a competição.',
  ] },
  exemploResolvido: { enunciado: 'Situação inicial: computadores comuns, venda de veículos velhos e projeto arquitetônico com prêmio. Qual modalidade para cada caso?', passos: [
    '**Dados.** Três objetos: compra de bem comum, venda de bens inservíveis, escolha de trabalho técnico com prêmio.', '**O que se quer.** A modalidade de cada um.',
    '**Regra.** Art. 6º, XXXIX a XLI, e art. 29: pregão para bens comuns; leilão para alienação; concurso para trabalho técnico ou artístico com prêmio.',
    '**Computadores:** **pregão** (menor preço ou maior desconto). **Veículos:** **leilão** (maior lance).',
    '**Projeto arquitetônico:** **concurso** (melhor técnica ou conteúdo artístico, com prêmio).',
    '**Conferência.** Três objetos, três modalidades: não é a mesma licitação para tudo.',
  ] },
  exercicioAcompanhado: 'aula-gest06-q3', exercicioIndependente: 'aula-gest06-q1', exercicioExtra: 'aula-gest06-q2',
  errosFrequentes: [['Citar tomada de preços e convite na lei nova.', 'Não existem na Lei 14.133/2021.'], ['Colocar a habilitação antes do julgamento como regra.', 'A regra é julgar e depois habilitar.'], ['Usar leilão para comprar.', 'Leilão é para vender (alienar).'], ['Chamar credenciamento de modalidade.', 'É procedimento auxiliar.']],
  explique: 'Com suas palavras: qual é a diferença entre pregão e leilão?',
  revisao: [['Quais são as cinco modalidades?', 'Pregão, concorrência, concurso, leilão e diálogo competitivo.'], ['Qual fase vem primeiro: julgamento ou habilitação?', 'Julgamento (regra do art. 17).'], ['Quando a licitação é inexigível?', 'Quando a competição é inviável.'], ['De volta à situação inicial: quais modalidades?', 'Pregão (computadores), leilão (veículos) e concurso (projeto).']],
  referencias: F06,
};

// ============ GEST-04 Processos e resultados: eficiência, eficácia, efetividade (6Es) ============
const F04 = [{ titulo: 'Guia Referencial para Medição de Desempenho e Manual para Construção de Indicadores (Produto 4)', autor: 'Ministério do Planejamento — Programa Nacional de Gestão Pública e Desburocratização (GesPública)', url: 'https://sites.unipampa.edu.br/propladi/files/2011/10/guia_indicadores.pdf', publicacao: 'dezembro de 2009 (cópia hospedada pela Unipampa)', consulta: CONSULTA, trechos: 'Cap. 2: cadeia de valor e os 6Es do desempenho; dimensões de esforço (economicidade, execução, excelência) e de resultado (eficiência, eficácia, efetividade); definições com o exemplo da campanha de vacinação.' }];
const S04 = 'gest-6es';
export const QUESTOES_GEST04 = [
  q(S04, 'GEST-04', 'aula-gest04-q1', 'Uma campanha de vacinação tinha a meta de imunizar 100.000 crianças e atingiu 105.000. Segundo o Guia Referencial de Medição de Desempenho do GesPública, esse resultado mostra que a campanha foi',
    ['Pista 1: a pergunta é se a META de entrega foi cumprida.', 'Pista 2: quantidade e qualidade do que foi entregue ao usuário é uma dimensão específica.', 'Pista 3: ainda não se sabe se a doença diminuiu (impacto), nem quanto custou.'],
    'Cumpriu a meta de entrega = eficaz. Diminuiu a doença = efetiva. Gastou menos por criança = eficiente.',
    [
      { texto: 'efetiva, porque reduziu a incidência da doença.', comentario: 'Incorreta. O enunciado não informa redução da doença. Efetividade trata do impacto, como a queda na incidência.' },
      { texto: 'eficiente, porque gastou menos do que o previsto.', comentario: 'Incorreta. Nada foi dito sobre custos. Eficiência relaciona produtos entregues e insumos consumidos.' },
      { texto: 'eficaz, porque entregou a quantidade prevista na meta.', correta: true, comentario: 'Correta. O guia define eficácia como a quantidade e a qualidade de produtos e serviços entregues ao usuário, e usa esse mesmo exemplo: se a meta de 100.000 crianças foi alcançada ou superada, a campanha foi eficaz.' },
      { texto: 'econômica, porque comprou as vacinas pelo menor preço.', comentario: 'Incorreta. Economicidade é obter e usar recursos com o menor ônus possível, e o enunciado não fala de compras.' },
      { texto: 'excelente, porque seguiu os padrões de qualidade.', comentario: 'Incorreta. Excelência é a conformidade a critérios e padrões de qualidade na realização dos processos; o enunciado trata do volume entregue.' },
    ]),
  q(S04, 'GEST-04', 'aula-gest04-q2', 'No modelo dos 6Es do desempenho, são dimensões de RESULTADO:',
    ['Pista 1: o modelo separa dimensões de esforço e de resultado.', 'Pista 2: as de esforço são economicidade, execução e excelência.', 'Pista 3: as de resultado são as três “efes”.'],
    'Esforço: economicidade, execução, excelência. Resultado: eficiência, eficácia, efetividade.',
    [
      { texto: 'economicidade, execução e excelência.', comentario: 'Incorreta. Essas são as dimensões de ESFORÇO.' },
      { texto: 'eficiência, eficácia e economicidade.', comentario: 'Incorreta. Economicidade é dimensão de esforço; falta a efetividade.' },
      { texto: 'execução, eficácia e efetividade.', comentario: 'Incorreta. Execução é dimensão de esforço; falta a eficiência.' },
      { texto: 'eficiência, eficácia e efetividade.', correta: true, comentario: 'Correta. O guia diz: as dimensões de esforço são economicidade, execução e excelência; as de resultado são eficiência, eficácia e efetividade.' },
      { texto: 'excelência, efetividade e economicidade.', comentario: 'Incorreta. Mistura dimensões de esforço (excelência, economicidade) com uma de resultado.' },
    ]),
  q(S04, 'GEST-04', 'aula-gest04-q3', 'Dois anos após um programa de educação fiscal nas escolas, a arrecadação espontânea dos municípios atendidos cresceu e a sonegação percebida caiu. Pelo modelo dos 6Es, esses indicadores medem principalmente a',
    ['Pista 1: não se fala de quantas aulas foram dadas nem do custo.', 'Pista 2: fala-se da TRANSFORMAÇÃO produzida na sociedade.', 'Pista 3: impacto é a dimensão mais difícil de medir e ligada à missão.'],
    'Mudança real na sociedade (impacto) = efetividade.',
    [
      { texto: 'efetividade, porque houve mudança na sociedade.', correta: true, comentario: 'Correta. O guia define efetividade como os impactos gerados pelos produtos, serviços, processos ou projetos, ou seja, a transformação produzida no contexto, ligada à missão da instituição.' },
      { texto: 'eficácia, porque as aulas previstas foram dadas.', comentario: 'Incorreta. Eficácia mediria a entrega (quantas escolas e alunos atendidos), não a mudança no comportamento fiscal.' },
      { texto: 'eficiência, porque a arrecadação superou o gasto.', comentario: 'Incorreta. Eficiência relaciona produtos e insumos (por exemplo, custo por aluno atendido).' },
      { texto: 'execução, porque o plano do programa foi seguido.', comentario: 'Incorreta. Execução é realizar processos, projetos e planos conforme estabelecido; não mede impacto.' },
      { texto: 'economicidade, porque houve ganho financeiro.', comentario: 'Incorreta. Economicidade refere-se a obter e usar recursos com o menor ônus, não ao impacto sobre a arrecadação.' },
    ]),
];
export const AULA_GEST04 = {
  id: 'gest-04-6es', disciplina: 'GEST', topico: 'GEST-04', skill: S04, visual: null,
  titulo: 'Eficiência, eficácia e efetividade (os 6Es do desempenho)', subtitulo: 'Como medir se a gestão está entregando resultado', duracaoMin: 13, estado: 'em_revisao', autoria: autoria('GEST-04'),
  desafioTitulo: 'Impacto: a dimensão mais difícil',
  objetivo: 'Distinguir eficiência, eficácia e efetividade e as demais dimensões do modelo dos 6Es (economicidade, execução e excelência), aplicando-as a indicadores do setor público.',
  preRequisitos: [{ titulo: 'Indicador e cadeia de valor', texto: 'Indicador é uma medida que mostra como algo está indo (por exemplo, “tempo médio de atendimento”). A cadeia de valor descreve o caminho de insumos → processos → produtos → impactos. O mapeamento de processos, também cobrado neste tópico, foi tratado na aula de BPMN (Informática).' }],
  situacao: 'Um programa de atendimento ao contribuinte atendeu 50 mil pessoas no ano (a meta era 40 mil), gastou 20% menos por atendimento do que no ano anterior e, mesmo assim, as reclamações na ouvidoria não diminuíram. O programa foi eficiente? Eficaz? Efetivo? Ao fim da aula, você vai classificar cada fato.',
  camadas: {
    zero: [
      'Três palavras parecidas, três perguntas diferentes. **Eficácia:** “entreguei o que prometi?”. **Eficiência:** “gastei bem os recursos para entregar?”. **Efetividade:** “a vida das pessoas mudou?”.',
      'Dá para ser eficaz sem ser eficiente (cumpriu a meta, mas gastou demais) e eficiente sem ser efetivo (gastou pouco, mas não mudou nada).',
      'O guia do GesPública organiza o desempenho em **seis dimensões, os 6Es**: três de **esforço** (economicidade, execução, excelência) e três de **resultado** (eficiência, eficácia, efetividade).',
    ],
    melhor: [
      '**Eficácia:** quantidade e qualidade dos produtos e serviços entregues ao usuário. Exemplo do guia: meta de vacinar 100.000 crianças alcançada → campanha eficaz.',
      '**Eficiência:** relação entre os produtos gerados e os insumos usados, normalmente custo ou produtividade. A campanha é mais eficiente quanto menor o custo, mantidos os objetivos.',
      '**Efetividade:** impactos gerados; a transformação produzida no contexto, ligada à missão. Se a vacinação diminuiu a incidência da doença, foi efetiva. É a mais difícil de medir.',
      '**Esforço:** **economicidade** (obter e usar recursos com o menor ônus possível); **execução** (realizar processos, projetos e planos conforme estabelecido); **excelência** (conformidade a padrões de qualidade, elemento transversal).',
    ],
    prova: [
      '**Atalho:** eficácia = meta de entrega; eficiência = custo por entrega; efetividade = impacto social.',
      '**Esforço × resultado:** a banca troca as listas. Esforço: economicidade, execução, excelência. Resultado: eficiência, eficácia, efetividade.',
      '**Economicidade × eficiência:** economicidade olha a aquisição dos recursos (menor ônus); eficiência relaciona o que foi entregue com o que foi consumido.',
      '**Data da fonte:** o guia é de 2009 (GesPública). O modelo continua sendo referência em provas, mas outros guias mais recentes podem usar termos ligeiramente diferentes.',
    ],
  },
  explicacoesAlternativas: [
    'Pense num restaurante popular. Servir as 500 refeições prometidas no dia é eficácia. Servir com menos desperdício e menor custo por prato é eficiência. A população atendida passar a se alimentar melhor é efetividade.',
    'Eficácia olha para a meta; eficiência olha para o bolso; efetividade olha para a sociedade.',
    'As três dimensões de esforço respondem “como trabalhamos?”: compramos bem (economicidade), fizemos o que foi planejado (execução), seguindo padrões (excelência).',
  ],
  exemplos: [
    '**Eficácia:** emitir 100% das certidões solicitadas dentro do prazo prometido na Carta de Serviços.',
    '**Eficiência:** reduzir o custo médio por processo fiscal analisado.',
    '**Efetividade:** queda da inadimplência após um programa de regularização.',
    '**Economicidade:** comprar insumos com o menor ônus possível, respeitando a qualidade exigida.',
  ],
  analogia: {
    situacao: 'Um restaurante popular.', conceito: 'As três dimensões de resultado.',
    correspondencias: [['Servir as refeições prometidas', 'Eficácia'], ['Menor custo e menos desperdício por prato', 'Eficiência'], ['População mais bem alimentada', 'Efetividade']],
    limites: 'No restaurante, o impacto aparece rápido; no setor público, a efetividade pode levar anos e sofre influência de outros fatores (o guia aponta essa dificuldade e a linearidade da cadeia de valor como limitação). A analogia também não mostra as dimensões de esforço.',
  },
  definicao: { titulo: 'Definições (GesPública, 2009)', itens: [
    'Eficácia: quantidade e qualidade de produtos e serviços entregues ao usuário.',
    'Eficiência: relação entre os produtos e serviços gerados (outputs) e os insumos utilizados.',
    'Efetividade: impactos gerados pelos produtos, serviços, processos ou projetos; está relacionada à missão da instituição.',
    'Dimensões de esforço: economicidade, execução e excelência; dimensões de resultado: eficiência, eficácia e efetividade.',
  ] },
  exemploResolvido: { enunciado: 'Situação inicial: 50 mil atendimentos (meta de 40 mil), custo por atendimento 20% menor, reclamações não diminuíram. Classifique.', passos: [
    '**Dados.** Meta superada; custo unitário caiu; impacto (reclamações) não melhorou.', '**O que se quer.** Avaliar eficácia, eficiência e efetividade.',
    '**Regra.** Eficácia = entrega versus meta; eficiência = produtos versus insumos; efetividade = impacto.',
    '**Eficácia:** 50 mil contra a meta de 40 mil → **eficaz**. **Eficiência:** custo por atendimento 20% menor → **mais eficiente**.',
    '**Efetividade:** reclamações não diminuíram → **não há evidência de efetividade** (o impacto esperado não apareceu).',
    '**Conferência.** É possível ser eficaz e eficiente sem ser efetivo, exatamente o caso.',
  ] },
  exercicioAcompanhado: 'aula-gest04-q1', exercicioIndependente: 'aula-gest04-q2', exercicioExtra: 'aula-gest04-q3',
  errosFrequentes: [['Trocar eficácia por eficiência.', 'Eficácia: meta de entrega. Eficiência: custo ou produtividade.'], ['Chamar o cumprimento de meta de efetividade.', 'Efetividade é impacto na sociedade.'], ['Inverter as listas de esforço e resultado.', 'Resultado: os três “efes”.'], ['Confundir economicidade com eficiência.', 'Economicidade: obter recursos com menor ônus. Eficiência: relação entre entrega e consumo.']],
  explique: 'Com suas palavras: dê um exemplo de algo eficaz, mas não efetivo.',
  revisao: [['O que mede a eficácia?', 'Quantidade e qualidade do que foi entregue ao usuário.'], ['O que mede a efetividade?', 'Os impactos e a transformação produzidos.'], ['Quais são as dimensões de esforço?', 'Economicidade, execução e excelência.'], ['De volta à situação inicial: o programa foi efetivo?', 'Não há evidência: foi eficaz e mais eficiente, mas o impacto esperado não apareceu.']],
  referencias: F04,
};
