// Cenas das videoaulas de Direito Tributário (molde em logic/cena-kit.js; falas em scripts/videoaula/roteiros.json).
const beto = [{ id: 'lara', x: 280, altura: 540 }, { id: 'beto', x: 750, altura: 620 }];
const davi = [{ id: 'maya', x: 270, altura: 500 }, { id: 'davi', x: 750, altura: 610 }];
const abre = (a, b, resposta, cor = 'cre', tam = 170) => ({ de: 'gancho', itens: [['t', 130, 84, 'azul', a, 'gancho'], ['t', 270, 84, 'cre', b, 'gancho'], ['t', 450, tam, cor, resposta, 'nao']] });
const resumo = (a, b, c) => ({ de: 'ufa', itens: [['f', 100, 70, 760, 'deb', a, 'ufa'], ['f', 100, 230, 760, 'cre', b, 'ufa:agora'], ['f', 100, 390, 760, 'ok', c, 'ufa:entendi']] });

export const ATOS = {
  'trib-01-tributo': { personagens: beto, atos: [
    abre('Multa', '= tributo?', 'Não!', 'cre', 210),
    { de: 'nao:a', itens: [['f', 60, 110, 840, 'cre', 'Multa', 'nao:multa'], ['t', 235, 62, 'cre', 'castiga ato ilícito', 'nao:castiga'], ['f', 60, 420, 840, 'ok', 'Tributo', 'nao:tributo'], ['t', 545, 62, 'ok', 'nunca é castigo', 'nao:nunca']] },
    { de: 'conc', itens: [['t', 40, 76, 'azul', 'Tributo (CTN, art. 3º)', 'conc'], ['f', 60, 160, 840, 'deb', 'Obrigatório', 'conc:obrigatório'], ['f', 60, 290, 840, 'deb', 'Em dinheiro', 'conc:dinheiro'], ['f', 60, 420, 840, 'deb', 'Criado por lei', 'conc:criado'], ['f', 60, 550, 840, 'deb', 'O fiscal não escolhe', 'conc:fiscal']] },
    { de: 'imp', itens: [['f', 60, 50, 840, 'deb', 'Imposto', 'imp:imposto'], ['t', 165, 54, 'deb', 'não depende de serviço', 'imp:depende'], ['f', 60, 275, 840, 'cre', 'Taxa', 'taxa:taxa'], ['t', 390, 54, 'cre', 'fiscalização ou serviço<br>específico e divisível', 'taxa:fiscalização'], ['f', 60, 535, 840, 'ok', 'Contribuição de melhoria', 'mel:contribuição'], ['t', 650, 54, 'ok', 'obra que valoriza o imóvel', 'mel:obra']] },
    { de: 'ex', itens: [['t', 160, 84, 'azul', 'Na lei: “taxa”', 'ex:taxa'], ['t', 300, 84, 'cre', 'Na prática: imposto', 'ex:imposto'], ['t', 460, 130, 'cre', '?', 'ex:imposto']] },
    { de: 'q1', pergunta: { id: 'nat', texto: 'O que define a espécie do tributo: o nome ou o fato gerador?', tela: 'O que define<br>a espécie do tributo?', opcoes: ['O nome', 'O fato gerador'], certa: 1, resposta: 'r1', explica: 'O nome na lei não importa<br>(CTN, art. 4º)', quando: 'r1:nome' } },
    { de: 'q2', pergunta: { id: 'emp', texto: 'Um Estado pode criar empréstimo compulsório?', tela: 'Um Estado pode criar<br>empréstimo compulsório?', opcoes: ['Não pode', 'Pode'], certa: 0, resposta: 'r2', explica: 'Só a União, por lei complementar', quando: 'r2:só' } },
    resumo('Multa não é tributo', 'Vale o fato gerador, não o nome', 'Compulsório: só a União'),
  ] },
  'trib-02-fontes': { personagens: davi, atos: [
    abre('Um decreto', 'cria tributo?', 'Não!', 'cre', 210),
    { de: 'nao:criar', itens: [['f', 60, 110, 840, 'ok', 'Lei', 'nao:criar'], ['t', 235, 66, 'ok', 'cria o tributo', 'nao:tarefa'], ['f', 60, 420, 840, 'deb', 'Decreto', 'dec:decreto'], ['t', 545, 66, 'deb', 'só detalha a lei', 'dec:detalha']] },
    { de: 'lc', itens: [['f', 60, 60, 840, 'ok', 'Lei complementar', 'lc:lei'], ['t', 175, 58, 'ok', 'normas gerais', 'lc:normas'], ['t', 250, 48, 'cinza', 'prescrição, decadência…', 'lc:prescrição'], ['f', 60, 370, 840, 'cre', 'Medida provisória', 'mp:medida'], ['t', 485, 58, 'cre', 'pode aumentar imposto', 'mp:aumentar'], ['t', 565, 48, 'cinza', 'em regra, vale no ano seguinte,<br>se virar lei até o fim do ano', 'mp:regra']] },
    { de: 'ex', itens: [['f', 60, 120, 840, 'deb', 'Instrução da Receita', 'ex:instrução'], ['t', 270, 84, 'azul', 'Você seguiu', 'ex:receita'], ['t', 420, 84, 'cre', 'e ela foi anulada', 'ex:anulada']] },
    { de: 'q1', pergunta: { id: 'dev', texto: 'Quem seguiu a instrução anulada escapa da multa e dos juros. Escapa também do tributo?', tela: 'Multa e juros: escapa.<br>E do tributo?', opcoes: ['Escapa', 'Não escapa'], certa: 1, resposta: 'r1', explica: 'O tributo continua devido<br>(CTN, art. 100)', quando: 'r1:tributo' } },
    { de: 'q2', pergunta: { id: 'nc', texto: 'Norma complementar é o mesmo que lei complementar?', tela: 'Norma complementar =<br>lei complementar?', opcoes: ['Não', 'Sim'], certa: 0, resposta: 'r2', explica: 'Exemplo de norma complementar:<br>instrução normativa', quando: 'r2:norma' } },
    resumo('Tributo nasce de lei', 'Decreto só detalha', 'Norma ≠ lei complementar'),
  ] },
  'trib-03-legislacao': { personagens: beto, atos: [
    abre('A multa baixou', 'Vale para mim?', 'Pode valer!', 'ok'),
    { de: 'nao:em', itens: [['t', 40, 70, 'azul', 'Regra: a lei vale para a frente', 'nao:regra'], ['l', 170, 'Multa antiga', '20%', 'cre', 'ben:multa'], ['l', 290, 'Multa nova', '10%', 'ok', 'ben:menor'], ['t', 420, 66, 'ok', 'a menor alcança o passado', 'ben:alcança'], ['t', 550, 56, 'cinza', 'se ainda não houver<br>decisão definitiva', 'cond:decisão']] },
    { de: 'ordem', itens: [['t', 40, 72, 'azul', 'Faltou norma? Siga a ordem', 'ordem:falta'], ['f', 60, 155, 840, 'deb', '1. Analogia', 'ordem:analogia'], ['f', 60, 290, 840, 'deb', '2. Princípios tributários', 'ordem:princípios'], ['f', 60, 425, 840, 'deb', '3. Princípios de direito público', 'ordem:princípios:2'], ['f', 60, 560, 840, 'deb', '4. Equidade', 'ordem:equidade']] },
    { de: 'ex', itens: [['t', 180, 90, 'azul', 'E se diminuir', 'ex:diminuir'], ['t', 320, 90, 'cre', 'o próprio tributo?', 'ex:tributo']] },
    { de: 'q1', pergunta: { id: 'ret', texto: 'A lei nova diminuiu o tributo. A redução alcança o fato gerador do ano passado?', tela: 'Tributo menor: alcança o fato<br>gerador do ano passado?', opcoes: ['Alcança', 'Não alcança'], certa: 1, resposta: 'r1', explica: 'Volta ao passado: só a penalidade', quando: 'r1:penalidade' } },
    { de: 'q2', pergunta: { id: 'ana', texto: 'Posso cobrar um tributo por analogia?', tela: 'Posso cobrar um tributo<br>por analogia?', opcoes: ['Não', 'Sim'], certa: 0, resposta: 'r2', explica: 'Só com previsão em lei<br>(CTN, art. 108, § 1º)', quando: 'r2:só' } },
    resumo('Multa menor volta ao passado', 'Tributo menor não volta', 'Analogia não cria tributo'),
  ] },
  'trib-04-obrigacao': { personagens: davi, atos: [
    abre('Venda isenta', 'precisa de nota?', 'Precisa!', 'ok'),
    { de: 'nao:são', itens: [['f', 60, 60, 840, 'cre', 'Principal', 'prin:principal'], ['t', 175, 62, 'cre', 'pagar: tributo ou multa', 'prin:pagar'], ['f', 60, 370, 840, 'deb', 'Acessória', 'ace:acessória'], ['t', 485, 62, 'deb', 'fazer ou não fazer', 'ace:fazer'], ['t', 575, 50, 'cinza', 'emitir nota, entregar declaração', 'ace:emitir']] },
    { de: 'fonte', itens: [['t', 60, 76, 'azul', 'De onde vem?', 'fonte'], ['f', 60, 190, 840, 'cre', 'Principal: da lei', 'fonte:principal'], ['f', 60, 380, 840, 'deb', 'Acessória: da legislação', 'fonte:acessória'], ['t', 520, 50, 'cinza', 'leis, decretos e normas<br>complementares', 'fonte:legislação']] },
    { de: 'ex', itens: [['t', 160, 90, 'azul', 'Não emitiu a nota', 'ex:emitir'], ['t', 310, 90, 'cre', 'e levou multa', 'ex:multa']] },
    { de: 'q1', pergunta: { id: 'mul', texto: 'Pagar essa multa é obrigação principal ou acessória?', tela: 'Pagar a multa:<br>principal ou acessória?', opcoes: ['Principal', 'Acessória'], certa: 0, resposta: 'r1', explica: 'Multa é dinheiro a pagar<br>(CTN, art. 113)', quando: 'r1:multa' } },
    { de: 'q2', pergunta: { id: 'sol', texto: 'Dois irmãos devem juntos o mesmo imposto. O fisco precisa seguir uma ordem para cobrar?', tela: 'Dois devem juntos. O fisco<br>segue uma ordem para cobrar?', opcoes: ['Sim', 'Não'], certa: 1, resposta: 'r2', explica: 'Solidariedade: sem benefício<br>de ordem', quando: 'r2:solidariedade' } },
    resumo('Principal: pagar', 'Acessória: fazer ou não fazer', 'Isenção não dispensa a nota'),
  ] },
  'trib-05-anterioridade': { personagens: beto, atos: [
    abre('Lei em dezembro', 'ICMS maior em janeiro?', 'Não!', 'cre', 210),
    { de: 'nao:em', itens: [['t', 40, 76, 'azul', 'Duas esperas', 'nao:duas'], ['f', 60, 150, 840, 'deb', 'Anual', 'anual:anual'], ['t', 265, 56, 'deb', 'não cobra no mesmo ano', 'anual:proíbe'], ['f', 60, 370, 840, 'cre', 'Noventena', 'nov:noventena'], ['t', 485, 56, 'cre', '90 dias da publicação', 'nov:noventa'], ['t', 620, 62, 'ok', 'Vale a que terminar por último', 'maior:vale']] },
    { de: 'exc', itens: [['t', 60, 76, 'azul', 'Exceções que mais caem', 'exc'], ['f', 60, 190, 840, 'deb', 'IPI', 'exc:ipi'], ['t', 305, 60, 'deb', 'só os 90 dias', 'exc:noventa'], ['f', 60, 440, 840, 'cre', 'Imposto de renda', 'exc:imposto'], ['t', 555, 60, 'cre', 'só o ano seguinte', 'exc:ano']] },
    { de: 'ex', itens: [['t', 160, 76, 'azul', 'Lei do ICMS publicada em', 'ex:lei'], ['t', 290, 150, 'cre', '20/12', 'ex:vinte']] },
    { de: 'q1', pergunta: { id: 'mar', texto: 'A lei do ICMS saiu em 20 de dezembro. O aumento começa em janeiro ou em março?', tela: 'ICMS: lei de 20/12.<br>Quando começa o aumento?', opcoes: ['Janeiro', 'Março'], certa: 1, resposta: 'r1', explica: 'Só depois de passarem os 90 dias', quando: 'r1:noventa' } },
    { de: 'q2', pergunta: { id: 'ipva', texto: 'O aumento da alíquota do IPVA respeita os noventa dias?', tela: 'Alíquota maior do IPVA:<br>respeita os 90 dias?', opcoes: ['Respeita', 'Não respeita'], certa: 0, resposta: 'r2', explica: 'Só a base de cálculo escapa', quando: 'r2:base' } },
    resumo('Regra: ano seguinte e 90 dias', 'IPI: só os 90 dias', 'Renda: só o ano seguinte'),
  ] },
  'trib-06-uniao': { personagens: davi, atos: [
    abre('Aumentar imposto', 'por decreto?', 'Só alguns!', 'ok'),
    { de: 'quat', itens: [['t', 40, 76, 'azul', 'Alíquota por decreto', 'quat'], ['f', 60, 160, 400, 'deb', 'Importação', 'quat:importação'], ['f', 500, 160, 400, 'deb', 'Exportação', 'quat:exportação'], ['f', 60, 300, 400, 'deb', 'IPI', 'quat:ipi'], ['f', 500, 300, 400, 'deb', 'IOF', 'quat:iof'], ['t', 460, 58, 'ok', 'regulam a economia', 'porq:regular'], ['t', 550, 50, 'cinza', 'dentro dos limites da lei<br>(CF, art. 153, § 1º)', 'porq:alíquota']] },
    { de: 'res', itens: [['t', 100, 80, 'azul', 'Imposto novo da União', 'res:união'], ['f', 60, 240, 840, 'cre', 'Imposto residual', 'res:criar'], ['t', 390, 66, 'cre', 'só por lei complementar', 'res:lei']] },
    { de: 'ex', itens: [['t', 180, 90, 'azul', 'Imposto de renda', 'ex:imposto'], ['t', 320, 90, 'cre', 'entra na lista?', 'ex:entra']] },
    { de: 'q1', pergunta: { id: 'ir', texto: 'Um decreto aumentou a alíquota do imposto de renda. Isso pode?', tela: 'Decreto aumentou o imposto<br>de renda. Pode?', opcoes: ['Pode', 'Não pode'], certa: 1, resposta: 'r1', explica: 'Só aumenta por lei', quando: 'r1:só' } },
    { de: 'q2', pergunta: { id: 'gue', texto: 'O imposto extraordinário de guerra exige lei complementar?', tela: 'Imposto de guerra: exige<br>lei complementar?', opcoes: ['Exige', 'Não exige'], certa: 1, resposta: 'r2', explica: 'Quem exige é o residual<br>(CF, art. 154)', quando: 'r2:quem' } },
    resumo('Decreto: II, IE, IPI e IOF', 'Renda: só por lei', 'Residual: lei complementar'),
  ] },
  'trib-07-estados': { personagens: beto, atos: [
    { de: 'gancho', itens: [['f', 60, 100, 840, 'deb', 'Avó morava na Bahia', 'gancho:bahia'], ['f', 60, 250, 840, 'cre', 'Apartamento em Pernambuco', 'gancho:apartamento'], ['t', 440, 130, 'azul', 'Depende do bem!', 'nao']] },
    { de: 'nao:o', itens: [['t', 40, 76, 'azul', 'Herança: ITCMD (estadual)', 'nao:imposto'], ['f', 60, 170, 840, 'cre', 'Imóvel', 'imo:imóvel'], ['t', 285, 60, 'cre', 'Estado onde ele fica', 'imo:estado'], ['f', 60, 430, 840, 'deb', 'Dinheiro e carro', 'mov:dinheiro'], ['t', 545, 60, 'deb', 'Estado onde a pessoa morava', 'mov:estado']] },
    { de: 'tres', itens: [['t', 60, 76, 'azul', 'Impostos estaduais', 'tres'], ['f', 60, 190, 840, 'ok', 'ITCMD: herança e doação', 'tres'], ['f', 60, 340, 840, 'deb', 'ICMS: mercadorias', 'tres:icms'], ['f', 60, 490, 840, 'cre', 'IPVA: veículos', 'tres:ipva']] },
    { de: 'ex', itens: [['t', 180, 90, 'azul', 'Inventário', 'ex:inventário'], ['t', 320, 90, 'cre', 'em São Paulo?', 'ex:são']] },
    { de: 'q1', pergunta: { id: 'din', texto: 'Quem cobra sobre o dinheiro dela: Bahia ou São Paulo?', tela: 'Morava na Bahia, inventário em<br>São Paulo. Quem cobra do dinheiro?', opcoes: ['Bahia', 'São Paulo'], certa: 0, resposta: 'r1', explica: 'Vale onde ela morava<br>(EC 132/2023)', quando: 'r1:vale' } },
    { de: 'q2', pergunta: { id: 'sen', texto: 'No IPVA, o Senado fixa a alíquota máxima ou a mínima?', tela: 'IPVA: o Senado fixa<br>qual alíquota?', opcoes: ['Máxima', 'Mínima'], certa: 1, resposta: 'r2', explica: 'A máxima é no ITCMD', quando: 'r2:máxima' } },
    resumo('Imóvel: onde ele fica', 'Dinheiro: onde a pessoa morava', 'IPVA: mínima. ITCMD: máxima'),
  ] },
  'trib-08-municipios': { personagens: davi, atos: [
    abre('Imóvel no capital', 'da empresa: paga ITBI?', 'Em regra, não!', 'ok', 130),
    { de: 'nao:a', itens: [['f', 60, 130, 840, 'ok', 'Formar capital: não paga', 'nao:a'], ['f', 60, 330, 840, 'cre', 'Exceção', 'nao:exceção'], ['t', 460, 66, 'cre', 'empresa que vive de<br>negociar imóveis', 'nao:vive']] },
    { de: 'tres', itens: [['t', 40, 76, 'azul', 'Impostos do município', 'tres'], ['f', 60, 150, 840, 'deb', 'IPTU: imóvel urbano', 'tres:iptu'], ['f', 60, 285, 840, 'cre', 'ITBI: venda de imóvel', 'tres:itbi'], ['f', 60, 420, 840, 'ok', 'ISS: serviços', 'tres:iss'], ['t', 570, 56, 'cre', 'ITBI: fica com o município<br>onde está o imóvel', 'onde:fica']] },
    { de: 'ex', itens: [['t', 180, 90, 'azul', 'E o imóvel', 'ex:imóvel'], ['t', 320, 90, 'cre', 'de herança?', 'ex:herança']] },
    { de: 'q1', pergunta: { id: 'her', texto: 'Quem recebe um imóvel de herança paga ITBI?', tela: 'Imóvel de herança<br>paga ITBI?', opcoes: ['Paga', 'Não paga'], certa: 1, resposta: 'r1', explica: 'Herança e doação: ITCMD,<br>do Estado', quando: 'r1:herança' } },
    { de: 'q2', pergunta: { id: 'luz', texto: 'A cobrança para a iluminação pública é uma taxa?', tela: 'Iluminação pública:<br>é taxa?', opcoes: ['Não', 'Sim'], certa: 0, resposta: 'r2', explica: 'É contribuição (CF, art. 149-A)', quando: 'r2:contribuição' } },
    resumo('ITBI: venda entre vivos', 'Herança e doação: ITCMD', 'Iluminação: contribuição'),
  ] },
  'trib-09-receitas': { personagens: beto, atos: [
    abre('O IPVA fica todo', 'com o Estado?', 'Não!', 'cre', 210),
    { de: 'nao:metade', itens: [['t', 40, 76, 'azul', 'Parte do município', 'nao:município'], ['l', 150, 'IPVA', '50%', 'cre', 'nao:licenciado'], ['l', 270, 'ICMS', '25%', 'deb', 'icms:vinte'], ['l', 390, 'Imposto rural (ITR)', '50%', 'ok', 'itr:metade'], ['t', 500, 48, 'ok', 'ou 100%, se fiscalizar e cobrar', 'itr:tudo'], ['t', 610, 54, 'cinza', 'Renda e IPI: a União divide<br>por fundos (FPE e FPM)', 'fundo:divide']] },
    { de: 'ex', itens: [['t', 180, 90, 'azul', 'A parte da', 'ex:parte'], ['t', 320, 90, 'ok', 'minha cidade', 'ex:cidade']] },
    { de: 'q1', pergunta: { id: 'fsa', texto: 'Um carro de Feira de Santana pagou mil reais de IPVA. Quanto vai para a cidade?', tela: 'Feira de Santana: R$ 1.000 de IPVA.<br>Quanto vai para a cidade?', opcoes: ['R$ 250', 'R$ 500'], certa: 1, resposta: 'r1', explica: 'É a metade (CF, art. 158)', quando: 'r1:metade' } },
    { de: 'q2', pergunta: { id: 'vad', texto: 'A parte do ICMS é dividida por igual entre os municípios?', tela: 'Os 25% do ICMS são divididos<br>por igual entre os municípios?', opcoes: ['Não', 'Sim'], certa: 0, resposta: 'r2', explica: 'Pelo menos 65%<br>pelo valor adicionado', quando: 'r2:valor' } },
    resumo('IPVA: metade é da cidade', 'ICMS: 25% dos municípios', 'Pesa mais: valor adicionado'),
  ] },
};
