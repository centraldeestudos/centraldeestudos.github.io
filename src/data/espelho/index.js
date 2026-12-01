import { GERAIS_1 } from './gerais-1.js';
import { GERAIS_2 } from './gerais-2.js';
import { ESPECIFICOS } from './especificos.js';
import { LOTE_MA16_TI } from './ma2016-ti.js';
import { LOTE_MA16_CONT } from './ma2016-cont.js';
import { LOTE_BA22_AREAS } from './ba2022-areas.js';
import { LOTE_RJ11 } from './rj2011.js';
import { LOTE_RJ11_DIR_PORT } from './rj2011-p1-direito-port.js';
import { LOTE_RJ11_P2 } from './rj2011-p2.js';
import { LOTE_MA16_P1 } from './ma2016-p1.js';
import { LOTE_RS19_TI } from './rs2019-ti.js';
import { LOTE_RS19_RLM } from './rs2019-rlm.js';
import { LOTE_RS19_PORT } from './rs2019-port.js';
import { LOTE_RS19_B2_CONT_DIR } from './rs2019-b2-cont-dir.js';
import { LOTE_RS19_B2_TRIB } from './rs2019-b2-trib.js';
import { LOTE_SP10 } from './sp2010.js';

// 70 questões, na mesma ordem e distribuição da prova SEFAZ-BA 2022 (TI).
export const QUESTOES_ESPELHO = [...GERAIS_1, ...GERAIS_2, ...ESPECIFICOS]
  .sort((a, b) => a.origem.questao - b.origem.questao);

// Lotes de outras provas (entram no banco de questões, não no simulado espelho da Bahia).
export const LOTES_EXTRA = [...LOTE_BA22_AREAS, ...LOTE_MA16_CONT, ...LOTE_MA16_TI, ...LOTE_RJ11, ...LOTE_RJ11_DIR_PORT, ...LOTE_RJ11_P2, ...LOTE_MA16_P1, ...LOTE_RS19_TI, ...LOTE_RS19_RLM, ...LOTE_RS19_PORT, ...LOTE_RS19_B2_CONT_DIR, ...LOTE_RS19_B2_TRIB, ...LOTE_SP10];
