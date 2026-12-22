// Pontos de auditoria do conteúdo da Central de Estudos (levantados em 02 e 03/12/2026).
// Cada item: onde está, o que é, por que importa, o que o revisor deve fazer e a fonte para conferir.
// Usado por scripts/gerar-revisao.mjs para montar a AUDITORIA e a capa de cada pacote de revisão.

export const GERAIS = [
  { titulo: 'Nenhum conteúdo passou por revisão humana', onde: 'Todo o app: aulas, questões, microlições, exercícios interativos e resumos de véspera (quantidades na seção “Situação técnica do app”).',
    oque: 'Todo o conteúdo foi escrito e conferido contra as fontes pelo assistente de IA. No app, ele aparece como “em revisão”; nada aparece como “validado”.',
    porque: 'Um erro numa aula de concurso ensina errado a quem estuda. O selo de “validado” só pode existir com um revisor humano identificado.',
    fazer: 'Para cada matéria, um professor ou especialista revisa o pacote da matéria, preenche as fichas e devolve as correções. Depois, as correções entram no app e o revisor passa a constar como validador.',
    fonte: 'Fichas de revisão no fim de cada aula, nos pacotes desta pasta.' },
  { titulo: 'O edital de 2022 cita normas que mudaram ou foram revogadas', onde: 'Matriz do curso (src/data/edital-2022.js) e as aulas indicadas na tabela “Mudanças de normas”.',
    oque: 'Desde 2022 vieram a reforma tributária (EC 132/2023), a nova lei de licitações em vigor plena, a nova lei baiana de licitações, a NBC TSP Estrutura Conceitual (R1) e alterações penais e da Lei Maria da Penha. As aulas já ensinam o texto atual e avisam da diferença.',
    porque: 'O próximo edital pode cobrar o texto novo, o antigo ou outra lista. A matriz do app precisa acompanhar o edital publicado.',
    fazer: 'Quando sair o novo edital, comparar tópico por tópico com a matriz do app e com a tabela de mudanças. Ajustar o que mudar.',
    fonte: 'Arquivo PROXIMO-EDITAL.md (na raiz do projeto e na pasta revisao).' },
  { titulo: 'Questões espelho: conferir originalidade e gabarito', onde: 'src/data/espelho/*.js (367 questões).',
    oque: 'São questões autorais, inspiradas no tema de questões de provas anteriores (o campo “origem” informa a prova e o número da questão usada como referência de tema).',
    porque: 'É preciso garantir que nenhuma questão reproduz o texto da banca (direito autoral) e que o gabarito e os comentários estão certos.',
    fazer: 'Por amostragem (ou integralmente), comparar com a prova de origem e conferir gabarito e comentários.',
    fonte: 'Parte 2 de cada pacote de matéria.' },

  { titulo: 'Aprofundamento de 03/12/2026: conferir os acréscimos', onde: 'sefaz/src/data/aprofundar/*.js (73 aulas: camadas maiores, novos exemplos, novos erros frequentes e segundo exemplo resolvido).',
    oque: 'As aulas do modo econômico ganharam cerca do dobro de texto. Leis e artigos foram conferidos no Planalto e no LegislaBahia; contas foram refeitas. Algumas partes se apoiam em conhecimento tradicional da matéria sem trecho de fonte lido: gramática normativa em Português (regência, processos de formação, orações), classificações doutrinárias em Administrativo (atributos do poder de polícia, ciclo de polícia, motivos determinantes, teoria do risco, formas de extinção do ato) e terminologia contábil brasileira.',
    porque: 'São pontos em que autores e bancas podem divergir.',
    fazer: 'Na revisão de cada aula, ler com atenção as seções acrescentadas (no pacote, aparecem dentro das camadas, dos exemplos e no item 9b) e indicar fonte ou ajuste.',
    fonte: 'Pacotes de revisão por matéria.' },

];

