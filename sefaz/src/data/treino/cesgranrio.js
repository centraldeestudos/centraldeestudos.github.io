// Simulado no estilo Cesgranrio: 40 questões autorais (25/12/2026), em revisão.
// Estilo: situação curta, comando que completa a frase e cinco alternativas enxutas. Nenhuma é cópia de prova.
import { criarTreino, AUTORIA_TREINO } from './base.js';

const de = (disciplina, linhas) => { const t = criarTreino(disciplina); return linhas.map(([id, top, enun, simples, alts]) => ({ ...t(id, top, enun, simples, alts.map(([x, c], i) => [x, `${i ? 'Incorreta' : 'Correta'}. ${c}`])), banca: 'Cesgranrio', autoria: { ...AUTORIA_TREINO, revisaoTecnica: 'Autor, 25/12/2026' } })); };

export const TREINO_CESGRANRIO = [
  ...de('PORT', [
    ['tr-cesg-port-01', 'PORT-05', 'O acento grave indicativo de crase está empregado de acordo com a norma-padrão em:', 'Só há crase quando a preposição "a" encontra o artigo feminino "a".', [
      ['O fiscal dirigiu-se à empresa autuada.', '"Dirigir-se a" pede preposição, e "empresa" aceita o artigo "a": a + a = à.'],
      ['O novo prazo começa à partir de amanhã.', '"Partir" é verbo, e não há crase antes de verbo: "a partir de".'],
      ['O auditor voltou à analisar o processo.', '"Analisar" é verbo, por isso não recebe artigo nem crase.'],
      ['O documento foi entregue à ele ontem.', '"Ele" é pronome pessoal e não aceita o artigo "a".'],
      ['O servidor chegou à pé ao posto fiscal.', '"Pé" é palavra masculina: "a pé", sem crase.']]],
    ['tr-cesg-port-02', 'PORT-04', 'A concordância verbal respeita a norma-padrão em:', 'Ache o sujeito. "Haver" (existir) e "fazer" (tempo) ficam no singular.', [
      ['Existem dúvidas sobre o cálculo.', '"Existir" concorda com o sujeito: "dúvidas" está no plural.'],
      ['Haviam muitos processos na mesa.', '"Haver" com sentido de existir é impessoal: "havia muitos processos".'],
      ['Fazem dois anos que a lei mudou.', '"Fazer" indicando tempo é impessoal: "faz dois anos".'],
      ['Falta dois documentos no processo.', 'O sujeito é "dois documentos": "faltam dois documentos".'],
      ['Vende-se impressoras usadas no local.', 'Na voz passiva sintética, o sujeito é "impressoras": "vendem-se".']]],
    ['tr-cesg-port-03', 'PORT-04', 'O pronome oblíquo átono está colocado conforme a norma-padrão em:', 'Palavra negativa e conjunção que inicia oração puxam o pronome para antes do verbo.', [
      ['Não se localizou o contribuinte.', 'A palavra negativa "não" atrai o pronome para antes do verbo (próclise).'],
      ['Me informaram o novo endereço.', 'A norma-padrão não aceita pronome átono no início da frase: "informaram-me".'],
      ['Quando avisaram-me, o prazo já acabara.', 'A conjunção "quando" pede próclise: "quando me avisaram".'],
      ['Informarei-lhe o resultado do recurso.', 'No futuro do presente, usa-se a mesóclise: "informar-lhe-ei".'],
      ['Ninguém entregou-lhe a notificação.', '"Ninguém" é palavra negativa e pede próclise: "ninguém lhe entregou".']]],
    ['tr-cesg-port-04', 'PORT-02', 'Em "Embora o prazo tivesse terminado, o recurso foi recebido", a conjunção "Embora" pode ser substituída, sem mudança de sentido, por', '"Embora" mostra um obstáculo que não impediu o fato: é ideia de concessão.', [
      ['Ainda que', 'Também exprime concessão e mantém o verbo no subjuntivo.'],
      ['Já que', 'Exprime causa: diria que o recurso foi recebido porque o prazo acabou.'],
      ['Desde que', 'Com o subjuntivo, exprime condição, e não concessão.'],
      ['Assim que', 'Exprime tempo: indica o momento em que algo acontece.'],
      ['À medida que', 'Exprime proporção entre dois fatos que evoluem juntos.']]],
    ['tr-cesg-port-05', 'PORT-05', 'A pontuação está de acordo com a norma-padrão em:', 'Não se separa com vírgula o sujeito do verbo nem o verbo do complemento.', [
      ['Os auditores, reunidos ontem, aprovaram o relatório.', 'A expressão intercalada fica entre duas vírgulas, e o sujeito continua ligado ao verbo.'],
      ['Os auditores reunidos ontem, aprovaram o relatório.', 'A vírgula única separa o sujeito do verbo "aprovaram".'],
      ['Os auditores aprovaram, o relatório de custos ontem.', 'A vírgula separa o verbo do seu complemento, "o relatório".'],
      ['Ontem os auditores, aprovaram o relatório de custos.', 'A vírgula ficou entre o sujeito "os auditores" e o verbo.'],
      ['Os auditores aprovaram o relatório, de custos ontem.', 'A vírgula separa o nome "relatório" da expressão que o completa.']]],
  ]),
  ...de('RLM', [
    ['tr-cesg-rlm-01', 'RLM-01', 'A negação lógica da afirmação "Se o sistema cai, então o atendimento para" é', 'Negar "se A, então B" é dizer que A aconteceu e B não aconteceu.', [
      ['O sistema cai e o atendimento não para.', 'É a forma da negação da condicional: mantém a primeira parte e nega a segunda.'],
      ['Se o sistema não cai, o atendimento não para.', 'Esta é a inversa da condicional, que não é a negação.'],
      ['Se o atendimento não para, o sistema não cai.', 'Esta é a contrapositiva, que equivale à frase original.'],
      ['O sistema não cai ou o atendimento para.', 'Esta frase equivale à condicional; portanto, não a nega.'],
      ['O sistema não cai e o atendimento não para.', 'A primeira parte deveria ser mantida, e aqui ela foi negada.']]],
    ['tr-cesg-rlm-02', 'RLM-08', 'Uma comissão de 3 pessoas será escolhida entre 7 servidores, sem distinção de cargos. O número de comissões diferentes que podem ser formadas é', 'A ordem não importa: é combinação de 7, tomados 3 a 3.', [
      ['35', 'C(7,3) = (7 × 6 × 5) ÷ (3 × 2 × 1) = 210 ÷ 6 = 35.'],
      ['21', 'É o valor de C(7,2), para comissões de 2 pessoas.'],
      ['210', 'É 7 × 6 × 5, que conta a mesma comissão em ordens diferentes.'],
      ['343', 'É 7³, que permitiria repetir a mesma pessoa.'],
      ['5.040', 'É 7!, o total de filas com os 7 servidores.']]],
    ['tr-cesg-rlm-03', 'RLM-04', 'Seis fiscais analisam 120 processos em 5 dias. No mesmo ritmo, 9 fiscais, em 8 dias, analisarão um total de processos igual a', 'Descubra quanto 1 fiscal faz em 1 dia e multiplique.', [
      ['288', 'Cada fiscal faz 120 ÷ (6 × 5) = 4 por dia. Então 9 × 8 × 4 = 288.'],
      ['128', 'Inverteu a razão dos fiscais: mais fiscais analisam mais processos, e não menos.'],
      ['180', 'Considerou só o aumento de fiscais e esqueceu os dias.'],
      ['192', 'Considerou só o aumento de dias e esqueceu os fiscais.'],
      ['300', 'Passa do que o ritmo permite: 9 × 8 × 4 dá 288.']]],
    ['tr-cesg-rlm-04', 'RLM-02', 'Em um grupo de 80 servidores, 50 falam inglês, 40 falam espanhol e 10 não falam nenhum dos dois idiomas. A quantidade de servidores que falam os dois idiomas é', 'Tire quem não fala nenhum. O que passar do total foi contado duas vezes.', [
      ['20', 'Falam ao menos um: 80 − 10 = 70. Então 50 + 40 − 70 = 20.'],
      ['10', 'É o número dos que não falam nenhum dos dois idiomas.'],
      ['30', 'É o número dos que falam só inglês: 50 − 20.'],
      ['70', 'É o número dos que falam pelo menos um idioma.'],
      ['90', 'É a soma 50 + 40, que conta duas vezes quem fala os dois.']]],
  ]),
  ...de('CONST', [
    ['tr-cesg-const-01', 'CONST-02', 'Um cidadão descobre que o banco de dados de um órgão público registra sua data de nascimento errada. O órgão recusa o pedido de correção. Para retificar o dado, o remédio constitucional adequado é o', 'Dado sobre a própria pessoa em banco público: pense em "data".', [
      ['habeas data', 'Serve para conhecer ou retificar dados da própria pessoa em registros públicos (art. 5º, LXXII).'],
      ['habeas corpus', 'Protege a liberdade de locomoção contra ilegalidade ou abuso de poder.'],
      ['mandado de injunção', 'Cabe quando a falta de norma regulamentadora impede o exercício de direito.'],
      ['mandado de segurança', 'Protege direito líquido e certo não amparado por habeas corpus ou habeas data.'],
      ['ação popular', 'Serve para anular ato lesivo ao patrimônio público, à moralidade ou ao meio ambiente.']]],
    ['tr-cesg-const-02', 'CONST-04', 'A lei que fixa o horário de funcionamento do comércio local é de competência', 'Assunto de interesse local é com quem está mais perto.', [
      ['do Município', 'É assunto de interesse local (art. 30, I), entendimento firmado na Súmula Vinculante 38.'],
      ['privativa da União', 'O horário do comércio local não está entre as matérias privativas da União.'],
      ['residual do Estado', 'O Estado fica com o que não lhe é vedado, mas o interesse local cabe ao Município.'],
      ['comum de todos os entes', 'A competência comum trata de tarefas administrativas, como cuidar da saúde.'],
      ['delegada pelo Congresso Nacional', 'O Município não precisa de delegação para legislar sobre interesse local.']]],
    ['tr-cesg-const-03', 'CONST-05', 'Segundo a Constituição Federal, o prazo de validade do concurso público será de', 'Existe um teto e uma única prorrogação.', [
      ['até dois anos, prorrogável uma vez, por igual período', 'É a regra do art. 37, III.'],
      ['dois anos, sem possibilidade de prorrogação do prazo', 'A Constituição permite uma prorrogação.'],
      ['até quatro anos, incluída eventual prorrogação, por decreto', 'O texto não fixa "até quatro anos" nem exige decreto.'],
      ['um ano, prorrogável tantas vezes quantas forem necessárias', 'O prazo é de até dois anos, com uma só prorrogação.'],
      ['até três anos, prorrogável uma única vez, por até dois anos', 'O limite é de dois anos, e a prorrogação é por igual período.']]],
  ]),
  ...de('ADM', [
    ['tr-cesg-adm-01', 'ADM-06', 'Diante de risco imediato à saúde, a vigilância sanitária interdita um estabelecimento por meios próprios, sem ordem judicial prévia. O atributo do ato administrativo que permite essa atuação direta é a', 'A Administração executou sozinha, sem ir ao juiz.', [
      ['autoexecutoriedade', 'Permite à Administração executar o ato por seus meios, nos casos previstos em lei ou de urgência.'],
      ['presunção de legitimidade', 'Faz supor que o ato é legal até prova em contrário, mas não trata da execução direta.'],
      ['discricionariedade técnica', 'É margem de escolha dada pela lei, e não um atributo de execução.'],
      ['tipicidade do ato', 'Exige que o ato corresponda a uma figura definida em lei.'],
      ['impessoalidade', 'É princípio da Administração, e não atributo do ato administrativo.']]],
    ['tr-cesg-adm-02', 'ADM-06', 'A Administração retira do mundo jurídico um ato válido, porque ele deixou de ser conveniente ao interesse público. Essa retirada denomina-se', 'Ato legal e inconveniente: revoga-se. Ato ilegal: anula-se.', [
      ['revogação, com efeitos a partir dela', 'Atinge ato válido, por conveniência e oportunidade, com efeitos ex nunc.'],
      ['anulação, com efeitos retroativos', 'A anulação recai sobre ato ilegal, e o ato do caso é válido.'],
      ['cassação, por falta do beneficiário', 'A cassação ocorre quando o beneficiário descumpre as condições.'],
      ['convalidação, com efeitos retroativos', 'Convalidar é corrigir defeito sanável para manter o ato.'],
      ['caducidade, por mudança na legislação', 'A caducidade ocorre quando nova lei torna o ato incompatível.']]],
    ['tr-cesg-adm-03', 'ADM-08', 'Um motorista de órgão estadual, em serviço, colide com o carro de um particular. O Estado indeniza a vítima e pretende cobrar o valor do servidor. Para isso, o Estado precisa demonstrar', 'O Estado responde sem culpa. O servidor só responde se teve dolo ou culpa.', [
      ['dolo ou culpa do servidor', 'É a condição da ação de regresso (art. 37, § 6º, da Constituição).'],
      ['apenas o nexo causal', 'O nexo basta para o Estado responder, mas não para o regresso contra o servidor.'],
      ['condenação criminal do servidor', 'As esferas são independentes, e a Constituição não exige condenação penal.'],
      ['culpa concorrente da vítima', 'A culpa da vítima pode reduzir a indenização, mas não fundamenta o regresso.'],
      ['reincidência do servidor na falta', 'A Constituição não exige reincidência para a ação de regresso.']]],
    ['tr-cesg-adm-04', 'ADM-05', 'Após processo administrativo, a autoridade aplica suspensão a um servidor que descumpriu dever funcional. Nesse caso, foi exercido o poder', 'Punição interna, a quem tem vínculo com a Administração.', [
      ['disciplinar', 'Permite apurar infrações e punir servidores e pessoas sujeitas à disciplina administrativa.'],
      ['de polícia', 'Limita atividades de particulares em geral, em favor do interesse público.'],
      ['regulamentar', 'Permite editar atos gerais para a fiel execução da lei.'],
      ['vinculado de tutela', 'A tutela é o controle da Administração direta sobre a indireta.'],
      ['constituinte derivado', 'É o poder de reformar a Constituição, estranho à gestão de servidores.']]],
  ]),
  ...de('TRIB', [
    ['tr-cesg-trib-01', 'TRIB-01', 'Um Município cobra determinado valor dos restaurantes em razão da fiscalização sanitária que efetivamente realiza neles. Essa cobrança tem natureza jurídica de', 'Fiscalizar é exercer o poder de polícia.', [
      ['taxa', 'O exercício regular do poder de polícia é fato gerador de taxa (art. 145, II, da Constituição).'],
      ['imposto', 'O imposto não depende de atividade estatal específica ligada ao contribuinte.'],
      ['tarifa', 'A tarifa é preço público, de regime contratual, e não tributo.'],
      ['contribuição de melhoria', 'Exige obra pública de que decorra valorização imobiliária.'],
      ['empréstimo compulsório', 'É de competência da União, por lei complementar, em hipóteses restritas.']]],
    ['tr-cesg-trib-02', 'TRIB-05', 'Lei estadual publicada em 15 de novembro de 2026 aumenta a alíquota geral do ICMS. Respeitadas as regras constitucionais de anterioridade, o aumento poderá ser cobrado', 'O ICMS precisa esperar o ano seguinte e também 90 dias.', [
      ['em fevereiro de 2027, passados noventa dias da publicação', 'Valem juntas a anterioridade anual e a nonagesimal (art. 150, III, "b" e "c"); os 90 dias terminam em fevereiro.'],
      ['na data da publicação, por se tratar de imposto estadual', 'O ICMS não está livre das duas anterioridades nesse caso.'],
      ['em 1º de janeiro de 2027, primeiro dia do exercício seguinte', 'Nessa data ainda não teriam passado noventa dias da publicação.'],
      ['quarenta e cinco dias depois da publicação oficial da lei', 'Esse é o prazo geral de vigência das leis, e não o da anterioridade tributária.'],
      ['em 1º de janeiro de 2028, segundo exercício após a publicação', 'A Constituição não exige esperar dois exercícios.']]],
    ['tr-cesg-trib-03', 'TRIB-04', 'O dever de emitir documento fiscal, imposto pela legislação no interesse da fiscalização, constitui obrigação tributária', 'Pagar é principal. Fazer ou deixar de fazer é acessória.', [
      ['acessória', 'Tem por objeto prestações, positivas ou negativas, no interesse da arrecadação ou da fiscalização (CTN, art. 113, § 2º).'],
      ['principal', 'A principal tem por objeto o pagamento de tributo ou penalidade pecuniária.'],
      ['alternativa', 'O CTN divide a obrigação tributária em principal e acessória.'],
      ['solidária', 'A solidariedade trata de quem responde pela dívida, e não do tipo de dever.'],
      ['subsidiária', 'O termo se refere à ordem de responsabilidade, e não ao dever de emitir nota.']]],
    ['tr-cesg-trib-04', 'TRIB-03', 'De acordo com o Código Tributário Nacional, a legislação tributária que dispõe sobre outorga de isenção deve ser interpretada', 'Benefício fiscal não se estica nem se adivinha.', [
      ['literalmente', 'É o que determina o art. 111, II, do CTN.'],
      ['por analogia', 'A analogia serve para suprir lacunas e não pode ampliar a isenção.'],
      ['por equidade', 'A equidade não pode dispensar o pagamento de tributo devido (art. 108, § 2º).'],
      ['extensivamente', 'Ampliar o alcance contraria a interpretação literal exigida.'],
      ['a favor do acusado', 'Essa regra (art. 112) vale para a lei que define infrações ou comina penalidades.']]],
  ]),
  ...de('CONT', [
    ['tr-cesg-cont-01', 'CONT-02', 'Uma empresa apresenta ativo total de R$ 500.000,00 e obrigações com terceiros de R$ 320.000,00. O patrimônio líquido, em reais, é de', 'Patrimônio líquido = ativo − passivo exigível.', [
      ['180.000,00', '500.000 − 320.000 = 180.000.'],
      ['320.000,00', 'É o valor das obrigações com terceiros.'],
      ['500.000,00', 'É o ativo total, igual à soma do passivo com o patrimônio líquido.'],
      ['820.000,00', 'Somou ativo e obrigações, quando se deve subtrair.'],
      ['680.000,00', 'Somou 180.000 ao ativo; a diferença é o próprio patrimônio líquido.']]],
    ['tr-cesg-cont-02', 'CONT-03', 'A compra de mercadorias a prazo, sem considerar tributos, é um fato contábil', 'Entrou mercadoria e nasceu uma dívida igual. O patrimônio líquido mudou?', [
      ['permutativo, com aumento do ativo e do passivo', 'Sobem estoque e fornecedores no mesmo valor, sem alterar o patrimônio líquido.'],
      ['permutativo, com troca apenas entre contas do ativo', 'Seria assim na compra à vista: sai dinheiro e entra mercadoria.'],
      ['modificativo aumentativo, com aumento do ativo', 'O patrimônio líquido não aumenta, porque a dívida cresce junto.'],
      ['modificativo diminutivo, com aumento do passivo', 'O patrimônio líquido não diminui, porque o ativo cresce junto.'],
      ['misto aumentativo, com registro simultâneo de receita', 'A compra não gera receita; o resultado só aparece na venda.']]],
    ['tr-cesg-cont-03', 'CONT-09', 'No período, uma empresa comercial registrou, em reais: vendas brutas de 200.000; devoluções de vendas de 10.000; ICMS sobre vendas de 30.000; e custo das mercadorias vendidas de 90.000. O lucro bruto, em reais, foi de', 'Primeiro ache a receita líquida; depois tire o custo.', [
      ['70.000', 'Receita líquida: 200.000 − 10.000 − 30.000 = 160.000. Lucro bruto: 160.000 − 90.000 = 70.000.'],
      ['80.000', 'Esqueceu as devoluções de vendas.'],
      ['100.000', 'Esqueceu o ICMS sobre vendas.'],
      ['110.000', 'Tirou só o custo das vendas brutas, sem as deduções.'],
      ['160.000', 'É a receita líquida, antes de tirar o custo.']]],
    ['tr-cesg-cont-04', 'CONT-06', 'Uma máquina custou R$ 60.000,00, tem valor residual de R$ 6.000,00 e vida útil de 5 anos. Pelo método linear, após 2 anos completos de uso, seu valor contábil, em reais, será de', 'Deprecie só o que passa do residual. Depois, tire do custo.', [
      ['38.400,00', 'Por ano: (60.000 − 6.000) ÷ 5 = 10.800. Em 2 anos: 21.600. Valor contábil: 60.000 − 21.600 = 38.400.'],
      ['36.000,00', 'Depreciou o custo inteiro, sem separar o valor residual.'],
      ['32.400,00', 'Tirou a depreciação de 54.000, quando deveria tirar do custo de 60.000.'],
      ['49.200,00', 'Considerou apenas um ano de depreciação.'],
      ['21.600,00', 'É a depreciação acumulada, e não o valor contábil.']]],
  ]),
  ...de('EST', [
    ['tr-cesg-est-01', 'EST-03', 'Considere os dados 4, 8, 3, 9, 6, 8. A mediana desse conjunto é', 'Coloque em ordem. Com quantidade par, faça a média dos dois do meio.', [
      ['7', 'Em ordem: 3, 4, 6, 8, 8, 9. A mediana é (6 + 8) ÷ 2 = 7.'],
      ['6', 'É a média dos dois do meio sem ordenar: (3 + 9) ÷ 2.'],
      ['8', 'É a moda, o valor que mais se repete.'],
      ['9', 'É o maior valor do conjunto.'],
      ['6,3', 'É a média aproximada: 38 ÷ 6.']]],
    ['tr-cesg-est-02', 'EST-04', 'Um conjunto de dados tem média 50 e desvio-padrão 5. O coeficiente de variação desse conjunto é de', 'Coeficiente de variação = desvio-padrão ÷ média.', [
      ['10%', '5 ÷ 50 = 0,10, ou seja, 10%.'],
      ['5%', 'Repetiu o desvio-padrão, sem dividir pela média.'],
      ['25%', 'Usou a variância (5² = 25) como se fosse porcentagem.'],
      ['45%', 'Subtraiu o desvio-padrão da média.'],
      ['55%', 'Somou a média e o desvio-padrão.']]],
    ['tr-cesg-est-03', 'EST-06', 'Uma variável tem distribuição normal com média 100 e desvio-padrão 10. A probabilidade de um valor estar entre 90 e 110 é de, aproximadamente,', '90 e 110 estão a 1 desvio-padrão da média.', [
      ['68%', 'Cerca de 68% dos valores ficam a até 1 desvio-padrão da média.'],
      ['34%', 'É só um dos lados, entre a média e 1 desvio-padrão.'],
      ['50%', 'É a área de metade da curva, acima ou abaixo da média.'],
      ['95%', 'Corresponde a cerca de 2 desvios-padrão, entre 80 e 120.'],
      ['99,7%', 'Corresponde a 3 desvios-padrão, entre 70 e 130.']]],
  ]),
  ...de('GEST', [
    ['tr-cesg-gest-01', 'GEST-03', 'Na teoria dos dois fatores, de Herzberg, o salário e as condições físicas de trabalho são classificados como fatores', 'Quando faltam, causam insatisfação; quando existem, só evitam o problema.', [
      ['higiênicos', 'Evitam a insatisfação, mas sozinhos não geram motivação duradoura.'],
      ['motivacionais', 'São os ligados ao conteúdo do trabalho, como realização e reconhecimento.'],
      ['de autorrealização', 'É o nível mais alto da pirâmide de Maslow, outra teoria.'],
      ['de expectativa', 'Expectativa é conceito da teoria de Vroom.'],
      ['de equidade', 'Equidade é conceito da teoria de Adams, sobre comparação de recompensas.']]],
    ['tr-cesg-gest-02', 'GEST-05', 'Para identificar as possíveis causas do atraso no atendimento, uma equipe organiza as hipóteses em categorias como método, mão de obra, máquina e material. A ferramenta da qualidade utilizada é o', 'O desenho lembra uma espinha de peixe, com as causas nas pontas.', [
      ['diagrama de Ishikawa', 'Organiza as causas possíveis de um problema em categorias; é o diagrama de causa e efeito.'],
      ['diagrama de Pareto', 'Ordena as causas por frequência ou impacto, para priorizar as principais.'],
      ['gráfico de dispersão', 'Mostra a relação entre duas variáveis.'],
      ['fluxograma', 'Representa a sequência de etapas de um processo.'],
      ['histograma', 'Mostra a distribuição de frequências de um conjunto de dados.']]],
    ['tr-cesg-gest-03', 'GEST-04', 'Uma unidade manteve o número de atendimentos e reduziu os recursos gastos para realizá-los. O ganho observado refere-se à', 'Mesmo resultado, com menos recursos.', [
      ['eficiência', 'Relaciona o que se produz com os recursos usados.'],
      ['eficácia', 'Mede o alcance da meta, sem olhar os recursos usados.'],
      ['efetividade', 'Mede o impacto do resultado na vida das pessoas.'],
      ['equidade', 'Trata da justiça na distribuição dos serviços.'],
      ['universalidade', 'Trata do acesso de todos ao serviço.']]],
  ]),
  ...de('TI', [
    ['tr-cesg-ti-01', 'TI-06', 'Um relatório deve listar todos os contribuintes cadastrados, inclusive os que não têm nota fiscal emitida. Considerando CONTRIBUINTE como a tabela à esquerda e NOTA como a tabela à direita, a junção SQL adequada é', 'Quer tudo da esquerda, mesmo sem par na direita.', [
      ['LEFT JOIN', 'Mantém todas as linhas da esquerda e preenche com nulos o que não tem par.'],
      ['INNER JOIN', 'Deixaria de fora os contribuintes sem nota.'],
      ['RIGHT JOIN', 'Manteria todas as notas, e não todos os contribuintes.'],
      ['CROSS JOIN', 'Combinaria cada contribuinte com todas as notas.'],
      ['NATURAL JOIN', 'Junta por colunas de mesmo nome e descarta quem não tem par.']]],
    ['tr-cesg-ti-02', 'TI-06', 'A tabela SERVIDOR(matricula, nome, cod_setor, nome_setor) tem chave primária simples, matricula, e está na segunda forma normal. O atributo nome_setor depende de cod_setor. Para atingir a terceira forma normal, é preciso eliminar a dependência', 'Um atributo comum depende de outro atributo comum.', [
      ['transitiva', 'nome_setor depende da chave por meio de cod_setor: é o que a 3FN elimina.'],
      ['parcial', 'A dependência parcial exige chave composta e é tratada na 2FN.'],
      ['multivalorada', 'É tratada na quarta forma normal.'],
      ['de junção', 'É tratada na quinta forma normal.'],
      ['funcional trivial', 'Ocorre quando o atributo depende de um conjunto que já o contém e não causa problema.']]],
    ['tr-cesg-ti-03', 'TI-07', 'Considere o vetor v = [3, 1, 4, 1, 5], com índices iniciados em 0, e o trecho:\n\ns ← 0\npara i de 0 até 4 passo 2 faça\n   s ← s + v[i]\nfim para\n\nAo final da execução, o valor de s é', 'O laço visita os índices 0, 2 e 4.', [
      ['12', 'v[0] + v[2] + v[4] = 3 + 4 + 5 = 12.'],
      ['2', 'Somou os índices ímpares: v[1] + v[3] = 1 + 1.'],
      ['6', 'Somou os próprios índices (0 + 2 + 4), e não os valores.'],
      ['7', 'Parou antes do índice 4: 3 + 4.'],
      ['14', 'Somou todos os elementos do vetor.']]],
    ['tr-cesg-ti-04', 'TI-09', 'Ana envia a Bruno um documento assinado digitalmente com criptografia assimétrica. Para verificar a assinatura, Bruno utiliza a chave', 'Quem assina usa o segredo. Quem confere usa o que é público.', [
      ['pública de Ana', 'A assinatura é feita com a chave privada de Ana e conferida com a pública dela.'],
      ['privada de Ana', 'Só Ana conhece essa chave; ela serve para assinar.'],
      ['pública de Bruno', 'Serviria para cifrar mensagens destinadas a Bruno.'],
      ['privada de Bruno', 'Serviria para decifrar o que foi cifrado com a pública de Bruno.'],
      ['simétrica da sessão', 'É usada para cifrar o conteúdo com rapidez, e não para conferir assinatura.']]],
    ['tr-cesg-ti-05', 'TI-11', 'Uma sub-rede IPv4 usa a máscara /27. A quantidade de endereços que podem ser atribuídos a hosts nessa sub-rede é', 'Sobram 5 bits. Tire o endereço de rede e o de broadcast.', [
      ['30', '32 − 27 = 5 bits: 2⁵ = 32 endereços, menos rede e broadcast.'],
      ['14', 'É o valor para a máscara /28.'],
      ['27', 'Repetiu o tamanho do prefixo da máscara.'],
      ['32', 'Esqueceu de tirar os endereços de rede e de broadcast.'],
      ['62', 'É o valor para a máscara /26.']]],
    ['tr-cesg-ti-06', 'TI-10', 'No Linux, o comando chmod 640 relatorio.txt faz com que o arquivo possa ser', 'Some 4 (ler), 2 (gravar) e 1 (executar). A ordem é dono, grupo e outros.', [
      ['lido e alterado pelo dono e apenas lido pelo grupo', '6 = 4 + 2 (dono lê e grava), 4 (grupo lê) e 0 (outros sem acesso).'],
      ['lido e alterado pelo dono e pelos membros do grupo', 'Seria 660: o grupo teria 6, e não 4.'],
      ['lido e executado pelo dono e apenas lido pelo grupo', 'Ler e executar seria 5, e não 6.'],
      ['lido por todos e alterado apenas pelo dono do arquivo', 'Seria 644: os outros teriam 4, e não 0.'],
      ['lido, alterado e executado apenas pelo dono do arquivo', 'Seria 700: o dono teria 7, e o grupo não teria acesso.']]],
    ['tr-cesg-ti-07', 'TI-12', 'Em um data warehouse modelado em esquema estrela, os valores numéricos que serão somados e analisados, como o valor arrecadado, ficam armazenados na', 'O centro da estrela guarda as medidas.', [
      ['tabela fato', 'Guarda as medidas e as chaves que ligam às dimensões.'],
      ['tabela dimensão', 'Guarda as descrições usadas para filtrar e agrupar, como município e data.'],
      ['área de staging', 'É a área temporária por onde os dados passam antes da carga.'],
      ['camada de metadados', 'Descreve os dados, como origem e formato, e não guarda as medidas.'],
      ['chave substituta', 'É o identificador artificial de uma linha da dimensão.']]],
    ['tr-cesg-ti-08', 'TI-01', 'Na data de controle de um projeto, o valor planejado é de R$ 100 mil, o valor agregado é de R$ 80 mil e o custo real é de R$ 90 mil. Conclui-se que o projeto está', 'Compare o valor agregado com o planejado (prazo) e com o custo real (custo).', [
      ['atrasado e acima do custo previsto', 'IDP = 80 ÷ 100 = 0,80 e IDC = 80 ÷ 90 ≈ 0,89: os dois estão abaixo de 1.'],
      ['atrasado e abaixo do custo previsto', 'O custo está pior que o previsto, pois o valor agregado é menor que o custo real.'],
      ['adiantado e acima do custo previsto', 'O valor agregado é menor que o planejado: há atraso.'],
      ['adiantado e abaixo do custo previsto', 'Os dois índices estão abaixo de 1, o que indica o contrário.'],
      ['no prazo e exatamente no custo previsto', 'Para isso, os três valores teriam de ser iguais.']]],
    ['tr-cesg-ti-09', 'TI-08', 'Em uma API REST, o método HTTP indicado para substituir por completo um recurso existente, com o mesmo efeito ainda que a requisição seja repetida, é o', 'Substitui tudo e pode repetir sem criar outro.', [
      ['PUT', 'Substitui o recurso indicado e é idempotente.'],
      ['POST', 'Costuma criar um recurso e não é idempotente: repetir pode criar outro.'],
      ['PATCH', 'Faz alteração parcial do recurso, e não a substituição completa.'],
      ['GET', 'Apenas consulta o recurso, sem alterar.'],
      ['OPTIONS', 'Informa as opções de comunicação disponíveis para o recurso.']]],
    ['tr-cesg-ti-10', 'TI-04', 'Depois de corrigir um defeito no módulo de emissão de guias, a equipe executa novamente testes que já haviam passado, para verificar se a mudança não afetou outras funções. Esse tipo de teste é denominado teste de', 'A pergunta é: o que funcionava continua funcionando?', [
      ['regressão', 'Repete testes depois de uma mudança para achar efeitos indesejados em partes já aprovadas.'],
      ['aceitação', 'Verifica se o sistema atende às necessidades do usuário ou do contrato.'],
      ['carga', 'Mede o comportamento do sistema com o volume de uso esperado.'],
      ['usabilidade', 'Avalia a facilidade de uso pelas pessoas.'],
      ['unidade', 'Verifica isoladamente uma pequena parte do código, como uma função.']]],
  ]),
];
