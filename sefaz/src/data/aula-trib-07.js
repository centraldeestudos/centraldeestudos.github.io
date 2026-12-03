// Aula completa — TRIB-07 Competência tributária dos Estados e do DF (ICMS, ITCMD, IPVA; taxas e contribuições).
// Estado editorial: "em_revisao" = conferida pelo autor contra o texto da CF e da EC 132/2023 no Planalto; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'Constituição da República Federativa do Brasil de 1988 (texto compilado)', autor: 'Presidência da República — Planalto', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', publicacao: 'texto compilado', consulta: CONSULTA, trechos: 'Art. 145 (impostos, taxas e contribuição de melhoria); art. 149, § 1º (contribuição para o regime próprio dos servidores, redação da EC 103/2019); art. 155, I a III; § 1º (ITCMD: imóveis no Estado da situação do bem; móveis, títulos e créditos no Estado do domicílio do de cujus ou do doador, redação da EC 132/2023; exterior por lei complementar; alíquotas máximas pelo Senado; progressivo, inciso VI incluído pela EC 132/2023); § 6º (IPVA: alíquotas mínimas pelo Senado; alíquotas diferenciadas por tipo, valor, utilização e impacto ambiental; veículos terrestres, aquáticos e aéreos, com exceções, pela EC 132/2023).' },
  { titulo: 'Emenda Constitucional nº 132, de 20 de dezembro de 2023', autor: 'Presidência da República — Planalto', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm', publicacao: '20/12/2023', consulta: CONSULTA, trechos: 'Art. 156-A (IBS, de competência compartilhada entre Estados, DF e Municípios); ADCT, art. 128 (alíquotas do ICMS e do ISS em 9/10, 8/10, 7/10 e 6/10 de 2029 a 2032) e art. 129 (extinção do ICMS e do ISS a partir de 2033).' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra o texto da CF e da EC 132/2023 em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TRIB-07', versao: 1,
};
const SKILL = 'trib-competencia-estadual';
const base = { skill: SKILL, disciplina: 'TRIB', topico: 'TRIB-07', versao: 1, autoria: AUTORIA };

