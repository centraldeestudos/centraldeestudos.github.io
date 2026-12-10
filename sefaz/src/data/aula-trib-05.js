// Aula completa — TRIB-05 Limitações ao poder de tributar: legalidade, irretroatividade e anterioridades.
// Estado editorial: "em_revisao" = conferida pelo autor contra o texto da CF no Planalto; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'Constituição da República Federativa do Brasil de 1988 (texto compilado)', autor: 'Presidência da República — Planalto', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', publicacao: 'texto compilado', consulta: CONSULTA, trechos: 'Art. 150, I (legalidade), II (isonomia), III, a (irretroatividade), b (anterioridade anual), c (noventena, incluída pela EC 42/2003), IV (vedação ao confisco) e § 1º (exceções, redação da EC 42/2003); art. 153, § 1º (alteração de alíquotas de II, IE, IPI e IOF pelo Executivo); art. 195, § 6º (contribuições sociais: 90 dias, sem anterioridade anual); arts. 148, I, 153, 154, II, 155, III e 156, I (identificação dos tributos citados).' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra o texto da CF em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TRIB-05', versao: 1,
};
const SKILL = 'trib-anterioridade';
const base = { skill: SKILL, disciplina: 'TRIB', topico: 'TRIB-05', versao: 1, autoria: AUTORIA };

