// Aula completa — TI-03 Governança de TI: COBIT 2019 (governança × gestão e os cinco domínios).
// Estado editorial: "em_revisao" = conferida pelo autor contra as fontes; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'A New COBIT Is in Town and I Really Like How It Looks', autor: 'Mark Thomas — ISACA Industry News', url: 'https://www.isaca.org/resources/news-and-trends/industry-news/2018/a-new-cobit-is-in-town-and-i-really-like-how-it-looks', publicacao: '10/12/2018', consulta: CONSULTA, trechos: 'Novidades em relação ao COBIT 5 (processos de 37 para 40; “componentes” substituem os habilitadores); os 7 componentes; cada objetivo se relaciona a um processo; COBIT não organiza processos de negócio; figura 2 (os 40 objetivos, reproduzida de ISACA, COBIT 2019 Framework: Introduction and Methodology).' },
  { titulo: 'Employing COBIT 2019 for Enterprise Governance Strategy', autor: 'Christopher Anoruo — ISACA Industry News', url: 'https://www.isaca.org/resources/news-and-trends/industry-news/2019/employing-cobit-2019-for-enterprise-governance-strategy', publicacao: '28/10/2019', consulta: CONSULTA, trechos: 'Cinco domínios e suas finalidades; EDM como domínio de governança (avaliar opções, dirigir a alta gestão, monitorar); governança decide quem toma as decisões e a gestão dirige e implementa; 13 objetivos corporativos e 13 de alinhamento na cascata de metas.' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra as fontes em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TI-03', versao: 1,
};
const SKILL = 'ti-cobit';
const base = { skill: SKILL, disciplina: 'TI', topico: 'TI-03', versao: 1, autoria: AUTORIA };

