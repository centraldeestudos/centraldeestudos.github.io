import { GERAIS_1 } from './gerais-1.js';
import { GERAIS_2 } from './gerais-2.js';
import { ESPECIFICOS } from './especificos.js';

// 70 questões, na mesma ordem e distribuição da prova SEFAZ-BA 2022 (TI).
export const QUESTOES_ESPELHO = [...GERAIS_1, ...GERAIS_2, ...ESPECIFICOS]
  .sort((a, b) => a.origem.questao - b.origem.questao);
