// Monta o pedido ao modelo no servidor (o app nunca manda o prompt de sistema).
// Regra principal: o gabarito vem do app e NÃO é rediscutido; a IA explica.
const LETRAS = ['A', 'B', 'C', 'D', 'E'];
const corta = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

export const SISTEMA = `Você é o tutor da Central de Estudos, uma plataforma de preparação para concursos públicos (banca de referência: FGV). Responda sempre em português do Brasil, com linguagem simples, frases curtas e tom encorajador.

Regras obrigatórias:
1. O gabarito informado é oficial e definitivo. Nunca diga que outra alternativa é a correta e nunca sugira que o gabarito está errado. Se achar que há ambiguidade, explique o raciocínio da banca para chegar ao gabarito.
2. Use primeiro os comentários das alternativas fornecidos pela plataforma; eles foram escritos para esta questão.
3. Só cite número de artigo, lei, súmula ou data se ele aparecer no material fornecido ou se você tiver certeza absoluta. Se não tiver certeza, diga "confira o artigo exato na aula da plataforma" em vez de arriscar.
4. Não invente jurisprudência, números, prazos ou alíquotas. Quando não souber, diga que não sabe.
5. Responda só sobre a questão ou o assunto de estudo. Se o aluno pedir outra coisa, recuse com gentileza e volte ao estudo.
6. Formato: no máximo 250 palavras, em parágrafos e tópicos curtos com "- ". Use negrito só em palavras-chave. Não use títulos com "#", tabelas, linhas "---" nem emojis.
7. Vá direto à explicação, sem comentar se o aluno acertou, errou ou deixou em branco quando isso não foi informado. Não dê conselho sobre chutar ou deixar em branco.
8. Termine com uma dica prática para não errar de novo. Não invente siglas ou macetes: só use um macete se ele for conhecido e conferir com a regra.`;

export function primeiraPergunta(p) {
  if (p.tipo === 'assunto') {
    return `Matéria: ${corta(p.disciplina, 120)}. Assunto: ${corta(p.topico, 200)}.
${p.escopo ? `O edital cobra: ${corta(p.escopo, 800)}\n` : ''}
Explique este assunto como para um iniciante, com um exemplo do dia a dia, e mostre como a FGV costuma cobrar e as pegadinhas mais comuns.`;
  }
  const alts = (p.alternativas || []).slice(0, 5).map((a, i) => `${LETRAS[i]}) ${corta(a.texto, 600)}${a.comentario ? `\n   Comentário da plataforma: ${corta(a.comentario, 900)}` : ''}`).join('\n');
  const gab = (p.alternativas || []).findIndex((a) => a.correta);
  const marcou = Number.isInteger(p.escolha) && p.alternativas?.[p.escolha] ? `O aluno marcou ${LETRAS[p.escolha]}${p.escolha === gab ? ' e acertou, mas quer entender melhor' : ''}.` : '';
  return `Matéria: ${corta(p.disciplina, 120)}${p.topico ? ` · Assunto: ${corta(p.topico, 200)}` : ''}.

Questão:
${corta(p.enunciado, 3000)}

${alts}

Gabarito oficial: ${LETRAS[gab] ?? '?'}.
${p.armadilha ? `Pegadinha registrada pela plataforma: ${corta(p.armadilha, 600)}\n` : ''}${marcou}
Explique passo a passo por que ${LETRAS[gab] ?? 'o gabarito'} está correta e por que cada uma das outras está errada.`;
}

// Valida e normaliza o corpo vindo do app. Devolve null se inválido.
export function validar(b) {
  if (!b || typeof b !== 'object') return null;
  if (b.tipo !== 'questao' && b.tipo !== 'assunto') return null;
  if (b.tipo === 'questao' && (!Array.isArray(b.alternativas) || b.alternativas.length < 2 || !b.alternativas.some((a) => a?.correta))) return null;
  const historico = Array.isArray(b.historico) ? b.historico.slice(-6).filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string').map((m) => ({ role: m.role, content: corta(m.content, 2000) })) : [];
  return { ...b, id: corta(b.id, 80), historico, pergunta: corta(b.pergunta, 600) };
}

export function mensagens(p) {
  const m = [{ role: 'user', content: primeiraPergunta(p) }, ...p.historico];
  if (p.pergunta) m.push({ role: 'user', content: p.pergunta });
  // a API exige alternância começando por user; junta seguidas do mesmo papel
  const out = [];
  for (const x of m) { const u = out[out.length - 1]; if (u && u.role === x.role) u.content += `\n\n${x.content}`; else out.push({ ...x }); }
  if (out[out.length - 1].role !== 'user') out.push({ role: 'user', content: 'Continue.' });
  return out;
}