export const QUESTOES_TI03 = [
  {
    ...base, id: 'aula-ti03-q1',
    enunciado: 'No COBIT 2019, os objetivos de GOVERNANÇA estão reunidos no domínio',
    pistas: [
      'Pista 1: dos cinco domínios, só um é de governança; os outros quatro são de gestão.',
      'Pista 2: governança é tarefa do órgão de governança (conselho), não da operação.',
      'Pista 3: os três verbos desse domínio são as tarefas do conselho: avaliar, dirigir e monitorar.',
    ],
    simples: 'Governança = EDM (Avaliar, Dirigir, Monitorar). Os outros quatro são gestão.',
    alternativas: [
      { texto: 'APO (Alinhar, Planejar e Organizar), porque trata da estratégia de TI.', comentario: 'Incorreta. APO trata de estratégia e organização, mas é domínio de GESTÃO. Quem planeja a estratégia é a gestão; a governança avalia, dirige e monitora.' },
      { texto: 'MEA (Monitorar, Avaliar e Medir), porque avaliar e monitorar são tarefas de governança.', comentario: 'Incorreta. É a pegadinha clássica: os verbos parecem de governança, mas MEA é domínio de GESTÃO. Ele monitora o desempenho e a conformidade da TI em relação a metas e controles internos e a requisitos externos.' },
      { texto: 'DSS (Entregar, Servir e Suportar), porque garante o funcionamento dos serviços.', comentario: 'Incorreta. DSS é gestão operacional: entrega e suporte dos serviços de I&T, incluindo segurança.' },
      { texto: 'EDM (Avaliar, Dirigir e Monitorar), no qual o órgão de governança avalia opções estratégicas, dirige a alta gestão e monitora o alcance da estratégia.', correta: true, comentario: 'Correta. Os objetivos de governança estão no domínio EDM. Os de gestão estão em APO, BAI, DSS e MEA (ISACA).' },
      { texto: 'BAI (Construir, Adquirir e Implementar), porque decide quais soluções serão adquiridas.', comentario: 'Incorreta. BAI é gestão: define, adquire e implementa soluções e as integra aos processos de negócio.' },
    ],
  },
  {
    ...base, id: 'aula-ti03-q2',
    enunciado: 'Na Secretaria, a equipe de suporte registra chamados de usuários, trata incidentes e atende requisições de serviço. No COBIT 2019, essa atividade corresponde a um objetivo do domínio',
    pistas: [
      'Pista 1: é atividade do dia a dia, com o serviço já em produção.',
      'Pista 2: não é construir nem implantar nada novo; é ENTREGAR e SUPORTAR.',
      'Pista 3: o objetivo é “Managed Service Requests and Incidents”, de número 02 no domínio de entrega e suporte.',
    ],
    simples: 'Serviço já funcionando, atendendo e consertando = DSS.',
    alternativas: [
      { texto: 'DSS (Entregar, Servir e Suportar), no objetivo de requisições de serviço e incidentes gerenciados (DSS02).', correta: true, comentario: 'Correta. DSS trata da entrega operacional e do suporte dos serviços de I&T. DSS02 é “Managed Service Requests and Incidents”.' },
      { texto: 'BAI (Construir, Adquirir e Implementar), porque o suporte implementa soluções para os usuários.', comentario: 'Incorreta. BAI cuida de definir, adquirir e implementar soluções (projetos, mudanças, configuração). Atender incidentes de serviços em operação é DSS.' },
      { texto: 'APO (Alinhar, Planejar e Organizar), porque o suporte precisa de acordos de nível de serviço.', comentario: 'Incorreta. Os acordos de serviço são planejados em APO (APO09), mas atender chamados e incidentes é execução operacional, em DSS.' },
      { texto: 'MEA (Monitorar, Avaliar e Medir), porque os chamados são acompanhados por indicadores.', comentario: 'Incorreta. MEA monitora o desempenho e a conformidade da TI como um todo; não é o domínio que trata os incidentes.' },
      { texto: 'EDM (Avaliar, Dirigir e Monitorar), porque a qualidade do suporte interessa à alta direção.', comentario: 'Incorreta. EDM é governança: avalia, dirige e monitora em nível estratégico. O atendimento de chamados é gestão operacional.' },
    ],
  },
  {
    ...base, id: 'aula-ti03-q3',
    enunciado: 'Sobre o COBIT 2019, assinale a alternativa correta.',
    pistas: [
      'Pista 1: o COBIT 5 tinha 37 processos; o COBIT 2019 tem 40 objetivos.',
      'Pista 2: o nome “habilitadores” do COBIT 5 mudou no COBIT 2019.',
      'Pista 3: cada objetivo de governança ou de gestão se relaciona sempre a UM processo.',
    ],
    simples: 'COBIT 2019: 40 objetivos, 5 domínios (1 de governança e 4 de gestão), 7 componentes (os antigos habilitadores).',
    alternativas: [
      { texto: 'Mantém os 37 processos do COBIT 5, apenas com nomes atualizados.', comentario: 'Incorreta. Os processos passaram de 37 para 40 objetivos de governança e de gestão.' },
      { texto: 'O domínio MEA reúne os objetivos de governança, ao lado do EDM.', comentario: 'Incorreta. Só o EDM é de governança. MEA é um dos quatro domínios de gestão.' },
      { texto: 'Os antigos habilitadores do COBIT 5 passaram a se chamar componentes, como processos, estruturas organizacionais, informação, pessoas, cultura, políticas e serviços.', correta: true, comentario: 'Correta. O termo “componentes de governança” substitui os habilitadores. São 7: processos; estruturas organizacionais; fluxos e itens de informação; pessoas, habilidades e competências; cultura, ética e comportamento; políticas e procedimentos; serviços, infraestrutura e aplicações (ISACA).' },
      { texto: 'Cada objetivo de gestão se relaciona a vários processos, por isso há mais processos do que objetivos.', comentario: 'Incorreta. Cada objetivo se relaciona sempre a um processo; o Core Model tem 40 objetivos e 40 processos.' },
      { texto: 'É um framework para organizar todos os processos de negócio da empresa.', comentario: 'Incorreta. O COBIT não organiza processos de negócio nem governa todas as tecnologias específicas; ele foca nos componentes de I&T para governar e gerir a informação.' },
    ],
  },
];

