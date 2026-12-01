import { EDITAL, DISCIPLINAS, disciplina, topico } from './data/edital-2022.js';
import { LICOES, QUESTOES, DISCURSIVAS, licao, questao as questaoLicao, questoesDaSkill, discursiva, etapasDa } from './data/licoes-bd.js';
import { QUESTOES_ESPELHO, LOTES_EXTRA } from './data/espelho/index.js';
import { PROVAS } from './data/provas.js';
import { COMERCIAL } from './data/planos.js';
import { localDate, addDays, diffDays, fmtDate, relativeLabel } from './logic/dates.js';
import { FASES, faseDoDia, projetar, janelaDoCiclo } from './logic/cycle.js';
import { INTERVALOS, vencidos, adiar } from './logic/srs.js';
import { pontuar, maxObjetiva, totalQuestoes } from './logic/scoring.js';
import { createStore, localStorageBackend } from './logic/store.js';
import * as st from './logic/state.js';
import { recomendar } from './logic/recommend.js';

// ---------- infraestrutura ----------
const store = createStore(localStorageBackend());
let P = null; // API do perfil atual
let S = null; // estado do perfil atual
let ctl = {}; // handlers da tela atual
let sessao = null; // { inicio, tipo }
let licaoAberta = null; // lição aberta nesta navegação (conta visita uma vez)
const simulada = new URLSearchParams(location.search).get('hoje');
const hoje = () => (simulada && /^\d{4}-\d{2}-\d{2}$/.test(simulada) ? simulada : localDate());
const $main = document.getElementById('main');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const LETRAS = 'ABCDE';
const ESPELHO_ID = new Map([...QUESTOES_ESPELHO, ...LOTES_EXTRA].map((q) => [q.id, q]));
function questao(id) { return questaoLicao(id) || ESPELHO_ID.get(id); }
function todasQuestoes() { return [...QUESTOES, ...QUESTOES_ESPELHO, ...LOTES_EXTRA]; }
function rotuloProva(id) { const pp = PROVAS.find((x) => x.id === id); return pp ? (pp.rotulo || `${pp.orgao} ${pp.ano}`) : ''; }

function carregar() {
  const id = store.atual();
  if (id && store.perfis().some((p) => p.id === id)) { P = store.perfil(id); S = st.migrar(P.get('estado')); }
  else { P = null; S = null; }
}
function salvar(msg) {
  try { P.set('estado', S); if (msg) toast(msg); return true; }
  catch (e) { toast('Não foi possível salvar neste aparelho. Exporte um backup em Ajustes.'); console.error(e); return false; }
}
let toastT;
function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200); }

function aplicarAjustes() {
  const a = S?.ajustes || { fonte: 18, tema: 'sistema', movimento: 'sistema' };
  document.documentElement.style.setProperty('--fs', `${a.fonte}px`);
  document.documentElement.dataset.tema = a.tema;
  document.documentElement.dataset.movimento = a.movimento;
}

const ICON = {
  hoje: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  trilha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8"/></svg>',
  revisoes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
  simulados: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  caderno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 4v16"/></svg>',
  ajustes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
};

// ---------- sessões de estudo (tempo real medido) ----------
const ROTAS_SESSAO = { licao: 'licao', revisao: 'revisao', 'simulados/mini': 'mini', 'simulados/espelho': 'espelho', 'simulados/discursiva': 'discursiva', 'questoes/praticar': 'banco' };
function tipoSessao(partes) {
  const chave2 = partes.slice(0, 2).join('/');
  return ROTAS_SESSAO[chave2] || ROTAS_SESSAO[partes[0]] || null;
}
function encerrarSessao() {
  if (!sessao || !S) return;
  const r = st.registrarSessao(S, { inicio: sessao.inicio, fim: Date.now(), tipo: sessao.tipo, data: hoje() });
  sessao = null;
  if (r) salvar();
}
window.addEventListener('pagehide', encerrarSessao);

// ---------- roteamento ----------
function rota() {
  const raw = location.hash.replace(/^#\/?/, '') || 'hoje';
  const [path, qs] = raw.split('?');
  return { partes: path.split('/').filter(Boolean), query: new URLSearchParams(qs || '') };
}

function render() {
  window.speechSynthesis?.cancel();
  carregar();
  aplicarAjustes();
  const { partes, query } = rota();
  const tipo = P ? tipoSessao(partes) : null;
  if (sessao && sessao.tipo !== tipo) encerrarSessao();
  if (tipo && !sessao) sessao = { inicio: Date.now(), tipo };

  ctl = {};
  let html;
  try {
    if (partes[0] !== 'licao') licaoAberta = null;
    if (partes[0] !== 'revisao') filaRevisao = null;
    if (partes[1] !== 'praticar') filaBanco = null;
    html = partes[0] === 'opiniao' ? viewOpiniao() : P ? rotear(partes, query) : viewPerfis(true);
  } catch (e) {
    console.error(e);
    html = `<h1 tabindex="-1">Algo deu errado</h1><p>Esta tela não pôde ser exibida. Seu progresso salvo não foi alterado.</p><p class="small muted">${esc(e.message)}</p><a class="btn" href="#/hoje">Voltar para Hoje</a>`;
  }
  const foco = Boolean(tipo);
  document.querySelector('.app').classList.toggle('foco', foco);
  renderChrome(partes[0]);
  $main.innerHTML = (simulada ? `<p class="aviso">Data simulada para teste: ${fmtDate(hoje())}. Remova “?hoje=” do endereço para usar a data real.</p>` : '') + html;
  const alvo = focarApos && document.getElementById(focarApos);
  focarApos = null;
  if (alvo) {
    alvo.setAttribute('tabindex', '-1'); alvo.focus({ preventScroll: true });
    alvo.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches || S?.ajustes.movimento === 'reduzido' ? 'auto' : 'smooth' });
  } else {
    const h1 = $main.querySelector('h1');
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
  }
  ctl.depois?.();
}

function rotear(p, q) {
  switch (p[0]) {
    case 'hoje': return viewHoje();
    case 'trilha': return p[1] ? viewDisciplina(p[1]) : viewTrilha();
    case 'licao': return viewLicao(p[1]);
    case 'revisoes': return viewRevisoes();
    case 'revisao': return viewSessaoRevisao(q.get('reduzida') === '1');
    case 'simulados':
      if (p[1] === 'mini') return q.get('resultado') ? viewResultadoSimulado(q.get('resultado')) : viewSimulado('mini');
      if (p[1] === 'espelho') return viewSimulado('espelho');
      if (p[1] === 'resultado') return viewResultadoSimulado(p[2]);
      if (p[1] === 'historico') return viewHistorico();
      if (p[1] === 'discursiva') return viewDiscursiva(p[2]);
      return viewSimulados();
    case 'caderno': return viewCaderno(q.get('aba') || 'notas');
    case 'questoes': return p[1] === 'praticar' ? viewPraticar(q.get('p') ? `prova:${q.get('p')}` : (q.get('d') || 'todas')) : viewQuestoes();
    case 'provas': return viewProvas();
    case 'ajustes': return viewAjustes();
    case 'perfis': return viewPerfis(false);
    case 'encerrado': return viewEncerrado();
    case 'sobre': return viewSobre();
    case 'capa': return viewCapa();
    default: return viewHoje();
  }
}

// ---------- eventos delegados ----------
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || !ctl[el.dataset.act]) return;
  e.preventDefault();
  ctl[el.dataset.act](el, e);
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('form[data-form]');
  if (!f || !ctl[f.dataset.form]) return;
  e.preventDefault();
  ctl[f.dataset.form](f, e);
});
document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-change]');
  if (el && ctl[el.dataset.change]) ctl[el.dataset.change](el, e);
});
document.addEventListener('input', (e) => {
  const el = e.target.closest('[data-input]');
  if (el && ctl[el.dataset.input]) ctl[el.dataset.input](el, e);
});
window.addEventListener('hashchange', render);

// ---------- componentes ----------
function statusTag(status) {
  const m = {
    disponivel: ['ok', 'Disponível · validação humana pendente'],
    validado: ['ok', 'Validado'],
    em_revisao: ['warn', 'Em revisão'],
    planejado: ['', 'Planejado'],
  };
  const [cls, txt] = m[status] || m.planejado;
  return `<span class="tag ${cls}">${txt}</span>`;
}

function autoriaNota(a) {
  return `<p class="small muted">Conteúdo autoral (${esc(a.autor)}). Revisão técnica: ${esc(a.revisaoTecnica)}. Validação humana: ${a.validacaoHumana ? esc(`${a.validacaoHumana.revisor}, ${a.validacaoHumana.data}`) : 'pendente'}. Tópico ${esc(a.topico)} · ${EDITAL.status === 'historico_2022' ? 'Edital 2022 (histórico)' : ''}.</p>`;
}

// Questão: estado "aberta" (formulário) ou "respondida" (comentários de todas as alternativas).
const inicioQuestao = {};
function questaoHTML(q, { chave, tentativa, rotuloBotao = 'Confirmar resposta', semFeedback = false, numero }) {
  if (!tentativa) {
    inicioQuestao[chave] = performance.now();
    return `<form data-form="responder" data-chave="${esc(chave)}" data-q="${esc(q.id)}" class="card">
      <p class="eyebrow" style="margin-bottom:.6rem">${numero ? `Questão ${numero} · ` : ''}${esc(q.topico)} · ${q.origem ? `espelho da Q${q.origem.questao} · ${esc(rotuloProva(q.origem.prova))}` : 'autoral'}</p>
      <fieldset><legend>${esc(q.enunciado)}</legend>
      ${q.alternativas.map((a, i) => `<label class="opt"><input type="radio" name="alt" value="${i}" required><span class="letra" aria-hidden="true">${LETRAS[i]}</span><span><span class="sr-only">${LETRAS[i]}) </span>${esc(a.texto)}</span></label>`).join('')}
      </fieldset>
      <fieldset><legend>Quão seguro você está?</legend><div class="chips">
      ${Object.entries(st.CONFIANCAS).map(([k, v]) => `<label class="opt"><input type="radio" name="conf" value="${k}" required><span>${v}</span></label>`).join('')}
      </div><p class="hint">Acerto por chute continua em revisão.</p></fieldset>
      <button class="btn primary block" type="submit">${rotuloBotao}</button>
    </form>`;
  }
  if (semFeedback) return '';
  return feedbackHTML(q, tentativa);
}

function feedbackHTML(q, t) {
  const gab = q.alternativas.findIndex((a) => a.correta);
  const fb = t.correta
    ? `<div class="fb ok" role="status"><span aria-hidden="true">✓</span><span>Correta. Você marcou ${LETRAS[t.escolha]}.</span></div>`
    : `<div class="fb bad" role="status"><span aria-hidden="true">✗</span><span>Incorreta. Você marcou ${LETRAS[t.escolha]}; o gabarito é ${LETRAS[gab]}.</span></div>`;
  const chute = t.correta && t.confianca !== 'certeza'
    ? `<p class="info-box">${t.confianca === 'chute' ? 'Acerto por chute: este conceito continua em revisão.' : 'Acerto com dúvida: a revisão repete o mesmo intervalo até você responder com segurança.'}</p>` : '';
  const causa = t.correta ? '' : `<fieldset class="card"><legend>O que causou o erro?</legend><div class="chips">
    ${Object.entries(st.CAUSAS).map(([k, v]) => `<label class="opt"><input type="radio" name="causa-${t.id}" value="${k}" data-change="causa" data-t="${t.id}" ${t.causa === k ? 'checked' : ''}><span>${v}</span></label>`).join('')}
    </div><p class="hint">A causa orienta a próxima ação e fica no seu caderno de erros.</p></fieldset>`;
  return `<section aria-label="Correção" id="correcao">
    <p class="small muted">${esc(q.enunciado)}</p>
    ${fb}${chute}
    ${q.simples ? `<div class="info-box"><strong>Jeito simples de entender:</strong> ${esc(q.simples)}</div>` : ''}
    <h3>Comentário de todas as alternativas</h3>
    <ol class="clean alts-review">${q.alternativas.map((a, i) => `<li class="${a.correta ? 'gab' : ''} ${i === t.escolha ? 'marcada' : ''}">
      <div class="split"><strong>${LETRAS[i]}) ${esc(a.texto)}</strong><span>${a.correta ? '<span class="tag ok">Gabarito</span>' : ''} ${i === t.escolha ? '<span class="tag info">Sua resposta</span>' : ''}</span></div>
      <p class="coment">${esc(a.comentario)}</p></li>`).join('')}</ol>
    ${causa}
  </section>`;
}

function ligarCausa(onChange) {
  ctl.causa = (el) => {
    st.classificarErro(S, el.dataset.t, el.value);
    salvar('Causa registrada no caderno de erros');
    onChange?.();
  };
}

function liberarContinuar() {
  document.querySelectorAll('[data-act=avancar],[data-act=proxima]').forEach((b) => { b.disabled = false; b.removeAttribute('aria-disabled'); });
  document.querySelectorAll('.hint-causa').forEach((h) => h.remove());
}

function lerResposta(form) {
  const fd = new FormData(form);
  const escolha = Number(fd.get('alt'));
  const confianca = fd.get('conf');
  const chave = form.dataset.chave;
  return { escolha, confianca, duracaoMs: Math.round(performance.now() - (inicioQuestao[chave] || performance.now())), chave, q: questao(form.dataset.q) };
}

