// Banco de treino — Estatística, parte 4 (22/12/2026): mais 30 questões autorais (270 → 300).
// Cada alternativa é "texto ~ comentário"; a primeira é a correta (a posição muda pela rotação do base.js).
import { criarTreino } from './base.js';

const t = criarTreino('EST');
const q = (id, topico, enunciado, simples, ...alts) => t(id, topico, enunciado, simples,
  alts.map((a, i) => { const [texto, com] = a.split(' ~ '); return [texto, `${i ? 'Incorreta' : 'Correta'}. ${com}`]; }));

export const TREINO_EST_4 = [
  // ---------- EST-01 · Dados ----------
  q('tr-est01-31', 'EST-01', 'Um cadastro traz: porte da empresa (micro, pequena, média, grande) e quantidade de filiais. As variáveis são, respectivamente,',
    'Porte tem ordem, mas não é número. Filiais se contam.',
    'qualitativa ordinal e quantitativa discreta. ~ O porte tem ordem, e filiais são contagem.', 'qualitativa nominal e quantitativa contínua. ~ O porte tem ordem, e filiais não são medida contínua.', 'quantitativa discreta e qualitativa ordinal. ~ A ordem está trocada.', 'qualitativa ordinal e quantitativa contínua. ~ Filiais são contagem.', 'qualitativa nominal e quantitativa discreta. ~ O porte tem ordem natural.'),
  q('tr-est01-32', 'EST-01', 'Para mostrar a participação de cada imposto no total arrecadado em um único ano, com quatro categorias, um gráfico adequado é o de',
    'Para mostrar pedaços de um todo, usa-se o gráfico de pizza.',
    'setores. ~ Mostra partes de um total com poucas categorias.', 'dispersão. ~ Relaciona duas variáveis quantitativas.', 'linhas. ~ Mostra evolução no tempo.', 'caixa (boxplot). ~ Mostra quartis e valores atípicos.', 'ogiva. ~ Mostra frequências acumuladas.'),
  q('tr-est01-33', 'EST-01', 'Uma série mostra o número de autos de infração em 2025 por tipo de tributo, no mesmo Estado. O que varia é a categoria; tempo e local são fixos. A série é',
    'O ano e o lugar são os mesmos; só muda o tipo de tributo.',
    'específica ou categórica. ~ Varia o fenômeno, com tempo e local fixos.', 'temporal ou cronológica. ~ Nela varia o tempo.', 'geográfica ou territorial. ~ Nela varia o local.', 'conjugada de dupla entrada. ~ Ela cruza duas classificações.', 'estacionária em sentido fraco. ~ É conceito de séries temporais.'),

  // ---------- EST-02 · Frequências ----------
  q('tr-est02-31', 'EST-02', 'Numa amostra de 80 processos, 28 foram deferidos. A frequência relativa percentual dos deferidos é de',
    'Divida a parte pelo todo: 28 ÷ 80 = 0,35.',
    '35%. ~ 28 ÷ 80 = 0,35.', '28%. ~ É o valor absoluto, não o percentual.', '52%. ~ 52 é o número de não deferidos.', '65%. ~ É a frequência relativa dos não deferidos.', '40%. ~ Seriam 32 processos.'),
  q('tr-est02-32', 'EST-02', 'As frequências acumuladas de quatro classes são 6, 15, 27 e 30. A frequência absoluta da terceira classe é',
    'Tira o que já tinha acumulado antes.',
    '12. ~ 27 − 15 = 12.', '27. ~ É a acumulada até a terceira classe.', '15. ~ É a acumulada até a segunda classe.', '9. ~ É a frequência da segunda classe.', '3. ~ É a frequência da quarta classe.'),
  q('tr-est02-33', 'EST-02', 'Em 40 empresas, o número de filiais teve estas frequências: 0 filial, 16; 1 filial, 14; 2 filiais, 10. A porcentagem de empresas com no máximo 1 filial é',
    '“No máximo 1” inclui quem tem 0 e quem tem 1: some os dois grupos.',
    '75%. ~ (16 + 14) ÷ 40 = 0,75.', '35%. ~ Contou só as de 1 filial.', '40%. ~ Contou só as sem filial.', '60%. ~ Contou as de 1 e de 2 filiais.', '25%. ~ Contou só as de 2 filiais.'),

  // ---------- EST-03 · Posição ----------
  q('tr-est03-31', 'EST-03', 'Os tempos de atendimento, em minutos, foram 4, 6, 6, 8, 10, 14. A média, a mediana e a moda são, respectivamente,',
    'Soma 48 por 6 dá 8. No meio, 6 e 8. Repete o 6.',
    '8, 7 e 6. ~ 48 ÷ 6 = 8; (6 + 8) ÷ 2 = 7; o 6 se repete.', '8, 6 e 7. ~ A mediana e a moda estão trocadas.', '7, 8 e 6. ~ A média e a mediana estão trocadas.', '8, 8 e 6. ~ A mediana é a média dos dois centrais.', '6, 7 e 8. ~ A média é 8, e a moda é 6.'),
  q('tr-est03-32', 'EST-03', 'A média salarial de 5 servidores é R$ 6.000,00. Entrou um sexto servidor, com salário de R$ 9.000,00. A nova média é',
    'Soma 30 mil mais 9 mil e divide por 6.',
    'R$ 6.500,00. ~ 39.000 ÷ 6.', 'R$ 7.500,00. ~ É a média simples entre 6.000 e 9.000.', 'R$ 7.800,00. ~ Dividiu 39.000 por 5.', 'R$ 6.000,00. ~ O novo valor é maior e puxa a média.', 'R$ 9.000,00. ~ É só o salário do novo servidor.'),
  q('tr-est03-33', 'EST-03', 'Uma tabela traz: valor 1 com frequência 3; valor 2 com frequência 5; valor 4 com frequência 2. A média é',
    'Multiplica cada valor pela frequência e divide por 10.',
    '2,1. ~ (3 + 10 + 8) ÷ 10.', '2,3. ~ É a média de 1, 2 e 4, sem as frequências.', '3,3. ~ É a média das frequências.', '7,0. ~ Dividiu 21 por 3.', '2,0. ~ É a moda e a mediana.'),

  // ---------- EST-04 · Dispersão ----------
  q('tr-est04-31', 'EST-04', 'O conjunto 3, 7, 8, 10, 12 tem média 8. A variância populacional é',
    'Desvios: −5, −1, 0, 2, 4. Quadrados somam 46.',
    '9,2. ~ 46 ÷ 5.', '11,5. ~ Dividiu por n − 1, que é a variância amostral.', '46. ~ É a soma dos quadrados, sem dividir.', '2,4. ~ É o desvio médio absoluto.', '9. ~ É a amplitude total.'),
  q('tr-est04-32', 'EST-04', 'Dois setores têm: A, média 200 e desvio padrão 30; B, média 50 e desvio padrão 10. Quanto à dispersão relativa,',
    'Divida o desvio pela média de cada setor e compare os percentuais.',
    'B é mais disperso, com 20% contra 15%. ~ CV de A é 30/200, e o de B é 10/50.', 'A é mais disperso, pois tem o maior desvio. ~ A comparação relativa usa a média.', 'os dois são iguais, pois a razão é a mesma. ~ As razões são 15% e 20%.', 'B é mais disperso, com 15% contra 20%. ~ Os percentuais estão trocados.', 'A é mais disperso, com 20% contra 15%. ~ O CV de A é 15%.'),
  q('tr-est04-33', 'EST-04', 'Num rol, o primeiro quartil é 12 e a amplitude interquartil é 18. O terceiro quartil é',
    'Q3 menos Q1 dá 18. Se Q1 é 12, basta somar os dois.',
    '30. ~ 12 + 18.', '6. ~ Subtraiu em vez de somar.', '18. ~ É a própria amplitude interquartil.', '21. ~ É o ponto médio entre os quartis.', '15. ~ É a média de 12 e 18, sem sentido aqui.'),

  // ---------- EST-05 · Exploração ----------
  q('tr-est05-31', 'EST-05', 'Num conjunto, Q1 = 40 e Q3 = 60. Pelo critério de 1,5 vez a amplitude interquartil, é valor atípico',
    'Limites: 40 − 30 = 10 e 60 + 30 = 90.',
    '95. ~ Passa do limite superior, que é 90.', '85. ~ Fica abaixo de 90.', '12. ~ Fica acima do limite inferior, que é 10.', '60. ~ É o próprio terceiro quartil.', '70. ~ Fica dentro dos limites.'),
  q('tr-est05-32', 'EST-05', 'O coeficiente de correlação entre horas de estudo e erros na prova foi −0,9. Isso indica que, no grupo observado,',
    'Sinal negativo: quando um sobe, o outro desce. Perto de 1, a relação é forte.',
    'mais estudo acompanhou menos erros, de forma forte. ~ O sinal é negativo e o valor está perto de 1.', 'mais estudo acompanhou mais erros, de forma forte. ~ O sinal negativo indica sentidos opostos.', 'não houve relação linear entre as duas variáveis. ~ Isso seria r perto de zero.', 'o estudo causou 90% da redução dos erros. ~ Correlação não prova causa nem mede esse percentual.', 'a relação é fraca, pois o coeficiente é negativo. ~ O sinal não mede a força.'),
  q('tr-est05-33', 'EST-05', 'Num histograma, a maior parte dos dados está à direita, e a cauda longa vai para a esquerda. Nessa distribuição, é típico que a média seja',
    'A cauda puxa a média para o lado dela.',
    'menor que a mediana. ~ Assimetria negativa: a cauda esquerda puxa a média.', 'maior que a mediana. ~ Isso é típico da assimetria positiva.', 'igual à mediana. ~ Isso é típico da simetria.', 'igual ao desvio padrão. ~ Não há essa relação.', 'maior que o valor máximo. ~ A média fica entre o mínimo e o máximo.'),

  // ---------- EST-06 · Distribuições ----------
  q('tr-est06-31', 'EST-06', 'Uma prova tem 3 questões de verdadeiro ou falso, respondidas ao acaso. A probabilidade de acertar exatamente 2 é',
    'Há 8 resultados possíveis, e 3 deles têm exatamente dois acertos.',
    '3/8. ~ C(3,2) × (1/2)³ = 3/8.', '1/8. ~ É a chance de acertar as três.', '1/4. ~ Esqueceu parte das combinações.', '1/2. ~ É a chance de acertar duas ou mais.', '2/3. ~ É a proporção de acertos, não a probabilidade.'),
  q('tr-est06-32', 'EST-06', 'O tempo de análise segue distribuição normal com média 40 e desvio padrão 5 minutos. A proporção aproximada de análises que duram mais de 50 minutos é',
    '50 está 2 desvios acima. Sobra perto de 2,5%.',
    '2,5%. ~ Cerca de 95% ficam a até 2 desvios, e metade do resto está acima.', '5%. ~ É a soma das duas caudas.', '16%. ~ É o que passa de 1 desvio acima.', '47,5%. ~ É a área entre a média e 2 desvios.', '95%. ~ É a área entre 30 e 50.'),
  q('tr-est06-33', 'EST-06', 'Uma variável binomial tem média 12 e variância 3. O valor de p é',
    'Variância dividida pela média dá 1 − p.',
    '0,75. ~ 1 − p = 3 ÷ 12 = 0,25.', '0,25. ~ Esse é o valor de 1 − p.', '0,40. ~ Não atende à relação entre média e variância.', '0,50. ~ Com p = 0,5, a variância seria 6.', '0,30. ~ Não atende à relação entre média e variância.'),
  q('tr-est06-34', 'EST-06', 'De cada 10 notas fiscais, 2 têm erro. Sorteadas 2 notas, com reposição, a probabilidade de nenhuma ter erro é',
    'Chance de não ter erro: 0,8. Duas vezes seguidas.',
    '0,64. ~ 0,8 × 0,8.', '0,04. ~ É a chance de as duas terem erro.', '0,36. ~ É a chance de ao menos uma ter erro.', '0,80. ~ É a chance para uma nota só.', '0,32. ~ É a chance de exatamente uma ter erro.'),

  // ---------- EST-07 · Inferência ----------
  q('tr-est07-31', 'EST-07', 'Uma amostra de 400 contribuintes tem média de R$ 500,00, com desvio padrão populacional de R$ 100,00. O intervalo de 95% de confiança para a média, com z = 1,96, é, em reais,',
    'Erro padrão: 100 ÷ 20 = 5. Margem: 1,96 × 5 = 9,80, para mais e para menos.',
    '490,20 a 509,80. ~ 100 ÷ 20 = 5; 1,96 × 5 = 9,80.', '304,00 a 696,00. ~ Usou o desvio padrão no lugar do erro padrão.', '495,00 a 505,00. ~ Usou só um erro padrão.', '498,04 a 501,96. ~ Esqueceu de multiplicar pelo erro padrão.', '480,40 a 519,60. ~ Dobrou a margem de erro.'),
  q('tr-est07-32', 'EST-07', 'Um teste rejeitou a hipótese de que a empresa está regular, quando ela estava de fato regular. Sendo a regularidade a hipótese nula, houve',
    'O teste “acusou quem era inocente”: rejeitou uma hipótese verdadeira.',
    'erro do tipo I. ~ É rejeitar H0 verdadeira.', 'erro do tipo II. ~ É não rejeitar H0 falsa.', 'decisão correta. ~ H0 era verdadeira e foi rejeitada.', 'erro amostral nulo. ~ O conceito não se aplica.', 'aumento do poder. ~ O poder é rejeitar H0 falsa.'),
  q('tr-est07-33', 'EST-07', 'Para testar H0: p = 0,5, uma amostra de 100 pessoas teve proporção de 0,6. O valor da estatística z é',
    'Diferença 0,1 dividida pelo erro padrão 0,05.',
    '2,0. ~ Erro padrão: raiz de 0,25 ÷ 100 = 0,05.', '0,1. ~ É só a diferença entre as proporções.', '1,0. ~ O erro padrão não é 0,1.', '0,2. ~ Dividiu a diferença por 0,5.', '10,0. ~ Não dividiu pelo erro padrão correto.'),
  q('tr-est07-34', 'EST-07', 'Uma pesquisa tem margem de erro de 4 pontos com 600 entrevistados. Mantido o nível de confiança, para baixar a margem a 2 pontos, a amostra deve ser de',
    'Metade do erro pede quatro vezes mais gente.',
    '2.400 pessoas. ~ A margem cai com a raiz do tamanho da amostra: 600 × 4.', '1.200 pessoas. ~ Dobrar a amostra não reduz a margem à metade.', '300 pessoas. ~ Amostra menor aumenta a margem.', '900 pessoas. ~ O aumento não é suficiente.', '3.600 pessoas. ~ Reduziria a margem mais do que o pedido.'),

  // ---------- EST-08 · Outros métodos ----------
  q('tr-est08-31', 'EST-08', 'A reta ajustada entre faturamento x e imposto y, em mil reais, é ŷ = 2 + 0,1x. Para cada aumento de R$ 10 mil no faturamento, o imposto previsto aumenta, em média,',
    'A inclinação é 0,1. Multiplique pelo aumento de 10 e terá 1 mil.',
    'R$ 1 mil. ~ 0,1 × 10 = 1, em mil reais.', 'R$ 3 mil. ~ Somou o intercepto, que não muda.', 'R$ 2 mil. ~ Esse é o intercepto.', 'R$ 10 mil. ~ Ignorou a inclinação.', 'R$ 100. ~ Errou a unidade.'),
  q('tr-est08-32', 'EST-08', 'A SEFAZ dividiu as empresas em pequenas, médias e grandes e sorteou algumas de cada grupo. A técnica usada é a amostragem',
    'Sorteia um pouco de cada camada.',
    'estratificada. ~ Há sorteio em todos os estratos.', 'por conglomerados. ~ Nela sorteiam-se grupos inteiros.', 'sistemática. ~ Nela se usa intervalo fixo.', 'por conveniência. ~ Nela não há sorteio.', 'por cotas. ~ Nela a escolha final não é aleatória.'),
  q('tr-est08-33', 'EST-08', 'Uma base tem 40 variáveis muito correlacionadas entre si. Para resumi-las em poucas novas variáveis que guardem a maior parte da variação, usa-se',
    'Muitas viram poucas, sem perder o principal.',
    'a análise de componentes principais. ~ Ela reduz a dimensão dos dados.', 'o teste qui-quadrado de independência. ~ Ele testa associação entre categorias.', 'a amostragem sistemática simples. ~ Ela seleciona elementos, não variáveis.', 'o teste t para duas amostras. ~ Ele compara médias.', 'a média móvel centrada. ~ Ela suaviza séries no tempo.'),
  q('tr-est08-34', 'EST-08', 'De uma lista de 1.200 processos, serão escolhidos 60 por amostragem sistemática. O intervalo de seleção é',
    'Divida o total de processos pelo tamanho da amostra: 1.200 ÷ 60.',
    '20. ~ 1.200 ÷ 60.', '60. ~ É o tamanho da amostra.', '12. ~ Seria o intervalo para 100 processos.', '1.140. ~ Subtraiu em vez de dividir.', '5. ~ É a porcentagem da amostra.'),

  // ---------- EST-09 · Séries temporais ----------
  q('tr-est09-31', 'EST-09', 'As vendas de um trimestre foram 30, 36 e 42. A média móvel de 3 períodos usada como previsão para o mês seguinte é',
    'Soma os três e divide por três.',
    '36. ~ 108 ÷ 3.', '42. ~ É a previsão ingênua.', '48. ~ Seria seguir a tendência de mais 6.', '39. ~ É a média dos dois últimos.', '108. ~ É a soma, sem dividir.'),
  q('tr-est09-32', 'EST-09', 'A arrecadação caiu 20% em um mês e subiu 25% no mês seguinte. A variação acumulada nos dois meses foi de',
    'Multiplique 0,80 por 1,25. Deu 1: voltou ao ponto de partida.',
    '0%. ~ 0,8 × 1,25 = 1.', '5%. ~ Somou os percentuais.', '45%. ~ Somou sem considerar a queda.', '−5%. ~ Subtraiu ao contrário.', '−20%. ~ Ignorou a alta.'),
  q('tr-est09-33', 'EST-09', 'As vendas de um comércio sobem todo mês de dezembro, com o mesmo padrão a cada ano. Esse componente da série é a',
    'O movimento se repete sempre na mesma época do ano.',
    'sazonalidade. ~ É o padrão que se repete dentro do ano.', 'tendência. ~ É o movimento de longo prazo.', 'irregularidade. ~ É a variação sem padrão.', 'ciclicidade longa. ~ Ela dura mais de um ano e não tem período fixo.', 'estacionariedade. ~ É propriedade da série, não componente.'),
];
