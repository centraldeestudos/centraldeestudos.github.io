// Matriz histórica — Edital SAEB nº 001/2022 (FGV), Agente de Tributos Estaduais — TI.
// Fonte de transcrição: SEFAZ-BA-TI-Conteudo-e-Projeto.md v1.0, que reorganiza o Anexo I.
// Os identificadores de tópico (TI-01, GEST-06...) são editoriais, não números oficiais do edital.

export const EDITAL = {
  id: 'saeb-001-2022-ti',
  status: 'historico_2022', // historico_2022 | atual_conferida | aguardando_conferencia | substituido
  titulo: 'Edital SAEB nº 001/2022 — Agente de Tributos Estaduais — Tecnologia da Informação',
  publicacao: '2022-02-25',
  consolidacao: '2022-05-18',
  banca: 'FGV',
  fontes: [
    { titulo: 'Edital consolidado de 2022 (PDF)', url: 'https://conhecimento.fgv.br/sites/default/files/concursos/edital_retificado_22-05-18.pdf', local: 'Pesos: cap. 10; programa: Anexo I, p. 29–30 (gerais) e 32–33 (TI)' },
    { titulo: 'Página oficial FGV do concurso', url: 'https://conhecimento.fgv.br/concursos/saebba22' },
  ],
  verificacao: {
    consultaEm: '2026-11-30',
    resultado: 'Nenhum novo edital de abertura localizado. Notícias de 27–30/11/2026 informam a contratação da Cesgranrio; o edital é o próximo passo. Contratação de banca não é edital.',
    fontes: [
      { titulo: 'Sindsefaz — contratação da banca (30/11/2026)', url: 'https://www.sindsefaz.org.br/destaque/concurso-da-sefaz-avanca-com-a-contratacao-da-banca-organizadora/' },
      { titulo: 'SEFAZ-BA', url: 'https://www.sefaz.ba.gov.br/' },
      { titulo: 'Diário Oficial da Bahia', url: 'https://dool.egba.ba.gov.br/' },
      { titulo: 'Cesgranrio', url: 'https://www.cesgranrio.org.br/' },
    ],
  },
  discursiva: { questoes: 1, maxPontos: 25, descricao: 'Uma questão sobre o conteúdo específico da área (critérios próprios do edital).' },
  alternativasPorQuestao: 5,
};

