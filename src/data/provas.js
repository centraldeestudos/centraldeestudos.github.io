// Catálogo das provas anteriores enviadas pelo responsável (PDFs locais, não publicados aqui).
// Os cadernos originais NÃO são reproduzidos na Central; o que existe são questões autorais "espelho"
// (mesmo assunto, texto e situação próprios) e o mapa de assuntos.
export const PROVAS = [
  {
    id: 'sefaz-ba-2022-ti', estado: 'BA', orgao: 'SEFAZ-BA', banca: 'FGV', ano: 2022,
    cargo: 'Agente de Tributos Estaduais — Tecnologia da Informação',
    formato: '70 questões objetivas (5 alternativas) + 1 discursiva', anuladas: [9, 20, 50],
    espelho: 'disponivel', prioridade: 1,
    fonte: 'https://conhecimento.fgv.br/concursos/saebba22',
    nota: 'Prova da área de TI do edital de 2022, a matriz que a Central segue.',
  },
  {
    id: 'sefaz-ba-2022-at', estado: 'BA', orgao: 'SEFAZ-BA', banca: 'FGV', ano: 2022,
    cargo: 'Agente de Tributos Estaduais — Administração Tributária',
    formato: '70 questões objetivas + 1 discursiva', espelho: 'disponivel', parcial: true, prioridade: 2,
    fonte: 'https://conhecimento.fgv.br/concursos/saebba22',
    nota: 'As Q1–Q35 são idênticas às da prova de TI (já no simulado espelho). Espelhadas aqui: Informática (Q61–Q65) e Raciocínio Lógico (Q66–Q70). Legislação Tributária (Q36–Q60) é de outra área e fica fora da matriz de TI.',
  },
  {
    id: 'sefaz-ba-2022-af', estado: 'BA', orgao: 'SEFAZ-BA', banca: 'FGV', ano: 2022,
    cargo: 'Agente de Tributos Estaduais — Administração e Finanças',
    formato: '70 questões objetivas + 1 discursiva', espelho: 'disponivel', parcial: true, prioridade: 2,
    fonte: 'https://conhecimento.fgv.br/concursos/saebba22',
    nota: 'As Q1–Q35 são idênticas às da prova de TI (já no simulado espelho). Espelhadas aqui: Informática (Q66–Q70). Finanças Públicas, Orçamento, Matemática Financeira e Contabilidade Pública são de outra área.',
  },
  {
    id: 'sefaz-ma-2016-ti', estado: 'MA', orgao: 'SEFAZ-MA', banca: 'FCC', ano: 2016,
    cargo: 'Técnico da Receita Estadual — Tecnologia da Informação',
    formato: 'Provas P1 (gerais) e P2 (específicos)', espelho: 'disponivel', parcial: true, prioridade: 1,
    nota: 'Espelho de 35 questões da P2: Contabilidade (Q36 a Q45) e Informática (Q46 a Q70). Tributário e legislação do Maranhão ficam fora, pois não fazem parte da matriz da Bahia.',
  },
  {
    id: 'sefaz-ma-2016-arrec', estado: 'MA', orgao: 'SEFAZ-MA', banca: 'FCC', ano: 2016,
    cargo: 'Técnico da Receita Estadual — Arrecadação e Fiscalização de Mercadorias em Trânsito',
    formato: 'Provas P1 (gerais) e P2 (específicos)', espelho: 'planejado', prioridade: 3,
  },
  {
    id: 'sefaz-rj-2011-af', estado: 'RJ', orgao: 'SEFAZ-RJ', banca: 'FGV', ano: 2011,
    cargo: 'Auditor Fiscal da Receita Estadual (concurso 2010)',
    formato: 'Provas 1 e 2 (dias diferentes)', espelho: 'disponivel', parcial: true, prioridade: 3,
    nota: 'Mesma banca da SEFAZ-BA 2022 (FGV). Espelhadas 16 questões da Prova 1 que pertencem à matriz de TI: Informática e Gestão (Noções de Administração e de Informática) e Estatística. Próximos passos possíveis: Português, Constitucional e Administrativo (Prova 1), Tributário e Contabilidade (Prova 2).',
  },
  {
    id: 'sefaz-rs-2013-ae', estado: 'RS', orgao: 'SEFAZ-RS', banca: 'FUNDATEC', ano: 2013,
    cargo: 'Auditor do Estado', formato: 'Bloco 1 (5 alternativas)', espelho: 'planejado', prioridade: 4,
  },
  {
    id: 'sefaz-rs-2019-afre', estado: 'RS', orgao: 'SEFAZ-RS', banca: 'Cebraspe', ano: 2019,
    cargo: 'Auditor-Fiscal da Receita Estadual', formato: 'Questões de múltipla escolha', espelho: 'planejado', prioridade: 4,
  },
  {
    id: 'sefaz-al-2020-afre', estado: 'AL', orgao: 'SEFAZ-AL', banca: 'Cebraspe', ano: 2020,
    cargo: 'Auditor Fiscal da Receita Estadual', formato: 'Itens de certo ou errado', espelho: 'planejado', prioridade: 4,
  },
  {
    id: 'sefaz-sp-2010-tefe', estado: 'SP', orgao: 'SEFAZ-SP', banca: 'FCC', ano: 2010,
    cargo: 'Técnico da Fazenda Estadual (concurso: 80 questões; progressão: 50 questões)',
    formato: '5 alternativas', espelho: 'planejado', prioridade: 4,
  },
];