export const MUDANCAS_NORMAS = [
  ['TRIB', 'EC 132/2023 (reforma tributária)', 'Cria IBS (art. 156-A), CBS (art. 195, V) e imposto seletivo (art. 153, VIII); ICMS e ISS deixam de existir em 2033.', 'trib-06, trib-07, trib-08, trib-09'],
  ['TRIB', 'LC 236/2026', 'Inclui os arts. 113-A e 127-A no CTN (obrigação tributária e domicílio).', 'trib-04'],
  ['TRIB', 'CTN, art. 107, §§ 1º e 2º (texto compilado atual)', 'Solução de consulta e pareceres com efeitos vinculantes restritos. A lei que incluiu os parágrafos não foi identificada nesta pesquisa.', 'trib-03'],
  ['GEST', 'Leis 8.666/1993 e 10.520/2002', 'Revogadas em 30/12/2023; vale a Lei 14.133/2021.', 'gest-06'],
  ['GEST', 'Lei BA 9.433/2005', 'Revogada pela Lei BA 14.634/2023 em 30/12/2023.', 'gest-07'],
  ['CONT', 'NBC TSP Estrutura Conceitual', 'A versão de 23/09/2016, citada no edital, foi revogada pela NBC TSP EC (R1), publicada no DOU de 07/04/2026.', 'cont-01, cont-10'],
  ['IGUAL', 'Lei 14.532/2023', 'A injúria por raça, cor, etnia ou procedência nacional saiu do art. 140, § 3º, do Código Penal e foi para o art. 2º-A da Lei 7.716/1989 (pena de 2 a 5 anos).', 'igual-04, igual-08'],
  ['IGUAL', 'Lei 15.410/2026', 'Inclui o inciso III no art. 1º da Lei de Tortura (violência doméstica reiterada contra a mulher).', 'igual-08'],
  ['IGUAL', 'Lei 15.384/2026', 'Inclui a violência vicária (art. 7º, VI) na Lei Maria da Penha.', 'igual-07'],
  ['IGUAL', 'Lei 13.341/2016 e estrutura federal atual', 'A lei extinguiu o ministério que reunia mulheres, igualdade racial, juventude e direitos humanos. A estrutura federal vigente hoje não foi conferida.', 'igual-10'],
  ['CONST', 'EC 111/2021 (art. 82)', 'O mandato presidencial passa a começar em 5 de janeiro. Conferir a regra de transição e a data de vigência.', 'const-06'],
  ['CONST', 'EC 138/2025 (art. 37, XVI, “b”)', 'Um cargo de professor acumula com outro de qualquer natureza; antes, só com técnico ou científico.', 'const-05'],
  ['CONST', 'EC 142/2026 (arts. 15, 22 a 24, 144, 144-A e 144-B)', 'Em vigor desde 03/12/2026. Sai a polícia ferroviária federal, entram as polícias municipais, a PRF passa a cuidar de rodovias, ferrovias e hidrovias federais, e a prisão provisória entra no art. 15. Se o edital seguir o texto anterior, estas questões voltam à redação antiga.', 'const-03, const-07'],
  ['TI', 'NIST — SHA-1', 'Aposentadoria do SHA-1 registrada na aula de criptografia.', 'ti-09'],
];