// Leitura em voz alta (opcional). Todo áudio tem o texto na tela.
function ttsHTML() {
  if (!('speechSynthesis' in window)) return '';
  return `<div class="tts" aria-label="Leitura em voz alta"><button class="btn small" data-act="ouvir">▶ Ouvir</button><button class="btn small" data-act="pausarVoz">Pausar</button><button class="btn small" data-act="continuarVoz">Retomar</button><button class="btn small" data-act="pararVoz">Parar</button></div>`;
}
function ligarTTS(textoFn) {
  ctl.ouvir = () => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(textoFn()); u.lang = 'pt-BR'; u.rate = S.ajustes.vozVelocidade || 1; speechSynthesis.speak(u); };
  ctl.pausarVoz = () => speechSynthesis.pause();
  ctl.continuarVoz = () => speechSynthesis.resume();
  ctl.pararVoz = () => speechSynthesis.cancel();
}

// ---------- HOJE ----------
const ICON_FASE = {
  diurno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>',
  pre_noturno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  pos_noturno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12h18v6M3 18V8M7 12V9h6v3"/></svg>',
  folga: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 5v2M5.6 8.6l1.4 1.4M18.4 8.6 17 10"/></svg>',
  servico_extra: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2"/></svg>',
  livre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
};
const ICO = {
  relogio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  banco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
  alerta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 3 2 21h20zM12 10v5M12 18h.01"/></svg>',
  tabela: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/></svg>',
  fechar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  alvo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
  cerebro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 8v4l3 2"/></svg>',
  lapis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
  caderno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 4v16"/></svg>',
  trofeu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 3M17 6h3a3 3 0 0 1-3 3"/></svg>',
};

function saudacao() {
  const h = Number(new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Bahia', hour: 'numeric', hour12: false }).format(new Date()));
  return h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}
function dataLonga(iso) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Bahia', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(`${iso}T12:00:00-03:00`));
}
function anel(valor, max, rotulo) {
  const r = 36; const c = 2 * Math.PI * r; const p = max ? Math.min(1, valor / max) : 0;
  return `<svg class="ring" viewBox="0 0 86 86" role="img" aria-label="${esc(rotulo)}"><circle class="trilho" cx="43" cy="43" r="${r}" fill="none" stroke-width="10"/><circle class="valor" cx="43" cy="43" r="${r}" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - p)).toFixed(1)}" transform="rotate(-90 43 43)"/><text x="43" y="48" text-anchor="middle">${Math.round(p * 100)}%</text></svg>`;
}

const ILUSTRA = `<svg class="ilustra" viewBox="0 0 240 260" aria-hidden="true">
  <g transform="rotate(-10 120 130)">
    <rect x="30" y="40" width="190" height="170" rx="14" fill="rgba(255,255,255,.55)" stroke="rgba(11,42,48,.35)" stroke-width="2"/>
    <rect x="30" y="40" width="190" height="34" rx="14" fill="rgba(255,255,255,.75)"/>
    <rect x="30" y="74" width="62" height="136" fill="#e2131a" opacity=".9"/>
    ${[74, 108, 142, 176].map((y) => `<line x1="30" y1="${y}" x2="220" y2="${y}" stroke="rgba(11,42,48,.25)" stroke-width="2"/>`).join('')}
    <line x1="92" y1="40" x2="92" y2="210" stroke="rgba(11,42,48,.25)" stroke-width="2"/>
    <line x1="156" y1="40" x2="156" y2="210" stroke="rgba(11,42,48,.25)" stroke-width="2"/>
    ${[91, 125, 159, 193].map((y) => `<rect x="44" y="${y - 5}" width="34" height="9" rx="4" fill="#ffffff" opacity=".9"/><rect x="104" y="${y - 5}" width="40" height="9" rx="4" fill="rgba(11,42,48,.35)"/><rect x="168" y="${y - 5}" width="38" height="9" rx="4" fill="rgba(11,42,48,.25)"/>`).join('')}
  </g>
  <path d="M8 252 L232 228" stroke="#e2131a" stroke-width="6" stroke-dasharray="20 12" stroke-linecap="round"/>
</svg>`;

function renderChrome(atual) {
  const top = document.getElementById('topbar');
  const nav = document.getElementById('nav');
  const marca = `<span class="mark"><img src="icones/icone-192.png" alt="" width="48" height="48"></span><span class="brand-txt"><span class="brand-k">SEFAZ-BA · Agente de Tributos · TI</span><span class="brand-t">Central de Estudos</span></span>`;
  if (!P) { top.innerHTML = `<span class="brand">${marca}</span>`; nav.innerHTML = ''; return; }
  const nome = store.perfis().find((p) => p.id === P.id)?.nome || '';
  top.innerHTML = `<a class="brand" href="#/hoje" aria-label="Central de Estudos SEFAZ-BA, Agente de Tributos Estaduais, TI. Ir para Hoje">${marca}</a>
    <div class="acts"><a class="icon-btn" href="#/ajustes" aria-label="Ajustes" ${atual === 'ajustes' ? 'aria-current="page"' : ''}>${ICON.ajustes}</a>
    <a class="avatar" href="#/perfis" aria-label="Perfil: ${esc(nome)}. Trocar perfil">${esc((nome[0] || '?').toUpperCase())}</a></div>`;
  const due = vencidos(S.revisoes, hoje()).length;
  const itens = [['hoje', 'Hoje'], ['trilha', 'Trilha'], ['revisoes', 'Revisões'], ['simulados', 'Simulados'], ['caderno', 'Caderno']];
  nav.innerHTML = itens.map(([id, n]) => `<a href="#/${id}" ${atual === id ? 'aria-current="page"' : ''}>${ICON[id]}<span>${n}</span>${id === 'revisoes' && due ? `<span class="count"><span class="sr-only">, </span>${due}<span class="sr-only"> para hoje</span></span>` : ''}</a>`).join('');
}

function capaHTML({ comBotao = true } = {}) {
  const nLic = LICOES.length; const nQ = QUESTOES.length;
  return `<section class="capa" aria-labelledby="capa-t">
    ${ILUSTRA}
    <div class="k">SEFAZ-BA · Agente de Tributos Estaduais · TI</div>
    <h1 id="capa-t">Central de <span>Estudos TI</span></h1>
    <div class="tracos" aria-hidden="true"></div>
    <p>Do zero à prova: lições curtas, prática na hora, revisão espaçada e simulados com os pesos do edital.</p>
    <div class="chips-row">
      <span class="chip"><b>10</b>&nbsp;disciplinas</span><span class="chip"><b>${maxObjetiva(DISCIPLINAS)}</b>&nbsp;pontos na objetiva</span>
      <span class="chip"><b>${nQ}</b>&nbsp;questões comentadas</span><span class="chip">Revisão espaçada</span><span class="chip">Caderno de erros</span>
    </div>
    <div class="row" style="gap:.5rem">${comBotao ? '<a class="btn primary" href="#/hoje">Entrar na Central →</a>' : ''}<a class="btn" href="#/opiniao" style="background:transparent;color:#ffffff;border-color:rgba(255,255,255,.6)">Dar opinião</a></div>
    <div class="rodape">Matriz histórica · Edital 2022 · ${nLic} lições disponíveis</div>
    <div class="rodape" style="margin-top:.3rem;text-transform:none;letter-spacing:0;font-family:var(--body)">Projeto independente de estudos, sem vínculo com a SEFAZ-BA.</div>
  </section>
  <section class="card"><div class="kicker">Como usar, em 4 passos</div>
    <ol class="passos-uso">
      <li><strong>Abra Hoje.</strong> O primeiro cartão mostra o próximo passo e por que ele foi escolhido.</li>
      <li><strong>Estude uma lição curta.</strong> Você descobre a ideia na prática antes de ver o nome técnico.</li>
      <li><strong>Revise quando vencer.</strong> As revisões voltam em 1, 7 e 30 dias, a partir do dia em que você estudou.</li>
      <li><strong>Teste como na prova.</strong> Minissimulado ponderado e discursiva com critérios explícitos.</li>
    </ol>
    <p class="small muted" style="margin:.6rem 0 0">O progresso fica salvo neste aparelho. A capa volta pelo botão “Capa e guia” em Hoje.</p>
  </section>
  ${instalarHTML()}`;
}

function viewCapa() { return capaHTML(); }

// ---------- instalar como app (PWA) ----------
let pedidoInstalacao = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pedidoInstalacao = e; document.querySelectorAll('[data-act=instalar]').forEach((b) => { b.hidden = false; }); });
window.addEventListener('appinstalled', () => { pedidoInstalacao = null; toast('Central instalada. Abra pelo ícone no seu aparelho.'); });
function instalarHTML() {
  const instalado = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (instalado) return '';
  ctl.instalar = async () => { if (!pedidoInstalacao) return; pedidoInstalacao.prompt(); await pedidoInstalacao.userChoice; pedidoInstalacao = null; render(); };
  return `<section class="card" aria-labelledby="inst-t">
    <div class="row" style="gap:.9rem;align-items:center;flex-wrap:nowrap"><img src="icones/icone-192.png" alt="" width="64" height="64" style="border-radius:16px;flex:none">
      <div><div class="kicker" id="inst-t">Instalar como app</div><div class="small muted">Abra a Central pelo ícone, em tela cheia, como um aplicativo.</div></div></div>
    <button class="btn primary block" data-act="instalar" style="margin-top:.9rem" ${pedidoInstalacao ? '' : 'hidden'}>Instalar agora</button>
    <details style="margin-top:.4rem"><summary>Como instalar no seu aparelho</summary>
      <ul class="small" style="padding-left:1.1rem;margin:.2rem 0 0">
        <li><strong>iPhone ou iPad (Safari):</strong> toque em Compartilhar e depois em “Adicionar à Tela de Início”.</li>
        <li><strong>Android (Chrome):</strong> toque no menu ⋮ e em “Instalar app” ou “Adicionar à tela inicial”.</li>
        <li><strong>Mac (Safari):</strong> menu Arquivo → “Adicionar ao Dock”.</li>
        <li><strong>Computador (Chrome ou Edge):</strong> clique no ícone de instalar, no fim da barra de endereço.</li>
      </ul></details>
  </section>`;
}

function viewHoje() {
  const d = hoje();
  const fase = faseDoDia(d, S.escala);
  const rec = recomendar({ estado: S, licoes: LICOES, discursivas: DISCURSIVAS, hoje: d, fase });
  const ciclo = janelaDoCiclo(d, S.escala);
  const feitos = st.minutosEntre(S, ciclo.inicio, ciclo.fim);
  const due = vencidos(S.revisoes, d);
  const ultimaAtividade = [S.sessoes.at(-1)?.data, S.tentativas.at(-1)?.data].filter(Boolean).sort().at(-1);
  const ausencia = ultimaAtividade ? diffDays(ultimaAtividade, d) : 0;
  const prox = projetar(d, 5, S.escala);
  const novas = S.tentativas.filter((t) => t.nova);
  const pctNovas = novas.length ? Math.round((novas.filter((t) => t.correta).length / novas.length) * 100) : null;
  const conq = st.conquistas(S);
  const nome = store.perfis().find((p) => p.id === P.id)?.nome || '';
  const horas = (m) => (m >= 60 ? `${+(m / 60).toFixed(1)} h`.replace('.', ',') : m ? `${m} min` : '—');

  ctl.trocar = (el) => { const box = document.getElementById('alternativas'); box.hidden = !box.hidden; el.setAttribute('aria-expanded', String(!box.hidden)); };
  const p = rec.principal;
  const verbo = p ? ({ licao: p.titulo.startsWith('Continuar') ? '' : 'Começar: ', revisao: 'Fazer ', discursiva: 'Treinar: ', mini: 'Fazer: ' }[p.tipo] ?? '') : '';
  const ICO_CONQ = [ICO.alvo, ICO.cerebro, ICO.lapis, ICO.caderno, ICO.trofeu];

  return `<p class="estado-salvo"><i aria-hidden="true"></i>Progresso salvo neste aparelho</p>
  ${ausencia >= 5 ? '<p class="info-box">Bem-vindo de volta. Uma retomada curta funciona bem: comece pelo próximo passo ou pela meta reduzida. Nada do que você demonstrou foi perdido.</p>' : ''}

  <section class="card missao" aria-labelledby="missao-t">
    <div class="kicker">Missão SEFAZ-BA TI · ${esc(fase.curto)}${fase.minutos ? ` · até ${horas(fase.minutos)}` : ''}</div>
    <h1 id="missao-t">${saudacao()}${nome ? `, <span class="destaque-nome">${esc(nome)}</span>` : ''}!</h1>
    <div class="stats">
      <a class="stat" href="#/revisoes"><b class="num">${due.length}</b><span>${due.length === 1 ? 'revisão para hoje' : 'revisões para hoje'}</span></a>
      <div class="stat"><b class="num">${pctNovas === null ? '—' : `${pctNovas}%`}</b><span>${pctNovas === null ? 'sem questões novas ainda' : `acerto em ${novas.length} ${novas.length === 1 ? 'questão nova' : 'questões novas'}`}</span></div>
      <div class="stat"><b class="num">${feitos}<small style="font-size:.9rem">/${ciclo.minutosPlanejados}</small></b><span>min no ciclo</span></div>
    </div>
    <div class="linha"></div>
    ${p ? `<a class="btn primary block grande" href="${p.href}"><span>${esc(verbo + p.titulo)}</span><span aria-hidden="true">→</span></a>
      <p class="motivo">${esc(p.motivo)} <span class="num">≈${p.minutos} min.</span></p>
      <div class="hero-alt">
        ${rec.alternativas.length ? '<button class="btn ghost small" data-act="trocar" aria-expanded="false" aria-controls="alternativas">Trocar atividade</button>' : ''}
        ${rec.metaReduzida ? `<a class="btn ghost small" href="${rec.metaReduzida.href}">Só ${rec.metaReduzida.minutos} min hoje</a>` : ''}
      </div>
      <ul id="alternativas" class="clean list alternativas" hidden>${rec.alternativas.map((a) => `<li><a href="${a.href}">${esc(a.titulo)}</a> <span class="muted small">≈${a.minutos} min</span><br><span class="small muted">${esc(a.motivo)}</span></li>`).join('')}</ul>`
    : '<p style="margin:0">Você concluiu o conteúdo disponível. As próximas lições estão em produção; faça as revisões quando vencerem.</p>'}
  </section>

  ${due.length && p?.tipo !== 'revisao' ? `<section class="card destaque revisao-hoje" aria-labelledby="rev-t">
    <div class="kicker" id="rev-t">Revisão de hoje</div>
    <div class="big num">${due.length}<small>${due.length === 1 ? 'conceito' : 'conceitos'}</small></div>
    <p class="small muted" style="margin:.4rem 0 .8rem">Recuperar da memória no dia certo é o que fixa o conteúdo. Leva poucos minutos.</p>
    <a class="btn primary" href="#/revisao">Começar revisão</a></section>` : ''}

  <div class="row" style="justify-content:flex-end;gap:.4rem"><a class="tag" href="#/opiniao">Dar opinião</a><a class="tag" href="#/capa">Capa e guia</a></div>

  <div class="section-t"><h2>Seu ciclo</h2><a href="#/ajustes">Ajustar escala</a></div>
  <section class="card" aria-label="Meta flexível do ciclo">
    <div class="ring-row">${anel(feitos, ciclo.minutosPlanejados, `${feitos} de ${ciclo.minutosPlanejados} minutos no ciclo`)}
      <div><div class="display" style="font-size:1.35rem;margin:0">${feitos} de ${ciclo.minutosPlanejados} min</div>
      <div class="muted small">Ciclo até ${fmtDate(ciclo.fim).slice(0, 5)}. Dias de plantão contam menos; sono vem antes.</div></div></div>
    <ol class="clean dias" aria-label="Próximos 5 dias">${prox.map((x, i) => `<li class="${i === 0 ? 'hoje' : ''} ${x.ajustado ? 'ajustado' : ''}"><b>${i === 0 ? 'Hoje' : fmtDate(x.date).slice(0, 5)}</b>${ICON_FASE[x.chave] || ''}<span class="sr-only">${esc(x.label)}: </span>${horas(x.minutos)}</li>`).join('')}</ol>
  </section>

  <div class="section-t"><h2>Conquistas</h2><span>${conq.filter((c) => c.ok).length} de ${conq.length}</span></div>
  <ul class="clean conquistas">${conq.map((c, k) => `<li class="conq ${c.ok ? 'on' : ''}"><span class="ic">${ICO_CONQ[k] || ICO.trofeu}</span><b>${esc(c.nome)}</b><span>${esc(c.criterio)}</span>${c.ok ? '<span class="sr-only">Alcançada</span>' : '<span class="sr-only">Ainda não</span>'}</li>`).join('')}</ul>
  <p class="nota-rodape">${ICO.info}<span>Matriz do edital 2022 · conteúdo autoral em validação · <a href="#/sobre">sobre</a></span></p>`;
}