export const DISCIPLINAS = [
  { id: 'TI', nome: 'Informática', grupo: 'Específicos', questoes: 20, peso: 3, topicos: [
    ['TI-01', 'Gerência de projetos', 'Conceitos; processos do PMBOK, 6ª edição; planejamento e controle de métricas de projeto; planejamento e avaliação de iterações.'],
    ['TI-02', 'Gestão de processos de negócio', 'Modelagem de processos; BPMN; técnicas de análise de processo.'],
    ['TI-03', 'Governança de TI', 'Fundamentos de ITIL v4, COBIT 19, MPS.BR e CMMI versão 2.0.'],
    ['TI-04', 'Testes e qualidade de software', 'Conceitos de testes e avaliação de qualidade; documentos de teste.'],
    ['TI-05', 'Engenharia de software', 'Ciclo de vida; processos de desenvolvimento; metodologias ágeis; análise de pontos de função.'],
    ['TI-06', 'Banco de dados', 'Conceitos; desenvolvimento em bancos de dados relacionais; modelagem de dados relacional.'],
    ['TI-07', 'Programação', 'Lógica de programação; orientação a objetos; programação para web; conceitos de linguagens; paradigmas de programação.'],
    ['TI-08', 'Arquitetura de software', 'Conceitos; gerenciamento eletrônico de documentos; SOA; portais corporativos e colaborativos; web services.'],
    ['TI-09', 'Segurança da informação', 'Malwares; crimes digitais; métodos de proteção e prevenção; tecnologias relacionadas; plano de continuidade de negócio; backup e recuperação de dados.'],
    ['TI-10', 'Sistemas operacionais', 'Administração de servidores Windows Server e Linux (referência: Red Hat Enterprise Linux); virtualização; Active Directory.'],
    ['TI-11', 'Redes', 'Conceitos e arquiteturas; acesso remoto; redes sem fio; noções de administração de redes e mobilidade.'],
    ['TI-12', 'Business Intelligence', 'Modelagem multidimensional; Data Warehouse; ETL; OLAP; Data Mart; Data Mining; Big Data.'],
  ], notas: [
    'Versões históricas expressas: PMBOK 6, ITIL v4, COBIT 19 e CMMI 2.0. Não substituídas pela edição mais recente.',
    'SQL não aparece expressamente no trecho de TI; é ensinado como desdobramento de “desenvolvimento em bancos de dados relacionais” (TI-06).',
    'O edital não fixa linguagem de programação ou plataforma.',
  ] },
  { id: 'GEST', nome: 'Gestão Organizacional', grupo: 'Específicos', questoes: 8, peso: 3, topicos: [
    ['GEST-01', 'Estrutura', 'Tipos de estrutura organizacional; critérios de departamentalização; organização como sistema social.'],
    ['GEST-02', 'Comportamento e mudança', 'Cultura e clima; motivação; liderança; gestão de conflitos; processo de mudança organizacional.'],
    ['GEST-03', 'Pessoas e equipes', 'Descentralização; delegação; indivíduo e grupo nas organizações; trabalho em equipe.'],
    ['GEST-04', 'Processos e resultados', 'Mapeamento e gestão de processos de trabalho; eficiência, eficácia e efetividade.'],
    ['GEST-05', 'Qualidade e ambiente', 'Gestão da qualidade; excelência na Administração Pública; ênfase no cliente; impacto do ambiente nas organizações.'],
    ['GEST-06', 'Licitações federais (referências históricas)', 'Lei nº 8.666/1993; Lei nº 10.520/2002 (pregão); Lei nº 14.133/2021, com as alterações pertinentes ao marco do edital.', 'atualizado'],
    ['GEST-07', 'Licitações estaduais (referências históricas)', 'Leis baianas nº 9.433/2005 e nº 12.949/2014, e respectivas alterações.', 'normativo'],
    ['GEST-08', 'Gestão e contratação de TI na Bahia', 'Decreto estadual nº 15.404/2014 (revogado; hoje, Decreto nº 24.634/2026); Resoluções CONQUALI nº 001/2018 e nº 002/2018.', 'normativo'],
  ], notas: [
    'O PDF escreve “Lei nº 14.133/20”; a identificação correta é Lei nº 14.133/2021 (texto oficial no Planalto). Divergência registrada.',
    'Lista descreve a cobrança histórica; não afirma vigência atual. Conferir revogações e transições antes de publicar aulas para o novo certame.',
  ] },
  { id: 'RLM', nome: 'Raciocínio Lógico-Matemático', grupo: 'Específicos', questoes: 7, peso: 3, topicos: [
    ['RLM-01', 'Lógica', 'Proposições; conectivos; equivalências lógicas; quantificadores; predicados.'],
    ['RLM-02', 'Conjuntos', 'Operações e diagramas.'],
    ['RLM-03', 'Números', 'Inteiros, racionais e reais; operações; porcentagem.'],
    ['RLM-04', 'Proporções e medidas', 'Proporcionalidade direta e inversa; comprimento, área, volume, massa e tempo.'],
    ['RLM-05', 'Relações e deduções', 'Relações arbitrárias entre pessoas, lugares, objetos ou eventos fictícios; dedução de novas informações; avaliação das condições usadas.'],
    ['RLM-06', 'Análise lógica de situações', 'Raciocínio verbal, matemático e sequencial; padrões; orientação espacial e temporal; formação de conceitos; discriminação de elementos.'],
    ['RLM-07', 'Dados e problemas', 'Compreensão de gráficos e tabelas; problemas de lógica e raciocínio.'],
    ['RLM-08', 'Contagem e probabilidade', 'Problemas de contagem e noções de probabilidade.'],
    ['RLM-09', 'Geometria básica', 'Ângulos, triângulos, polígonos, distâncias, proporcionalidade, perímetro e área.'],
    ['RLM-10', 'Estatística básica', 'Média, moda, mediana e desvio padrão.'],
  ], notas: [] },
  { id: 'PORT', nome: 'Língua Portuguesa', grupo: 'Gerais', questoes: 7, peso: 2, topicos: [
    ['PORT-01', 'Texto e sentido', 'Construção do texto; gêneros literários e não literários, narrativos, descritivos e argumentativos; interpretação; organização interna.'],
    ['PORT-02', 'Semântica', 'Sentido e emprego dos vocábulos; campos semânticos; emprego de tempos e modos verbais.'],
    ['PORT-03', 'Morfologia', 'Classes gramaticais; formação de palavras; flexão de nomes e verbos.'],
    ['PORT-04', 'Sintaxe', 'Frase, oração e período; termos da oração; coordenação e subordinação; concordância; transitividade e regência; colocação pronominal; coesão textual.'],
    ['PORT-05', 'Convenções da escrita', 'Ortografia; acentuação; crase; pontuação.'],
    ['PORT-06', 'Reescrita e variação', 'Substituição, deslocamento, paralelismo; variação linguística; norma culta.'],
  ], notas: ['O programa exige abordagem textual: regras estudadas na construção de sentido, com interpretação e reescrita.'] },
  { id: 'CONST', nome: 'Direito Constitucional', grupo: 'Gerais', questoes: 5, peso: 2, topicos: [
    ['CONST-01', 'Direitos fundamentais', 'Direitos e deveres individuais e coletivos; vida, liberdade, igualdade, segurança e propriedade; direitos sociais.'],
    ['CONST-02', 'Garantias', 'Mandado de segurança; mandado de injunção; ação popular; habeas data; habeas corpus.'],
    ['CONST-03', 'Participação política', 'Nacionalidade; cidadania; direitos políticos; partidos políticos.'],
    ['CONST-04', 'Organização do Estado', 'Organização político-administrativa; divisão de competências; União, Estados, DF e Municípios.'],
    ['CONST-05', 'Administração Pública', 'Disposições gerais e servidores públicos.'],
    ['CONST-06', 'Governo e instituições', 'Poder Executivo; formas e sistemas de governo; Ministério Público.'],
    ['CONST-07', 'Defesa do Estado e das instituições democráticas', 'Segurança pública.'],
    ['CONST-08', 'Ordem social', 'Seguridade social; meio ambiente; família, criança, adolescente, jovem e idoso.'],
  ], notas: [] },
  { id: 'ADM', nome: 'Direito Administrativo', grupo: 'Gerais', questoes: 5, peso: 2, topicos: [
    ['ADM-01', 'Fundamentos', 'Conceito, fontes e princípios do Direito Administrativo; conceitos, elementos, poderes, organização, natureza, fins e princípios da Administração Pública.'],
    ['ADM-02', 'Organização administrativa', 'Centralização, descentralização, concentração e desconcentração; organização administrativa da União; administração direta e indireta.'],
    ['ADM-03', 'Agentes públicos', 'Espécies e classificação; poderes, deveres e prerrogativas; cargo, emprego e função públicos.'],
    ['ADM-04', 'Regime jurídico dos agentes', 'Provimento, vacância, remoção, redistribuição, substituição; direitos e vantagens; regime disciplinar; responsabilidade civil, criminal e administrativa.'],
    ['ADM-05', 'Poderes administrativos', 'Vinculado, discricionário, hierárquico, disciplinar, regulamentar e de polícia; uso e abuso do poder.'],
    ['ADM-06', 'Ato administrativo', 'Conceito; requisitos; perfeição, validade e eficácia; atributos; extinção, desfazimento e sanatória; classificação, espécies e exteriorização; vinculação e discricionariedade.'],
    ['ADM-07', 'Serviços públicos', 'Conceito; classificação; regulamentação e controle; forma, meios e requisitos; delegação por concessão, permissão e autorização.'],
    ['ADM-08', 'Controle e responsabilização', 'Controle administrativo, judicial e legislativo; responsabilidade civil do Estado.'],
    ['ADM-09', 'Outros institutos', 'Improbidade administrativa; bens públicos; intervenção do Estado na propriedade privada.', 'normativo'],
  ], notas: [] },
  { id: 'TRIB', nome: 'Direito Tributário', grupo: 'Gerais', questoes: 5, peso: 2, topicos: [
    ['TRIB-01', 'Tributo', 'Conceito; classificação em impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições diversas.'],
    ['TRIB-02', 'Normas e fontes', 'Normas gerais; Constituição e emendas; leis complementares e ordinárias; medidas provisórias; leis delegadas; decretos legislativos; resoluções do Senado; decretos; normas complementares.'],
    ['TRIB-03', 'Legislação tributária', 'Vigência; aplicação; interpretação; integração.'],
    ['TRIB-04', 'Obrigação tributária', 'Obrigação principal e acessória; hipótese de incidência; fato gerador; sujeição ativa e passiva; solidariedade; capacidade tributária; domicílio tributário.'],
    ['TRIB-05', 'Sistema Tributário Nacional', 'Princípios gerais; limitações ao poder de tributar.', 'atualizado'],
    ['TRIB-06', 'União', 'Competência para impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições diversas.', 'atualizado'],
    ['TRIB-07', 'Estados e Distrito Federal', 'Competência para impostos, taxas, contribuições de melhoria e contribuições para custeio do regime previdenciário.', 'atualizado'],
    ['TRIB-08', 'Municípios e Distrito Federal', 'Competência para impostos, taxas, contribuições de melhoria, custeio do regime previdenciário e contribuição para custeio da iluminação pública.', 'atualizado'],
    ['TRIB-09', 'Receitas', 'Repartição das receitas tributárias.', 'atualizado'],
  ], notas: [
    'A reforma tributária e alterações posteriores exigem conferência normativa e marco temporal nas aulas novas.',
    '“Legislação Tributária do Estado da Bahia” pertence a outra área do edital e não integra a matriz de TI.',
  ] },
  { id: 'CONT', nome: 'Contabilidade Geral', grupo: 'Gerais', questoes: 5, peso: 2, topicos: [
    ['CONT-01', 'Fundamentos', 'Conceitos, objetivos e finalidades da contabilidade.'],
    ['CONT-02', 'Patrimônio', 'Componentes; equação fundamental; situação líquida; representação gráfica.'],
    ['CONT-03', 'Atos e fatos administrativos', 'Conceitos; fatos permutativos, modificativos e mistos.'],
    ['CONT-04', 'Contas e plano de contas', 'Conceitos; contas de débitos, contas de créditos e saldos; elenco, função e funcionamento das contas.'],
    ['CONT-05', 'Escrituração', 'Conceitos; lançamentos; elementos essenciais; fórmulas; livros; métodos e processos; regimes de competência e de caixa.'],
    ['CONT-06', 'Operações', 'Juros; descontos; tributos; aluguéis; variação monetária e cambial; folha de pagamento; compras; vendas; provisões; depreciações; baixa de bens.'],
    ['CONT-07', 'Balancete de verificação', 'Conceitos, modelos e técnicas de elaboração.'],
    ['CONT-08', 'Balanço patrimonial', 'Conceito, objetivo e composição.'],
    ['CONT-09', 'Demonstração do resultado do exercício', 'Conceito, objetivo e composição.'],
    ['CONT-10', 'Referências normativas', 'Lei nº 6.404/1976 e alterações; legislação complementar; pronunciamentos do CPC; NBC TSP Estrutura Conceitual (23/09/2016).', 'atualizado'],
  ], notas: ['O PDF contém “funcionamento das 51 contas” sem listar 51 contas. Nenhum elenco foi inventado.'] },
  { id: 'EST', nome: 'Estatística', grupo: 'Gerais', questoes: 5, peso: 2, topicos: [
    ['EST-01', 'Dados', 'Variáveis quantitativas e qualitativas; séries estatísticas; organização e representação de dados.'],
    ['EST-02', 'Frequências', 'Distribuições de frequência absoluta, relativa e acumulada.'],
    ['EST-03', 'Posição', 'Média; moda; mediana; quartis.'],
    ['EST-04', 'Dispersão', 'Amplitude; variância; desvio padrão; coeficiente de variação; amplitude interquartil.'],
    ['EST-05', 'Exploração', 'Correlação; histogramas e curvas de frequência; boxplot e valores atípicos; diagrama de dispersão; dados categorizados.'],
    ['EST-06', 'Distribuições', 'Distribuições de probabilidade binomial e normal.'],
    ['EST-07', 'Inferência', 'Estimação por ponto e por intervalo; intervalos de confiança; testes de hipóteses; testes paramétricos para médias e proporções.'],
    ['EST-08', 'Outros métodos', 'Regressão linear; amostragem; análise multivariada.'],
    ['EST-09', 'Séries temporais', 'Componentes estruturais; médias móveis.'],
  ], notas: [] },
  { id: 'IGUAL', nome: 'Noções de Igualdade Racial e de Gênero', grupo: 'Gerais', questoes: 3, peso: 2, topicos: [
    ['IGUAL-01', 'Constituição Federal', 'Artigos 1º, 3º, 4º e 5º.', 'normativo'],
    ['IGUAL-02', 'Constituição da Bahia', 'Capítulo XXIII, “Do Negro”.', 'normativo'],
    ['IGUAL-03', 'Estatuto da Igualdade Racial', 'Lei nº 12.288/2010.', 'normativo'],
    ['IGUAL-04', 'Discriminação racial', 'Lei nº 7.716/1989; Lei nº 9.459/1997 (crimes resultantes de preconceito de raça ou cor).', 'atualizado'],
    ['IGUAL-05', 'Convenção racial', 'Decreto nº 65.810/1969 — Convenção Internacional sobre a Eliminação de Todas as Formas de Discriminação Racial.', 'normativo'],
    ['IGUAL-06', 'Convenção sobre mulheres', 'Decreto nº 4.377/2002 — Convenção sobre a Eliminação de Todas as Formas de Discriminação contra a Mulher.', 'normativo'],
    ['IGUAL-07', 'Violência contra a mulher', 'Lei nº 11.340/2006 — Lei Maria da Penha.', 'atualizado'],
    ['IGUAL-08', 'Outros dispositivos penais', 'Art. 140 do Código Penal; Lei nº 9.455/1997 (tortura); Lei nº 2.889/1956 (genocídio); Lei nº 7.437/1985 (Lei Caó).', 'atualizado'],
    ['IGUAL-09', 'Organização estadual', 'Lei baiana nº 10.549/2006, alterada pela Lei nº 12.212/2011 (Secretaria de Promoção da Igualdade Racial).', 'normativo'],
    ['IGUAL-10', 'Organização federal histórica', 'Lei nº 10.678/2003, com alterações da Lei nº 13.341/2016 (SEPPIR).', 'normativo'],
  ], notas: [
    'A tabela de provas usa “Noções de Igualdade Racial”; o título do programa é “Noções de Igualdade Racial e de Gênero”. O conteúdo de gênero integra a trilha.',
    'As aulas devem conferir redação vigente e alterações posteriores.',
  ] },
  // Disciplina COMPLEMENTAR (item 5 do roteiro, 11/12/2026): fora da matriz de TI do edital de 2022.
  // questoes 0 e peso 0: não entra na pontuação, nos simulados nem no ciclo de matérias.
  { id: 'LTBA', nome: 'Legislação Tributária da Bahia', grupo: 'Complementar', complementar: true, questoes: 0, peso: 0, topicos: [
    ['LTBA-01', 'Código Tributário do Estado da Bahia (COTEB)', 'Lei nº 3.956/1981: acréscimos moratórios, administração tributária, certidões e contribuição de melhoria.', 'atualizado'],
    ['LTBA-02', 'ICMS: incidência e fato gerador', 'Lei nº 7.014/1996, arts. 1º a 4º; não incidência; transferências entre estabelecimentos do mesmo titular.', 'atualizado'],
    ['LTBA-03', 'ICMS: sujeição passiva', 'Contribuinte, responsáveis solidários, diferimento, substituição tributária e antecipação parcial (arts. 5º a 14).', 'atualizado'],
    ['LTBA-04', 'ICMS: cálculo e apuração', 'Alíquotas, base de cálculo, não cumulatividade, apuração, reduções de multa, RICMS (Decreto nº 13.780/2012) e a transição para o IBS (EC 132/2023).', 'atualizado'],
    ['LTBA-05', 'ITD e IPVA', 'Lei nº 4.826/1989 (ITD) e Lei nº 6.348/1991 (IPVA), com a Lei nº 14.802/2024 e a EC 132/2023.', 'atualizado'],
    ['LTBA-06', 'Processo administrativo fiscal (RPAF e CONSEF)', 'Decreto nº 7.629/1999 (RPAF) e COTEB, arts. 122 a 147-B.', 'atualizado'],
  ], notas: [
    'Não faz parte da matriz de TI do edital de 2022: na prova de 2022 a Legislação Tributária caiu nas outras áreas de Agente de Tributos. Fica como conteúdo complementar.',
    'Textos lidos nas versões com notas da SEFAZ-BA em 11/12/2026; o RICMS com notas só foi lido até 31/12/2020.',
  ] },
].map((d) => ({
  ...d,
  topicos: d.topicos.map(([id, titulo, escopo, flag]) => ({
    id, titulo, escopo,
    // Tópicos com forte dependência normativa ficam "aguardando conferência" para uso no novo certame.
    // 'atualizado' = normas posteriores ao edital já incorporadas e conferidas no Planalto/CFC (10/12/2026); segue em revisão humana.
    alertaNormativo: flag === 'normativo',
  })),
}));

export function disciplina(id) { return DISCIPLINAS.find((d) => d.id === id); }
export function topico(id) {
  for (const d of DISCIPLINAS) { const t = d.topicos.find((x) => x.id === id); if (t) return { ...t, disciplina: d }; }
  return null;
}

// Sequência pedagógica inicial (não é previsão de incidência). Seção 5 do documento.
export const SEQUENCIA_INICIAL = [
  ['TI-06', 'PORT-01', 'RLM-03', 'RLM-01'],
  ['GEST-01', 'CONT-02', 'CONT-04'],
  ['TI-07', 'TI-05', 'TRIB-04', 'CONST-01', 'ADM-01'],
  ['TI-11', 'TI-09', 'TI-10', 'TI-03', 'TI-12', 'EST-01', 'IGUAL-03'],
];
