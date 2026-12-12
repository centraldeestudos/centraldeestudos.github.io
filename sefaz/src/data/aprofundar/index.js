// Aprofundamento das aulas do modo econômico: mais explicação em cada camada, mais exemplos,
// mais um jeito de explicar, mais erros frequentes e um segundo exemplo resolvido.
// Formato de cada entrada: { zero, melhor, prova, alternativas, exemplos, erros: [[erro, correção]],
//   resolvido2: { enunciado, passos }, referencias: [ref] }. Tudo é somado ao que a aula já tem.
import { APROF_EST } from './est.js';
import { APROF_RLM } from './rlm.js';
import { APROF_CONT } from './cont.js';
import { APROF2_EST_RLM_CONT } from './extra-est-rlm-cont.js';
import { APROF3_EST_RLM_CONT } from './extra2-est-rlm-cont.js';
import { APROF_PORT } from './port.js';
import { APROF_CONST } from './const.js';
import { APROF_ADM } from './adm.js';
import { APROF_TRIB } from './trib.js';
import { APROF_IGUAL } from './igual.js';
import { APROF_GEST } from './gest.js';
import { APROF_LTBA } from './ltba.js';

// Junta várias rodadas de aprofundamento da mesma aula, somando as listas.
export function juntarMapas(...mapas) {
  const out = {};
  for (const m of mapas) for (const [id, x] of Object.entries(m)) {
    const y = (out[id] = out[id] || {});
    for (const [k, v] of Object.entries(x)) y[k] = Array.isArray(v) ? [...(y[k] || []), ...v] : typeof v === 'number' ? (y[k] || 0) + v : v;
  }
  return out;
}

export const APROFUNDAR = juntarMapas(APROF_EST, APROF_RLM, APROF_CONT, APROF2_EST_RLM_CONT, APROF3_EST_RLM_CONT, APROF_PORT, APROF_CONST, APROF_ADM, APROF_TRIB, APROF_IGUAL, APROF_GEST, APROF_LTBA);

export function aplicarAprofundamento(aulas, mapa = APROFUNDAR) {
  for (const a of aulas) {
    const x = mapa[a.id];
    if (!x) continue;
    for (const k of ['zero', 'melhor', 'prova']) if (x[k]) a.camadas[k] = [...a.camadas[k], ...x[k]];
    if (x.alternativas) a.explicacoesAlternativas = [...a.explicacoesAlternativas, ...x.alternativas];
    if (x.exemplos) a.exemplos = [...a.exemplos, ...x.exemplos];
    if (x.erros) a.errosFrequentes = [...a.errosFrequentes, ...x.erros];
    if (x.resolvido2) a.exemploResolvido2 = x.resolvido2;
    if (x.referencias) a.referencias = [...a.referencias, ...x.referencias];
    if (x.duracaoExtra) a.duracaoMin += x.duracaoExtra;
  }
}