export const QUESTOES_TRIB07 = [
  {
    ...base, id: 'aula-trib07-q1',
    enunciado: 'Uma pessoa domiciliada em São Paulo morre deixando um apartamento em Salvador (BA). O inventário é processado em São Paulo. Segundo a Constituição, o ITCMD sobre a transmissão do apartamento compete',
    pistas: [
      'Pista 1: o bem é IMÓVEL. A regra dos imóveis é diferente da dos bens móveis.',
      'Pista 2: para imóveis, não importa onde morava o falecido nem onde corre o inventário.',
      'Pista 3: art. 155, § 1º, I: compete ao Estado da situação do bem.',
    ],
    simples: 'ITCMD de imóvel vai para o Estado onde o imóvel está.',
    alternativas: [
      { texto: 'a São Paulo, porque lá era o domicílio do falecido.', comentario: 'Incorreta. O domicílio do de cujus define o Estado competente para bens MÓVEIS, títulos e créditos (art. 155, § 1º, II), não para imóveis.' },
      { texto: 'a São Paulo, porque lá foi processado o inventário.', comentario: 'Incorreta. Mesmo na redação antiga, o local do inventário valia para bens móveis, nunca para imóveis.' },
      { texto: 'à Bahia, Estado onde está situado o imóvel.', correta: true, comentario: 'Correta. Art. 155, § 1º, I: relativamente a bens imóveis e respectivos direitos, o ITCMD compete ao Estado da situação do bem, ou ao Distrito Federal.' },
      { texto: 'à União, porque a herança envolve mais de um Estado.', comentario: 'Incorreta. O ITCMD é imposto estadual (art. 155, I). A Constituição define qual Estado cobra; a União não entra.' },
      { texto: 'ao Município de Salvador, porque o imóvel é urbano.', comentario: 'Incorreta. O Município cobra o ITBI (transmissão inter vivos onerosa), não o imposto sobre herança, que é estadual.' },
    ],
  },
  {
    ...base, id: 'aula-trib07-q2',
    enunciado: 'Uma pessoa domiciliada na Bahia morre deixando dinheiro em banco e ações. O inventário é processado em Pernambuco. Com a redação dada pela EC 132/2023 ao art. 155, § 1º, II, o ITCMD sobre esses bens compete',
    pistas: [
      'Pista 1: dinheiro e ações são bens MÓVEIS, títulos e créditos.',
      'Pista 2: a EC 132/2023 mudou o critério: antes era o Estado do inventário.',
      'Pista 3: hoje, o critério é o Estado onde era domiciliado o de cujus (ou do doador, nas doações).',
    ],
    simples: 'Bens móveis na herança: Estado onde o falecido morava (desde a EC 132/2023).',
    alternativas: [
      { texto: 'à Bahia, Estado onde era domiciliado o falecido.', correta: true, comentario: 'Correta. Pela redação atual do art. 155, § 1º, II (EC 132/2023), para bens móveis, títulos e créditos, o ITCMD compete ao Estado onde era domiciliado o de cujus.' },
      { texto: 'a Pernambuco, Estado onde se processa o inventário.', comentario: 'Incorreta. Esse era o critério da redação ANTERIOR à EC 132/2023. A redação atual usa o domicílio do de cujus.' },
      { texto: 'ao Estado onde está a agência bancária.', comentario: 'Incorreta. A localização física do banco não é critério constitucional para bens móveis, títulos e créditos.' },
      { texto: 'aos dois Estados, divididos em partes iguais.', comentario: 'Incorreta. A Constituição atribui a competência a um único Estado, conforme o tipo de bem.' },
      { texto: 'a um Estado definido por lei complementar, porque há bens financeiros.', comentario: 'Incorreta. A lei complementar regula os casos com elemento no exterior (doador no exterior; de cujus com bens, residência ou inventário no exterior), o que não é o caso.' },
    ],
  },
  {
    ...base, id: 'aula-trib07-q3',
    enunciado: 'Após a Emenda Constitucional nº 132/2023, é correto afirmar, sobre os impostos estaduais, que',
    pistas: [
      'Pista 1: Senado: no ITCMD fixa alíquotas MÁXIMAS; no IPVA, alíquotas MÍNIMAS.',
      'Pista 2: o IPVA passou a alcançar veículos aquáticos e aéreos, com exceções.',
      'Pista 3: o ICMS não acaba de imediato: é reduzido de 2029 a 2032 e extinto a partir de 2033.',
    ],
    simples: 'IPVA: mínimo do Senado, diferenciação por tipo, valor, utilização e impacto ambiental, e agora inclui barcos e aviões (com exceções).',
    alternativas: [
      { texto: 'o ITCMD terá alíquotas mínimas fixadas pelo Senado e poderá, se o Estado quiser, ser progressivo.', comentario: 'Incorreta. O Senado fixa alíquotas MÁXIMAS do ITCMD (art. 155, § 1º, IV), e a EC 132/2023 determinou que ele SERÁ progressivo em razão do valor do quinhão, do legado ou da doação (inciso VI).' },
      { texto: 'o IPVA terá alíquotas máximas fixadas pelo Senado e incidirá apenas sobre veículos terrestres.', comentario: 'Incorreta. O Senado fixa alíquotas MÍNIMAS do IPVA (art. 155, § 6º, I), e o imposto passou a incidir sobre veículos terrestres, aquáticos e aéreos, com exceções.' },
      { texto: 'o ICMS foi extinto em 2027 e substituído imediatamente pelo IBS.', comentario: 'Incorreta. Pelo ADCT (arts. 128 e 129, incluídos pela EC 132/2023), as alíquotas do ICMS são reduzidas de 2029 a 2032, e o imposto é extinto a partir de 2033.' },
      { texto: 'o IBS será de competência exclusiva dos Estados, no lugar do ICMS.', comentario: 'Incorreta. O IBS (art. 156-A) é de competência COMPARTILHADA entre Estados, Distrito Federal e Municípios.' },
      { texto: 'o IPVA poderá ter alíquotas diferenciadas em função do tipo, do valor, da utilização e do impacto ambiental, e incidirá sobre veículos terrestres, aquáticos e aéreos, com as exceções previstas.', correta: true, comentario: 'Correta. É a redação atual do art. 155, § 6º, II e III, dada pela EC 132/2023. As exceções incluem, entre outras, aeronaves agrícolas e embarcações de transporte aquaviário ou de pesca.' },
    ],
  },
];

