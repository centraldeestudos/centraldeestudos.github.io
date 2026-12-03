// Aula completa — TRIB-04 Obrigação tributária (CTN, arts. 113 a 127).
// Estado editorial: "em_revisao" = conferida pelo autor contra o texto compilado do Planalto; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'Código Tributário Nacional — Lei nº 5.172/1966 (texto compilado)', autor: 'Presidência da República — Planalto', url: 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm', publicacao: 'texto compilado, com alterações até a LC nº 236/2026', consulta: CONSULTA, trechos: 'Art. 175, parágrafo único (exclusão do crédito não dispensa acessórias); arts. 113 (obrigação principal e acessória; conversão em penalidade), 113-A (incluído pela LC 236/2026: razoabilidade e limites de multa), 114 a 118 (fato gerador), 119 e 120 (sujeito ativo), 121 a 123 (sujeito passivo: contribuinte e responsável; convenções particulares), 124 e 125 (solidariedade), 126 (capacidade tributária passiva), 127 e 127-A (domicílio tributário; domicílio tributário eletrônico, incluído pela LC 236/2026).' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra o texto do Planalto em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TRIB-04', versao: 1,
};
const SKILL = 'trib-obrigacao';
const base = { skill: SKILL, disciplina: 'TRIB', topico: 'TRIB-04', versao: 1, autoria: AUTORIA };

export const QUESTOES_TRIB04 = [
  {
    ...base, id: 'aula-trib04-q1',
    enunciado: 'Uma empresa deixou de entregar, no prazo, uma declaração exigida pela legislação estadual e recebeu uma multa. Segundo o CTN, é correto afirmar que',
    pistas: [
      'Pista 1: entregar declaração é um “fazer” no interesse da fiscalização: que tipo de obrigação é?',
      'Pista 2: a multa é uma penalidade pecuniária, ou seja, dinheiro.',
      'Pista 3: o art. 113, § 3º, diz o que acontece quando a obrigação acessória não é cumprida.',
    ],
    simples: 'Descumpriu o “fazer” (acessória)? A multa em dinheiro vira obrigação principal.',
    alternativas: [
      { texto: 'a entrega da declaração é obrigação principal, porque é exigida por lei.', comentario: 'Incorreta. Entregar declaração é prestação positiva no interesse da fiscalização: obrigação acessória (art. 113, § 2º). A principal tem por objeto pagar tributo ou penalidade pecuniária.' },
      { texto: 'a multa continua sendo obrigação acessória, pois decorre de uma obrigação acessória.', comentario: 'Incorreta. Pelo art. 113, § 3º, a acessória descumprida converte-se em principal quanto à penalidade pecuniária.' },
      { texto: 'a obrigação acessória, pelo simples fato do descumprimento, converteu-se em obrigação principal relativamente à penalidade pecuniária.', correta: true, comentario: 'Correta. É a literalidade do art. 113, § 3º. Pagar a multa é obrigação principal, porque tem por objeto penalidade pecuniária (§ 1º).' },
      { texto: 'a multa só seria devida se a empresa também tivesse deixado de pagar tributo.', comentario: 'Incorreta. A obrigação acessória é autônoma: o simples descumprimento já gera a penalidade, mesmo sem tributo devido.' },
      { texto: 'obrigação acessória só pode ser criada por lei complementar.', comentario: 'Incorreta. O CTN diz que a acessória decorre da “legislação tributária” (art. 113, § 2º), expressão mais ampla que “lei”.' },
    ],
  },
  {
    ...base, id: 'aula-trib04-q2',
    enunciado: 'Segundo o art. 121 do CTN, o sujeito passivo da obrigação principal é chamado de',
    pistas: [
      'Pista 1: há dois tipos de sujeito passivo da obrigação principal.',
      'Pista 2: um deles tem relação pessoal e direta com o fato gerador.',
      'Pista 3: o outro não é contribuinte, mas a lei o obriga expressamente.',
    ],
    simples: 'Contribuinte = ligado ao fato gerador. Responsável = obrigado por lei sem ser contribuinte.',
    alternativas: [
      { texto: 'contribuinte, quando sua obrigação decorre de disposição expressa de lei, e responsável, quando tem relação direta com o fato gerador.', comentario: 'Incorreta. As definições estão invertidas.' },
      { texto: 'responsável sempre que for pessoa jurídica, e contribuinte sempre que for pessoa natural.', comentario: 'Incorreta. O critério não é o tipo de pessoa, e sim a relação com o fato gerador ou a previsão expressa em lei.' },
      { texto: 'contribuinte em qualquer caso, pois o CTN não prevê a figura do responsável.', comentario: 'Incorreta. O art. 121, parágrafo único, II, prevê expressamente o responsável.' },
      { texto: 'responsável quando assumir o tributo em contrato particular, ainda que contra a definição legal.', comentario: 'Incorreta. Salvo lei em contrário, convenções particulares não podem ser opostas à Fazenda para modificar o sujeito passivo (art. 123).' },
      { texto: 'contribuinte, quando tem relação pessoal e direta com a situação que constitui o fato gerador, e responsável, quando, sem ser contribuinte, sua obrigação decorre de disposição expressa de lei.', correta: true, comentario: 'Correta. É a redação do art. 121, parágrafo único, I e II.' },
    ],
  },
  {
    ...base, id: 'aula-trib04-q3',
    enunciado: 'Dois irmãos são coproprietários de um imóvel e têm interesse comum no fato gerador do imposto. Salvo disposição de lei em contrário, sobre a solidariedade entre eles, segundo o CTN,',
    pistas: [
      'Pista 1: interesse comum no fato gerador torna as pessoas solidariamente obrigadas (art. 124, I).',
      'Pista 2: a solidariedade tributária não comporta benefício de ordem: o Fisco pode cobrar qualquer um deles.',
      'Pista 3: o art. 125 lista os efeitos: pagamento, isenção ou remissão e interrupção da prescrição.',
    ],
    simples: 'Solidários: o Fisco cobra de qualquer um, e o que um paga vale para todos.',
    alternativas: [
      { texto: 'o pagamento feito por um deles aproveita ao outro, e a solidariedade não comporta benefício de ordem.', correta: true, comentario: 'Correta. Art. 124, parágrafo único (sem benefício de ordem) e art. 125, I (o pagamento por um aproveita aos demais).' },
      { texto: 'o Fisco deve cobrar primeiro o irmão com maior participação no imóvel e só depois o outro.', comentario: 'Incorreta. A solidariedade “não comporta benefício de ordem” (art. 124, parágrafo único): não há ordem obrigatória de cobrança.' },
      { texto: 'uma isenção concedida pessoalmente a um irmão exonera os dois do pagamento integral.', comentario: 'Incorreta. Se a isenção é outorgada pessoalmente a um deles, a solidariedade subsiste quanto aos demais pelo saldo (art. 125, II).' },
      { texto: 'a interrupção da prescrição contra um deles não prejudica o outro.', comentario: 'Incorreta. Pelo art. 125, III, a interrupção da prescrição em favor ou contra um dos obrigados favorece ou prejudica os demais.' },
      { texto: 'um contrato entre os irmãos dizendo que só um pagará o imposto vale contra a Fazenda.', comentario: 'Incorreta. Salvo lei em contrário, convenções particulares não podem ser opostas à Fazenda para mudar o sujeito passivo (art. 123).' },
    ],
  },
];

