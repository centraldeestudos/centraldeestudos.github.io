// Aula completa — TI-10 Sistemas operacionais: permissões de arquivos no Linux (chmod, modos numérico e simbólico).
// Estado editorial: "em_revisao" = conferida pelo autor contra o manual; revisão humana PENDENTE.
// Cobre parte do tópico TI-10 (administração Linux). Windows Server, virtualização e Active Directory ficam para outra aula.

const CONSULTA = '2026-12-02';
const FONTES = [
  { titulo: 'GNU Coreutils Manual (9.12) — 27 File permissions', autor: 'Free Software Foundation (GNU Project)', url: 'https://www.gnu.org/software/coreutils/manual/html_node/Mode-Structure.html', publicacao: 'versão 9.12 do manual', consulta: CONSULTA, trechos: '27.1 Structure of File Mode Bits (r, w, x para arquivos e diretórios; dono, grupo e outros; setuid, setgid e sticky bit); 27.2 Symbolic Modes ([ugoa][-+=][rwxXst]); 27.3 Numeric Modes (tabela 4000/2000/1000, 400/200/100, 40/20/10, 4/2/1; exemplos 4751 = u=srwx,g=rx,o=x e 664 = ug=rw,o=r).' },
  { titulo: 'GNU Coreutils Manual (9.12) — What information is listed (ls)', autor: 'Free Software Foundation (GNU Project)', url: 'https://www.gnu.org/software/coreutils/manual/html_node/What-information-is-listed.html', publicacao: 'versão 9.12 do manual', consulta: CONSULTA, trechos: 'Caractere de tipo (- arquivo comum, d diretório, l link simbólico…) e leitura dos bits no ls -l (s/S para setuid e setgid, t/T para sticky bit).' },
];

const AUTORIA = {
  tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, conferido contra o manual em 02/12/2026',
  validacaoHumana: null, edital: 'saeb-001-2022-ti', topico: 'TI-10', versao: 1,
};
const SKILL = 'ti-permissoes-linux';
const base = { skill: SKILL, disciplina: 'TI', topico: 'TI-10', versao: 1, autoria: AUTORIA };