// ---------- Visual: ITCMD (qual Estado?) + quem cobra + transição do ICMS ----------
export const ESTADOS_UF = ['BA', 'SP', 'PE', 'MG'];
// tipo: 'imovel' | 'movel'; evento: 'heranca' | 'doacao'; exterior: boolean
export function estadoITCMD({ tipo, evento, ufBem, ufFalecido, ufInventario, ufDoador, exterior }) {
  if (tipo === 'imovel') return { uf: ufBem, regra: `Imóvel: compete ao Estado da situação do bem (art. 155, § 1º, I). Domicílio e inventário não importam${exterior ? '; a regra da lei complementar para casos no exterior (inciso III) é tratada aqui só para bens móveis' : ''}.` };
  if (exterior) return { uf: null, regra: 'Bem móvel com doador ou falecido ligado ao exterior: a competência é regulada por lei complementar (art. 155, § 1º, III).' };
  if (evento === 'heranca') return { uf: ufFalecido, regra: `Bem móvel na herança: Estado onde era domiciliado o de cujus (art. 155, § 1º, II, redação da EC 132/2023).${ufInventario !== ufFalecido ? ' O local do inventário era o critério antigo.' : ''}` };
  return { uf: ufDoador, regra: 'Bem móvel na doação: Estado onde tiver domicílio o doador (art. 155, § 1º, II).' };
}

export const QUEM_COBRA = [
  { nome: 'ICMS', certo: 'E', base: 'Art. 155, II' },
  { nome: 'IPVA', certo: 'E', base: 'Art. 155, III' },
  { nome: 'ITCMD (herança e doação)', certo: 'E', base: 'Art. 155, I' },
  { nome: 'ITBI (compra e venda de imóvel)', certo: 'M', base: 'Art. 156, II' },
  { nome: 'IPTU', certo: 'M', base: 'Art. 156, I' },
  { nome: 'IPI', certo: 'U', base: 'Art. 153, IV' },
  { nome: 'Imposto sobre a renda', certo: 'U', base: 'Art. 153, III' },
  { nome: 'Contribuição previdenciária dos servidores estaduais', certo: 'E', base: 'Art. 149, § 1º' },
];
export const ENTES = { U: 'União', E: 'Estados e DF', M: 'Municípios e DF' };

export const TRANSICAO_ICMS = [
  { ano: '2028', fracao: 1, rotulo: 'cheia' },
  { ano: '2029', fracao: 0.9, rotulo: '9/10' },
  { ano: '2030', fracao: 0.8, rotulo: '8/10' },
  { ano: '2031', fracao: 0.7, rotulo: '7/10' },
  { ano: '2032', fracao: 0.6, rotulo: '6/10' },
  { ano: '2033', fracao: 0, rotulo: 'extinto' },
];