// ---------- Visual: anatomia da obrigação + classificações ----------
export const ANATOMIA = [
  { id: 'lei', nome: 'Lei / legislação', art: 'Arts. 114 e 113, § 2º', txt: 'A obrigação principal nasce de situação definida em LEI (art. 114). A acessória decorre da LEGISLAÇÃO tributária (art. 113, § 2º).' },
  { id: 'fg', nome: 'Fato gerador', art: 'Arts. 114 a 116', txt: 'Principal: situação definida em lei como necessária e suficiente. Acessória: situação que impõe praticar ou deixar de praticar ato que não seja obrigação principal.' },
  { id: 'ativo', nome: 'Sujeito ativo', art: 'Art. 119', txt: 'Pessoa jurídica de direito público titular da competência para exigir o cumprimento (por exemplo, o Estado da Bahia, quanto ao ICMS).' },
  { id: 'passivo', nome: 'Sujeito passivo', art: 'Arts. 121 e 122', txt: 'Principal: quem deve pagar tributo ou penalidade, seja contribuinte (relação pessoal e direta com o fato gerador) ou responsável (obrigado por lei expressa). Acessória: quem deve as prestações.' },
  { id: 'objeto', nome: 'Objeto', art: 'Art. 113, §§ 1º e 2º', txt: 'Principal: pagar tributo ou penalidade pecuniária. Acessória: prestações positivas ou negativas (fazer, não fazer, tolerar) no interesse da arrecadação ou da fiscalização.' },
];

