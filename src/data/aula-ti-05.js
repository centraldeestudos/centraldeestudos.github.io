// Aula completa — TI-05 Engenharia de software: métodos ágeis — Scrum (Guia do Scrum 2020).
// Estado editorial: "em_revisao" = conferida pelo autor contra a fonte; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'O Guia do Scrum — O Guia Definitivo para o Scrum: As Regras do Jogo (versão pt-BR 3.0)', autor: 'Ken Schwaber e Jeff Sutherland', url: 'https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-PortugueseBR-3.0.pdf', publicacao: 'novembro de 2020', consulta: CONSULTA, trechos: 'Pilares (transparência, inspeção, adaptação) e valores; Scrum Team (Developers, Product Owner, Scrum Master; normalmente 10 ou menos pessoas); eventos (Sprint de um mês ou menos; Sprint Planning até 8 h, Daily Scrum de 15 min, Sprint Review até 4 h e Retrospective até 3 h para Sprint de um mês; só o Product Owner cancela a Sprint); artefatos e compromissos (Meta do Produto, Meta da Sprint, Definição de Pronto).' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra a fonte em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TI-05', versao: 1,
};
const SKILL = 'ti-scrum';
const base = { skill: SKILL, disciplina: 'TI', topico: 'TI-05', versao: 1, autoria: AUTORIA };

