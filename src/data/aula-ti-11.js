// Aula completa — TI-11 Redes: arquitetura TCP/IP em camadas, encapsulamento e portas.
// Estado editorial: "em_revisao" = conferida pelo autor contra as fontes; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'RFC 1122 — Requirements for Internet Hosts: Communication Layers', autor: 'IETF (R. Braden, ed.)', url: 'https://www.rfc-editor.org/rfc/rfc1122', publicacao: 'outubro de 1989', consulta: CONSULTA, trechos: '1.1.3 (camadas de aplicação, transporte, internet e enlace; Telnet, FTP, SMTP, DNS, SNMP; TCP confiável e orientado a conexão; UDP sem conexão; IP sem garantia de entrega; ICMP e IGMP); 1.3.3 (segmento, mensagem, datagrama IP, pacote, quadro); cap. 2 (ARP e encapsulamento Ethernet no enlace).' },
  { titulo: 'Service Name and Transport Protocol Port Number Registry', autor: 'IANA', url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml', publicacao: 'registro atualizado continuamente', consulta: CONSULTA, trechos: 'ftp 21/tcp; ssh 22/tcp; telnet 23/tcp; smtp 25/tcp; domain (DNS) 53/udp e 53/tcp; http 80/tcp; https 443/tcp.' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra as fontes em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TI-11', versao: 1,
};
const SKILL = 'ti-tcpip';
const base = { skill: SKILL, disciplina: 'TI', topico: 'TI-11', versao: 1, autoria: AUTORIA };

