"""Recorta as poses da turma (costas, lado, abaixado, correndo, boca aberta) das folhas e fotos enviadas
e gera sefaz/turma/poses/<id>-<pose>.webp e o mapa sefaz/src/data/poses-turma.js.

Uso: python scripts/preparar-poses.py pasta_com_as_imagens [pasta_da_previa]
Cada figura da folha é achada sozinha (manchas que não são fundo branco; os títulos escritos são pequenos e ficam de fora).
FOLHAS diz, para cada arquivo, qual pose é cada figura (na ordem: linha de cima para baixo, esquerda para a direita).
'olha' diz para que lado o rosto aponta na imagem: 'd' direita, 'e' esquerda, 'f' de frente.
A escala de cada pose é medida pela altura da vista de costas da mesma folha (o personagem em pé).
"""
import json, os, shutil, sys
import numpy as np
import cv2
from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, 'sefaz', 'turma', 'poses')
MAPA = os.path.join(RAIZ, 'sefaz', 'src', 'data', 'poses-turma.js')
ALT = 420  # altura, em px, do personagem em pé

# arquivo -> (personagem, [pose de cada figura, ou None para pular]); arquivo de foto única: uma pose só
FOLHAS = {
    '7.jpg': ('beto', ['costas', 'lado', 'abaixado', 'correndo', 'boca']),
    '8.jpg': ('draco', ['costas', 'lado', 'correndo', 'abaixado', None, 'boca']),
    '9.jpg': ('helena', ['costas', 'lado', 'abaixado', 'correndo', 'boca', None]),
    '10.jpg': ('bolota', [None, 'costas', 'lado', 'abaixado', 'correndo', 'boca']),
    '11.jpg': ('pietra', ['costas', 'lado', 'abaixado', 'correndo', None, None]),  # a boca aberta veio sem a máscara
    '12.jpg': ('kai', ['costas', 'lado', 'abaixado', 'correndo', 'boca', None]),
    '13.jpg': ('maya', ['costas']), '14.jpg': ('maya', ['lado']), '15.jpg': ('maya', ['abaixado']), '16.jpg': ('maya', ['correndo']), '17.jpg': ('maya', ['boca']),
    '18.jpg': ('pingo', ['costas']), '19.jpg': ('pingo', ['lado']), '20.jpg': ('pingo', ['abaixado']), '21.jpg': ('pingo', ['correndo']), '22.jpg': ('pingo', ['boca']),
    '28.jpg': ('rafa', ['costas']), '29.jpg': ('rafa', ['lado']), '30.jpg': ('rafa', ['abaixado']), '31.jpg': ('rafa', ['correndo']), '32.jpg': ('rafa', ['boca']),
    '33.jpg': ('nino', ['costas']), '34.jpg': ('nino', ['lado']), '35.jpg': ('nino', ['abaixado']), '36.jpg': ('nino', ['correndo']), '37.jpg': ('nino', ['boca']),
    '38.jpg': ('clara', ['costas']), '39.jpg': ('clara', ['lado']), '40.jpg': ('clara', ['abaixado']), '41.jpg': ('clara', ['correndo']), '42.jpg': ('clara', ['boca']),
    '43.jpg': ('davi', ['costas']), '44.jpg': ('davi', ['lado']), '45.jpg': ('davi', ['abaixado']), '46.jpg': ('davi', ['correndo']), '47.jpg': ('davi', ['boca']),
    '23.jpg': ('lara', ['costas']), '24.jpg': ('lara', ['lado']), '25.jpg': ('lara', ['abaixado']), '26.jpg': ('lara', ['correndo']), '27.jpg': ('lara', ['boca']),
}
OLHA = {
    'beto': {'lado': 'd', 'abaixado': 'f', 'correndo': 'd', 'boca': 'f'},
    'draco': {'costas': 'f', 'lado': 'd', 'correndo': 'd', 'abaixado': 'd', 'boca': 'd'},
    'helena': {'lado': 'd', 'abaixado': 'f', 'correndo': 'd', 'boca': 'f'},
    'bolota': {'lado': 'd', 'abaixado': 'f', 'correndo': 'd', 'boca': 'f'},
    'pietra': {'lado': 'd', 'abaixado': 'f', 'correndo': 'd'},
    'kai': {'lado': 'd', 'abaixado': 'f', 'correndo': 'd', 'boca': 'f'},
    'maya': {'lado': 'e', 'abaixado': 'f', 'correndo': 'e', 'boca': 'f'},
    'pingo': {'costas': 'e', 'lado': 'e', 'abaixado': 'e', 'correndo': 'e', 'boca': 'f'},
    'lara': {'lado': 'd', 'abaixado': 'f', 'correndo': 'e', 'boca': 'f'},
    'rafa': {'lado': 'd', 'abaixado': 'f', 'correndo': 'd', 'boca': 'd'},
    'nino': {'lado': 'e', 'abaixado': 'f', 'correndo': 'e', 'boca': 'f'},
    'clara': {'lado': 'e', 'abaixado': 'd', 'correndo': 'd', 'boca': 'f'},
    'davi': {'lado': 'd', 'abaixado': 'e', 'correndo': 'd', 'boca': 'f'},
}
# fotos com a sala de fundo: recorte por um modelo local (rembg); a câmera muda de distância entre as fotos,
# então a escala vem fixa por pose; foto com o personagem cortado na borda de baixo é descartada
CENAS = {'nino', 'clara', 'davi'}
CORTE = {'38.jpg': (0, 0, 1060, 768)}  # tira os quadros de detalhe à direita
ESCALA_CENA = {'costas': 1, 'lado': 1, 'boca': 1, 'abaixado': 0.72, 'correndo': 0.95}
# pose que faz o papel de “de frente, parado” enquanto essa foto não chega
FRENTE = {'maya': 'boca', 'pingo': 'boca', 'lara': 'boca', 'rafa': 'boca', 'nino': 'abaixado', 'clara': 'lado', 'davi': 'boca'}
_sessao = None