export const QUESTOES_TI05 = [
  {
    ...base, id: 'aula-ti05-q1',
    enunciado: 'No meio de uma Sprint, uma mudança na legislação torna a Meta da Sprint obsoleta. Segundo o Guia do Scrum 2020, quem tem autoridade para cancelar a Sprint?',
    pistas: [
      'Pista 1: a Sprint só pode ser cancelada se a Meta da Sprint se tornar obsoleta, que é exatamente o caso.',
      'Pista 2: quem responde pelo valor do produto e pela ordem do Product Backlog?',
      'Pista 3: o Guia diz “apenas” uma pessoa tem essa autoridade.',
    ],
    simples: 'Só o Product Owner cancela a Sprint, e só quando a Meta da Sprint fica obsoleta.',
    alternativas: [
      { texto: 'O Scrum Master, porque é responsável por fazer os eventos acontecerem.', comentario: 'Incorreta. O Scrum Master garante que os eventos ocorram e sejam produtivos, mas não tem autoridade para cancelar a Sprint.' },
      { texto: 'Apenas o Product Owner.', correta: true, comentario: 'Correta. O Guia diz: “Uma Sprint pode ser cancelada se a Meta da Sprint se tornar obsoleta. Apenas o Product Owner tem autoridade para cancelar a Sprint.”' },
      { texto: 'Os Developers, por votação, já que o time é autogerenciável.', comentario: 'Incorreta. Autogerenciamento significa decidir quem faz o quê, quando e como. O cancelamento da Sprint é autoridade exclusiva do Product Owner.' },
      { texto: 'Os stakeholders, porque a mudança veio de fora do time.', comentario: 'Incorreta. Os stakeholders influenciam o Product Owner, mas não cancelam a Sprint.' },
      { texto: 'Ninguém: uma Sprint iniciada sempre vai até o fim.', comentario: 'Incorreta. O cancelamento é previsto, quando a Meta da Sprint se torna obsoleta.' },
    ],
  },
  {
    ...base, id: 'aula-ti05-q2',
    enunciado: 'Para uma Sprint de um mês, os timeboxes máximos definidos no Guia do Scrum 2020 para Sprint Planning, Daily Scrum, Sprint Review e Sprint Retrospective são, respectivamente:',
    pistas: [
      'Pista 1: a Daily Scrum tem duração fixa curta, igual para qualquer tamanho de Sprint.',
      'Pista 2: a Planning é o evento mais longo.',
      'Pista 3: Review e Retrospective vêm no fim: a Review é um pouco mais longa que a Retrospective.',
    ],
    simples: 'Sprint de 1 mês: Planning 8 h · Daily 15 min · Review 4 h · Retrospective 3 h.',
    alternativas: [
      { texto: '4 h, 15 min, 8 h e 3 h.', comentario: 'Incorreta. Inverteu Planning e Review: a Planning vai até 8 h; a Review, até 4 h.' },
      { texto: '8 h, 30 min, 4 h e 4 h.', comentario: 'Incorreta. A Daily Scrum tem 15 minutos, e a Retrospective vai até 3 h.' },
      { texto: '2 h, 15 min, 2 h e 1 h.', comentario: 'Incorreta. Esses valores não constam do Guia. Para uma Sprint de um mês, os máximos são 8 h, 15 min, 4 h e 3 h.' },
      { texto: '8 h, 15 min, 4 h e 3 h.', correta: true, comentario: 'Correta. O Guia define: Planning até oito horas; Daily de 15 minutos; Review até quatro horas; Retrospective até três horas, para uma Sprint de um mês. Em Sprints mais curtas, os eventos geralmente são mais curtos.' },
      { texto: '8 h, 15 min, 3 h e 4 h.', comentario: 'Incorreta. Inverteu Review (até 4 h) e Retrospective (até 3 h).' },
    ],
  },
  {
    ...base, id: 'aula-ti05-q3',
    enunciado: 'No Guia do Scrum 2020, cada artefato tem um compromisso associado. A associação correta é:',
    pistas: [
      'Pista 1: são três artefatos e três compromissos, um para cada.',
      'Pista 2: a Meta do Produto fica no Product Backlog; a Meta da Sprint é criada na Planning e entra no Sprint Backlog.',
      'Pista 3: o que transforma trabalho em Incremento é atender a uma descrição formal de qualidade.',
    ],
    simples: 'Product Backlog ↔ Meta do Produto; Sprint Backlog ↔ Meta da Sprint; Incremento ↔ Definição de Pronto.',
    alternativas: [
      { texto: 'Product Backlog — Meta do Produto; Sprint Backlog — Meta da Sprint; Incremento — Definição de Pronto.', correta: true, comentario: 'Correta. É a lista do próprio Guia: “Para o Product Backlog, é a Meta do Produto. Para o Sprint Backlog, é a Meta da Sprint. Para o incremento, é a Definição de Pronto.”' },
      { texto: 'Product Backlog — Definição de Pronto; Sprint Backlog — Meta do Produto; Incremento — Meta da Sprint.', comentario: 'Incorreta. Todas as associações estão trocadas.' },
      { texto: 'Product Backlog — Meta da Sprint; Sprint Backlog — Definição de Pronto; Incremento — Meta do Produto.', comentario: 'Incorreta. A Meta da Sprint pertence ao Sprint Backlog, e a Definição de Pronto ao Incremento.' },
      { texto: 'Os três artefatos compartilham um único compromisso: a Definição de Pronto.', comentario: 'Incorreta. São três compromissos distintos, um por artefato.' },
      { texto: 'Compromissos existem apenas para o Incremento; os backlogs não têm compromisso.', comentario: 'Incorreta. O Guia associa um compromisso a cada artefato, incluindo os dois backlogs.' },
    ],
  },
];

// ---------- Visual: Sprint montada pelo aluno + responsabilidades ----------
export const EVENTOS = [
  { id: 'plan', nome: 'Sprint Planning', timebox: 'até 8 h', resumo: 'Inicia a Sprint: o time todo define por que (Meta da Sprint), o que (itens) e como (plano). Resultado: Sprint Backlog.' },
  { id: 'daily', nome: 'Daily Scrum', timebox: '15 min', resumo: 'Todo dia, os Developers inspecionam o progresso rumo à Meta da Sprint e adaptam o plano.' },
  { id: 'review', nome: 'Sprint Review', timebox: 'até 4 h', resumo: 'Penúltimo evento: o time apresenta o resultado aos stakeholders e discute os próximos passos. É sessão de trabalho, não só apresentação.' },
  { id: 'retro', nome: 'Sprint Retrospective', timebox: 'até 3 h', resumo: 'Conclui a Sprint: o time planeja como melhorar qualidade e eficácia (pessoas, processos, ferramentas, Definição de Pronto).' },
];
export const ORDEM_EVENTOS = ['plan', 'daily', 'review', 'retro'];