export const AULA_TRIB07 = {
  id: 'trib-07-estados',
  disciplina: 'TRIB',
  topico: 'TRIB-07',
  skill: SKILL,
  titulo: 'Competência dos Estados: ICMS, ITCMD e IPVA',
  subtitulo: 'O que o Estado pode cobrar, qual Estado cobra e o que mudou com a EC 132/2023',
  duracaoMin: 18,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'estados',
  desafioTitulo: 'O que a EC 132/2023 mudou',
  objetivo: 'Identificar os tributos de competência dos Estados e do DF, decidir qual Estado cobra o ITCMD em cada situação e reconhecer as mudanças da EC 132/2023 no ITCMD, no IPVA e no ICMS.',
  preRequisitos: [
    { titulo: 'Competência tributária', texto: 'Competência tributária é o poder, dado pela Constituição, de criar um tributo por lei. A Constituição divide esse poder entre União, Estados, DF e Municípios, para que dois entes não cobrem o mesmo imposto sobre o mesmo fato. O DF acumula as competências estaduais e municipais.' },
  ],
  situacao: 'Dona Maria morava em Feira de Santana (BA), tinha um apartamento em Recife (PE), dinheiro no banco e um barco de passeio. Ela faleceu, e o inventário corre em São Paulo, onde mora a filha. Quais impostos estaduais aparecem nessa história, e qual Estado cobra cada um? Ao fim da aula, você vai saber responder.',
  camadas: {
    zero: [
      'A Constituição dá a cada ente uma lista de impostos. Os **Estados e o DF** cobram três: **ICMS** (circulação de mercadorias e alguns serviços), **ITCMD** (herança e doação) e **IPVA** (propriedade de veículos).',
      'Além dos impostos, todos os entes podem cobrar **taxas** (pelo poder de polícia ou por serviço público específico e divisível) e **contribuição de melhoria** (por obra pública que valoriza o imóvel). Os Estados também cobram **contribuição dos seus servidores** para o regime próprio de previdência.',
      'Uma pergunta frequente é: **qual Estado** cobra? No ITCMD, a resposta depende do tipo de bem: **imóvel** vai para o Estado onde ele está; **bem móvel** (dinheiro, ações, carro) vai para o Estado onde morava quem faleceu, ou onde mora quem doou.',
    ],
    melhor: [
      '**ITCMD (art. 155, I e § 1º):** imóveis → Estado da situação do bem. Bens móveis, títulos e créditos → Estado onde era domiciliado o *de cujus* ou onde tiver domicílio o doador. Elemento no exterior → lei complementar. O Senado fixa as alíquotas **máximas**. Desde a EC 132/2023, **será progressivo** pelo valor do quinhão, do legado ou da doação.',
      '**IPVA (art. 155, III e § 6º):** o Senado fixa as alíquotas **mínimas**. Pode haver alíquotas diferenciadas por **tipo, valor, utilização e impacto ambiental**. Desde a EC 132/2023, incide sobre veículos **terrestres, aquáticos e aéreos**, com exceções (como aeronaves agrícolas e embarcações de transporte aquaviário ou de pesca).',
      '**ICMS (art. 155, II):** operações de circulação de mercadorias e serviços de transporte interestadual e intermunicipal e de comunicação, ainda que iniciados no exterior. Pela EC 132/2023, terá alíquotas reduzidas de 2029 a 2032 (9/10, 8/10, 7/10 e 6/10) e será extinto a partir de 2033 (ADCT, arts. 128 e 129).',
      '**IBS (art. 156-A):** imposto sobre bens e serviços criado pela EC 132/2023, de competência **compartilhada** entre Estados, DF e Municípios, que vai ocupar o espaço do ICMS e do ISS.',
    ],
    prova: [
      '**Senado e alíquotas:** ITCMD → **máximas**; IPVA → **mínimas**. É a troca mais cobrada.',
      '**ITCMD de bem móvel:** a redação antiga dizia “Estado onde se processar o inventário”. A atual (EC 132/2023) diz “Estado onde era domiciliado o *de cujus*”. Leia com atenção qual redação a questão usa.',
      '**ITCMD × ITBI:** herança e doação (gratuitas) → ITCMD, estadual. Compra e venda de imóvel (onerosa, inter vivos) → ITBI, municipal.',
      '**Marco temporal:** o edital de 2022 é anterior à EC 132/2023. Um edital novo pode cobrar a redação atual; questões antigas usam a anterior. Esta aula indica sempre de qual redação se trata.',
    ],
  },
  explicacoesAlternativas: [
    'Pense em endereços. O imóvel “mora” onde está construído, então o ITCMD dele vai para aquele Estado. O dinheiro e as ações não têm endereço físico; por isso a Constituição usa o endereço da pessoa: de quem faleceu ou de quem doou.',
    'Lembre do “Senado com teto e piso”: no ITCMD, o Senado põe um TETO (alíquota máxima) para a herança não ficar pesada demais; no IPVA, põe um PISO (alíquota mínima) para os Estados não entrarem numa guerra de IPVA barato.',
    'Para o ICMS, pense numa escada descendo: 2029 (90%), 2030 (80%), 2031 (70%), 2032 (60%) e, em 2033, o degrau some. O espaço passa a ser do IBS, que Estados e Municípios dividem.',
  ],
  exemplos: [
    '**Imóvel em outro Estado:** morador de SP deixa casa na Bahia → o ITCMD da casa é da Bahia.',
    '**Doação de dinheiro:** pai que mora em MG doa dinheiro ao filho que mora na BA → o ITCMD é de MG (domicílio do doador).',
    '**IPVA de lancha:** com a EC 132/2023, a lancha de passeio entra no campo do IPVA, salvo as exceções previstas (como embarcações de pesca).',
    '**Compra de apartamento:** quem compra paga ITBI ao Município, não ITCMD ao Estado.',
  ],
  analogia: {
    situacao: 'Cartas que o correio entrega pelo endereço certo.',
    conceito: 'A regra de qual Estado cobra o ITCMD.',
    correspondencias: [
      ['Endereço da casa', 'Estado da situação do imóvel (bens imóveis)'],
      ['Endereço de quem faleceu', 'Estado do domicílio do de cujus (bens móveis, títulos e créditos)'],
      ['Endereço de quem envia o presente', 'Estado do domicílio do doador (doação de bens móveis)'],
      ['Carta para o exterior, com regras próprias', 'Casos com elemento no exterior, regulados por lei complementar'],
    ],
    limites: 'Uma carta tem um só endereço; uma herança pode ter vários bens, e cada um segue a sua regra (o imóvel vai para um Estado e o dinheiro, para outro). Além disso, as regras de endereço mudaram com a EC 132/2023, e as questões antigas podem usar a redação anterior.',
  },
  definicao: {
    titulo: 'Texto constitucional',
    itens: [
      'Art. 155: compete aos Estados e ao DF instituir impostos sobre I — transmissão causa mortis e doação, de quaisquer bens ou direitos; II — operações relativas à circulação de mercadorias e prestações de serviços de transporte interestadual e intermunicipal e de comunicação; III — propriedade de veículos automotores.',
      'Art. 155, § 1º, I e II (EC 132/2023): ITCMD de bens imóveis compete ao Estado da situação do bem; de bens móveis, títulos e créditos, ao Estado onde era domiciliado o de cujus, ou tiver domicílio o doador.',
      'Art. 155, § 1º, IV e VI: alíquotas máximas fixadas pelo Senado; será progressivo em razão do valor do quinhão, do legado ou da doação.',
      'Art. 155, § 6º: IPVA com alíquotas mínimas fixadas pelo Senado; poderá ter alíquotas diferenciadas em função do tipo, do valor, da utilização e do impacto ambiental; incidirá sobre veículos automotores terrestres, aquáticos e aéreos, com exceções.',
      'ADCT, art. 129 (EC 132/2023): ficam extintos, a partir de 2033, os impostos dos arts. 155, II (ICMS), e 156, III (ISS).',
    ],
  },
  exemploResolvido: {
    enunciado: 'Situação inicial: Dona Maria morava na BA; deixou um apartamento em PE, dinheiro no banco e um barco de passeio; o inventário corre em SP. Qual Estado cobra o ITCMD de cada bem? E o barco paga IPVA?',
    passos: [
      '**Dados.** Domicílio da falecida: BA. Imóvel: PE. Dinheiro e barco: bens móveis. Inventário: SP.',
      '**O que se quer.** O Estado competente para o ITCMD de cada bem e se o barco entra no IPVA.',
      '**Regra e por que usar.** Art. 155, § 1º, I e II (redação atual) e § 6º, III.',
      '**Apartamento:** imóvel → Estado da situação do bem: **Pernambuco**.',
      '**Dinheiro e barco (na herança):** bens móveis → Estado onde era domiciliada a falecida: **Bahia**. São Paulo (inventário) era o critério antigo. **IPVA do barco:** com a EC 132/2023, veículos aquáticos entram no IPVA; um barco de passeio não está entre as exceções citadas.',
      '**Conferência.** Dois Estados recebem ITCMD (PE e BA), cada um pela sua regra; SP não recebe nada pela redação atual.',
    ],
  },
  exercicioAcompanhado: 'aula-trib07-q1',
  exercicioIndependente: 'aula-trib07-q2',
  exercicioExtra: 'aula-trib07-q3',
  errosFrequentes: [
    ['Trocar máximas e mínimas do Senado.', 'ITCMD: máximas. IPVA: mínimas.'],
    ['Aplicar a regra do domicílio a imóveis.', 'Imóvel: Estado da situação do bem.'],
    ['Usar o local do inventário com a redação nova.', 'Desde a EC 132/2023: domicílio do de cujus.'],
    ['Confundir ITCMD com ITBI.', 'ITCMD: herança e doação, estadual. ITBI: transmissão onerosa de imóvel, municipal.'],
    ['Dizer que o ICMS já foi extinto.', 'Redução de 2029 a 2032; extinção a partir de 2033.'],
  ],
  explique: 'Com suas palavras: por que o ITCMD de um imóvel e o de uma conta bancária, deixados pela mesma pessoa, podem ir para Estados diferentes?',
  revisao: [
    ['Quais são os três impostos estaduais?', 'ICMS, ITCMD e IPVA.'],
    ['ITCMD de imóvel compete a qual Estado?', 'Ao Estado da situação do bem.'],
    ['O Senado fixa alíquotas máximas ou mínimas do IPVA?', 'Mínimas.'],
    ['Quando o ICMS será extinto?', 'A partir de 2033, depois de reduções entre 2029 e 2032.'],
    ['De volta à situação inicial: quais Estados cobram o ITCMD de Dona Maria?', 'Pernambuco (apartamento) e Bahia (dinheiro e barco, pelo domicílio dela). São Paulo, pela redação atual, não.'],
  ],
  referencias: FONTES,
};
