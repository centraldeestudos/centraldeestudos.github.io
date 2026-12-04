"""Narração do vídeo infantil “O que é tributo?” com uma voz para cada personagem da turma."""
import asyncio, json, os, subprocess, sys
import edge_tts

VOZES = {
  'teo': dict(voice='pt-BR-ThalitaMultilingualNeural', rate='+4%', pitch='+38Hz'),
  'graca': dict(voice='pt-BR-FranciscaNeural', rate='-6%', pitch='-4Hz'),
  'bit': dict(voice='pt-BR-AntonioNeural', rate='+6%', pitch='+22Hz'),
}
FALAS = [
  ('A', 'teo', 'Dona Graça! Quem paga a escola, o posto de saúde e o asfalto da rua?'),
  ('A', 'graca', 'Ótima pergunta, Téo! Somos todos nós, juntos.'),
  ('B', 'graca', 'Cada pessoa e cada empresa entrega um pouquinho de dinheiro para o governo. Esse dinheiro vai para o cofre da cidade, e de lá vira escola, hospital e rua.'),
  ('B', 'bit', 'Bip! Esse dinheiro tem nome: tributo!'),
  ('C', 'graca', 'Mas não é qualquer dinheiro. Para ser tributo, ele precisa seguir cinco regrinhas.'),
  ('C1', 'graca', 'Primeira: é pago em dinheiro. Não dá para pagar com limonada!'),
  ('C1', 'teo', 'Que pena!'),
  ('C2', 'graca', 'Segunda: é obrigatório. Não é presente, nem doação. Quem a lei manda pagar, paga.'),
  ('C3', 'graca', 'Terceira: não é castigo. Castigo por fazer coisa errada é multa, e multa não é tributo.'),
  ('C4', 'graca', 'Quarta: só existe se uma lei criar. Ninguém pode inventar um tributo do nada.'),
  ('C5', 'graca', 'Quinta: o governo cobra do jeitinho que a lei manda. O fiscal não escolhe de quem cobra, nem quanto cobra.'),
  ('C6', 'bit', 'Resumindo: dinheiro, obrigatório, não é castigo, criado por lei e cobrado seguindo a lei.'),
  ('D', 'teo', 'Então, se o meu tio atrasou a entrega de um papel e levou multa, essa multa é tributo?'),
  ('D2', 'graca', 'Não! A multa é um castigo por ter feito algo errado. Lembra da terceira regrinha? Castigo não é tributo.'),
  ('E', 'bit', 'E quando você compra um brinquedo, um pedacinho do preço é o ICMS, um tributo cobrado pelo estado.'),
  ('E2', 'teo', 'Então eu também ajudo a pagar a escola!'),
  ('F', 'graca', 'Isso mesmo! Agora abra a aula na Central de Estudos e treine com o jogo dos pares.'),
]
PAUSA = 0.45

async def main(pasta):
    os.makedirs(pasta, exist_ok=True); linhas = []; t = 0.6; partes = []
    for i, (cena, quem, texto) in enumerate(FALAS):
        mp3 = os.path.join(pasta, f'f{i:02d}.mp3')
        await edge_tts.Communicate(texto, **VOZES[quem]).save(mp3)
        wav = mp3.replace('.mp3', '.wav')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mp3, '-ar', '48000', '-ac', '1', wav], check=True)
        d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).decode())
        linhas.append({'cena': cena, 'quem': quem, 'texto': texto, 'ini': round(t, 3), 'fim': round(t + d, 3)})
        partes.append((wav, t)); t += d + PAUSA
    total = t + 1.8
    # mixa todas as falas no tempo certo
    entradas = sum([['-i', w] for w, _ in partes], [])
    filtros = ''.join(f'[{k}]adelay={int(ti*1000)}|{int(ti*1000)}[a{k}];' for k, (_, ti) in enumerate(partes))
    filtros += ''.join(f'[a{k}]' for k in range(len(partes))) + f'amix=inputs={len(partes)}:normalize=0,apad,atrim=0:{total:.2f},loudnorm=I=-16:TP=-1.5[out]'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *entradas, '-filter_complex', filtros, '-map', '[out]', '-ar', '48000', os.path.join(pasta, 'narracao.wav')], check=True)
    json.dump({'total': round(total, 2), 'falas': linhas}, open(os.path.join(pasta, 'linha.json'), 'w'), ensure_ascii=False, indent=1)
    print('total', round(total, 1), 's')

asyncio.run(main(sys.argv[1]))