export const PAPEIS = { po: 'Product Owner', sm: 'Scrum Master', dev: 'Developers' };
export const RESPONSABILIDADES = [
  { texto: 'Ordenar os itens do Product Backlog e maximizar o valor do produto.', certo: 'po', porque: 'O Product Owner gerencia o Product Backlog, inclusive a ordem dos itens.' },
  { texto: 'Criar o plano da Sprint (Sprint Backlog) e adaptá-lo a cada dia.', certo: 'dev', porque: 'Os Developers criam o Sprint Backlog e o adaptam diariamente rumo à Meta da Sprint.' },
  { texto: 'Provocar a remoção de impedimentos ao progresso do time.', certo: 'sm', porque: 'O Scrum Master serve ao time provocando a remoção de impedimentos.' },
  { texto: 'Desenvolver e comunicar a Meta do Produto.', certo: 'po', porque: 'Faz parte do gerenciamento do Product Backlog, responsabilidade do Product Owner.' },
  { texto: 'Dimensionar (estimar) os itens do Product Backlog.', certo: 'dev', porque: 'Os Developers que farão o trabalho são responsáveis pelo dimensionamento; o PO pode influenciar.' },
  { texto: 'Garantir que os eventos ocorram e fiquem dentro do timebox.', certo: 'sm', porque: 'É uma das formas como o Scrum Master serve ao Scrum Team.' },
  { texto: 'Aderir à Definição de Pronto para garantir a qualidade do Incremento.', certo: 'dev', porque: 'Os Developers introduzem qualidade aderindo à Definição de Pronto.' },
  { texto: 'Liderar e orientar a organização na adoção do Scrum.', certo: 'sm', porque: 'O Scrum Master também serve à organização.' },
];

