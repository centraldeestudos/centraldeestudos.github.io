// Aula completa — TI-09 Segurança da informação: criptografia, hash e assinatura digital.
// Estado editorial: "em_revisao" = conferida pelo autor contra as fontes; revisão humana PENDENTE.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'Cartilha de Segurança para Internet, versão 4.0 — capítulo 9 (Criptografia)', autor: 'CERT.br / NIC.br', url: 'https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf', publicacao: '2012', consulta: CONSULTA, trechos: 'Págs. 67–70: termos (texto claro, cifrado, chave); 9.1 chave simétrica e chaves assimétricas (exemplos AES, 3DES, RSA, DSA, ECC, Diffie-Hellman; uso combinado em SSL, PGP e S/MIME); 9.2 hash; 9.3 assinatura digital (feita sobre o hash, com a chave privada); 9.4 certificado digital e Autoridade Certificadora.' },
  { titulo: 'NIST Retires SHA-1 Cryptographic Algorithm', autor: 'National Institute of Standards and Technology (NIST)', url: 'https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm', publicacao: '15/12/2022', consulta: CONSULTA, trechos: 'Recomenda substituir o SHA-1 por SHA-2 ou SHA-3, com eliminação até 31/12/2030, por causa de ataques de colisão.' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra as fontes em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TI-09', versao: 1,
};
const SKILL = 'ti-criptografia';
const base = { skill: SKILL, disciplina: 'TI', topico: 'TI-09', versao: 1, autoria: AUTORIA };

