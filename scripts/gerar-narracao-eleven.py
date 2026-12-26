"""Grava a narração das aulas e dos resumos com a voz do professor Paulo (ElevenLabs, a mesma "beto" das videoaulas).

Uso:
  node scripts/textos-narracao.mjs <pasta do app> <textos.json>
  python scripts/gerar-narracao-eleven.py <textos.json> <pasta do app> --teto=CREDITOS [--so=N] [--conta]

--teto é obrigatório: a gravação para antes de passar desse total de créditos. --so=N grava só N textos. --conta não gasta nada.
Cada gravação fica guardada em videos/aulas-voz/ (fora do git), pelo texto falado: texto igual em outro curso não é cobrado de novo.
O texto da tela não muda; scripts/fala.py troca siglas, algarismos romanos e símbolos por palavras só para a voz.
"""
import hashlib, json, os, subprocess, sys, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
sys.path[:0] = [AQUI, os.path.join(AQUI, 'videoaula')]
from fala import fala
import gravar

VOZ, MODELO, SIGLA = gravar.VOZES['elevenlabs']['beto'], gravar.VOZES['elevenlabs']['modelo'], 'paulo'
CACHE = os.path.join(RAIZ, 'videos', 'aulas-voz')
PARALELO, CREDITO_POR_LETRA = 5, 0.45
arg = {a.split('=')[0]: a.split('=')[-1] for a in sys.argv[1:] if a.startswith('--')}
TEXTOS, APP = [a for a in sys.argv[1:] if not a.startswith('--')]
PASTA, MAPA = os.path.join(APP, 'audio'), os.path.join(APP, 'src', 'data', 'narracao.js')
TETO = int(arg.get('--teto', 0)); trava = threading.Lock(); parar = threading.Event(); gasto = {'creditos': 0, 'reservado': 0, 'letras': 0, 'feitos': 0}


def guardado(texto): return os.path.join(CACHE, hashlib.sha256(json.dumps([MODELO, VOZ, texto], ensure_ascii=False).encode()).hexdigest()[:20] + '.mp3')
def duracao(arq): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', arq]).decode())


def pedir(texto, chave):
    corpo = json.dumps({'text': texto, 'model_id': MODELO, 'language_code': 'pt'}).encode()
    for vez in range(5):
        try:
            r = urllib.request.urlopen(urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOZ}?output_format=mp3_44100_128', corpo,
                                                              {'xi-api-key': chave, 'Content-Type': 'application/json'}), timeout=300)
            return r.read(), int(r.headers.get('character-cost') or round(len(texto) * CREDITO_POR_LETRA))
        except urllib.error.HTTPError as e:  # recusado: não foi cobrado
            aviso = e.read().decode(errors='replace')[:300]
            if e.code not in (429, 500, 502, 503) or vez == 4: raise RuntimeError(f'ElevenLabs respondeu {e.code}: {aviso}')
            time.sleep(8 * (vez + 1))


def gravar_texto(t, chave):
    if parar.is_set(): return
    texto = fala(t['texto']); arq = guardado(texto); previsto = round(len(texto) * CREDITO_POR_LETRA) + 1
    if os.path.exists(arq): return
    with trava:
        if gasto['creditos'] + gasto['reservado'] + previsto > TETO: parar.set(); print('teto de créditos alcançado', flush=True); return
        gasto['reservado'] += previsto
    try:
        audio, custo = pedir(texto, chave)
        with open(arq + '.parte', 'wb') as s: s.write(audio)
        os.replace(arq + '.parte', arq)
        with trava:
            gasto['creditos'] += custo; gasto['letras'] += len(texto); gasto['feitos'] += 1
            if gasto['feitos'] % 10 == 0: print(f"{gasto['feitos']} gravados, {gasto['creditos']} créditos", flush=True)
    except Exception as e:  # rede caiu ou conta recusou: para tudo, para não repetir cobrança às cegas
        parar.set(); print('parei em', t['id'], '-', e, flush=True)
    finally:
        with trava: gasto['reservado'] -= previsto


def montar(textos):
    os.makedirs(PASTA, exist_ok=True); mapa = {}
    def um(t):
        origem, destino = guardado(fala(t['texto'])), os.path.join(PASTA, t['id'] + '.mp3')
        if not os.path.exists(origem): return
        if not os.path.exists(destino) or os.path.getmtime(destino) < os.path.getmtime(origem) or ANTIGO.get(t['id'], {}).get('h') != t['h'] or ANTIGO[t['id']].get('v') != SIGLA:
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', origem, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ac', '1', '-ar', '24000', '-b:a', '32k', destino], check=True)
        mapa[t['id']] = {'h': t['h'], 'd': round(duracao(destino), 1), 'v': SIGLA}
    with ThreadPoolExecutor(4) as p: list(p.map(um, textos))
    validos = {t['id'] for t in textos}
    mapa = {**{k: v for k, v in ANTIGO.items() if k in validos}, **mapa}
    with open(MAPA, 'w', encoding='utf-8') as s:
        s.write('// Gerado por scripts/gerar-narracao-eleven.py. { id: { h: hashDoTexto, d: duracaoEmSegundos, v: voz } }\n'
                f'export const NARRACAO = {json.dumps(dict(sorted(mapa.items())), ensure_ascii=False, indent=1)};\n')
    print(f"{len(mapa)} de {len(textos)} áudios no curso, {sum(v['d'] for v in mapa.values()) / 60:.0f} minutos", flush=True)


def ler_mapa():
    import re
    m = re.search(r'NARRACAO = (\{.*\});', open(MAPA, encoding='utf-8').read(), re.S) if os.path.exists(MAPA) else None
    return json.loads(m[1]) if m else {}


ANTIGO = ler_mapa()
if __name__ == '__main__':
    os.makedirs(CACHE, exist_ok=True)
    textos = json.load(open(TEXTOS, encoding='utf-8'))
    fila = list({guardado(fala(t['texto'])): t for t in textos if not os.path.exists(guardado(fala(t['texto'])))}.values())
    letras = sum(len(fala(t['texto'])) for t in fila)
    print(f'{len(fila)} textos para gravar, {letras} letras, cerca de {letras * 0.44:.0f} créditos', flush=True)
    if '--conta' in arg: sys.exit()
    if not TETO: sys.exit('Informe --teto=CREDITOS.')
    if '--so' in arg: fila = fila[:int(arg['--so'])]
    chave = gravar.chave_eleven()
    with ThreadPoolExecutor(PARALELO) as p: list(p.map(lambda t: gravar_texto(t, chave), fila))
    print(f"gastos: {gasto['creditos']} créditos em {gasto['letras']} letras, {gasto['feitos']} textos", flush=True)
    montar(textos)
