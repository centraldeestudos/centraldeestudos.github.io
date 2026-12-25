// Cenas das videoaulas de Informática (molde em logic/cena-kit.js; falas em scripts/videoaula/roteiros.json).
const beto = [{ id: 'lara', x: 280, altura: 540 }, { id: 'beto', x: 750, altura: 620 }];
const davi = [{ id: 'maya', x: 270, altura: 500 }, { id: 'davi', x: 750, altura: 610 }];
const nao = (a, b, quando = 'nao:não') => [['t', 130, 84, 'azul', a, 'gancho'], ['t', 270, 84, 'cre', b, 'gancho'], ['t', 440, 210, 'cre', 'Não!', quando]];
const resumo = (a, b, c) => ({ de: 'ufa', itens: [['f', 100, 70, 760, 'deb', a, 'ufa'], ['f', 100, 230, 760, 'cre', b, 'ufa:agora'], ['f', 100, 390, 760, 'ok', c, 'ufa:entendi']] });
const cod = (html, tam = 46) => `<div style="font:700 ${tam}px/1.25 ui-monospace,Menlo,Consolas,monospace;text-align:left;width:max-content;margin:0 auto;white-space:pre">${html}</div>`;
const losango = (dentro) => `<svg width="150" height="150" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" aria-hidden="true"><path d="M50 6 94 50 50 94 6 50z"/>${dentro}</svg>`;
const XIS = losango('<path d="M37 37 63 63M63 37 37 63"/>'); const O = losango('<circle cx="50" cy="50" r="17"/>'); const MAIS = losango('<path d="M50 29v42M29 50h42"/>');
const PROGRAMA = 's = 0\nfor k in range(3):\n    s = s + k * 2\nprint(s)';