// ---------- TRILHA ----------
const CORES_DISC = {
  TI: ['#e8efff', '#1e3a8a'], GEST: ['#f1ecff', '#5b21b6'], RLM: ['#e6f7f3', '#0f766e'], PORT: ['#fff1e6', '#9a3412'], CONST: ['#fdeef3', '#9d174d'],
  ADM: ['#eef2f7', '#334155'], TRIB: ['#fef3c7', '#854d0e'], CONT: ['#ecfdf5', '#065f46'], EST: ['#eff6ff', '#1d4ed8'], IGUAL: ['#fdf2f8', '#86198f'],
};
const SIGLA = { TI: 'TI', GEST: 'GO', RLM: 'RL', PORT: 'PT', CONST: 'DC', ADM: 'DA', TRIB: 'DT', CONT: 'CG', EST: 'ES', IGUAL: 'IG' };
let filtroTrilha = 'todas';
function licoesDoTopico(tid) { return LICOES.filter((l) => l.topico === tid); }
function progressoDisc(d) {
  const n = d.topicos.length;
  const praticados = d.topicos.filter((t) => licoesDoTopico(t.id).some((l) => S.licoes[l.id]?.concluidaEm)).length;
  const retidos = d.topicos.filter((t) => licoesDoTopico(t.id).some((l) => S.revisoes[l.skill]?.retencaoDemonstrada)).length;
  return { praticado: (praticados - retidos) / n * 100, retido: retidos / n * 100 };
}
function dicon(d) { const [bg, fg] = CORES_DISC[d.id]; return `<span class="dicon" style="background:${bg};color:${fg}" aria-hidden="true">${SIGLA[d.id]}</span>`; }

function viewTrilha() {
  ctl.filtro = (el) => { filtroTrilha = el.dataset.f; render(); };
  const lista = DISCIPLINAS.filter((d) => filtroTrilha === 'todas' || (filtroTrilha === 'esp' ? d.grupo === 'Específicos' : d.grupo === 'Gerais'));
  return `<div class="section-t" style="margin-top:.4rem"><h1 style="margin:0">Matérias</h1><span>${DISCIPLINAS.length} disciplinas · ${maxObjetiva(DISCIPLINAS)} pontos</span></div>
  <div class="seg" role="group" aria-label="Filtrar disciplinas">
    ${[['todas', 'Todas'], ['esp', 'Específicas'], ['ger', 'Gerais']].map(([f, t]) => `<button data-act="filtro" data-f="${f}" aria-pressed="${filtroTrilha === f}">${t}</button>`).join('')}
  </div>
  <div class="legend" aria-hidden="true"><span><i style="background:var(--ok)"></i>Retido</span><span><i style="background:var(--brand)"></i>Praticado</span><span><i style="background:var(--surface-2);border:1px solid var(--line)"></i>A estudar</span></div>
  ${lista.map((d) => {
    const nLic = d.topicos.reduce((s, t) => s + licoesDoTopico(t.id).length, 0);
    const pr = progressoDisc(d);
    const due = Object.values(S.revisoes).filter((r) => r.vence <= hoje() && LICOES.find((l) => l.skill === r.skill && d.topicos.some((t) => t.id === l.topico))).length;
    return `<a class="card materia ${nLic ? 'destaque' : ''}" href="#/trilha/${d.id}">
      <span class="topo"><span class="kicker">Disciplina · ${d.grupo === 'Específicos' ? 'específica' : 'geral'} · peso ${d.peso}</span><span class="pct num">${Math.round(pr.retido)}% retido</span></span>
      <span class="nome">${esc(d.nome)}</span>
      <span class="bar" role="img" aria-label="Retido ${Math.round(pr.retido)}%, praticado ${Math.round(pr.praticado)}% dos tópicos"><i style="width:${pr.retido}%;background:var(--ok)"></i><i style="width:${pr.praticado}%;background:var(--brand)"></i></span>
      <span class="chips-row">
        <span class="chip">${due} para revisar</span><span class="chip">${d.questoes} questões · ${d.questoes * d.peso} pts</span><span class="chip">${d.topicos.length} tópicos</span>
        <span class="chip">${nLic ? `${nLic} ${nLic === 1 ? 'lição' : 'lições'}` : 'Lições em produção'}</span>
        <span class="chip">${todasQuestoes().filter((qq) => qq.disciplina === d.id).length} no banco</span>
      </span></a>`;
  }).join('')}
  <p class="nota-rodape">${ICO.info}<span>Conteúdo autoral em validação · <a href="#/sobre">o que isso significa</a></span></p>`;
}

