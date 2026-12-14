// Resumo de véspera — Raciocínio Lógico-Matemático (RLM). Em revisão.
export const VESPERA_RLM = {
  'RLM-01': {
    cai: ['**Conectivos:** ¬ (não), ∧ (e), ∨ (ou), → (se... então), ↔ (se e somente se), ⊻ (ou... ou).', '**Condicional p → q** só é **falsa** quando p é V e q é F (V → F).', '**Equivalências:** p → q ≡ ¬q → ¬p (contrapositiva) ≡ ¬p ∨ q.', '**Negações (De Morgan):** ¬(p ∧ q) ≡ ¬p ∨ ¬q; ¬(p ∨ q) ≡ ¬p ∧ ¬q; **¬(p → q) ≡ p ∧ ¬q**.'],
    numeros: ['Tabela-verdade com n proposições: **2ⁿ linhas**.', '∧: V só se as duas forem V. ∨: F só se as duas forem F. ↔: V quando iguais. ⊻: V quando diferentes.', '**Tautologia** (sempre V), **contradição** (sempre F), **contingência** (às vezes).', 'Quantificadores: negação de "todo A é B" = "**algum A não é B**"; de "nenhum A é B" = "algum A é B".'],
    pegadinhas: ['A **recíproca** (q → p) e a **inversa** (¬p → ¬q) **não** são equivalentes a p → q.', 'Negar "Se chove, levo guarda-chuva" = "**Chove e não levo** guarda-chuva".', 'Frase interrogativa, exclamativa ou com variável ("x > 2") **não** é proposição.', 'Negação de "todo" **não** é "nenhum".'],
    base: ['Lógica proposicional clássica (princípios da identidade, não contradição e terceiro excluído).'],
  },
  'RLM-02': {
    cai: ['**União** (A ∪ B), **interseção** (A ∩ B), **diferença** (A − B) e **complementar**.', '**n(A ∪ B) = n(A) + n(B) − n(A ∩ B).**', 'Três conjuntos: n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C).', 'Diagrama de Venn: **comece pela interseção** de todos e vá para fora.'],
    numeros: ['Conjunto com n elementos tem **2ⁿ subconjuntos** (incluindo ∅ e ele mesmo).', 'Exemplo: 40 leem A, 30 leem B, 10 leem os dois → 60 leem pelo menos um.', '"Somente A" = n(A) − n(A ∩ B).', 'Conjuntos numéricos: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ; irracionais = ℝ − ℚ.'],
    pegadinhas: ['"Pelo menos um" = união; "os dois" = interseção; "nenhum" = total − união.', '∅ é subconjunto de **qualquer** conjunto.', 'Pertence (∈) é elemento-conjunto; contido (⊂) é conjunto-conjunto.', 'Esquecer de subtrair a interseção conta as pessoas duas vezes.'],
    base: ['Teoria elementar dos conjuntos.'],
  },
  'RLM-03': {
    cai: ['**MMC** (eventos que se repetem juntos) e **MDC** (dividir em partes iguais, o maior tamanho possível).', 'Divisibilidade: por 3 e 9 (soma dos algarismos), por 4 (dois últimos), por 5 (termina em 0 ou 5), por 6 (por 2 e 3).', '**Porcentagem:** aumentos e descontos sucessivos se **multiplicam** (fatores).', '**Juros simples** J = C·i·t; **compostos** M = C·(1 + i)ᵗ.'],
    numeros: ['Aumento de 20% = ×1,20; desconto de 20% = ×0,80.', 'Aumento de 10% seguido de desconto de 10% = ×0,99 → **perda de 1%**.', 'C = 1.000, i = 10% a.m., t = 2: simples M = **1.200**; compostos M = **1.210**.', 'Taxas proporcionais (simples): 12% a.a. = 1% a.m.; nos compostos, **equivalentes**: (1 + i)ⁿ.', 'Frações e dízimas: 0,333... = 1/3; 0,1666... = 1/6.'],
    pegadinhas: ['Aumentos sucessivos **não se somam** (10% + 10% = 21%).', 'Porcentagem de porcentagem: 30% de 50% = 15%.', 'Variação percentual = (novo − antigo) ÷ **antigo**.', 'No curto prazo (t < 1), juros simples rendem **mais** que compostos.'],
    base: ['Aritmética e matemática financeira básica.'],
  },
  'RLM-04': {
    cai: ['**Razão** a/b; **proporção** a/b = c/d → a·d = b·c (produto dos meios = produto dos extremos).', '**Grandezas diretamente** proporcionais (uma dobra, a outra dobra) × **inversamente** (uma dobra, a outra cai pela metade).', '**Regra de três composta:** compare cada grandeza com a incógnita (direta ou inversa) e monte o produto.', '**Divisão proporcional:** reparta o total pela soma das partes (k = total ÷ soma).'],
    numeros: ['Dividir 900 na proporção 2, 3 e 4: k = 900/9 = 100 → **200, 300, 400**.', 'Inversamente a 2 e 3: proporcional a 1/2 e 1/3 (ou 3 e 2).', 'Medidas: 1 m³ = **1.000 L**; 1 dm³ = 1 L; 1 km² = 100 ha; 1 ha = 10.000 m².', 'Escala 1:50.000 → 1 cm no mapa = 500 m reais.', 'Velocidade média = distância ÷ tempo total (não é média das velocidades).'],
    pegadinhas: ['Mais operários → **menos** dias (inversa).', 'Mais horas por dia → menos dias (inversa).', 'Escala de área: o fator **ao quadrado**; de volume, ao cubo.', 'Converter unidades **antes** de montar a regra de três.'],
    base: ['Proporcionalidade e Sistema Internacional de Unidades.'],
  },
  'RLM-05': {
    cai: ['**Silogismo:** "todo A é B; todo B é C → todo A é C". Use diagramas para testar.', '**Argumento válido:** se as premissas forem V, a conclusão é obrigatoriamente V (validade ≠ verdade das premissas).', '**Modus ponens:** p → q; p; logo q. **Modus tollens:** p → q; ¬q; logo ¬p.', 'Falácias: **afirmar o consequente** (p → q; q; logo p) e **negar o antecedente** (p → q; ¬p; logo ¬q).'],
    numeros: ['Problemas de associação: monte uma **tabela** (pessoas × atributos) e marque X e ✓.', 'Ordenação: desenhe a fila com as restrições "antes/depois", "ao lado de".', 'Silogismo disjuntivo: p ∨ q; ¬p; logo q.', 'Dilema construtivo: p → q; r → s; p ∨ r; logo q ∨ s.'],
    pegadinhas: ['"Algum A é B" **não** garante "algum B não é A".', 'Argumento pode ser válido com premissa falsa.', '"Nenhum A é B" ≡ "nenhum B é A" (simétrico); "todo A é B" **não** é simétrico.', 'Comece pela informação mais **restritiva**.'],
    base: ['Lógica de argumentação (dedução).'],
  },
  'RLM-06': {
    cai: ['**Verdades e mentiras:** suponha que alguém diz a verdade e veja se há **contradição**.', 'Afirmações **contraditórias** (uma V, outra F) ajudam a achar o mentiroso.', '**Sequências lógicas:** procure padrão de soma, multiplicação, alternância, posição de letras.', '**Princípio da casa dos pombos:** n + 1 objetos em n gavetas → alguma tem pelo menos 2.'],
    numeros: ['Pior caso: para garantir 2 da mesma cor entre 3 cores, retire **4**.', 'Para garantir 3 da mesma cor entre 4 cores: 2·4 + 1 = **9**.', 'Calendário: 365 dias = 52 semanas + **1 dia**; bissexto, + 2.', 'Relógio: ponteiros se sobrepõem **11 vezes** em 12 horas.'],
    pegadinhas: ['"Exatamente um mente" × "pelo menos um mente": leia o enunciado com cuidado.', 'Quem sempre mente faz afirmações **sempre falsas**, inclusive sobre si.', 'Casa dos pombos: pense no **azar máximo**.', 'Sequência de letras: conte a posição no alfabeto (com ou sem K, W, Y, conforme o enunciado).'],
    base: ['Raciocínio analítico (questões de lógica de situação).'],
  },
  'RLM-07': {
    cai: ['**Leitura de tabelas e gráficos:** identifique título, unidades, escala e fonte antes de calcular.', 'Problemas com **equações do 1º grau** e **sistemas**: traduza o texto em incógnitas.', '**Média ponderada** = Σ(valor × peso) ÷ Σpesos.', 'Gráfico de setores: fatia = 360° × fração.'],
    numeros: ['"O dobro de um número menos 5 é 15" → 2x − 5 = 15 → x = **10**.', 'Idades: a diferença entre duas pessoas é **constante** no tempo.', 'Torneiras: 1/t = 1/t₁ + 1/t₂ (enche 3 h e 6 h → juntas, **2 h**).', '25% de um gráfico de setores = **90°**.'],
    pegadinhas: ['Eixo que não começa em zero **exagera** diferenças visualmente.', 'Crescimento em pontos percentuais ≠ crescimento percentual.', 'Média simples de médias de grupos diferentes exige ponderar pelo tamanho.', 'Confira as unidades (mil, milhões, %) antes de comparar.'],
    base: ['Interpretação de dados e álgebra elementar.'],
  },
  'RLM-08': {
    cai: ['**Princípio multiplicativo:** etapas independentes → multiplique as possibilidades.', '**Permutação** Pₙ = n! (todos, a ordem importa). **Arranjo** A(n,p) = n!/(n−p)! (ordem importa). **Combinação** C(n,p) = n!/[p!(n−p)!] (ordem **não** importa).', '**Probabilidade** = casos favoráveis ÷ casos possíveis.', 'Eventos independentes: P(A e B) = P(A)·P(B); união: P(A ou B) = P(A) + P(B) − P(A e B).'],
    numeros: ['Anagramas de AMOR: 4! = **24**; de ARARA: 5!/(3!·2!) = **10**.', 'Comissão de 3 entre 5: C(5,3) = **10**; presidente, vice e secretário: A(5,3) = **60**.', 'Duas moedas: P(duas caras) = 1/4; dois dados: P(soma 7) = 6/36 = **1/6**.', 'Complementar: P(pelo menos um) = 1 − P(nenhum).', 'Permutação circular: (n − 1)!.'],
    pegadinhas: ['Comissão (sem cargos) é **combinação**; com cargos é **arranjo**.', 'Sem reposição, a probabilidade muda a cada retirada.', 'Eventos **mutuamente exclusivos** não são independentes.', '"E" multiplica; "ou" soma (descontando a interseção).'],
    base: ['Análise combinatória e probabilidade clássica.'],
  },
  'RLM-09': {
    cai: ['**Áreas:** retângulo b·h; triângulo b·h/2; trapézio (B + b)·h/2; círculo **πr²**; losango D·d/2.', '**Perímetro** do círculo: **2πr**.', '**Pitágoras:** a² = b² + c² (triângulos 3-4-5, 5-12-13).', 'Soma dos ângulos internos do triângulo: **180°**; de um polígono de n lados: **(n − 2)·180°**.'],
    numeros: ['Volumes: cubo a³; paralelepípedo a·b·c; cilindro **πr²h**; cone πr²h/3; esfera 4πr³/3.', 'Diagonais de um polígono: n(n − 3)/2 (hexágono: **9**).', 'Ampliar lados em k: área × **k²**; volume × **k³**.', 'Triângulo equilátero de lado L: h = L√3/2.'],
    pegadinhas: ['Diâmetro ≠ raio: confira qual o enunciado deu.', 'Dobrar o raio do círculo **quadruplica** a área.', 'Converter unidades de área (m² → cm² ×10.000).', 'Semelhança: ângulos iguais e lados proporcionais.'],
    base: ['Geometria plana e espacial elementar.'],
  },
  'RLM-10': {
    cai: ['**Média aritmética** = soma ÷ quantidade; **mediana** = valor central do rol; **moda** = mais frequente.', 'Somar uma constante a todos os dados soma à média, mediana e moda; **não muda** a amplitude nem o desvio-padrão.', 'Multiplicar por k multiplica média e desvio-padrão por k (variância por k²).', '**Amplitude** = maior − menor.'],
    numeros: ['Dados 2, 3, 3, 5, 7: média **4**, mediana **3**, moda **3**, amplitude **5**.', 'Número par de dados: mediana = média dos **dois centrais**.', 'Incluir um valor igual à média **não** muda a média.', 'Nova média ao incluir x: (n·média + x)/(n + 1).'],
    pegadinhas: ['A **mediana** é pouco afetada por valores extremos; a média, muito.', 'Pode haver mais de uma moda (bimodal) ou nenhuma (amodal).', 'Ordene os dados antes de achar a mediana.', 'Média de porcentagens de grupos diferentes precisa de ponderação.'],
    base: ['Estatística descritiva básica (ver também a disciplina de Estatística).'],
  },
};