export const QUESTOES_TRIB05 = [
  {
    ...base, id: 'aula-trib05-q1',
    enunciado: 'Uma lei estadual que aumenta a alíquota do ICMS é publicada em 20 de dezembro de 2026. Considerando as anterioridades do art. 150, III, b e c, da Constituição, o aumento pode ser cobrado',
    pistas: [
      'Pista 1: o ICMS não está em nenhuma das listas de exceção do art. 150, § 1º: valem as duas anterioridades.',
      'Pista 2: a anual proíbe cobrar no mesmo ano da publicação; a noventena exige 90 dias desde a publicação.',
      'Pista 3: as duas precisam ser respeitadas ao mesmo tempo: vale a data que vier por último.',
    ],
    simples: 'Regra geral: espere o ano seguinte E os 90 dias; vale o que acabar depois.',
    alternativas: [
      { texto: 'a partir de 1º de janeiro de 2027, pois basta mudar o exercício financeiro.', comentario: 'Incorreta. Em 1º de janeiro ainda não se passaram 90 dias da publicação. A alínea c manda observar os 90 dias junto com a alínea b.' },
      { texto: 'imediatamente, pois o ICMS é exceção às duas anterioridades.', comentario: 'Incorreta. As exceções às duas anterioridades são empréstimo compulsório de calamidade ou guerra, II, IE, IOF e imposto extraordinário de guerra. O ICMS não está entre elas.' },
      { texto: 'a partir de 1º de janeiro de 2028, pois a lei foi publicada no fim do ano.', comentario: 'Incorreta. Não é preciso esperar um ano inteiro: basta outro exercício financeiro e o fim dos 90 dias.' },
      { texto: 'somente depois de decorridos 90 dias da publicação, o que ocorre em março de 2027, já no exercício seguinte.', correta: true, comentario: 'Correta. Pela alínea b, só no exercício seguinte (2027). Pela alínea c, só depois de 90 dias da publicação (20/12/2026 + 90 dias = março de 2027). Vale a data posterior.' },
      { texto: 'somente depois de 90 dias contados de 1º de janeiro de 2027.', comentario: 'Incorreta. Os 90 dias contam da data de publicação da lei, não do início do ano.' },
    ],
  },
  {
    ...base, id: 'aula-trib05-q2',
    enunciado: 'Uma lei federal publicada em 30 de dezembro de 2026 aumenta um tributo e pode ser aplicada já a partir de 1º de janeiro de 2027, sem esperar 90 dias. Pela Constituição, esse tributo pode ser o',
    pistas: [
      'Pista 1: o tributo precisa respeitar a anterioridade anual (esperou virar o ano) mas NÃO a noventena.',
      'Pista 2: procure na lista de exceções da alínea c (noventena) um imposto que não está na lista da alínea b (anual).',
      'Pista 3: é o imposto sobre a renda (art. 153, III).',
    ],
    simples: 'IR: espera o ano seguinte, mas não precisa dos 90 dias. IPI: o contrário.',
    alternativas: [
      { texto: 'IPI, que é exceção às duas anterioridades.', comentario: 'Incorreta. O IPI é exceção só à anual: precisa esperar os 90 dias (está na lista da alínea b, não na da alínea c).' },
      { texto: 'imposto sobre a renda, que respeita a anterioridade anual mas é exceção à noventena.', correta: true, comentario: 'Correta. O art. 150, § 1º, coloca o art. 153, III (renda) entre as exceções à alínea c, mas não entre as exceções à alínea b. Por isso, basta o exercício seguinte.' },
      { texto: 'ICMS, porque é imposto sobre consumo.', comentario: 'Incorreta. O ICMS segue as duas anterioridades: precisaria esperar os 90 dias.' },
      { texto: 'ITCMD, porque incide sobre heranças.', comentario: 'Incorreta. O ITCMD não está entre as exceções e segue as duas anterioridades.' },
      { texto: 'contribuição social para a seguridade social, que só respeita a anterioridade anual.', comentario: 'Incorreta. É o contrário: pelo art. 195, § 6º, essas contribuições exigem 90 dias e não se sujeitam à anterioridade anual.' },
    ],
  },
  {
    ...base, id: 'aula-trib05-q3',
    enunciado: 'Sobre o princípio da legalidade tributária na Constituição, é correto afirmar que',
    pistas: [
      'Pista 1: art. 150, I: é vedado exigir ou aumentar tributo sem lei que o estabeleça.',
      'Pista 2: existe uma exceção para a ALTERAÇÃO DE ALÍQUOTAS de alguns impostos federais.',
      'Pista 3: art. 153, § 1º: impostos dos incisos I, II, IV e V, nas condições e nos limites da lei.',
    ],
    simples: 'Tributo se cria e se aumenta por lei; só as alíquotas de II, IE, IPI e IOF podem ser alteradas pelo Executivo, dentro dos limites da lei.',
    alternativas: [
      { texto: 'o Poder Executivo pode, por decreto, aumentar a alíquota de qualquer imposto, desde que respeite a noventena.', comentario: 'Incorreta. A faculdade do art. 153, § 1º, vale só para os impostos de importação, exportação, IPI e IOF, nas condições e limites da lei.' },
      { texto: 'tributos podem ser criados por decreto estadual, desde que publicados no Diário Oficial.', comentario: 'Incorreta. O art. 150, I, veda exigir ou aumentar tributo sem lei que o estabeleça.' },
      { texto: 'é facultado ao Poder Executivo, atendidas as condições e os limites estabelecidos em lei, alterar as alíquotas dos impostos de importação, exportação, sobre produtos industrializados e sobre operações financeiras.', correta: true, comentario: 'Correta. É a redação do art. 153, § 1º (incisos I, II, IV e V do art. 153).' },
      { texto: 'a lei pode alcançar fatos geradores anteriores à sua vigência, desde que aumente a arrecadação.', comentario: 'Incorreta. A irretroatividade (art. 150, III, a) veda cobrar tributos em relação a fatos geradores anteriores à vigência da lei que os instituiu ou aumentou.' },
      { texto: 'a legalidade impede qualquer tributo com efeito de confisco, mas permite tratamento desigual entre contribuintes equivalentes.', comentario: 'Incorreta. O confisco é vedado pelo inciso IV, e o tratamento desigual entre contribuintes em situação equivalente é vedado pelo inciso II (isonomia).' },
    ],
  },
];

// ---------- Calculadora de anterioridade ----------
// anual = submete-se ao art. 150, III, b; noventena = submete-se ao art. 150, III, c (ou art. 195, § 6º).
export const TRIBUTOS_ANT = [
  { id: 'icms', nome: 'ICMS (aumento de alíquota)', anual: true, noventena: true, base: 'Regra geral do art. 150, III, b e c.' },
  { id: 'ipva-aliq', nome: 'IPVA (aumento de alíquota)', anual: true, noventena: true, base: 'Regra geral: só a fixação da base de cálculo do IPVA é exceção à noventena.' },
  { id: 'ipva-base', nome: 'IPVA (fixação da base de cálculo)', anual: true, noventena: false, base: 'Art. 150, § 1º: a noventena não se aplica à fixação da base de cálculo do imposto do art. 155, III.' },
  { id: 'iptu-base', nome: 'IPTU (fixação da base de cálculo)', anual: true, noventena: false, base: 'Art. 150, § 1º: a noventena não se aplica à fixação da base de cálculo do imposto do art. 156, I.' },
  { id: 'itcmd', nome: 'ITCMD', anual: true, noventena: true, base: 'Regra geral do art. 150, III, b e c.' },
  { id: 'ir', nome: 'Imposto sobre a renda', anual: true, noventena: false, base: 'Art. 150, § 1º: o art. 153, III é exceção só à noventena.' },
  { id: 'ipi', nome: 'IPI', anual: false, noventena: true, base: 'Art. 150, § 1º: o art. 153, IV é exceção só à anterioridade anual.' },
  { id: 'iof', nome: 'IOF', anual: false, noventena: false, base: 'Art. 150, § 1º: o art. 153, V é exceção às duas anterioridades.' },
  { id: 'ii', nome: 'Imposto de importação', anual: false, noventena: false, base: 'Art. 150, § 1º: o art. 153, I é exceção às duas anterioridades.' },
  { id: 'ec', nome: 'Empréstimo compulsório (calamidade ou guerra)', anual: false, noventena: false, base: 'Art. 150, § 1º: o art. 148, I é exceção às duas anterioridades.' },
  { id: 'cs', nome: 'Contribuição social da seguridade (art. 195)', anual: false, noventena: true, base: 'Art. 195, § 6º: exige 90 dias e não se aplica a anterioridade anual.' },
];