export const QUESTOES_TI10 = [
  {
    ...base, id: 'aula-ti10-q1',
    enunciado: 'Num servidor Linux, o administrador executa: chmod 754 relatorio.sh. Quais permissões o arquivo passa a ter?',
    pistas: [
      'Pista 1: cada dígito é uma categoria, na ordem: dono, grupo, outros.',
      'Pista 2: leitura vale 4, escrita vale 2 e execução vale 1. Some as permissões de cada categoria.',
      'Pista 3: 7 = 4+2+1 (rwx); 5 = 4+1 (r-x); 4 = só leitura (r--).',
    ],
    simples: 'r=4, w=2, x=1. Cada dígito soma as permissões de uma categoria: dono, grupo, outros.',
    alternativas: [
      { texto: 'Dono: leitura e execução; grupo: leitura, escrita e execução; outros: só leitura.', comentario: 'Incorreta. A ordem dos dígitos é dono, grupo e outros. O 7 é do dono, não do grupo.' },
      { texto: 'Dono: leitura, escrita e execução; grupo: leitura e execução; outros: só leitura.', correta: true, comentario: 'Correta. 7 = 400+200+100 (rwx para o dono), 5 = 40+10 (r-x para o grupo), 4 = 4 (r-- para os outros), conforme a tabela de modos numéricos do manual.' },
      { texto: 'Dono: leitura, escrita e execução; grupo: leitura e escrita; outros: só leitura.', comentario: 'Incorreta. 5 = 4 + 1, ou seja, leitura e execução (r-x). Leitura e escrita seriam 6.' },
      { texto: 'Dono: leitura, escrita e execução; grupo: leitura e execução; outros: escrita e execução.', comentario: 'Incorreta. 4 é só leitura. Escrita e execução (-wx) seriam 3.' },
      { texto: 'Todos com leitura, escrita e execução, pois 754 é maior que 700.', comentario: 'Incorreta. O modo numérico não é uma quantidade: cada dígito octal descreve uma categoria separadamente.' },
    ],
  },
  {
    ...base, id: 'aula-ti10-q2',
    enunciado: 'O comando ls -l mostra, para um arquivo, a sequência -rw-r-----. O modo numérico equivalente é',
    pistas: [
      'Pista 1: o primeiro caractere (“-”) é o tipo: arquivo comum. Ignore-o na conta.',
      'Pista 2: separe o resto em três trios: rw- | r-- | ---.',
      'Pista 3: rw- = 4+2 = 6; r-- = 4; --- = 0.',
    ],
    simples: 'Tire o tipo, separe em trios e some 4, 2 e 1 em cada um.',
    alternativas: [
      { texto: '764', comentario: 'Incorreta. 7 seria rwx, mas o dono tem rw- (sem execução), que vale 6.' },
      { texto: '644', comentario: 'Incorreta. 644 daria leitura também para os outros (r--). Aqui, os outros não têm nada (---).' },
      { texto: '460', comentario: 'Incorreta. A ordem é dono, grupo e outros: o dono tem 6 e o grupo tem 4.' },
      { texto: '640', correta: true, comentario: 'Correta. Dono rw- = 6, grupo r-- = 4, outros --- = 0. O “-” inicial indica arquivo comum (manual do ls).' },
      { texto: '0640, que é diferente de 640 porque começa com zero.', comentario: 'Incorreta. O manual diz que os modos numéricos são sempre interpretados em octal e não exigem o zero inicial: 0640 e 640 indicam o mesmo modo.' },
    ],
  },
  {
    ...base, id: 'aula-ti10-q3',
    enunciado: 'O diretório /tmp costuma ter o sticky bit (bit de exclusão restrita) ativado. O efeito desse bit em um diretório é',
    pistas: [
      'Pista 1: /tmp é um diretório em que todos podem escrever.',
      'Pista 2: o risco é um usuário apagar o arquivo de outro.',
      'Pista 3: o sticky bit restringe quem pode remover ou renomear os arquivos de dentro do diretório.',
    ],
    simples: 'Sticky bit em diretório: cada um só apaga ou renomeia o que é seu (ou se for dono do diretório).',
    alternativas: [
      { texto: 'impedir que usuários sem privilégio removam ou renomeiem arquivos de outros donos.', correta: true, comentario: 'Correta. É a definição do manual: o bit impede usuários sem privilégio de remover ou renomear arquivos do diretório, salvo se forem donos do arquivo ou do diretório. É comum em diretórios com escrita para todos, como o /tmp.' },
      { texto: 'fazer com que qualquer programa executado do diretório rode com a identidade do dono do arquivo.', comentario: 'Incorreta. Isso é o set-user-ID (setuid), aplicado na execução de programas.' },
      { texto: 'fazer com que os novos arquivos criados ali herdem o grupo dono do próprio diretório.', comentario: 'Incorreta. Esse é o efeito do set-group-ID (setgid) em diretórios, na maioria dos sistemas.' },
      { texto: 'tornar o diretório imutável, sem permitir nenhuma escrita.', comentario: 'Incorreta. A imutabilidade é um atributo específico do sistema de arquivos (por exemplo, definido com chattr no ext2), não o sticky bit.' },
      { texto: 'esconder o conteúdo do diretório de quem não é dono.', comentario: 'Incorreta. Listar o conteúdo depende da permissão de leitura (r) do diretório, não do sticky bit.' },
    ],
  },
];