export const POR_MATERIA = {
  TI: [
    { titulo: 'PMBOK 6 com fontes indiretas', onde: 'Aula ti-01-projetos', oque: 'O guia PMBOK 6 é pago; a aula usou Wikipédia, o MGP-SISP e material do USPS. A fórmula do SV (EV − PV) não aparece literalmente nas fontes lidas.', porque: 'Números do PMBOK (49 processos, 5 grupos, 10 áreas) e as fórmulas de valor agregado são muito cobrados.', fazer: 'Conferir com o PMBOK 6 original: contagens, nomes das áreas e fórmulas CV, SV, CPI e SPI.', fonte: 'Referências da aula ti-01.' },
    { titulo: 'Definição de web service do W3C é de 2004', onde: 'Aula ti-08-soa', oque: 'A aula usa o documento “Web Services Architecture” do W3C, de 2004.', porque: 'É a definição clássica cobrada em prova, mas é antiga; REST e microsserviços não estão na aula.', fazer: 'Avaliar se basta para o edital ou se convém um complemento sobre REST.', fonte: 'https://www.w3.org/TR/ws-arch/' },
    { titulo: 'Microlições de Banco de dados sem fonte externa', onde: 'src/data/licoes-bd.js (tópico TI-06)', oque: 'As 2 microlições e 12 questões de BD foram escritas sem citar livro ou norma.', porque: 'Sem fonte, o revisor não tem com o que comparar.', fazer: 'Conferir com um livro de referência (por exemplo, Elmasri & Navathe ou Date) e indicar a fonte para incluir.', fonte: 'Parte 3 do pacote de Informática.' },
  ],
  GEST: [
    { titulo: 'Resoluções CONQUALI 001 e 002/2018 não localizadas', onde: 'Aula gest-08-ti-bahia (e matriz do edital)', oque: 'O edital cita essas resoluções, mas a pesquisa não as encontrou em fonte oficial.', porque: 'Podem ser cobradas e a aula não as cobre.', fazer: 'Obter o texto oficial (Diário Oficial do Estado ou SAEB) e indicar o que acrescentar.', fonte: '—' },
    { titulo: 'Lei BA 12.949/2014 não localizada', onde: 'Aula gest-07-licitacoes-ba', oque: 'Citada no edital junto com a Lei 9.433/2005; não foi encontrada.', porque: 'Pode ter alterado a lei antiga; hoje vale a Lei BA 14.634/2023.', fazer: 'Confirmar o que a lei tratava e se ainda importa.', fonte: '—' },
    { titulo: 'Leis baianas lidas em compilações de terceiros', onde: 'Aulas gest-07 (Lei BA 14.634/2023, via leisestaduais.com.br) e gest-08 (Decreto 15.404/2014, via legisweb.com.br)', oque: 'Os textos não vieram de portal oficial.', porque: 'Compilações podem ter erro ou estar desatualizadas.', fazer: 'Conferir os artigos citados no LegislaBahia ou no Diário Oficial.', fonte: 'https://www.legislabahia.ba.gov.br/' },
    { titulo: 'Guia GesPública lido numa cópia da Unipampa (2009)', onde: 'Aula gest-04-6es', oque: 'O guia dos 6Es foi lido numa cópia hospedada por universidade, não no portal do governo.', porque: 'Pode haver diferenças de versão.', fazer: 'Conferir as definições de eficácia, eficiência, efetividade, economicidade, execução e excelência numa fonte oficial.', fonte: 'Referências da aula gest-04.' },
  ],
  RLM: [
    { titulo: 'Fonte principal é um livro americano', onde: 'Aulas rlm-02 a rlm-10', oque: 'Usou-se o OpenStax “Contemporary Mathematics” (licença aberta). As contas foram conferidas por script.', porque: 'Notação e nomes podem diferir dos usados em livros brasileiros e pelas bancas.', fazer: 'Conferir notação (vírgula decimal, nomes como “arranjo”, “PA/PG”) e se o nível está adequado ao edital.', fonte: 'https://openstax.org/books/contemporary-mathematics/pages/1-introduction' },
    { titulo: 'Desvio padrão populacional × amostral', onde: 'Aula rlm-10 e exercício interativo', oque: 'A aula usa o populacional (divide por n) e avisa que a banca pode cobrar o amostral (n − 1).', porque: 'Diferença comum em prova.', fazer: 'Confirmar se o aviso está claro.', fonte: 'Aula rlm-10.' },
  ],
  PORT: [
    { titulo: 'Fontes: Wikipédia e Manual do Senado', onde: 'Aulas port-01, port-02, port-03, port-04, port-06', oque: 'O Manual de Redação da Presidência da República não pôde ser baixado; usou-se a Wikipédia em português e o Manual de Comunicação do Senado.', porque: 'Gramática normativa tem divergências entre autores; a prova costuma seguir gramáticas tradicionais.', fazer: 'Conferir as regras com uma gramática de referência (por exemplo, Bechara ou Cunha & Cintra) e indicar a fonte.', fonte: 'Referências de cada aula.' },
    { titulo: 'Regra do verbo “fazer” impessoal sem trecho lido', onde: 'Aula port-04-sintaxe (questão e exercício “Faz dois anos”)', oque: 'O trecho do Manual do Senado lido trata do “haver”; a regra do “fazer” indicando tempo é padrão, mas não foi lida na fonte.', porque: 'A afirmação está sem citação direta.', fazer: 'Confirmar e indicar a fonte.', fonte: 'https://www12.senado.leg.br/manualdecomunicacao/estilos/concordancia-verbal' },
    { titulo: 'Crase com base em texto da Câmara de 2005', onde: 'Aula port-05-crase', oque: 'Uma das fontes é notícia da Agência Câmara de 2005, baseada no dicionário Michaelis.', porque: 'Fonte antiga e jornalística.', fazer: 'Conferir as regras com uma gramática.', fonte: 'Referências da aula port-05.' },
  ],
  CONST: [
    { titulo: 'Texto da CF lido no Planalto (compilado)', onde: 'Aulas const-01 a const-08', oque: 'Todas as citações vêm do texto compilado do Planalto em 02/12/2026.', porque: 'Emendas posteriores podem mudar artigos.', fazer: 'Conferir os artigos citados na data da revisão.', fonte: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' },
    { titulo: 'Início do mandato presidencial', onde: 'Aula const-06-executivo', oque: 'A aula diz que, pelo texto atual do art. 82, o mandato começa em 5 de janeiro.', porque: 'Há regra de transição da EC 111/2021 que não foi detalhada.', fazer: 'Conferir a vigência e a transição.', fonte: 'CF, art. 82 e EC 111/2021.' },
    { titulo: 'Plebiscito de 1993', onde: 'Aula const-06-executivo', oque: 'A aula cita o ADCT, art. 2º, sem afirmar data nem resultado (a data foi alterada pela EC 2/1992).', porque: 'Evitar afirmação sem fonte.', fazer: 'Avaliar se convém acrescentar a data e o resultado com fonte.', fonte: 'ADCT, art. 2º.' },
  ],
  ADM: [
    { titulo: 'Estatuto dos servidores: federal no lugar do baiano', onde: 'Aula adm-04-regime (e partes de adm-03)', oque: 'A aula usa a Lei 8.112/1990 como modelo. O estatuto dos servidores do Estado da Bahia não foi lido (é a Lei estadual nº 6.677/1994, a confirmar).', porque: 'Uma prova estadual tende a cobrar o estatuto estadual; prazos e penalidades podem ser diferentes.', fazer: 'Comparar com o estatuto baiano e indicar as diferenças a ensinar.', fonte: 'https://www.legislabahia.ba.gov.br/' },
    { titulo: 'Pontos de doutrina sem fonte lida', onde: 'adm-03 (espécies de agentes), adm-06 (atributos do ato), adm-07 (autorização de serviço), adm-08 (excludentes de responsabilidade)', oque: 'São classificações da doutrina, citadas como “a doutrina aponta”, sem livro lido.', porque: 'Autores divergem.', fazer: 'Conferir com um manual de Direito Administrativo e indicar a fonte.', fonte: '—' },
    { titulo: 'Improbidade após a Lei 14.230/2021', onde: 'Aula adm-09-institutos', oque: 'A aula segue o texto atual (só condutas dolosas; prescrição de 8 anos).', porque: 'Há decisões do STF sobre a aplicação no tempo que não foram tratadas.', fazer: 'Avaliar se é preciso mencionar a jurisprudência.', fonte: 'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm' },
  ],
  TRIB: [
    { titulo: 'Reforma tributária em transição', onde: 'Aulas trib-06 a trib-09', oque: 'As aulas avisam que IBS, CBS e imposto seletivo existem e que ICMS e ISS terminam em 2033. A lei complementar que regulamenta o IBS e a CBS não foi lida.', porque: 'O próximo edital provavelmente cobrará a reforma.', fazer: 'Conferir o calendário de transição e decidir se é preciso uma aula própria sobre IBS/CBS.', fonte: 'CF, arts. 153, 156-A, 195 e ADCT.' },
    { titulo: 'Resoluções do Senado citadas sem artigo', onde: 'Aula trib-02-fontes', oque: 'A aula diz que resoluções do Senado fixam alíquotas de certos impostos estaduais, sem citar os artigos.', porque: 'Falta precisão.', fazer: 'Indicar os dispositivos (por exemplo, art. 155, § 2º, IV e V, e § 1º, IV, da CF).', fonte: 'CF, art. 155.' },
  ],
  CONT: [
    { titulo: 'NBC TSP Estrutura Conceitual (R1) de 2026', onde: 'Aulas cont-01 e cont-10', oque: 'O edital cita a versão de 2016; as aulas usam a (R1), que a revogou.', porque: 'A prova pode cobrar a versão do edital.', fazer: 'Conferir as diferenças entre as versões.', fonte: 'https://www1.cfc.org.br/sisweb/SRE/docs/NBCTSP_Estrutura(R1).pdf' },
    { titulo: 'Partes com livro americano', onde: 'cont-02 a cont-07', oque: 'Equação contábil, débito e crédito e balancete usam o OpenStax “Principles of Accounting”.', porque: 'Terminologia brasileira pode diferir.', fazer: 'Conferir com um livro brasileiro de contabilidade geral.', fonte: 'https://openstax.org/books/principles-financial-accounting/pages/3-6-prepare-a-trial-balance' },
    { titulo: 'Fórmulas de lançamento e livros', onde: 'Aula cont-05-escrituracao', oque: 'As quatro fórmulas de lançamento e os livros Diário e Razão são ensinados sem trecho de fonte brasileira lido.', porque: 'Conteúdo tradicional de concurso, sem citação.', fazer: 'Conferir e indicar a fonte.', fonte: '—' },
  ],
  EST: [
    { titulo: 'Coeficiente de variação com fonte na Wikipédia', onde: 'Aula est-04-dispersao', oque: 'O livro usado não traz o CV; a definição veio da Wikipédia em português.', porque: 'Fonte secundária.', fazer: 'Conferir com um livro de estatística.', fonte: 'https://pt.wikipedia.org/wiki/Coeficiente_de_varia%C3%A7%C3%A3o' },
    { titulo: 'Análise multivariada só citada', onde: 'Aula est-08-regressao', oque: 'O edital cita “análise multivariada”; a aula só menciona o termo, sem fonte.', porque: 'Tópico do edital sem conteúdo real.', fazer: 'Decidir se precisa de aula própria.', fonte: '—' },
    { titulo: 'Componentes das séries temporais', onde: 'Aula est-09-series', oque: 'Só tendência e sazonalidade têm fonte (NIST). Os componentes cíclico e irregular, comuns em livros brasileiros, não foram ensinados.', porque: 'Pode ser cobrado.', fazer: 'Avaliar se convém acrescentar com fonte.', fonte: 'https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc4.htm' },
    { titulo: 'Métodos de cálculo dos quartis', onde: 'Aulas est-03 e est-05', oque: 'A aula usa o método das metades e avisa que há outros.', porque: 'Bancas usam métodos diferentes.', fazer: 'Confirmar o método mais cobrado.', fonte: 'Aula est-03.' },
  ],
  IGUAL: [
    { titulo: 'Leis alteradas depois do edital', onde: 'Aulas igual-04, igual-07 e igual-08', oque: 'Lei 14.532/2023 (injúria racial), Lei 15.410/2026 (tortura) e Lei 15.384/2026 (violência vicária) já estão nas aulas.', porque: 'O edital de 2022 cita a redação antiga.', fazer: 'Conferir os textos atualizados.', fonte: 'Links do Planalto nas referências.' },
    { titulo: 'SEPROMI: alterações posteriores não lidas', onde: 'Aula igual-09-sepromi', oque: 'O portal LegislaBahia remete à Lei 13.204/2014, que modificou a estrutura do Executivo depois das leis citadas no edital.', porque: 'A estrutura atual pode ser outra.', fazer: 'Conferir a estrutura vigente da secretaria.', fonte: 'https://www.legislabahia.ba.gov.br/' },
    { titulo: 'Estrutura federal atual não conferida', onde: 'Aula igual-10-seppir', oque: 'O tema do edital é “histórico” (SEPPIR, 2003 a 2016). A organização federal atual não foi lida.', porque: 'Pode ser cobrada como atualidade.', fazer: 'Avaliar se convém um parágrafo sobre a estrutura atual, com fonte.', fonte: '—' },
  ],
  LTBA: [
    { titulo: 'RICMS lido só até 2020', onde: 'Aula ltba-04-icms-calculo (e citações do RICMS em ltba-02 e ltba-03)', oque: 'O Regulamento do ICMS (Decreto 13.780/2012) só foi lido na versão com notas até 31/12/2020. A aula cita o art. 305 (conta-corrente fiscal) e o art. 332, I, “a” (recolhimento até o dia 9).', porque: 'Decretos posteriores podem ter mudado prazos e números de artigo.', fazer: 'Conferir no RICMS vigente os arts. 1º, 305 e 332 e o prazo de recolhimento.', fonte: 'https://mbusca.sefaz.ba.gov.br/DITRI/normas_complementares/decretos/decreto_2012_13780_ricms_texto.pdf' },
    { titulo: 'Leis de 2025 e 2026 não vistas', onde: 'Todas as aulas LTBA-01 a LTBA-06', oque: 'As leis foram lidas nos textos com notas da SEFAZ-BA: Lei 7.014/1996 até a Lei 14.971/2024; COTEB até a 14.971; ITD e IPVA até a 14.802/2024; RPAF até o Decreto 24.942/2026.', porque: 'Alteração posterior às notas mudaria alíquota, prazo ou valor.', fazer: 'Verificar no Diário Oficial ou no LegislaBahia se houve alteração depois dessas leis, sobretudo nas alíquotas (art. 15 e 16 da 7.014) e nos valores do RPAF (R$ 39.720 e R$ 200 mil).', fonte: 'https://mbusca.sefaz.ba.gov.br/DITRI/leis/leis_estaduais/legest_1996_7014_icmscomnotas.pdf' },
    { titulo: 'Adicional de 2 pontos sobre energia elétrica', onde: 'Aula ltba-04-icms-calculo e questão aula-ltba04-q6', oque: 'O art. 16-A da Lei 7.014 manda somar 2 pontos ao Fundo de Pobreza; o parágrafo único ainda menciona energia elétrica (baixa renda até 150 kWh), mas a alínea do art. 16 que tratava de energia foi revogada. A aula evita afirmar se a energia tem o adicional.', porque: 'Pode haver questão de prova sobre a alíquota efetiva da energia.', fazer: 'Dizer se o adicional se aplica hoje à energia elétrica e ajustar a aula e a questão.', fonte: 'https://mbusca.sefaz.ba.gov.br/DITRI/leis/leis_estaduais/legest_1996_7014_icmscomnotas.pdf' },
    { titulo: 'Valores e prazos com cálculo próprio', onde: 'ltba-01-coteb (acréscimos), ltba-05-itd-ipva (IPVA proporcional) e ltba-06-rpaf (contagem de 60 dias)', oque: 'Os exemplos resolvidos fazem contas: 3% de acréscimo em auto com cerca de 120 dias; IPVA de veículo novo em 6/12; 60º dia contado de 2 de março.', porque: 'Erro de contagem passa despercebido.', fazer: 'Conferir as contas e a forma de contar meses, frações e prazos.', fonte: 'Lei 3.956/1981, art. 102; Lei 6.348/1991, art. 7º, § 4º; COTEB, art. 124.' },
    { titulo: 'Estilo das questões', onde: 'Todas as 66 questões', oque: 'Por decisão do dono, as questões seguem principalmente o estilo FGV (banca de 2022): casos concretos e afirmativas I, II e III; algumas no estilo FCC ou Cesgranrio.', porque: 'As questões devem parecer as da prova real.', fazer: 'Avaliar se o estilo e a dificuldade estão adequados e se cada questão tem uma só resposta correta.', fonte: 'Provas FGV de Agente de Tributos SEFAZ-BA 2022.' },
  ],
};
