"""Gera os ícones PNG de cada curso a partir dos desenhos desta pasta (512 x 512, desenho próprio, sem símbolo oficial de órgão).
Uso: python scripts/icones-cursos/gerar.py        (requer Google Chrome e Pillow)
"""
import io, os, re, subprocess, tempfile
from PIL import Image, ImageDraw

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); GERAL = os.path.dirname(RAIZ)
DESTINO = {'sefaz': os.path.join(RAIZ, 'sefaz'), 'pmba': os.path.join(GERAL, 'CENTRAL DE ESTUDOS PMBA'), 'inss': os.path.join(GERAL, 'CENTRAL DE ESTUDOS INSS'), 'receita': os.path.join(GERAL, 'CENTRAL DE ESTUDOS RFB')}
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'


def foto(svg):
    with tempfile.TemporaryDirectory() as d:
        open(d + '/i.html', 'w', encoding='utf-8').write(f'<style>body{{margin:0}}svg{{display:block;width:1024px;height:1024px}}</style>{svg}')
        subprocess.run([CHROME, '--headless=new', f'--user-data-dir={d}/perfil', f'--screenshot={d}/i.png', '--window-size=1024,1024', '--hide-scrollbars', f'file://{d}/i.html'], check=True, capture_output=True, timeout=60)
        return Image.open(io.BytesIO(open(d + '/i.png', 'rb').read())).convert('RGB').crop((0, 0, 1024, 1024))


for nome, app in DESTINO.items():
    svg = open(os.path.join(AQUI, nome + '.svg'), encoding='utf-8').read()
    # no ícone recortado pelo celular, o desenho fica um pouco menor para caber no círculo
    menor = re.sub(r'(<rect width="512" height="512"[^>]*/>)(.*)(</svg>)', r'\1<g transform="translate(256 256) scale(.82) translate(-256 -250)">\2</g>\3', svg, flags=re.S)
    cheio, recorte = foto(svg), foto(menor)
    mascara = Image.new('L', (1024, 1024)); ImageDraw.Draw(mascara).rounded_rectangle((0, 0, 1023, 1023), 226, fill=255)
    redondo = cheio.convert('RGBA'); redondo.putalpha(mascara)
    pasta = os.path.join(app, 'icones'); os.makedirs(pasta, exist_ok=True)
    for arq, img, t in [('icone-512.png', redondo, 512), ('icone-192.png', redondo, 192), ('favicon-32.png', redondo, 32), ('apple-touch-icon.png', cheio, 180), ('icone-maskable-512.png', recorte, 512), ('icone-maskable-192.png', recorte, 192)]:
        img.resize((t, t), Image.LANCZOS).save(os.path.join(pasta, arq), optimize=True)
    open(os.path.join(pasta, 'icone.svg'), 'w', encoding='utf-8').write(svg); open(os.path.join(pasta, 'icone-maskable.svg'), 'w', encoding='utf-8').write(menor)
    print(nome, 'ok')
