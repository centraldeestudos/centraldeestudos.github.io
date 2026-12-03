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
