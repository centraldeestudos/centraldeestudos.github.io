// A turma da Central: personagens pequenos, desenhados em SVG (sem arquivos), que acompanham a trilha.
// Respiram, piscam e mexem o objeto que seguram; tocados, fazem uma pergunta relâmpago para fixar o conteúdo.
// Desenho próprio da Central de Estudos.

const PELE = { clara: '#f6c9a0', media: '#d9a066', morena: '#9a5b34', escura: '#6b3a22' };

const olhos = (cx = 32, cy = 25, dx = 6) => `<g class="olhos">
  <ellipse cx="${cx - dx}" cy="${cy}" rx="3.6" ry="4.3" fill="#fff"/><ellipse cx="${cx + dx}" cy="${cy}" rx="3.6" ry="4.3" fill="#fff"/>
  <g class="pupilas"><circle cx="${cx - dx + 0.8}" cy="${cy + 0.6}" r="2.1" fill="#1d2433"/><circle cx="${cx + dx + 0.8}" cy="${cy + 0.6}" r="2.1" fill="#1d2433"/>
  <circle cx="${cx - dx + 1.6}" cy="${cy - 0.6}" r=".7" fill="#fff"/><circle cx="${cx + dx + 1.6}" cy="${cy - 0.6}" r=".7" fill="#fff"/></g></g>`;
const boca = (cy = 33) => `<path class="boca" d="M28.5 ${cy} q3.5 3 7 0" fill="none" stroke="#7a2e1f" stroke-width="1.6" stroke-linecap="round"/>`;
const bochechas = (cy = 30) => `<circle cx="22.5" cy="${cy}" r="2.2" fill="#ff8a80" opacity=".45"/><circle cx="41.5" cy="${cy}" r="2.2" fill="#ff8a80" opacity=".45"/>`;
const pernas = (calca, tenis = '#f4f4f5') => `<rect x="24" y="60" width="6.5" height="13" rx="3" fill="${calca}"/><rect x="33.5" y="60" width="6.5" height="13" rx="3" fill="${calca}"/>
  <ellipse cx="26.5" cy="74.5" rx="5" ry="2.6" fill="${tenis}"/><ellipse cx="37.5" cy="74.5" rx="5" ry="2.6" fill="${tenis}"/>`;
const corpo = (cor, sombra) => `<path d="M20 47 q12 -7 24 0 l1 15 q-13 4 -26 0z" fill="${cor}"/><path d="M20 58 q12 4 25 0 l0 4 q-13 4 -26 0z" fill="${sombra}"/>`;