export const QUESTOES_TI09 = [
  {
    ...base, id: 'aula-ti09-q1',
    enunciado: 'Ana quer enviar a Beto um arquivo sigiloso usando criptografia de chaves assimétricas, de modo que só Beto consiga abri-lo. Ana deve cifrar o arquivo com',
    pistas: [
      'Pista 1: o objetivo é SIGILO (confidencialidade): só Beto pode ler.',
      'Pista 2: o que for cifrado com uma chave do par só abre com a OUTRA chave do mesmo par.',
      'Pista 3: a única chave que só Beto tem é a privada dele. Então Ana cifra com a chave que “casa” com ela.',
    ],
    simples: 'Para mandar segredo, use a chave pública de quem vai receber.',
    alternativas: [
      { texto: 'a sua própria chave privada.', comentario: 'Incorreta. O que é cifrado com a chave privada de Ana abre com a chave pública de Ana, que é divulgada. Qualquer pessoa leria: isso serve para assinatura, não para sigilo.' },
      { texto: 'a chave pública de Beto.', correta: true, comentario: 'Correta. Cifrando com a chave pública de Beto, só a chave privada correspondente, que só Beto tem, consegue decifrar (Cartilha CERT.br, 9.1).' },
      { texto: 'a sua própria chave pública.', comentario: 'Incorreta. Só a chave privada de Ana abriria o arquivo. Beto não teria como ler.' },
      { texto: 'a chave privada de Beto.', comentario: 'Incorreta. A chave privada deve ser mantida em segredo pelo dono. Se Ana a tivesse, a chave já estaria comprometida.' },
      { texto: 'uma chave secreta enviada a Beto por e-mail comum, já que no modelo assimétrico basta uma chave.', comentario: 'Incorreta. Isso descreve chave simétrica (uma só chave), e mandá-la por canal inseguro compromete o sigilo. A Cartilha exige um canal seguro para combinar a chave secreta.' },
    ],
  },
  {
    ...base, id: 'aula-ti09-q2',
    enunciado: 'Sobre a assinatura digital, é correto afirmar que ela',
    pistas: [
      'Pista 1: assinatura não serve para esconder o conteúdo. Ela prova QUEM fez e que o conteúdo NÃO MUDOU.',
      'Pista 2: só o dono conhece a chave privada. Então quem assina usa a chave…',
      'Pista 3: a verificação precisa ser possível para qualquer pessoa, logo usa a chave pública do signatário.',
    ],
    simples: 'Assinar = chave privada de quem assina. Conferir = chave pública dele. Prova autoria e integridade.',
    alternativas: [
      { texto: 'garante a confidencialidade do documento, impedindo que terceiros o leiam.', comentario: 'Incorreta. A assinatura comprova autenticidade e integridade. O documento continua legível; para sigilo, é preciso cifrar.' },
      { texto: 'é gerada com a chave pública do signatário, para que todos possam conferi-la.', comentario: 'Incorreta. A chave pública é de todos. Se ela gerasse a assinatura, qualquer um poderia “assinar” em nome do dono.' },
      { texto: 'é aplicada sempre sobre o documento inteiro, pois o hash não tem relação com a assinatura.', comentario: 'Incorreta. Para ganhar velocidade, a codificação é feita sobre o hash do documento, que tem tamanho fixo e pequeno (Cartilha, 9.3).' },
      { texto: 'comprova autenticidade e integridade: é gerada com a chave privada do signatário e verificada com a chave pública dele.', correta: true, comentario: 'Correta. Como só o dono conhece a chave privada, algo codificado com ela só pode ter vindo dele. A verificação usa a chave pública correspondente (Cartilha, 9.3).' },
      { texto: 'dispensa certificado digital, porque a chave pública sozinha já prova quem é o dono.', comentario: 'Incorreta. Um impostor pode divulgar uma chave pública falsa. O certificado digital, emitido por uma Autoridade Certificadora, associa a chave pública ao dono (Cartilha, 9.4).' },
    ],
  },
  {
    ...base, id: 'aula-ti09-q3',
    enunciado: 'Um órgão publica, ao lado de um arquivo para download, o valor do hash SHA-256 desse arquivo. Depois de baixar, um servidor calcula o SHA-256 do arquivo recebido e obtém um valor DIFERENTE do publicado. A conclusão mais adequada é que',
    pistas: [
      'Pista 1: o mesmo arquivo sempre gera o mesmo hash.',
      'Pista 2: qualquer alteração, mesmo de um caractere, gera um hash bem diferente.',
      'Pista 3: hash não é cifra: não dá para “voltar” do hash ao arquivo.',
    ],
    simples: 'Hash diferente = arquivo diferente. Não use e baixe de novo de fonte confiável.',
    alternativas: [
      { texto: 'há forte indício de que o arquivo foi corrompido ou modificado, e ele não deve ser usado.', correta: true, comentario: 'Correta. Se os hashes fossem iguais, daria para concluir que o arquivo não foi alterado. Sendo diferentes, há forte indício de corrupção ou modificação (Cartilha, 9.2).' },
      { texto: 'basta aplicar o hash ao contrário para recuperar a versão original do arquivo.', comentario: 'Incorreta. A função de resumo não permite o processamento inverso: do hash não se obtém a informação original.' },
      { texto: 'é normal, porque o SHA-256 gera um valor diferente a cada cálculo do mesmo arquivo.', comentario: 'Incorreta. A mesma entrada sempre produz o mesmo hash. É isso que permite comparar e verificar a integridade.' },
      { texto: 'o arquivo está protegido por sigilo, e por isso o hash calculado não coincide.', comentario: 'Incorreta. Hash não trata de sigilo. Ele serve para verificar integridade e para apoiar assinaturas digitais.' },
      { texto: 'o problema se resolve trocando o SHA-256 pelo SHA-1, que é mais tolerante a diferenças.', comentario: 'Incorreta. Nenhuma função de hash “tolera” diferenças. Além disso, o NIST aposentou o SHA-1 em 2022 e recomenda SHA-2 (como o SHA-256) ou SHA-3.' },
    ],
  },
];

