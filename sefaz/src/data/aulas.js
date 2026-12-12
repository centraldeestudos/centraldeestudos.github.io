import { aplicarAprofundamento } from './aprofundar/index.js';
import { LABS } from './labs/index.js';
import { AULAS_IGUAL_L, QUESTOES_IGUAL_L } from './aulas-igual-lote.js';
import { AULAS_LTBA_L, QUESTOES_LTBA_L } from './aulas-ltba-lote.js';
import { AULAS_EST_L, QUESTOES_EST_L } from './aulas-est-lote.js';
import { AULAS_CONT_L, QUESTOES_CONT_L } from './aulas-cont-lote.js';
import { AULAS_TRIB_L, QUESTOES_TRIB_L } from './aulas-trib-lote.js';
import { AULAS_ADM_L, QUESTOES_ADM_L } from './aulas-adm-lote.js';
import { AULAS_CONST_L, QUESTOES_CONST_L } from './aulas-const-lote.js';
import { AULAS_PORT_L, QUESTOES_PORT_L } from './aulas-port-lote.js';
import { AULAS_RLM_L, QUESTOES_RLM_L } from './aulas-rlm-lote.js';
import { AULAS_GEST_L2, QUESTOES_GEST_L2 } from './aulas-gest-lote2.js';
import { AULA_GEST06, AULA_GEST04, QUESTOES_GEST06, QUESTOES_GEST04 } from './aulas-gest-lote.js';
import { AULA_TI01, AULA_TI04, AULA_TI08, QUESTOES_TI01, QUESTOES_TI04, QUESTOES_TI08 } from './aulas-ti-lote.js';
import { AULA_TI10, QUESTOES_TI10 } from './aula-ti-10.js';
import { AULA_TRIB07, QUESTOES_TRIB07 } from './aula-trib-07.js';
import { AULA_TRIB05, QUESTOES_TRIB05 } from './aula-trib-05.js';
import { AULA_TRIB04, QUESTOES_TRIB04 } from './aula-trib-04.js';
import { AULA_TI05, QUESTOES_TI05 } from './aula-ti-05.js';
import { AULA_TI02, QUESTOES_TI02 } from './aula-ti-02.js';
import { AULA_TI11, QUESTOES_TI11 } from './aula-ti-11.js';
import { AULA_TI07, QUESTOES_TI07 } from './aula-ti-07.js';
import { AULA_TI03, QUESTOES_TI03 } from './aula-ti-03.js';
import { AULA_TI12, QUESTOES_TI12 } from './aula-ti-12.js';
import { AULA_TI09, QUESTOES_TI09 } from './aula-ti-09.js';
import { AULA_PORT05, QUESTOES_PORT05 } from './aula-port-05.js';
import { AULA_CONST02, QUESTOES_CONST02 } from './aula-const-02.js';
// Aulas completas (padrão do "prompt mestre"): três camadas, comparação com limites, visual interativo,
// exercícios com pistas, erros frequentes, explicação pelo aluno, revisão e referências rastreáveis.
// Estado editorial: "em_revisao" = rascunho conferido pelo autor contra a fonte; revisão humana PENDENTE.

const FONTE_UFMG = {
  titulo: 'Lógica Proposicional (slides da disciplina Matemática Discreta)',
  autor: 'Mário S. Alvim — DCC/UFMG',
  url: 'https://homepages.dcc.ufmg.br/~msalvim/courses/mat-disc/Aula01_Logica_Proposicional%5b2x2%5d.pdf',
  publicacao: '2016/02',
  consulta: '2026-12-01',
  trechos: 'Slides 16–17 (ou exclusivo), 18–24 (condicional: tabela, hipótese/conclusão, formas de leitura), 25–26 (conversa, contrapositiva e inversa), 27–28 (bicondicional), 43 (p → q ≡ ¬p ∨ q) e 51 (¬(p → q) ≡ p ∧ ¬q).',
};

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra a fonte em 01/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'RLM-01', versao: 1,
};

const SKILL = 'rlm-condicional';
const base = { skill: SKILL, disciplina: 'RLM', topico: 'RLM-01', versao: 1, autoria: AUTORIA };

