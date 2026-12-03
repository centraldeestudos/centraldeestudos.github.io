#!/bin/sh
# Converte as páginas de revisão (revisao/*.html) para Word (.docx), usando o textutil do macOS.
cd "$(dirname "$0")/../revisao" || exit 1
for f in *.html; do textutil -convert docx -output "${f%.html}.docx" "$f" && echo "ok ${f%.html}.docx"; done