export const CASOS_OBRIG = [
  { texto: 'Pagar o ICMS apurado no mês.', certo: 'principal', porque: 'Pagar tributo é objeto da obrigação principal (art. 113, § 1º).' },
  { texto: 'Emitir nota fiscal na venda de mercadoria.', certo: 'acessoria', porque: 'Prestação positiva no interesse da fiscalização (art. 113, § 2º).' },
  { texto: 'Pagar a multa por ter entregado a declaração com atraso.', certo: 'principal', porque: 'Penalidade pecuniária é objeto da obrigação principal; a acessória descumprida se converte (art. 113, § 3º).' },
  { texto: 'Permitir que o auditor examine os livros fiscais.', certo: 'acessoria', porque: 'Prestação (tolerar, não impedir) no interesse da fiscalização (art. 113, § 2º).' },
  { texto: 'Não transportar mercadoria sem o documento fiscal exigido.', certo: 'acessoria', porque: 'Prestação negativa (um não fazer) prevista na legislação (art. 113, § 2º).' },
  { texto: 'Pagar o IPVA do carro.', certo: 'principal', porque: 'Pagamento de tributo: obrigação principal (art. 113, § 1º).' },
];

export const CASOS_CAPAC = [
  { texto: 'Uma criança de 10 anos herda um imóvel e passa a ser proprietária dele.', porque: 'A capacidade tributária passiva independe da capacidade civil das pessoas naturais (art. 126, I).' },
  { texto: 'Uma pessoa interditada judicialmente continua dona de um veículo.', porque: 'Independe de a pessoa estar sujeita a medidas que limitem a administração dos seus bens (art. 126, II).' },
  { texto: 'Um grupo vende mercadorias com frequência, mas nunca registrou a empresa.', porque: 'Independe de a pessoa jurídica estar regularmente constituída, bastando que configure unidade econômica ou profissional (art. 126, III).' },
];

