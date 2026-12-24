#!/bin/sh
# Converte as páginas de revisão (revisao/*.html) para Word (.docx), com tabelas.
AQUI="$(cd "$(dirname "$0")" && pwd)"
if [ -n "$1" ]; then cd "$1/revisao" || exit 1; else cd "$AQUI/../revisao" || exit 1; fi
python3 "$AQUI/html-para-docx.py" . *.html && ls *.docx
