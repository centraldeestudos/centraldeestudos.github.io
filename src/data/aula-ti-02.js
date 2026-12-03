// Aula completa — TI-02 Gestão de processos de negócio: BPMN (eventos, atividades e gateways).
// Estado editorial: "em_revisao" = conferida pelo autor contra a especificação; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'Business Process Model and Notation (BPMN), Version 2.0.2', autor: 'Object Management Group (OMG) — formal/2013-12-09', url: 'https://www.omg.org/spec/BPMN/2.0.2/PDF', publicacao: 'dezembro de 2013', consulta: CONSULTA, trechos: '7.3.1 (conceito de token/ficha); 10.4 (evento de início: círculo de linha fina simples; intermediário: linha fina dupla; fim: linha grossa simples); 10.6.2 a 10.6.4 (gateway exclusivo com marcador “X” opcional, inclusivo com “O”, paralelo com “+”); 13.4 (Tabelas 13.2 e 13.3: semântica de execução dos gateways exclusivo e inclusivo; paralelo cria caminhos sem verificar condições e espera todos os fluxos de entrada).' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra a especificação em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TI-02', versao: 1,
};
const SKILL = 'ti-bpmn';
const base = { skill: SKILL, disciplina: 'TI', topico: 'TI-02', versao: 1, autoria: AUTORIA };