function viewDisciplina(id) {
  const d = disciplina(id);
  if (!d) return '<h1>Disciplina não encontrada</h1><a class="btn" href="#/trilha">Voltar à trilha</a>';
  return `<p style="margin:0 0 .6rem"><a href="#/trilha" class="btn ghost small" style="padding-left:0">← Trilha</a></p>
  <div class="row" style="gap:.9rem;margin-bottom:.6rem">${dicon(d)}<div><h1 style="margin:0">${esc(d.nome)}</h1>
  <div class="muted small">${d.grupo} · ${d.questoes} questões · peso ${d.peso} · ${d.questoes * d.peso} pontos</div></div></div>
  <a class="btn primary block" style="margin-bottom:.9rem" href="#/questoes/praticar?d=${d.id}">Praticar ${todasQuestoes().filter((qq) => qq.disciplina === d.id).length} questões desta matéria</a>
  ${d.notas.length ? `<details class="card"><summary>Notas sobre o edital (${d.notas.length})</summary><ul class="small">${d.notas.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></details>` : ''}
  <ul class="clean card">${d.topicos.map((t) => {
    const ls = licoesDoTopico(t.id);
    return `<li class="topico">
      <div class="split"><h2 style="margin:0;font-size:1rem">${esc(t.titulo)}</h2>${ls.length ? '<span class="tag ok">Disponível</span>' : '<span class="tag">Planejado</span>'}</div>
      <p class="small muted" style="margin:.25rem 0 0">${esc(t.id)} · ${esc(t.escopo)}</p>
      ${t.alertaNormativo ? '<p class="small" style="margin:.4rem 0 0"><span class="tag warn">Norma: conferir antes do novo certame</span></p>' : ''}
      ${ls.map((l) => licaoResumo(l)).join('')}
    </li>`;
  }).join('')}</ul>
  <p class="nota-rodape">${ICO.info}<span>“Disponível” = publicado, validação humana pendente. <a href="#/sobre">Saiba mais</a></span></p>`;
}

function licaoResumo(l) {
  const e = S.licoes[l.id];
  const rev = S.revisoes[l.skill];
  const m = st.metricasSkill(S, l.skill);
  const pre = l.preRequisitos.filter((p) => !S.licoes[p]?.concluidaEm);
  return `<div class="licao-card">
    <div class="split"><strong>${l.ordem}. ${esc(l.titulo)}</strong><span class="small muted">≈${l.duracaoMin} min</span></div>
    <div class="tri" role="list" aria-label="Progresso real">
      <div role="listitem" class="${e ? 'on' : ''}">${e ? '✓ ' : ''}Visitado</div>
      <div role="listitem" class="${e?.concluidaEm ? 'on' : ''}">${e?.concluidaEm ? '✓ ' : ''}Praticado</div>
      <div role="listitem" class="${rev?.retencaoDemonstrada ? 'on' : ''}">${rev?.retencaoDemonstrada ? '✓ ' : ''}Retido</div>
    </div>
    ${m.novas ? `<p class="small" style="margin:0 0 .6rem">Questões novas: ${m.acertosNovas} de ${m.novas} corretas${m.novas < 5 ? ' (amostra pequena)' : ''}.${rev ? ` Próxima revisão: ${fmtDate(rev.vence)}.` : ''}</p>` : ''}
    ${pre.length ? `<p class="small muted" style="margin:0 0 .6rem">Recomendado antes: ${pre.map((p) => esc(licao(p).titulo)).join(', ')}.</p>` : ''}
    <a class="btn ${e?.concluidaEm ? '' : 'primary'} small" href="#/licao/${l.id}">${e?.status === 'em_andamento' ? 'Continuar' : e?.concluidaEm ? 'Rever lição' : 'Começar lição'}</a>
  </div>`;
}

// ---------- LIÇÃO (microetapas) ----------
let focarApos = null; // id de elemento a focar após renderizar (feedback)

function tabelaHTML(t, { interativa = false, ref = false, estado = null, destaque = [] } = {}) {
  // estado: { col, correta } → aplica classes
  const col = estado?.col;
  const acertou = estado && col === estado.correta;
  const cls = estado ? (acertou ? 'col-ok' : 'col-bad') : (destaque.length ? 'col-ok' : '');
  const marcada = (c) => (estado ? c === col : destaque.includes(c));
  const repetidos = (c) => { const cont = {}; t.linhas.forEach((r) => { cont[r[c]] = (cont[r[c]] || 0) + 1; }); return cont; };
  const rep = col != null ? repetidos(col) : {};
  return `<div class="tablebox ${ref ? 'ref' : ''} ${cls}">
    <div class="tname">${ICO.tabela}${esc(t.nome)}${ref ? ' <span class="muted" style="font-weight:600;letter-spacing:0;text-transform:none">· referência</span>' : ''}</div>
    <table><thead><tr>${t.colunas.map((c, i) => `<th scope="col" class="${marcada(i) ? 'c' : ''}">${interativa ? `<button class="cell-h" data-act="tocar" data-c="${i}" aria-pressed="${col === i}">${esc(c)}</button>` : `<span class="h">${esc(c)}</span>`}</th>`).join('')}</tr></thead>
    <tbody>${t.linhas.map((r) => `<tr>${r.map((v, i) => {
      const dup = col === i && rep[v] > 1;
      return `<td class="${marcada(i) ? 'c' : ''} ${dup ? (acertou ? 'rep' : 'dup') : ''}">${esc(v)}${dup ? `<span class="sr-only"> (repetido)</span>` : ''}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function conceitoHTML(c) {
  if (!c) return '';
  return `<div class="concept" id="conceito">
    <span class="term">Termo de prova</span>
    <h3>${esc(c.titulo)}</h3><p>${md(c.texto)}</p>
    ${c.regras?.length ? `<div class="rules">${c.regras.map((r) => `<span class="rule">${ICO.check}${esc(r)}</span>`).join('')}</div>` : ''}
    ${c.pegadinha ? trapHTML(c.pegadinha) : ''}</div>`;
}
const trapHTML = (t) => `<div class="trap"><b>${ICO.alerta}Pegadinha comum</b>${esc(t)}</div>`;

function viewLicao(id) {
  const l = licao(id);
  if (!l) return '<h1>Lição não encontrada</h1><a class="btn" href="#/trilha">Voltar</a>';
  const passos = [{ tipo: 'abertura' }, ...etapasDa(l), { tipo: 'registro' }, { tipo: 'conclusao' }];
  let e = S.licoes[id];
  if (licaoAberta !== id) {
    e = st.abrirLicao(S, id, new Date().toISOString());
    if (e.etapa >= passos.length - 1) e.etapa = 0; // lição já concluída reabre do início
    licaoAberta = id; salvar();
  }
  e.micro = e.micro || {};
  const i = Math.min(e.etapa || 0, passos.length - 1);
  const passo = passos[i];
  const ir = (n) => { st.salvarEtapa(S, id, n); salvar(); render(); };

  ctl.sair = () => { salvar('Progresso salvo. Você continua desta etapa depois.'); location.hash = '#/hoje'; };
  ctl.avancar = () => ir(i + 1);
  ctl.voltar = () => ir(Math.max(0, i - 1));

  const segs = `<div class="segs" style="grid-template-columns:repeat(${passos.length - 1},1fr)" role="progressbar" aria-valuemin="1" aria-valuemax="${passos.length - 1}" aria-valuenow="${Math.min(i + 1, passos.length - 1)}" aria-label="Etapa ${Math.min(i + 1, passos.length - 1)} de ${passos.length - 1}">${passos.slice(0, -1).map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'now' : ''}"></i>`).join('')}</div>`;
  const topo = `<div class="lesson-top"><button class="close" data-act="sair" aria-label="Pausar e sair">${ICO.fechar}</button>${segs}</div>`;
  const eyebrow = (t) => `<div class="eyebrow">${esc(t)} · etapa ${Math.min(i + 1, passos.length - 1)} de ${passos.length - 1}</div>`;
  const cta = (rotulo, { pode = true, voltar = true, act = 'avancar' } = {}) => `<div class="bottom-cta"><div class="inner">
    ${voltar && i > 0 ? '<button class="btn" data-act="voltar" aria-label="Voltar uma etapa">Voltar</button>' : ''}
    <button class="btn primary" style="flex:1" data-act="${act}" ${pode ? '' : 'disabled aria-disabled="true"'}>${rotulo}</button></div></div>`;

  let corpo = '';
  switch (passo.tipo) {
    case 'abertura': {
      const pre = l.preRequisitos.filter((p) => !S.licoes[p]?.concluidaEm);
      ctl.comecar = () => { e.respostas = {}; e.micro = {}; ir(1); };
      corpo = `<div class="eyebrow">Banco de dados · lição ${l.ordem}</div>
        <h1 class="titulo-licao">${esc(l.titulo)}</h1>
        <div class="row" style="gap:.5rem;margin:.4rem 0 1rem"><span class="chip">${ICO.relogio}≈${l.duracaoMin} min</span><span class="chip">${passos.length - 1} etapas curtas</span></div>
        <div class="card"><div class="eyebrow" style="margin-bottom:.3rem">Ao final, você vai conseguir</div><p style="margin:0;font-size:1.05rem">${esc(l.objetivo)}</p></div>
        <p class="muted small">Uma ideia por vez, com prática logo em seguida. Dá para pausar a qualquer momento pelo X no alto.</p>
        ${pre.length ? `<p class="aviso">Esta lição usa “${pre.map((p) => esc(licao(p).titulo)).join(', ')}”. Recomendo fazer antes, mas a escolha é sua.</p>` : ''}
        <p class="nota-rodape">${ICO.info}<span>Conteúdo autoral · validação humana pendente · tópico ${esc(l.topico)}</span></p>
        ${cta('Começar', { act: 'comecar', voltar: false })}`;
      break;
    }
    case 'toque': {
      const st8 = e.micro[i] || { tentativas: [] };
      const col = st8.tentativas.at(-1);
      const acertou = st8.tentativas.includes(passo.correta);
      ctl.tocar = (el) => {
        const c = Number(el.dataset.c);
        e.micro[i] = { tentativas: [...(e.micro[i]?.tentativas || []), c] };
        focarApos = 'fb-etapa'; salvar(); render();
      };
      const estado = col != null ? { col: acertou ? passo.correta : col, correta: passo.correta } : null;
      const fb = col == null ? '' : acertou
        ? `<div class="fb ok" id="fb-etapa" role="status">${ICO.ok}<div><b>${esc(passo.acerto[0])}</b>${esc(passo.acerto[1])}</div></div>`
        : `<div class="fb bad" id="fb-etapa" role="status">${ICO.x}<div><b>${esc(passo.erros[col][0])}</b>${esc(passo.erros[col][1])} Tente outra coluna.</div></div>`;
      corpo = `${eyebrow(passo.eyebrow)}<h1 class="prompt">${esc(passo.pergunta)}</h1><p class="sub">${esc(passo.dica)}</p>
        ${passo.contexto ? tabelaHTML(passo.contexto, { ref: true }) : ''}
        ${tabelaHTML(passo.tabela, { interativa: !acertou, estado })}
        ${fb}${acertou ? conceitoHTML(passo.conceito) : ''}
        ${cta('Continuar', { pode: acertou })}`;
      break;
    }
    case 'checagem': {
      const esc8 = e.micro[i]?.escolha;
      ctl.checar = (el) => { e.micro[i] = { escolha: Number(el.dataset.o) }; focarApos = 'fb-etapa'; salvar(); render(); };
      const op = esc8 != null ? passo.opcoes[esc8] : null;
      corpo = `${eyebrow(passo.eyebrow)}<h1 class="prompt">${esc(passo.pergunta)}</h1>
        <div class="chips" role="group" aria-label="Opções" style="margin-top:1rem">${passo.opcoes.map((o, k) => `<button class="opt" data-act="checar" data-o="${k}" aria-pressed="${esc8 === k}" style="${esc8 === k ? `box-shadow:inset 0 0 0 2px var(--${o.correta ? 'ok' : 'bad'})` : ''}">${esc(o.texto)}</button>`).join('')}</div>
        ${op ? `<div class="fb ${op.correta ? 'ok' : 'bad'}" id="fb-etapa" role="status">${op.correta ? ICO.ok : ICO.x}<div><b>${op.correta ? 'Certo.' : 'Não é bem assim.'}</b>${esc(op.feedback.replace(/^(Certo\.|Não deve\.|Não aceita\.)\s*/, ''))}</div></div>` : ''}
        ${cta('Continuar', { pode: op != null })}`;
      break;
    }
    case 'conceito': {
      ligarTTS(() => (passo.texto || []).join(' ').replace(/\*\*/g, ''));
      corpo = `${eyebrow(passo.eyebrow || 'Conceito')}<h1 class="prompt">${esc(passo.titulo || 'Uma ideia de cada vez')}</h1>${ttsHTML()}
        ${passo.tabela ? tabelaHTML(passo.tabela, { destaque: passo.destaque || [] }) : ''}
        <div class="texto-licao">${(passo.texto || []).map((t) => `<p>${md(t)}</p>`).join('')}</div>
        ${passo.pegadinha ? trapHTML(passo.pegadinha) : ''}
        ${cta('Continuar')}`;
      break;
    }
    case 'analogia': {
      ligarTTS(() => `${l.analogia.texto} ${l.analogia.limites}`);
      corpo = `${eyebrow('Para lembrar')}<h1 class="prompt">Uma comparação do dia a dia</h1>${ttsHTML()}
        <div class="texto-licao"><p>${esc(l.analogia.texto)}</p></div>
        <div class="limites"><b>Onde a comparação falha</b>${esc(l.analogia.limites.replace(/^Limites da analogia:\s*/, ''))}</div>
        ${cta('Continuar')}`;
      break;
    }
    case 'exemplo': {
      corpo = `${eyebrow('Exemplo resolvido')}<h1 class="prompt">Juntando tudo, passo a passo</h1>
        <pre class="text card">${esc(l.exemplo.enunciado)}</pre>
        <ol class="passos">${l.exemplo.passos.map((p) => `<li><p>${md(p)}</p></li>`).join('')}</ol>
        <details class="card"><summary>Ver em SQL (opcional)</summary><pre><code>${esc(l.exemplo.codigo)}</code></pre><p class="small muted" style="margin:0">${esc(l.exemplo.notaCodigo)}</p></details>
        ${cta('Ir para a prática')}`;
      break;
    }
    case 'questao': {
      const qid = passo.papel === 'tentativa' ? l.questaoTentativa : l.questaoAplicacao;
      const q = questao(qid);
      const tid = e.respostas?.[qid];
      const t = tid && S.tentativas.find((x) => x.id === tid);
      const podeSeguir = t && (t.correta || t.causa);
      ctl.responder = (form) => {
        const r = lerResposta(form);
        const tt = st.registrarTentativa(S, r.q, { escolha: r.escolha, confianca: r.confianca, duracaoMs: r.duracaoMs, data: hoje(), quando: new Date().toISOString(), contexto: 'licao' });
        e.respostas = { ...(e.respostas || {}), [qid]: tt.id };
        focarApos = 'correcao'; salvar(); render();
      };
      ligarCausa(liberarContinuar);
      corpo = `${eyebrow(passo.papel === 'tentativa' ? 'Sem consultar' : 'Cenário diferente')}
        <h1 class="prompt">${passo.papel === 'tentativa' ? 'Agora é com você' : 'Mesma ideia, outra situação'}</h1>
        <p class="sub">${passo.papel === 'tentativa' ? 'Responda com o que lembra. Errar aqui faz parte: o comentário vem logo depois.' : 'Isso verifica se a ideia vale fora do exemplo que você viu.'}</p>
        ${questaoHTML(q, { chave: `${id}-${qid}`, tentativa: t })}
        ${t ? `${!podeSeguir ? '<p class="hint hint-causa">Escolha a causa do erro para continuar.</p>' : ''}${cta('Continuar', { pode: podeSeguir })}` : ''}`;
      break;
    }
    case 'registro': {
      const ts = [l.questaoTentativa, l.questaoAplicacao].map((qid) => S.tentativas.find((x) => x.id === e.respostas?.[qid])).filter(Boolean);
      const faltam = ts.length < 2;
      ctl.duvida = (el) => { e.duvida = el.value; salvar(); };
      ctl.concluir = () => {
        if (faltam) return;
        st.concluirLicao(S, l, hoje(), new Date().toISOString());
        e.etapa = passos.length - 1;
        salvar(); render();
      };
      corpo = `${eyebrow('Registro')}<h1 class="prompt">Como foi?</h1>
        <ul class="clean card list">${ts.map((t) => `<li class="row" style="gap:.6rem">${t.correta ? `<span style="color:var(--ok);display:flex">${ICO.ok}</span>` : `<span style="color:var(--bad);display:flex">${ICO.x}</span>`}<span>${t.correta ? 'Correta' : 'Incorreta'} · ${st.CONFIANCAS[t.confianca]}${t.causa ? ` · ${st.CAUSAS[t.causa]}` : ''}</span></li>`).join('')}</ul>
        ${faltam ? '<p class="aviso">Responda às duas questões antes de concluir.</p>' : ''}
        <label class="field" for="duvida">O que ficou em dúvida? (opcional)</label>
        <textarea id="duvida" data-input="duvida" placeholder="Ex.: ainda confundo chave candidata com superchave">${esc(e.duvida || '')}</textarea>
        <p class="info-box" style="margin-top:1rem">Primeira revisão: amanhã (D+1), contada a partir de hoje. Depois D+7 e D+30, se você acertar com segurança.</p>
        ${cta('Concluir lição', { pode: !faltam, act: 'concluir' })}`;
      break;
    }
    default: {
      const rev = S.revisoes[l.skill];
      ctl.encerrar = () => { location.hash = '#/encerrado'; };
      corpo = `<div style="text-align:center;padding-top:1.5rem">
        <span class="selo-ok">${ICO.ok}</span>
        <h1 class="titulo-licao" style="margin-top:1rem">Lição concluída</h1>
        <p class="sub">Você concluiu a sessão planejada.</p></div>
        <div class="card" style="text-align:center"><div class="eyebrow">Próxima revisão</div><div style="font-size:1.3rem;font-weight:700;margin-top:.2rem">${rev ? `${relativeLabel(rev.vence, hoje())} · ${fmtDate(rev.vence).slice(0, 5)}` : '—'}</div></div>
        <p class="small muted" style="text-align:center">“Retido” só aparece depois de um acerto seguro numa revisão feita 7 ou mais dias após o estudo.</p>
        <div class="stack"><a class="btn block" href="#/hoje">Fazer mais uma atividade</a><a class="btn ghost block" href="#/caderno?aba=notas&topico=${l.topico}">Anotar no caderno</a></div>
        <div class="bottom-cta"><div class="inner"><button class="btn primary" style="flex:1" data-act="encerrar">Encerrar por hoje</button></div></div>`;
    }
  }
  return topo + corpo;
}

// ---------- REVISÕES ----------
const NOMES_ESTAGIO = ['D+1', 'D+7', 'D+30', 'manutenção (90 dias)'];
function skillNome(skill) { return LICOES.find((l) => l.skill === skill)?.titulo || skill; }

function viewRevisoes() {
  const d = hoje();
  const itens = Object.values(S.revisoes).sort((a, b) => a.vence.localeCompare(b.vence));
  const due = vencidos(S.revisoes, d);
  ctl.adiar = (el) => { S.revisoes[el.dataset.skill] = adiar(S.revisoes[el.dataset.skill], addDays(d, 1)); salvar('Revisão adiada para amanhã. Adiar não conta como revisão feita.'); render(); };
  return `<h1>Revisões</h1>
  <p class="muted">Recuperar da memória, em intervalos crescentes, a partir da data em que você realmente estudou.</p>
  ${itens.length === 0 ? `<div class="card"><h2 style="margin-top:0">Nenhuma revisão ainda</h2><p>As revisões aparecem depois que você conclui uma microlição. Nada é agendado sem estudo registrado.</p><a class="btn primary" href="#/hoje">Ir para Hoje</a></div>` : `
  ${due.length ? `<a class="btn primary block" href="#/revisao">Começar ${due.length} revisão(ões)</a><p></p>` : `<p class="info-box">Nenhuma revisão vencida hoje. Próxima: ${fmtDate(itens[0].vence)} (${relativeLabel(itens[0].vence, d)}).</p>`}
  <ul class="clean card list">${itens.map((r) => `<li>
    <div class="split"><strong>${esc(skillNome(r.skill))}</strong>${r.vence <= d ? '<span class="tag info">Para hoje</span>' : `<span class="tag">${relativeLabel(r.vence, d)}</span>`}</div>
    <p class="small muted" style="margin:.2rem 0">Vence ${fmtDate(r.vence)} · próximo intervalo ${NOMES_ESTAGIO[r.estagio]} · retornos ao início: ${r.lapsos}${r.retencaoDemonstrada ? ' · <span class="tag ok">Retenção demonstrada</span>' : ''}</p>
    ${r.vence <= d ? `<button class="btn small ghost" data-act="adiar" data-skill="${esc(r.skill)}">Adiar para amanhã</button>` : ''}
  </li>`).join('')}</ul>`}
  <details class="card"><summary>Como as revisões são agendadas</summary>
  <ul><li>Depois do estudo: revisão em D+1.</li><li>Acerto com certeza: avança para D+7, depois D+30, depois manutenção a cada 90 dias.</li><li>Acerto com dúvida: repete o mesmo intervalo.</li><li>Erro ou acerto por chute: volta para D+1.</li><li>A revisão usa, de preferência, uma questão que você ainda não viu. Repetir a mesma questão ajuda, mas não comprova domínio sozinha.</li><li>Atrasos não apagam o que você já demonstrou.</li></ul></details>`;
}

let filaRevisao = null; // { skills, idx, atual: { skill, qid, tid } }
function escolherQuestao(skill) {
  const pool = questoesDaSkill(skill);
  const ultimo = (qid) => { const ts = S.tentativas.filter((t) => t.questao === qid); return ts.length ? ts.at(-1).quando : ''; };
  return [...pool].sort((a, b) => ultimo(a.id).localeCompare(ultimo(b.id)))[0];
}

function viewSessaoRevisao(reduzida) {
  const d = hoje();
  if (!filaRevisao) {
    const due = vencidos(S.revisoes, d).map((r) => r.skill);
    filaRevisao = { skills: reduzida ? due.slice(0, 1) : due, idx: 0, atual: null };
  }
  const f = filaRevisao;
  ctl.sair = () => { filaRevisao = null; salvar('Progresso salvo.'); location.hash = '#/revisoes'; };
  const topo = `<div class="sessao-top"><button class="btn small" data-act="sair">Pausar e sair</button><span class="etapa">${f.skills.length ? `Revisão ${Math.min(f.idx + 1, f.skills.length)} de ${f.skills.length}` : ''}</span></div>`;

  if (!f.skills.length) { filaRevisao = null; return `${topo}<h1>Nenhuma revisão para hoje</h1><p>Volte quando houver revisões vencidas.</p><a class="btn" href="#/revisoes">Ver agenda</a>`; }
  if (f.idx >= f.skills.length) {
    ctl.encerrar = () => { filaRevisao = null; location.hash = '#/encerrado'; };
    ctl.mais = () => { filaRevisao = null; location.hash = '#/hoje'; };
    const prox = Object.values(S.revisoes).sort((a, b) => a.vence.localeCompare(b.vence))[0];
    return `${topo}<h1>Revisões concluídas</h1><div class="card"><p style="margin:0">Você concluiu a sessão planejada. Próxima revisão: <strong>${prox ? `${relativeLabel(prox.vence, d)} (${fmtDate(prox.vence)})` : '—'}</strong>.</p></div>
      <div class="stack"><button class="btn primary block" data-act="encerrar">Encerrar por hoje</button><button class="btn block" data-act="mais">Fazer mais uma atividade</button></div>`;
  }
  const skill = f.skills[f.idx];
  if (!f.atual || f.atual.skill !== skill) f.atual = { skill, qid: escolherQuestao(skill).id, tid: null };
  const q = questao(f.atual.qid);
  const t = f.atual.tid && S.tentativas.find((x) => x.id === f.atual.tid);
  const jaVista = S.tentativas.some((x) => x.questao === q.id && x.id !== f.atual.tid);
  ctl.responder = (form) => {
    const r = lerResposta(form);
    const tt = st.registrarTentativa(S, q, { escolha: r.escolha, confianca: r.confianca, duracaoMs: r.duracaoMs, data: d, quando: new Date().toISOString(), contexto: 'revisao' });
    st.registrarRevisao(S, skill, { correta: tt.correta, confianca: tt.confianca }, d);
    f.atual.tid = tt.id; focarApos = 'correcao'; salvar(); render();
  };
  ctl.proxima = () => { f.idx += 1; f.atual = null; render(); };
  ligarCausa(liberarContinuar);
  const item = S.revisoes[skill];
  const podeSeguir = t && (t.correta || t.causa);
  return `${topo}<h1>${esc(skillNome(skill))}</h1>
    <p class="small muted">${jaVista ? 'Questão já vista antes: repetir ajuda, mas não comprova domínio sozinha.' : 'Questão nova para você.'}</p>
    ${questaoHTML(q, { chave: `rev-${skill}-${q.id}`, tentativa: t })}
    ${t ? `<p class="info-box">Próxima revisão desta habilidade: ${fmtDate(item.vence)} (${relativeLabel(item.vence, d)}).</p>
      ${!podeSeguir ? '<p class="hint hint-causa">Classifique a causa do erro para continuar.</p>' : ''}
      <button class="btn primary block" data-act="proxima" ${podeSeguir ? '' : 'disabled'}>Continuar</button>` : ''}`;
}

// ---------- SIMULADOS ----------
function viewSimulados() {
  const res = (tipo) => S.simulados.filter((x) => x.tipo === tipo && x.resultado);
  const andamento = (tipo) => S.simulados.find((x) => x.tipo === tipo && !x.resultado);
  const linhaRes = (m) => `<li>${fmtDate(m.data)} · ${m.resultado.pontos}/${m.resultado.max} pontos · ${m.resultado.acertos} de ${m.questoes.length} corretas · <a href="#/simulados/resultado/${m.id}">ver correção</a></li>`;
  const esp = andamento('espelho');
  return `<h1>Simulados</h1>
  <section class="card destaque"><div class="kicker">FGV · 2022 · formato da prova real</div>
    <h2 style="margin:.3rem 0 .4rem">Simulado espelho SEFAZ-BA 2022</h2>
    <p>70 questões autorais, uma para cada questão da prova de TI de 2022, no mesmo assunto e na mesma ordem. Pontuação com os pesos do edital: até ${maxObjetiva(DISCIPLINAS)} pontos.</p>
    <a class="btn primary" href="#/simulados/espelho">${esp ? `Continuar (questão ${esp.idx + 1} de 70)` : 'Começar simulado completo'}</a>
    ${res('espelho').length ? `<ul class="clean list" style="margin-top:.8rem">${res('espelho').slice(-3).reverse().map(linhaRes).join('')}</ul>` : ''}
  </section>
  <section class="card"><h2 style="margin-top:0">Minissimulado · 10 questões</h2>
    <p>Dez questões variadas do banco, sem comentários até o fim, com os pesos do edital.</p>
    <a class="btn" href="#/simulados/mini">${andamento('mini') ? 'Continuar minissimulado' : 'Começar minissimulado'}</a>
    ${res('mini').length ? `<ul class="clean list" style="margin-top:.8rem">${res('mini').slice(-3).reverse().map(linhaRes).join('')}</ul>` : ''}
  </section>
  <section class="card"><h2 style="margin-top:0">Banco de questões</h2>
    <p>${todasQuestoes().length} questões com comentário logo após cada resposta. Escolha a matéria e pratique no seu ritmo.</p>
    <a class="btn" href="#/questoes">Praticar por matéria</a></section>
  <section class="card"><h2 style="margin-top:0">Provas anteriores</h2>
    <p>Catálogo das provas de SEFAZ enviadas e o mapa de assuntos que a banca cobrou.</p>
    <a class="btn" href="#/provas">Ver catálogo</a></section>
  <section class="card"><h2 style="margin-top:0">Discursiva</h2>
    ${DISCURSIVAS.map((d) => `<p>${esc(d.enunciado.slice(0, 120))}…</p><p class="small muted">Treino com rubrica pedagógica · resposta-modelo separada do enunciado.</p><a class="btn" href="#/simulados/discursiva/${d.id}">Abrir treino</a>`).join('')}
  </section>`;
}

// Simulado em andamento (mini = 10 variadas; espelho = 70 na ordem da prova)
const ROTULO_SIM = { mini: 'Minissimulado', espelho: 'Simulado espelho SEFAZ-BA 2022' };
function viewSimulado(tipo) {
  const d = hoje();
  const sim = S.simulados.find((x) => x.tipo === tipo && !x.resultado);
  ctl.sair = () => { salvar('Simulado pausado. Suas respostas foram salvas.'); location.hash = '#/simulados'; };
  if (!sim) {
    ctl.iniciar = () => {
      let ordem;
      if (tipo === 'espelho') ordem = QUESTOES_ESPELHO.map((q) => q.id);
      else {
        const cont = (id) => S.tentativas.filter((t) => t.questao === id).length;
        ordem = todasQuestoes().map((q) => ({ q, r: Math.random() })).sort((a, b) => (cont(a.q.id) - cont(b.q.id)) || (a.r - b.r)).slice(0, 10).map((x) => x.q.id);
      }
      S.simulados.push({ id: st.uid('s'), tipo, data: d, questoes: ordem, respostas: {}, idx: 0, resultado: null, inicio: new Date().toISOString() });
      salvar(); render();
    };
    const info = tipo === 'espelho'
      ? `<ul><li>70 questões, na ordem da prova de 2022: Português, Constitucional, Administrativo, Tributário, Contabilidade, Estatística, Igualdade, Informática, Gestão e Raciocínio Lógico.</li><li>Comentários de todas as alternativas no fim.</li><li>Pontuação com os pesos do edital: gerais valem 2, específicas valem 3 (máximo ${maxObjetiva(DISCIPLINAS)}).</li><li>A prova real teve 6 horas, incluindo a discursiva. Pode pausar e continuar quando quiser.</li></ul>
         <p class="small muted">Questões autorais “espelho”: mesmo assunto da questão original, com texto e situação próprios. A prova original não é reproduzida.</p>`
      : '<ul><li>10 questões variadas, uma por tela.</li><li>Comentários no fim.</li><li>Pontuação pelo peso de cada disciplina.</li><li>Pode pausar e continuar depois.</li></ul>';
    return `<p><a href="#/simulados">← Simulados</a></p><h1>${ROTULO_SIM[tipo]}</h1>${info}
      <button class="btn primary block" data-act="iniciar">Começar</button>`;
  }
  const q = questao(sim.questoes[sim.idx]);
  const disc = disciplina(q.disciplina);
  const topo = `<div class="sessao-top"><button class="btn small" data-act="sair">Pausar e sair</button><span class="etapa">Questão ${sim.idx + 1} de ${sim.questoes.length}</span></div>
    <div class="progress" aria-hidden="true" style="margin-bottom:1rem"><span style="width:${Math.round((sim.idx / sim.questoes.length) * 100)}%"></span></div>`;
  ctl.responder = (form) => {
    const r = lerResposta(form);
    sim.respostas[q.id] = { escolha: r.escolha, confianca: r.confianca, duracaoMs: r.duracaoMs };
    sim.idx += 1;
    if (sim.idx >= sim.questoes.length) finalizarSimulado(sim, d);
    salvar(); render();
  };
  return `${topo}<h1 class="sr-only">${ROTULO_SIM[tipo]}</h1><p class="kicker" style="margin:0 0 .4rem">${esc(disc.nome)} · peso ${disc.peso}</p>
    ${questaoHTML(q, { chave: `sim-${sim.id}-${q.id}`, rotuloBotao: sim.idx + 1 === sim.questoes.length ? 'Responder e ver resultado' : 'Responder e avançar', numero: sim.idx + 1 })}`;
}

function finalizarSimulado(sim, d) {
  const tids = {};
  for (const qid of sim.questoes) {
    const q = questao(qid); const r = sim.respostas[qid];
    const t = st.registrarTentativa(S, q, { ...r, data: d, quando: new Date().toISOString(), contexto: sim.tipo });
    tids[qid] = t.id;
    // Erro em simulado antecipa a revisão da habilidade (se houver estudo registrado). Acerto não avança estágio.
    if (!t.correta && S.revisoes[q.skill]) S.revisoes[q.skill] = { ...S.revisoes[q.skill], estagio: 0, vence: addDays(d, 1), historico: [...S.revisoes[q.skill].historico, { data: d, tipo: 'erro_simulado' }] };
  }
  const resp = sim.questoes.map((qid) => ({ disciplina: questao(qid).disciplina, correta: S.tentativas.find((t) => t.id === tids[qid]).correta }));
  const p = pontuar(DISCIPLINAS, resp, { modo: sim.tipo === 'espelho' ? 'integral' : 'parcial' });
  sim.tentativas = tids;
  sim.resultado = { pontos: p.pontos, max: p.max, acertos: resp.filter((r) => r.correta).length, novas: sim.questoes.filter((qid) => S.tentativas.find((t) => t.id === tids[qid]).nova).length, porDisciplina: p.porDisciplina };
  location.hash = `#/simulados/resultado/${sim.id}`;
}

function viewResultadoSimulado(id) {
  const sim = S.simulados.find((x) => x.id === id && x.resultado);
  if (!sim) return '<h1>Resultado não encontrado</h1><a class="btn" href="#/simulados">Voltar</a>';
  ligarCausa(liberarContinuar);
  ctl.encerrar = () => { location.hash = '#/encerrado'; };
  const r = sim.resultado;
  const por = r.porDisciplina || pontuar(DISCIPLINAS, sim.questoes.map((qid) => ({ disciplina: questao(qid).disciplina, correta: S.tentativas.find((t) => t.id === sim.tentativas[qid])?.correta }))).porDisciplina;
  const linhas = DISCIPLINAS.filter((dd) => por[dd.id]?.total).map((dd) => { const x = por[dd.id]; return `<tr><td>${esc(dd.nome)}</td><td class="num">${x.acertos}/${x.total}</td><td class="num">${x.pontos}/${x.max}</td></tr>`; }).join('');
  return `<div class="sessao-top"><a class="btn small" href="#/simulados">Sair</a><span class="etapa">Resultado</span></div>
    <div class="kicker">${ROTULO_SIM[sim.tipo] || 'Simulado'}</div><h1>Resultado</h1>
    <div class="card destaque"><div class="display" style="font-size:2.4rem;margin:0">${r.pontos} <span class="muted" style="font-size:1.2rem">de ${r.max} pontos</span></div>
    <p style="margin:.3rem 0 0">${r.acertos} de ${sim.questoes.length} corretas · ${r.novas} questões eram novas para você.</p>
    <p class="small muted" style="margin:.4rem 0 0">${sim.tipo === 'espelho' ? 'Estimativa com questões autorais no formato da prova de 2022. Não é previsão de nota nem de aprovação.' : `Amostra de ${sim.questoes.length} questões: orienta o estudo, mas não estima a nota da prova.`}</p></div>
    <h2>Por disciplina</h2>
    <div class="card table-wrap"><table><thead><tr><th>Disciplina</th><th class="num">Acertos</th><th class="num">Pontos</th></tr></thead><tbody>${linhas}</tbody></table></div>
    <h2>Correção comentada</h2>
    ${sim.questoes.map((qid, i) => { const t = S.tentativas.find((x) => x.id === sim.tentativas[qid]); const q = questao(qid); return `<details class="card" ${t?.correta ? '' : 'open'}><summary>${t?.correta ? '✓' : '✗'} Questão ${i + 1} · ${esc(disciplina(q.disciplina).nome)}</summary>${feedbackHTML(q, t)}</details>`; }).join('')}
    <div class="stack"><button class="btn primary block" data-act="encerrar">Encerrar por hoje</button><a class="btn block" href="#/hoje">Fazer mais uma atividade</a></div>`;
}

function viewHistorico() { location.hash = '#/simulados/espelho'; return ''; }

// ---------- BANCO DE QUESTÕES ----------
let filaBanco = null; // { disc, ids, idx, tid }
function viewQuestoes() {
  const qs = todasQuestoes();
  const feitas = (lista) => lista.filter((q) => S.tentativas.some((t) => t.questao === q.id)).length;
  return `<p style="margin:0 0 .6rem"><a href="#/simulados" class="btn ghost small" style="padding-left:0">← Simulados</a></p>
  <h1>Banco de questões</h1>
  <p class="muted">Responda e veja na hora o comentário de cada alternativa, com um jeito simples de entender o assunto.</p>
  <a class="card materia destaque" href="#/questoes/praticar?d=todas"><span class="topo"><span class="kicker">Todas as matérias</span><span class="pct num">${feitas(qs)}/${qs.length} feitas</span></span><span class="nome">Praticar misturado</span></a>
  ${PROVAS.filter((pp) => pp.espelho === 'disponivel').map((pp) => { const l = qs.filter((q) => q.origem?.prova === pp.id); return `<a class="card materia" href="#/questoes/praticar?p=${pp.id}"><span class="topo"><span class="kicker">Espelho · ${esc(pp.banca)} ${pp.ano}</span><span class="pct num">${feitas(l)}/${l.length} feitas</span></span><span class="nome">${esc(pp.rotulo || pp.orgao)} · ${esc(pp.cargo.split(' — ').length > 1 && !pp.rotulo ? pp.cargo.split(' — ').pop() : pp.cargo.split(' (')[0].replace(' — Prova 1', '').replace(' — Prova 2', ''))}</span></a>`; }).join('')}
  ${DISCIPLINAS.map((dd) => { const l = qs.filter((q) => q.disciplina === dd.id); if (!l.length) return ''; return `<a class="card materia" href="#/questoes/praticar?d=${dd.id}"><span class="topo"><span class="kicker">${dd.grupo === 'Específicos' ? 'Específica' : 'Geral'} · peso ${dd.peso}</span><span class="pct num">${feitas(l)}/${l.length} feitas</span></span><span class="nome">${esc(dd.nome)}</span></a>`; }).join('')}
  <p class="nota-rodape">${ICO.info}<span>Questões autorais. As do tipo “espelho” seguem o assunto de uma questão real e indicam a prova de origem.</span></p>`;
}

function viewPraticar(disc) {
  if (!filaBanco || filaBanco.disc !== disc) {
    const ultimo = (id) => S.tentativas.filter((t) => t.questao === id).at(-1)?.quando || '';
    const lista = todasQuestoes().filter((q) => disc === 'todas' || (disc.startsWith('prova:') ? q.origem?.prova === disc.slice(6) : q.disciplina === disc)).sort((a, b) => ultimo(a.id).localeCompare(ultimo(b.id)));
    filaBanco = { disc, ids: lista.slice(0, 10).map((q) => q.id), idx: 0, tid: null };
  }
  const f = filaBanco;
  ctl.sair = () => { filaBanco = null; location.hash = '#/questoes'; };
  const nome = disc === 'todas' ? 'Todas as matérias' : disc.startsWith('prova:') ? rotuloProva(disc.slice(6)) : disciplina(disc)?.nome || disc;
  const topo = `<div class="sessao-top"><button class="btn small" data-act="sair">Pausar e sair</button><span class="etapa">${esc(nome)} · ${Math.min(f.idx + 1, f.ids.length)} de ${f.ids.length}</span></div>`;
  if (!f.ids.length) return `${topo}<h1>Sem questões</h1><p>Ainda não há questões desta matéria.</p>`;
  if (f.idx >= f.ids.length) {
    ctl.mais = () => { filaBanco = null; render(); };
    const sessao = f.ids.map((id) => S.tentativas.filter((t) => t.questao === id).at(-1)).filter(Boolean);
    return `${topo}<h1>Bloco concluído</h1><div class="card"><p style="margin:0">${sessao.filter((t) => t.correta).length} de ${sessao.length} corretas neste bloco.</p></div>
      <div class="stack"><button class="btn primary block" data-act="mais">Fazer mais 10</button><a class="btn block" href="#/questoes">Escolher outra matéria</a><a class="btn ghost block" href="#/encerrado">Encerrar por hoje</a></div>`;
  }
  const q = questao(f.ids[f.idx]);
  const t = f.tid && S.tentativas.find((x) => x.id === f.tid);
  ctl.responder = (form) => {
    const r = lerResposta(form);
    const tt = st.registrarTentativa(S, q, { escolha: r.escolha, confianca: r.confianca, duracaoMs: r.duracaoMs, data: hoje(), quando: new Date().toISOString(), contexto: 'banco' });
    f.tid = tt.id; focarApos = 'correcao'; salvar(); render();
  };
  ctl.proxima = () => { f.idx += 1; f.tid = null; render(); };
  ligarCausa(liberarContinuar);
  const podeSeguir = t && (t.correta || t.causa);
  return `${topo}<h1 class="sr-only">Praticar questões</h1>
    ${questaoHTML(q, { chave: `banco-${q.id}`, tentativa: t })}
    ${t ? `${!podeSeguir ? '<p class="hint hint-causa">Escolha a causa do erro para continuar.</p>' : ''}<div class="bottom-cta"><div class="inner"><button class="btn primary" style="flex:1" data-act="proxima" ${podeSeguir ? '' : 'disabled'}>Próxima questão</button></div></div>` : ''}`;
}

// ---------- CATÁLOGO DE PROVAS ----------
function viewProvas() {
  const ba = PROVAS[0];
  const porDisc = DISCIPLINAS.map((dd) => ({ dd, itens: QUESTOES_ESPELHO.filter((q) => q.disciplina === dd.id) })).filter((x) => x.itens.length);
  return `<p style="margin:0 0 .6rem"><a href="#/simulados" class="btn ghost small" style="padding-left:0">← Simulados</a></p>
  <h1>Provas anteriores</h1>
  <p class="muted">Provas de SEFAZ de vários estados. A Central não reproduz os cadernos originais: cada prova vira questões autorais no mesmo assunto, com gabarito e comentário de todas as alternativas.</p>
  ${PROVAS.map((p) => `<section class="card ${p.espelho === 'disponivel' ? 'destaque' : ''}">
    <div class="split"><span class="kicker">${esc(p.banca)} · ${p.ano} · ${esc(p.orgao)}</span>${p.espelho === 'disponivel' ? `<span class="tag ok">${p.parcial ? 'Espelho parcial' : 'Espelho disponível'}</span>` : '<span class="tag">Próximo lote</span>'}</div>
    <h2 style="margin:.3rem 0 .3rem;font-size:1.25rem">${esc(p.cargo)}</h2>
    <p class="small muted" style="margin:0">${esc(p.formato)}${p.anuladas ? ` · anuladas no gabarito definitivo: ${p.anuladas.join(', ')}` : ''}</p>
    ${p.nota ? `<p class="small" style="margin:.4rem 0 0">${esc(p.nota)}</p>` : ''}
    ${p.espelho === 'disponivel' ? (p.id === 'sefaz-ba-2022-ti' ? '<a class="btn primary small" style="margin-top:.7rem" href="#/simulados/espelho">Fazer o simulado espelho</a>' : `<a class="btn primary small" style="margin-top:.7rem" href="#/questoes/praticar?p=${p.id}">Praticar as ${todasQuestoes().filter((qq) => qq.origem?.prova === p.id).length} questões</a>`) : ''}
    ${p.fonte ? `<p class="small" style="margin:.6rem 0 0"><a href="${p.fonte}" target="_blank" rel="noopener">Página oficial da banca</a></p>` : ''}
  </section>`).join('')}
  <h2>Mapa de assuntos · ${esc(ba.orgao)} ${ba.ano} (TI)</h2>
  <p class="small muted">O que a banca cobrou em cada disciplina, questão a questão. Não há pesos oficiais por subtema: o mapa mostra uma prova, não uma regra.</p>
  ${porDisc.map(({ dd, itens }) => `<details class="card"><summary>${esc(dd.nome)} · ${itens.length} ${itens.length === 1 ? 'questão' : 'questões'}</summary>
    <ul class="clean list">${itens.map((q) => `<li class="small"><strong>Q${q.origem.questao}</strong> · ${esc(q.origem.tema)}${ba.anuladas.includes(q.origem.questao) ? ' <span class="tag warn">anulada</span>' : ''}</li>`).join('')}</ul></details>`).join('')}`;
}

function viewDiscursiva(id) {
  const dq = discursiva(id);
  if (!dq) return '<h1>Discursiva não encontrada</h1>';
  const rasc = S.rascunhos[id] || '';
  const envio = [...S.discursivas].reverse().find((x) => x.discursiva === id && !x.fechada);
  ctl.sair = () => { salvar('Rascunho salvo.'); location.hash = '#/simulados'; };
  const topo = `<div class="sessao-top"><button class="btn small" data-act="sair">Pausar e sair</button><span class="etapa">Treino de discursiva</span></div>`;
  const cab = `<h1>Discursiva · Banco de dados</h1><p><span class="tag info">Treino · rubrica pedagógica</span> ${statusTag(dq.status)}</p>
    <div class="card"><h2 style="margin-top:0">Enunciado</h2><p style="margin:0">${esc(dq.enunciado)}</p></div>`;
  if (!envio) {
    ctl.rascunho = (el) => { S.rascunhos[id] = el.value; contar(el.value); clearTimeout(ctl._t); ctl._t = setTimeout(() => salvar(), 600); };
    const contar = (v) => { const el = document.getElementById('cont'); if (el) el.textContent = `${v.length} caracteres · ${v ? v.split('\n').length : 0} linhas digitadas`; };
    ctl.enviar = () => {
      const texto = S.rascunhos[id] || '';
      if (texto.trim().length < 80) { toast('Escreva um pouco mais antes de enviar (mínimo de 80 caracteres).'); return; }
      S.discursivas.push({ id: st.uid('d'), discursiva: id, texto, enviadaEm: new Date().toISOString(), data: hoje(), autoavaliacao: null, pontos: null });
      salvar(); render();
    };
    return `${topo}${cab}
      <label class="field" for="resp">Sua resposta</label>
      <textarea id="resp" data-input="rascunho" rows="14" aria-describedby="cont">${esc(rasc)}</textarea>
      <p class="hint" id="cont">${rasc.length} caracteres · ${rasc ? rasc.split('\n').length : 0} linhas digitadas</p>
      <p class="small muted">Limite do enunciado: ${dq.limiteLinhas} linhas manuscritas (aproximação). Salvo automaticamente.</p>
      <button class="btn primary block" data-act="enviar">Enviar para autoavaliação</button>
      <p class="small muted" style="margin-top:.6rem">A resposta-modelo só aparece depois do envio.</p>`;
  }
  const marc = envio.marcados || {};
  const calc = () => dq.rubrica.reduce((s, c) => { const n = c.itens.filter((_, i) => marc[`${c.id}-${i}`]).length; return s + Math.round((c.max * n / c.itens.length) * 2) / 2; }, 0);
  ctl.marcar = (el) => { marc[el.value] = el.checked; envio.marcados = marc; salvar(); const out = document.getElementById('pts'); if (out) out.textContent = `${calc()} de 25`; };
  ctl.finalizar = () => { envio.autoavaliacao = { ...marc }; envio.pontos = calc(); salvar('Autoavaliação registrada.'); render(); };
  ctl.novaTentativa = () => { envio.fechada = true; S.rascunhos[id] = ''; salvar(); render(); };
  return `${topo}${cab}
    <h2>Sua resposta</h2><pre class="text card">${esc(envio.texto)}</pre>
    <h2>Autoavaliação</h2>
    <p class="aviso">Rubrica pedagógica deste aplicativo, não os critérios oficiais de correção. A pontuação é uma estimativa para orientar o treino, não uma nota oficial.</p>
    ${dq.rubrica.map((c) => `<fieldset class="card"><legend>${esc(c.nome)} (até ${c.max})</legend>
      ${c.itens.map((it, i) => `<label class="opt"><input type="checkbox" value="${c.id}-${i}" data-change="marcar" ${marc[`${c.id}-${i}`] ? 'checked' : ''} ${envio.autoavaliacao ? 'disabled' : ''}><span>${esc(it)}</span></label>`).join('')}</fieldset>`).join('')}
    <p>Estimativa pedagógica: <strong id="pts">${calc()} de 25</strong></p>
    ${envio.autoavaliacao ? `<h2>Resposta-modelo</h2><div class="card"><pre class="text">${esc(dq.modelo)}</pre></div>
      <p class="small muted">A resposta-modelo é uma referência possível, não a única correta.</p>
      <div class="stack"><button class="btn block" data-act="novaTentativa">Reescrever do zero</button><a class="btn primary block" href="#/encerrado">Encerrar por hoje</a></div>`
    : '<button class="btn primary block" data-act="finalizar">Concluir autoavaliação e ver resposta-modelo</button>'}`;
}

// ---------- CADERNO ----------
function viewCaderno(aba) {
  const { query } = rota();
  const topicoPre = query.get('topico') || '';
  const todos = DISCIPLINAS.flatMap((d) => d.topicos.map((t) => ({ ...t, disc: d.nome })));
  const opcoes = (sel) => todos.map((t) => `<option value="${t.id}" ${t.id === sel ? 'selected' : ''}>${esc(t.id)} — ${esc(t.titulo)}</option>`).join('');

  ctl.salvarNota = (f) => {
    const fd = new FormData(f);
    const nota = Object.fromEntries(['topico', 'explicacao', 'exemplo', 'regra', 'excecao', 'pergunta'].map((k) => [k, String(fd.get(k) || '').trim()]));
    if (!nota.explicacao) { toast('Escreva ao menos a explicação com suas palavras.'); return; }
    const editId = f.dataset.edit;
    if (editId) Object.assign(S.notas.find((n) => n.id === editId), nota, { atualizadaEm: new Date().toISOString() });
    else S.notas.push({ id: st.uid('n'), ...nota, criadaEm: new Date().toISOString() });
    salvar('Nota salva.'); location.hash = '#/caderno?aba=notas';
  };
  ctl.removerNota = (el) => { if (!confirm('Remover esta nota? Esta ação não pode ser desfeita.')) return; S.notas = S.notas.filter((n) => n.id !== el.dataset.id); salvar('Nota removida.'); render(); };
  ctl.editarNota = (el) => { ctl._edit = el.dataset.id; renderForm(); };
  ctl.salvarCorrecao = (f) => { const e = S.erros.find((x) => x.id === f.dataset.id); e.correcao = String(new FormData(f).get('correcao') || ''); salvar('Correção salva.'); render(); };
  ctl.causaErro = (el) => { const e = S.erros.find((x) => x.id === el.dataset.id); if (el.value) st.classificarErro(S, e.tentativa, el.value); salvar('Causa atualizada.'); };
  ctl.exportarMd = () => baixar(`caderno-${hoje()}.md`, cadernoMarkdown(), 'text/markdown');
  ctl.novaNota = () => { ctl._edit = null; renderForm(); };

  function renderForm() {
    const n = ctl._edit ? S.notas.find((x) => x.id === ctl._edit) : { topico: topicoPre };
    document.getElementById('form-area').innerHTML = formNota(n);
    document.getElementById('f-topico').focus();
  }
  const formNota = (n) => `<form class="card" data-form="salvarNota" ${n.id ? `data-edit="${n.id}"` : ''}>
    <h2 style="margin-top:0">${n.id ? 'Editar nota' : 'Nova nota'}</h2>
    <label class="field" for="f-topico">Tópico</label><select id="f-topico" name="topico">${opcoes(n.topico)}</select>
    ${[['explicacao', 'Explicação com suas palavras*'], ['exemplo', 'Exemplo'], ['regra', 'Regra ou fundamento'], ['excecao', 'Exceção'], ['pergunta', 'Pergunta de memória (para se testar depois)']].map(([k, lbl]) => `<p><label class="field" for="f-${k}">${lbl}</label><textarea id="f-${k}" name="${k}" rows="3">${esc(n[k] || '')}</textarea></p>`).join('')}
    <p class="hint">Evite cópia extensa: reescrever com suas palavras ajuda a lembrar.</p>
    <button class="btn primary block" type="submit">Salvar nota</button></form>`;

  const tabs = `<div class="tabs" role="group" aria-label="Seções do caderno"><a class="btn small" href="#/caderno?aba=notas" aria-pressed="${aba === 'notas'}">Notas (${S.notas.length})</a><a class="btn small" href="#/caderno?aba=erros" aria-pressed="${aba === 'erros'}">Erros (${S.erros.length})</a></div>`;
  let corpo;
  if (aba === 'erros') {
    corpo = S.erros.length === 0 ? '<div class="card"><p style="margin:0">Nenhum erro registrado. Quando errar uma questão, ela aparece aqui com a causa e espaço para a correção.</p></div>'
      : `<ul class="clean">${[...S.erros].reverse().map((e) => {
        const q = questao(e.questao); const t = S.tentativas.find((x) => x.id === e.tentativa); const gab = q.alternativas.findIndex((a) => a.correta);
        return `<li class="card"><p class="small muted">${fmtDate(e.data)} · ${esc(e.topico)} · ${({ mini: 'minissimulado', licao: 'lição', revisao: 'revisão' })[t?.contexto] || ''}</p>
          <p>${esc(q.enunciado)}</p>
          <p class="small">Sua resposta: <strong>${LETRAS[t.escolha]})</strong> ${esc(q.alternativas[t.escolha].texto)}<br>Gabarito: <strong>${LETRAS[gab]})</strong> ${esc(q.alternativas[gab].texto)}</p>
          <p class="small muted">${esc(q.alternativas[t.escolha].comentario)}</p>
          <label class="field" for="c-${e.id}">Causa</label><select id="c-${e.id}" data-change="causaErro" data-id="${e.id}"><option value="">Não classificada</option>${Object.entries(st.CAUSAS).map(([k, v]) => `<option value="${k}" ${e.causa === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
          <form data-form="salvarCorrecao" data-id="${e.id}" style="margin-top:.6rem"><label class="field" for="r-${e.id}">Correção com suas palavras</label><textarea id="r-${e.id}" name="correcao" rows="2">${esc(e.correcao)}</textarea><button class="btn small" type="submit" style="margin-top:.4rem">Salvar correção</button></form></li>`;
      }).join('')}</ul>`;
  } else {
    corpo = `<div id="form-area">${topicoPre ? formNota({ topico: topicoPre }) : '<button class="btn primary block" data-act="novaNota">Nova nota</button>'}</div>
      ${S.notas.length === 0 ? '<p class="muted" style="margin-top:1rem">Nenhuma nota ainda.</p>' : `<ul class="clean" style="margin-top:1rem">${[...S.notas].reverse().map((n) => `<li class="card">
        <p class="small muted">${esc(n.topico)} · ${esc(topico(n.topico)?.titulo || '')}</p>
        <p>${esc(n.explicacao)}</p>
        ${n.exemplo ? `<p class="small"><strong>Exemplo:</strong> ${esc(n.exemplo)}</p>` : ''}${n.regra ? `<p class="small"><strong>Regra:</strong> ${esc(n.regra)}</p>` : ''}${n.excecao ? `<p class="small"><strong>Exceção:</strong> ${esc(n.excecao)}</p>` : ''}
        ${n.pergunta ? `<details><summary>Pergunta de memória</summary><p>${esc(n.pergunta)}</p></details>` : ''}
        <div class="row"><button class="btn small" data-act="editarNota" data-id="${n.id}">Editar</button><button class="btn small danger" data-act="removerNota" data-id="${n.id}">Remover</button></div></li>`).join('')}</ul>`}`;
  }
  return `<h1>Meu caderno</h1>${tabs}${corpo}
    <p style="margin-top:1.5rem"><button class="btn" data-act="exportarMd">Exportar caderno (.md)</button></p>`;
}

function cadernoMarkdown() {
  const linhas = [`# Meu caderno — SEFAZ-BA TI`, '', `Exportado em ${fmtDate(hoje())}.`, '', '## Notas', ''];
  for (const n of S.notas) {
    linhas.push(`### ${n.topico} — ${topico(n.topico)?.titulo || ''}`, '', n.explicacao, '');
    if (n.exemplo) linhas.push(`**Exemplo:** ${n.exemplo}`, '');
    if (n.regra) linhas.push(`**Regra:** ${n.regra}`, '');
    if (n.excecao) linhas.push(`**Exceção:** ${n.excecao}`, '');
    if (n.pergunta) linhas.push(`**Pergunta de memória:** ${n.pergunta}`, '');
  }
  linhas.push('## Erros', '');
  for (const e of S.erros) {
    const q = questao(e.questao); const t = S.tentativas.find((x) => x.id === e.tentativa); const gab = q.alternativas.findIndex((a) => a.correta);
    linhas.push(`### ${fmtDate(e.data)} — ${e.topico}`, '', q.enunciado, '', `- Minha resposta: ${LETRAS[t.escolha]}) ${q.alternativas[t.escolha].texto}`, `- Gabarito: ${LETRAS[gab]}) ${q.alternativas[gab].texto}`, `- Causa: ${st.CAUSAS[e.causa] || 'não classificada'}`, `- Correção: ${e.correcao || '—'}`, '');
  }
  return linhas.join('\n');
}

function baixar(nome, conteudo, tipo) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: `${tipo};charset=utf-8` }));
  const a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`Arquivo ${nome} gerado.`);
}

