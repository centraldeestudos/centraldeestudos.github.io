// Resumo de véspera (item 7 do roteiro): uma página por assunto, para ler na véspera da prova.
// Cada assunto: cai (o que mais cai, estilo FGV), numeros (prazos, números e listas), pegadinhas e base (artigos-chave).
// Os artigos citados aqui precisam constar das aulas ou das questões da matéria (tests/vespera.test.js confere).
// Tudo "em revisão": nada foi validado por revisor humano.
import { VESPERA_TI } from './ti.js';
import { VESPERA_TRIB } from './trib.js';
import { VESPERA_CONT } from './cont.js';
import { VESPERA_LTBA } from './ltba.js';
import { VESPERA_PORT } from './port.js';
import { VESPERA_CONST } from './const.js';
import { VESPERA_ADM } from './adm.js';
import { VESPERA_RLM } from './rlm.js';
import { VESPERA_GEST } from './gest.js';
import { VESPERA_EST } from './est.js';
import { VESPERA_IGUAL } from './igual.js';

export const VESPERA = { ...VESPERA_TI, ...VESPERA_TRIB, ...VESPERA_CONT, ...VESPERA_LTBA, ...VESPERA_PORT, ...VESPERA_CONST, ...VESPERA_ADM, ...VESPERA_RLM, ...VESPERA_GEST, ...VESPERA_EST, ...VESPERA_IGUAL };
export const SECOES_VESPERA = [['cai', 'O que mais cai'], ['numeros', 'Números, prazos e listas'], ['pegadinhas', 'Pegadinhas de prova'], ['base', 'Base legal e referências']];
export const vespera = (topicoId) => VESPERA[topicoId] || null;
export const tamanhoVespera = (r) => SECOES_VESPERA.reduce((t, [k]) => t + (r[k] || []).join('').length, 0);
