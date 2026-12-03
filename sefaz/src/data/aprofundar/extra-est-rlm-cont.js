// Segunda rodada de aprofundamento: Estatística, Raciocínio Lógico e Contabilidade. Contas conferidas.
export const APROF2_EST_RLM_CONT = {
  'est-01-dados': {
    melhor: ['**Organizar antes de analisar:** dados brutos (como vieram) viram rol (em ordem) e depois tabela de frequências ou gráfico. Gráfico de barras e de setores servem a variáveis qualitativas; histograma e boxplot, a quantitativas.'],
    exemplos: ['Rol dos tempos 7, 3, 5, 3, 9: em ordem, 3, 3, 5, 7, 9; fica fácil ver mínimo, máximo e valor repetido.'] },
  'est-02-frequencias': {
    zero: ['A frequência absoluta responde “quantos?”; a relativa responde “que parte do total?”; a acumulada responde “quantos até aqui?”. Saber qual pergunta está sendo feita é metade da questão.'],
    melhor: ['**Ponto médio da classe:** (limite inferior + limite superior) ÷ 2. Ele representa a classe em contas como a média de dados agrupados: multiplique cada ponto médio pela frequência, some e divida por n.', '**Amplitude da classe:** limite superior − limite inferior. Classes de mesma amplitude deixam o histograma comparável; com amplitudes diferentes, compare densidades, não alturas.'],
    prova: ['Média de dados agrupados é aproximada: usa o ponto médio como se todos da classe tivessem aquele valor.'],
    exemplos: ['Classes 0 ⊢ 5 (6), 5 ⊢ 10 (8), 10 ⊢ 15 (4), 15 ⊢ 20 (2): pontos médios 2,5; 7,5; 12,5; 17,5. Média aproximada = (15 + 60 + 50 + 35) ÷ 20 = 8 dias.'],
    alternativas: ['Uma tabela de frequências é como o resumo do placar de um campeonato: em vez de cada jogo, mostra quantas vitórias, empates e derrotas.'] },
  'est-03-posicao': {
    melhor: ['**Percentil qualquer:** o percentil k é o valor abaixo do qual ficam k% dos dados. Em concursos, “estar no percentil 90” significa ter nota maior que 90% dos candidatos, não acertar 90% da prova.'],
    prova: ['Moda pode não existir (todos diferentes) ou haver duas (bimodal); média e mediana sempre existem para dados numéricos.'],
    exemplos: ['Notas 4, 6, 6, 8, 8: duas modas (6 e 8), média 6,4, mediana 6.'],
    alternativas: ['A média é o ponto onde uma régua com pesos nos valores ficaria equilibrada; a mediana é o valor que deixa metade dos pesos de cada lado, independentemente de quão longe eles estejam.'] },
  'est-04-dispersao': {
    melhor: ['**Interpretando o CV:** quanto menor, mais homogêneo o grupo. Como referência didática, CV abaixo de 15% costuma ser lido como baixa dispersão e acima de 30% como alta; a classificação exata varia entre autores, então siga a da questão.'],
    prova: ['Variância está na unidade ao quadrado (dias²); para interpretar na unidade original, use o desvio padrão.'],
    exemplos: ['Dois setores com média 20 dias: A com desvio 2 (CV 10%) e B com desvio 8 (CV 40%). B é bem menos previsível.'],
    alternativas: ['Desvio padrão pequeno é uma turma em que quase todos chegam no mesmo horário; desvio grande é uma turma em que uns chegam muito cedo e outros muito tarde, mesmo que o horário médio seja igual.'] },
  'est-05-exploracao': {
    melhor: ['**Comparar grupos com boxplots lado a lado:** compare as medianas (quem é maior), o tamanho das caixas (quem varia mais) e os atípicos. É uma das formas mais rápidas de comparar setores ou anos.'],
    prova: ['No diagrama de dispersão, um único ponto muito afastado pode mudar bastante o valor de r; sempre olhe o gráfico.'],
    exemplos: ['Setor A: mediana 10 dias, caixa de 8 a 12. Setor B: mediana 10 dias, caixa de 4 a 18. Mesma mediana, mas B varia muito mais.'],
    alternativas: ['O diagrama de dispersão é uma conversa entre duas variáveis: se uma sobe e a outra acompanha, elas “concordam”; se uma sobe e a outra desce, “discordam”; se não há padrão, não conversam.'] },
  'est-06-distribuicoes': {
    melhor: ['**Usando a regra empírica para caudas:** como 95% ficam entre −2 e +2 desvios, sobram 5% fora, divididos igualmente: cerca de 2,5% acima de +2 desvios e 2,5% abaixo de −2.'],
    prova: ['Na binomial, P(X = k) e P(X = n − k) são iguais quando p = 0,5.'],
    exemplos: ['Média 100 e desvio 10: cerca de 2,5% dos valores ficam acima de 120; cerca de 16% acima de 110 (metade dos 32% fora de ±1 desvio).'],
    alternativas: ['O escore z é uma régua universal: diz quantos “passos” de desvio padrão um valor está da média, permitindo comparar notas de provas diferentes.'] },
  'est-07-inferencia': {
    melhor: ['**Tamanho da amostra e margem:** como a margem é z · σ/√n, para cortar a margem pela metade é preciso multiplicar a amostra por 4.'],
    prova: ['Erro tipo I e tipo II não podem ser ambos reduzidos só mudando α: com n fixo, diminuir um tende a aumentar o outro.'],
    exemplos: ['Com σ = 10, n = 25 dá erro padrão 2; n = 100 dá erro padrão 1 (margem cai pela metade).'],
    alternativas: ['O teste de hipóteses é como um julgamento: H0 é a presunção de inocência; só se rejeita H0 com evidência suficiente, e α é o risco aceito de condenar um inocente.'] },
  'est-08-regressao': {
    melhor: ['**Resíduo:** é a diferença entre o valor observado e o previsto pela reta (y − ŷ). A reta de mínimos quadrados torna mínima a soma dos quadrados dos resíduos.'],
    prova: ['Amostra estratificada exige conhecer os estratos antes do sorteio; por conglomerados, basta a lista dos grupos.'],
    exemplos: ['Reta ŷ = 10 + 2,5x; um aluno com 6 horas fez 28 acertos: resíduo = 28 − 25 = +3 (acima do previsto).'],
    alternativas: ['O resíduo é o “erro de previsão” de cada ponto: positivo quando o real ficou acima da reta, negativo quando ficou abaixo.'] },
  'est-09-series': {
    melhor: ['**Previsão ingênua com média móvel:** uma forma simples de prever o próximo mês é usar a última média móvel. Ela é estável, mas reage com atraso quando a série muda de patamar.'],
    prova: ['Comparar janeiro com dezembro pode enganar se houver sazonalidade; compare janeiro com o janeiro do ano anterior.'],
    exemplos: ['Última MM3 = 11: previsão ingênua para julho de cerca de R$ 11 milhões.'],
    alternativas: ['Tendência é a maré subindo ou descendo; sazonalidade são as ondas que voltam no mesmo ritmo; a média móvel ajuda a ver a maré por baixo das ondas.'] },

  'rlm-02-conjuntos': {
    prova: ['“Pelo menos um” = união; “exatamente um” = só A + só B (exclui a interseção); “no máximo um” = total − interseção.'],
    exemplos: ['Com 25 em Excel, 18 em SQL e 7 nos dois: exatamente um curso = 18 + 11 = 29.'] },
  'rlm-03-numeros': {
    melhor: ['**Frações equivalentes e simplificação:** divida numerador e denominador pelo mesmo número (12/18 = 2/3). Para comparar frações, use o mesmo denominador ou transforme em decimal.', '**Juros e porcentagem:** acréscimos sucessivos de 10% em dois meses equivalem a 1,1 × 1,1 = 1,21, ou seja, 21% no período, e não 20%.'],
    prova: ['Entre dois racionais sempre existe outro racional (a média deles).'],
    exemplos: ['Quem é maior, 3/5 ou 5/8? 3/5 = 0,6; 5/8 = 0,625 → 5/8 é maior.'],
    alternativas: ['Pense em porcentagem como uma lente: 100% é o tamanho original; 120% amplia 20%; 80% reduz 20%. Duas lentes seguidas se multiplicam.'] },
  'rlm-04-proporcoes': {
    melhor: ['**Velocidade, distância e tempo:** d = v · t. Distância fixa → velocidade e tempo são inversamente proporcionais; tempo fixo → distância e velocidade são diretamente proporcionais.'],
    prova: ['Conversões de tempo: 1 h = 60 min; 1,5 h = 1 h 30 min (não 1 h 50 min).'],
    exemplos: ['Viagem de 240 km a 80 km/h leva 3 h; a 60 km/h, leva 4 h (inversa).'],
    alternativas: ['Na dúvida entre direta e inversa, exagere: se dobrar uma grandeza, a outra dobra ou cai pela metade? O exagero deixa a relação evidente.'] },
  'rlm-05-deducoes': {
    melhor: ['**Verdade e mentira:** em problemas com quem sempre mente e quem sempre diz a verdade, suponha que um personagem diz a verdade e verifique se as falas se contradizem; se sim, ele mente.'],
    prova: ['Quando duas pessoas fazem afirmações contraditórias, exatamente uma delas está mentindo.'],
    exemplos: ['Ana diz “Bia mente”; Bia diz “Ana e eu dizemos a verdade”. Se Bia dissesse a verdade, Ana também, mas Ana afirma que Bia mente: contradição. Logo Bia mente, e Ana diz a verdade.'],
    alternativas: ['Trate cada suposição como um “e se?”: siga as consequências até o fim; se uma delas bater de frente com uma pista, a suposição cai.'] },
  'rlm-06-sequencias': {
    melhor: ['**Sequências com letras:** converta letras em posição no alfabeto (A = 1, B = 2…) e procure a regra nos números. Ex.: A, C, F, J… → 1, 3, 6, 10 (diferenças 2, 3, 4): próxima é 15 = O.'],
    prova: ['Em PG com razão negativa, os sinais alternam: 3, −6, 12, −24…'],
    exemplos: ['A, C, F, J, O: posições 1, 3, 6, 10, 15.'],
    alternativas: ['Escreva a sequência e, embaixo, as diferenças; se as diferenças não se repetem, escreva as diferenças das diferenças. Em algum nível, o padrão aparece.'] },
  'rlm-07-dados': {
    melhor: ['**Média a partir de tabela:** com valores e frequências, multiplique cada valor pela frequência, some e divida pelo total. É uma média ponderada.', '**Comparar crescimento:** um setor que passou de 10 para 15 cresceu 50%; outro que foi de 100 para 120 cresceu 20%. Em valor absoluto o segundo cresceu mais (20 contra 5), em percentual o primeiro.'],
    prova: ['Leia a legenda e a unidade: “em milhares” muda tudo (120 no gráfico = 120.000).'],
    exemplos: ['Notas 6 (3 alunos), 8 (5 alunos), 10 (2 alunos): média = (18 + 40 + 20) ÷ 10 = 7,8.'],
    alternativas: ['Pergunte sempre “em relação a quê?”: crescimento absoluto compara com zero; crescimento percentual compara com o valor inicial.'] },
  'rlm-08-contagem': {
    melhor: ['**Probabilidade da união:** P(A ou B) = P(A) + P(B) − P(A e B). Num dado, P(par ou maior que 4) = 3/6 + 2/6 − 1/6 = 4/6 = 2/3.'],
    prova: ['Eventos independentes: P(A e B) = P(A) · P(B). Duas moedas: P(duas caras) = 1/4.'],
    exemplos: ['Dado: P(par ou maior que 4) = 2/3 (o 6 foi contado duas vezes e precisa ser descontado).'],
    alternativas: ['Probabilidade da união é como a fórmula dos conjuntos: soma tudo e tira o que foi contado duas vezes.'] },
  'rlm-09-geometria': {
    melhor: ['**Área do triângulo e do trapézio:** triângulo = base × altura ÷ 2; trapézio = (base maior + base menor) × altura ÷ 2. Trapézio de bases 10 e 6 e altura 4 → 32.'],
    prova: ['A altura do triângulo é perpendicular à base; em triângulo retângulo, os catetos servem de base e altura.'],
    exemplos: ['Trapézio de bases 10 m e 6 m, altura 4 m: (10 + 6) × 4 ÷ 2 = 32 m².'],
    alternativas: ['O trapézio é a média das duas bases vezes a altura: transforma-se num retângulo com base igual à média.'] },
  'rlm-10-estatistica': {
    melhor: ['**Quando usar cada medida:** média para dados sem extremos e quando importa o total (consumo médio); mediana com extremos (renda, tempo de processo); moda para categorias (tamanho de camiseta mais vendido).'],
    prova: ['Para dados qualitativos nominais, só a moda faz sentido; média e mediana não se aplicam.'],
    exemplos: ['Tamanhos vendidos P, M, M, G, M, GG: moda M; média e mediana não se aplicam a tamanhos nominais.'],
    alternativas: ['Escolha a medida pela pergunta: “quanto em média?” (média), “qual o típico?” (mediana), “qual o mais comum?” (moda).'] },

  'cont-01-fundamentos': {
    prova: ['Usuários internos (administradores) e externos (investidores, credores, governo, cidadãos) usam a informação, mas o relatório para fins gerais mira principalmente os externos que fornecem recursos.'],
    exemplos: ['Gerente usa relatórios internos de custos; banco usa as demonstrações publicadas para conceder crédito.'] },
  'cont-02-patrimonio': {
    melhor: ['**Representação gráfica:** desenhe um “T”: à esquerda o ativo (aplicações); à direita, em cima o passivo e embaixo o PL (origens). Os dois lados do T sempre somam o mesmo valor.'],
    exemplos: ['Constituição de empresa com R$ 100.000 em dinheiro dos sócios: ativo (caixa) 100.000 = passivo 0 + PL (capital) 100.000.'],
    alternativas: ['Ativo é “para onde foi o dinheiro”; passivo e PL são “de onde veio o dinheiro”. Como todo real tem origem e destino, os dois lados empatam.'] },
  'cont-03-fatos': {
    prova: ['Recebimento de cliente sem juros é permutativo (caixa sobe, contas a receber cai); com juros é misto aumentativo.'],
    alternativas: ['Fato permutativo é trocar seis por meia dúzia; modificativo é ganhar ou perder; misto é trocar e, na mesma operação, ganhar ou perder um pouco.'] },
  'cont-04-contas': {
    prova: ['Conta de saldo misto é rara; em regra, cada conta tem saldo do lado em que aumenta.'],
    exemplos: ['Compra de móveis a prazo, R$ 3.000: D Móveis e Utensílios / C Fornecedores.'] },
  'cont-05-escrituracao': {
    prova: ['Livro Diário é obrigatório; o Razão organiza por conta e, na prática, é gerado a partir do Diário.'] },
  'cont-06-operacoes': {
    prova: ['Desconto obtido (pago menos ao fornecedor) é receita; desconto concedido (cliente pagou menos) é despesa.'],
    alternativas: ['Toda operação vira três perguntas: o que entrou, o que saiu e o resultado mudou? Respondidas, o lançamento sai quase sozinho.'] },
  'cont-07-balancete': {
    melhor: ['**Uso prático:** o balancete mensal permite acompanhar receitas, despesas e saldos ao longo do ano, sem esperar o balanço anual; muitos órgãos públicos publicam balancetes periódicos.'],
    alternativas: ['O balancete é como conferir o extrato antes de fechar o mês: os totais batem? Se sim, segue; se não, procura o erro antes de seguir.'] },
  'cont-08-balanco': {
    prova: ['Parcela de financiamento de longo prazo que vence no próximo exercício é reclassificada para o passivo circulante.'] },
  'cont-09-dre': {
    melhor: ['**Margens:** margem bruta = lucro bruto ÷ receita líquida; margem líquida = lucro líquido ÷ receita líquida. No exemplo resolvido: 40.000 ÷ 80.000 = 50% e 14.000 ÷ 80.000 = 17,5%.'],
    alternativas: ['Leia a DRE de cima para baixo como um funil: tudo que entra pela receita vai sendo reduzido por custos, despesas e impostos, até sobrar o lucro.'] },
  'cont-10-normas': {
    exemplos: ['Companhia fechada com PL de R$ 1,5 milhão: elabora BP, DLPA e DRE; fica dispensada da DFC (art. 176, § 6º) e da DVA (não é aberta).'] },
};