// ---------- AJUSTES ----------
function viewAjustes() {
  const a = S.ajustes; const e = S.escala;
  const opt = (name, val, lbl, atual) => `<label class="opt"><input type="radio" name="${name}" value="${val}" data-change="ajuste" ${String(atual) === String(val) ? 'checked' : ''}><span>${lbl}</span></label>`;
  ctl.ajuste = (el) => { S.ajustes[el.name] = el.name === 'fonte' || el.name === 'vozVelocidade' ? Number(el.value) : el.value; salvar('Ajuste salvo.'); aplicarAjustes(); };
  ctl.hora = (el) => { e.horaEntrada = el.value || null; salvar('Horário salvo.'); };
  ctl.minutos = (el) => { const v = Math.max(0, Math.min(600, Number(el.value) || 0)); e.minutos[el.dataset.fase] = v; salvar('Carga atualizada.'); };
  ctl.ajusteDia = (f) => { const fd = new FormData(f); const d = fd.get('data'); if (!d) return toast('Escolha a data.'); e.ajustes[d] = fd.get('fase'); salvar(`Dia ${fmtDate(d)} ajustado.`); render(); };
  ctl.removerAjuste = (el) => { delete e.ajustes[el.dataset.d]; salvar('Ajuste removido.'); render(); };
  ctl.novaAncora = (f) => { const d = new FormData(f).get('data'); if (!d) return toast('Escolha a data.'); e.ancoras = [...e.ancoras.filter((x) => x.desde !== d), { desde: d, ancora: d }]; salvar(`A partir de ${fmtDate(d)}, o ciclo recomeça com plantão diurno.`); render(); };
  ctl.removerAncora = (el) => { e.ancoras = e.ancoras.filter((x) => x.desde !== el.dataset.d); salvar('Mudança de ciclo removida.'); render(); };
  ctl.backup = () => baixar(`backup-estudos-${hoje()}.json`, JSON.stringify({ app: 'cde', versao: st.VERSAO_ESTADO, exportadoEm: new Date().toISOString(), estado: S }, null, 2), 'application/json');
  ctl.importar = async (el) => {
    const file = el.files?.[0]; if (!file) return;
    try {
      const dados = JSON.parse(await file.text());
      if (dados.app !== 'cde' || !dados.estado) throw new Error('Arquivo não reconhecido');
      if (!confirm('Substituir os dados deste perfil pelo backup? Os dados atuais deste perfil serão sobrescritos.')) return;
      S = st.migrar(dados.estado); salvar('Backup importado.'); render();
    } catch (err) { toast(`Não foi possível importar: ${err.message}`); }
  };
  ctl.apagar = () => { if (!confirm('Apagar todo o progresso deste perfil neste aparelho? Não há como desfazer. Exporte um backup antes, se quiser guardar.')) return; P.clear(); toast('Dados do perfil apagados.'); location.hash = '#/hoje'; render(); };

  const ajustesLista = Object.entries(e.ajustes).sort();
  const ancorasExtra = e.ancoras.filter((x) => x.desde !== '0000-01-01');
  return `<h1>Ajustes</h1>
  <section class="card"><h2 style="margin-top:0">Leitura</h2>
    <fieldset><legend>Tamanho do texto</legend><div class="chips">${[16, 18, 20, 22, 24].map((v) => opt('fonte', v, `${v} px`, a.fonte)).join('')}</div></fieldset>
    <fieldset><legend>Tema</legend><div class="chips">${opt('tema', 'sistema', 'Do sistema', a.tema)}${opt('tema', 'claro', 'Claro', a.tema)}${opt('tema', 'escuro', 'Escuro', a.tema)}</div></fieldset>
    <fieldset><legend>Movimento</legend><div class="chips">${opt('movimento', 'sistema', 'Do sistema', a.movimento)}${opt('movimento', 'reduzido', 'Sempre reduzido', a.movimento)}</div></fieldset>
    <fieldset><legend>Velocidade da leitura em voz alta</legend><div class="chips">${opt('vozVelocidade', 0.8, 'Lenta', a.vozVelocidade)}${opt('vozVelocidade', 1, 'Normal', a.vozVelocidade)}${opt('vozVelocidade', 1.2, 'Rápida', a.vozVelocidade)}</div></fieldset>
  </section>

  <section class="card" id="escala"><h2 style="margin-top:0">Escala de trabalho</h2>
    <p class="small muted">Ciclo de 120 h (12 h diurno · 24 h folga · 12 h noturno · 72 h folga). Âncora: ${fmtDate('2026-11-27')}, início do plantão diurno, America/Bahia.</p>
    <label class="field" for="hora">Horário de entrada no plantão (opcional)</label>
    <input id="hora" type="time" value="${esc(e.horaEntrada || '')}" data-change="hora">
    <p class="hint">Não é obrigatório: o plano funciona por dia mesmo sem o horário.</p>
    <h3>Carga sugerida por fase (minutos)</h3>
    ${['diurno', 'pre_noturno', 'pos_noturno', 'folga'].map((k) => `<p><label class="field" for="m-${k}">${FASES[k].label}</label><input id="m-${k}" type="number" min="0" max="600" step="5" value="${e.minutos[k] ?? FASES[k].minutos}" data-change="minutos" data-fase="${k}"><span class="hint">${esc(FASES[k].nota)}</span></p>`).join('')}
    <h3>Troca de plantão ou serviço extra (um dia)</h3>
    <form data-form="ajusteDia" class="stack"><label class="field" for="dia">Data</label><input id="dia" name="data" type="date" value="${hoje()}">
      <label class="field" for="fase">Como fica o dia</label><select id="fase" name="fase">${Object.entries(FASES).map(([k, f]) => `<option value="${k}">${esc(f.label)}</option>`).join('')}</select>
      <button class="btn" type="submit">Salvar ajuste do dia</button></form>
    ${ajustesLista.length ? `<ul class="clean list">${ajustesLista.map(([d, k]) => `<li class="split">${fmtDate(d)}: ${esc(FASES[k]?.label || k)} <button class="btn small ghost" data-act="removerAjuste" data-d="${d}">Remover</button></li>`).join('')}</ul>` : ''}
    <h3>Mudança permanente do ciclo</h3>
    <form data-form="novaAncora" class="stack"><label class="field" for="anc">Data em que começa um novo plantão diurno</label><input id="anc" name="data" type="date">
      <p class="hint">Daqui em diante, o ciclo é recontado a partir desta data. Datas anteriores continuam como estavam.</p>
      <button class="btn" type="submit">Recomeçar ciclo nesta data</button></form>
    ${ancorasExtra.length ? `<ul class="clean list">${ancorasExtra.map((x) => `<li class="split">A partir de ${fmtDate(x.desde)} <button class="btn small ghost" data-act="removerAncora" data-d="${x.desde}">Remover</button></li>`).join('')}</ul>` : ''}
  </section>

  <section class="card"><h2 style="margin-top:0">Lembretes</h2>
    <p><span class="tag">Planejado</span> Ainda não implementado. Quando existir, será desligado por padrão, com horários compatíveis com plantão e sono, e você escolhe se quer receber.</p></section>

  <section class="card"><h2 style="margin-top:0">Seus dados</h2>
    <p class="small muted">Tudo fica salvo neste aparelho, no navegador, separado por perfil. Nada é enviado para servidores.</p>
    <div class="stack"><button class="btn block" data-act="backup">Exportar backup completo (.json)</button>
    <label class="btn block" for="imp">Importar backup<input id="imp" type="file" accept="application/json" class="sr-only" data-change="importar"></label>
    <a class="btn block" href="#/perfis">Trocar ou criar perfil</a>
    <button class="btn danger block" data-act="apagar">Apagar dados deste perfil</button></div></section>

  <p><a href="#/sobre">Sobre, fontes e versão do edital</a></p>`;
}

