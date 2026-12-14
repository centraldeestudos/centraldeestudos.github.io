// Resumo de véspera — Estatística (EST). Em revisão.
export const VESPERA_EST = {
  'EST-01': {
    cai: ['**Qualitativas:** nominais (sem ordem: sexo, cor, cidade) e **ordinais** (com ordem: escolaridade, classe social).', '**Quantitativas:** **discretas** (contagem: nº de filhos) e **contínuas** (medição: altura, renda, tempo).', '**População** (todos) × **amostra** (parte); **parâmetro** (da população) × **estatística** (da amostra).', 'Escalas de medida: nominal, ordinal, **intervalar** (zero arbitrário: temperatura em °C) e **razão** (zero absoluto: peso, renda).'],
    numeros: ['Censo: estuda **toda** a população; amostragem: uma parte.', 'Dados primários (coletados pelo pesquisador) × secundários (de terceiros).', 'Série temporal (tempo), geográfica (local), específica (categoria).'],
    pegadinhas: ['Número que é **código** (CEP, telefone, matrícula) é variável **qualitativa**.', 'Idade em anos completos é discreta; idade exata é contínua — siga o enunciado.', 'Na escala intervalar, 20 °C **não** é o "dobro" de 10 °C.', 'Média da amostra é estatística; média da população é parâmetro.'],
    base: ['Estatística descritiva (Bussab e Morettin).'],
  },
  'EST-02': {
    cai: ['**Frequência absoluta** (fᵢ), **relativa** (fᵢ/n), **acumulada** (Fᵢ) e relativa acumulada.', '**Distribuição em classes:** amplitude da classe h = limite superior − inferior; **ponto médio** = (Lᵢ + Lₛ)/2.', '**Histograma** (classes contíguas, área proporcional à frequência) e **polígono de frequências** (liga os pontos médios).', 'Ogiva: gráfico das frequências **acumuladas**.'],
    numeros: ['Regra de Sturges: k ≈ 1 + 3,3·log n (número de classes).', 'Soma das frequências relativas = **1** (100%).', 'Notação 10 ⊢ 20: inclui 10, **exclui** 20.', 'Densidade de frequência = fᵢ ÷ h (classes de amplitudes diferentes).'],
    pegadinhas: ['Gráfico de **barras** é para dados qualitativos ou discretos; histograma, para contínuos em classes.', 'Com classes desiguais, compare **densidades**, não alturas.', 'A frequência acumulada da última classe é n.', 'Ramo-e-folhas preserva os dados originais.'],
    base: ['Distribuição de frequências.'],
  },
  'EST-03': {
    cai: ['**Média** (sensível a extremos), **mediana** (robusta) e **moda**.', '**Separatrizes:** quartis (Q1 = 25%, Q2 = mediana, Q3 = 75%), decis e percentis.', '**Relação de assimetria:** simétrica: média = mediana = moda; **positiva (à direita):** moda < mediana < média; negativa: média < mediana < moda.', 'Média ponderada, geométrica e harmônica: **H ≤ G ≤ A** (dados positivos).'],
    numeros: ['Mediana: posição (n + 1)/2 no rol.', 'Em dados agrupados, moda de Czuber e mediana por interpolação na classe mediana.', 'Pearson empírica: média − moda ≈ 3·(média − mediana).', 'Média harmônica: velocidades médias em trechos de **mesma distância**.'],
    pegadinhas: ['Renda costuma ter assimetria **positiva**: média **acima** da mediana.', 'A soma dos desvios em relação à média é sempre **zero**.', 'A mediana minimiza a soma dos desvios **absolutos**; a média, a dos quadrados.', 'Q2 = mediana = 5º decil = 50º percentil.'],
    base: ['Medidas de tendência central e separatrizes.'],
  },
  'EST-04': {
    cai: ['**Amplitude** (máx − mín); **variância** (média dos quadrados dos desvios); **desvio-padrão** (raiz da variância, na mesma unidade dos dados).', '**Coeficiente de variação** CV = s ÷ média: compara dispersão de grupos com médias ou unidades diferentes.', 'Variância **amostral** divide por **n − 1**; populacional, por n.', '**Amplitude interquartil** = Q3 − Q1 (robusta a extremos).'],
    numeros: ['Dados 2, 4, 6: média 4; desvios −2, 0, 2; variância populacional = 8/3; amostral = **4**; s = **2**.', 'Somar constante: variância **não muda**. Multiplicar por k: variância × **k²**, desvio × |k|.', 'CV < 15%: baixa dispersão (critério usual); > 30%: alta.', 'Var(X) = E(X²) − [E(X)]².'],
    pegadinhas: ['Variância está em unidade **ao quadrado**; o desvio-padrão, não.', 'Desvio-padrão nunca é negativo; zero só se todos os dados forem iguais.', 'Maior desvio-padrão **não** significa maior CV se a média for bem maior.', 'Outliers aumentam muito a variância.'],
    base: ['Medidas de dispersão.'],
  },
  'EST-05': {
    cai: ['**Boxplot:** mínimo, Q1, mediana, Q3, máximo; **outliers** além de Q1 − 1,5·AIQ ou Q3 + 1,5·AIQ.', '**Diagrama de dispersão** e **correlação de Pearson** r, entre −1 e +1.', '**Assimetria** (posição da cauda) e **curtose** (achatamento: leptocúrtica, mesocúrtica, platicúrtica).', 'Análise exploratória: resumir, visualizar e detectar padrões antes de modelar.'],
    numeros: ['r = +1: relação linear perfeita positiva; r = 0: **sem relação linear**; r = −1: perfeita negativa.', 'AIQ = Q3 − Q1. Ex.: Q1 = 10, Q3 = 20 → cerca superior = 20 + 15 = **35**.', 'Coeficiente de determinação r²: fração da variação explicada pela reta.', 'Curtose da normal = 3 (excesso 0).'],
    pegadinhas: ['Correlação **não** implica causalidade.', 'r = 0 **não** exclui relação não linear (ex.: parábola).', 'Boxplot com mediana perto de Q1 e cauda longa à direita: assimetria **positiva**.', 'Mudar a unidade (cm → m) **não** altera r.'],
    base: ['Análise exploratória de dados (Tukey).'],
  },
  'EST-06': {
    cai: ['**Binomial:** n ensaios independentes, sucesso p; média **np**, variância **np(1 − p)**.', '**Poisson:** contagens em intervalo; média = variância = **λ**.', '**Normal:** simétrica, média = mediana = moda; padronização **Z = (X − μ)/σ**.', 'Uniforme, exponencial (tempo entre eventos, sem memória) e t de Student (amostras pequenas, σ desconhecido).'],
    numeros: ['Normal: ≈ **68%** em μ ± 1σ; **95%** em μ ± 2σ (1,96σ exato); **99,7%** em μ ± 3σ.', 'Binomial n = 10, p = 0,5: média **5**, variância **2,5**.', 'P(X = k) binomial = C(n,k)·pᵏ·(1 − p)ⁿ⁻ᵏ.', 'Variável contínua: P(X = a) = **0**.'],
    pegadinhas: ['Na normal, a área total é 1 e cada metade vale 0,5.', 'Poisson tem variância igual à média; binomial, **menor** que a média.', 'Exponencial é **contínua**; Poisson é **discreta**.', 'Z negativo: abaixo da média, não "probabilidade negativa".'],
    base: ['Distribuições de probabilidade.'],
  },
  'EST-07': {
    cai: ['**Estimação pontual** e por **intervalo**: IC = média ± z·σ/√n.', '**Teste de hipóteses:** H₀ (nula, com igualdade) × H₁ (alternativa).', '**Erro tipo I** (α): rejeitar H₀ verdadeira. **Erro tipo II** (β): não rejeitar H₀ falsa. Poder = 1 − β.', '**Valor-p** < α → rejeita H₀.'],
    numeros: ['IC 95%: z = **1,96**; 90%: 1,645; 99%: 2,576.', 'Erro padrão da média = σ/√n: **quadruplicar n** reduz o erro pela metade.', 'Teorema central do limite: média amostral ≈ normal para n grande (regra usual n ≥ 30).', 'Tamanho da amostra: n = (z·σ/E)².', 'σ desconhecido e amostra pequena: use a **t de Student** com n − 1 graus de liberdade.', 'Teste **bilateral** (H₁: μ ≠ μ₀) divide α nas duas caudas; **unilateral** (μ > μ₀ ou μ < μ₀) põe α numa cauda só.'],
    pegadinhas: ['Maior confiança → intervalo **mais largo**.', 'Valor-p **não** é a probabilidade de H₀ ser verdadeira.', '"Não rejeitar H₀" ≠ "provar H₀".', 'Reduzir α (mantido n) **aumenta** β.', 'Proporção: IC = p̂ ± z·√[p̂(1 − p̂)/n].'],
    base: ['Inferência estatística.'],
  },
  'EST-08': {
    cai: ['**Amostragem probabilística:** aleatória simples, **sistemática** (de k em k), **estratificada** (grupos homogêneos por dentro, amostra em cada estrato) e **por conglomerados** (sorteia grupos inteiros).', 'Não probabilística: conveniência, cotas, julgamento, bola de neve.', '**Regressão linear simples:** ŷ = a + b·x; b = Cov(x,y)/Var(x); a = ȳ − b·x̄.', 'Resíduo = y observado − y estimado.'],
    numeros: ['Sistemática: população 1.000, amostra 50 → k = **20**.', 'A reta de mínimos quadrados passa por **(x̄, ȳ)**.', 'b e r têm o **mesmo sinal**.', 'r² = 0,81 → 81% da variação de y explicada por x.'],
    pegadinhas: ['Estratos: **homogêneos dentro, heterogêneos entre si**; conglomerados: o contrário.', 'Cotas **não** é estratificada (não há sorteio).', 'Extrapolar a reta fora da faixa dos dados é arriscado.', 'Coeficiente angular b é a variação de y por **unidade** de x.'],
    base: ['Técnicas de amostragem e regressão (mínimos quadrados).'],
  },
  'EST-09': {
    cai: ['**Componentes:** tendência, **sazonalidade** (repete no ano), ciclo (oscilações longas) e componente irregular (aleatória).', '**Médias móveis** suavizam a série e revelam a tendência.', 'Modelo **aditivo** (Y = T + S + I) × **multiplicativo** (Y = T·S·I, sazonalidade proporcional ao nível).', '**Números-índice:** relativo de preço = Pₜ/P₀ × 100.'],
    numeros: ['Índice de **Laspeyres**: pesos da época **base**; **Paasche**: pesos da época **atual**.', 'Média móvel de 3 termos de 10, 12, 14 = **12**.', 'Deflacionar: valor real = valor nominal ÷ índice de preços × 100.', 'Variação acumulada: multiplicar os fatores (1,02 × 1,03 = 1,0506 → **5,06%**).'],
    pegadinhas: ['Sazonalidade é **dentro do ano**; ciclo é de vários anos.', 'Laspeyres tende a **superestimar** a inflação (não capta substituição).', 'Taxas mensais **não se somam** para o acumulado.', 'Série dessazonalizada tira só o efeito sazonal.'],
    base: ['Análise de séries temporais e números-índice.'],
  },
};
