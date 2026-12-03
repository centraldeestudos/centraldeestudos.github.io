// Aula completa — CONST-02 Garantias (remédios constitucionais).
// Estado editorial: "em_revisao" = conferida pelo autor contra o texto oficial (Planalto); revisão humana PENDENTE.

const CONSULTA = '2026-12-01';
const FONTES = [
  { titulo: 'Constituição da República Federativa do Brasil de 1988', autor: 'Presidência da República — Planalto', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', publicacao: 'texto compilado', consulta: CONSULTA, trechos: 'Art. 5º, incisos LXVIII (habeas corpus), LXIX e LXX (mandado de segurança individual e coletivo), LXXI (mandado de injunção), LXXII (habeas data), LXXIII (ação popular) e LXXVII (gratuidade de habeas corpus e habeas data).' },
  { titulo: 'Lei nº 12.016/2009 (mandado de segurança)', autor: 'Planalto', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12016.htm', publicacao: '2009', consulta: CONSULTA, trechos: 'Art. 1º (cabimento) e art. 23 (prazo de 120 dias contados da ciência do ato).' },
  { titulo: 'Lei nº 9.507/1997 (habeas data)', autor: 'Planalto', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9507.htm', publicacao: '1997', consulta: CONSULTA, trechos: 'Art. 7º (hipóteses, inclusive anotação de explicação) e art. 8º, parágrafo único (prova da recusa ou do decurso de 10 ou 15 dias sem decisão).' },
  { titulo: 'Lei nº 13.300/2016 (mandado de injunção)', autor: 'Planalto', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13300.htm', publicacao: '2016', consulta: CONSULTA, trechos: 'Art. 2º (falta total ou parcial de norma), art. 8º (prazo razoável e condições de exercício) e art. 12 (mandado de injunção coletivo).' },
  { titulo: 'Lei nº 4.717/1965 (ação popular)', autor: 'Planalto', url: 'https://www.planalto.gov.br/ccivil_03/leis/l4717.htm', publicacao: '1965', consulta: CONSULTA, trechos: 'Art. 1º, caput (legitimidade do cidadão) e § 3º (prova da cidadania pelo título eleitoral).' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra o texto do Planalto em 01/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'CONST-02', versao: 1,
};
const SKILL = 'const-remedios';
const base = { skill: SKILL, disciplina: 'CONST', topico: 'CONST-02', versao: 1, autoria: AUTORIA };

export const QUESTOES_CONST02 = [
  {
    ...base, id: 'aula-const02-q1',
    enunciado: 'Uma servidora pediu ao órgão estadual de trânsito acesso aos dados sobre ela no cadastro do órgão. Passaram-se mais de dez dias sem nenhuma decisão. Para conhecer essas informações, o remédio constitucional adequado é o',
    pistas: [
      'Pista 1: o que ela quer? Conhecer informações SOBRE ELA MESMA.',
      'Pista 2: onde estão as informações? Num cadastro de entidade governamental.',
      'Pista 3: a CF (art. 5º, LXXII) dá um remédio específico para conhecer ou retificar dados da própria pessoa. A lei exige a prova da recusa ou de mais de 10 dias sem decisão, e isso já aconteceu.',
    ],
    simples: 'Dados sobre a própria pessoa, guardados pelo poder público: habeas data.',
    alternativas: [
      { texto: 'mandado de segurança, porque há omissão de autoridade pública.', comentario: 'Incorreta. O mandado de segurança é residual: só cabe quando o direito NÃO é amparado por habeas corpus ou habeas data (CF, art. 5º, LXIX). Aqui existe um remédio específico.' },
      { texto: 'habeas corpus, porque a servidora está sendo impedida de exercer um direito.', comentario: 'Incorreta. O habeas corpus protege a liberdade de locomoção (ir, vir e permanecer), ameaçada por ilegalidade ou abuso de poder (art. 5º, LXVIII). Não é o caso.' },
      { texto: 'mandado de injunção, porque falta uma decisão do órgão.', comentario: 'Incorreta. O mandado de injunção supre a falta de NORMA regulamentadora que impede exercer um direito constitucional (art. 5º, LXXI). Falta de decisão em um pedido não é falta de norma.' },
      { texto: 'habeas data, e a demora de mais de dez dias sem decisão serve como prova exigida pela lei.', correta: true, comentario: 'Correta. O habeas data assegura o conhecimento de informações relativas à pessoa do impetrante em registros de entidades governamentais (art. 5º, LXXII, a). A Lei 9.507/1997 (art. 8º, parágrafo único, I) exige prova da recusa ou do decurso de mais de dez dias sem decisão.' },
      { texto: 'ação popular, porque o cadastro pertence ao patrimônio público.', comentario: 'Incorreta. A ação popular anula ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente ou ao patrimônio histórico e cultural (art. 5º, LXXIII). O interesse aqui é individual: dados da própria servidora.' },
    ],
  },
  {
    ...base, id: 'aula-const02-q2',
    enunciado: 'Um morador descobre que a prefeitura vendeu um terreno público por um preço muito abaixo do valor de mercado, causando prejuízo aos cofres municipais. Sobre a ação popular nesse caso, é correto afirmar que',
    pistas: [
      'Pista 1: o prejuízo é ao patrimônio público, não a um direito só do morador.',
      'Pista 2: a CF diz quem pode propor a ação popular e como ficam as custas (art. 5º, LXXIII).',
      'Pista 3: a lei da ação popular diz como se prova a cidadania: com o título eleitoral.',
    ],
    simples: 'Ação popular: o cidadão (eleitor) defende o que é de todos e, salvo má-fé, não paga custas.',
    alternativas: [
      { texto: 'o morador só pode propor a ação se for advogado ou se tiver prejuízo pessoal com a venda.', comentario: 'Incorreta. A CF diz que “qualquer cidadão” é parte legítima. Não se exige prejuízo pessoal: o interesse protegido é coletivo.' },
      { texto: 'o morador, se for cidadão, pode propor a ação para anular o ato e, salvo comprovada má-fé, fica isento de custas e do ônus da sucumbência.', correta: true, comentario: 'Correta. É a literalidade do art. 5º, LXXIII: qualquer cidadão pode propor ação popular para anular ato lesivo ao patrimônio público, ficando isento de custas e da sucumbência, salvo comprovada má-fé.' },
      { texto: 'o remédio adequado é o mandado de segurança coletivo, proposto por qualquer morador.', comentario: 'Incorreta. O mandado de segurança coletivo só pode ser impetrado por partido político com representação no Congresso Nacional ou por organização sindical, entidade de classe ou associação em funcionamento há pelo menos um ano (art. 5º, LXX).' },
      { texto: 'a prova da cidadania é feita com o comprovante de residência no município.', comentario: 'Incorreta. A Lei 4.717/1965 (art. 1º, § 3º) diz que a cidadania se prova com o título eleitoral ou documento correspondente. Morar no município não basta.' },
      { texto: 'a ação popular serve apenas para proteger o meio ambiente.', comentario: 'Incorreta. O meio ambiente é um dos bens protegidos, ao lado do patrimônio público, da moralidade administrativa e do patrimônio histórico e cultural.' },
    ],
  },
  {
    ...base, id: 'aula-const02-q3',
    enunciado: 'Uma norma da Constituição garante um direito, mas diz que ele será exercido “nos termos da lei”. Anos depois, essa lei ainda não foi feita, e por isso ninguém consegue exercer o direito. O remédio constitucional cabível é o',
    pistas: [
      'Pista 1: o problema não é um ato ilegal, é a AUSÊNCIA de uma norma.',
      'Pista 2: sem a norma, o direito constitucional fica impossível de exercer.',
      'Pista 3: CF, art. 5º, LXXI: “sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos…”.',
    ],
    simples: 'Faltou a lei que permite usar o direito? Mandado de injunção.',
    alternativas: [
      { texto: 'mandado de segurança, pois o direito está previsto na Constituição e é líquido e certo.', comentario: 'Incorreta. Sem a norma regulamentadora, não há como exercer o direito por mandado de segurança. Para a falta de norma, a CF prevê o mandado de injunção.' },
      { texto: 'habeas data, pois o cidadão precisa ter acesso ao texto da lei.', comentario: 'Incorreta. O habeas data trata de informações sobre a própria pessoa em bancos de dados públicos, não de acesso a leis.' },
      { texto: 'habeas corpus, pois a omissão do legislador restringe a liberdade.', comentario: 'Incorreta. O habeas corpus é só para a liberdade de locomoção. “Liberdade” em sentido amplo não basta.' },
      { texto: 'ação popular, pois a omissão do legislador fere a moralidade administrativa.', comentario: 'Incorreta. A ação popular busca ANULAR um ato lesivo. Aqui não há ato a anular, e sim uma norma que falta.' },
      { texto: 'mandado de injunção, que pode ser usado também quando a regulamentação existe mas é insuficiente.', correta: true, comentario: 'Correta. O art. 5º, LXXI prevê o mandado de injunção para a falta de norma regulamentadora. A Lei 13.300/2016 (art. 2º) admite a falta total ou parcial, considerando parcial a regulamentação insuficiente.' },
    ],
  },
];

// Visual interativo: triagem "qual remédio usar?" e casos para classificar.
export const REMEDIOS = {
  hc: { nome: 'Habeas corpus', sigla: 'HC', cor: '#9d174d', protege: 'Liberdade de locomoção (ir, vir e permanecer) contra violência ou coação por ilegalidade ou abuso de poder.', quem: 'A pessoa que sofre ou está ameaçada de sofrer a coação.', custo: 'Gratuito (CF, art. 5º, LXXVII).', base: 'CF, art. 5º, LXVIII' },
  hd: { nome: 'Habeas data', sigla: 'HD', cor: '#5b21b6', protege: 'Conhecer, retificar (ou anotar explicação sobre) informações relativas à própria pessoa em registros de entidades governamentais ou de caráter público.', quem: 'A própria pessoa a quem os dados se referem, com prova da recusa ou da demora (10 dias para acesso, 15 para retificação).', custo: 'Gratuito (CF, art. 5º, LXXVII).', base: 'CF, art. 5º, LXXII; Lei 9.507/1997' },
  mi: { nome: 'Mandado de injunção', sigla: 'MI', cor: '#0f766e', protege: 'Exercício de direito constitucional inviabilizado pela falta (total ou parcial) de norma regulamentadora.', quem: 'O titular do direito; no coletivo, também MP, partido com representação no Congresso, sindicato, entidade de classe, associação (1 ano) e Defensoria.', custo: 'Regra geral de custas processuais.', base: 'CF, art. 5º, LXXI; Lei 13.300/2016' },
  ap: { nome: 'Ação popular', sigla: 'AP', cor: '#854d0e', protege: 'Anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural.', quem: 'Qualquer cidadão (prova com título eleitoral).', custo: 'Isento de custas e sucumbência, salvo comprovada má-fé.', base: 'CF, art. 5º, LXXIII; Lei 4.717/1965' },
  ms: { nome: 'Mandado de segurança', sigla: 'MS', cor: '#1e3a8a', protege: 'Direito líquido e certo (comprovado por documentos) não amparado por HC ou HD, violado ou ameaçado por autoridade pública ou agente no exercício de atribuição do Poder Público.', quem: 'O titular do direito; no coletivo, partido com representação no Congresso ou sindicato, entidade de classe ou associação (1 ano).', custo: 'Prazo: 120 dias da ciência do ato (Lei 12.016/2009, art. 23).', base: 'CF, art. 5º, LXIX e LXX; Lei 12.016/2009' },
};

export const TRIAGEM = [
  { pergunta: 'O problema é a liberdade de ir e vir? (prisão ilegal ou ameaça de prisão)', sim: 'hc' },
  { pergunta: 'É sobre informações a respeito da PRÓPRIA pessoa em cadastro de órgão público ou de caráter público? (conhecer ou corrigir)', sim: 'hd' },
  { pergunta: 'Falta uma norma regulamentadora, e por isso é impossível exercer um direito da Constituição?', sim: 'mi' },
  { pergunta: 'Um cidadão quer anular ato que prejudica algo de TODOS: patrimônio público, moralidade administrativa, meio ambiente ou patrimônio histórico e cultural?', sim: 'ap' },
  { pergunta: 'Há direito líquido e certo, provado por documentos, violado ou ameaçado por autoridade pública (ou agente no exercício de função pública)?', sim: 'ms' },
];

export const CASOS = [
  { texto: 'Um estudante foi preso sem ordem judicial e sem estar em flagrante.', certo: 'hc', porque: 'Liberdade de locomoção atingida por ilegalidade: habeas corpus.' },
  { texto: 'Um candidato aprovado tem o certificado exigido, mas o órgão recusou a posse sem motivo legal. Tudo está documentado.', certo: 'ms', porque: 'Direito líquido e certo, provado por documentos, violado por autoridade; não envolve locomoção nem dados pessoais.' },
  { texto: 'Uma cidadã quer corrigir a data de nascimento errada que aparece no cadastro dela em um órgão público, que se recusou a corrigir.', certo: 'hd', porque: 'Retificação de dados da própria pessoa em registro público, com recusa comprovada.' },
  { texto: 'Uma eleitora quer anular um contrato da prefeitura que destruiu uma área de preservação ambiental.', certo: 'ap', porque: 'Ato lesivo ao meio ambiente, bem de todos; quem age é uma cidadã.' },
  { texto: 'Um direito previsto na Constituição depende de lei que nunca foi editada, e por isso não pode ser exercido.', certo: 'mi', porque: 'Falta de norma regulamentadora tornando inviável o direito.' },
  { texto: 'Um sindicato que existe há três anos quer proteger, de uma vez, o direito líquido e certo de todos os filiados contra ato de um secretário estadual.', certo: 'ms', porque: 'Mandado de segurança coletivo: sindicato em funcionamento há pelo menos um ano (CF, art. 5º, LXX, b).' },
];

export const AULA_CONST02 = {
  id: 'const-02-remedios',
  disciplina: 'CONST',
  topico: 'CONST-02',
  skill: SKILL,
  titulo: 'Remédios constitucionais',
  subtitulo: 'Habeas corpus, habeas data, mandado de segurança, mandado de injunção e ação popular',
  duracaoMin: 18,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'qual-remedio',
  desafioTitulo: 'Faltou a lei: e agora?',
  objetivo: 'Escolher o remédio constitucional certo para cada situação e reconhecer quem pode usá-lo, o que ele protege e as regras mais cobradas.',
  preRequisitos: [
    { titulo: 'Direito fundamental e garantia', texto: 'Direito fundamental é o que a Constituição assegura (por exemplo, a liberdade de ir e vir). Garantia é o instrumento que protege esse direito quando ele é desrespeitado. Os “remédios constitucionais” são garantias em forma de ação na Justiça.' },
  ],
  situacao: 'Cinco pessoas chegam a um escritório de assistência jurídica: uma presa sem ordem judicial, uma que quer ver os próprios dados num cadastro público, uma que não consegue usar um direito porque falta uma lei, uma que viu a prefeitura vender um terreno pela metade do preço e uma que teve a posse recusada sem motivo. Será que todas usam a mesma ação? Ao fim da aula, você vai saber dizer qual cada uma usa.',
  camadas: {
    zero: [
      'A Constituição dá direitos. Mas o que fazer quando alguém, muitas vezes o próprio poder público, desrespeita um desses direitos? Para isso existem os **remédios constitucionais**: ações na Justiça criadas para “curar” a violação.',
      'São cinco, e cada um serve para um problema: **habeas corpus** (liberdade de ir e vir), **habeas data** (dados sobre você), **mandado de injunção** (falta de lei), **ação popular** (proteger o que é de todos) e **mandado de segurança** (os demais direitos comprovados por documentos).',
      'Um jeito de lembrar: “corpus” lembra corpo, ou seja, a pessoa que pode ou não circular. “Data” lembra dados. “Injunção” lembra a ordem para destravar um direito que ficou parado por falta de lei.',
    ],
    melhor: [
      '**Habeas corpus (art. 5º, LXVIII):** cabe quando alguém sofre, ou está ameaçado de sofrer, violência ou coação na liberdade de locomoção, por ilegalidade ou abuso de poder. É gratuito (LXXVII).',
      '**Habeas data (LXXII):** serve para conhecer informações sobre a própria pessoa em registros de entidades governamentais ou de caráter público, e para retificar esses dados. É gratuito. A Lei 9.507/1997 exige provar a recusa, ou a demora de mais de 10 dias (acesso) ou 15 dias (retificação).',
      '**Mandado de segurança (LXIX):** protege direito líquido e certo, isto é, provado por documentos desde o início, **não amparado por habeas corpus ou habeas data**, contra ilegalidade ou abuso de poder de autoridade pública. O prazo é de 120 dias desde a ciência do ato (Lei 12.016/2009, art. 23).',
      '**Mandado de injunção (LXXI):** cabe quando a falta de norma regulamentadora torna inviável exercer direitos e liberdades constitucionais. A Lei 13.300/2016 aceita falta total ou parcial (norma insuficiente).',
      '**Ação popular (LXXIII):** qualquer cidadão pode pedir a anulação de ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural. Salvo má-fé comprovada, não paga custas nem sucumbência.',
    ],
    prova: [
      'O mandado de segurança é **residual**: se o caso é de habeas corpus ou de habeas data, não cabe mandado de segurança. A banca adora colocar “mandado de segurança” como alternativa para um caso de dados pessoais.',
      'Gratuidade: a Constituição torna gratuitos **habeas corpus e habeas data** (LXXVII). A ação popular não é “gratuita”: o autor fica isento de custas **salvo comprovada má-fé**.',
      'Mandado de segurança coletivo (LXX): **partido político com representação no Congresso Nacional** e **organização sindical, entidade de classe ou associação** legalmente constituída e em funcionamento **há pelo menos um ano**. O prazo de um ano aparece muito em pegadinhas.',
      'Ação popular: “cidadão” é quem pode votar, e a cidadania se prova com o **título eleitoral** (Lei 4.717/1965, art. 1º, § 3º).',
      'Mandado de injunção: a decisão pode fixar **prazo razoável** para editar a norma e as **condições** para exercer o direito se a omissão continuar (Lei 13.300/2016, art. 8º).',
    ],
  },
  explicacoesAlternativas: [
    'Pense num pronto-socorro com especialistas. Problema de locomoção vai para o habeas corpus; dados pessoais, para o habeas data; falta de lei, para o mandado de injunção; prejuízo a bem de todos, para a ação popular. Se nenhum especialista serve e o direito está provado por documentos, entra o mandado de segurança.',
    'Faça três perguntas na ordem: (1) É liberdade de ir e vir? Se sim, HC. (2) São dados sobre mim? Se sim, HD. (3) Falta uma lei? Se sim, MI. Se o autor é um cidadão defendendo patrimônio público, moralidade, meio ambiente ou patrimônio histórico, é AP. Sobrou e há prova documental contra autoridade? MS.',
    'Repare em QUEM é protegido. HC, HD e MS (individual) protegem a própria pessoa. A ação popular protege a coletividade, por isso só o cidadão (eleitor) a propõe, e ele não precisa ter prejuízo pessoal.',
  ],
  exemplos: [
    '**HC preventivo:** alguém recebe a notícia de que será preso por uma ordem claramente ilegal. A Constituição fala em quem “se achar ameaçado de sofrer” coação: não é preciso esperar a prisão.',
    '**HD de retificação:** o cadastro de um órgão estadual registra uma dívida que a pessoa já quitou. Ela pede a correção, recebe uma negativa e pode impetrar habeas data com a prova da recusa.',
    '**MS:** uma empresa tem todas as certidões exigidas, mas a autoridade fiscal nega, sem base legal, um documento a que ela tem direito. Os papéis provam tudo: mandado de segurança, dentro de 120 dias.',
    '**AP:** a prefeitura contrata uma obra superfaturada. Um cidadão, com o título eleitoral em mãos, pede a anulação do contrato, sem pagar custas, se agir de boa-fé.',
  ],
  analogia: {
    situacao: 'A triagem de um pronto-socorro, que manda cada paciente ao especialista certo.',
    conceito: 'A escolha do remédio constitucional adequado.',
    correspondencias: [
      ['Paciente com um problema', 'Pessoa com um direito desrespeitado'],
      ['Perguntas da triagem', 'Perguntas: é locomoção? são dados pessoais? falta lei? é bem de todos?'],
      ['Especialistas (ortopedia, cardiologia…)', 'Remédios específicos: HC, HD, MI e AP'],
      ['Clínico geral, quando nenhum especialista serve', 'Mandado de segurança, que é residual'],
      ['Exames que comprovam o diagnóstico', 'Prova documental do direito líquido e certo'],
    ],
    limites: 'No hospital, um paciente pode passar por vários médicos. Na Justiça, cada remédio tem requisitos próprios e escolher o errado pode fazer o pedido não ser aceito. A comparação também falha na ação popular: ali ninguém está “doente” pessoalmente, porque o cidadão defende um bem de todos, sem precisar de prejuízo próprio.',
  },
  definicao: {
    titulo: 'Definições técnicas (CF, art. 5º)',
    itens: [
      'Habeas corpus: concedido sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder (LXVIII).',
      'Mandado de segurança: protege direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for autoridade pública ou agente de pessoa jurídica no exercício de atribuições do Poder Público (LXIX).',
      'Mandado de injunção: concedido sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, à soberania e à cidadania (LXXI).',
      'Habeas data: para conhecer informações relativas à pessoa do impetrante, constantes de registros ou bancos de dados de entidades governamentais ou de caráter público, e para retificar dados (LXXII).',
      'Ação popular: qualquer cidadão pode propor para anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural (LXXIII).',
    ],
  },
  exemploResolvido: {
    enunciado: 'Um contribuinte quer saber quais informações sobre ele constam no cadastro da Secretaria da Fazenda. Pediu há 20 dias e não teve resposta. Ele pensa em impetrar mandado de segurança. Está certo?',
    passos: [
      '**Dados.** O pedido é para conhecer informações sobre o próprio contribuinte. Elas estão num cadastro de entidade governamental, e há 20 dias sem resposta.',
      '**O que se quer.** O remédio constitucional adequado.',
      '**Regra e por que usar.** A ordem importa. Não é locomoção (descarta HC). São dados sobre a própria pessoa em registro público: o art. 5º, LXXII prevê o habeas data.',
      '**Aplicando.** Como existe um remédio específico, o mandado de segurança não cabe: ele protege direito “não amparado por habeas corpus ou habeas data” (LXIX). A demora de mais de 10 dias sem decisão atende à prova exigida pela Lei 9.507/1997 (art. 8º, parágrafo único, I).',
      '**Conferência.** Resposta: não está certo. O remédio é o habeas data, que ainda é gratuito (LXXVII).',
    ],
  },
  exercicioAcompanhado: 'aula-const02-q1',
  exercicioIndependente: 'aula-const02-q2',
  exercicioExtra: 'aula-const02-q3',
  errosFrequentes: [
    ['Usar mandado de segurança para dados pessoais.', 'Dados da própria pessoa em registro público: habeas data. O mandado de segurança é residual.'],
    ['Achar que habeas corpus protege qualquer liberdade.', 'Só a liberdade de locomoção (ir, vir e permanecer).'],
    ['Dizer que a ação popular é sempre gratuita.', 'O autor é isento de custas e sucumbência, salvo comprovada má-fé.'],
    ['Esquecer o “há pelo menos um ano” no mandado de segurança coletivo.', 'Vale para organização sindical, entidade de classe ou associação. Para partido, o requisito é ter representação no Congresso Nacional.'],
    ['Confundir mandado de injunção com ação contra ato ilegal.', 'O mandado de injunção ataca a FALTA de norma, não um ato praticado.'],
  ],
  explique: 'Com suas palavras: por que se diz que o mandado de segurança é “residual”? Dê um exemplo de caso em que ele NÃO cabe.',
  revisao: [
    ['Quais remédios a Constituição declara gratuitos?', 'Habeas corpus e habeas data (art. 5º, LXXVII).'],
    ['Quem pode impetrar mandado de segurança coletivo?', 'Partido político com representação no Congresso Nacional e organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano.'],
    ['Qual é o prazo para impetrar mandado de segurança?', '120 dias, contados da ciência do ato pelo interessado (Lei 12.016/2009, art. 23).'],
    ['Como se prova a cidadania para propor ação popular?', 'Com o título eleitoral ou documento que a ele corresponda (Lei 4.717/1965, art. 1º, § 3º).'],
    ['De volta à situação inicial: qual remédio cada pessoa usa?', 'A pessoa presa sem ordem usa habeas corpus. A que quer os próprios dados usa habeas data. A que precisa da lei que falta usa mandado de injunção. A do terreno vendido barato, se for cidadã, usa ação popular. A que teve a posse recusada, com documentos, usa mandado de segurança.'],
  ],
  referencias: FONTES,
};