export const QUESTOES_TI11 = [
  {
    ...base, id: 'aula-ti11-q1',
    enunciado: 'Na arquitetura da Internet descrita no RFC 1122, os protocolos TCP e UDP pertencem à camada',
    pistas: [
      'Pista 1: a arquitetura tem quatro camadas: aplicação, transporte, internet e enlace.',
      'Pista 2: TCP e UDP levam dados de uma aplicação a outra, “de ponta a ponta”.',
      'Pista 3: o IP fica numa camada abaixo, a que leva os dados de um host a outro.',
    ],
    simples: 'TCP e UDP = transporte. IP = internet. HTTP, DNS, SMTP = aplicação.',
    alternativas: [
      { texto: 'de aplicação, porque são usados diretamente pelos programas.', comentario: 'Incorreta. Os protocolos de aplicação são HTTP, SMTP, FTP, DNS etc. Eles USAM o TCP ou o UDP, que ficam na camada abaixo.' },
      { texto: 'de internet, junto com o IP, porque também transportam dados entre redes.', comentario: 'Incorreta. Na camada de internet ficam IP, ICMP e IGMP. Todos os protocolos de transporte usam o IP para levar os dados do host de origem ao de destino.' },
      { texto: 'de enlace, porque controlam a transmissão no meio físico.', comentario: 'Incorreta. O enlace cuida da comunicação na rede diretamente conectada (por exemplo, Ethernet e ARP).' },
      { texto: 'de transporte, que fornece comunicação fim a fim para as aplicações; o TCP é confiável e orientado a conexão, e o UDP não usa conexão.', correta: true, comentario: 'Correta. O RFC 1122 coloca TCP e UDP na camada de transporte. O TCP oferece confiabilidade fim a fim, reordenação e controle de fluxo; o UDP é um serviço sem conexão (“datagrama”).' },
      { texto: 'de sessão, que não existe no modelo OSI, só no TCP/IP.', comentario: 'Incorreta. É o contrário: sessão é uma camada do modelo OSI, e a arquitetura TCP/IP não tem uma camada com esse nome.' },
    ],
  },
  {
    ...base, id: 'aula-ti11-q2',
    enunciado: 'Ao enviar uma página web, os dados descem pelas camadas do host. Segundo a terminologia do RFC 1122, a sequência correta de encapsulamento é:',
    pistas: [
      'Pista 1: cada camada acrescenta o seu cabeçalho ao que recebeu de cima.',
      'Pista 2: o TCP põe um cabeçalho nos dados da aplicação e forma um segmento.',
      'Pista 3: o segmento vai dentro de um datagrama IP, que vai dentro de um quadro de enlace.',
    ],
    simples: 'Dados → segmento (TCP) → datagrama/pacote (IP) → quadro (enlace).',
    alternativas: [
      { texto: 'dados da aplicação → segmento TCP (cabeçalho TCP + dados) → datagrama IP (cabeçalho IP + segmento) → quadro (cabeçalho de enlace + pacote).', correta: true, comentario: 'Correta. Pelo RFC 1122, o segmento é um cabeçalho TCP seguido dos dados da aplicação e é transmitido encapsulado num datagrama IP. O quadro é um cabeçalho de enlace seguido de um pacote.' },
      { texto: 'quadro → datagrama IP → segmento TCP → dados, porque o enlace é a primeira camada a agir no envio.', comentario: 'Incorreta. Essa é a ordem do RECEBIMENTO (desencapsulamento). No envio, os dados descem da aplicação para o enlace.' },
      { texto: 'dados → datagrama IP → segmento TCP → quadro.', comentario: 'Incorreta. O segmento TCP é que vai dentro do datagrama IP, não o contrário.' },
      { texto: 'dados → quadro → segmento TCP → datagrama IP.', comentario: 'Incorreta. O quadro é o envelope mais externo, colocado por último no envio.' },
      { texto: 'Não há encapsulamento: cada camada envia os dados separadamente pelo cabo.', comentario: 'Incorreta. O encapsulamento é justamente o que liga as camadas: cada uma coloca o conteúdo da camada de cima dentro da sua unidade.' },
    ],
  },
  {
    ...base, id: 'aula-ti11-q3',
    enunciado: 'Um servidor abre no navegador o endereço https://www.exemplo.gov.br. Pelo registro da IANA, a porta e o protocolo de transporte padrão desse acesso são',
    pistas: [
      'Pista 1: “https” é o HTTP protegido por TLS.',
      'Pista 2: a porta 80 é do HTTP sem proteção.',
      'Pista 3: na IANA, o serviço https está registrado na porta 443/tcp.',
    ],
    simples: 'HTTP 80, HTTPS 443, DNS 53, SMTP 25, SSH 22, FTP 21.',
    alternativas: [
      { texto: '80/TCP', comentario: 'Incorreta. A porta 80/tcp é do HTTP (“World Wide Web HTTP”), sem TLS.' },
      { texto: '443/TCP', correta: true, comentario: 'Correta. A IANA registra o serviço https (“http protocol over TLS/SSL”) na porta 443/tcp.' },
      { texto: '53/UDP', comentario: 'Incorreta. A porta 53 é do DNS (“domain”), que traduz nomes em endereços. O navegador consulta o DNS antes, mas a página vem pela 443.' },
      { texto: '25/TCP', comentario: 'Incorreta. A porta 25/tcp é do SMTP, de envio de e-mail.' },
      { texto: '22/TCP', comentario: 'Incorreta. A porta 22/tcp é do SSH, de acesso remoto seguro.' },
    ],
  },
];

// Visual: encapsulamento passo a passo + classificar protocolos por camada.
export const CAMADAS = [
  { id: 'apl', nome: 'Aplicação', unidade: 'dados (mensagem da aplicação)', cab: 'HTTP: GET /consulta', cor: '#5b21b6', desc: 'Serviços para o usuário (Telnet, FTP, SMTP) e de apoio (DNS, SNMP). No TCP/IP, junta as camadas de apresentação e de aplicação do modelo OSI.' },
  { id: 'tra', nome: 'Transporte', unidade: 'segmento (TCP) ou datagrama (UDP)', cab: 'TCP · porta origem 51000 → porta destino 443', cor: '#0f766e', desc: 'Comunicação fim a fim entre aplicações. O TCP é confiável e orientado a conexão; o UDP não usa conexão.' },
  { id: 'int', nome: 'Internet', unidade: 'datagrama IP (pacote)', cab: 'IP · 10.0.0.5 → 203.0.113.10', cor: '#1e3a8a', desc: 'O IP leva os dados do host de origem ao de destino, sem garantia de entrega. ICMP (relato de erros) e IGMP (multicast) também ficam aqui.' },
  { id: 'enl', nome: 'Enlace', unidade: 'quadro', cab: 'Enlace (ex.: Ethernet) · endereço físico de destino', cor: '#9a3412', desc: 'Comunicação na rede diretamente conectada. Exemplos: Ethernet e ARP (que descobre o endereço físico a partir do IP).' },
];