const pad = (n) => String(n).padStart(2, '0');
function somaDias(iso, n) { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
// Convenção didática: exclui-se o dia da publicação; a cobrança é possível no dia seguinte ao 90º dia.
export function dataMinima(tributo, publicacao) {
  const ano = Number(publicacao.slice(0, 4));
  const pelaAnual = tributo.anual ? `${ano + 1}-01-01` : publicacao;
  const pelaNoventena = tributo.noventena ? somaDias(publicacao, 91) : publicacao;
  const data = pelaAnual > pelaNoventena ? pelaAnual : pelaNoventena;
  const motivo = !tributo.anual && !tributo.noventena ? 'imediata' : pelaAnual === pelaNoventena ? 'ambas' : pelaAnual > pelaNoventena ? 'anual' : 'noventena';
  return { data, pelaAnual, pelaNoventena, motivo };
}
export const fmtBR = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
export { pad };

export const AULA_TRIB05 = {
  id: 'trib-05-anterioridade',
  disciplina: 'TRIB',
  topico: 'TRIB-05',
  skill: SKILL,
  titulo: 'Limitações ao poder de tributar: legalidade e anterioridades',
  subtitulo: 'Quando uma lei nova de tributo já pode ser cobrada, e as exceções que a banca adora',
  duracaoMin: 18,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'anterioridade',
  desafioTitulo: 'Legalidade e suas exceções',
  objetivo: 'Aplicar legalidade, irretroatividade, anterioridade anual e noventena para decidir a partir de quando um tributo criado ou aumentado pode ser cobrado, reconhecendo as exceções da Constituição.',
  preRequisitos: [
    { titulo: 'Exercício financeiro e publicação da lei', texto: 'No Brasil, o exercício financeiro coincide com o ano civil (1º de janeiro a 31 de dezembro). A lei passa a existir para todos quando é publicada no Diário Oficial. As regras desta aula comparam a data de publicação com a data da cobrança.' },
  ],
  situacao: 'Em dezembro, a Assembleia aprova uma lei que aumenta o ICMS, publicada no dia 20. O governo quer cobrar a nova alíquota já no dia 1º de janeiro. Pode? E se fosse um aumento do IPI, ou do imposto de renda, a resposta mudaria? Ao fim da aula, você vai calcular a data sozinho.',
  camadas: {
    zero: [
      'A Constituição protege o contribuinte de surpresas. Ela proíbe que União, Estados, DF e Municípios criem ou aumentem tributos sem **lei** (**legalidade**), cobrem por fatos que aconteceram **antes** da lei (**irretroatividade**) ou cobrem **de repente** (**anterioridades**).',
      'São duas “esperas”. A **anterioridade anual** proíbe cobrar no **mesmo ano** em que a lei foi publicada. A **noventena** proíbe cobrar antes de passarem **90 dias** da publicação. Na regra geral, valem as duas ao mesmo tempo, e prevalece a que terminar **depois**.',
      'Alguns tributos precisam de agilidade (guerra, calamidade, regulação da economia) e por isso são **exceções** a uma ou às duas esperas. Saber essas exceções é o que mais cai.',
    ],
    melhor: [
      '**Art. 150, I (legalidade):** é vedado exigir ou aumentar tributo sem lei que o estabeleça. Exceção constitucional: o Executivo pode **alterar as alíquotas** de II, IE, IPI e IOF, nas condições e limites da lei (art. 153, § 1º).',
      '**Art. 150, III, a (irretroatividade):** não se cobra tributo sobre fato gerador ocorrido antes do início da vigência da lei que o instituiu ou aumentou.',
      '**Exceção só à anual** (precisa dos 90 dias): **IPI**. As **contribuições sociais da seguridade** seguem a mesma lógica por outra norma: o art. 195, § 6º, exige os 90 dias e afasta a anterioridade anual.',
      '**Exceções só à noventena** (precisam esperar o ano seguinte): **imposto sobre a renda** e a **fixação da base de cálculo do IPVA e do IPTU**.',
      '**Exceções às duas:** empréstimo compulsório de calamidade ou guerra (art. 148, I), **II**, **IE**, **IOF** e imposto extraordinário de guerra (art. 154, II).',
    ],
    prova: [
      '**Tabela para memorizar:** nenhuma espera: EC-calamidade/guerra, II, IE, IOF, IEG. Só 90 dias: IPI e contribuições sociais (art. 195). Só o ano seguinte: IR e a base de cálculo de IPVA e IPTU. As duas: todos os demais (ICMS, ITCMD, ISS, alíquota do IPVA…).',
      '**Pegadinha do IPVA:** a exceção à noventena é só a **fixação da base de cálculo** (o valor venal). Aumento de **alíquota** de IPVA segue as duas anterioridades.',
      '**Os 90 dias contam da publicação**, não de 1º de janeiro. Lei publicada em dezembro empurra a cobrança para março ou abril do ano seguinte.',
      '**Outras limitações do art. 150:** isonomia (inciso II), vedação ao confisco (inciso IV), não limitar o tráfego por tributos interestaduais ou intermunicipais, ressalvado o pedágio (inciso V), e as imunidades (inciso VI), estas com redação alterada pela EC 132/2023 nas alíneas sobre templos e entidades religiosas.',
      '**Princípios novos (art. 145, §§ 3º e 4º, EC 132/2023):** o Sistema Tributário Nacional deve observar a **simplicidade**, a **transparência**, a **justiça tributária**, a **cooperação** e a **defesa do meio ambiente**; e as alterações na legislação tributária buscarão **atenuar efeitos regressivos**.',
    ],
  },
  explicacoesAlternativas: [
    'Pense num aviso de reajuste de aluguel com duas regras de contrato: o reajuste só vale no ano seguinte, e o inquilino precisa ser avisado com 90 dias de antecedência. Se o aviso chega em dezembro, o reajuste não vale em janeiro: só depois dos 90 dias. A Constituição faz o mesmo com os tributos.',
    'Lembre pela finalidade. II, IE e IOF servem para regular a economia rapidamente, por isso escapam das duas esperas. Guerra e calamidade não podem esperar. O IR é anual por natureza, então escapa só dos 90 dias.',
    'Faça sempre duas contas: “quando começa o ano seguinte?” e “quando terminam os 90 dias?”. Risque a conta que o tributo não precisa fazer (exceções) e fique com a data mais distante entre as que sobraram.',
  ],
  exemplos: [
    '**ICMS** aumentado por lei publicada em 10 de outubro: o ano seguinte começa em 1º de janeiro, e os 90 dias terminam no início de janeiro. Vale a data mais tardia entre as duas.',
    '**IPI** aumentado em 10 de outubro: não precisa esperar o ano seguinte, só os 90 dias, então já pode ser cobrado em janeiro.',
    '**IR** aumentado por lei publicada em 31 de dezembro: pode valer em 1º de janeiro, porque escapa da noventena.',
    '**IOF** aumentado por decreto dentro dos limites da lei: pode ser cobrado imediatamente (exceção às duas anterioridades e à legalidade estrita quanto às alíquotas).',
  ],
  analogia: {
    situacao: 'O reajuste do aluguel com duas cláusulas: só no ano seguinte e com aviso prévio de 90 dias.',
    conceito: 'Anterioridade anual e noventena.',
    correspondencias: [
      ['Contrato de aluguel', 'Constituição (limites ao poder de tributar)'],
      ['“Reajuste só no ano seguinte”', 'Anterioridade anual (art. 150, III, b)'],
      ['“Aviso com 90 dias de antecedência”', 'Noventena (art. 150, III, c)'],
      ['Vale a cláusula que terminar por último', 'As duas devem ser observadas: prevalece a data mais tardia'],
      ['Cláusulas especiais para emergências', 'Exceções do art. 150, § 1º'],
    ],
    limites: 'Num aluguel, as partes negociam as cláusulas; na tributação, as regras e as exceções estão na Constituição e não se negociam. Além disso, o aviso do aluguel é feito ao inquilino; a noventena conta da publicação da lei, mesmo que o contribuinte não tenha lido. E a analogia não explica a legalidade (exigir lei), que não tem paralelo com o aviso.',
  },
  definicao: {
    titulo: 'Texto constitucional (art. 150)',
    itens: [
      'I — é vedado exigir ou aumentar tributo sem lei que o estabeleça.',
      'III, a — cobrar tributos em relação a fatos geradores ocorridos antes do início da vigência da lei que os houver instituído ou aumentado.',
      'III, b — cobrar tributos no mesmo exercício financeiro em que haja sido publicada a lei que os instituiu ou aumentou.',
      'III, c — cobrar tributos antes de decorridos noventa dias da data em que haja sido publicada a lei que os instituiu ou aumentou, observado o disposto na alínea b.',
      '§ 1º — a vedação da alínea b não se aplica aos tributos dos arts. 148, I, 153, I, II, IV e V, e 154, II; a vedação da alínea c não se aplica aos dos arts. 148, I, 153, I, II, III e V, e 154, II, nem à fixação da base de cálculo dos impostos dos arts. 155, III, e 156, I.',
    ],
  },
  exemploResolvido: {
    enunciado: 'Uma lei publicada em 15 de setembro de 2026 aumenta (1) o IPI e (2) o ITCMD. A partir de quando cada aumento pode ser cobrado?',
    passos: [
      '**Dados.** Publicação em 15/09/2026. Dois tributos: IPI e ITCMD.',
      '**O que se quer.** A data mínima de cobrança de cada um.',
      '**Regra e por que usar.** Art. 150, III, b e c, com as exceções do § 1º. O IPI é exceção só à anual; o ITCMD não é exceção a nenhuma.',
      '**IPI:** basta a noventena. 15/09 mais 90 dias cai em meados de dezembro de **2026**. Pode ser cobrado ainda em 2026.',
      '**ITCMD:** precisa das duas. O ano seguinte começa em **01/01/2027**; os 90 dias terminam em dezembro de 2026. Vale a data mais tardia: **01/01/2027**.',
      '**Conferência.** O IPI escapa da espera do ano; o ITCMD não. A data do ITCMD é posterior à do IPI, como esperado.',
    ],
  },
  exercicioAcompanhado: 'aula-trib05-q1',
  exercicioIndependente: 'aula-trib05-q2',
  exercicioExtra: 'aula-trib05-q3',
  errosFrequentes: [
    ['Contar os 90 dias a partir de 1º de janeiro.', 'Contam da publicação da lei.'],
    ['Dizer que o IPI é exceção às duas anterioridades.', 'É exceção só à anual: precisa dos 90 dias.'],
    ['Dizer que o IR precisa dos 90 dias.', 'O IR é exceção à noventena, mas precisa esperar o ano seguinte.'],
    ['Estender a exceção do IPVA à alíquota.', 'Só a fixação da base de cálculo do IPVA (e do IPTU) escapa da noventena.'],
    ['Achar que o Executivo pode alterar alíquota de qualquer imposto.', 'Só de II, IE, IPI e IOF, nas condições e limites da lei (art. 153, § 1º).'],
  ],
  explique: 'Com suas palavras: por que um aumento de ICMS publicado em dezembro não pode ser cobrado em janeiro, mas um aumento de imposto de renda publicado na mesma data pode?',
  revisao: [
    ['O que proíbe a anterioridade anual?', 'Cobrar no mesmo exercício financeiro em que a lei foi publicada.'],
    ['De quando se contam os 90 dias da noventena?', 'Da data de publicação da lei.'],
    ['Quais tributos são exceção às duas anterioridades?', 'Empréstimo compulsório de calamidade ou guerra, II, IE, IOF e imposto extraordinário de guerra.'],
    ['IPI e contribuições sociais da seguridade: qual espera exigem?', 'Só os 90 dias.'],
    ['De volta à situação inicial: o aumento do ICMS publicado em 20 de dezembro pode valer em 1º de janeiro?', 'Não. Precisa também dos 90 dias, então só a partir de março. Um aumento de IPI também esperaria os 90 dias; um de IR valeria em 1º de janeiro.'],
  ],
  referencias: FONTES,
};