export const ATOS = {
  'ti-01-projetos': { personagens: beto, atos: [
    { de: 'gancho', itens: [['t', 130, 84, 'azul', 'Gastei menos', 'gancho:gastei'], ['t', 270, 84, 'cre', '= projeto vai bem?', 'gancho:projeto'], ['t', 470, 150, 'cre', 'Nem sempre!', 'nao']] },
    { de: 'nao:compare', itens: [['t', 50, 74, 'azul', 'Compare três valores', 'nao:compare'], ['f', 60, 170, 840, 'deb', 'Planejado (PV)', 'nao:planejado'], ['f', 60, 310, 840, 'ok', 'Agregado (EV)', 'nao:agregado'], ['f', 60, 450, 840, 'cre', 'Custo real (AC)', 'nao:custo'], ['t', 610, 56, 'ok', 'agregado = orçamento do<br>que já ficou pronto', 'ev:orçamento']] },
    { de: 'cpi', itens: [['t', 40, 60, 'cinza', 'Custo (CPI)', 'cpi'], ['f', 60, 120, 840, 'cre', 'Agregado ÷ custo real', 'cpi:dividido'], ['t', 280, 60, 'cinza', 'Prazo (SPI)', 'spi'], ['f', 60, 360, 840, 'deb', 'Agregado ÷ planejado', 'spi:dividido'], ['t', 540, 76, 'ok', 'Acima de 1: bom', 'regra:acima'], ['t', 640, 76, 'cre', 'Abaixo de 1: ruim', 'regra:abaixo']] },
    { de: 'ex', itens: [['l', 160, 'Agregado', '100', 'ok', 'ex:agregado'], ['l', 280, 'Custo real', '125', 'cre', 'ex:custo'], ['t', 460, 84, 'azul', '100 ÷ 125 = ?', 'ex:vinte']] },
    { de: 'q1', pergunta: { id: 'custo', texto: 'Agregado 100 dividido por custo real 125 dá 0,8. O custo está bom ou ruim?', tela: '100 ÷ 125 = 0,8<br>O custo está bom ou ruim?', opcoes: ['Bom', 'Ruim'], certa: 1, resposta: 'r1', explica: '0,8 é menor que 1:<br>gastou mais do que entregou', quando: 'r1:abaixo' } },
    { de: 'q2', pergunta: { id: 'areas', texto: 'Na sexta edição do Guia PMBOK, são quantas áreas de conhecimento?', tela: 'Guia PMBOK, 6ª edição:<br>quantas áreas de conhecimento?', opcoes: ['10', '5'], certa: 0, resposta: 'r2', explica: '10 áreas, 5 grupos e 49 processos', quando: 'r2:cinco' } },
    resumo('Custo: agregado ÷ custo real', 'Abaixo de 1: ruim', '6ª edição: 10 áreas, 5 grupos'),
  ] },
  'ti-02-bpmn': { personagens: davi, atos: [
    { de: 'gancho', itens: [['t', 60, 84, 'azul', 'Todo losango é igual?', 'gancho:losango'], ['c', 60, 200, 250, 60, 'deb', XIS, 'gancho:losango'], ['c', 355, 200, 250, 60, 'ok', O, 'gancho:losango'], ['c', 650, 200, 250, 60, 'cre', MAIS, 'gancho:losango'], ['t', 440, 210, 'cre', 'Não!', 'nao:não']] },
    { de: 'xis', itens: [['c', 40, 50, 180, 60, 'deb', XIS, 'xis:x'], ['f', 250, 50, 650, 'deb', 'Exclusivo', 'xis:exclusivo'], ['c', 250, 165, 650, 50, 'deb', 'só um caminho', 'xis:só'], ['c', 40, 290, 180, 60, 'ok', O, 'ou:círculo'], ['f', 250, 290, 650, 'ok', 'Inclusivo', 'ou:inclusivo'], ['c', 250, 405, 650, 50, 'ok', 'um caminho ou mais', 'ou:segue'], ['c', 40, 530, 180, 60, 'cre', MAIS, 'mais:cruz'], ['f', 250, 530, 650, 'cre', 'Paralelo', 'mais:paralelo'], ['c', 250, 645, 650, 50, 'cre', 'todos, sem condição', 'mais:todos']] },
    { de: 'ex', itens: [['t', 110, 84, 'azul', 'Juntar os caminhos', 'ex:juntar'], ['f', 60, 280, 360, 'deb', 'Tarefa 1', 'ex:juntar'], ['f', 60, 440, 360, 'deb', 'Tarefa 2', 'ex:juntar'], ['c', 540, 330, 300, 60, 'cre', MAIS, 'ex:caminhos']] },
    { de: 'q1', pergunta: { id: 'junta', texto: 'Duas tarefas correram em paralelo. A junção paralela espera as duas?', tela: 'Duas tarefas em paralelo.<br>A junção espera as duas?', opcoes: ['Espera', 'Não espera'], certa: 0, resposta: 'r1', explica: 'Só continua quando as duas terminam', quando: 'r1:processo' } },
    { de: 'q2', pergunta: { id: 'xor', texto: 'No losango exclusivo, duas condições são verdadeiras. Quantos caminhos seguem?', tela: 'Exclusivo, com duas verdadeiras.<br>Quantos caminhos seguem?', opcoes: ['Dois', 'Um'], certa: 1, resposta: 'r2', explica: 'Vale a primeira verdadeira, na ordem', quando: 'r2:vale' } },
    resumo('Exclusivo (X): um caminho', 'Paralelo (+): todos', 'Inclusivo (O): um ou mais'),
  ] },
  'ti-03-cobit': { personagens: beto, atos: [
    { de: 'gancho', itens: nao('Governança', '= gestão?') },
    { de: 'nao:a', itens: [['f', 60, 90, 840, 'ok', 'Governança', 'nao:governança'], ['t', 230, 66, 'ok', 'decide o rumo', 'nao:decide'], ['f', 60, 420, 840, 'deb', 'Gestão', 'nao:gestão'], ['t', 560, 66, 'deb', 'planeja e executa', 'nao:planeja']] },
    { de: 'lista', itens: [['t', 30, 70, 'azul', 'Cinco domínios', 'lista:cinco'], ['f', 60, 125, 840, 'ok', 'EDM: avaliar, dirigir, monitorar', 'edm:edm'], ['t', 245, 48, 'ok', 'governança', 'edm:edm'], ['l', 310, 'APO', 'planejar', 'deb', 'gest:planejar'], ['l', 410, 'BAI', 'construir', 'deb', 'gest:construir'], ['l', 510, 'DSS', 'entregar', 'deb', 'gest:entregar'], ['l', 610, 'MEA', 'medir', 'deb', 'gest:medir'], ['t', 725, 48, 'deb', 'gestão', 'gest:gestão']] },
    { de: 'ex', itens: [['f', 130, 180, 700, 'deb', 'MEA', 'ex:mea'], ['t', 350, 84, 'azul', 'monitora e avalia', 'ex:monitora'], ['t', 480, 130, 'cre', '?', 'ex:avalia']] },
    { de: 'q1', pergunta: { id: 'mea', texto: 'O domínio MEA do COBIT é governança ou gestão?', tela: 'O MEA é governança<br>ou gestão?', opcoes: ['Governança', 'Gestão'], certa: 1, resposta: 'r1', explica: 'Governança é só o EDM', quando: 'r1:governança' } },
    { de: 'q2', pergunta: { id: 'obj', texto: 'São quantos objetivos no COBIT 2019?', tela: 'COBIT 2019:<br>quantos objetivos?', opcoes: ['40', '37'], certa: 0, resposta: 'r2', explica: '37 eram os processos do COBIT 5', quando: 'r2:trinta' } },
    resumo('Governança: só o EDM', 'MEA é gestão', 'COBIT 2019: 40 objetivos'),
  ] },
  'ti-04-testes': { personagens: davi, atos: [
    { de: 'gancho', itens: [['t', 120, 84, 'azul', 'Passou nos testes', 'gancho:passou'], ['t', 250, 84, 'cre', '= sem erro?', 'gancho:programa'], ['t', 430, 120, 'cre', 'Não dá para garantir!', 'nao']] },
    { de: 'nao:o', itens: [['f', 60, 170, 840, 'ok', 'Mostra que há defeitos', 'nao:mostra'], ['f', 60, 380, 840, 'cre', 'Não prova que acabaram', 'nao:prova']] },
    { de: 'ver', itens: [['f', 60, 90, 840, 'deb', 'Verificação', 'ver:verificação'], ['t', 225, 60, 'deb', 'faz o que foi pedido?', 'ver:faz'], ['f', 60, 420, 840, 'ok', 'Validação', 'val:validação'], ['t', 555, 60, 'ok', 'atende quem vai usar?', 'val:atende']] },
    { de: 'ex', itens: [['t', 60, 76, 'azul', 'Depois da correção', 'ex:corrige'], ['f', 60, 190, 840, 'deb', 'Confirmação', 'conf:confirmação'], ['t', 320, 60, 'deb', 'o defeito sumiu?', 'conf:defeito'], ['f', 60, 470, 840, 'cre', 'Regressão', 'reg:regressão'], ['t', 600, 60, 'cre', 'quebrou outra parte?', 'reg:quebrou']] },
    { de: 'q1', pergunta: { id: 'reg', texto: 'Corrigiram o cálculo e você quer saber se outra tela parou de funcionar. Qual é o teste?', tela: 'Corrigiram o cálculo.<br>Outra tela parou? Qual é o teste?', opcoes: ['Regressão', 'Confirmação'], certa: 0, resposta: 'r1', explica: 'Procura estragos em outro lugar', quando: 'r1:procura' } },
    { de: 'q2', pergunta: { id: 'est', texto: 'Revisar um documento, sem rodar o programa, é teste?', tela: 'Revisar um documento, sem rodar<br>o programa. É teste?', opcoes: ['Não', 'Sim'], certa: 1, resposta: 'r2', explica: 'Teste estático: sem rodar o programa', quando: 'r2:estático' } },
    resumo('Confirmação: o defeito sumiu', 'Regressão: nada mais quebrou', 'Revisão é teste estático'),
  ] },
  'ti-05-scrum': { personagens: beto, atos: [
    { de: 'gancho', itens: nao('Scrum Master', 'cancela a Sprint?') },
    { de: 'nao:só', itens: [['t', 110, 74, 'azul', 'Quem pode cancelar', 'nao:só'], ['f', 130, 240, 700, 'ok', 'Product Owner', 'nao:product'], ['t', 420, 66, 'cinza', 'só se a Meta da Sprint<br>ficar obsoleta', 'nao:meta']] },
    { de: 'dura', itens: [['f', 60, 40, 840, 'deb', 'Sprint: até 1 mês', 'dura:sprint'], ['l', 190, 'Planejamento (Planning)', 'até 8 h', 'azul', 'dentro:planejamento'], ['l', 310, 'Diária (Daily)', '15 min', 'azul', 'dentro:reunião'], ['l', 430, 'Revisão (Review)', 'até 4 h', 'azul', 'dentro:revisão'], ['l', 550, 'Retrospectiva', 'até 3 h', 'azul', 'dentro:retrospectiva'], ['t', 680, 44, 'cinza', 'tempos máximos para a Sprint de um mês', 'dentro:retrospectiva']] },
    { de: 'ex', itens: [['t', 180, 90, 'azul', 'Refinar a lista', 'ex:refinar'], ['t', 320, 90, 'cre', '= evento?', 'ex:evento']] },
    { de: 'q1', pergunta: { id: 'refino', texto: 'O refinamento do backlog é um evento do Scrum?', tela: 'Refinamento do backlog<br>é um evento do Scrum?', opcoes: ['Sim', 'Não'], certa: 1, resposta: 'r1', explica: 'É atividade contínua.<br>Os eventos são cinco', quando: 'r1:atividade' } },
    { de: 'q2', pergunta: { id: 'daily', texto: 'Quanto tempo dura a reunião diária do Scrum?', tela: 'Quanto tempo dura<br>a reunião diária?', opcoes: ['15 minutos', '30 minutos'], certa: 0, resposta: 'r2', explica: 'É dos Developers', quando: 'r2:desenvolvedores' } },
    resumo('Cancela: Product Owner', 'Refinamento não é evento', 'Diária: 15 minutos'),
  ] },
  'ti-07-logica': { personagens: davi, atos: [
    { de: 'gancho', itens: [['t', 130, 84, 'azul', 'O que o programa', 'gancho:descubro'], ['t', 250, 84, 'azul', 'vai mostrar?', 'gancho:mostrar'], ['t', 440, 130, 'ok', 'Teste de mesa', 'nao:teste']] },
    { de: 'nao:anote', itens: [['t', 60, 74, 'azul', 'Anote cada variável', 'nao:anote'], ['t', 200, 74, 'deb', cod('x = 3', 76), 'igual:um'], ['t', 310, 56, 'deb', 'x recebe 3', 'igual:recebe'], ['t', 460, 74, 'cre', cod('x == 3', 76), 'igual:dois'], ['t', 570, 56, 'cre', 'x é igual a 3?', 'igual:comparam']] },
    { de: 'range', itens: [['t', 90, 74, 'azul', cod('range(3)', 80), 'range:range'], ['f', 80, 280, 240, 'deb', '0', 'range:zero'], ['f', 360, 280, 240, 'deb', '1', 'range:um'], ['f', 640, 280, 240, 'deb', '2', 'range:dois'], ['t', 480, 84, 'cre', 'O 3 não entra', 'range:o']] },
    { de: 'ex', itens: [['t', 200, 60, 'azul', cod(PROGRAMA, 62), 'ex']] },
    { de: 'q1', pergunta: { id: 'soma', texto: 'O programa faz s igual a zero e, para k em range de 3, soma k vezes 2 a s. O que aparece no fim?', tela: cod(PROGRAMA, 52), opcoes: ['12', '6'], certa: 1, resposta: 'r1', explica: '0 + 2 + 4 = 6', quando: 'r1:zero' } },
    { de: 'q2', pergunta: { id: 'resto', texto: 'No Python, o que o sinal de por cento calcula?', tela: `${cod('17 % 3', 76)}O que o % calcula?`, opcoes: ['O resto da divisão', 'A porcentagem'], certa: 0, resposta: 'r2', explica: '17 ÷ 3 = 5, e sobram 2', quando: 'r2:dezessete' } },
    resumo('= recebe, == compara', 'range(3): 0, 1 e 2', '%: resto da divisão'),
  ] },
  'ti-08-soa': { personagens: beto, atos: [
    { de: 'gancho', itens: nao('Ligar sistemas:', 'só da mesma linguagem?') },
    { de: 'nao:um', itens: [['f', 60, 120, 360, 'deb', 'Sistema A', 'nao:um'], ['f', 540, 120, 360, 'cre', 'Sistema B', 'nao:qualquer'], ['f', 200, 390, 560, 'ok', 'Serviço na rede', 'nao:serviço'], ['t', 550, 64, 'ok', 'trocam mensagens', 'nao:mensagens']] },
    { de: 'wsdl', itens: [['f', 60, 50, 840, 'deb', 'WSDL', 'wsdl:wsdl'], ['t', 170, 58, 'deb', 'descreve o serviço', 'wsdl:descreve'], ['f', 60, 290, 840, 'cre', 'SOAP', 'soap:soap'], ['t', 410, 58, 'cre', 'formato da mensagem', 'soap:formato'], ['f', 60, 530, 840, 'ok', 'UDDI', 'uddi:uddi'], ['t', 650, 58, 'ok', 'catálogo de serviços', 'uddi:catálogo']] },
    { de: 'ex', itens: [['f', 130, 90, 700, 'cre', 'Sistema antigo', 'ex:sistema'], ['t', 235, 90, 'azul', '↓', 'leg:virar'], ['f', 130, 370, 700, 'ok', 'Serviço', 'leg:serviço'], ['t', 540, 62, 'azul', 'sem mudar por dentro', 'leg:sem']] },
    { de: 'q1', pergunta: { id: 'desc', texto: 'Quem descreve o serviço: o WSDL ou o SOAP?', tela: 'Quem descreve<br>o serviço?', opcoes: ['WSDL', 'SOAP'], certa: 0, resposta: 'r1', explica: 'O SOAP cuida da mensagem', quando: 'r1:soap' } },
    { de: 'q2', pergunta: { id: 'rest', texto: 'Um serviço REST guarda o estado da conversa?', tela: 'Serviço REST guarda<br>o estado da conversa?', opcoes: ['Guarda', 'Não guarda'], certa: 1, resposta: 'r2', explica: 'As operações são sem estado', quando: 'r2:operações' } },
    resumo('WSDL: descreve', 'SOAP: mensagem', 'REST: sem estado'),
  ] },
  'ti-09-criptografia': { personagens: davi, atos: [
    { de: 'gancho', itens: nao('Assinatura digital', '= documento secreto?') },
    { de: 'nao:a', itens: [['t', 80, 78, 'azul', 'A assinatura mostra', 'nao:assinatura'], ['f', 130, 230, 700, 'ok', 'Quem fez', 'nao:quem'], ['f', 130, 390, 700, 'ok', 'Se algo mudou', 'nao:algo']] },
    { de: 'sim', itens: [['f', 60, 60, 840, 'deb', 'Simétrica', 'sim:simétrica'], ['t', 195, 60, 'deb', 'a mesma chave fecha e abre', 'sim:mesma'], ['f', 60, 350, 840, 'ok', 'Assimétrica', 'assim:assimétrica'], ['f', 60, 490, 400, 'deb', 'Pública', 'assim:pública'], ['f', 500, 490, 400, 'cre', 'Privada', 'assim:privada'], ['t', 640, 60, 'ok', 'uma fecha, só a outra abre', 'assim:fecha']] },
    { de: 'sig', itens: [['t', 80, 70, 'azul', 'Segredo', 'sig:segredo'], ['f', 60, 170, 840, 'deb', 'Pública de quem recebe', 'sig:pública'], ['t', 410, 70, 'azul', 'Assinatura', 'assina:assinar'], ['f', 60, 500, 840, 'cre', 'Privada de quem assina', 'assina:privada']] },
    { de: 'q1', pergunta: { id: 'chave', texto: 'Ana quer mandar um segredo para Beto. Ela fecha com qual chave?', tela: 'Segredo de Ana para Beto.<br>Ela fecha com qual chave?', opcoes: ['Pública<br>de Beto', 'Privada<br>de Ana'], certa: 0, resposta: 'r1', explica: 'Só a chave privada de Beto abre', quando: 'r1:só' } },
    { de: 'q2', pergunta: { id: 'hash', texto: 'O hash é um resumo do texto. Dá para voltar ao original?', tela: 'Do hash, dá para voltar<br>ao texto original?', opcoes: ['Dá', 'Não dá'], certa: 1, resposta: 'r2', explica: 'Serve para conferir se algo mudou', quando: 'r2:serve' } },
    resumo('Segredo: pública de quem recebe', 'Assinar: a sua privada', 'Hash: não tem volta'),
  ] },
  'ti-10-permissoes': { personagens: beto, atos: [
    { de: 'gancho', itens: [['t', 150, 84, 'azul', 'O que é isto?', 'gancho'], ['t', 330, 150, 'cre', cod('chmod 750', 120), 'gancho:sete']] },
    { de: 'nao', itens: [['f', 60, 100, 260, 'deb', '7', 'nao:dono'], ['c', 60, 230, 260, 64, 'deb', 'dono', 'nao:dono'], ['f', 350, 100, 260, 'ok', '5', 'nao:grupo'], ['c', 350, 230, 260, 64, 'ok', 'grupo', 'nao:grupo'], ['f', 640, 100, 260, 'cre', '0', 'nao:outros'], ['c', 640, 230, 260, 64, 'cre', 'outros', 'nao:outros'], ['l', 370, 'Ler (r)', '4', 'azul', 'soma:ler'], ['l', 480, 'Escrever (w)', '2', 'azul', 'soma:escrever'], ['l', 590, 'Executar (x)', '1', 'azul', 'soma:executar']] },
    { de: 'sete', itens: [['l', 120, '7 = 4 + 2 + 1', 'tudo', 'deb', 'sete:sete'], ['l', 280, '5 = 4 + 1', 'ler e executar', 'ok', 'sete:cinco'], ['l', 440, '0', 'nada', 'cre', 'sete:zero']] },
    { de: 'ex', itens: [['t', 250, 100, 'azul', 'Monte o número!', 'ex']] },
    { de: 'q1', pergunta: { id: 'num', texto: 'O dono lê e escreve, o grupo só lê e os outros não podem nada. Qual é o número?', tela: 'Dono: ler e escrever. Grupo: ler.<br>Outros: nada. Qual é o número?', opcoes: ['640', '750'], certa: 0, resposta: 'r1', explica: '6 = 4 + 2, depois 4, depois 0', quando: 'r1:o' } },
    { de: 'q2', pergunta: { id: 'tudo', texto: 'Um arquivo de senhas com permissão 777 é seguro?', tela: 'Arquivo de senhas com 777.<br>É seguro?', opcoes: ['Sim', 'Não'], certa: 1, resposta: 'r2', explica: 'Todos podem ler, mudar e executar', quando: 'r2:qualquer' } },
    resumo('Ordem: dono, grupo, outros', 'Ler 4, escrever 2, executar 1', '777: tudo para todos'),
  ] },
  'ti-11-tcpip': { personagens: davi, atos: [
    { de: 'gancho', itens: nao('O IP garante', 'a entrega?') },
    { de: 'nao:ele', itens: [['f', 60, 110, 840, 'cre', 'IP', 'nao:ele'], ['t', 240, 64, 'cre', 'leva, mas não garante', 'nao:leva'], ['f', 60, 420, 840, 'ok', 'TCP', 'nao:tcp'], ['t', 550, 64, 'ok', 'garante a entrega', 'nao:tcp']] },
    { de: 'cam', itens: [['f', 130, 40, 700, 'azul', 'Aplicação', 'cam:aplicação'], ['f', 130, 180, 700, 'ok', 'Transporte', 'cam:transporte'], ['f', 130, 320, 700, 'cre', 'Internet', 'cam:internet'], ['f', 130, 460, 700, 'deb', 'Enlace', 'cam:enlace'], ['t', 600, 54, 'azul', 'cada camada põe<br>o seu cabeçalho', 'env:cabeçalho']] },
    { de: 'ex', itens: [['f', 60, 110, 840, 'ok', 'Porta', 'ex:porta'], ['t', 240, 64, 'ok', 'acha o programa', 'porta:programa'], ['f', 60, 420, 840, 'deb', 'Endereço IP', 'porta:endereço'], ['t', 550, 64, 'deb', 'acha o computador', 'porta:computador']] },
    { de: 'q1', pergunta: { id: 'https', texto: 'O site seguro, com HTTPS, usa qual porta?', tela: 'Site seguro, com HTTPS.<br>Qual porta?', opcoes: ['80', '443'], certa: 1, resposta: 'r1', explica: 'HTTP: 80. HTTPS: 443', quando: 'r1:oitenta' } },
    { de: 'q2', pergunta: { id: 'camada', texto: 'O IP fica em qual camada?', tela: 'O IP fica em<br>qual camada?', opcoes: ['Internet', 'Transporte'], certa: 0, resposta: 'r2', explica: 'TCP e UDP: transporte', quando: 'r2:transporte' } },
    resumo('IP: internet, sem garantia', 'TCP: transporte, garante', 'HTTPS: porta 443'),
  ] },
  'ti-12-olap': { personagens: beto, atos: [
    { de: 'gancho', itens: [['t', 130, 84, 'azul', 'Dados no cubo:', 'gancho:dados'], ['t', 260, 84, 'cre', 'como analisar?', 'gancho:cubo'], ['t', 440, 120, 'ok', '5 movimentos', 'nao:cinco']] },
    { de: 'nao:pense', itens: [['t', 90, 78, 'azul', 'O cubo', 'nao:cubo'], ['f', 130, 220, 700, 'deb', 'Tempo', 'nao:tempo'], ['f', 130, 370, 700, 'cre', 'Região', 'nao:região'], ['f', 130, 520, 700, 'ok', 'Tributo', 'nao:tributo']] },
    { de: 'down', itens: [['f', 60, 90, 840, 'deb', 'Drill-down ↓', 'down:drill'], ['t', 225, 60, 'deb', 'detalhe: trimestre → mês', 'down:detalhe'], ['f', 60, 420, 840, 'ok', 'Roll-up ↑', 'up:roll'], ['t', 555, 60, 'ok', 'resumo: mês → trimestre', 'up:resumo']] },
    { de: 'slice', itens: [['f', 60, 40, 840, 'deb', 'Slice: fatia', 'slice:slice'], ['t', 160, 56, 'deb', 'um valor de uma dimensão', 'slice:valor'], ['f', 60, 290, 840, 'cre', 'Dice: cubinho', 'dice:dice'], ['t', 410, 56, 'cre', 'filtra várias dimensões', 'dice:filtra'], ['f', 60, 540, 840, 'ok', 'Pivot: gira', 'pivot:pivot'], ['t', 660, 56, 'ok', 'os números não mudam', 'pivot:números']] },
    { de: 'q1', pergunta: { id: 'drill', texto: 'Do valor por ano, você foi para o valor por mês. Que movimento é esse?', tela: 'Do valor por ano<br>para o valor por mês.', opcoes: ['Drill-down', 'Roll-up'], certa: 0, resposta: 'r1', explica: 'Desceu para o detalhe', quando: 'r1:desceu' } },
    { de: 'q2', pergunta: { id: 'dice', texto: 'Filtrei o primeiro trimestre e só a Capital. É slice ou dice?', tela: '1º trimestre e só a Capital.<br>Slice ou dice?', opcoes: ['Slice', 'Dice'], certa: 1, resposta: 'r2', explica: 'Duas dimensões filtradas', quando: 'r2:duas' } },
    resumo('Drill-down: detalhe', 'Roll-up: resumo', 'Slice: uma. Dice: várias'),
  ] },
};