// Visual: mapa dos domínios + classificação de atividades.
export const DOMINIOS = {
  EDM: { nome: 'Avaliar, Dirigir e Monitorar', en: 'Evaluate, Direct and Monitor', tipo: 'governanca', cor: '#084880', desc: 'Governança. O órgão de governança avalia opções estratégicas, dirige a alta gestão e monitora o alcance da estratégia.', ex: ['EDM01 — estrutura de governança definida e mantida', 'EDM02 — entrega de benefícios garantida', 'EDM05 — engajamento das partes interessadas garantido'] },
  APO: { nome: 'Alinhar, Planejar e Organizar', en: 'Align, Plan and Organize', tipo: 'gestao', cor: '#5b21b6', desc: 'Gestão. Organização geral, estratégia e atividades de apoio da I&T.', ex: ['APO02 — estratégia', 'APO06 — orçamento e custos', 'APO10 — fornecedores', 'APO12 — risco', 'APO13 — segurança', 'APO14 — dados'] },
  BAI: { nome: 'Construir, Adquirir e Implementar', en: 'Build, Acquire and Implement', tipo: 'gestao', cor: '#0f766e', desc: 'Gestão. Definição, aquisição e implementação de soluções de I&T e sua integração aos processos de negócio.', ex: ['BAI02 — definição de requisitos', 'BAI06 — mudanças de TI', 'BAI10 — configuração', 'BAI11 — projetos'] },
  DSS: { nome: 'Entregar, Servir e Suportar', en: 'Deliver, Service and Support', tipo: 'gestao', cor: '#9a3412', desc: 'Gestão. Entrega operacional e suporte dos serviços de I&T, incluindo segurança.', ex: ['DSS01 — operações', 'DSS02 — requisições de serviço e incidentes', 'DSS03 — problemas', 'DSS04 — continuidade', 'DSS05 — serviços de segurança'] },
  MEA: { nome: 'Monitorar, Avaliar e Medir', en: 'Monitor, Evaluate and Assess', tipo: 'gestao', cor: '#854d0e', desc: 'Gestão. Monitoramento do desempenho e da conformidade da I&T com metas e controles internos e com requisitos externos.', ex: ['MEA01 — monitoramento de desempenho e conformidade', 'MEA02 — sistema de controle interno', 'MEA03 — conformidade com requisitos externos', 'MEA04 — asseguração (assurance)'] },
};

export const ATIVIDADES = [
  { texto: 'O conselho avalia as opções estratégicas de TI e orienta a diretoria sobre qual seguir.', certo: 'EDM', obj: 'Governança (EDM)', porque: 'Avaliar, dirigir e monitorar em nível estratégico é tarefa do órgão de governança.' },
  { texto: 'A diretoria de TI define a estratégia de TI e o orçamento do próximo ano.', certo: 'APO', obj: 'APO02 / APO06', porque: 'Planejar a estratégia e gerir orçamento e custos é gestão, no domínio de alinhar, planejar e organizar.' },
  { texto: 'A equipe gerencia os contratos e o desempenho dos fornecedores de TI.', certo: 'APO', obj: 'APO10 — Managed Vendors', porque: 'Fornecedores são geridos no domínio APO.' },
  { texto: 'Um novo sistema passa por mudança controlada antes de entrar em produção.', certo: 'BAI', obj: 'BAI06 — Managed IT Changes', porque: 'Mudanças de TI e sua implantação são do domínio de construir, adquirir e implementar.' },
  { texto: 'O escritório de projetos acompanha cronograma e escopo do projeto do novo portal.', certo: 'BAI', obj: 'BAI11 — Managed Projects', porque: 'Projetos são geridos em BAI.' },
  { texto: 'O suporte atende chamados de usuários e restabelece serviços que pararam.', certo: 'DSS', obj: 'DSS02 — Managed Service Requests and Incidents', porque: 'Requisições e incidentes de serviços em operação são DSS.' },
  { texto: 'A equipe testa o plano de continuidade para manter o sistema de arrecadação funcionando após um desastre.', certo: 'DSS', obj: 'DSS04 — Managed Continuity', porque: 'Continuidade dos serviços é entrega e suporte (DSS).' },
  { texto: 'A área de controle verifica se a TI cumpre leis e normas externas, como a de proteção de dados.', certo: 'MEA', obj: 'MEA03 — Managed Compliance With External Requirements', porque: 'Conformidade com requisitos externos é monitorada em MEA.' },
];

