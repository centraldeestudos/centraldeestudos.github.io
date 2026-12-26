// Vídeos curtos das aulas (YouTube, de preferência “não listado”).
// Para ligar um vídeo, acrescente uma linha com o id da aula e o código do vídeo
// (os 11 caracteres depois de “v=” no link do YouTube). Exemplo:
//   'rlm-02-conjuntos': { youtube: 'dQw4w9WgXcQ', titulo: 'Conjuntos em 3 minutos', duracao: '3 min' },
// Sem linha, a aula não mostra nada de vídeo. O vídeo só carrega quando o aluno toca em “Assistir”,
// pelo domínio de privacidade reforçada do YouTube (youtube-nocookie.com).
export const VIDEOS = {
};

export const ID_YOUTUBE = /^[A-Za-z0-9_-]{11}$/;
export function videoDaAula(id) { const v = VIDEOS[id]; return v && ID_YOUTUBE.test(v.youtube) ? v : null; }

// Videoaulas interativas, desenhadas pelo app (motor em logic/videoaula.js).
// No molde (logic/cena-kit.js), o arquivo do lote guarda as cenas, e linha/<id>.js, os tempos da voz.
export const doLote = (lote, id) => async () => {
  const [{ ATOS }, { linha }, { criarCena }] = await Promise.all([import(`../videoaulas/${lote}.js`), import(`../videoaulas/linha/${id}.js`), import('../logic/cena-kit.js')]);
  return { CENA: criarCena({ aula: id, linha, ...ATOS[id] }) };
};
const lote = (nome, ids) => Object.fromEntries(ids.map((id) => [id, doLote(nome, id)]));
// No ar: uma linha por lote de aulas prontas.
const CENAS = {
  'cont-04-contas': () => import('../videoaulas/cont-04-contas.js'),
  ...lote('cont', ['cont-01-fundamentos', 'cont-02-patrimonio', 'cont-03-fatos', 'cont-05-escrituracao', 'cont-06-operacoes', 'cont-07-balancete', 'cont-08-balanco', 'cont-09-dre', 'cont-10-normas']),
  ...lote('ti', ['ti-01-projetos', 'ti-02-bpmn', 'ti-03-cobit', 'ti-04-testes', 'ti-05-scrum', 'ti-07-logica', 'ti-08-soa', 'ti-09-criptografia', 'ti-10-permissoes', 'ti-11-tcpip', 'ti-12-olap']),
  ...lote('trib', ['trib-01-tributo', 'trib-02-fontes', 'trib-03-legislacao', 'trib-04-obrigacao', 'trib-05-anterioridade', 'trib-06-uniao', 'trib-07-estados', 'trib-08-municipios', 'trib-09-receitas']),
  ...lote('const', ['const-01-direitos', 'const-02-remedios', 'const-03-politicos', 'const-04-estado', 'const-05-adm-publica', 'const-06-executivo', 'const-07-seguranca', 'const-08-ordem-social']),
  ...lote('adm', ['adm-01-fundamentos', 'adm-02-organizacao', 'adm-03-agentes', 'adm-04-regime', 'adm-05-poderes', 'adm-06-ato', 'adm-07-servicos', 'adm-08-controle', 'adm-09-institutos']),
  ...lote('est', ['est-01-dados', 'est-02-frequencias', 'est-03-posicao', 'est-04-dispersao', 'est-05-exploracao', 'est-06-distribuicoes', 'est-07-inferencia', 'est-08-regressao', 'est-09-series']),
  ...lote('gest', ['gest-01-estrutura', 'gest-02-comportamento', 'gest-03-equipes', 'gest-04-6es', 'gest-05-qualidade', 'gest-06-licitacoes', 'gest-07-licitacoes-ba', 'gest-08-ti-bahia']),
  ...lote('igual', ['igual-01-cf', 'igual-02-ba', 'igual-03-estatuto', 'igual-04-crimes', 'igual-05-convencao-racial', 'igual-06-cedaw', 'igual-07-maria-da-penha', 'igual-08-penais', 'igual-09-sepromi', 'igual-10-seppir']),
  ...lote('ltba', ['ltba-01-coteb', 'ltba-02-icms-incidencia', 'ltba-03-icms-sujeicao', 'ltba-04-icms-calculo', 'ltba-05-itd-ipva', 'ltba-06-rpaf']),
  ...lote('port', ['port-01-texto', 'port-02-semantica', 'port-03-morfologia', 'port-04-sintaxe', 'port-05-crase', 'port-06-reescrita']),
  ...lote('rlm', ['rlm-01-condicional', 'rlm-02-conjuntos', 'rlm-03-numeros', 'rlm-04-proporcoes', 'rlm-05-deducoes', 'rlm-06-sequencias', 'rlm-07-dados', 'rlm-08-contagem', 'rlm-09-geometria', 'rlm-10-estatistica']),
};
// Prontos, mas fora da aula até o dono aprovar. Para publicar, passe o lote para CENAS.
export const EM_PREPARO = {};
export const AULAS_COM_CENA = Object.keys(CENAS);
export const cenaDaAula = (id) => CENAS[id] || null;