// ---------- Calculadora de permissões ----------
// bits: { suid, sgid, sticky, ur, uw, ux, gr, gw, gx, or, ow, ox }
export function octal(b) {
  const esp = (b.suid ? 4 : 0) + (b.sgid ? 2 : 0) + (b.sticky ? 1 : 0);
  const d = (r, w, x) => (r ? 4 : 0) + (w ? 2 : 0) + (x ? 1 : 0);
  const tres = `${d(b.ur, b.uw, b.ux)}${d(b.gr, b.gw, b.gx)}${d(b.or, b.ow, b.ox)}`;
  return esp ? `${esp}${tres}` : tres;
}
export function deOctal(str) {
  const s = String(str).trim();
  if (!/^[0-7]{1,4}$/.test(s)) return null;
  const p = s.padStart(4, '0').split('').map(Number);
  const bit = (n, v) => (n & v) !== 0;
  return { suid: bit(p[0], 4), sgid: bit(p[0], 2), sticky: bit(p[0], 1), ur: bit(p[1], 4), uw: bit(p[1], 2), ux: bit(p[1], 1), gr: bit(p[2], 4), gw: bit(p[2], 2), gx: bit(p[2], 1), or: bit(p[3], 4), ow: bit(p[3], 2), ox: bit(p[3], 1) };
}
// Saída do ls -l, conforme o manual (s/S, t/T no terceiro caractere de cada trio).
export function lsString(b, tipo = '-') {
  const terc = (x, esp, letra) => (esp ? (x ? letra : letra.toUpperCase()) : x ? 'x' : '-');
  return tipo + (b.ur ? 'r' : '-') + (b.uw ? 'w' : '-') + terc(b.ux, b.suid, 's') + (b.gr ? 'r' : '-') + (b.gw ? 'w' : '-') + terc(b.gx, b.sgid, 's') + (b.or ? 'r' : '-') + (b.ow ? 'w' : '-') + terc(b.ox, b.sticky, 't');
}
export function simbolico(b) {
  const p = (r, w, x, e) => `${e || ''}${r ? 'r' : ''}${w ? 'w' : ''}${x ? 'x' : ''}`;
  return `u=${p(b.ur, b.uw, b.ux, b.suid ? 's' : '')},g=${p(b.gr, b.gw, b.gx, b.sgid ? 's' : '')},o=${p(b.or, b.ow, b.ox, b.sticky ? 't' : '')}`;
}
export const DESAFIOS_PERM = [
  { alvo: '644', texto: 'Arquivo de texto: dono lê e escreve; grupo e outros só leem.' },
  { alvo: '755', texto: 'Script: todos leem e executam; só o dono altera.' },
  { alvo: '600', texto: 'Chave privada: só o dono lê e escreve; ninguém mais acessa.' },
  { alvo: '1777', texto: 'Diretório compartilhado como o /tmp: todos fazem tudo, mas cada um só apaga o que é seu.' },
];