def recortar_cena(im):
    global _sessao
    from rembg import remove, new_session
    if _sessao is None: _sessao = new_session('isnet-general-use')
    a = np.array(remove(im, session=_sessao, post_process_mask=True))
    al = (a[:, :, 3] > 40).astype(np.uint8)
    corpo = cv2.morphologyEx(al, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))  # tira fiapos (borda do tapete)
    n, lab, st, _ = cv2.connectedComponentsWithStats(corpo, 8)
    if n > 1:
        fica = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8)
        fica = cv2.dilate(fica, np.ones((11, 11), np.uint8))
        a[:, :, 3] = np.where(fica > 0, a[:, :, 3], 0)
    img = Image.fromarray(a, 'RGBA')
    bb = img.getchannel('A').point(lambda v: 255 if v > 70 else 0).getbbox()
    return img.crop(bb), bb[3] >= im.height - 2
# perto do chão, cinza sem cor mais claro que este limite é sombra do estúdio (o pinguim tem pelo cinza-claro: sem limite)
PISO = {'pingo': 200, 'kai': 110}


def recortar(im, pid):
    """Tira o fundo (branco ou cinza-claro, medido nas bordas), a sombra no chão e restos soltos (títulos)."""
    a = np.array(im.convert('RGB')).astype(np.int16); h, w, _ = a.shape
    borda = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    bg = np.median(borda, axis=0)
    dist = np.abs(a - bg).max(2)
    sat = a.max(2) - a.min(2); lum = a.mean(2)
    piso = PISO.get(pid, 150)
    chao = (np.arange(h)[:, None] >= int(h * 0.72)) & (sat < 20) & (lum >= piso)
    claro = ((dist < 26) | chao).astype(np.uint8)
    n, lab = cv2.connectedComponents(claro, connectivity=4)
    ids_borda = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    fundo = np.isin(lab, list(ids_borda)) & (claro > 0)
    for k in range(1, n):  # buracos fechados quase da cor do fundo (entre braço e corpo)
        if k in ids_borda: continue
        sel = lab == k
        if sel.sum() > 60 and (dist[sel] < 10).mean() > 0.8: fundo |= sel
    alfa = np.where(fundo, np.clip((dist - 6) / 20.0, 0, 1), 1.0)
    alfa[fundo & chao] = 0
    keep = alfa > 0.3
    n2, lab2, st, _ = cv2.connectedComponentsWithStats(keep.astype(np.uint8), connectivity=8)
    if n2 > 1:  # fica só o personagem (e partes grandes soltas); o resto, inclusive o quase transparente, sai
        maior = st[1:, 4].max()
        fica = np.isin(lab2, [k for k in range(1, n2) if st[k, 4] >= 0.03 * maior]).astype(np.uint8)
        alfa[cv2.dilate(fica, np.ones((7, 7), np.uint8)) == 0] = 0
    a2 = np.where(alfa[..., None] > 0, (a - bg * (1 - alfa[..., None])) / np.maximum(alfa[..., None], 1e-3), 0)
    out = np.dstack([np.clip(a2, 0, 255), alfa * 255 * np.where(fundo, 0.9, 1.0)]).astype(np.uint8)
    img = Image.fromarray(out, 'RGBA')
    return img.crop(img.getchannel('A').point(lambda v: 255 if v > 70 else 0).getbbox())