export const QUESTOES_TI02 = [
  {
    ...base, id: 'aula-ti02-q1',
    enunciado: 'Num processo de restituição, um gateway exclusivo (XOR) tem três saídas: “valor > 5.000” (avaliada primeiro), “valor > 1.000” (avaliada em segundo) e um fluxo padrão. Para um pedido de R$ 8.000, segundo a semântica da BPMN 2.0.2,',
    pistas: [
      'Pista 1: no gateway exclusivo, cada ficha segue por exatamente UM caminho.',
      'Pista 2: as condições são avaliadas em ordem; a primeira verdadeira decide.',
      'Pista 3: 8.000 > 5.000 é verdadeiro e é a primeira condição. As outras nem são avaliadas.',
    ],
    simples: 'XOR: um caminho só, o da primeira condição verdadeira (ou o padrão, se nenhuma for).',
    alternativas: [
      { texto: 'a ficha segue pelas duas saídas com condição verdadeira, pois 8.000 é maior que 5.000 e que 1.000.', comentario: 'Incorreta. Isso seria o gateway inclusivo (OR). No exclusivo, a ficha vai para exatamente uma saída.' },
      { texto: 'a ficha segue pelo fluxo padrão, pois há mais de uma condição verdadeira.', comentario: 'Incorreta. O fluxo padrão só é usado se NENHUMA condição for verdadeira.' },
      { texto: 'a ficha segue apenas pela saída “valor > 5.000”, a primeira condição verdadeira na ordem de avaliação.', correta: true, comentario: 'Correta. Pela Tabela 13.2, as condições são avaliadas em ordem; a primeira que dá verdadeiro determina o fluxo, e nenhuma outra é avaliada depois.' },
      { texto: 'a ficha segue pelas três saídas, porque o gateway exclusivo não avalia condições.', comentario: 'Incorreta. Quem envia fichas para todas as saídas sem avaliar condições é o gateway paralelo (AND).' },
      { texto: 'o processo para com erro, pois duas condições verdadeiras são proibidas no XOR.', comentario: 'Incorreta. A exceção só ocorre quando TODAS as condições são falsas e não existe fluxo padrão.' },
    ],
  },
  {
    ...base, id: 'aula-ti02-q2',
    enunciado: 'Sobre o gateway paralelo (marcador “+”) na BPMN 2.0.2, é correto afirmar que',
    pistas: [
      'Pista 1: “paralelo” quer dizer que os caminhos acontecem ao mesmo tempo.',
      'Pista 2: na divisão, ele não pergunta nada: todas as saídas recebem ficha.',
      'Pista 3: na junção, ele espera chegar ficha de TODAS as entradas.',
    ],
    simples: 'AND: divide para todos sem perguntar e, na junção, espera todos chegarem.',
    alternativas: [
      { texto: 'avalia as condições de cada saída e ativa só as verdadeiras.', comentario: 'Incorreta. Isso descreve o gateway inclusivo. O paralelo não verifica condições.' },
      { texto: 'na junção, segue adiante assim que chega a primeira ficha, sem esperar as demais.', comentario: 'Incorreta. Esse é o comportamento de passagem do exclusivo. O paralelo espera todos os fluxos de entrada.' },
      { texto: 'tem como marcador um “X” dentro do losango.', comentario: 'Incorreta. O “X” é o marcador do exclusivo (opcional). O paralelo usa obrigatoriamente o sinal de mais (“+”).' },
      { texto: 'só pode ser usado para dividir o fluxo, nunca para juntá-lo.', comentario: 'Incorreta. A especificação diz que o paralelo serve para criar E para sincronizar (combinar) fluxos paralelos.' },
      { texto: 'cria caminhos paralelos sem verificar condições, enviando uma ficha a cada saída, e na junção espera todos os fluxos de entrada antes de seguir.', correta: true, comentario: 'Correta. Seção 10.6.4: o gateway paralelo cria caminhos paralelos sem verificar condições, cada fluxo de saída recebe uma ficha, e, para os fluxos de entrada, ele espera todos antes de disparar a saída.' },
    ],
  },
  {
    ...base, id: 'aula-ti02-q3',
    enunciado: 'Um gateway inclusivo (marcador “O”) tem as saídas A (“há débito de ICMS”), B (“há débito de IPVA”), C (“contribuinte é MEI”) e um fluxo padrão. Para um caso em que A e B são verdadeiras e C é falsa, a ficha segue por',
    pistas: [
      'Pista 1: no inclusivo, TODAS as condições são avaliadas, sem ordem obrigatória.',
      'Pista 2: cada condição verdadeira recebe uma ficha.',
      'Pista 3: o fluxo padrão só entra se nenhuma condição for verdadeira.',
    ],
    simples: 'OR: segue por todas as saídas verdadeiras (uma ou mais); padrão só se nenhuma for.',
    alternativas: [
      { texto: 'A e B.', correta: true, comentario: 'Correta. Pela Tabela 13.3, todas as condições são avaliadas e, para cada uma verdadeira, uma ficha deve seguir pelo respectivo fluxo. Como há verdadeiras, o padrão não é usado.' },
      { texto: 'apenas A, porque é a primeira condição verdadeira.', comentario: 'Incorreta. “Só a primeira verdadeira” é a regra do exclusivo. No inclusivo, a avaliação nem precisa seguir uma ordem.' },
      { texto: 'A, B, C e o padrão, porque o inclusivo ativa todas as saídas.', comentario: 'Incorreta. Ativar todas sem condição é o paralelo. O inclusivo só ativa as verdadeiras.' },
      { texto: 'apenas o fluxo padrão, porque há mais de uma condição verdadeira.', comentario: 'Incorreta. O padrão é usado se e somente se nenhuma condição for verdadeira.' },
      { texto: 'nenhuma saída: o gateway lança uma exceção.', comentario: 'Incorreta. A exceção ocorre quando todas as condições são falsas e não há fluxo padrão.' },
    ],
  },
];

// ---------- Simulador de gateways ----------
// Saídas na ordem de avaliação. A última é o fluxo padrão (sem condição).
export const SAIDAS_SIM = [
  { id: 'aud', rotulo: 'Análise do auditor', cond: 'valor acima de R$ 5.000' },
  { id: 'doc', rotulo: 'Pedir documentos', cond: 'documentos incompletos' },
  { id: 'fis', rotulo: 'Cruzar com a fiscalização', cond: 'contribuinte com pendência' },
  { id: 'pad', rotulo: 'Aprovação automática', cond: null },
];

// Regras da BPMN 2.0.2 (Tabelas 13.2 e 13.3; seção 10.6.4). `verdade` = { aud: bool, doc: bool, fis: bool }
export function rotear(tipo, verdade) {
  const comCond = SAIDAS_SIM.filter((s) => s.cond);
  if (tipo === 'and') return { saidas: SAIDAS_SIM.map((s) => s.id), erro: false };
  if (tipo === 'xor') {
    const prim = comCond.find((s) => verdade[s.id]);
    return { saidas: [prim ? prim.id : 'pad'], erro: false };
  }
  const v = comCond.filter((s) => verdade[s.id]).map((s) => s.id);
  return { saidas: v.length ? v : ['pad'], erro: false };
}

