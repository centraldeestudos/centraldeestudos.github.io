// Banco de treino — Direito Administrativo, parte 4 (22/12/2026): mais 30 questões autorais (270 → 300).
// Cada alternativa é "texto ~ comentário"; a primeira é a correta (a posição muda pela rotação do base.js).
import { criarTreino } from './base.js';

const t = criarTreino('ADM');
const q = (id, topico, enunciado, simples, ...alts) => t(id, topico, enunciado, simples,
  alts.map((a, i) => { const [texto, com] = a.split(' ~ '); return [texto, `${i ? 'Incorreta' : 'Correta'}. ${com}`]; }));

export const TREINO_ADM_4 = [
  // ---------- ADM-01 · Fundamentos ----------
  q('tr-adm01-31', 'ADM-01', 'Um edital exigiu altura mínima de 1,70 m para o cargo de analista contábil, sem relação com a função. A exigência fere, sobretudo, os princípios da',
    'Altura não ajuda a fazer conta.',
    'razoabilidade e da isonomia. ~ A restrição não tem ligação com as atribuições.', 'publicidade e da eficiência. ~ O edital foi publicado.', 'continuidade e da autotutela. ~ Não tratam de critérios de seleção.', 'hierarquia e da tutela. ~ Não se relacionam ao caso.', 'motivação e da especialidade. ~ O vício é a falta de proporção e de igualdade.'),
  q('tr-adm01-32', 'ADM-01', 'O diretor quis punir servidores por fatos antigos usando interpretação nova de uma norma. O art. 2º, parágrafo único, XIII, da Lei nº 9.784/1999 veda a aplicação retroativa de nova interpretação para proteger, principalmente, a',
    'A regra não pode mudar para o passado.',
    'segurança jurídica. ~ As pessoas confiam no entendimento que valia.', 'supremacia do interesse público. ~ Ela não justifica a surpresa.', 'autotutela administrativa. ~ Ela trata da revisão dos próprios atos.', 'continuidade do serviço. ~ Ela trata da prestação sem interrupção.', 'especialidade das entidades. ~ Ela trata da finalidade das entidades.'),
  q('tr-adm01-33', 'ADM-01', 'Administração Pública em sentido objetivo, material ou funcional significa',
    'Objetivo é o que se faz. Subjetivo é quem faz.',
    'a atividade administrativa exercida. ~ Inclui serviço público, polícia, fomento e intervenção.', 'os órgãos que exercem a atividade. ~ Esse é o sentido subjetivo.', 'as pessoas jurídicas do Estado. ~ Esse é o sentido subjetivo.', 'os agentes públicos em exercício. ~ Esse é o sentido subjetivo.', 'os prédios usados pelo governo. ~ São bens públicos.'),
  q('tr-adm01-34', 'ADM-01', 'Um servidor recusou cópia de um processo não sigiloso ao cidadão, sem dizer o motivo. A conduta fere, principalmente, os princípios da',
    'Tem de mostrar e tem de explicar.',
    'publicidade e da motivação. ~ A regra é o acesso, e a negativa deve ser justificada.', 'hierarquia e da especialidade. ~ Não tratam do acesso à informação.', 'autotutela e da continuidade. ~ Não tratam do acesso à informação.', 'economicidade e da tutela. ~ Não tratam do acesso à informação.', 'anterioridade e da reserva legal. ~ Não se aplicam ao caso.'),

  // ---------- ADM-02 · Organização ----------
  q('tr-adm02-31', 'ADM-02', 'Um cidadão quer processar a Secretaria da Educação por dano sofrido em uma escola estadual. A ação deve ser proposta contra',
    'A Secretaria é um órgão. Quem responde é o Estado.',
    'o Estado, pois a Secretaria não tem personalidade jurídica. ~ Órgão integra a pessoa jurídica.', 'a Secretaria, pois ela administra a escola. ~ Órgão não responde em nome próprio.', 'a escola, pois o dano ocorreu nela. ~ Ela também é órgão.', 'o Secretário, pois ele chefia a área. ~ Quem responde é a pessoa jurídica.', 'o diretor da escola, pois ele estava presente. ~ O agente responde em regresso.'),
  q('tr-adm02-32', 'ADM-02', 'O Estado quer criar uma sociedade de economia mista e uma autarquia. Segundo o art. 37, XIX, da Constituição, a lei específica deve, respectivamente,',
    'Autarquia nasce da lei. Estatal, a lei só autoriza.',
    'autorizar a primeira e criar a segunda. ~ A estatal nasce com o registro de seus atos.', 'criar a primeira e autorizar a segunda. ~ Está invertido.', 'criar as duas entidades. ~ A economia mista é autorizada.', 'autorizar as duas entidades. ~ A autarquia é criada pela lei.', 'aprovar o estatuto das duas. ~ Não é o que diz o texto.'),
  q('tr-adm02-33', 'ADM-02', 'Uma das diferenças entre empresa pública e sociedade de economia mista está na forma jurídica. A sociedade de economia mista',
    'Sociedade de economia mista é sempre S.A., com ações do governo e de particulares.',
    'deve ser sociedade anônima. ~ A empresa pública pode usar qualquer forma admitida.', 'pode adotar qualquer forma. ~ Isso vale para a empresa pública.', 'deve ser sociedade limitada. ~ A lei exige sociedade anônima.', 'tem capital só público. ~ Isso é da empresa pública.', 'é pessoa de direito público. ~ As duas são de direito privado.'),
  // ---------- ADM-03 · Agentes públicos ----------
  q('tr-adm03-31', 'ADM-03', 'Um empregado da Caixa Econômica Federal é contratado pela CLT, após concurso. Ele ocupa',
    'CLT em estatal: emprego público.',
    'emprego público. ~ O vínculo é contratual, regido pela CLT.', 'cargo efetivo. ~ O cargo segue o regime estatutário.', 'cargo em comissão. ~ Ele é de livre nomeação.', 'mandato eletivo. ~ Ele não foi eleito.', 'função delegada. ~ Ela é própria de cartorários e concessionários.'),
  q('tr-adm03-32', 'ADM-03', 'Particular que atua em nome próprio, por conta e risco, executando serviço transferido pelo Estado, como o tabelião, é classificado como agente',
    'Recebeu do Estado o serviço e faz por conta própria.',
    'delegado. ~ Notários e concessionários são exemplos.', 'político. ~ Ele exerce funções de governo.', 'honorífico. ~ Ele é convocado de forma transitória.', 'credenciado. ~ Ele representa a Administração em ato certo.', 'temporário. ~ Ele é contratado por prazo determinado.'),
  q('tr-adm03-33', 'ADM-03', 'O dever do agente público de demonstrar, com contas e documentos, como usou os recursos que administrou é o dever de',
    'Usou dinheiro do povo? Mostre as contas.',
    'prestar contas. ~ Alcança quem administra bens e valores públicos.', 'urbanidade. ~ É tratar bem as pessoas.', 'assiduidade. ~ É comparecer ao trabalho.', 'sigilo. ~ É guardar informação reservada.', 'obediência. ~ É cumprir ordens legais.'),

  // ---------- ADM-04 · Regime jurídico ----------
  q('tr-adm04-31', 'ADM-04', 'Uma servidora desviou recursos e foi processada nas esferas penal, civil e administrativa. Como regra, essas três responsabilidades',
    'Cada esfera anda sozinha: uma pode punir sem esperar a outra.',
    'são independentes e podem somar-se. ~ A absolvição penal só repercute em casos próprios.', 'excluem-se: a primeira sanção impede as outras. ~ Elas podem ser aplicadas juntas.', 'dependem sempre da condenação penal prévia. ~ O processo administrativo pode seguir.', 'são aplicadas todas pelo mesmo juiz. ~ A administrativa é aplicada pela Administração.', 'só se somam se houver confissão. ~ Não há essa exigência.'),
  q('tr-adm04-32', 'ADM-04', 'A absolvição penal de um servidor vincula a esfera administrativa quando o juiz reconhece',
    'Se não houve o fato ou não foi ele, acabou.',
    'a inexistência do fato ou a negativa de autoria. ~ São as duas hipóteses clássicas.', 'a falta de provas suficientes para condenar. ~ Nesse caso, a esfera administrativa segue livre.', 'a prescrição da ação penal. ~ Ela não nega o fato.', 'a primariedade do acusado. ~ Ela só afeta a pena.', 'o arrependimento do acusado. ~ Ele não nega o fato.'),
  q('tr-adm04-33', 'ADM-04', 'Remoção e redistribuição são formas de deslocamento, mas diferem. Na redistribuição, desloca-se',
    'Remove a pessoa; redistribui o cargo.',
    'o servidor com o cargo, para outro órgão ou entidade. ~ Na remoção, o servidor muda dentro do mesmo quadro.', 'só o servidor, dentro do mesmo quadro. ~ Isso é remoção.', 'o servidor aposentado, de volta à atividade. ~ Isso é reversão.', 'o servidor demitido, por decisão judicial. ~ Isso é reintegração.', 'o servidor promovido, para classe superior. ~ Isso é promoção.'),

  // ---------- ADM-05 · Poderes ----------
  q('tr-adm05-31', 'ADM-05', 'O chefe suspendeu um servidor após processo com ampla defesa. O poder usado foi o',
    'Punir quem é da casa, como o servidor, é poder disciplinar.',
    'disciplinar. ~ Alcança servidores e quem tem vínculo especial com a Administração.', 'de polícia. ~ Alcança os particulares em geral.', 'regulamentar. ~ Serve para detalhar a lei.', 'constituinte. ~ Serve para criar a Constituição.', 'jurisdicional. ~ É próprio do Judiciário.'),
  q('tr-adm05-32', 'ADM-05', 'O delegado removeu um agente para cidade distante só por inimizade, embora tivesse competência para remover. Houve',
    'Podia remover, mas usou para o fim errado.',
    'desvio de poder. ~ O ato buscou fim diferente do interesse público.', 'excesso de poder. ~ Ele não ultrapassou a competência.', 'uso regular do poder. ~ A finalidade foi violada.', 'usurpação de função. ~ Ele tinha competência.', 'omissão de poder. ~ Houve ação, não inércia.'),
  q('tr-adm05-33', 'ADM-05', 'Um fiscal multou um restaurante por falta de higiene. O estabelecimento não tem contrato com o Estado. O fundamento da multa é o poder',
    'Punir particular em geral: polícia.',
    'de polícia. ~ Limita a atividade privada em favor da coletividade.', 'disciplinar. ~ Exige vínculo especial com a Administração.', 'hierárquico. ~ Existe dentro da mesma entidade.', 'regulamentar. ~ Trata da edição de normas.', 'de tutela. ~ Trata do controle sobre a administração indireta.'),

  // ---------- ADM-06 · Ato administrativo ----------
  q('tr-adm06-31', 'ADM-06', 'Um ato foi concluído e respeitou a lei, mas só produzirá efeitos a partir do próximo mês. Esse ato é',
    'Pronto e certo, mas ainda esperando a data.',
    'perfeito e válido, mas ainda ineficaz. ~ Completou o ciclo e seguiu a lei, mas falta o termo.', 'imperfeito e inválido, embora eficaz. ~ O ciclo se completou.', 'perfeito e eficaz, mas ainda inválido. ~ Ele respeitou a lei.', 'válido e eficaz, mas ainda imperfeito. ~ O ciclo se completou.', 'inexistente até o próximo mês. ~ O ato já existe.'),
  q('tr-adm06-32', 'ADM-06', 'A Prefeitura cassou a licença de um hotel que passou a funcionar como depósito de inflamáveis. A cassação se distingue da revogação porque decorre',
    'A licença foi tirada porque o dono deixou de cumprir as condições dela.',
    'do descumprimento de condições pelo beneficiário. ~ É a causa própria da cassação.', 'de mera mudança de conveniência. ~ Isso é revogação.', 'de vício na origem do ato. ~ Isso é anulação.', 'de lei nova incompatível. ~ Isso é caducidade.', 'da vontade do beneficiário. ~ Isso é renúncia.'),
  q('tr-adm06-33', 'ADM-06', 'Certidões e atestados são, quanto à espécie, atos administrativos',
    'Certidão e atestado só informam o que já existe. Não criam nada novo.',
    'enunciativos. ~ Declaram uma situação ou opinião.', 'normativos. ~ Eles trazem comandos gerais.', 'ordinatórios. ~ Eles organizam o serviço interno.', 'negociais. ~ Eles atendem a interesse do particular.', 'punitivos. ~ Eles aplicam sanções.'),
  q('tr-adm06-34', 'ADM-06', 'Um ato foi praticado sem a forma escrita essencial exigida por lei. O vício está no elemento',
    'Era para ser no papel e não foi.',
    'forma. ~ É o modo de exteriorização do ato.', 'motivo. ~ É a razão de fato e de direito.', 'objeto. ~ É o efeito que o ato produz.', 'finalidade. ~ É o fim de interesse público.', 'competência. ~ É o poder legal do agente.'),

  // ---------- ADM-07 · Serviços públicos ----------
  q('tr-adm07-31', 'ADM-07', 'A concessionária avisou os moradores e interrompeu a água por seis horas para manutenção da rede. Segundo o art. 6º, § 3º, da Lei nº 8.987/1995, essa interrupção',
    'Parou para consertar e avisou: tudo certo.',
    'não é descontinuidade do serviço. ~ Há aviso prévio e razão de ordem técnica.', 'é ilegal, pois o serviço é essencial. ~ A lei admite a interrupção.', 'gera caducidade imediata da concessão. ~ A caducidade exige inexecução e processo.', 'só é legal se durar até uma hora. ~ A lei não fixa esse limite.', 'depende de autorização do juiz. ~ Não há essa exigência.'),
  q('tr-adm07-32', 'ADM-07', 'O fornecimento de água encanada, medido em cada casa, é um serviço público',
    'Dá para medir quanto cada um usou.',
    'individual (uti singuli). ~ O usuário e o consumo podem ser identificados.', 'geral (uti universi). ~ Nele não se identifica cada usuário.', 'indelegável. ~ Ele pode ser delegado.', 'exclusivo da União. ~ Ele não é exclusivo da União.', 'gratuito por natureza. ~ Ele pode ser remunerado.'),
  q('tr-adm07-33', 'ADM-07', 'Chegou ao fim o prazo previsto no contrato de concessão de uma rodovia. Essa forma de extinção chama-se',
    'Acabou o prazo, acabou o contrato.',
    'advento do termo contratual. ~ É a extinção natural pelo prazo.', 'encampação. ~ É a retomada por interesse público.', 'caducidade. ~ É a extinção por falha da concessionária.', 'rescisão. ~ É a pedida pela concessionária em juízo.', 'anulação. ~ É a que decorre de ilegalidade.'),

  // ---------- ADM-08 · Controle e responsabilização ----------
  q('tr-adm08-31', 'ADM-08', 'Um paciente sofreu dano em hospital público por culpa só dele, que ignorou o repouso recomendado. A responsabilidade do Estado, nesse caso,',
    'Se a culpa é só da vítima, o Estado não paga.',
    'fica afastada, pela culpa exclusiva da vítima. ~ Rompe-se o nexo de causalidade.', 'permanece integral, por ser objetiva. ~ A objetiva admite excludentes.', 'é reduzida pela metade. ~ A redução é para culpa concorrente.', 'depende da prova de dolo do médico. ~ O dolo não é o ponto do caso.', 'passa ao médico, de forma pessoal. ~ Não há nexo com a conduta dele.'),
  q('tr-adm08-32', 'ADM-08', 'O Estado indenizou a vítima de um acidente causado por servidor. Para cobrar do servidor em ação de regresso, o Estado deve provar',
    'Do Estado não se exige culpa; do servidor, sim.',
    'o dolo ou a culpa do servidor. ~ A responsabilidade do agente é subjetiva.', 'apenas o dano e o nexo causal. ~ Isso basta contra o Estado, não contra o agente.', 'a condenação penal do servidor. ~ As esferas são independentes.', 'a riqueza do servidor. ~ O patrimônio não é requisito.', 'o pedido da vítima. ~ O regresso é do Estado.'),
  q('tr-adm08-33', 'ADM-08', 'O Tribunal de Contas do Estado apreciou uma licitação, e o juiz anulou um ato por ilegalidade. Os dois controles são, respectivamente,',
    'Contas é externo, com o Legislativo. Juiz é judicial.',
    'externo e judicial. ~ O TCE auxilia o Legislativo no controle externo.', 'interno e judicial. ~ O interno é feito pelo próprio Poder.', 'judicial e externo. ~ O TCE não é órgão do Judiciário.', 'hierárquico e popular. ~ Não há hierarquia nem ação do povo no caso.', 'interno e legislativo. ~ O juiz faz controle judicial.'),

  // ---------- ADM-09 · Outros institutos ----------
  q('tr-adm09-31', 'ADM-09', 'Uma praça foi desativada por lei e o terreno ficou sem uso público. Com isso, o bem passou de uso comum a',
    'Sem uso público, vira bem disponível do Estado.',
    'dominical, pela desafetação. ~ Ele pode ser alienado, na forma da lei.', 'particular, pelo abandono. ~ Bem público não se perde assim.', 'uso especial, pela afetação. ~ Ele não ganhou destinação.', 'usucapível, pela falta de uso. ~ Bens públicos não se sujeitam a usucapião.', 'federal, pela reversão. ~ Não há essa transferência.'),
  q('tr-adm09-32', 'ADM-09', 'Um servidor causou prejuízo ao erário por simples descuido, sem intenção. Após a Lei nº 14.230/2021, a conduta',
    'Sem intenção não há improbidade.',
    'não é improbidade, pois a lei exige dolo. ~ Pode haver outras consequências, como ressarcir o dano.', 'é improbidade, pois basta a culpa. ~ A forma culposa foi extinta.', 'é improbidade, se o prejuízo for alto. ~ O valor não substitui o dolo.', 'é improbidade, se ele tiver cargo de chefia. ~ O cargo não substitui o dolo.', 'não gera nenhuma consequência possível. ~ Pode haver dever de ressarcir.'),
  q('tr-adm09-33', 'ADM-09', 'O Estado precisa passar uma linha de energia sobre uma fazenda, sem tirar a propriedade do dono. O instrumento adequado é a',
    'Usa um pedaço, mas a terra continua do dono.',
    'servidão administrativa. ~ É direito real de uso em favor de serviço público.', 'desapropriação. ~ Ela retira a propriedade.', 'requisição. ~ Ela exige perigo público iminente.', 'ocupação temporária. ~ Ela é transitória, de apoio a obras.', 'expropriação-sanção. ~ Ela pune cultivo ilícito e trabalho escravo.'),
  q('tr-adm09-34', 'ADM-09', 'Os bens públicos são impenhoráveis. Por isso, uma dívida judicial do Estado com um particular é paga, em regra, por meio de',
    'Não se penhora o Estado: entra na fila.',
    'precatório ou requisição de pequeno valor. ~ É o regime do art. 100 da Constituição.', 'leilão de prédios públicos do devedor. ~ Os bens são impenhoráveis.', 'bloqueio direto da conta do Governador. ~ A dívida é do Estado.', 'entrega de veículos oficiais ao credor. ~ Os bens são impenhoráveis.', 'títulos da dívida agrária federal. ~ Eles pagam reforma agrária.'),
];