export const AULA_TI05 = {
  id: 'ti-05-scrum',
  disciplina: 'TI',
  topico: 'TI-05',
  skill: SKILL,
  titulo: 'Scrum: papéis, eventos e artefatos',
  subtitulo: 'Quem faz o quê, quando e com qual entrega, segundo o Guia do Scrum 2020',
  duracaoMin: 16,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'sprint',
  desafioTitulo: 'Artefatos e compromissos',
  objetivo: 'Reconhecer as responsabilidades do Scrum Team, a ordem e os timeboxes dos eventos e a ligação entre cada artefato e o seu compromisso.',
  preRequisitos: [
    { titulo: 'Desenvolvimento iterativo e incremental', texto: 'Em vez de entregar tudo no fim de um projeto longo, o trabalho é dividido em ciclos curtos (iterações) e, a cada ciclo, uma parte utilizável do produto (incremento) fica pronta. O Scrum é um framework ágil que organiza esses ciclos. A versão oficial mais recente do Guia é a de 2020.' },
  ],
  situacao: 'A Secretaria vai desenvolver um aplicativo de consulta de débitos. A gerente quer saber: quem decide o que entra primeiro? De quanto em quanto tempo sai algo utilizável? E quem cuida para que as reuniões não virem perda de tempo? Ao fim da aula, você vai responder com os termos do Guia do Scrum.',
  camadas: {
    zero: [
      'O **Scrum** organiza o trabalho em ciclos de no máximo um mês, chamados **Sprints**. Em cada Sprint, o time entrega um **Incremento**: uma parte do produto que já funciona.',
      'O **Scrum Team** tem três responsabilidades: o **Product Owner** (decide o que gera mais valor e ordena a lista de trabalho), os **Developers** (fazem o trabalho) e o **Scrum Master** (ajuda todos a usar bem o Scrum). Normalmente são 10 pessoas ou menos, sem hierarquia interna.',
      'São **cinco eventos** (a Sprint e quatro reuniões dentro dela) e **três artefatos** (Product Backlog, Sprint Backlog e Incremento). Tudo se apoia em três pilares: **transparência, inspeção e adaptação**.',
    ],
    melhor: [
      '**Sprint:** duração fixa de um mês ou menos; a próxima começa logo após a anterior. Durante a Sprint, nada que ponha em risco a Meta da Sprint é feito e a qualidade não diminui. Só o **Product Owner** pode cancelá-la, se a Meta da Sprint ficar obsoleta.',
      '**Eventos na ordem:** **Sprint Planning** (inicia a Sprint) → **Daily Scrum** (todo dia, 15 min, dos Developers) → **Sprint Review** (penúltimo evento, com stakeholders) → **Sprint Retrospective** (conclui a Sprint). Timeboxes máximos para Sprint de um mês: 8 h, 15 min, 4 h e 3 h.',
      '**Artefatos e compromissos:** Product Backlog → **Meta do Produto**; Sprint Backlog (por que + o que + como) → **Meta da Sprint**; Incremento → **Definição de Pronto**.',
      '**Responsabilidades:** o PO ordena e torna claro o Product Backlog e é uma pessoa, não um comitê. Os Developers criam o Sprint Backlog, dimensionam os itens e seguem a Definição de Pronto. O Scrum Master é responsável pela eficácia do time: remove impedimentos e cuida dos eventos e dos timeboxes.',
    ],
    prova: [
      '**Pegadinhas comuns:** “o Scrum Master cancela a Sprint” (não: só o PO); “a Daily é para o time todo e dura 30 min” (não: é dos Developers e dura 15 min); “o PO é um comitê” (não: é uma pessoa).',
      '**Refinamento** do Product Backlog é atividade contínua, **não é um evento**. São cinco eventos: Sprint, Planning, Daily, Review e Retrospective.',
      '**Incremento** só existe quando atende à Definição de Pronto. Pode haver vários Incrementos numa Sprint, e um Incremento pode ser entregue antes da Review: a Review não é um marco para liberar valor.',
      '**Valores:** compromisso, foco, abertura, respeito e coragem. Vocabulário do Guia de 2020: “Developers” e “três responsabilidades específicas” (Developers, Product Owner e Scrum Master).',
    ],
  },
  explicacoesAlternativas: [
    'Pense na reforma de uma casa feita cômodo por cômodo. A dona da casa (Product Owner) decide a ordem: cozinha primeiro. A equipe de obra (Developers) planeja e executa a cada mês um cômodo pronto para uso (Incremento). Um coordenador (Scrum Master) cuida para que as reuniões sejam curtas, úteis, e tira os obstáculos do caminho.',
    'Lembre a Sprint como um “mês de trabalho com começo, meio e fim”: começa planejando (Planning), conversa 15 minutos por dia (Daily), mostra o resultado (Review) e conversa sobre como melhorar (Retrospective). Depois começa outra.',
    'Associe cada lista a uma pergunta: Product Backlog = “o que o produto precisa?” (rumo à Meta do Produto); Sprint Backlog = “o que faremos neste mês e como?” (rumo à Meta da Sprint); Incremento = “o que está pronto de verdade?” (pela Definição de Pronto).',
  ],
  exemplos: [
    '**Planning:** o time define a Meta da Sprint “permitir consultar débitos de IPVA pelo CPF” e escolhe os itens do Product Backlog que levam até ela.',
    '**Daily Scrum:** em 15 minutos, os Developers veem que a integração com o banco de dados está atrasada e reorganizam o plano do dia.',
    '**Review:** o time mostra a consulta funcionando aos stakeholders, que pedem também a consulta por placa; o PO ajusta o Product Backlog.',
    '**Retrospective:** o time decide automatizar os testes, porque muitos itens não estavam atendendo à Definição de Pronto.',
  ],
  analogia: {
    situacao: 'A reforma de uma casa feita cômodo por cômodo, com entregas mensais.',
    conceito: 'O Scrum Team, as Sprints e os Incrementos.',
    correspondencias: [
      ['Dona da casa decide a ordem dos cômodos', 'Product Owner ordena o Product Backlog'],
      ['Equipe de obra planeja e executa', 'Developers criam e cumprem o Sprint Backlog'],
      ['Coordenador que tira obstáculos e cuida das reuniões', 'Scrum Master'],
      ['Um cômodo pronto para usar a cada mês', 'Incremento que atende à Definição de Pronto'],
      ['Conversa no fim do mês sobre como trabalhar melhor', 'Sprint Retrospective'],
    ],
    limites: 'Numa obra, a dona da casa costuma mandar na equipe. No Scrum, o time é autogerenciável e decide como fazer o trabalho, e o Scrum Master não é chefe. Além disso, uma reforma tem um projeto fechado, enquanto o Product Backlog é emergente e muda à medida que se aprende.',
  },
  definicao: {
    titulo: 'Definições técnicas (Guia do Scrum 2020)',
    itens: [
      'Scrum Team: um Scrum Master, um Product Owner e Developers; multifuncional e autogerenciável; normalmente 10 ou menos pessoas.',
      'Sprint: evento de duração fixa de um mês ou menos; contém Sprint Planning, Daily Scrums, Sprint Review e Sprint Retrospective; só o Product Owner pode cancelá-la, se a Meta da Sprint se tornar obsoleta.',
      'Timeboxes para Sprint de um mês: Sprint Planning até 8 horas; Daily Scrum de 15 minutos; Sprint Review até 4 horas; Sprint Retrospective até 3 horas.',
      'Compromissos: Product Backlog — Meta do Produto; Sprint Backlog — Meta da Sprint; Incremento — Definição de Pronto.',
      'Definição de Pronto: descrição formal do estado do Incremento quando ele atende às medidas de qualidade exigidas para o produto.',
    ],
  },
  exemploResolvido: {
    enunciado: 'Na Sprint Review, um item do Product Backlog funciona, mas não passou nos testes exigidos pela Definição de Pronto. Ele pode ser apresentado como parte do Incremento? O que acontece com ele?',
    passos: [
      '**Dados.** O item funciona, mas não atende à Definição de Pronto (faltam testes).',
      '**O que se quer.** Saber se o item é Incremento e qual o destino dele.',
      '**Regra e por que usar.** O Guia diz que o trabalho só faz parte de um Incremento se atender à Definição de Pronto.',
      '**Aplicando.** Sem atender à Definição de Pronto, o item não pode ser liberado nem apresentado na Sprint Review.',
      '**Destino.** Ele volta ao Product Backlog para consideração futura.',
      '**Conferência.** Resposta: não é Incremento; volta ao Product Backlog. Isso protege a transparência sobre o que está realmente pronto.',
    ],
  },
  exercicioAcompanhado: 'aula-ti05-q1',
  exercicioIndependente: 'aula-ti05-q2',
  exercicioExtra: 'aula-ti05-q3',
  errosFrequentes: [
    ['Dizer que o Scrum Master cancela a Sprint.', 'Apenas o Product Owner, e só se a Meta da Sprint ficar obsoleta.'],
    ['Achar que a Daily dura 30 minutos e é do time todo.', 'São 15 minutos, um evento dos Developers.'],
    ['Contar o refinamento como evento.', 'Refinamento é atividade contínua; os eventos são cinco.'],
    ['Inverter Review e Retrospective.', 'Review (penúltimo, até 4 h) mostra o produto; Retrospective (último, até 3 h) melhora o processo.'],
    ['Tratar o Product Owner como um comitê.', 'O PO é uma pessoa, que pode representar muitos stakeholders.'],
  ],
  explique: 'Com suas palavras: qual é a diferença entre a Sprint Review e a Sprint Retrospective? Use um exemplo de um trabalho em grupo que você já fez.',
  revisao: [
    ['Quem compõe o Scrum Team?', 'Um Product Owner, um Scrum Master e Developers.'],
    ['Qual a duração máxima de uma Sprint?', 'Um mês.'],
    ['Qual o timebox da Daily Scrum?', '15 minutos.'],
    ['Qual compromisso pertence ao Incremento?', 'A Definição de Pronto.'],
    ['De volta à situação inicial: quem decide o que entra primeiro, de quanto em quanto tempo sai algo utilizável e quem cuida das reuniões?', 'O Product Owner ordena o Product Backlog; a cada Sprint (no máximo um mês) sai pelo menos um Incremento; o Scrum Master garante que os eventos ocorram, sejam produtivos e respeitem o timebox.'],
  ],
  referencias: FONTES,
};