export const GATEWAYS = {
  xor: { nome: 'Exclusivo (XOR)', marca: 'X', regra: 'Avalia as condições em ordem e envia a ficha só pela primeira verdadeira. Se nenhuma for verdadeira, usa o fluxo padrão.', juncao: 'Na junção, deixa passar cada ficha que chega, sem esperar as outras.' },
  or: { nome: 'Inclusivo (OR)', marca: 'O', regra: 'Avalia todas as condições e envia uma ficha por cada saída verdadeira (uma ou mais). Se nenhuma for verdadeira, usa o fluxo padrão.', juncao: 'Na junção, espera as fichas dos caminhos que foram ativados.' },
  and: { nome: 'Paralelo (AND)', marca: '+', regra: 'Não avalia condições: envia uma ficha para cada saída, ao mesmo tempo.', juncao: 'Na junção, espera chegar ficha de todas as entradas antes de seguir.' },
};

export const SIMBOLOS = [
  { id: 'ini', nome: 'Evento de início', desc: 'Círculo de linha fina simples: onde o processo começa.' },
  { id: 'int', nome: 'Evento intermediário', desc: 'Círculo de linha fina dupla: algo que acontece no meio do processo.' },
  { id: 'fim', nome: 'Evento de fim', desc: 'Círculo de linha grossa simples: onde o processo termina.' },
  { id: 'ati', nome: 'Atividade (tarefa)', desc: 'Retângulo de cantos arredondados: um trabalho realizado.' },
  { id: 'xor', nome: 'Gateway exclusivo', desc: 'Losango com “X” (marcador opcional): um caminho só.' },
  { id: 'and', nome: 'Gateway paralelo', desc: 'Losango com “+”: todos os caminhos ao mesmo tempo.' },
  { id: 'or', nome: 'Gateway inclusivo', desc: 'Losango com “O”: um ou mais caminhos, conforme as condições.' },
];

