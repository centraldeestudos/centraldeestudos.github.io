# Tutor da Central de Estudos (Cloudflare Worker)

Guarda a chave da API da Anthropic em segredo, limita perguntas por aparelho por dia (LIMITE_DIARIO, padrão 5)
e guarda em cache a primeira explicação de cada questão por 90 dias: quem pede uma explicação já pronta não gasta pergunta nem crédito.
Modelo: Claude Opus 5.5 (claude-opus-5-5), esforço alto. O gabarito vem do app e não é rediscutido.

## O que o dono faz (uma vez)
1. Criar conta no Claude Console (console.anthropic.com), pôr créditos e criar uma chave de API.
2. Criar conta gratuita na Cloudflare (dash.cloudflare.com).

## Publicar (no Terminal, dentro desta pasta)
    npm install
    npx wrangler login
    npx wrangler kv namespace create TUTOR_KV      # cole o id em wrangler.toml
    npx wrangler secret put ANTHROPIC_API_KEY      # cole a chave quando pedir; ela não fica no código
    npx wrangler deploy                            # mostra o endereço, ex.: https://central-tutor.<conta>.workers.dev

Depois, coloque esse endereço em sefaz/src/data/tutor-config.js (TUTOR_URL) e publique o app.

## Ajustes
- LIMITE_DIARIO em wrangler.toml: perguntas por aparelho por dia (explicações em cache não contam).
- No Console, defina um limite de gasto mensal para a organização.
