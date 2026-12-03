"""Gera a narração neural das aulas com a voz pt-BR-AntonioNeural (edge-tts) e atualiza sefaz/src/data/narracao.js.

Uso:
  node scripts/textos-narracao.mjs /tmp/textos.json
  python scripts/gerar-narracao.py /tmp/textos.json

Só gera de novo os áudios cujo texto mudou (pelo hash). Os arquivos ficam em sefaz/audio/, em MP3 mono de 32 kbps,
para economizar espaço. Requer: pip install edge-tts e ffmpeg instalado.
"""
import asyncio, json, os, re, subprocess, sys, tempfile
import edge_tts

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PASTA = os.path.join(RAIZ, 'sefaz', 'audio')
MAPA = os.path.join(RAIZ, 'sefaz', 'src', 'data', 'narracao.js')
VOZ, RATE, PARALELO = 'pt-BR-AntonioNeural', '-5%', 4


def ler_mapa():
    if not os.path.exists(MAPA): return {}
    m = re.search(r'NARRACAO = (\{.*\});', open(MAPA, encoding='utf-8').read(), re.S)
    return json.loads(m.group(1)) if m else {}


def gravar_mapa(mapa):
    corpo = json.dumps(dict(sorted(mapa.items())), ensure_ascii=False, indent=1)
    open(MAPA, 'w', encoding='utf-8').write('// Gerado por scripts/gerar-narracao.py. { \'idDaAula-camada\': { h: hashDoTexto, d: duracaoEmSegundos } }\n'
                                             f'export const NARRACAO = {corpo};\n')


def duracao(arq):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', arq]).decode().strip())


async def gerar(item, sem, mapa, cont):
    async with sem:
        destino = os.path.join(PASTA, f"{item['id']}.mp3")
        with tempfile.NamedTemporaryFile(suffix='.mp3', delete=False) as tmp:
            bruto = tmp.name
        for tentativa in range(3):
            try:
                await edge_tts.Communicate(item['texto'], VOZ, rate=RATE).save(bruto)
                break
            except Exception as e:  # rede instável: tenta de novo
                if tentativa == 2: print('falhou', item['id'], e, flush=True); return
                await asyncio.sleep(3)
        await asyncio.to_thread(subprocess.run, ['ffmpeg', '-loglevel', 'error', '-y', '-i', bruto, '-ac', '1', '-ar', '24000', '-b:a', '32k', destino], check=True)
        os.unlink(bruto)
        mapa[item['id']] = {'h': item['h'], 'd': round(duracao(destino), 1)}
        cont[0] += 1
        if cont[0] % 10 == 0:
            gravar_mapa(mapa); print(f"{cont[0]} prontos", flush=True)


async def main(arq_textos):
    os.makedirs(PASTA, exist_ok=True)
    textos = json.load(open(arq_textos, encoding='utf-8'))
    mapa = ler_mapa()
    validos = {t['id'] for t in textos}
    for k in [k for k in mapa if k not in validos]: mapa.pop(k)
    fila = [t for t in textos if mapa.get(t['id'], {}).get('h') != t['h'] or not os.path.exists(os.path.join(PASTA, f"{t['id']}.mp3"))]
    print(f'{len(fila)} áudios para gerar de {len(textos)}', flush=True)
    sem, cont = asyncio.Semaphore(PARALELO), [0]
    await asyncio.gather(*(gerar(t, sem, mapa, cont) for t in fila))
    gravar_mapa(mapa)
    total = sum(v['d'] for v in mapa.values())
    print(f'ok: {len(mapa)} áudios, {total / 60:.0f} minutos de narração', flush=True)


asyncio.run(main(sys.argv[1]))