// ---------- PERFIS ----------
function viewPerfis(primeiraVez) {
  const perfis = store.perfis();
  ctl.criar = (f) => {
    const nome = String(new FormData(f).get('nome') || '').trim();
    if (!nome) return toast('Informe um nome para o perfil.');
    const id = store.criarPerfil(nome); store.selecionar(id);
    location.hash = '#/hoje'; render();
  };
  ctl.usar = (el) => { encerrarSessao(); filaRevisao = null; store.selecionar(el.dataset.id); location.hash = '#/hoje'; render(); };
  ctl.remover = (el) => { if (!confirm('Remover este perfil e todos os seus dados neste aparelho? Não há como desfazer.')) return; store.removerPerfil(el.dataset.id); render(); };
  return `${primeiraVez ? capaHTML({ comBotao: false }) : '<h1>Perfis</h1>'}
  <p class="small muted">Cada perfil guarda seu próprio progresso, separado dos demais, só neste aparelho.</p>
  ${perfis.length ? `<ul class="clean card list">${perfis.map((p) => `<li class="split"><span><strong>${esc(p.nome)}</strong>${P?.id === p.id ? ' <span class="tag info">Em uso</span>' : ''}</span>
    <span class="row">${P?.id === p.id ? '' : `<button class="btn small" data-act="usar" data-id="${p.id}">Usar</button>`}<button class="btn small danger" data-act="remover" data-id="${p.id}">Remover</button></span></li>`).join('')}</ul>` : ''}
  <form class="card" data-form="criar"><label class="field" for="nome">${perfis.length ? 'Novo perfil' : 'Como quer ser chamado?'}</label>
    <input id="nome" name="nome" type="text" maxlength="40" autocomplete="nickname" required>
    <button class="btn primary block" type="submit" style="margin-top:.6rem">${perfis.length ? 'Criar perfil' : 'Começar'}</button></form>`;
}