export const QUESTOES_AULAS = [
  ...QUESTOES_IGUAL_L,
  ...QUESTOES_LTBA_L,
  ...QUESTOES_EST_L,
  ...QUESTOES_CONT_L,
  ...QUESTOES_TRIB_L,
  ...QUESTOES_ADM_L,
  ...QUESTOES_CONST_L,
  ...QUESTOES_PORT_L,
  ...QUESTOES_RLM_L,
  ...QUESTOES_GEST_L2,
  ...QUESTOES_GEST06, ...QUESTOES_GEST04,
  ...QUESTOES_TI01, ...QUESTOES_TI04, ...QUESTOES_TI08,
  ...QUESTOES_TI10,
  ...QUESTOES_TRIB07,
  ...QUESTOES_TRIB05,
  ...QUESTOES_TRIB04,
  ...QUESTOES_TI05,
  ...QUESTOES_TI02,
  ...QUESTOES_TI11,
  ...QUESTOES_TI07,
  ...QUESTOES_TI03,
  ...QUESTOES_TI12,
  ...QUESTOES_TI09,
  ...QUESTOES_PORT05,
  ...QUESTOES_CONST02,
  {
    ...base, id: 'aula-rlm01-q1',
    enunciado: 'Um professor promete: “Se a turma entregar o trabalho, então haverá revisão na sexta”. Em qual situação a promessa foi QUEBRADA (a frase é falsa)?',
    pistas: [
      'Pista 1: a frase tem a forma “se p, então q”. Quem é p e quem é q?',
      'Pista 2: p = “a turma entrega o trabalho”; q = “há revisão na sexta”.',
      'Pista 3: a condicional só é falsa em um caso: p verdadeiro e q falso.',
    ],
    simples: 'Promessa “se… então” só é quebrada quando a condição acontece e o prometido não acontece.',
    alternativas: [
      { texto: 'A turma não entregou o trabalho e não houve revisão.', comentario: 'Incorreta. Com p falso, a condicional é verdadeira, qualquer que seja q. O professor só prometeu algo para o caso de a turma entregar.' },
      { texto: 'A turma não entregou o trabalho, mas houve revisão.', comentario: 'Incorreta. p falso torna a condicional verdadeira. Fazer a revisão mesmo assim não desmente a promessa.' },
      { texto: 'A turma entregou o trabalho e não houve revisão.', correta: true, comentario: 'Correta. É o único caso em que p → q é falsa: p verdadeiro (entregou) e q falso (não houve revisão).' },
      { texto: 'A turma entregou o trabalho e houve revisão.', comentario: 'Incorreta. p verdadeiro e q verdadeiro: a promessa foi cumprida, a condicional é verdadeira.' },
      { texto: 'Em nenhuma delas, porque “se… então” nunca pode ser falsa.', comentario: 'Incorreta. A condicional pode ser falsa, mas só em um caso: antecedente verdadeiro e consequente falso.' },
    ],
  },
  {
    ...base, id: 'aula-rlm01-q2',
    enunciado: 'A negação lógica de “Se o contribuinte declarou, então ele recebeu o recibo” é:',
    pistas: [
      'Pista 1: negar é descrever o único caso em que a frase original é falsa.',
      'Pista 2: a condicional é falsa quando o antecedente acontece e o consequente não acontece.',
      'Pista 3: ¬(p → q) é equivalente a p ∧ ¬q: “p e não q”.',
    ],
    simples: 'Negar um “se… então” vira “aconteceu a condição E não aconteceu o resultado”.',
    alternativas: [
      { texto: 'Se o contribuinte não declarou, então ele não recebeu o recibo.', comentario: 'Incorreta. Essa é a inversa (¬p → ¬q). Ela não é a negação nem é equivalente à frase original.' },
      { texto: 'O contribuinte declarou e não recebeu o recibo.', correta: true, comentario: 'Correta. ¬(p → q) ≡ p ∧ ¬q: a condição aconteceu (declarou) e o resultado não (não recebeu o recibo).' },
      { texto: 'Se o contribuinte recebeu o recibo, então ele declarou.', comentario: 'Incorreta. Essa é a conversa (ou recíproca), q → p. Trocar a ordem não nega a frase.' },
      { texto: 'O contribuinte não declarou e recebeu o recibo.', comentario: 'Incorreta. Esse cenário (p falso) deixa a condicional verdadeira. Não serve como negação.' },
      { texto: 'Se o contribuinte não recebeu o recibo, então ele não declarou.', comentario: 'Incorreta. Essa é a contrapositiva (¬q → ¬p), que é EQUIVALENTE à frase original: diz a mesma coisa, não o contrário.' },
    ],
  },
  {
    ...base, id: 'aula-rlm01-q3',
    enunciado: 'Considere a proposição “Ser aprovado na prova é condição suficiente para ser nomeado”. Uma frase logicamente EQUIVALENTE a ela é:',
    pistas: [
      'Pista 1: “p é suficiente para q” significa “se p, então q”.',
      'Pista 2: p = “ser aprovado”; q = “ser nomeado”.',
      'Pista 3: a contrapositiva (¬q → ¬p) é a forma equivalente que troca e nega os dois lados.',
    ],
    simples: '“Suficiente” fica do lado do “se”. A frase equivalente troca os lados e nega os dois.',
    alternativas: [
      { texto: 'Se não foi aprovado, então não foi nomeado.', comentario: 'Incorreta. Essa é a inversa (¬p → ¬q). Ela não é equivalente: alguém poderia ser nomeado por outro caminho, e a frase original não proíbe isso.' },
      { texto: 'Se foi nomeado, então foi aprovado.', comentario: 'Incorreta. Essa é a conversa (q → p), que não é equivalente. Ela transformaria “suficiente” em “necessário”.' },
      { texto: 'Foi aprovado e não foi nomeado.', comentario: 'Incorreta. Essa é a negação da frase (p ∧ ¬q), o contrário do que ela afirma.' },
      { texto: 'Ser nomeado é condição suficiente para ser aprovado.', comentario: 'Incorreta. Isso é q → p (a conversa). Troca os papéis de condição e resultado.' },
      { texto: 'Se não foi nomeado, então não foi aprovado.', correta: true, comentario: 'Correta. É a contrapositiva ¬q → ¬p, equivalente a p → q. Na tabela-verdade, as duas têm a mesma coluna.' },
    ],
  },
];