def figuras(im):
    a = np.array(im.convert('RGB'))
    m = ((a.min(2) < 215) | (a.max(2) - a.min(2) > 28)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, _, st, _ = cv2.connectedComponentsWithStats(m)
    bl = [tuple(int(v) for v in st[k][:4]) for k in range(1, n) if st[k][3] > 120 and st[k][4] > 3000]
    return sorted(bl, key=lambda b: (b[1] // 200, b[0]))


def main(pasta, previa=None):
    os.makedirs(SAIDA, exist_ok=True)
    cortes = {}  # id -> pose -> (imagem RGBA, altura original em px)
    for arq, (pid, poses) in FOLHAS.items():
        im = Image.open(os.path.join(pasta, arq)).convert('RGB')
        if arq in CORTE: im = im.crop(CORTE[arq])
        if pid in CENAS:
            rgba, cortado = recortar_cena(im)
            if cortado: print(f'{pid} {poses[0]}: personagem cortado na borda da foto, pose descartada'); continue
            cortes.setdefault(pid, {})[poses[0]] = (rgba, rgba.height)
            continue
        bl = figuras(im)
        assert len(bl) >= len(poses), (arq, len(bl))
        for (x, y, w, h), pose in zip(bl, poses):
            if not pose: continue
            p = 14
            corte = im.crop((max(0, x - p), max(0, y - p), min(im.width, x + w + p), min(im.height, y + h + p)))
            rgba = recortar(corte, pid)
            cortes.setdefault(pid, {})[pose] = (rgba, rgba.height)
    mapa = {}
    for pid, poses in cortes.items():
        ref = poses['costas'][1]
        mapa[pid] = {}
        for pose, (rgba, h) in poses.items():
            avulsas = all(len(v[1]) == 1 for v in FOLHAS.values() if v[0] == pid)  # uma foto por pose: a câmera muda
            esc = ESCALA_CENA[pose] if pid in CENAS or avulsas else h / ref
            alt = round(ALT * esc)
            out = rgba.resize((round(rgba.width * alt / rgba.height), alt), Image.LANCZOS)
            out.save(os.path.join(SAIDA, f'{pid}-{pose}.webp'), 'WEBP', quality=82, method=6)
            mapa[pid][pose] = {'e': round(esc, 3), 'a': round(out.width / out.height, 3), 'o': OLHA.get(pid, {}).get(pose, 'f')}
    # os personagens novos ainda não têm a pose de frente com a boca fechada: a boca aberta faz esse papel por enquanto
    for pid, pose in FRENTE.items():
        if pid in mapa: shutil.copy(os.path.join(SAIDA, f'{pid}-{pose}.webp'), os.path.join(RAIZ, 'sefaz', 'turma', f'{pid}.webp'))
    corpo = json.dumps(mapa, ensure_ascii=False, separators=(',', ':'))
    prop = {}
    for f in sorted(os.listdir(os.path.join(RAIZ, 'sefaz', 'turma'))):
        if f.endswith('.webp') and '-rig' not in f:
            i = Image.open(os.path.join(RAIZ, 'sefaz', 'turma', f)); prop[f[:-5]] = round(i.width / i.height, 3)
    open(MAPA, 'w', encoding='utf-8').write('// Gerado por scripts/preparar-poses.py. { id: { pose: { e: altura relativa ao personagem em pé, a: largura/altura, o: para onde olha (d, e, f) } } }\n'
                                            f'export const POSES = {corpo};\n'
                                            '// largura ÷ altura da imagem de frente (sefaz/turma/<id>.webp)\n'
                                            f'export const PROPORCAO = {json.dumps(prop, separators=(",", ":"))};\n')
    for pid, poses in mapa.items(): print(pid, ', '.join(f"{k} {v['e']}" for k, v in poses.items()))
    if previa:  # prancha para conferir os recortes
        linhas = []
        for pid in mapa:
            imgs = [Image.open(os.path.join(RAIZ, 'sefaz', 'turma', f'{pid}.webp'))] + [Image.open(os.path.join(SAIDA, f'{pid}-{p}.webp')) for p in mapa[pid]]
            imgs = [i.resize((round(i.width * 160 / i.height), 160)) for i in imgs]
            lin = Image.new('RGB', (sum(i.width + 10 for i in imgs), 170), (40, 44, 52)); x = 0
            for i in imgs: lin.paste(i, (x, 5), i); x += i.width + 10
            linhas.append(lin)
        W = max(l.width for l in linhas); prancha = Image.new('RGB', (W, 170 * len(linhas)), (40, 44, 52))
        for k, l in enumerate(linhas): prancha.paste(l, (0, 170 * k))
        prancha.save(os.path.join(previa, 'poses.png'))


main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