function viewEncerrado() {
  encerrarSessao();
  const prox = Object.values(S.revisoes).sort((a, b) => a.vence.localeCompare(b.vence))[0];
  return `<h1>Até a próxima</h1><div class="card"><p>Sessão encerrada e progresso salvo.</p>${prox ? `<p style="margin:0">Próxima revisão: <strong>${relativeLabel(prox.vence, hoje())}</strong> (${fmtDate(prox.vence)}).</p>` : ''}</div><a class="btn" href="#/hoje">Voltar para Hoje</a>`;
}

// ---------- OPINIÃO (sem servidor: o texto é montado aqui e o colega escolhe como enviar) ----------
let rascunhoOpiniao = {};
function textoOpiniao(o) {
  return [
    'Opinião sobre a Central de Estudos SEFAZ-BA TI',
    o.tipo ? `Tipo: ${o.tipo}` : null,
    o.tela ? `Tela: ${o.tela}` : null,
    o.nota ? `Nota geral: ${o.nota}/5` : null,
    o.visual ? `Visual profissional: ${o.visual}` : null,
    o.licao ? `A lição ajudou a entender: ${o.licao}` : null,
    o.gostou ? `O que mais gostei: ${o.gostou}` : null,
    o.melhorar ? `Problema, sugestão ou recurso: ${o.melhorar}` : null,
    o.nome ? `— ${o.nome}` : null,
  ].filter(Boolean).join('\n');
}
function viewOpiniao() {
  const o = rascunhoOpiniao;
  const chips = (name, valores) => `<div class="chips">${valores.map((v) => `<label class="opt"><input type="radio" name="${name}" value="${esc(v)}" data-change="op" ${o[name] === v ? 'checked' : ''}><span>${esc(v)}</span></label>`).join('')}</div>`;
  ctl.op = (el) => { rascunhoOpiniao[el.name] = el.value; };
  ctl.opTxt = (el) => { rascunhoOpiniao[el.name] = el.value.trim(); };
  const pronto = () => {
    const r = rascunhoOpiniao;
    if (!r.tipo) { toast('Escolha o tipo de retorno.'); document.querySelector('input[name=tipo]')?.focus(); return null; }
    if (!r.nota && !r.gostou && !r.melhorar) { toast('Dê uma nota ou escreva um comentário.'); return null; }
    return textoOpiniao(r);
  };
  ctl.whatsapp = () => { const t = pronto(); if (t) window.open(`https://wa.me/?text=${encodeURIComponent(t)}`, '_blank', 'noopener'); };
  ctl.copiar = async () => {
    const t = pronto(); if (!t) return;
    try { await navigator.clipboard.writeText(t); toast('Texto copiado. Cole na conversa com quem te enviou o link.'); }
    catch { const ta = document.getElementById('op-texto'); ta.hidden = false; ta.value = t; ta.select(); toast('Selecione e copie o texto abaixo.'); }
  };
  return `<p style="margin:0 0 .6rem"><a href="${P ? '#/hoje' : '#/'}" class="btn ghost small" style="padding-left:0">← Voltar</a></p>
  <div class="kicker">Central de Estudos SEFAZ-BA TI</div>
  <h1>Sua opinião</h1>
  <p class="muted">Leva um minuto. Nada é enviado sozinho: no fim, você escolhe mandar pelo WhatsApp ou copiar o texto.</p>
  <form class="card" onsubmit="return false">
    <fieldset><legend>Que tipo de retorno?</legend>${chips('tipo', ['Problema encontrado', 'Sugestão de melhoria', 'Novo recurso', 'Opinião geral'])}</fieldset>
    <fieldset><legend>Em que parte? (opcional)</legend>${chips('tela', ['Hoje', 'Matérias', 'Lição', 'Revisões', 'Simulados', 'Caderno', 'Visual', 'Outra'])}</fieldset>
    <fieldset><legend>Nota geral para o projeto (opcional)</legend>${chips('nota', ['1', '2', '3', '4', '5'])}<p class="hint">1 = precisa de muito trabalho · 5 = excelente</p></fieldset>
    <fieldset><legend>O visual parece de app profissional?</legend>${chips('visual', ['Sim', 'Mais ou menos', 'Não'])}</fieldset>
    <fieldset><legend>A lição ajudou a entender o conteúdo?</legend>${chips('licao', ['Sim', 'Em parte', 'Não', 'Não fiz a lição'])}</fieldset>
    <p><label class="field" for="op-gostou">O que você mais gostou?</label><textarea id="op-gostou" name="gostou" rows="3" data-input="opTxt">${esc(o.gostou || '')}</textarea></p>
    <p><label class="field" for="op-melhorar">Descreva o problema, a sugestão ou o recurso</label><textarea id="op-melhorar" name="melhorar" rows="4" data-input="opTxt" placeholder="Ex.: na lição 2, o botão Continuar ficou escondido no celular">${esc(o.melhorar || '')}</textarea></p>
    <p style="margin:0"><label class="field" for="op-nome">Seu nome (opcional)</label><input id="op-nome" name="nome" type="text" maxlength="60" autocomplete="name" data-input="opTxt" value="${esc(o.nome || '')}"></p>
  </form>
  <div class="stack">
    <button class="btn primary block grande" data-act="whatsapp"><span>Enviar pelo WhatsApp</span><span aria-hidden="true">→</span></button>
    <button class="btn block" data-act="copiar">Copiar texto da opinião</button>
  </div>
  <label class="sr-only" for="op-texto">Texto da opinião</label><textarea id="op-texto" rows="7" hidden readonly style="margin-top:.8rem"></textarea>
  <p class="nota-rodape">${ICO.info}<span>Este formulário não guarda nem envia dados para servidores.</span></p>`;
}