// Visual interativo: laboratório das chaves (Ana → Beto).
export const CHAVES = [
  { id: 'pubB', rotulo: 'Chave pública de Beto', dono: 'Beto', tipo: 'pública' },
  { id: 'privA', rotulo: 'Chave privada de Ana', dono: 'Ana', tipo: 'privada' },
  { id: 'pubA', rotulo: 'Chave pública de Ana', dono: 'Ana', tipo: 'pública' },
  { id: 'privB', rotulo: 'Chave privada de Beto', dono: 'Beto', tipo: 'privada' },
];
// Para cada chave usada por Ana para cifrar: quem consegue abrir e o que se obtém.
export const RESULTADO_CHAVE = {
  pubB: { abre: 'Só a chave privada de Beto abre.', sigilo: true, assinatura: false, nota: 'Só Beto lê: há sigilo. Mas qualquer pessoa poderia ter usado a chave pública de Beto, então isso não prova que foi Ana.' },
  privA: { abre: 'A chave pública de Ana abre, e ela é divulgada a todos.', sigilo: false, assinatura: true, nota: 'Qualquer pessoa lê, então não há sigilo. Mas só Ana tem a chave privada dela: isso prova a autoria. É a base da assinatura digital.' },
  pubA: { abre: 'Só a chave privada de Ana abre.', sigilo: false, assinatura: false, nota: 'Só a própria Ana conseguiria ler. Beto não abre: não serve para enviar a ele.' },
  privB: { abre: 'Ana não deveria ter essa chave.', sigilo: false, assinatura: false, nota: 'A chave privada é segredo do dono. Se Ana tem a chave privada de Beto, ela foi vazada e nada mais é confiável.' },
};
export const OBJETIVOS_CRIPTO = {
  sigilo: { titulo: 'Sigilo (confidencialidade)', pergunta: 'Ana quer que SÓ Beto consiga ler a mensagem. Com qual chave ela cifra?', certo: 'pubB' },
  assinatura: { titulo: 'Assinatura (autenticidade e integridade)', pergunta: 'Ana quer que Beto tenha certeza de que a mensagem veio DELA e não foi alterada. Com qual chave ela assina?', certo: 'privA' },
};