export const AULA_TI03 = {
  id: 'ti-03-cobit',
  disciplina: 'TI',
  topico: 'TI-03',
  skill: SKILL,
  titulo: 'COBIT 2019: governança × gestão e os cinco domínios',
  subtitulo: 'Quem decide, quem executa e onde cada atividade de TI se encaixa',
  duracaoMin: 16,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'cobit',
  desafioTitulo: 'O que mudou do COBIT 5 para o 2019',
  objetivo: 'Distinguir governança de gestão, reconhecer os cinco domínios do COBIT 2019 e classificar atividades de TI no domínio correto.',
  preRequisitos: [
    { titulo: 'Por que a TI precisa de governança', texto: 'Numa organização, a TI consome dinheiro, cria riscos e sustenta serviços essenciais (como a arrecadação). Governança de TI é garantir que a TI gere valor, com risco e recursos sob controle. O COBIT, da ISACA, é um modelo de referência para isso. O edital cita o “COBIT 19”, ou seja, a versão 2019.' },
  ],
  situacao: 'Na Secretaria, três reuniões acontecem na mesma semana: o conselho decide se vale investir num novo sistema de fiscalização; a diretoria de TI monta o plano e o orçamento; e a equipe de suporte resolve uma queda no portal do contribuinte. As três são “governança de TI”? Ao fim da aula, você vai saber separar o que é governança e o que é gestão e onde cada uma entra no COBIT.',
  camadas: {
    zero: [
      '**Governança** é quem decide os rumos e cobra resultados. **Gestão** é quem planeja e executa o dia a dia para chegar lá. Uma empresa precisa das duas, mas elas não são a mesma coisa.',
      'O **COBIT 2019** organiza a governança e a gestão de **informação e tecnologia (I&T)** em **40 objetivos**, agrupados em **5 domínios**. Só **um** domínio é de governança; os outros **quatro** são de gestão.',
      'Os nomes dos domínios são verbos que dizem o que se faz: **EDM** (avaliar, dirigir, monitorar), **APO** (alinhar, planejar, organizar), **BAI** (construir, adquirir, implementar), **DSS** (entregar, servir, suportar) e **MEA** (monitorar, avaliar, medir). As siglas vêm do inglês; os nomes em português são traduções e podem variar um pouco entre materiais.',
    ],
    melhor: [
      '**EDM — governança:** o órgão de governança avalia opções estratégicas, dirige a alta gestão e monitora o alcance da estratégia. Ali ficam a cascata de metas e as necessidades das partes interessadas.',
      '**APO — gestão:** organização geral, estratégia e apoio da I&T. Exemplos: estratégia (APO02), orçamento (APO06), fornecedores (APO10), risco (APO12), segurança (APO13), dados (APO14).',
      '**BAI — gestão:** definir, adquirir e implementar soluções e integrá-las aos processos de negócio. Exemplos: requisitos (BAI02), mudanças (BAI06), configuração (BAI10), projetos (BAI11).',
      '**DSS — gestão:** entrega operacional e suporte dos serviços, incluindo segurança. Exemplos: operações (DSS01), incidentes e requisições (DSS02), problemas (DSS03), continuidade (DSS04), serviços de segurança (DSS05).',
      '**MEA — gestão:** monitorar o desempenho e a conformidade da TI com metas, controles internos e requisitos externos. Exemplos: MEA01 a MEA04 (desempenho, controle interno, conformidade externa, asseguração).',
    ],
    prova: [
      '**Pegadinha número 1:** MEA tem “monitorar” e “avaliar” no nome, mas é **gestão**. Governança é só o **EDM**.',
      '**Números:** 40 objetivos (o COBIT 5 tinha 37 processos); 5 domínios (1 de governança e 4 de gestão); 7 componentes; cada objetivo se relaciona sempre a **um** processo.',
      '**Componentes** (no COBIT 5, “habilitadores”): processos; estruturas organizacionais; fluxos e itens de informação; pessoas, habilidades e competências; cultura, ética e comportamento; políticas e procedimentos; serviços, infraestrutura e aplicações.',
      '**Cascata de metas:** traduz objetivos corporativos (13) em objetivos de alinhamento (13) e ajuda a priorizar os objetivos de governança e gestão. O COBIT não organiza processos de negócio da empresa: ele foca na I&T.',
    ],
  },
  explicacoesAlternativas: [
    'Pense num condomínio. A assembleia e o conselho (governança) decidem se vão reformar a piscina e cobram o síndico. O síndico e a administradora (gestão) planejam, contratam, acompanham a obra e mantêm tudo funcionando. Fiscalizar as contas no dia a dia também é tarefa da gestão; a assembleia só avalia e decide.',
    'Use o ciclo de vida de uma solução: primeiro se planeja (APO), depois se constrói ou compra e se implanta (BAI), depois se opera e dá suporte (DSS), e o tempo todo se mede o desempenho e a conformidade (MEA). Por cima de tudo, a governança (EDM) avalia, dirige e monitora.',
    'Pergunte “quem faz?”. Se é o conselho ou a alta direção decidindo rumos, é EDM. Se é a equipe de TI fazendo acontecer (planejando, implantando, operando, medindo), é um dos quatro domínios de gestão.',
  ],
  exemplos: [
    '**EDM:** o conselho decide que a prioridade do ano é reduzir o risco de vazamento de dados e passa a acompanhar um indicador trimestral.',
    '**APO:** a diretoria de TI elabora o plano estratégico de TI e negocia o orçamento.',
    '**BAI:** a equipe levanta requisitos, contrata e implanta o novo sistema de fiscalização, com gestão de mudanças.',
    '**DSS e MEA:** o suporte resolve incidentes (DSS02); a área de controle mede se os acordos de serviço e as normas externas estão sendo cumpridos (MEA01, MEA03).',
  ],
  analogia: {
    situacao: 'Um condomínio, com assembleia, síndico e equipe de manutenção.',
    conceito: 'Governança (EDM) e gestão (APO, BAI, DSS, MEA) no COBIT 2019.',
    correspondencias: [
      ['Assembleia e conselho decidem e cobram', 'EDM: avaliar, dirigir e monitorar'],
      ['Síndico planeja o ano e o orçamento', 'APO: alinhar, planejar e organizar'],
      ['Contratar e executar uma reforma', 'BAI: construir, adquirir e implementar'],
      ['Portaria e manutenção do dia a dia', 'DSS: entregar, servir e suportar'],
      ['Conferir contas, metas e regras da prefeitura', 'MEA: monitorar, avaliar e medir'],
    ],
    limites: 'No condomínio, às vezes o mesmo morador é conselheiro e ajuda na obra. No COBIT, os papéis são separados de propósito. Além disso, o COBIT tem 40 objetivos detalhados, 7 componentes e uma cascata de metas que nenhum condomínio formaliza. E a assembleia não usa “MEA”: lembre que monitorar o desempenho do dia a dia é gestão.',
  },
  definicao: {
    titulo: 'Definições técnicas (ISACA)',
    itens: [
      'Os objetivos de governança e de gestão do COBIT 2019 são agrupados em 5 domínios, cujos nomes têm verbos que expressam o propósito: EDM, APO, BAI, DSS e MEA.',
      'Objetivos de governança: domínio EDM, no qual o órgão de governança avalia opções estratégicas, dirige a alta gestão e monitora o alcance da estratégia.',
      'Objetivos de gestão: APO (organização, estratégia e apoio), BAI (definição, aquisição e implementação de soluções), DSS (entrega operacional e suporte, incluindo segurança) e MEA (monitoramento de desempenho e conformidade).',
      'Componentes: fatores que, individual e coletivamente, contribuem para o bom funcionamento do sistema de governança de I&T. Cada objetivo se relaciona a um processo e aos componentes relacionados.',
    ],
  },
  exemploResolvido: {
    enunciado: 'Classifique no COBIT 2019: “Depois de um ataque, a Secretaria revisa o plano de continuidade, a equipe de TI implanta uma correção no sistema e o comitê de auditoria verifica se a TI cumpre a lei de proteção de dados.”',
    passos: [
      '**Dados.** Três atividades: revisar e testar a continuidade, implantar uma correção e verificar a conformidade legal.',
      '**O que se quer.** O domínio de cada uma.',
      '**Regra e por que usar.** Pergunte quem faz e em que fase do ciclo de vida: planejar (APO), implantar (BAI), operar (DSS), medir (MEA) ou decidir rumos (EDM).',
      '**Continuidade:** manter os serviços funcionando é entrega e suporte, **DSS04**.',
      '**Correção implantada:** é uma mudança de TI, **BAI06**. **Conformidade com a lei:** é **MEA03** (requisitos externos).',
      '**Conferência.** Nenhuma das três é decisão estratégica do órgão de governança, então nenhuma é EDM. As três são gestão.',
    ],
  },
  exercicioAcompanhado: 'aula-ti03-q1',
  exercicioIndependente: 'aula-ti03-q2',
  exercicioExtra: 'aula-ti03-q3',
  errosFrequentes: [
    ['Dizer que MEA é governança.', 'Só o EDM é governança. MEA é gestão, mesmo com “monitorar” e “avaliar” no nome.'],
    ['Colocar incidentes em BAI.', 'BAI é implantar o que é novo; atender incidentes de serviços em operação é DSS02.'],
    ['Afirmar que o COBIT 2019 tem 37 processos.', 'Eram 37 no COBIT 5; agora são 40 objetivos.'],
    ['Chamar componentes de habilitadores no COBIT 2019.', '“Habilitadores” é o termo do COBIT 5; no 2019, são componentes de governança.'],
    ['Achar que o COBIT organiza os processos de negócio.', 'Ele foca na governança e na gestão de I&T.'],
  ],
  explique: 'Com suas palavras: qual é a diferença entre governança e gestão? Dê um exemplo de cada uma numa organização que você conhece (escola, empresa, condomínio).',
  revisao: [
    ['Qual é o único domínio de governança do COBIT 2019?', 'EDM: Avaliar, Dirigir e Monitorar.'],
    ['Quantos objetivos tem o COBIT 2019 e em quantos domínios?', '40 objetivos, em 5 domínios (1 de governança e 4 de gestão).'],
    ['Gestão de mudanças de TI fica em qual domínio?', 'BAI (BAI06 — Managed IT Changes).'],
    ['Como se chamam no COBIT 2019 os antigos habilitadores?', 'Componentes de governança (7 tipos).'],
    ['De volta à situação inicial: qual das três reuniões é governança?', 'Só a do conselho decidindo o investimento (EDM). O plano e o orçamento são APO; resolver a queda do portal é DSS.'],
  ],
  referencias: FONTES,
};
