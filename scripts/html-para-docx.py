"""Converte as páginas de revisão (.html) em Word (.docx) com tabelas de verdade. O textutil do macOS perde as tabelas.
Uso: python3 scripts/html-para-docx.py <pasta de saída> arquivo.html [...]"""
import os, re, sys, zipfile
from html.parser import HTMLParser
from xml.sax.saxutils import escape

W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
LARG = 9638  # largura útil da página, em vigésimos de ponto
TAM = {'h1': 40, 'h2': 30, 'h3': 25, 'h4': 23}
VAZIO = '<w:p/>'


class Conv(HTMLParser):
    def __init__(s, quebra_h2):
        super().__init__(convert_charrefs=True)
        s.quebra_h2 = quebra_h2
        s.saida, s.runs, s.fmt, s.listas = [], [], [], []
        s.estilo, s.pular, s.quebra, s.item, s.tab = 'p', 0, False, None, None

    def alvo(s):
        return s.tab['cel'] if s.tab and s.tab['cel'] is not None else s.saida

    def fecha(s):
        if not any(t.strip() for t, _ in s.runs): s.runs = []; return
        s.runs[0] = (s.runs[0][0].lstrip(' '), s.runs[0][1])
        titulo = s.estilo in TAM
        pp = f'<w:pStyle w:val="Heading{s.estilo[1]}"/><w:keepNext/>' if titulo else ''
        if s.quebra: pp += '<w:pageBreakBefore/>'; s.quebra = False
        recuo = 360 * len(s.listas) + 60
        if s.item is not None:
            s.runs.insert(0, (s.item + '\t', frozenset())); s.item = None
            pp += f'<w:tabs><w:tab w:val="left" w:pos="{recuo}"/></w:tabs><w:ind w:left="{recuo}" w:hanging="360"/>'
        elif s.listas: pp += f'<w:ind w:left="{recuo}"/>'
        x = ''
        for t, f in s.runs:
            if t == '\n': x += '<w:r><w:br/></w:r>'; continue
            rp = ('<w:b/>' if 'b' in f or titulo else '') + ('<w:i/>' if 'i' in f else '') + (f'<w:sz w:val="{TAM[s.estilo]}"/>' if titulo else '')
            for k, parte in enumerate(t.split('\t')):
                x += f'<w:r><w:rPr>{rp}</w:rPr>' + ('<w:tab/>' if k else '') + f'<w:t xml:space="preserve">{escape(parte)}</w:t></w:r>'
        s.alvo().append(f'<w:p><w:pPr>{pp}</w:pPr>{x}</w:p>'); s.runs = []

    def handle_starttag(s, tag, attrs):
        a = dict(attrs); cls = a.get('class') or ''
        if tag in ('style', 'title', 'script'): s.pular += 1
        elif tag in TAM or tag in ('p', 'div', 'section'):
            s.fecha(); s.estilo = tag if tag in TAM else 'p'
            if 'page-break-before:always' in (a.get('style') or '') or (tag == 'h2' and s.quebra_h2 and 'semquebra' not in cls): s.quebra = True
            if cls == 'linha': s.alvo().append('<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="4" w:space="1" w:color="999999"/></w:pBdr></w:pPr></w:p>')
        elif tag in ('ul', 'ol'): s.fecha(); s.listas.append([tag, 0])
        elif tag == 'li':
            s.fecha(); s.estilo = 'p'; l = s.listas[-1]; l[1] += 1; s.item = '•' if l[0] == 'ul' else f'{l[1]}.'
        elif tag == 'br': s.runs.append(('\n', frozenset()))
        elif tag == 'table': s.fecha(); assert not s.tab, 'tabela dentro de tabela'; s.tab = {'linhas': [], 'cel': None}
        elif tag == 'tr': s.tab['linhas'].append([]); s.fmt.append('b' if cls == 'correta' else '-')
        elif tag in ('td', 'th'): s.fecha(); s.tab['cel'] = []; s.fmt.append('b' if tag == 'th' else '-'); s.estilo = 'p'
        elif tag in ('b', 'strong'): s.fmt.append('b')
        elif tag in ('i', 'em'): s.fmt.append('i')

    def handle_endtag(s, tag):
        if tag in ('style', 'title', 'script'): s.pular -= 1
        elif tag in TAM or tag in ('p', 'div', 'section', 'li'): s.fecha(); s.estilo = 'p'
        elif tag in ('ul', 'ol'): s.fecha(); s.listas.pop()
        elif tag in ('td', 'th'): s.fecha(); s.tab['linhas'][-1].append(s.tab['cel'] or [VAZIO]); s.tab['cel'] = None; s.fmt.pop()
        elif tag == 'tr': s.fmt.pop()
        elif tag == 'table': s.tabela()
        elif tag in ('b', 'strong', 'i', 'em'): s.fmt.pop()

    def handle_data(s, d):
        if s.pular or (s.tab and s.tab['cel'] is None): return
        t = re.sub(r'[ \t\r\n]+', ' ', d)
        if s.runs or t.strip(): s.runs.append((t, frozenset(s.fmt)))

    def tabela(s):
        ls = s.tab['linhas']; s.tab = None; n = max(map(len, ls))
        letras = lambda cel: len(re.sub('<[^>]+>', '', ''.join(cel)))
        peso = [min(max(max((letras(l[c]) for l in ls if c < len(l)), default=1), 5), 60) for c in range(n)]
        larg = [max(LARG * p / sum(peso), 700) for p in peso]; k = LARG / sum(larg); larg = [round(x * k) for x in larg]
        bord = ''.join(f'<w:{b} w:val="single" w:sz="4" w:space="0" w:color="888888"/>' for b in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'))
        x = f'<w:tbl><w:tblPr><w:tblW w:w="{LARG}" w:type="dxa"/><w:tblBorders>{bord}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="90" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr>'
        x += '<w:tblGrid>' + ''.join(f'<w:gridCol w:w="{l}"/>' for l in larg) + '</w:tblGrid>'
        for l in ls:
            l = l + [[VAZIO]] * (n - len(l))
            x += '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + ''.join(f'<w:tc><w:tcPr><w:tcW w:w="{larg[c]}" w:type="dxa"/></w:tcPr>{"".join(cel)}</w:tc>' for c, cel in enumerate(l)) + '</w:tr>'
        s.saida.append(x + '</w:tbl><w:p><w:pPr><w:spacing w:after="60" w:line="120" w:lineRule="exact"/></w:pPr></w:p>')


XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
ESTILOS = (f'{XML}<w:styles {W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia" w:eastAsia="Georgia" w:cs="Georgia"/><w:sz w:val="22"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault>'
           '<w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'
           + ''.join(f'<w:style w:type="paragraph" w:styleId="Heading{n}"><w:name w:val="heading {n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:spacing w:before="{280 - 40 * n}" w:after="80"/><w:outlineLvl w:val="{n - 1}"/></w:pPr></w:style>' for n in (1, 2, 3, 4)) + '</w:styles>')
WML = 'application/vnd.openxmlformats-officedocument.wordprocessingml'
TIPOS = (f'{XML}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
         f'<Override PartName="/word/document.xml" ContentType="{WML}.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="{WML}.styles+xml"/></Types>')
REL = XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/{}" Target="{}"/></Relationships>'
PAGINA = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr>'

saida = sys.argv[1]
for arq in sys.argv[2:]:
    html = open(arq, encoding='utf-8').read()
    c = Conv(bool(re.search(r'h2\{[^}]*page-break-before:always', html))); c.feed(html); c.close(); c.fecha()
    with zipfile.ZipFile(os.path.join(saida, os.path.basename(arq)[:-5] + '.docx'), 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('[Content_Types].xml', TIPOS); z.writestr('_rels/.rels', REL.format('officeDocument', 'word/document.xml'))
        z.writestr('word/_rels/document.xml.rels', REL.format('styles', 'styles.xml')); z.writestr('word/styles.xml', ESTILOS)
        z.writestr('word/document.xml', f'{XML}<w:document {W}><w:body>{"".join(c.saida)}{PAGINA}</w:body></w:document>')
