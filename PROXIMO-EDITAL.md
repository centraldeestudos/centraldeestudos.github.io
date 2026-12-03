# Lembrete: quando sair o novo edital

> **Importante.** O curso da Central de Estudos foi montado sobre o edital SEFAZ-BA de 2022 (SAEB nº 001/2022).
> Esse edital cita normas que mudaram ou foram revogadas depois dele. As aulas já ensinam o texto atual e avisam da diferença,
> mas a matriz do curso precisa ser comparada com o edital novo assim que ele for publicado.

## O que fazer, na ordem

1. Baixar o edital novo e o conteúdo programático (anexo).
2. Comparar, matéria por matéria, com a matriz do app (`src/data/edital-2022.js`). Anotar os tópicos que entraram, saíram ou mudaram de redação.
3. Conferir a tabela abaixo: para cada norma, ver qual versão o edital novo cita.
4. Ajustar as aulas afetadas e criar aulas para tópicos novos.
5. Gerar de novo os pacotes de revisão e mandar aos professores só o que mudou:
   `node scripts/gerar-revisao.mjs && sh scripts/revisao-docx.sh`

## Normas que mudaram depois do edital de 2022

| Matéria | Norma | O que mudou | Aulas |
|---|---|---|---|
| Tributário | EC 132/2023 | Reforma tributária: IBS, CBS e imposto seletivo; ICMS e ISS terminam em 2033 | trib-06 a trib-09 |
| Tributário | LC 236/2026 | Novos arts. 113-A e 127-A do CTN | trib-04 |
| Tributário | CTN, art. 107, §§ 1º e 2º | Solução de consulta e pareceres (lei de origem não identificada) | trib-03 |
| Gestão | Leis 8.666/1993 e 10.520/2002 | Revogadas em 30/12/2023; vale a Lei 14.133/2021 | gest-06 |
| Gestão | Lei BA 9.433/2005 | Revogada pela Lei BA 14.634/2023 | gest-07 |
| Contabilidade | NBC TSP Estrutura Conceitual | Versão de 2016 revogada pela (R1), DOU 07/04/2026 | cont-01, cont-10 |
| Igualdade | Lei 14.532/2023 | Injúria racial foi do CP (art. 140, § 3º) para a Lei 7.716 (art. 2º-A) | igual-04, igual-08 |
| Igualdade | Lei 15.410/2026 | Novo inciso III na Lei de Tortura | igual-08 |
| Igualdade | Lei 15.384/2026 | Violência vicária na Lei Maria da Penha (art. 7º, VI) | igual-07 |
| Igualdade | Estrutura federal | A estrutura atual não foi conferida | igual-10 |
| Constitucional | EC 111/2021 | Mandato presidencial começa em 5 de janeiro (conferir transição) | const-06 |
| Administrativo | Estatuto dos servidores da Bahia | A aula usa a Lei 8.112 (federal) como modelo | adm-04 |

Detalhes de cada ponto: `revisao/AUDITORIA.docx` (gerado pelos scripts acima).
