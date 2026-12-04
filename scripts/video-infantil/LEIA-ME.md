# Vídeo infantil com a turma (piloto: “O que é tributo?”, aula TRIB-01)

Explica o assunto como para uma criança, com Téo (pergunta), Dona Graça (explica) e Bit (resume).
Os personagens são os mesmos do app (`sefaz/src/logic/turma.js`), animados em HTML/SVG e gravados quadro a quadro.

1. Narração (uma voz neural por personagem): `python narrar.py audio` (precisa de `pip install edge-tts` e ffmpeg).
2. Sirva esta pasta (a turma desenhada do vídeo fica em `turma.js`, aqui mesmo): `python3 -m http.server 8765`.
3. Grave: `npm i puppeteer-core && node capturar.mjs http://localhost:8765/kids.html saida.mp4` (usa o Google Chrome instalado).
   Prévia em imagens soltas: `node capturar.mjs http://localhost:8765/kids.html prev/q 0 110 4`.

Para um assunto novo: troque as falas em `narrar.py` (sempre a partir do texto da aula) e as cenas em `kids.html`.
