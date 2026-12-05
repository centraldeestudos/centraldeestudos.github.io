// Modo Pegadinha (v70): questões com armadilha clássica de banca. Cada entrada liga `pegadinha: true`
// na questão e guarda a explicação da armadilha, mostrada junto do comentário.
// Só entram questões em que a armadilha é real e o comentário já a explica. Conteúdo em revisão (sem validação humana).
export const PEGADINHAS = {
  'bd-pkfk-q1': 'Tratar toda “chave” como sinônimo de “valor único”. Só a chave primária e as candidatas exigem unicidade; a chave estrangeira pode repetir.',
  'bd-card-q3': 'Inverter os lados da cardinalidade. Em 1:N a chave estrangeira fica no lado N, e a opcionalidade está do lado de quem pode não ter par.',
  'aula-ti03-q1': 'Os verbos “monitorar” e “avaliar” parecem de governança, mas o domínio MEA do COBIT é de gestão. Governança é só o EDM (avaliar, dirigir e monitorar).',
  'aula-ti05-q2': 'Trocar os tempos dos eventos do Scrum. Numa sprint de um mês, a Planning vai até 8 h e a Review até 4 h; a banca costuma inverter as duas.',
  'aula-rlm01-q3': 'Confundir a inversa (¬p → ¬q) com a contrapositiva (¬q → ¬p). Só a contrapositiva é equivalente ao “se p, então q”.',
  'ma16p1-rlm-09': 'Achar que basta negar as duas partes. A contrapositiva também troca a ordem: “se A, então B” equivale a “se não B, então não A”.',
  'esp-rlm-04': 'Contar duas vezes os números que estão nas duas listas (os múltiplos de 6). É preciso tirar a interseção.',
  'sp10-port-07': 'O sujeito que vem depois do verbo engana a concordância. Ache o sujeito antes de conferir o número do verbo.',
  'sp10-rlm-09': 'Esquecer que ninguém é irmão de si mesmo: cada menino tem h − 1 irmãos, e cada menina tem m − 1 irmãs.',
  'ma16p1-adm-01': 'Achar que o juiz pode revogar o ato por conveniência e oportunidade. O Judiciário controla a legalidade; o mérito fica com a Administração.',
  'aula-igual01-q1': 'Misturar fundamentos (art. 1º, como a dignidade da pessoa humana e o pluralismo político) com objetivos (art. 3º, que começam com verbo: construir, garantir, erradicar, promover).',
};

// Liga a marca nas questões carregadas (a questão também pode trazer `pegadinha: true` direto nos dados).
export function marcarPegadinhas(questoes) {
  for (const q of questoes) {
    if (PEGADINHAS[q.id]) { q.pegadinha = true; q.armadilha = q.armadilha || PEGADINHAS[q.id]; }
  }
  return questoes;
}
