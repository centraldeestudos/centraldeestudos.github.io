# Movimentos das videoaulas feitos com trechos das animações reais da turma (sem gerar vídeo novo).
# refletir = aluna com a mão no queixo, esperando a resposta da pergunta (vai e volta, sem salto)
# ouvir    = professor atento à aluna. O ouvir da Lara e da Maya vem de vídeo próprio (preparar-animacoes.py)
# dizer    = fala sem a pose de mãos no peito do começo de lara-falar
# parada   = imagem parada das alunas, calmas e de braços soltos
# Uso: python scripts/preparar-ouvir.py   (precisa de Pillow; atualiza animacoes-meta.json e src/data/animacoes-turma.js)
import json, os, re, sys
from PIL import Image, ImageSequence

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ANIM = os.path.join(RAIZ, 'sefaz', 'turma', 'anim')
META = os.path.join(RAIZ, 'scripts', 'animacoes-meta.json'); MAPA = os.path.join(RAIZ, 'sefaz', 'src', 'data', 'animacoes-turma.js')
# personagem, movimento novo, origem, primeiro e último quadro, ms por quadro, vai e volta
CORTES = [('lara', 'refletir', 'pensar', 7, 39, 130, True), ('maya', 'refletir', 'pensar', 11, 32, 140, True), ('beto', 'ouvir', 'pensar', 0, 12, 150, True), ('davi', 'ouvir', 'pensar', 39, 49, 150, True),
          ('lara', 'dizer', 'falar', 10, 38, 100, True), ('lara', 'parada', 'ouvir', 0, 0, 100, False), ('maya', 'parada', 'ouvir', 0, 0, 100, False)]

def sem_mancha(f):  # lara-falar veio com fundo preto: tira o resto que ficou entre o braço e a bermuda
    px = f.load(); w, h = f.size
    for y in range(int(h * .46), int(h * .66)):
        for x in range(int(w * .62), w):
            r, g, b, a = px[x, y]
            if a and (max(r, g, b) < 75 or (b >= r and max(r, g, b) < 140)): px[x, y] = (0, 0, 0, 0)
    return f

meta = json.load(open(META)); so = set(sys.argv[1:])  # nomes (ex.: lara-dizer) refazem só esses
for pid, novo, origem, a, b, ms, volta in CORTES:
    if so and f'{pid}-{novo}' not in so: continue
    q = [f.convert('RGBA') for f in ImageSequence.Iterator(Image.open(f'{ANIM}/{pid}-{origem}.webp'))][a:b + 1]
    if novo == 'dizer': q = [sem_mancha(f) for f in q]
    if volta: q += q[-2:0:-1]
    out = f'{ANIM}/{pid}-{novo}.webp'
    q[0].save(out, save_all=len(q) > 1, append_images=q[1:], duration=ms, loop=0, quality=80, method=4)
    meta[pid][novo] = {**meta[pid][origem], 'ms': len(q) * ms}
    print(pid, novo, len(q), 'quadros', os.path.getsize(out) // 1024, 'KB')
json.dump(meta, open(META, 'w'), indent=1, sort_keys=True)
t = open(MAPA, encoding='utf-8').read()
open(MAPA, 'w', encoding='utf-8').write(re.sub(r'export const ANIM = \{.*\};', lambda _: 'export const ANIM = ' + json.dumps(meta, sort_keys=True) + ';', t))