export const AULA_TI02 = {
  id: 'ti-02-bpmn',
  disciplina: 'TI',
  topico: 'TI-02',
  skill: SKILL,
  titulo: 'BPMN: eventos, atividades e gateways',
  subtitulo: 'Lendo um diagrama de processo como a banca cobra: para onde vai a ficha?',
  duracaoMin: 17,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'gateways',
  desafioTitulo: 'Inclusivo: quantos caminhos?',
  objetivo: 'Reconhecer os elementos básicos da BPMN (eventos, atividades, fluxos e gateways) e prever por quais caminhos o processo segue em gateways exclusivo, inclusivo e paralelo.',
  preRequisitos: [
    { titulo: 'Processo de negócio', texto: 'Processo de negócio é uma sequência de atividades que entrega um resultado, como “analisar um pedido de restituição”. Modelar o processo é desenhá-lo para que todos entendam do mesmo jeito. A BPMN é a notação padrão para esse desenho, mantida pela OMG (versão 2.0.2, de 2013).' },
  ],
  situacao: 'Um pedido de restituição de imposto chega à Secretaria. Às vezes ele vai só para o auditor; às vezes precisa, ao mesmo tempo, de documentos e de um cruzamento com a fiscalização; às vezes é aprovado direto. Como desenhar essas regras para que ninguém as interprete de um jeito diferente? Ao fim da aula, você vai saber qual losango usar em cada caso.',
  camadas: {
    zero: [
      'Um diagrama BPMN é como um mapa do trabalho. Os **eventos** (círculos) marcam o que acontece: início, algo no meio ou fim. As **atividades** (retângulos arredondados) são os trabalhos feitos. As **setas** de fluxo de sequência mostram a ordem.',
      'Os **gateways** são os losangos: pontos onde o caminho se **divide** ou se **junta**. O símbolo dentro do losango diz a regra: **X** (exclusivo), **+** (paralelo) ou **O** (inclusivo).',
      'Para ler o diagrama, a especificação usa a ideia de uma **ficha** (token): o evento de início cria uma ficha, ela percorre as setas e acaba consumida num evento de fim. Perguntar “para onde vai a ficha?” é o jeito mais seguro de responder às questões.',
    ],
    melhor: [
      '**Eventos:** o de início é um círculo de **linha fina simples**; o intermediário, de **linha fina dupla**; o de fim, de **linha grossa simples**.',
      '**Gateway exclusivo (XOR, “X”):** é a “bifurcação na estrada”: só um caminho é seguido. As condições são avaliadas **em ordem**; a primeira verdadeira decide. Se nenhuma for verdadeira, vai pelo **fluxo padrão**. Sem padrão e sem condição verdadeira, ocorre uma exceção. O marcador “X” é opcional.',
      '**Gateway inclusivo (OR, “O”):** avalia **todas** as condições (sem ordem obrigatória) e envia uma ficha por **cada** condição verdadeira: um ou mais caminhos. O padrão só entra se nenhuma for verdadeira. Na junção, espera os caminhos que foram ativados.',
      '**Gateway paralelo (AND, “+”):** cria caminhos paralelos **sem verificar condições**: todas as saídas recebem ficha. Na junção, **espera todas** as entradas antes de seguir.',
    ],
    prova: [
      '**Quadro-resumo:** XOR = um caminho (o primeiro verdadeiro). OR = um ou mais (todos os verdadeiros). AND = todos, sem condição.',
      '**Fluxo padrão:** usado somente quando nenhuma condição é verdadeira (no XOR e no OR). O AND não tem condições, então não tem padrão.',
      '**Junções:** AND espera todos; XOR deixa passar cada ficha; OR espera os ramos ativados. Usar um XOR para juntar ramos criados por um AND faz a atividade seguinte rodar mais de uma vez: um erro clássico de modelagem.',
      '**Marcadores:** “X” no exclusivo é opcional (e um diagrama deve ser consistente no uso dele); “+” no paralelo e “O” no inclusivo são obrigatórios.',
    ],
  },
  explicacoesAlternativas: [
    'Pense num cruzamento com placas. XOR: “vire à direita OU siga em frente”, e você escolhe um. OR: um ônibus de excursão que se divide em grupos para cada atração escolhida pela turma. AND: uma mudança em que uma equipe embala a cozinha e outra o quarto ao mesmo tempo, e o caminhão só sai quando as duas terminam.',
    'Use a ficha como uma moeda que anda pelo diagrama. No XOR, a moeda escolhe um caminho. No OR, ela se “copia” para cada condição verdadeira. No AND, ela se copia para todos os caminhos. Nas junções, conte quantas moedas precisam chegar.',
    'Leia o losango em voz alta. “X”: “um ou outro”. “O”: “um, outro ou os dois”. “+”: “todos”.',
  ],
  exemplos: [
    '**XOR:** “O pedido está completo?” Sim → analisar; Não → pedir documentos. Nunca as duas coisas.',
    '**OR:** “Quais tributos têm débito?” ICMS e/ou IPVA: cada débito encontrado abre um caminho de cobrança.',
    '**AND:** ao abrir uma empresa, o cadastro estadual e o municipal correm ao mesmo tempo, e a liberação final espera os dois.',
    '**Fluxo padrão:** num XOR de valores, “acima de 5.000” vai ao auditor, “acima de 1.000” ao supervisor, e o padrão (os demais) segue para aprovação automática.',
  ],
  analogia: {
    situacao: 'O trajeto de uma encomenda num centro de distribuição, com bifurcações de esteiras.',
    conceito: 'A ficha (token) percorrendo os fluxos e os gateways.',
    correspondencias: [
      ['A encomenda na esteira', 'A ficha (token) no fluxo de sequência'],
      ['Desvio que manda para uma única esteira', 'Gateway exclusivo (XOR)'],
      ['Separar itens para cada setor que pediu', 'Gateway inclusivo (OR)'],
      ['Copiar a nota para todos os setores ao mesmo tempo', 'Gateway paralelo (AND)'],
      ['Mesa de conferência que espera todos os volumes', 'Junção paralela, que espera todas as entradas'],
    ],
    limites: 'Uma encomenda física não se multiplica; a ficha da BPMN pode se dividir em várias. A ficha também é só um conceito para explicar o comportamento: a especificação diz que nenhuma ferramenta é obrigada a implementar tokens de verdade. E o diagrama não mostra tempo: “paralelo” significa que os caminhos não dependem um do outro, não que terminam juntos.',
  },
  definicao: {
    titulo: 'Definições técnicas (BPMN 2.0.2)',
    itens: [
      'Evento de início: indica onde o processo começa; círculo de linha fina simples. Evento intermediário: linha fina dupla. Evento de fim: linha grossa simples.',
      'Gateway exclusivo: cada ficha que chega ativa o gateway e é roteada para exatamente um dos fluxos de saída; as condições são avaliadas em ordem e a primeira verdadeira decide; se nenhuma for verdadeira, usa o fluxo padrão; sem padrão, há exceção (Tabela 13.2).',
      'Gateway inclusivo: todas as condições são avaliadas, sem ordem obrigatória; para cada condição verdadeira, uma ficha deve seguir pelo fluxo respectivo; se nenhuma for verdadeira, usa o padrão (Tabela 13.3).',
      'Gateway paralelo: cria caminhos paralelos sem verificar condições, e cada fluxo de saída recebe uma ficha; para os fluxos de entrada, espera todos antes de disparar a saída (10.6.4).',
    ],
  },
  exemploResolvido: {
    enunciado: 'Um processo tem um gateway paralelo dividindo em “Pedir documentos” e “Cruzar com a fiscalização”. Depois, os dois ramos chegam a um gateway que leva a “Emitir parecer”. Que tipo de gateway deve fazer a junção, e por quê?',
    passos: [
      '**Dados.** A divisão é paralela: as duas atividades recebem uma ficha cada.',
      '**O que se quer.** O gateway de junção correto antes de “Emitir parecer”.',
      '**Regra e por que usar.** Na junção, o paralelo espera todas as entradas; o exclusivo deixa passar cada ficha que chega.',
      '**Aplicando.** Com um paralelo na junção, “Emitir parecer” só começa quando as duas fichas chegam: uma vez, com tudo pronto.',
      '**E se fosse exclusivo?** Cada ficha passaria sozinha, e “Emitir parecer” rodaria duas vezes, uma delas sem o resultado do outro ramo.',
      '**Conferência.** Resposta: junção paralela (“+”). Divisão AND pede junção AND.',
    ],
  },
  exercicioAcompanhado: 'aula-ti02-q1',
  exercicioIndependente: 'aula-ti02-q2',
  exercicioExtra: 'aula-ti02-q3',
  errosFrequentes: [
    ['Achar que o XOR segue por todas as condições verdadeiras.', 'No XOR, só a primeira verdadeira na ordem de avaliação.'],
    ['Usar o fluxo padrão quando há condição verdadeira.', 'O padrão só entra quando nenhuma condição é verdadeira.'],
    ['Pensar que o paralelo avalia condições.', 'O AND manda ficha para todas as saídas, sem perguntar nada.'],
    ['Juntar ramos paralelos com XOR.', 'A atividade seguinte rodaria várias vezes; junte AND com AND.'],
    ['Trocar os círculos dos eventos.', 'Início: linha fina; intermediário: dupla; fim: grossa.'],
  ],
  explique: 'Com suas palavras: qual é a diferença entre o gateway exclusivo e o inclusivo? Dê um exemplo do seu dia a dia para cada um.',
  revisao: [
    ['Quantos caminhos o gateway exclusivo ativa?', 'Exatamente um: o da primeira condição verdadeira, ou o padrão.'],
    ['Quando o fluxo padrão é usado?', 'Somente quando nenhuma condição é verdadeira.'],
    ['O que o gateway paralelo faz na junção?', 'Espera as fichas de todas as entradas antes de seguir.'],
    ['Como se desenha o evento de fim?', 'Círculo de linha grossa simples.'],
    ['De volta à situação inicial: qual losango usar quando o pedido precisa, ao mesmo tempo, de documentos e de cruzamento?', 'Gateway paralelo (“+”) se sempre forem os dois; inclusivo (“O”) se cada um depender de uma condição.'],
  ],
  referencias: FONTES,
};