export const AULAS = [
  {
    id: 'rlm-01-condicional',
    disciplina: 'RLM',
    topico: 'RLM-01',
    skill: SKILL,
    titulo: 'Conectivos lógicos e tabela-verdade',
    visual: 'tabela-verdade',
    desafioTitulo: 'Suficiente, necessário e equivalente',
    subtitulo: 'Quando uma frase com “e”, “ou” e “se… então” é verdadeira',
    duracaoMin: 15,
    estado: 'em_revisao',
    autoria: AUTORIA,
    objetivo: 'Decidir se uma frase composta é verdadeira ou falsa a partir das partes, negar uma condicional e reconhecer frases equivalentes.',
    preRequisitos: [
      { titulo: 'Proposição', texto: 'Proposição é uma frase que pode ser classificada como verdadeira (V) ou falsa (F), mas não as duas coisas ao mesmo tempo. “Salvador é a capital da Bahia” é proposição. “Feche a porta!” e “Que horas são?” não são: ordens e perguntas não são verdadeiras nem falsas.' },
    ],
    situacao: 'Sua mãe diz: “Se você arrumar o quarto, então pode sair no sábado”. No sábado, em que caso dá para dizer que ela mentiu? Guarde sua resposta: ao fim da aula, você vai conferir.',
    camadas: {
      zero: [
        'Frases como “chove **e** faz frio” são feitas de pedaços menores. Cada pedaço é uma proposição, e a palavra que junta os pedaços é o **conectivo**.',
        'O valor da frase inteira (V ou F) depende só do valor de cada pedaço e do conectivo usado. Não importa o assunto da frase.',
        'Os conectivos mais cobrados: **não** (negação), **e** (conjunção), **ou** (disjunção), **ou… ou…** (disjunção exclusiva), **se… então** (condicional) e **se e somente se** (bicondicional).',
        'A **tabela-verdade** é uma lista de todas as combinações possíveis de V e F dos pedaços, com o resultado da frase em cada uma. Com dois pedaços, são 4 linhas.',
      ],
      melhor: [
        '**E (p ∧ q)**: só é V quando os dois pedaços são V. Basta um F para tudo virar F.',
        '**Ou (p ∨ q)**: é V quando pelo menos um pedaço é V. Só é F quando os dois são F. Esse é o “ou inclusivo”: os dois podem ser verdade ao mesmo tempo.',
        '**Ou… ou… (p ⊕ q)**: é V quando exatamente um pedaço é V. Se os dois forem V, ela é F.',
        '**Se p, então q (p → q)**: só é F em um caso, p V e q F. Se p for F, a frase é V de qualquer jeito. p se chama **antecedente** (hipótese) e q, **consequente** (conclusão).',
        '**p se e somente se q (p ↔ q)**: é V quando os dois têm o mesmo valor (os dois V ou os dois F).',
      ],
      prova: [
        'A banca costuma trocar “se… então” por outras formas: “q se p”, “p somente se q”, “p é **suficiente** para q”, “q é **necessário** para p”, “q sempre que p”. Todas querem dizer p → q.',
        'Negação da condicional: ¬(p → q) ≡ **p ∧ ¬q** (“p e não q”). Não use outro “se… então” para negar.',
        'Equivalentes de p → q cobrados com frequência: a **contrapositiva** ¬q → ¬p e a forma **¬p ∨ q** (“não p ou q”).',
        'A **conversa** (q → p) e a **inversa** (¬p → ¬q) NÃO são equivalentes a p → q. Elas são as pegadinhas mais comuns.',
      ],
    },
    explicacoesAlternativas: [
      'Pense na condicional como uma regra de portaria: “Se tiver crachá, então entra”. A regra só é desrespeitada quando alguém TEM crachá e é barrado. Quem não tem crachá não está coberto pela regra: entrar ou não entrar não desmente nada.',
      'Olhe para o “e” como uma corrente: basta um elo fraco (um F) para ela arrebentar. O “ou” é como ter duas chaves para a mesma porta: basta uma funcionar (um V) para abrir.',
      'Outra forma de ver a condicional: p → q diz “não acontece p sem q”. Por isso ela equivale a “não p, ou q” (¬p ∨ q): ou a condição não ocorreu, ou o resultado ocorreu.',
    ],
    exemplos: [
      '“Se 2 + 2 = 5, então a Lua é de queijo.” Antecedente F, consequente F → a condicional é **V**. Estranho no português, correto na lógica: com antecedente falso, a condicional é sempre verdadeira.',
      '“Salvador fica na Bahia ou Recife fica na Bahia.” V ou F → **V**: no “ou”, basta um verdadeiro.',
      '“Ou hoje é sábado, ou hoje é domingo.” Num sábado: V e F, exatamente uma verdadeira → **V**. Numa segunda-feira: F e F → **F**.',
      '“O número é par se e somente se termina em 0, 2, 4, 6 ou 8.” Os dois lados têm sempre o mesmo valor → **V** para qualquer número inteiro.',
    ],
    analogia: {
      situacao: 'Uma promessa: “Se você me ajudar na mudança, eu pago o almoço”.',
      conceito: 'A condicional p → q.',
      correspondencias: [
        ['Você ajudar na mudança', 'p (antecedente)'],
        ['Eu pagar o almoço', 'q (consequente)'],
        ['Promessa cumprida', 'condicional verdadeira'],
        ['Você ajudou e eu não paguei', 'o único caso F: p V e q F'],
        ['Você não ajudou', 'p F: a promessa não foi testada, então não foi quebrada (condicional V)'],
      ],
      limites: 'Na vida real, uma promessa sugere causa e efeito, e pagar o almoço sem a ajuda pode parecer estranho. Na lógica não existe essa relação de causa: o valor de p → q depende só dos valores de p e q (fonte, slide 21). A comparação também não serve para o “ou” nem para o “e”.',
    },
    definicao: {
      titulo: 'Definição técnica',
      itens: [
        'Proposição composta: proposição formada por proposições simples ligadas por conectivos.',
        'Condicional (implicação) p → q: falsa quando p é verdadeira e q é falsa; verdadeira nos demais casos. p é a hipótese (antecedente ou premissa); q é a conclusão (consequente).',
        'Bicondicional p ↔ q: verdadeira quando p e q têm o mesmo valor-verdade; equivale a (p → q) ∧ (q → p).',
        'Disjunção exclusiva p ⊕ q: verdadeira quando exatamente uma das duas é verdadeira.',
        'Duas proposições são logicamente equivalentes (≡) quando têm o mesmo valor-verdade em todas as linhas da tabela.',
      ],
    },
    exemploResolvido: {
      enunciado: 'Negue a frase: “Se o sistema caiu, então o servidor foi reiniciado”.',
      passos: [
        '**Dados.** p = “o sistema caiu”; q = “o servidor foi reiniciado”. A frase é p → q.',
        '**O que se quer.** A negação: uma frase que é V exatamente quando a original é F.',
        '**Regra e por que usar.** p → q só é F quando p é V e q é F. Logo, a negação descreve esse caso: ¬(p → q) ≡ p ∧ ¬q.',
        '**Substituindo.** p ∧ ¬q = “o sistema caiu **e** o servidor **não** foi reiniciado”.',
        '**Conferência.** Na linha p = V, q = F, a original é F e a resposta é V; nas outras três linhas, a original é V e a resposta é F. Os valores são sempre opostos, então é a negação.',
      ],
    },
    exercicioAcompanhado: 'aula-rlm01-q1',
    exercicioIndependente: 'aula-rlm01-q2',
    exercicioExtra: 'aula-rlm01-q3',
    errosFrequentes: [
      ['Negar “se p, então q” com “se não p, então não q”.', 'Isso é a inversa, que não nega nem equivale à frase. A negação é “p e não q”.'],
      ['Achar que a condicional é falsa quando o antecedente é falso.', 'Com p falso, p → q é sempre verdadeira.'],
      ['Tratar “ou” como exclusivo sem a banca dizer.', 'Na lógica, “ou” é inclusivo (aceita os dois verdadeiros). O exclusivo vem como “ou… ou…” ou com aviso expresso.'],
      ['Confundir suficiente com necessário.', '“p é suficiente para q” = p → q. “p é necessário para q” = q → p.'],
      ['Achar que a conversa (q → p) é equivalente.', 'Só a contrapositiva (¬q → ¬p) é equivalente.'],
    ],
    explique: 'Com suas palavras: em que único caso uma frase “se… então” é falsa? Dê um exemplo seu, do seu dia a dia.',
    revisao: [
      ['“p ∧ q” é verdadeira quando…', '…p e q são verdadeiras ao mesmo tempo. Em qualquer outra combinação, é falsa.'],
      ['“p ∨ q” é falsa quando…', '…p e q são falsas. Basta uma verdadeira para a disjunção ser verdadeira.'],
      ['Qual é a negação de “Se chove, então levo guarda-chuva”?', '“Chove e não levo guarda-chuva” (p ∧ ¬q).'],
      ['Qual frase é equivalente a “Se estudo, então passo”?', '“Se não passo, então não estudo” (contrapositiva) ou “Não estudo ou passo” (¬p ∨ q).'],
      ['De volta à situação inicial: quando sua mãe mentiu?', 'Só se você arrumou o quarto e ela não deixou você sair. Se você não arrumou, ela pode deixar ou não sem mentir.'],
    ],
    referencias: [FONTE_UFMG],
  },
  AULA_CONST02,
  AULA_PORT05,
  AULA_TI09,
  AULA_TI12,
  AULA_TI03,
  AULA_TI07,
  AULA_TI11,
  AULA_TI02,
  AULA_TI05,
  AULA_TRIB04,
  AULA_TRIB05,
  AULA_TRIB07,
  AULA_TI10,
  AULA_TI01,
  AULA_TI04,
  AULA_TI08,
  AULA_GEST06,
  AULA_GEST04,
  ...AULAS_GEST_L2,
  ...AULAS_RLM_L,
  ...AULAS_PORT_L,
  ...AULAS_CONST_L,
  ...AULAS_ADM_L,
  ...AULAS_TRIB_L,
  ...AULAS_CONT_L,
  ...AULAS_EST_L,
  ...AULAS_IGUAL_L,
  ...AULAS_LTBA_L,
];

// Liga os exercícios interativos genéricos às aulas que ainda não tinham visual próprio.
aplicarAprofundamento(AULAS);
for (const a of AULAS) if (!a.visual && LABS[a.id]) { a.visual = 'lab'; a.lab = LABS[a.id]; }

export function aula(id) { return AULAS.find((a) => a.id === id); }
export function aulasDoTopico(topico) { return AULAS.filter((a) => a.topico === topico); }