export const AULA_TRIB04 = {
  id: 'trib-04-obrigacao',
  disciplina: 'TRIB',
  topico: 'TRIB-04',
  skill: SKILL,
  titulo: 'Obrigação tributária: principal, acessória e os seus sujeitos',
  subtitulo: 'Quem deve, o que deve e por quê, segundo o CTN (arts. 113 a 127)',
  duracaoMin: 18,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'obrigacao',
  desafioTitulo: 'Solidariedade entre coproprietários',
  objetivo: 'Distinguir obrigação principal e acessória, reconhecer os elementos da obrigação (fato gerador, sujeitos e objeto) e aplicar as regras de sujeito passivo, solidariedade, capacidade tributária e domicílio.',
  preRequisitos: [
    { titulo: 'Tributo e Código Tributário Nacional', texto: 'Tributo é a prestação em dinheiro que a lei exige, como ICMS e IPVA. O Código Tributário Nacional (CTN, Lei nº 5.172/1966) traz as regras gerais válidas para União, Estados, DF e Municípios. Esta aula usa o texto compilado e atualizado do Planalto.' },
  ],
  situacao: 'Uma loja vende mercadorias, mas não emite as notas fiscais e não paga o ICMS do mês. Na fiscalização, o auditor encontra duas falhas e aplica multa. Quantas obrigações a loja descumpriu? De que tipo é cada uma? E a multa, é de que tipo? Ao fim da aula, você vai responder com os artigos do CTN.',
  camadas: {
    zero: [
      '**Obrigação tributária** é o vínculo que obriga alguém (o **sujeito passivo**) a fazer algo em favor do ente público que cobra (o **sujeito ativo**). Ela nasce quando acontece a situação descrita na lei, o **fato gerador**.',
      'Há dois tipos. A **principal** é **pagar**: tributo ou multa (penalidade pecuniária). A **acessória** é **fazer, não fazer ou tolerar** algo que ajuda a arrecadar ou fiscalizar: emitir nota fiscal, entregar declaração, deixar o auditor ver os livros.',
      'Pegadinha famosa: “acessória” não quer dizer “sem importância”. Mesmo com isenção, as obrigações acessórias continuam devidas (o CTN diz que a exclusão do crédito não dispensa as acessórias, art. 175, parágrafo único). E, se a acessória não for cumprida, a **multa em dinheiro vira obrigação principal**.',
    ],
    melhor: [
      '**Art. 113:** a principal surge com o fato gerador, tem por objeto pagar tributo ou penalidade pecuniária e se extingue junto com o crédito. A acessória decorre da **legislação tributária** e tem por objeto prestações positivas ou negativas. Descumprida, converte-se em principal quanto à penalidade (§ 3º).',
      '**Fato gerador (arts. 114 a 116):** o da principal é a situação definida em **lei** como necessária e suficiente. O da acessória é qualquer situação que imponha praticar ou deixar de praticar ato que não seja obrigação principal. A definição legal é interpretada sem considerar a validade jurídica dos atos praticados (art. 118).',
      '**Sujeito ativo (art. 119):** pessoa jurídica de direito público titular da competência para exigir. **Sujeito passivo (art. 121):** **contribuinte** (relação pessoal e direta com o fato gerador) ou **responsável** (sem ser contribuinte, obrigado por lei expressa). Contratos particulares não mudam o sujeito passivo perante a Fazenda (art. 123).',
      '**Solidariedade (arts. 124 e 125):** quem tem interesse comum no fato gerador, ou quem a lei designa. Não há benefício de ordem. O pagamento por um aproveita aos demais; isenção ou remissão exonera todos, salvo se pessoal; a interrupção da prescrição atinge todos.',
      '**Capacidade tributária passiva (art. 126):** independe da capacidade civil, de limitações à administração dos bens e de a pessoa jurídica estar regularmente constituída. **Domicílio (art. 127):** na falta de eleição, residência habitual (pessoa natural) ou sede e cada estabelecimento (pessoa jurídica de direito privado). A autoridade pode recusar o domicílio eleito que dificulte a arrecadação ou a fiscalização.',
    ],
    prova: [
      '**Lei × legislação:** a principal decorre de **lei**; a acessória, da **legislação tributária** (que inclui decretos e normas complementares). A banca troca essas palavras.',
      '**Conversão:** a acessória não “vira” principal por inteiro. Converte-se em principal **relativamente à penalidade pecuniária** (art. 113, § 3º).',
      '**Solidariedade:** “sem benefício de ordem” significa que o Fisco escolhe de quem cobrar. A isenção **pessoal** de um não libera os outros, que continuam obrigados pelo saldo.',
      '**Atualização normativa (LC nº 236/2026, posterior ao edital de 2022):** o art. 113-A exige razoabilidade e proporcionalidade nas multas, com tetos sobre o valor do tributo ou crédito (75%; 100% em fraude, sonegação ou conluio dolosos; 150% em reincidência), exceto multas isoladas desvinculadas de valor de tributo. O art. 127-A prevê intimação por **Domicílio Tributário Eletrônico (DTE)**. Confira o edital do novo concurso antes de estudar esses pontos.',
    ],
  },
  explicacoesAlternativas: [
    'Pense num condomínio. Pagar a taxa mensal é a obrigação “principal”. Cumprir o regulamento é a “acessória”: avisar mudança, não fazer barulho de madrugada, deixar o síndico vistoriar. Quem descumpre o regulamento recebe multa, e pagar essa multa vira uma obrigação de dinheiro.',
    'Separe por verbo: se o verbo é PAGAR (tributo ou multa), é principal. Se é EMITIR, ENTREGAR, ESCRITURAR, PERMITIR ou NÃO TRANSPORTAR, é acessória.',
    'Para o sujeito passivo, pergunte: “essa pessoa praticou o fato gerador?”. Se sim, é contribuinte (quem vende a mercadoria, no ICMS; o proprietário, no IPVA). Se não, mas a lei mandou ela pagar, é responsável.',
  ],
  exemplos: [
    '**Principal:** o proprietário paga o IPVA; a loja paga o ICMS do mês; a empresa paga a multa por atraso na declaração.',
    '**Acessória:** emitir nota fiscal; manter os livros fiscais; deixar o auditor examinar os documentos; não transportar mercadoria sem documento fiscal.',
    '**Responsável:** alguém que não praticou o fato gerador, mas que a lei expressamente obriga a recolher o tributo de outra pessoa.',
    '**Capacidade tributária:** um menor de idade proprietário de imóvel deve o imposto sobre o imóvel, mesmo sem capacidade civil plena.',
  ],
  analogia: {
    situacao: 'As regras de um condomínio: taxa mensal e regulamento interno.',
    conceito: 'Obrigação principal e acessória.',
    correspondencias: [
      ['Pagar a taxa de condomínio', 'Obrigação principal (pagar tributo)'],
      ['Cumprir o regulamento (avisar mudança, permitir vistoria)', 'Obrigação acessória (prestações positivas e negativas)'],
      ['Multa por descumprir o regulamento', 'Acessória descumprida convertida em principal quanto à penalidade'],
      ['Morador que mora no apartamento', 'Contribuinte (relação direta com o fato)'],
      ['Imobiliária obrigada pelo contrato a repassar a taxa', 'Ideia de responsável, que no Direito Tributário só existe por LEI expressa'],
    ],
    limites: 'No condomínio, um contrato particular pode transferir a obrigação de pagar. No Direito Tributário, não: o responsável só existe por disposição expressa de lei, e convenções particulares não podem ser opostas à Fazenda (art. 123). Além disso, o sujeito ativo é sempre pessoa jurídica de direito público, não um condomínio.',
  },
  definicao: {
    titulo: 'Texto do CTN (Planalto)',
    itens: [
      'Art. 113, § 1º: a obrigação principal surge com a ocorrência do fato gerador, tem por objeto o pagamento de tributo ou penalidade pecuniária e extingue-se juntamente com o crédito dela decorrente.',
      'Art. 113, § 2º: a obrigação acessória decorre da legislação tributária e tem por objeto as prestações, positivas ou negativas, nela previstas no interesse da arrecadação ou da fiscalização dos tributos.',
      'Art. 113, § 3º: a obrigação acessória, pelo simples fato da sua inobservância, converte-se em obrigação principal relativamente à penalidade pecuniária.',
      'Art. 121, parágrafo único: contribuinte, quando tenha relação pessoal e direta com a situação que constitua o fato gerador; responsável, quando, sem revestir a condição de contribuinte, sua obrigação decorra de disposição expressa de lei.',
      'Art. 124, parágrafo único: a solidariedade não comporta benefício de ordem.',
    ],
  },
  exemploResolvido: {
    enunciado: 'Situação inicial: a loja vendeu mercadorias sem emitir nota fiscal e não pagou o ICMS do mês. O auditor aplicou multa. Classifique cada obrigação.',
    passos: [
      '**Dados.** Três elementos: emitir nota fiscal, pagar ICMS e pagar a multa.',
      '**O que se quer.** Saber se cada um é obrigação principal ou acessória.',
      '**Regra e por que usar.** Art. 113: principal = pagar tributo ou penalidade pecuniária; acessória = prestações positivas ou negativas no interesse da fiscalização. § 3º: acessória descumprida vira principal quanto à multa.',
      '**Nota fiscal:** prestação positiva no interesse da fiscalização, então **acessória** (descumprida). **ICMS:** pagar tributo, então **principal** (descumprida).',
      '**Multa:** penalidade pecuniária, então **principal**. A parte ligada à nota fiscal nasce da conversão prevista no § 3º.',
      '**Conferência.** Duas obrigações descumpridas (uma acessória e uma principal), e a multa é obrigação principal. Tudo bate com o art. 113.',
    ],
  },
  exercicioAcompanhado: 'aula-trib04-q1',
  exercicioIndependente: 'aula-trib04-q2',
  exercicioExtra: 'aula-trib04-q3',
  errosFrequentes: [
    ['Achar que multa é obrigação acessória.', 'Multa é penalidade pecuniária: objeto da obrigação principal.'],
    ['Achar que isenção dispensa as obrigações acessórias.', 'Não dispensa: a exclusão do crédito não dispensa o cumprimento das acessórias (art. 175, parágrafo único).'],
    ['Trocar “lei” por “legislação”.', 'Principal: lei. Acessória: legislação tributária.'],
    ['Inverter contribuinte e responsável.', 'Contribuinte: relação pessoal e direta com o fato gerador. Responsável: obrigado por lei expressa.'],
    ['Aceitar benefício de ordem na solidariedade.', 'O CTN diz que a solidariedade tributária não comporta benefício de ordem.'],
  ],
  explique: 'Com suas palavras: por que a multa por atrasar uma declaração é obrigação principal, se a declaração é obrigação acessória?',
  revisao: [
    ['Qual é o objeto da obrigação principal?', 'Pagamento de tributo ou penalidade pecuniária.'],
    ['De onde decorre a obrigação acessória?', 'Da legislação tributária.'],
    ['Quem é o sujeito ativo?', 'A pessoa jurídica de direito público titular da competência para exigir o cumprimento.'],
    ['A capacidade tributária passiva depende da capacidade civil?', 'Não (art. 126, I).'],
    ['De volta à situação inicial: quantas obrigações a loja descumpriu e de que tipo é a multa?', 'Duas: a acessória (emitir nota fiscal) e a principal (pagar o ICMS). A multa é obrigação principal.'],
  ],
  referencias: FONTES,
};
