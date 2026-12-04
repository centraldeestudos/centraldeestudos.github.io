"""Recorta o fundo branco das imagens dos personagens e gera WebP com transparência em sefaz/turma/.
Uso: python scripts/preparar-turma.py pasta_com_as_imagens   (arquivos 1.jpg … 6.jpg, na ordem de NOMES)
Remove só o branco ligado às bordas (o branco da camisa, cercado pelo paletó, fica). Bordas e sombras ficam suaves."""
import os, sys
from collections import deque
from PIL import Image

NOMES = ['draco', 'helena', 'bolota', 'pietra', 'beto', 'kai']
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, 'sefaz', 'turma')
CLARO, BRANCO, ALTURA = 214, 249, 480

def recortar(arq, piso_solto=True, ajustar=True):
    im = (Image.open(arq) if isinstance(arq, str) else arq).convert('RGB'); w, h = im.size; px = im.load()
    piso = int(h * 0.82) if piso_solto else h + 1  # perto do chão, sombras cinzas do estúdio também são fundo
    lim = lambda y: 176 if y >= piso else CLARO
    claro = lambda x, y: min(px[x, y]) >= lim(y) and max(px[x, y]) - min(px[x, y]) < (22 if y >= piso else 28)
    fundo = bytearray(w * h); fila = deque()
    for x in range(w):
        for y in (0, h - 1):
            if claro(x, y) and not fundo[y * w + x]: fundo[y * w + x] = 1; fila.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if claro(x, y) and not fundo[y * w + x]: fundo[y * w + x] = 1; fila.append((x, y))
    while fila:
        x, y = fila.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not fundo[ny * w + nx] and claro(nx, ny):
                fundo[ny * w + nx] = 1; fila.append((nx, ny))
    # buracos fechados (entre braço e corpo, entre as patas): branco puro também é fundo; camisas têm sombra e ficam
    visto = bytearray(w * h)
    for y0 in range(h):
        for x0 in range(w):
            i0 = y0 * w + x0
            if fundo[i0] or visto[i0] or not claro(x0, y0): continue
            comp = []; fila.append((x0, y0)); visto[i0] = 1
            while fila:
                x, y = fila.popleft(); comp.append((x, y))
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= nx < w and 0 <= ny < h and not visto[ny * w + nx] and not fundo[ny * w + nx] and claro(nx, ny):
                        visto[ny * w + nx] = 1; fila.append((nx, ny))
            puros = sum(1 for x, y in comp if min(px[x, y]) >= 247)
            if len(comp) > 60 and puros / len(comp) > 0.8:
                for x, y in comp: fundo[y * w + x] = 1
    out = Image.new('RGBA', (w, h)); op = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if not fundo[y * w + x]: op[x, y] = (r, g, b, 255); continue
            a = max(0.0, min(1.0, (BRANCO - min(r, g, b)) / (BRANCO - lim(y))))
            if a <= 0.02: op[x, y] = (0, 0, 0, 0); continue
            un = lambda c: int(max(0, min(255, (c - 255 * (1 - a)) / a)))
            op[x, y] = (un(r), un(g), un(b), int(a * 255 * 0.85))
    bb = out.getchannel('A').point(lambda v: 255 if v > 70 else 0).getbbox()
    out = out.crop(bb)
    if ajustar: out = out.resize((round(out.width * ALTURA / out.height), ALTURA), Image.LANCZOS)
    return out

if __name__ == '__main__':
  os.makedirs(SAIDA, exist_ok=True)
  for i, nome in enumerate(NOMES, 1):
    img = recortar(os.path.join(sys.argv[1], f'{i}.jpg'))
    destino = os.path.join(SAIDA, f'{nome}.webp')
    img.save(destino, 'WEBP', quality=84, method=6)
    print(nome, img.size, os.path.getsize(destino) // 1024, 'KB')
