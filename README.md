# Central de Estudos (v0.4) · Klogan Labs

Plataforma de estudo para **Agente de Tributos Estaduais — TI (SEFAZ-BA)**, organizada pela matriz histórica do **Edital SAEB nº 001/2022 (FGV)**. Base de continuidade: `SEFAZ-BA-TI-Conteudo-e-Projeto.md` v1.0.

## Link público

**https://centraldeestudos.github.io/sefaz/**: GitHub Pages, gratuito, publicado a partir da branch `main`. O app fica na pasta `sefaz/`; o `index.html` da raiz leva até ele, e cada novo curso pode ganhar a sua pasta. Os endereços antigos (jrsezar.github.io/sefaz-ti-central e jrsezar.github.io/centraldeestudos) redirecionam para cá e levam o progresso salvo no aparelho (sefaz/src/logic/migrar.js).

- Cada pessoa que abre o link tem o próprio progresso, salvo só no aparelho dela.
- “Dar opinião” (na capa, em Hoje e em Sobre): tipo de retorno (problema, sugestão, novo recurso, opinião), tela, nota e comentário. O texto é montado no aparelho e enviado pelo WhatsApp ou copiado; nada vai para servidor.
- Paleta v5 (minimalista, inspirada no site da SEFAZ-BA): azul #1A7DB0 (marca e ação principal), marinho #084880 (destaques e capa), faixa degradê azul→vermelho sob o cabeçalho, vermelho #BA3F4B só em detalhes, fundo branco/cinza #F4F5F8.
- Instalar como app: ícone vetorial em `icones/icone.svg` (releitura do livro aberto com marcador fornecido pelo responsável, nas cores novas; não é a marca oficial do órgão). Versão com margem para o recorte circular do Android em `icone-maskable.svg`. Cartão “Instalar como app” na capa, com botão quando o navegador permite e instruções para iPhone, Android, Mac e computador.
- Para publicar uma atualização: commit e push na `main`. A cada versão, aumente o número em `index.html` (`?v=`) e em `sw.js` (`CACHE`) para que os navegadores busquem os arquivos novos.

## Como usar

```bash
npm start      # http://localhost:5173
npm test       # testes da lógica (node --test, sem dependências)
```

Requer Node 20 ou mais recente. Não há dependências externas nem etapa de build.

Para testar datas futuras (revisões D+1/D+7/D+30) sem esperar, abra `http://localhost:5173/?hoje=2026-12-08`. O app exibe um aviso enquanto a data é simulada.

## O que existe

| Área | Estado |
|---|---|
| Matriz das 10 disciplinas, 91 tópicos, pesos, total 175 + 25 | Cadastrada (`src/data/edital-2022.js`) |
| TI-06 Banco de dados: 2 microlições, 12 questões, 1 discursiva | **Disponível**, autoral, validação humana **pendente** |
| Outros 90 tópicos | **Planejado** (sem aula) |
| Hoje, Trilha, Revisões, Simulados, Meu caderno, Ajustes, Perfis | Funcionando |
| Escala 12×24×12×72 a partir de 27/11/2026, trocas, extras e nova âncora | Funcionando |
| Simulado integral de 70 questões | Motor de pontuação pronto e testado; **bloqueado por falta de questões** |
| Lembretes | Planejado (não implementado) |
| Contas remotas, cobrança, publicidade | Não implementado (estrutura em `src/data/planos.js`, tudo desligado) |

## Novidades da v0.3

- Identidade no padrão da Central CPOR: Barlow Condensed em caixa alta, coluna única, cartões com borda fina, faixa tracejada.
- Paleta tirada da imagem de referência: laranja #FF7A00, petróleo #0F3F45/#155E66, menta #9FE0C8, azul #13689A, grafite #1B1E22.
- Capa com ilustração e “como usar em 4 passos” (primeiro acesso e botão “Capa e guia”).
- Hoje como cartão de missão; Matérias como cartões com rótulo, barra e chips.
- As fontes vêm do Google Fonts (requer internet na primeira carga; sem internet, usa fontes do sistema).

## Novidades da v0.2

- Novo sistema visual (claro e escuro), com contraste verificado por teste a partir do próprio CSS.
- Hoje: cartão “Seu próximo passo”, três indicadores com amostra explícita, anel do ciclo e próximos 5 dias com ícones.
- Trilha: disciplinas com pontos na prova, barra praticado/retido e filtro Específicas/Gerais.
- Lição 1 em 11 microetapas: tocar na tabela → feedback → nome técnico → pegadinha; checagens rápidas; questões registradas.
- Lição 2 convertida automaticamente para uma ideia por tela.
- Protótipo de referência em `prototipo/index.html`.

## Decisões

- **Sem build e sem dependências**: HTML + módulos ES + CSS. É a solução mais simples que cumpre os requisitos; pode migrar para framework quando houver necessidade real.
- **Dados locais por perfil** (`localStorage`, prefixo por perfil). O isolamento é lógico, no mesmo aparelho: não protege contra quem tem acesso ao aparelho. Isolamento entre usuários com servidor fica para a Etapa D.
- **Revisão por habilidade**, não por questão: cada revisão usa, de preferência, uma questão ainda não vista do mesmo objetivo.
- **Regras de revisão**: D+1 depois do estudo; acerto com certeza avança (D+7, D+30, 90); dúvida repete o intervalo; erro ou chute volta para D+1; adiar não conta como revisão. Retenção demonstrada = acerto com certeza depois de pelo menos 7 dias reais.
- **Erro em simulado** antecipa a revisão daquela habilidade para D+1; acerto em simulado não avança estágio.
- **Rotina do aluno** (v0.4, substitui a antiga escala de trabalho): meta diária em questões e dias planejados, ofensiva (dias seguidos com estudo registrado), XP só por prática e acerto (nunca por tempo de tela), missões do dia, 12 conquistas e ciclo de matérias proporcional a questões × peso. Estado v2 migra perfis v1 sem perder progresso.
- **Aulas completas** (`src/data/aulas.js`): três camadas, comparação com limites, visual interativo em HTML/SVG dentro do app (funciona offline), exercícios com pistas, revisão e referências. Piloto: RLM-01 (conectivos e tabela-verdade), em revisão.
- **Configurações extras** (experiência, notificações, conta, redes sociais, privacidade, assinatura, suporte) aparecem desligadas até aprovação.
- **Edital**: em 30/11/2026, nenhum novo edital de abertura localizado; Cesgranrio contratada (notícias de 27–30/11/2026). Contratação de banca não é edital.

## Estrutura

```
index.html, styles.css, sw.js, manifest.webmanifest
icones/                     ícone do app (original: icone-sefaz-original.webp) e PNGs
server.mjs                  servidor estático local
src/app.js                  interface e rotas
src/data/edital-2022.js     matriz, tópicos, fontes, verificação
src/data/licoes-bd.js       lições, questões e discursiva de TI-06
src/data/aulas.js           aulas completas (piloto RLM-01) e suas questões
src/logic/*.js              datas, rotina (plano.js), revisão, pontuação, armazenamento, estado, recomendação
tests/*.test.js             27 testes (lógica, conteúdo e contraste)
```