export const TURMA = {
  lia: {
    nome: 'Lia', fala: 'Bora revisar?', cor: '#22c55e',
    svg: () => `${pernas('#2563eb')}${corpo('#22c55e', '#16a34a')}
      <path d="M14 15 q2 -12 18 -12 q16 0 18 12 l0 8 q-18 -8 -36 0z" fill="#3b2314"/><circle cx="47" cy="10" r="6" fill="#3b2314"/>
      <circle cx="32" cy="26" r="15" fill="${PELE.clara}"/><path d="M17 22 q6 -12 20 -9 q9 2 11 9 q-14 -6 -31 0z" fill="#3b2314"/>
      <rect x="17" y="15" width="30" height="3.4" rx="1.7" fill="#facc15"/>
      ${olhos()}${bochechas()}${boca()}
      <g class="objeto"><path d="M19 47 l13 3 l13 -3 l0 11 l-13 3 l-13 -3z" fill="#fff"/><path d="M32 50 l0 11" stroke="#cbd5e1" stroke-width="1.2"/>
      <path d="M22 51 h7M22 54 h7M35 51 h7M35 54 h7" stroke="#94a3b8" stroke-width="1"/><circle cx="18.5" cy="52" r="3" fill="${PELE.clara}"/><circle cx="45.5" cy="52" r="3" fill="${PELE.clara}"/></g>`,
  },
  teo: {
    nome: 'Téo', fala: 'Faz a conta comigo!', cor: '#f97316',
    svg: () => `${pernas('#334155', '#ef4444')}${corpo('#f97316', '#ea580c')}
      <circle cx="32" cy="26" r="15" fill="${PELE.morena}"/>
      <g fill="#111827"><circle cx="20" cy="15" r="6"/><circle cx="27" cy="11" r="6.5"/><circle cx="35" cy="10.5" r="6.5"/><circle cx="43" cy="14" r="6"/><circle cx="46" cy="20" r="4"/><circle cx="18" cy="21" r="4"/></g>
      ${olhos()}${bochechas()}${boca()}
      <g class="objeto"><rect x="38" y="44" width="12" height="16" rx="2.5" fill="#1f2937"/><rect x="40" y="46" width="8" height="4" rx="1" fill="#a7f3d0"/>
      <g fill="#9ca3af"><circle cx="41.3" cy="53" r="1.1"/><circle cx="44" cy="53" r="1.1"/><circle cx="46.7" cy="53" r="1.1"/><circle cx="41.3" cy="56.5" r="1.1"/><circle cx="44" cy="56.5" r="1.1"/><circle cx="46.7" cy="56.5" r="1.1" fill="#f97316"/></g>
      <circle cx="38.5" cy="55" r="3" fill="${PELE.morena}"/></g>`,
  },
  graca: {
    nome: 'Dona Graça', fala: 'Olha esse detalhe!', cor: '#a855f7',
    svg: () => `${pernas('#4c1d95', '#1f2937')}${corpo('#a855f7', '#9333ea')}
      <circle cx="32" cy="8" r="7" fill="#d1d5db"/><path d="M16 22 q2 -14 16 -14 q14 0 16 14 q-16 -5 -32 0z" fill="#d1d5db"/>
      <circle cx="32" cy="26" r="15" fill="${PELE.media}"/><path d="M17 21 q8 -9 30 0 q-15 -4 -30 0z" fill="#e5e7eb"/>
      ${olhos()}<g fill="none" stroke="#7c3aed" stroke-width="1.5"><circle cx="26" cy="25" r="5"/><circle cx="38" cy="25" r="5"/><path d="M31 25 h2"/></g>${bochechas(31)}${boca(34)}
      <g class="objeto"><circle cx="16" cy="46" r="6.5" fill="#bae6fd" opacity=".75" stroke="#78350f" stroke-width="2"/><path d="M20.5 50.5 l5 5" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
      <circle cx="25.5" cy="55.5" r="3" fill="${PELE.media}"/></g>`,
  },
  bit: {
    nome: 'Bit', fala: 'Bip! Pergunta nova!', cor: '#38bdf8',
    svg: () => `<rect x="24" y="61" width="6" height="11" rx="3" fill="#64748b"/><rect x="34" y="61" width="6" height="11" rx="3" fill="#64748b"/>
      <ellipse cx="27" cy="74" rx="5" ry="2.5" fill="#334155"/><ellipse cx="37" cy="74" rx="5" ry="2.5" fill="#334155"/>
      <rect x="19" y="45" width="26" height="18" rx="6" fill="#38bdf8"/><rect x="19" y="57" width="26" height="6" rx="3" fill="#0ea5e9"/><circle cx="32" cy="52" r="3" fill="#facc15"/>
      <path class="antena" d="M32 10 v-6" stroke="#64748b" stroke-width="2"/><circle class="antena" cx="32" cy="3.5" r="2.6" fill="#f43f5e"/>
      <rect x="15" y="10" width="34" height="30" rx="10" fill="#e2e8f0"/><rect x="19" y="14" width="26" height="21" rx="7" fill="#0f172a"/>
      <g class="olhos"><rect x="23.5" y="20" width="5" height="8" rx="2.5" fill="#22d3ee"/><rect x="35.5" y="20" width="5" height="8" rx="2.5" fill="#22d3ee"/></g>
      <path class="boca" d="M28.5 31 q3.5 2.4 7 0" fill="none" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round"/>
      <g class="objeto"><circle cx="50" cy="44" r="5.5" fill="#fde047"/><rect x="47.8" y="49" width="4.4" height="4" rx="1" fill="#94a3b8"/><path d="M50 36 v-3M56 38 l2 -2M44 38 l-2 -2" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="44" y="50" width="6" height="5" rx="2.5" fill="#e2e8f0"/></g>`,
  },
};

export const NOMES_TURMA = Object.keys(TURMA);

// Volume 3D: cada cor vira um gradiente com luz no alto à esquerda e sombra embaixo à direita.
const SEM_VOLUME = new Set(['#fff', '#1d2433']);
function tom(hex, f) {
  const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255];
  return `#${c.map((x) => Math.round(f > 0 ? x + (255 - x) * f : x * (1 + f)).toString(16).padStart(2, '0')).join('')}`;
}
function comVolume(markup) {
  const cores = new Set();
  const corpo = markup.replace(/fill="(#[0-9a-f]{6}|#[0-9a-f]{3})"/gi, (m, c) => {
    const hex = c.length === 4 ? `#${[...c.slice(1)].map((x) => x + x).join('')}` : c.toLowerCase();
    if (SEM_VOLUME.has(c.toLowerCase()) || hex === '#000000') return m;
    cores.add(hex); return `fill="url(#v${hex.slice(1)})"`;
  });
  const defs = [...cores].map((h) => `<radialGradient id="v${h.slice(1)}" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="${tom(h, 0.42)}"/><stop offset=".5" stop-color="${h}"/><stop offset="1" stop-color="${tom(h, -0.38)}"/></radialGradient>`).join('');
  return `<defs>${defs}</defs>${corpo}`;
}

// SVG do personagem; `classe` escolhe a animação (parado, comemora, triste).
export function personagemSVG(id, { tamanho = 56, classe = '', rotulo = true } = {}) {
  const p = TURMA[id] || TURMA.lia;
  return `<svg class="personagem p-${id} ${classe}" viewBox="0 0 64 78" width="${tamanho}" height="${Math.round(tamanho * 78 / 64)}" ${rotulo ? `role="img" aria-label="${p.nome}"` : 'aria-hidden="true"'}>
    <ellipse class="sombra" cx="32" cy="76" rx="17" ry="2.6" fill="#000" opacity=".28"/><g class="corpo">${comVolume(p.svg())}
    <ellipse cx="26" cy="17" rx="5.5" ry="3" fill="#fff" opacity=".28" transform="rotate(-25 26 17)"/></g></svg>`;
}

// Escolhe o personagem de uma posição da trilha (sempre o mesmo para a mesma posição).
export const personagemDaPosicao = (i) => NOMES_TURMA[i % NOMES_TURMA.length];
