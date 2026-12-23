// Banco de treino — Direito Tributário, parte 4 (22/12/2026): mais 30 questões autorais (270 → 300).
// Cada alternativa é "texto ~ comentário"; a primeira é a correta (a posição muda pela rotação do base.js).
import { criarTreino } from './base.js';

const t = criarTreino('TRIB');
const q = (id, topico, enunciado, simples, ...alts) => t(id, topico, enunciado, simples,
  alts.map((a, i) => { const [texto, com] = a.split(' ~ '); return [texto, `${i ? 'Incorreta' : 'Correta'}. ${com}`]; }));

export const TREINO_TRIB_4 = [
  // ---------- TRIB-01 · Tributo ----------
  q('tr-trib01-31', 'TRIB-01', 'O dono de um bar que funcionava sem alvará alega que não deve imposto, porque sua atividade era irregular. Segundo o art. 118 do CTN, a alegação é',
    'O imposto olha o dinheiro que circulou, não se a atividade era certa.',
    'errada, pois a validade dos atos não afeta o fato gerador. ~ A definição legal é interpretada sem olhar a validade jurídica dos atos.', 'certa, pois tributo não pode alcançar ato irregular. ~ O tributo não é punição e pode alcançá-lo.', 'certa, pois a irregularidade gera imunidade. ~ Imunidade vem da Constituição.', 'errada, pois o imposto é a punição pela irregularidade. ~ Tributo não é sanção de ato ilícito.', 'certa, se o bar pagar a multa pela falta do alvará. ~ A multa não dispensa o imposto.'),
  q('tr-trib01-32', 'TRIB-01', 'O Estado asfaltou uma avenida, e os imóveis vizinhos se valorizaram. Para cobrar tributo dos proprietários em razão dessa valorização, a espécie adequada é a',
    'Obra pública que valoriza o imóvel.',
    'contribuição de melhoria. ~ Ela decorre de obra pública com valorização imobiliária.', 'taxa de serviço público. ~ Ela exige serviço específico e divisível.', 'taxa de poder de polícia. ~ Ela exige fiscalização estatal.', 'contribuição de iluminação. ~ Ela custeia a iluminação pública.', 'tarifa de uso da avenida. ~ Tarifa não é tributo.'),
  q('tr-trib01-33', 'TRIB-01', 'O serviço público que pode ser destacado em unidades e usado separadamente por cada usuário é, para o art. 79 do CTN, respectivamente,',
    'Específico: dá para separar. Divisível: dá para medir quem usou.',
    'específico e divisível. ~ São os dois requisitos do serviço custeado por taxa.', 'divisível e específico. ~ A ordem das definições está trocada.', 'geral e indivisível. ~ Esse serviço é custeado por impostos.', 'potencial e efetivo. ~ São formas de utilização, não atributos do serviço.', 'essencial e gratuito. ~ Não são os requisitos do artigo.'),

  // ---------- TRIB-02 · Normas e fontes ----------
  q('tr-trib02-31', 'TRIB-02', 'Um Município aumentou a alíquota do ISS por decreto do Prefeito. Segundo o art. 97 do CTN e o art. 150, I, da CF, o aumento é',
    'Aumentar imposto é só por lei votada na Câmara. Decreto do Prefeito não basta.',
    'inválido, pois exige lei. ~ É o princípio da legalidade.', 'válido, por ser ato do Executivo. ~ O decreto não pode aumentar o ISS.', 'válido, se for publicado no ano anterior. ~ A anterioridade não supre a falta de lei.', 'inválido, pois exige emenda à CF. ~ Basta lei.', 'válido, se a Câmara for avisada. ~ O aviso não substitui a lei.'),
  q('tr-trib02-32', 'TRIB-02', 'O Fisco publicou decreto que antecipou o dia de pagamento de um tributo, sem que a lei fixasse a data. Segundo o STF, a alteração do prazo de recolhimento',
    'Mudar a data de pagar não é aumentar imposto.',
    'pode ser feita por norma infralegal. ~ O prazo não está entre as matérias reservadas à lei.', 'exige lei complementar. ~ A matéria não é reservada a ela.', 'exige lei ordinária e um ano de espera. ~ A mudança de prazo não se sujeita à anterioridade.', 'é proibida depois da publicação da lei. ~ Não há essa proibição.', 'só pode ser feita pelo Senado Federal. ~ Não é competência do Senado.'),
  q('tr-trib02-33', 'TRIB-02', 'Uma medida provisória aumentou, em julho de 2026, a alíquota do ITR, que obedece à anterioridade anual. Pelo art. 62, § 2º, da CF, a cobrança em 2027 depende',
    'A medida precisa virar lei até 31 de dezembro.',
    'da conversão em lei até o fim de 2026. ~ É a regra para impostos sujeitos à anterioridade anual.', 'da simples edição da medida em 2026. ~ É preciso a conversão no mesmo exercício.', 'da conversão em lei até o fim de 2027. ~ A conversão deve ocorrer no ano da edição.', 'da aprovação de resolução do Senado. ~ Não há essa exigência.', 'de decreto que confirme a alíquota. ~ O decreto não substitui a conversão.'),

  // ---------- TRIB-03 · Legislação tributária ----------
  q('tr-trib03-31', 'TRIB-03', 'O fato gerador ocorreu em 2024, com alíquota de 18%. O lançamento foi feito em 2026, quando a alíquota era de 20%. Segundo o art. 144 do CTN, aplica-se a alíquota de',
    'Vale a lei do dia em que o fato aconteceu.',
    '18%. ~ O lançamento se reporta à data do fato gerador, ainda que a lei tenha mudado.', '20%. ~ É a alíquota da data do lançamento, que não importa.', '19%. ~ Não se faz média das alíquotas.', '20%, só sobre a multa. ~ A alíquota não se aplica à multa.', '0%, pela mudança da lei. ~ A mudança não extingue o tributo.'),
  q('tr-trib03-32', 'TRIB-03', 'Uma lei nova deixou de tratar como infração a falta de certo livro fiscal. A empresa Alfa foi multada antes da lei e ainda discute a multa na via administrativa. A lei nova',
    'Se deixou de ser infração e ainda não acabou, a lei boa volta no tempo.',
    'alcança o caso, pois o ato não foi definitivamente julgado. ~ É a retroatividade benigna do art. 106, II, do CTN.', 'não alcança o caso, pois a lei só vale para o futuro. ~ Há exceção para infrações.', 'alcança o caso, mesmo que a multa já tenha sido julgada em definitivo. ~ O CTN exige ato não definitivamente julgado.', 'não alcança o caso, pois a multa é um tributo. ~ Multa não é tributo.', 'alcança o caso só com autorização do CONFAZ. ~ Não há essa exigência.'),
  q('tr-trib03-33', 'TRIB-03', 'Por falta de regra expressa, um auditor usou analogia para cobrar taxa de situação não prevista em lei. Segundo o art. 108, § 1º, do CTN, isso é',
    'Analogia ajuda a completar a lei, mas não pode criar uma cobrança nova.',
    'vedado, pois a analogia não pode exigir tributo novo. ~ É limite expresso do artigo.', 'permitido, pois a analogia é o primeiro método. ~ Ela é o primeiro, mas não pode criar tributo.', 'permitido, se o valor cobrado for pequeno. ~ O valor não importa.', 'vedado, pois o CTN proíbe toda analogia. ~ Ela é admitida para integrar a lei.', 'permitido, se o contribuinte for avisado. ~ O aviso não supre a falta de lei.'),

  // ---------- TRIB-04 · Obrigação tributária ----------
  q('tr-trib04-31', 'TRIB-04', 'Uma entidade imune não emitiu os documentos fiscais exigidos na legislação. Quanto à obrigação acessória, é correto afirmar que a imunidade',
    'Não paga imposto, mas tem de prestar contas.',
    'não a dispensa. ~ As obrigações acessórias independem da obrigação principal.', 'a dispensa por completo. ~ A imunidade alcança o imposto, não os deveres.', 'a transforma em taxa. ~ Não há essa conversão.', 'a transfere ao Município. ~ O dever é da entidade.', 'a reduz pela metade. ~ Não há essa regra.'),
  q('tr-trib04-32', 'TRIB-04', 'Três sócios são devedores solidários de um tributo, e um deles pagou tudo. Segundo o art. 125, I, do CTN, o pagamento',
    'Um pagou, todos estão quites com o Fisco.',
    'aproveita aos demais. ~ É um dos efeitos da solidariedade.', 'libera só quem pagou. ~ O efeito alcança os outros.', 'libera os demais pela metade. ~ O efeito é integral.', 'é nulo, por exceder a parte dele. ~ Na solidariedade ele deve o todo.', 'só vale com acordo dos três. ~ Não há essa exigência.'),
  q('tr-trib04-33', 'TRIB-04', 'Uma criança de 5 anos recebeu imóvel por herança e, pela lei municipal, é proprietária. Quanto ao IPTU, segundo o art. 126 do CTN, ela',
    'Para dever imposto, não importa a idade.',
    'pode ser contribuinte, pois a capacidade tributária independe da civil. ~ Os pais podem responder na forma da lei.', 'não pode ser contribuinte, pois é incapaz na lei civil. ~ A capacidade civil é irrelevante.', 'só será contribuinte ao completar dezoito anos de idade. ~ Não há essa espera.', 'é isenta do imposto até completar doze anos de idade. ~ O CTN não prevê essa isenção.', 'só será contribuinte se tiver renda própria comprovada. ~ O fato gerador é a propriedade.'),
  q('tr-trib04-34', 'TRIB-04', 'O sujeito passivo que tem relação pessoal e direta com o fato gerador e aquele que, sem ser esse, tem a obrigação por disposição de lei são, segundo o art. 121 do CTN, respectivamente,',
    'Um praticou o fato; o outro a lei mandou pagar.',
    'contribuinte e responsável. ~ São as duas espécies de sujeito passivo.', 'responsável e contribuinte. ~ A ordem está trocada.', 'credor e devedor. ~ Os dois são devedores.', 'fiador e avalista. ~ São figuras do direito privado.', 'substituto e sucessor. ~ São modalidades de responsável.'),

  // ---------- TRIB-05 · Limitações ----------
  q('tr-trib05-31', 'TRIB-05', 'Lei estadual publicada em 15 de novembro de 2026 aumentou a alíquota do ICMS. Pelas anterioridades anual e nonagesimal, o aumento pode ser cobrado a partir de',
    'Conta os 90 dias e vê se já virou o ano. Vale o que vier depois.',
    '13 de fevereiro de 2027. ~ São 90 dias após a publicação, já no exercício seguinte.', '1º de janeiro de 2027. ~ Ainda não teriam passado 90 dias.', '15 de novembro de 2026. ~ As duas anterioridades impedem a cobrança imediata.', '15 de dezembro de 2026. ~ O prazo não é de 30 dias.', '1º de janeiro de 2028. ~ A espera não é tão longa.'),
  q('tr-trib05-32', 'TRIB-05', 'Uma prefeitura aluga a um comerciante um imóvel que pertence a ela, e o comerciante o usa para fim privado lucrativo. Segundo o STF (Tema 437), quanto ao IPTU, a imunidade recíproca',
    'O comerciante não pode se esconder atrás do governo.',
    'não beneficia o particular que explora o imóvel. ~ O STF admite a cobrança do particular ocupante com fim lucrativo.', 'beneficia o particular, por ser bem público. ~ O STF afastou esse benefício.', 'beneficia o particular, se houver contrato. ~ O contrato não estende a imunidade.', 'só existe para imóveis da União Federal. ~ Ela alcança todos os entes.', 'beneficia o particular por cinco anos. ~ Não há esse prazo.'),
  q('tr-trib05-33', 'TRIB-05', 'Uma nota fiscal informa ao comprador o valor aproximado dos tributos embutidos no preço. A Constituição, no art. 150, § 5º, manda a lei prever medidas para que os consumidores',
    'O povo tem direito de saber quanto paga de imposto.',
    'sejam esclarecidos sobre os impostos nos preços. ~ É a transparência fiscal nas mercadorias e serviços.', 'recebam de volta os impostos pagos no ano. ~ O parágrafo trata de informação.', 'escolham quais impostos desejam pagar. ~ O tributo é compulsório.', 'paguem os impostos direto ao Município. ~ O parágrafo trata de informação.', 'fiquem livres de impostos em alimentos. ~ O parágrafo não cria imunidade.'),
  q('tr-trib05-34', 'TRIB-05', 'O Fisco apreendeu as mercadorias de uma loja e só as devolverá quando o imposto atrasado for pago. Segundo a Súmula 323 do STF, essa conduta é',
    'Não se prende mercadoria para forçar pagamento.',
    'inadmissível, por ser meio coercitivo de cobrança. ~ O Fisco tem meios próprios, como a execução fiscal.', 'admissível, pois garante o crédito tributário. ~ O STF não aceita esse meio.', 'admissível, se o valor da dívida for alto. ~ O valor não muda a regra.', 'admissível, se houver lei municipal. ~ A lei local não afasta o entendimento.', 'inadmissível só para bens importados. ~ A regra é geral.'),

  // ---------- TRIB-06 · União ----------
  q('tr-trib06-31', 'TRIB-06', 'A União criou, por lei complementar, um imposto novo, não cumulativo, com fato gerador e base de cálculo diferentes dos já previstos na CF. Trata-se de exercício da competência',
    'Imposto que não estava na lista: residual.',
    'residual. ~ Art. 154, I, da CF.', 'comum. ~ Ela trata de taxas e contribuições de melhoria.', 'extraordinária. ~ Ela trata de guerra externa.', 'cumulativa. ~ Ela trata dos Territórios e do DF.', 'delegada. ~ A competência tributária é indelegável.'),
  q('tr-trib06-32', 'TRIB-06', 'O Presidente da República aumentou por decreto, dentro dos limites da lei, a alíquota do imposto de importação. Segundo o art. 153, § 1º, e o art. 150, § 1º, da CF, o aumento',
    'Imposto que regula o comércio exterior pode mudar rápido.',
    'é válido e pode valer de imediato. ~ O II é exceção à legalidade estrita e às anterioridades.', 'é inválido, pois só a lei aumenta tributo. ~ A CF abre exceção para o II.', 'é válido, mas só vale no ano seguinte. ~ O II não segue a anterioridade anual.', 'é válido, mas só vale após noventa dias. ~ O II não segue a noventena.', 'é inválido, por exigir resolução do Senado. ~ Não há essa exigência.'),
  q('tr-trib06-33', 'TRIB-06', 'Um pequeno proprietário explora sozinho sua única gleba rural, que a lei define como pequena. Quanto ao ITR, segundo o art. 153, § 4º, II, da CF, há',
    'Pequena gleba de quem só tem ela: sem ITR.',
    'imunidade, por ser a única propriedade. ~ O proprietário não pode possuir outro imóvel.', 'isenção, concedida pelo Município. ~ O ITR é federal, e a regra é constitucional.', 'cobrança com alíquota reduzida. ~ O imposto não incide.', 'cobrança normal, como nas demais. ~ A CF afasta o imposto.', 'suspensão, enquanto houver safra. ~ Não há essa previsão.'),

  // ---------- TRIB-07 · Estados e DF ----------
  q('tr-trib07-31', 'TRIB-07', 'Uma fábrica comprou insumos com R$ 700,00 de ICMS destacado e vendeu o produto com R$ 1.000,00 de ICMS. Pela não cumulatividade, sem outros créditos, ela recolhe',
    'Compensa o que já foi pago na compra: paga só a diferença entre 1.000 e 700.',
    'R$ 300,00. ~ Compensa o devido com o cobrado antes.', 'R$ 1.000,00. ~ Faltou compensar o crédito.', 'R$ 1.700,00. ~ Somou em vez de compensar.', 'R$ 700,00. ~ Esse é o crédito da compra.', 'R$ 850,00. ~ É a média, sem base na CF.'),
  q('tr-trib07-32', 'TRIB-07', 'A CF permite que o ICMS seja seletivo em função da essencialidade. O STF (Tema 745) decidiu que, adotada a seletividade, a alíquota de energia elétrica e telecomunicações',
    'Luz e telefone são essenciais: não podem pagar mais que o comum.',
    'não pode superar a das operações em geral. ~ São bens e serviços essenciais.', 'deve ser sempre igual a zero. ~ O STF não exigiu isso.', 'pode ser a maior de todas. ~ Contraria a essencialidade.', 'deve ser fixada pelos Municípios. ~ O ICMS é estadual.', 'só vale para uso industrial. ~ Não há essa limitação.'),
  q('tr-trib07-33', 'TRIB-07', 'O Senado Federal fixou a alíquota máxima do ITCMD em 8%, com base no art. 155, § 1º, IV, da CF. Um Estado que cobrasse 10% estaria agindo de forma',
    'O teto é do Senado, e vale para todos.',
    'inconstitucional, por passar do teto. ~ A alíquota máxima é fixada pelo Senado.', 'válida, por ser imposto estadual. ~ O Estado deve respeitar o teto.', 'válida, se for só para fortunas. ~ O teto não tem essa exceção.', 'inconstitucional, por ser o imposto municipal. ~ O ITCMD é estadual.', 'válida, se houver convênio do CONFAZ. ~ O convênio não afasta o teto.'),

  // ---------- TRIB-08 · Municípios e DF ----------
  q('tr-trib08-31', 'TRIB-08', 'Uma empresa comprou um galpão, e o contrato previu que o vendedor pagaria o ITBI. O vendedor não pagou, e a lei municipal define o comprador como contribuinte. Perante o Município, quem deve é',
    'Acordo entre as partes não muda quem deve ao Fisco.',
    'o comprador, pois o contrato não vale contra o Fisco. ~ É a regra do art. 123 do CTN.', 'o vendedor, pois assim foi combinado no contrato. ~ O acordo só vale entre as partes.', 'o cartório, por ter registrado a compra. ~ O contribuinte é definido pela lei.', 'ninguém, até que a Justiça interprete o contrato. ~ O Fisco cobra do contribuinte legal.', 'os dois, cada um pela metade do valor. ~ A lei definiu o comprador.'),
  q('tr-trib08-32', 'TRIB-08', 'Uma pessoa adquiriu imóvel urbano por compra. Os tributos sobre essa transmissão e sobre a propriedade anual do imóvel são, respectivamente,',
    'Na compra do imóvel, paga-se o ITBI. Por ser dono dele, todo ano, o IPTU.',
    'ITBI e IPTU. ~ Os dois são municipais.', 'ITCMD e IPTU. ~ O ITCMD é para herança e doação.', 'ITBI e ITR. ~ O ITR é para imóvel rural.', 'ISS e ITBI. ~ O ISS é para serviços.', 'IPTU e ITCMD. ~ Não correspondem aos fatos.'),
  q('tr-trib08-33', 'TRIB-08', 'Uma clínica médica de Salvador presta consultas. O imposto sobre essa prestação de serviço é',
    'Consulta médica é um serviço, e serviço paga ISS para a cidade.',
    'o ISS, de competência municipal. ~ Serviços médicos estão na lista da LC 116/2003.', 'o ICMS, de competência estadual. ~ Ele alcança mercadorias, transporte e comunicação.', 'o IPI, de competência federal. ~ Ele alcança produtos industrializados.', 'o IOF, de competência federal. ~ Ele alcança operações financeiras.', 'o ITBI, de competência municipal. ~ Ele alcança a transmissão de imóveis.'),

  // ---------- TRIB-09 · Repartição de receitas ----------
  q('tr-trib09-31', 'TRIB-09', 'A Prefeitura de Itabuna reteve imposto de renda na fonte sobre o salário dos seus servidores. Segundo o art. 158, I, da CF, esse valor',
    'O IR do servidor da prefeitura fica na prefeitura.',
    'pertence ao próprio Município. ~ O mesmo vale para suas autarquias e fundações.', 'deve ser entregue à União. ~ A CF o destina ao Município.', 'deve ser dividido com o Estado. ~ Não há essa divisão.', 'pertence ao Fundo de Participação. ~ Ele fica direto com o Município.', 'deve ser devolvido aos servidores. ~ O imposto é devido.'),
  q('tr-trib09-32', 'TRIB-09', 'Um Estado arrecadou R$ 80 milhões de IPVA. A parte que pertence aos Municípios onde os veículos são licenciados é de',
    'O IPVA é dividido ao meio: metade do Estado, metade do Município do carro.',
    'R$ 40 milhões. ~ São 50%, conforme o art. 158, III, da CF.', 'R$ 20 milhões. ~ Seriam 25%, percentual do ICMS.', 'R$ 80 milhões. ~ Metade fica com o Estado.', 'R$ 8 milhões. ~ O percentual não é de 10%.', 'R$ 60 milhões. ~ O percentual não é de 75%.'),
  q('tr-trib09-33', 'TRIB-09', 'O ITBI, o ISS e o IPTU arrecadados por um Município são, quanto à repartição constitucional de receitas,',
    'A repartição desce: o Município não divide com ninguém.',
    'mantidos por inteiro no Município. ~ A repartição vai dos entes maiores para os menores.', 'divididos com o Estado, pela metade. ~ Não há repasse do Município ao Estado.', 'divididos com a União, em 25%. ~ Não há esse repasse.', 'destinados ao FPM de outras cidades. ~ O FPM vem do IR e do IPI.', 'divididos entre os Municípios vizinhos. ~ Não há essa divisão.'),
  q('tr-trib09-34', 'TRIB-09', 'A União atrasou a entrega de quotas a um Estado, alegando que ele deve à autarquia federal. Segundo o parágrafo único do art. 160 da CF, condicionar a entrega ao pagamento desse crédito é',
    'Não pode reter, mas há exceção para quem deve à União.',
    'permitido, como exceção à vedação de retenção. ~ A ressalva inclui os créditos da União e de suas autarquias.', 'proibido em qualquer caso, sem nenhuma exceção. ~ O parágrafo único traz exceções.', 'permitido só com autorização do Senado Federal. ~ Não há essa exigência.', 'proibido, salvo se o Estado concordar por escrito. ~ A concordância não é exigida.', 'permitido só em ano de calamidade pública. ~ Não há essa condição.'),
];