export const AULA_TI10 = {
  id: 'ti-10-permissoes',
  disciplina: 'TI',
  topico: 'TI-10',
  skill: SKILL,
  titulo: 'Linux: permissões de arquivos e o comando chmod',
  subtitulo: 'Lendo rwxr-x--- e 750 como quem administra um servidor',
  duracaoMin: 16,
  estado: 'em_revisao',
  autoria: AUTORIA,
  visual: 'permissoes',
  desafioTitulo: 'Bits especiais: o caso do /tmp',
  objetivo: 'Interpretar e montar permissões de arquivos e diretórios no Linux nos formatos do ls -l, numérico (octal) e simbólico, incluindo setuid, setgid e sticky bit.',
  preRequisitos: [
    { titulo: 'Usuário, grupo e arquivo', texto: 'Num servidor Linux, cada pessoa ou serviço entra com um usuário, e usuários podem pertencer a grupos (por exemplo, “fiscalizacao”). Todo arquivo tem um dono e um grupo. As permissões dizem o que o dono, o grupo e os demais podem fazer com ele.' },
  ],
  situacao: 'Um servidor guarda o arquivo de senhas do sistema de arrecadação. Um estagiário rodou chmod 777 nele “para resolver um erro”. O que isso significa, por que é perigoso e qual permissão deveria estar lá? Ao fim da aula, você vai ler e escrever essas permissões sem decorar tabela.',
  camadas: {
    zero: [
      'Há três permissões: **r** (ler), **w** (escrever, alterar) e **x** (executar). Em **diretórios**, r é listar o conteúdo, w é criar e remover arquivos dentro, e x é acessar os arquivos de dentro.',
      'Há três categorias de pessoas: o **dono** (u, de *user*), o **grupo** (g) e os **outros** (o). Cada categoria recebe o seu trio de permissões: rwx, r-x, r-- e assim por diante.',
      'O **ls -l** mostra tudo junto, por exemplo **-rwxr-x---**: o primeiro caractere é o tipo (- arquivo comum, d diretório, l link simbólico) e depois vêm três trios, de dono, grupo e outros.',
    ],
    melhor: [
      '**Modo numérico (octal):** r = 4, w = 2, x = 1. Cada categoria vira um dígito, a soma do seu trio: rwx = 7, rw- = 6, r-x = 5, r-- = 4, --- = 0. Assim, **750** = dono rwx, grupo r-x, outros ---.',
      '**Modo simbólico:** [quem][operador][permissões]. Quem: u, g, o ou a (todos). Operador: + (acrescenta), - (retira) ou = (define exatamente). Exemplos: `chmod u+x script.sh`; `chmod go-w arquivo`; `chmod ug=rw,o=r arquivo` (o mesmo que 664).',
      '**Bits especiais** (um quarto dígito, à esquerda): **setuid = 4000** (na execução, o processo assume a identidade do dono do arquivo); **setgid = 2000** (na execução, assume o grupo do arquivo; em diretórios, os novos arquivos herdam o grupo do diretório, na maioria dos sistemas); **sticky bit = 1000** (em diretórios, só o dono do arquivo ou do diretório pode remover ou renomear; comum no /tmp).',
      '**No ls -l, os bits especiais aparecem na posição do x:** s (setuid ou setgid com x), S (sem x), t (sticky com x dos outros), T (sticky sem x). Exemplo do manual: 4751 = u=srwx,g=rx,o=x, que o ls mostra como -rwsr-x--x.',
    ],
    prova: [
      '**Conta rápida:** separe em trios e some 4-2-1. Ida e volta: -rw-r----- ↔ 640; -rwxr-xr-x ↔ 755.',
      '**Zero à esquerda:** os modos numéricos são sempre octais; 0755 e 755 são o mesmo modo.',
      '**chmod 777** dá tudo a todos: leitura, escrita e execução para qualquer usuário. Em arquivo sensível, é falha grave de segurança.',
      '**Limite:** mesmo com permissão, a operação pode falhar se o sistema de arquivos estiver montado só para leitura ou se houver um atributo como o imutável (chattr). Este conteúdo cobre a parte de permissões; os demais itens do TI-10 (Windows Server, virtualização, Active Directory) terão aula própria.',
    ],
  },
  explicacoesAlternativas: [
    'Pense num prédio. A chave da sala (x) deixa entrar; o vidro da porta (r) deixa ver o que tem dentro; e a autorização de obra (w) deixa mudar as coisas de lugar. O síndico (dono), os moradores do andar (grupo) e os visitantes (outros) recebem combinações diferentes dessas três coisas.',
    'Leia o número como três notas de 0 a 7, uma para o dono, uma para o grupo e uma para os outros. A nota é a soma de “ler vale 4, escrever vale 2, executar vale 1”.',
    'Para os bits especiais, lembre: setuid “veste a roupa do dono” ao executar; setgid “veste a roupa do grupo”; sticky bit é a regra da “geladeira do escritório”: todos podem pôr coisas, mas cada um só tira o que é seu.',
  ],
  exemplos: [
    '**644** (-rw-r--r--): arquivo de configuração comum.',
    '**755** (-rwxr-xr-x): script ou programa que todos podem executar.',
    '**600** (-rw-------): chave privada SSH ou arquivo de senhas.',
    '**1777** (drwxrwxrwt): diretório compartilhado como o /tmp, com sticky bit.',
  ],
  analogia: {
    situacao: 'Um prédio com salas, chaves e autorizações.',
    conceito: 'Permissões r, w e x para dono, grupo e outros.',
    correspondencias: [
      ['Vidro da porta: ver o que há dentro', 'r: ler (no diretório, listar)'],
      ['Autorização de obra: mudar as coisas', 'w: escrever (no diretório, criar e remover)'],
      ['Chave da porta: entrar ou usar', 'x: executar (no diretório, acessar)'],
      ['Síndico, moradores do andar, visitantes', 'Dono, grupo, outros'],
      ['Geladeira do escritório: cada um tira o que é seu', 'Sticky bit em diretório'],
    ],
    limites: 'No prédio, ter a chave sem enxergar pela porta é estranho; no Linux, é possível ter x sem r num diretório (acessa um arquivo pelo nome, mas não lista). E listas de controle de acesso (ACL) podem refinar permissões além dos três trios.',
  },
  definicao: {
    titulo: 'Definições técnicas (GNU Coreutils)',
    itens: [
      'Permissões: read (no diretório, listar o conteúdo); write (no diretório, criar e remover arquivos); execute (no diretório, acessar arquivos).',
      'Categorias: dono do arquivo; outros usuários do grupo do arquivo; todos os demais.',
      'Modo numérico: cada categoria usa três bits (leitura, escrita e execução) representados por um dígito octal; os bits especiais formam outro dígito: 4000 setuid, 2000 setgid, 1000 sticky.',
      'Modo simbólico: [ugoa...][-+=]perms..., em que perms são letras de rwxXst ou uma única letra de ugo.',
      'Sticky bit (restricted deletion flag): impede usuários sem privilégio de remover ou renomear um arquivo num diretório, a menos que sejam donos do arquivo ou do diretório.',
    ],
  },
  exemploResolvido: {
    enunciado: 'Situação inicial: o arquivo de senhas está com 777. Qual permissão deveria ter, se só o dono (o serviço do sistema) precisa ler e alterar? Escreva no modo numérico e no simbólico.',
    passos: [
      '**Dados.** Hoje: 777 = rwx para dono, grupo e outros. Necessidade: só o dono lê e escreve; ninguém executa; grupo e outros, nada.',
      '**O que se quer.** O modo correto nos dois formatos.',
      '**Regra e por que usar.** r = 4, w = 2, x = 1; um dígito por categoria (dono, grupo, outros).',
      '**Dono:** rw- = 4 + 2 = **6**. **Grupo:** --- = **0**. **Outros:** --- = **0**. Numérico: **600**.',
      '**Simbólico:** `chmod u=rw,go= arquivo` (o “=” vazio retira tudo de grupo e outros). No ls -l: **-rw-------**.',
      '**Conferência.** 600 ↔ -rw-------: só o dono tem r e w; os outros dois trios estão vazios. O risco do 777 (qualquer um ler e alterar as senhas) foi eliminado.',
    ],
  },
  exercicioAcompanhado: 'aula-ti10-q1',
  exercicioIndependente: 'aula-ti10-q2',
  exercicioExtra: 'aula-ti10-q3',
  errosFrequentes: [
    ['Trocar a ordem das categorias.', 'Sempre dono, grupo, outros (u, g, o).'],
    ['Contar o primeiro caractere do ls -l como permissão.', 'Ele é o tipo do arquivo (-, d, l...).'],
    ['Somar errado o trio.', 'r=4, w=2, x=1: r-x = 5, rw- = 6.'],
    ['Confundir setuid, setgid e sticky.', 'setuid: identidade do dono na execução; setgid: grupo; sticky: só o dono apaga no diretório.'],
    ['Achar que 0755 é diferente de 755.', 'Modos numéricos são sempre octais; o zero à esquerda não muda nada.'],
  ],
  explique: 'Com suas palavras: por que chmod 777 num arquivo de senhas é perigoso, e qual permissão você usaria no lugar?',
  revisao: [
    ['Quanto valem r, w e x no modo numérico?', '4, 2 e 1.'],
    ['O que significa 750?', 'Dono rwx, grupo r-x, outros sem permissão.'],
    ['Como o ls -l mostra 640?', '-rw-r-----.'],
    ['Para que serve o sticky bit em diretório?', 'Só o dono do arquivo (ou do diretório) pode remover ou renomear o arquivo.'],
    ['De volta à situação inicial: qual permissão o arquivo de senhas deveria ter?', '600 (-rw-------): só o dono lê e escreve.'],
  ],
  referencias: FONTES,
};