export const AULA_TI09 = {
  id: 'ti-09-criptografia',
  disciplina: 'TI',
  topico: 'TI-09',
  skill: SKILL,
  titulo: 'Criptografia, hash e assinatura digital',
  subtitulo: 'Qual chave usar para guardar segredo e qual usar para provar autoria',
  duracaoMin: 18,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'chaves',
  desafioTitulo: 'O hash não bateu: e agora?',
  objetivo: 'Diferenciar criptografia simétrica e assimétrica, escolher a chave certa para sigilo ou para assinatura e explicar para que servem o hash e o certificado digital.',
  preRequisitos: [
    { titulo: 'Os três objetivos da segurança mais cobrados', texto: 'Confidencialidade: só quem deve consegue ler. Integridade: a informação não foi alterada. Autenticidade: dá para comprovar quem gerou a informação. Cada técnica desta aula atende a um ou mais desses objetivos.' },
  ],
  situacao: 'Um servidor recebe por e-mail um “ofício” em PDF dizendo que veio da Secretaria da Fazenda. Como ter certeza de que foi mesmo a Secretaria que mandou, e de que ninguém mexeu no texto no caminho? Pense nisso: no fim da aula, você vai saber dizer qual tecnologia resolve.',
  camadas: {
    zero: [
      '**Criptografia** é transformar um texto legível (**texto claro**) em algo ilegível (**texto cifrado**) usando uma **chave**, que funciona como uma senha. Com a chave certa, dá para voltar ao texto claro.',
      'Existem dois tipos. Na **simétrica**, a mesma chave fecha e abre, como uma chave de casa copiada para quem mora junto. Na **assimétrica**, cada pessoa tem um **par de chaves**: uma **pública**, que pode ser divulgada, e uma **privada**, que só o dono conhece.',
      'Regra de ouro da assimétrica: **o que uma chave do par fecha, só a outra chave do mesmo par abre**. Toda a lógica de sigilo e de assinatura sai daí.',
    ],
    melhor: [
      '**Simétrica** (chave secreta ou única): uma só chave cifra e decifra. É mais rápida e indicada para grandes volumes de dados. O problema é combinar a chave por um **canal seguro** e gerenciar muitas chaves. Exemplos: AES, 3DES, Blowfish, RC4, IDEA (Cartilha CERT.br).',
      '**Assimétrica** (chave pública): duas chaves distintas. É mais lenta, mas dispensa canal seguro para trocar chaves. Exemplos: RSA, DSA, ECC, Diffie-Hellman.',
      '**Uso combinado:** na prática, a simétrica cifra os dados e a assimétrica transporta a chave simétrica (chave de sessão). É assim em SSL (navegadores), PGP e S/MIME (e-mails).',
      '**Hash** (função de resumo): transforma qualquer informação num resultado de tamanho fixo. Não dá para voltar ao original, e qualquer mudança gera outro hash. Serve para verificar **integridade**.',
      '**Assinatura digital:** o autor codifica o **hash** do documento com a **sua chave privada**. Quem recebe confere com a **chave pública** do autor. Isso prova **autenticidade** e **integridade**, mas não esconde o conteúdo.',
    ],
    prova: [
      'Quadro para decorar entendendo: **sigilo** = cifrar com a chave **pública do destinatário**. **Assinatura** = assinar com a chave **privada do remetente**.',
      'Assinatura digital **não** garante confidencialidade. Se a questão pedir as duas coisas, é preciso assinar e também cifrar.',
      '**Certificado digital** associa uma chave pública a uma pessoa, empresa ou site. Ele é emitido por uma **Autoridade Certificadora (AC)**, que também publica a **Lista de Certificados Revogados (LCR)**. Sem ele, um impostor poderia divulgar uma chave pública falsa.',
      '**Atualização:** a Cartilha (2012) cita MD5 e SHA-1 como exemplos de hash. Em 2022, o NIST aposentou o SHA-1 e recomenda SHA-2 (como o SHA-256) ou SHA-3. A prova pode citar os nomes antigos, mas o certo hoje é não usá-los para segurança.',
    ],
  },
  explicacoesAlternativas: [
    'Pense num cadeado aberto que você distribui para todo mundo (a chave pública) e na única chave que abre esse cadeado, que fica no seu bolso (a chave privada). Qualquer um fecha uma caixa com o seu cadeado e manda para você; só você abre. Isso é sigilo.',
    'Agora o contrário: imagine um carimbo que só você tem (a chave privada) e um molde que qualquer pessoa pode usar para conferir se a marca veio do seu carimbo (a chave pública). Carimbar não esconde nada, mas prova que foi você. Isso é assinatura.',
    'O hash é como a impressão digital de um arquivo. Duas pessoas diferentes têm digitais diferentes; se o arquivo muda uma vírgula, a “digital” muda inteira. Pela digital, porém, não dá para reconstruir a pessoa.',
  ],
  exemplos: [
    '**Site com cadeado (HTTPS):** o navegador usa o certificado do site para confirmar que a chave pública é dele, combina uma chave de sessão com criptografia assimétrica e, a partir daí, cifra os dados com criptografia simétrica, que é mais rápida.',
    '**Nota fiscal eletrônica assinada:** o emissor assina com a chave privada do seu certificado digital. Quem recebe confere com a chave pública e sabe quem emitiu e que nada foi alterado.',
    '**Download com hash publicado:** o órgão divulga o SHA-256 do instalador. Você calcula o hash do arquivo baixado. Se os valores forem iguais, o arquivo chegou íntegro.',
    '**Cofre de arquivos no notebook:** a mesma pessoa cifra e decifra com a mesma senha. Como não precisa compartilhar a chave, a criptografia simétrica resolve sem problema.',
  ],
  analogia: {
    situacao: 'Cadeados abertos que você distribui e um carimbo pessoal que só você tem.',
    conceito: 'Chave pública e chave privada na criptografia assimétrica.',
    correspondencias: [
      ['Cadeado aberto distribuído a todos', 'Chave pública: qualquer um pode cifrar para o dono'],
      ['A única chave que abre o cadeado', 'Chave privada: só o dono decifra'],
      ['Carimbo que só o dono tem', 'Chave privada usada para assinar'],
      ['Molde público para conferir o carimbo', 'Chave pública usada para verificar a assinatura'],
      ['Cartório que reconhece de quem é o carimbo', 'Autoridade Certificadora, que emite o certificado digital'],
    ],
    limites: 'No mundo físico, cadeado e carimbo são objetos diferentes. Na criptografia, as mesmas duas chaves fazem os dois papéis, e a diferença está só em qual delas cifra. Além disso, a assinatura digital é feita sobre o hash do documento, algo que um carimbo de papel não tem. A segurança também depende do tamanho da chave e do algoritmo, que a comparação não mostra.',
  },
  definicao: {
    titulo: 'Definições técnicas (Cartilha CERT.br, cap. 9)',
    itens: [
      'Criptografia de chave simétrica: utiliza uma mesma chave tanto para codificar como para decodificar informações; usada principalmente para garantir a confidencialidade dos dados.',
      'Criptografia de chaves assimétricas: utiliza duas chaves distintas, uma pública, que pode ser livremente divulgada, e uma privada, que deve ser mantida em segredo por seu dono. O que é codificado com uma das chaves só a outra do par decodifica.',
      'Função de resumo (hash): método que, aplicado sobre uma informação de qualquer tamanho, gera um resultado único e de tamanho fixo; não permite obter a informação original.',
      'Assinatura digital: permite comprovar a autenticidade e a integridade de uma informação; baseia-se em que apenas o dono conhece a chave privada.',
      'Certificado digital: registro eletrônico que distingue uma entidade e associa a ela uma chave pública, emitido por uma Autoridade Certificadora (AC).',
    ],
  },
  exemploResolvido: {
    enunciado: 'Ana precisa enviar a Beto um contrato que seja SIGILOSO e que tenha AUTORIA COMPROVADA. Quais chaves ela usa, e em que ordem de ideia?',
    passos: [
      '**Dados.** Há dois objetivos: confidencialidade (só Beto lê) e autenticidade com integridade (prova de que foi Ana e de que nada mudou).',
      '**O que se quer.** Quais chaves usar para cada objetivo.',
      '**Regra e por que usar.** O que uma chave do par fecha, só a outra abre. Para sigilo, cifra-se com a chave que só o destinatário consegue “desfazer”. Para autoria, usa-se a chave que só o remetente tem.',
      '**Assinatura.** Ana calcula o hash do contrato e o codifica com a **chave privada de Ana**. Beto confere com a **chave pública de Ana**.',
      '**Sigilo.** Ana cifra o contrato com a **chave pública de Beto**. Só a chave privada de Beto abre. (Na prática, cifra-se com uma chave simétrica de sessão, e essa chave é cifrada com a chave pública de Beto.)',
      '**Conferência.** Se um intruso interceptar, não lê, porque não tem a privada de Beto. Se alterar algo, a assinatura não confere. Os dois objetivos foram atendidos.',
    ],
  },
  exercicioAcompanhado: 'aula-ti09-q1',
  exercicioIndependente: 'aula-ti09-q2',
  exercicioExtra: 'aula-ti09-q3',
  errosFrequentes: [
    ['Achar que assinatura digital deixa o documento secreto.', 'Ela prova autoria e integridade. Para sigilo, é preciso cifrar.'],
    ['Cifrar com a própria chave privada para mandar segredo.', 'Quem tem a sua chave pública (todos) leria. Para sigilo, use a chave pública do destinatário.'],
    ['Confundir hash com criptografia reversível.', 'O hash não se desfaz: não há chave para voltar ao original.'],
    ['Dizer que a simétrica é mais lenta.', 'É o contrário: a simétrica é mais rápida. A assimétrica é mais lenta, mas resolve a troca de chaves.'],
    ['Esquecer o papel do certificado digital.', 'É ele, emitido por uma AC, que liga a chave pública ao verdadeiro dono.'],
  ],
  explique: 'Com suas palavras: por que se assina com a chave PRIVADA e se cifra para sigilo com a chave PÚBLICA de quem recebe?',
  revisao: [
    ['Qual chave Ana usa para mandar um segredo a Beto?', 'A chave pública de Beto. Só a chave privada dele abre.'],
    ['Qual chave Ana usa para assinar?', 'A sua própria chave privada. A verificação é feita com a chave pública de Ana.'],
    ['Por que se usa criptografia simétrica e assimétrica juntas?', 'A simétrica é rápida para os dados; a assimétrica troca a chave simétrica com segurança, sem canal seguro prévio.'],
    ['Para que serve o hash?', 'Para verificar a integridade (qualquer mudança gera outro hash) e para apoiar a assinatura digital.'],
    ['De volta à situação inicial: o que comprova a origem e a integridade do ofício em PDF?', 'A assinatura digital da Secretaria, conferida com a chave pública presente no certificado digital emitido por uma Autoridade Certificadora.'],
  ],
  referencias: FONTES,
};