export const PROTOCOLOS = [
  { nome: 'HTTP', certo: 'apl', dica: 'Páginas web (porta 80/tcp).' },
  { nome: 'DNS', certo: 'apl', dica: 'Protocolo de apoio: traduz nomes em endereços (porta 53).' },
  { nome: 'SMTP', certo: 'apl', dica: 'Envio de e-mail (porta 25/tcp).' },
  { nome: 'TCP', certo: 'tra', dica: 'Transporte confiável, orientado a conexão.' },
  { nome: 'UDP', certo: 'tra', dica: 'Transporte sem conexão.' },
  { nome: 'IP', certo: 'int', dica: 'Leva datagramas de host a host, sem garantia.' },
  { nome: 'ICMP', certo: 'int', dica: 'Relato de erros; considerado parte integrante do IP.' },
  { nome: 'ARP', certo: 'enl', dica: 'Resolve endereço IP em endereço físico na rede local.' },
];

export const AULA_TI11 = {
  id: 'ti-11-tcpip',
  disciplina: 'TI',
  topico: 'TI-11',
  skill: SKILL,
  titulo: 'Arquitetura TCP/IP: camadas, encapsulamento e portas',
  subtitulo: 'O caminho de uma página web, do navegador até o cabo, e de volta',
  duracaoMin: 17,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'camadas',
  desafioTitulo: 'Qual porta?',
  objetivo: 'Identificar as quatro camadas da arquitetura TCP/IP, os principais protocolos de cada uma, a ordem do encapsulamento e as portas mais cobradas.',
  preRequisitos: [
    { titulo: 'Host, rede e protocolo', texto: 'Host é qualquer computador ligado à rede (o seu celular, um servidor). Protocolo é um conjunto de regras que os dois lados seguem para se entender, como o “alô” no começo de uma ligação. A Internet usa vários protocolos, organizados em camadas.' },
  ],
  situacao: 'Você digita o endereço do portal da Secretaria e, em menos de um segundo, a página aparece. No caminho, a sua requisição foi “embrulhada” várias vezes, atravessou equipamentos e foi “desembrulhada” no servidor. Quantos embrulhos foram? Quem coloca cada um? Ao fim da aula, você vai saber nomear cada camada e cada embrulho.',
  camadas: {
    zero: [
      'Para não misturar tudo, a comunicação na Internet é dividida em **camadas**, cada uma com uma tarefa. Uma camada usa o serviço da camada de baixo e oferece serviço para a de cima, como setores de uma transportadora.',
      'A arquitetura da Internet (RFC 1122) tem **quatro camadas**: **aplicação** (o programa: navegador, e-mail), **transporte** (entrega de programa para programa), **internet** (entrega de computador para computador, pelo endereço IP) e **enlace** (entrega dentro da rede local).',
      'No envio, cada camada põe um **cabeçalho** na frente do que recebeu, como colocar uma carta num envelope e o envelope numa caixa. Isso é o **encapsulamento**. Quem recebe faz o contrário: tira os envelopes um a um.',
    ],
    melhor: [
      '**Aplicação:** protocolos de usuário (Telnet, FTP, SMTP, HTTP) e de apoio (DNS, SNMP). No TCP/IP, essa camada junta as funções de **apresentação e aplicação** do modelo OSI.',
      '**Transporte:** comunicação **fim a fim** para as aplicações. O **TCP** é confiável e orientado a conexão, com reordenação e controle de fluxo. O **UDP** não usa conexão.',
      '**Internet:** o **IP** leva os dados do host de origem ao de destino, **sem garantia de entrega**: datagramas podem chegar danificados, duplicados, fora de ordem ou nem chegar. Quem garante a entrega, quando necessário, são as camadas de cima. **ICMP** relata erros; **IGMP** cuida de multicast.',
      '**Enlace:** comunicação na rede diretamente conectada, com protocolos que variam conforme o tipo de rede (por exemplo, Ethernet). O **ARP** descobre o endereço físico de quem tem um IP na rede local.',
      '**Unidades:** **segmento** = cabeçalho TCP + dados da aplicação; **datagrama IP** = cabeçalho IP + segmento; **pacote** = o que passa da camada de internet para a de enlace; **quadro** = cabeçalho de enlace + pacote (RFC 1122, 1.3.3).',
    ],
    prova: [
      '**Encapsulamento no envio:** dados → segmento → datagrama/pacote → quadro. No recebimento, a ordem se inverte.',
      '**Portas (IANA):** FTP 21/tcp, SSH 22/tcp, Telnet 23/tcp, SMTP 25/tcp, DNS 53 (udp e tcp), HTTP 80/tcp, HTTPS 443/tcp. A **porta** identifica a aplicação; o **endereço IP** identifica o host.',
      '**TCP × UDP:** “confiável, orientado a conexão, controle de fluxo” é TCP. “Sem conexão, sem garantia, mais simples” é UDP. Cuidado: o IP também é sem conexão e sem garantia, mas fica na camada de internet.',
      '**Modelos diferentes:** a banca pode citar o modelo OSI ou versões com outra divisão de camadas. Leia o enunciado: no OSI existem camadas de sessão e de apresentação, que o TCP/IP não separa.',
    ],
  },
  explicacoesAlternativas: [
    'Pense numa encomenda pelos Correios. Você escreve a carta (aplicação), põe num envelope com o nome do setor de destino, que é a porta (transporte), coloca numa caixa com o endereço da casa, que é o IP (internet), e o carteiro leva a caixa até o próximo ponto da rota (enlace). Na chegada, alguém abre caixa, envelope e lê a carta.',
    'Imagine um prédio de escritórios. O endereço do prédio é o IP; o número da sala é a porta; o porteiro que entrega na sala certa é o transporte; o motoboy que leva até a portaria é o enlace.',
    'Repare em quem conversa com quem: a aplicação do seu celular conversa com a aplicação do servidor; o TCP do celular conversa com o TCP do servidor. Cada camada “fala” com a mesma camada do outro lado, usando os serviços das camadas de baixo.',
  ],
  exemplos: [
    '**Abrir um site com HTTPS:** antes, o navegador pergunta ao DNS (porta 53) o IP do nome; depois abre uma conexão TCP com a porta 443 do servidor.',
    '**Enviar e-mail:** o programa entrega a mensagem ao servidor usando SMTP (porta 25/tcp) sobre TCP.',
    '**Acesso remoto seguro a um servidor Linux:** SSH, porta 22/tcp.',
    '**Rede local:** para mandar um quadro ao roteador, o computador usa o ARP para descobrir o endereço físico do roteador a partir do IP dele.',
  ],
  analogia: {
    situacao: 'Uma carta enviada pelos Correios, com envelopes um dentro do outro.',
    conceito: 'As camadas TCP/IP e o encapsulamento.',
    correspondencias: [
      ['A carta escrita', 'Dados da aplicação (ex.: requisição HTTP)'],
      ['Envelope com o setor de destino', 'Segmento: cabeçalho TCP com as portas'],
      ['Caixa com o endereço da casa', 'Datagrama IP: cabeçalho com os endereços IP'],
      ['Etiqueta de cada trecho da viagem', 'Quadro: cabeçalho de enlace, trocado a cada rede'],
      ['Abrir caixa, envelope e ler', 'Desencapsulamento no destino'],
    ],
    limites: 'Os Correios garantem a entrega; o IP não garante: a confiabilidade, quando existe, vem do TCP. Uma carta também não é dividida em pedaços, mas dados grandes viram vários segmentos e o IP pode fragmentar datagramas. E a “etiqueta de trecho” (quadro) é trocada a cada rede atravessada, algo que não acontece com a caixa dos Correios.',
  },
  definicao: {
    titulo: 'Definições técnicas (RFC 1122)',
    itens: [
      'Camadas da arquitetura da Internet: aplicação, transporte, internet e enlace. Um host deve implementar ao menos um protocolo de cada camada.',
      'Segmento: unidade de transmissão fim a fim do TCP; cabeçalho TCP seguido de dados da aplicação, transmitido encapsulado num datagrama IP.',
      'Datagrama IP: unidade de transmissão fim a fim do IP; cabeçalho IP seguido dos dados da camada de transporte.',
      'Pacote: unidade passada entre a camada de internet e a de enlace; pode ser um datagrama completo ou um fragmento.',
      'Quadro: unidade de transmissão de um protocolo de enlace; cabeçalho de enlace seguido de um pacote.',
    ],
  },
  exemploResolvido: {
    enunciado: 'Um computador da rede interna (IP 10.0.0.5) acessa https://portal (IP 203.0.113.10). Descreva o que cada camada acrescenta no envio da primeira requisição.',
    passos: [
      '**Dados.** Aplicação: HTTPS. Transporte: TCP. IPs de origem e de destino conhecidos.',
      '**O que se quer.** O que cada camada põe na unidade de dados.',
      '**Regra e por que usar.** No envio, cada camada encapsula o que recebe de cima, acrescentando o seu cabeçalho (RFC 1122).',
      '**Aplicação → transporte.** A requisição HTTP vira dados para o TCP, que acrescenta o cabeçalho com porta de origem (uma porta temporária, como 51000) e porta de destino 443: forma o **segmento**.',
      '**Transporte → internet → enlace.** O IP acrescenta origem 10.0.0.5 e destino 203.0.113.10: **datagrama**. O enlace acrescenta o cabeçalho com o endereço físico do próximo salto (descoberto pelo ARP): **quadro**.',
      '**Conferência.** São três cabeçalhos em volta dos dados (TCP, IP e enlace). No servidor, eles são retirados na ordem inversa até a aplicação ler o pedido.',
    ],
  },
  exercicioAcompanhado: 'aula-ti11-q1',
  exercicioIndependente: 'aula-ti11-q2',
  exercicioExtra: 'aula-ti11-q3',
  errosFrequentes: [
    ['Colocar o IP na camada de transporte.', 'IP é da camada de internet; TCP e UDP são de transporte.'],
    ['Dizer que o IP garante a entrega.', 'O IP é sem conexão e sem garantia; quem garante é o TCP.'],
    ['Inverter a ordem do encapsulamento.', 'Envio: dados → segmento → datagrama → quadro.'],
    ['Trocar 80 e 443.', 'HTTP é 80/tcp; HTTPS é 443/tcp.'],
    ['Achar que o DNS usa só TCP.', 'A IANA registra o DNS (domain) na porta 53 em UDP e em TCP.'],
  ],
  explique: 'Com suas palavras: o que é encapsulamento? Use uma comparação sua (encomenda, presente embrulhado, mudança de casa) e diga onde ela falha.',
  revisao: [
    ['Quais são as quatro camadas da arquitetura TCP/IP?', 'Aplicação, transporte, internet e enlace.'],
    ['Qual a diferença entre TCP e UDP?', 'TCP: confiável e orientado a conexão. UDP: sem conexão.'],
    ['O que forma um segmento TCP?', 'Cabeçalho TCP seguido dos dados da aplicação.'],
    ['Portas de HTTP, HTTPS e DNS?', '80/tcp, 443/tcp e 53 (udp e tcp).'],
    ['De volta à situação inicial: quantos “embrulhos” a requisição recebeu no seu computador?', 'Três cabeçalhos em volta dos dados: TCP (segmento), IP (datagrama) e enlace (quadro).'],
  ],
  referencias: FONTES,
};
