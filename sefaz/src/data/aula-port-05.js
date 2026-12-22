// Aula completa — PORT-05 Convenções da escrita: crase.
// Estado editorial: "em_revisao" = conferida pelo autor contra as fontes; revisão humana PENDENTE.

const CONSULTA = '2026-12-01';
const FONTES = [
  { titulo: 'Manual de Comunicação do Senado Federal — Estilo: Crase', autor: 'Senado Federal (Secretaria de Comunicação Social)', url: 'https://www12.senado.leg.br/manualdecomunicacao/estilos/crase', publicacao: 'página on-line, sem data indicada', consulta: CONSULTA, trechos: 'Definição; “use crase” (itens 1 a 5, inclusive troca pelo masculino e troca de “a” por “para”); “não ocorre crase” (itens 1 a 5); crase facultativa; paralelismo em enumerações.' },
  { titulo: 'Conheça as regras da crase', autor: 'Agência Câmara de Notícias (Câmara dos Deputados)', url: 'https://www.camara.leg.br/noticias/66100-conheca-as-regras-da-crase/', publicacao: '14/06/2005 (texto com base no dicionário Michaelis)', consulta: CONSULTA, trechos: 'Ocorrência (horas, aquele/aquilo, locuções femininas, moda/maneira); casos sem crase (masculino, infinitivo, cidade, pronomes, “uma”, plural só com preposição, numerais, casa, terra); facultativa (nome próprio feminino, possessivo, “até”).' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra as fontes em 01/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'PORT-05', versao: 1,
};
const SKILL = 'port-crase';
const base = { skill: SKILL, disciplina: 'PORT', topico: 'PORT-05', versao: 1, autoria: AUTORIA };

export const QUESTOES_PORT05 = [
  {
    ...base, id: 'aula-port05-q1',
    enunciado: 'Assinale a frase em que o acento grave (crase) está empregado corretamente.',
    pistas: [
      'Pista 1: a crase só existe quando há preposição “a” + artigo “a”. Procure palavras que NÃO aceitam o artigo “a”.',
      'Pista 2: verbo no infinitivo, palavra masculina, artigo indefinido “uma” e pronome indefinido não recebem crase.',
      'Pista 3: faça o teste do masculino: “entregues à diretora” → “entregues ao diretor”.',
    ],
    simples: 'Troque a palavra feminina por uma masculina: se aparecer “ao”, há crase.',
    alternativas: [
      { texto: 'Ela passou a tarde à ler o relatório.', comentario: 'Incorreta. Antes de verbo no infinitivo (“ler”) não há artigo, então não há crase: “a ler”.' },
      { texto: 'O fiscal dirigiu-se à uma contribuinte do setor.', comentario: 'Incorreta. “Uma” é artigo indefinido e não se junta ao artigo “a”: “dirigiu-se a uma contribuinte”.' },
      { texto: 'Os documentos foram entregues à diretora do setor.', correta: true, comentario: 'Correta. “Entregar” pede a preposição “a”, e “diretora” aceita o artigo “a”. Teste: “entregues ao diretor”. Como aparece “ao”, no feminino é “à”.' },
      { texto: 'A multa será paga à prazo.', comentario: 'Incorreta. “Prazo” é palavra masculina; antes dela não existe artigo “a”. O certo é “a prazo”.' },
      { texto: 'O auditor fez a pergunta à todos.', comentario: 'Incorreta. “Todos” é masculino e indefinido: não aceita o artigo “a”. O certo é “a todos”.' },
    ],
  },
  {
    ...base, id: 'aula-port05-q2',
    enunciado: 'Complete as lacunas: “O secretário referiu-se ___ medidas aprovadas e ___ cidades atendidas e, em seguida, voltou ___ falar sobre o orçamento.”',
    pistas: [
      'Pista 1: quem se refere, refere-se A alguma coisa. Depois veja se as palavras aceitam o artigo “as”.',
      'Pista 2: numa enumeração com a mesma função, mantenha a mesma estrutura nos dois itens (paralelismo).',
      'Pista 3: antes de verbo no infinitivo (“falar”) não há crase.',
    ],
    simples: 'Preposição “a” + artigo “as” = “às”. Antes de verbo, só “a”.',
    alternativas: [
      { texto: 'as — as — à', comentario: 'Incorreta. Faltou a preposição exigida por “referir-se a” nas duas primeiras lacunas, e há crase indevida antes do infinitivo “falar”.' },
      { texto: 'à — à — a', comentario: 'Incorreta. “Medidas” e “cidades” estão no plural: o artigo é “as”, então a fusão é “às”, não “à”.' },
      { texto: 'às — as — a', comentario: 'Incorreta. Quebra o paralelismo: “cidades atendidas” também é complemento de “referiu-se a” e aceita o artigo “as”, logo é “às cidades”.' },
      { texto: 'às — às — a', correta: true, comentario: 'Correta. “Referir-se a” + “as medidas” = “às medidas”; o mesmo vale para “às cidades” (mesma função, mesma estrutura). Antes do infinitivo “falar”, só a preposição: “a falar”.' },
      { texto: 'às — às — à', comentario: 'Incorreta. As duas primeiras estão certas, mas antes de verbo no infinitivo não há crase: “voltou a falar”.' },
    ],
  },
  {
    ...base, id: 'aula-port05-q3',
    enunciado: 'Considere o uso do acento grave nas frases:\nI. Ele sonha viajar à Roma antiga dos livros de história.\nII. Ela viajou à Roma na semana passada.\nIII. Entreguei o convite à Paula.\nO acento está empregado de forma ACEITÁVEL pela norma em:',
    pistas: [
      'Pista 1: nome de cidade normalmente não aceita artigo. Teste: “voltei DE Roma” (sem artigo) → “fui A Roma”.',
      'Pista 2: mas, se a cidade vier com um modificador (“Roma antiga dos livros”), o artigo aparece, e a crase também.',
      'Pista 3: antes de nome próprio de pessoa, no feminino, a crase é facultativa.',
    ],
    simples: 'Cidade sem modificador: sem crase. Com modificador: crase. Nome de pessoa: facultativa.',
    alternativas: [
      { texto: 'I e III, apenas.', correta: true, comentario: 'Correta. Em I, “Roma” vem com modificador (“antiga dos livros de história”) e aceita artigo: há crase. Em III, antes de nome próprio feminino, a crase é facultativa, então “à Paula” é aceitável. Em II, sem modificador, o certo é “a Roma”.' },
      { texto: 'I, apenas.', comentario: 'Incorreta. A frase III também está aceitável: antes de nome próprio feminino, a crase é facultativa (“à Paula” ou “a Paula”).' },
      { texto: 'II, apenas.', comentario: 'Incorreta. Em II não há artigo antes de “Roma” sem modificador. Teste do “para”: “viajou para Roma”, e não “para a Roma”. Logo, “a Roma”, sem acento.' },
      { texto: 'I, II e III.', comentario: 'Incorreta. A frase II está errada: cidade sem modificador não recebe crase.' },
      { texto: 'II e III, apenas.', comentario: 'Incorreta. A frase II está errada e a frase I está correta (há modificador, então há artigo e crase).' },
    ],
  },
];

// Visual interativo: laboratório da crase.
export const FRASES_CRASE = [
  { antes: 'O projeto impõe restrições', depois: 'propaganda de bebidas.', opcoes: ['a', 'à'], certo: 'à', teste: 'Troca pelo masculino: “restrições AO consumo”. Apareceu “ao”, então há preposição + artigo.', regra: 'Palavra feminina que aceita artigo, depois de termo que pede “a”.' },
  { antes: 'Ela começou', depois: 'estudar para o concurso.', opcoes: ['a', 'à'], certo: 'a', teste: '“Estudar” é verbo no infinitivo: verbos não aceitam artigo.', regra: 'Antes de verbo no infinitivo, não há crase.' },
  { antes: 'Em visita', depois: 'Bahia, o grupo conheceu o Pelourinho.', opcoes: ['a', 'à'], certo: 'à', teste: 'Troca pelo “para”: “foi PARA A Bahia”. O artigo aparece, então há crase.', regra: 'Lugar que aceita artigo (a Bahia): crase.' },
  { antes: 'O deputado chegou', depois: 'Rondônia ontem.', opcoes: ['a', 'à'], certo: 'a', teste: 'Troca pelo “para”: “chegou PARA Rondônia” (sem “a”). Só há a preposição.', regra: 'Lugar que não aceita artigo: sem crase.' },
  { antes: 'A reunião começa', depois: '15h.', opcoes: ['a', 'as', 'às'], certo: 'às', teste: 'Troca por uma hora no masculino: “AO meio-dia”. Na indicação de horas, há crase.', regra: 'Horas determinadas: às 15h, à meia-noite.' },
  { antes: 'O fiscal dirigiu-se', depois: 'uma contribuinte.', opcoes: ['a', 'à'], certo: 'a', teste: '“Uma” é artigo indefinido; não cabe outro artigo “a” junto dele.', regra: 'Antes de “uma”, não há crase.' },
  { antes: 'Refiro-me', depois: 'relatório de ontem.', opcoes: ['aquele', 'àquele'], certo: 'àquele', teste: '“Referir-se A” + “aquele” = “àquele”. A preposição se funde com o “a” inicial do pronome.', regra: 'Preposição “a” + aquele, aquela, aquilo: crase.' },
  { antes: 'Comprou o carro', depois: 'prazo.', opcoes: ['a', 'à'], certo: 'a', teste: '“Prazo” é masculino; antes dele não há artigo “a”.', regra: 'Antes de palavra masculina, não há crase.' },
];

export const AULA_PORT05 = {
  id: 'port-05-crase',
  disciplina: 'PORT',
  topico: 'PORT-05',
  skill: SKILL,
  titulo: 'Crase sem decoreba',
  subtitulo: 'Quando o “a” ganha acento grave e como testar em segundos',
  duracaoMin: 15,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'crase',
  desafioTitulo: 'Cidades, modificadores e nomes próprios',
  objetivo: 'Decidir quando usar o acento grave, testando a frase pela troca por uma palavra masculina ou pelo “para”, e reconhecer os casos proibidos e facultativos mais cobrados.',
  preRequisitos: [
    { titulo: 'Preposição e artigo', texto: 'Preposição é a palavrinha que liga termos e indica relação: “vou A escola”, “gosto DE café”. Artigo definido é o “o / a / os / as” que vem antes do substantivo: “A escola”, “O mercado”. A crase acontece quando uma preposição “a” encontra um artigo “a”.' },
  ],
  situacao: 'Num aviso da escola está escrito: “Os pais devem comparecer à reunião às 19h; a entrada será liberada à partir das 18h30”. Uma dessas três crases está errada. Qual? Guarde sua aposta: no fim da aula, você confere.',
  camadas: {
    zero: [
      '**Crase** é o encontro de dois “a”: a **preposição** “a” e o **artigo** “a”. Os dois viram um só, marcado com o **acento grave** (à). Fale em voz alta “vou a a feira”: soa repetido, por isso juntamos em “vou à feira”.',
      'Para ter crase, precisam acontecer duas coisas ao mesmo tempo: (1) uma palavra antes **pede a preposição “a”** (ir a, referir-se a, entregar a); (2) a palavra depois **aceita o artigo “a”** (a feira, a diretora).',
      'Como o artigo “a” é feminino, a crase quase sempre aparece antes de **palavras femininas**. Antes de palavra masculina, verbo ou “uma”, não há artigo “a”, então não há crase.',
    ],
    melhor: [
      '**Teste do masculino:** troque a palavra feminina por uma masculina parecida. Se aparecer “**ao**”, havia crase: “restrições à propaganda” → “restrições ao consumo” (Senado).',
      '**Teste do “para”:** troque a preposição “a” por “para”. Se aparecer “para **a**”, há crase: “foi para a Bahia” → “em visita à Bahia”. Se ficar só “para”, não há: “foi para Rondônia” → “em visita a Rondônia” (Senado).',
      '**Também há crase:** com aquele, aquela e aquilo (“àquele”); em horas determinadas (“às 3h”, “à meia-noite”); em locuções com palavra feminina (“às pressas”, “à medida que”); e com “moda” ou “maneira” subentendida (“bife à milanesa”).',
      '**Não há crase:** antes de masculino, infinitivo, “uma”, pronomes pessoais e de tratamento (“a ela”, “a Vossa Excelência”), pronomes indefinidos (“a qualquer pessoa”) e relativos (“a que”, “a quem”). Também não há com palavra no plural precedida só do “a” (“vai a reuniões”) nem em expressões repetidas (“cara a cara”).',
      '**É facultativa:** antes de nome próprio feminino de pessoa (“à Paula” ou “a Paula”), antes de pronome possessivo feminino (“à sua mãe” ou “a sua mãe”) e depois de “até” (“até à praia” ou “até a praia”).',
    ],
    prova: [
      'As bancas adoram cidades: sem modificador, **sem** crase (“vou a Curitiba”). Com modificador, **com** crase (“vou à Curitiba dos pinheirais”). O mesmo vale para “casa” (“voltou a casa” × “foi à casa de Pedro”).',
      '**Paralelismo:** numa enumeração, quem tem a mesma função mantém a mesma estrutura: “referiu-se à educação, à infraestrutura e à saúde” (Senado).',
      'Em questões de reescrita, pergunte sempre se a troca mudou a preposição ou o artigo. Trocar “a reunião” por “o encontro” mostra o que estava escondido: “à reunião” → “ao encontro”.',
      '**Divergência registrada:** nas locuções “à vista” e “à distância”, o Manual do Senado usa o acento “por clareza”, enquanto o texto da Agência Câmara indica “a vista”, sem acento. Se a banca cobrar, ela costuma deixar claro qual critério usa; as questões desta aula não dependem dessa divergência.',
    ],
  },
  explicacoesAlternativas: [
    'Pense em dois ímãs com a mesma letra: a preposição “a”, que vem da palavra anterior, e o artigo “a”, que vem com a palavra seguinte. Quando os dois aparecem, eles grudam e viram “à”. Se faltar um dos ímãs (palavra masculina, verbo, cidade sem artigo), não há o que grudar.',
    'Em vez de decorar listas, faça uma pergunta só: “Nesta posição, uma palavra masculina pediria AO?”. Se sim, é “à”. Se pediria só “a” (ou nada), não tem acento.',
    'Leia a frase com “para”. “Fui para a feira” tem “para a”, então “fui à feira”. “Fui para Paris” tem só “para”, então “fui a Paris”.',
  ],
  exemplos: [
    '“Obedeça **às** regras do edital.” Teste: “obedeça **aos** regulamentos”. Apareceu “aos”, então “às”.',
    '“O curso começa **às** 8h e termina **ao** meio-dia.” Horas determinadas recebem crase; meio-dia é masculino (“ao”).',
    '“Ficaram frente **a** frente.” Expressão com palavra repetida: sem crase.',
    '“Entregou o recado **a** ela.” Pronome pessoal não aceita artigo: sem crase.',
  ],
  analogia: {
    situacao: 'Duas peças de encaixe com a mesma forma: uma vem de quem “pede” (verbo ou nome) e a outra vem com a palavra seguinte.',
    conceito: 'A crase como fusão da preposição “a” com o artigo “a”.',
    correspondencias: [
      ['Peça que vem da palavra anterior', 'Preposição “a” exigida por um termo (ir a, entregar a)'],
      ['Peça que vem com a palavra seguinte', 'Artigo “a” da palavra feminina (a feira)'],
      ['As duas encaixam e viram uma peça só', 'a + a = à (acento grave)'],
      ['Falta uma das peças', 'Sem crase: masculino, verbo, cidade sem artigo, “uma”'],
    ],
    limites: 'A comparação explica o caso principal, mas não cobre tudo. Em “àquele”, a preposição se funde com o início de um pronome, não com um artigo. Nas locuções como “à noite” e “à mão”, o Senado usa o acento por clareza, mesmo sem uma fusão evidente. E nos casos facultativos (“à Paula” ou “a Paula”) quem decide se a segunda peça existe é o uso do artigo antes do nome.',
  },
  definicao: {
    titulo: 'Definição técnica',
    itens: [
      'Crase: contração da preposição “a” com outro “a”, que pode ser artigo definido ou pronome demonstrativo (aquela, aquele, aquilo). É indicada pelo acento grave (Senado).',
      'Condição: o termo regente exige a preposição “a” e o termo seguinte admite o artigo definido feminino “a(s)”.',
      'Crase proibida: antes de palavra masculina, verbo no infinitivo, artigo indefinido, pronomes pessoais, de tratamento, indefinidos e relativos (que, quem, cuja).',
      'Crase facultativa: antes de nome próprio feminino, de pronome possessivo feminino e depois da preposição “até”.',
    ],
  },
  exemploResolvido: {
    enunciado: 'Decida o acento: “O servidor dedicou-se ___ análise dos processos e, depois, passou ___ redigir o parecer.”',
    passos: [
      '**Dados.** Há duas lacunas. Na primeira, “dedicar-se” pede a preposição “a”. Na segunda, “passar a” vem antes do verbo “redigir”.',
      '**O que se quer.** Saber se cada lacuna é “a” ou “à”.',
      '**Regra e por que usar.** Crase = preposição “a” + artigo “a”. O teste do masculino revela se o artigo existe.',
      '**Primeira lacuna.** “Dedicou-se ___ estudo” → “dedicou-se AO estudo”. Apareceu “ao”, então no feminino é “à análise”.',
      '**Segunda lacuna.** Antes de verbo no infinitivo não há artigo, então é só a preposição: “passou a redigir”.',
      '**Conferência.** Resposta: “dedicou-se à análise” e “passou a redigir”. Lendo com masculino e com verbo, os resultados batem.',
    ],
  },
  exercicioAcompanhado: 'aula-port05-q1',
  exercicioIndependente: 'aula-port05-q2',
  exercicioExtra: 'aula-port05-q3',
  errosFrequentes: [
    ['Pôr crase antes de verbo (“começou à estudar”).', 'Verbo não aceita artigo: “começou a estudar”.'],
    ['Pôr crase antes de palavra masculina (“à prazo”, “à pé”).', 'Sem artigo feminino, sem crase: “a prazo”, “a pé”.'],
    ['Usar “à” antes de “uma” ou de pronome pessoal (“à uma pessoa”, “à ela”).', 'Nenhum dos dois aceita o artigo “a”.'],
    ['Esquecer o plural na hora (“à 15h”).', 'Horas no plural pedem “às”: “às 15h”.'],
    ['Pôr crase antes de cidade sem modificador (“fui à Salvador”).', 'Teste do “para”: “fui para Salvador”. Logo, “fui a Salvador”.'],
  ],
  explique: 'Com suas palavras: quais são as duas condições para existir crase? Dê um exemplo seu com crase e outro sem.',
  revisao: [
    ['Qual teste rápido mostra se há crase antes de uma palavra feminina?', 'Trocar por uma masculina: se aparecer “ao”, há crase.'],
    ['Por que “vou a Rondônia” não tem crase, mas “vou à Bahia” tem?', 'Porque “Bahia” aceita artigo (“para a Bahia”) e “Rondônia” não (“para Rondônia”).'],
    ['Cite três casos em que a crase é proibida.', 'Antes de masculino, de verbo no infinitivo e de “uma” (também pronomes pessoais, de tratamento, indefinidos e relativos).'],
    ['Cite um caso de crase facultativa.', 'Antes de nome próprio feminino (“à Paula” ou “a Paula”), antes de possessivo feminino e depois de “até”.'],
    ['De volta à situação inicial: qual crase do aviso estava errada?', '“À partir”. “Partir” é verbo no infinitivo, então o certo é “a partir das 18h30”. “À reunião” (teste: “ao encontro”) e “às 19h” (hora determinada) estão certas.'],
  ],
  referencias: FONTES,
};
