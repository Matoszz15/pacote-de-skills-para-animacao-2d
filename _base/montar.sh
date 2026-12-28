#!/bin/bash
# Copia a base comum para as Skills e gera os pacotes em ../pacotes
# Uso: _base/montar.sh   (precisa do comando zip)
set -e
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
for s in "$RAIZ"/skills/*/; do
  mkdir -p "$s/references"; cp "$RAIZ/_base/protocolo.md" "$s/references/protocolo.md"
done
cp "$RAIZ/_base/validar_projeto.py" "$RAIZ/skills/anime-09-continuidade/scripts/"
rm -rf "$RAIZ/pacotes"; mkdir -p "$RAIZ/pacotes"
cd "$RAIZ/skills"
for s in */; do
  zip -qr "$RAIZ/pacotes/${s%/}.skill" "${s%/}" -x '*__pycache__*' '*.pyc' '*.DS_Store'
  echo "pacotes/${s%/}.skill"
done
