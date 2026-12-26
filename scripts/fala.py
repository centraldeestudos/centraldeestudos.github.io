"""Prepara o texto da aula para a voz: siglas, algarismos romanos e símbolos viram palavras. O texto da tela não muda."""
import re, unicodedata

ROMANO = r'(?:X[LC]|L?X{0,3})(?:IX|IV|V?I{0,3})'
VAL = dict(I=1, V=5, X=10, L=50, C=100)
SOBE = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁻⁺ᵗᵏ', '0123456789n-+tk'); DESCE = str.maketrans('₀₁₂₃₄₅₆₇₈₉ₙ₋₊ᵢₛ', '0123456789n-+is')
SIMBOLOS = [('¬', ' não '), ('∧', ' e '), ('∨', ' ou '), ('⊕', ' ou exclusivo '), ('⊻', ' ou exclusivo '), ('↔', ' se e somente se '), ('≡', ' equivale a '),
            ('⇒', ', logo, '), ('✗', 'um xis'), ('✓', 'um certo'), ('⊢', ' traço '), ('±', ' mais ou menos '), ('°', ' graus')]


def numero(r):
    v = [VAL[c] for c in r]
    return sum(-a if a < b else a for a, b in zip(v, v[1:] + [0]))


def romanos(t):
    n = lambda m: str(numero(m))
    # "II" e "IE" em lista de tributos são impostos, não incisos
    t = t.replace('II (importação), IE (exportação)', 'Imposto de Importação, Imposto de Exportação')
    t = re.sub(r'\bII(?=,? (?:e )?IE\b| \(importação\))', 'Imposto de Importação', t)
    t = re.sub(r'\bIEG\b', 'imposto extraordinário de guerra', t); t = re.sub(r'\bIE(?=[,. ;:)]| \()', 'Imposto de Exportação', t)
    t = re.sub(rf'\(({ROMANO}) e ({ROMANO})\)', lambda m: f'(incisos {n(m[1])} e {n(m[2])})' if m[1] and m[2] else m[0], t)
    t = re.sub(rf'(?<!\w)\((?![VX], (?:então|a|o|e)\b)({ROMANO})(?=[),])', lambda m: f'(inciso {n(m[1])}' if m[1] else m[0], t)
    t = re.sub(rf'\b(incisos? |tipo |[Ss]éculo )({ROMANO})\b', lambda m: m[1] + n(m[2]) if m[2] else m[0], t)
    t = re.sub(rf'\b(único, |caput e |[Aa]rt(?:igo|\.) \d+º?, |º, )({ROMANO})\b', lambda m: f'{m[1]}inciso {n(m[2])}' if m[2] else m[0], t)
    t = re.sub(rf'(?<![\w(])({ROMANO}) – ', lambda m: f'inciso {n(m[1])}, ' if m[1] else m[0], t)
    return re.sub(r'\b(?:II|III|IV|VI{1,3}|IX|X[IVXL]+|L[IVX]+)\b', lambda m: n(m[0]), t)


def fala(t):
    t = t.replace('p̂', 'p chapéu').replace('COUNT(*)', 'COUNT, asterisco,')
    t = t.replace('°C', '° Celsius').replace('|k|', 'módulo de k').replace('80/20', '80 20').replace('EC-', 'empréstimo compulsório de ').replace('Art. ', 'Artigo ')
    t = t.replace('débitos > créditos', 'débitos maiores que créditos').replace('créditos > débitos', 'créditos maiores que débitos')
    t = re.sub(r'[¬∧∨↔⊻⊕] \(([^)]*)\)', r'\1', t)  # símbolo já explicado entre parênteses
    t = re.sub(r'\b([np]|\d+)!(?=[ /()])', r'\1 fatorial', t); t = t.replace(')!', ') fatorial')
    t = re.sub(r'(?<=[)!l\da])/(?=[(a-z](?:\b|\(|aiz))', ' sobre ', t)
    t = re.sub(r'\b([1N]):([1NM])\b', r'\1 para \2', t); t = re.sub(r'\b([123])FN\b', lambda m: {'1': 'primeira', '2': 'segunda', '3': 'terceira'}[m[1]] + ' forma normal', t)
    t = t.replace('fatorial/', 'fatorial sobre ').replace(')/', ') sobre ')
    t = re.sub(r'(?<=[A-Za-z0-9])raiz de', ' raiz de', t); t = re.sub(r'(?<=\d)sigma', ' sigma', t)
    t = re.sub(r'\b0(\d)/0(\d)\b(?!/)', r'\1 do \2', t)
    t = re.sub(r'\*([^*\n]+)\*', r'\1', t)
    t = romanos(t)
    t = re.sub(r'\bEC (?=número|\d)', 'Emenda Constitucional ', t); t = re.sub(r'\bLC (?=número|\d)', 'Lei Complementar ', t); t = re.sub(r'\bDL (?=número|\d)', 'Decreto-Lei ', t)
    t = re.sub(r'(?<![\d/])(\d[\d.]*)/((?:19|20)\d\d)\b', r'\1 de \2', t)
    t = re.sub(r'(?<![\d/])(\d+)/(\d+)(?![\d/])', r'\1 sobre \2', t); t = re.sub(r'(?<=\w) / (?=\w)', ' sobre ', t)
    t = re.sub(r'[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁻⁺ᵗᵏ]+', lambda m: ' elevado a ' + m[0].translate(SOBE).replace('-', ' menos ').replace('+', ' mais '), t)
    t = re.sub(r'[₀₁₂₃₄₅₆₇₈₉ₙ₋₊ᵢₛ]+', lambda m: ' ' + m[0].translate(DESCE).replace('-', ' menos ').replace('+', ' mais '), t)
    t = re.sub(r'\bdm ao cubo\b', 'decímetro cúbico', t)  # "dm" era lido errado
    t = re.sub(r'\b1 ha\b', '1 hectare', t); t = re.sub(r'(?<=\d) ha\b', ' hectares', t)
    t = t.replace('^', ' elevado a ')
    for a, b in SIMBOLOS: t = t.replace(a, b)
    t = re.sub(r'\{\s*\}', 'chaves vazias', t); t = re.sub(r'[{\[]', '(', t); t = re.sub(r'[}\]]', ')', t)  # colchete seria lido como comando de emoção
    t = re.sub(r'\s*\+\s*', ' mais ', t); t = re.sub(r'\s<\s', ' menor que ', t); t = re.sub(r'\s>\s', ' maior que ', t); t = t.replace(' | ', ', ')
    t = re.sub(r'[ \t]+([,.;:)])', r'\1', t); t = re.sub(r'\( +', '(', t); t = re.sub(r',\s*,', ',', t)
    return unicodedata.normalize('NFC', re.sub(r'[ \t]{2,}', ' ', t)).strip()
