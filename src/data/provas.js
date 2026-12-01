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
    id: 'sefaz-ma-2016-ti', estado: 'MA', orgao: 'SEFAZ-MA', banca: 'FCC', ano: 2016, rotulo: 'SEFAZ-MA 2016 · P2',
    cargo: 'Técnico da Receita Estadual — Tecnologia da Informação (Conhecimentos Específicos)',
    formato: 'Prova P2 de 2 (Contabilidade, Tributário, legislação do MA e Informática)', espelho: 'disponivel', parcial: true, prioridade: 1,
    nota: 'Espelho de 35 questões da P2: Contabilidade (Q36 a Q45) e Informática (Q46 a Q70). Tributário e legislação do Maranhão ficam fora, pois não fazem parte da matriz da Bahia.',
  },
  {
    id: 'sefaz-ma-2016-ti-p1', estado: 'MA', orgao: 'SEFAZ-MA', banca: 'FCC', ano: 2016, rotulo: 'SEFAZ-MA 2016 · P1',
    cargo: 'Técnico da Receita Estadual — Tecnologia da Informação (Conhecimentos Gerais)',
    formato: 'Prova P1 de 2 (Português, Inglês, Matemática e RLM, Direito Administrativo, Empresarial, Constitucional, Civil e Penal)', espelho: 'disponivel', parcial: true, prioridade: 1,
    nota: 'Espelhadas 27 questões que pertencem à matriz de TI: Português (7), Raciocínio Lógico-Matemático (10), Direito Administrativo (5), Constitucional (4) e relações internacionais da CF (1). Inglês, Empresarial, Civil, Penal e a lei estadual do Maranhão ficam fora.',
  },
  {
    id: 'sefaz-ma-2016-arrec', estado: 'MA', orgao: 'SEFAZ-MA', banca: 'FCC', ano: 2016,
    cargo: 'Técnico da Receita Estadual — Arrecadação e Fiscalização de Mercadorias em Trânsito',
    formato: 'Provas P1 (gerais) e P2 (específicos)', espelho: 'planejado', prioridade: 3,
  },
  {
    id: 'sefaz-rj-2011-af', estado: 'RJ', orgao: 'SEFAZ-RJ', banca: 'FGV', ano: 2011, rotulo: 'SEFAZ-RJ 2011 · P1',
    cargo: 'Auditor Fiscal da Receita Estadual (concurso 2010) — Prova 1',
    formato: 'Prova 1 de 2 (Português, Matemática Financeira e Estatística, Economia, Administração e Informática, Direito)', espelho: 'disponivel', parcial: true, prioridade: 3,
    nota: 'Mesma banca da SEFAZ-BA 2022 (FGV). Espelhadas 39 questões da Prova 1 que pertencem à matriz de TI: Português, Constitucional, Administrativo, Informática, Gestão e Estatística. Tributário e Contabilidade estão na Prova 2.',
  },
  {
    id: 'sefaz-rj-2011-af-p2', estado: 'RJ', orgao: 'SEFAZ-RJ', banca: 'FGV', ano: 2011, rotulo: 'SEFAZ-RJ 2011 · P2',
    cargo: 'Auditor Fiscal da Receita Estadual (concurso 2010) — Prova 2',
    formato: 'Prova 2 de 2 (Civil e Empresarial, Tributário, Legislação do RJ, Contabilidade, Custos e Auditoria)', espelho: 'disponivel', parcial: true, prioridade: 3,
    nota: 'Espelhadas 19 questões que pertencem à matriz de TI: Direito Tributário (14) e Contabilidade Geral (5). Custos, Auditoria, Civil, Empresarial e a legislação do RJ ficam fora.',
  },
  {
    id: 'sefaz-rs-2013-ae', estado: 'RS', orgao: 'SEFAZ-RS', banca: 'FUNDATEC', ano: 2013,
    cargo: 'Auditor do Estado', formato: 'Bloco 1 (5 alternativas)', espelho: 'planejado', prioridade: 4,
  },
  {
    id: 'sefaz-rs-2019-afre', estado: 'RS', orgao: 'SEFAZ-RS', banca: 'Cebraspe', ano: 2019, rotulo: 'SEFAZ-RS 2019 · Bloco I',
    cargo: 'Auditor-Fiscal da Receita Estadual — Bloco I', formato: 'Bloco I de 3, com 100 questões de múltipla escolha (Português, Civil e Penal, TI, Matemática e RLM)', espelho: 'disponivel', parcial: true, prioridade: 2,
    nota: 'Espelhadas 68 questões: Língua Portuguesa (26, Q1 a Q26, com textos de apoio próprios), Tecnologia da Informação (25, Q55 a Q79) e Matemática e Raciocínio Lógico (17, Q81 a Q100). A prova cobra ITIL v3 e COBIT 5; os espelhos ensinam pelas versões da matriz da Bahia (ITIL 4 e COBIT 2019). Ficam fora a Q80 (auditoria, ISO 19011), a Q95 (depende de figura), a Q97 (dedução extensa com tabela) e a Q99 (gabarito controverso). Civil e Penal ficam fora da matriz. O Bloco II (Contabilidade, Administrativo, Constitucional e Tributário) está planejado.',
  },
  {
    id: 'sefaz-rs-2019-afre-b2', estado: 'RS', orgao: 'SEFAZ-RS', banca: 'Cebraspe', ano: 2019, rotulo: 'SEFAZ-RS 2019 · Bloco II',
    cargo: 'Auditor-Fiscal da Receita Estadual — Bloco II', formato: 'Bloco II de 3, com 80 questões de múltipla escolha (Contabilidade, Direito Administrativo e Constitucional, Direito Tributário)', espelho: 'disponivel', parcial: true, prioridade: 2,
    nota: 'Espelhadas 55 questões: Contabilidade Geral (11), Direito Administrativo (10), Constitucional (8) e Tributário (26). Ficam fora análise de balanços, custos, consolidação, goodwill e ativo biológico (fora da matriz), a Constituição do RS, o CPC e as Q16, Q47 e Q70, cujo gabarito preliminar é discutível. Licitações pela Lei nº 14.133/2021. O Bloco III (legislação do RS e auditoria) fica fora da matriz.',
  },
  {
    id: 'sefaz-al-2020-afre', estado: 'AL', orgao: 'SEFAZ-AL', banca: 'Cebraspe', ano: 2020,
    cargo: 'Auditor Fiscal da Receita Estadual', formato: 'Itens de certo ou errado', espelho: 'planejado', prioridade: 4,
  },
  {
    id: 'sefaz-sp-2010-tefe', estado: 'SP', orgao: 'SEFAZ-SP', banca: 'FCC', ano: 2010, rotulo: 'SEFAZ-SP 2010',
    cargo: 'Técnico da Fazenda Estadual (concurso público)',
    formato: '80 questões de 5 alternativas (caderno tipo 4)', espelho: 'disponivel', parcial: true, prioridade: 3,
    nota: 'Espelhadas 39 questões: Português (12, com textos de apoio próprios), Raciocínio Lógico (9), Constitucional (10), Licitações (1, atualizada para a Lei nº 14.133/2021) e Tributário (7). Ficam fora informática básica, atualidades, estatuto e leis paulistas, Penal, Civil e Empresarial, as anuladas (Q72 e Q74) e a Q71. A prova de progressão interna de 2010 não foi usada: trata de atualidades e normas próprias da SEFAZ-SP.',
  },
];