function viewSobre() {
  const v = EDITAL.verificacao;
  return `<h1>Sobre e fontes</h1>
  <section class="card"><h2 style="margin-top:0">Versão do edital em uso</h2>
    <p><strong>${esc(EDITAL.titulo)}</strong></p>
    <p class="small">Publicado em ${fmtDate(EDITAL.publicacao)}; consolidado em ${fmtDate(EDITAL.consolidacao)}; banca ${esc(EDITAL.banca)}. Estado: <span class="tag warn">Histórico 2022</span></p>
    <ul>${EDITAL.fontes.map((f) => `<li><a href="${f.url}" rel="noopener" target="_blank">${esc(f.titulo)}</a>${f.local ? ` — ${esc(f.local)}` : ''}</li>`).join('')}</ul>
    <p class="small muted">O próximo concurso pode ter outra banca, outros pesos e outro programa. Quando sair novo edital, as diferenças serão apresentadas para revisão, preservando suas notas e tentativas.</p></section>
  <section class="card"><h2 style="margin-top:0">Verificação de atualização</h2>
    <p class="small">Consulta em ${fmtDate(v.consultaEm)}: ${esc(v.resultado)}</p>
    <ul>${v.fontes.map((f) => `<li><a href="${f.url}" rel="noopener" target="_blank">${esc(f.titulo)}</a></li>`).join('')}</ul></section>
  <section class="card"><h2 style="margin-top:0">Sua opinião</h2><p class="small">Conte o que achou do projeto. Leva um minuto.</p><a class="btn primary" href="#/opiniao">Dar opinião</a></section>
  <section class="card"><h2 style="margin-top:0">Conteúdo</h2>
    <p class="small">Questões e lições são autorais e identificadas como tal. Nenhuma questão de prova real foi incluída. A validação humana do conteúdo está pendente.</p>
    <p class="small">Nenhum percentual deste aplicativo é previsão de aprovação.</p>
    <p class="small">Projeto independente de estudos para o concurso, sem vínculo com a Secretaria da Fazenda da Bahia (SEFAZ-BA), a SAEB ou as bancas.</p></section>
  <section class="card"><h2 style="margin-top:0">Assinatura e cobrança</h2>
    <p class="small">${COMERCIAL.cobrancaAtiva ? '' : 'Sem cobrança, sem publicidade e sem conta remota. '}${esc(COMERCIAL.observacao)}</p></section>`;
}

// ---------- início ----------
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !simulada) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
