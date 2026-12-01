// Escala de 120 h: 12 h diurno → 24 h folga → 12 h noturno → 72 h folga.
// Começando o diurno no dia 0 (hora H), por dia de calendário:
//   dia 0: plantão diurno
//   dia 1: folga; o plantão noturno começa no fim do dia (H+36)
//   dia 2: saída do noturno pela manhã (H+48), depois descanso
//   dias 3 e 4: folga completa
// Depois o ciclo recomeça (dia 5 = novo diurno). Não depende de dia da semana.
import { addDays, diffDays } from './dates.js';

export const FASES = {
  diurno: { curto: 'Diurno', label: 'Plantão diurno', minutos: 20, nota: 'Fora das obrigações profissionais.' },
  pre_noturno: { curto: 'Noturno (noite)', label: 'Folga · plantão noturno à noite', minutos: 60, nota: 'Até 60 min, se estiver descansado.' },
  pos_noturno: { curto: 'Pós-noturno', label: 'Saída do plantão noturno', minutos: 30, opcional: true, nota: 'Opcional, só depois de recuperar o sono.' },
  folga: { curto: 'Folga', label: 'Folga completa', minutos: 180, nota: '3 h líquidas, em blocos.' },
  servico_extra: { curto: 'Extra', label: 'Serviço extra', minutos: 0, opcional: true, nota: 'Estudo opcional; descanso tem prioridade.' },
  livre: { curto: 'Ajustado', label: 'Dia ajustado', minutos: 60, nota: 'Carga definida por você.' },
};

export const SEQUENCIA = ['diurno', 'pre_noturno', 'pos_noturno', 'folga', 'folga'];
export const ANCORA_PADRAO = { desde: '0000-01-01', ancora: '2026-11-27' };

export function defaultSchedule() {
  return {
    ancoras: [ANCORA_PADRAO], // mudanças permanentes de ciclo: a partir de `desde`, conta a partir de `ancora`
    ajustes: {}, // { 'YYYY-MM-DD': chaveDaFase } — trocas pontuais e serviços extras
    horaEntrada: null, // 'HH:MM' quando informado
    minutos: {}, // sobrescreve minutos por fase
  };
}

function ancoraPara(date, schedule) {
  const lista = [...(schedule.ancoras || [ANCORA_PADRAO])].sort((a, b) => a.desde.localeCompare(b.desde));
  let atual = lista[0];
  for (const a of lista) if (a.desde <= date) atual = a;
  return atual.ancora;
}

export function cicloIndex(date, schedule) {
  const n = diffDays(ancoraPara(date, schedule), date);
  return ((n % 5) + 5) % 5;
}

export function faseDoDia(date, schedule = defaultSchedule()) {
  const ajuste = schedule.ajustes?.[date];
  const chave = ajuste || SEQUENCIA[cicloIndex(date, schedule)];
  const base = FASES[chave];
  const minutos = schedule.minutos?.[chave] ?? base.minutos;
  return { date, chave, ...base, minutos, ajustado: Boolean(ajuste), indice: cicloIndex(date, schedule) };
}

export function projetar(inicio, dias, schedule) {
  return Array.from({ length: dias }, (_, i) => faseDoDia(addDays(inicio, i), schedule));
}

// Janela do ciclo de 5 dias que contém `date` (segundo a âncora vigente).
export function janelaDoCiclo(date, schedule) {
  const inicio = addDays(date, -cicloIndex(date, schedule));
  const dias = projetar(inicio, 5, schedule);
  return { inicio, fim: addDays(inicio, 4), dias, minutosPlanejados: dias.reduce((s, d) => s + d.minutos, 0) };
}
