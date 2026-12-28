#!/usr/bin/env bash
# Sobe os três sites de demonstração, que ficam em pastas ao lado deste projeto.
cd "$(dirname "$0")/../.." || exit 1
trap 'kill 0' EXIT
python3 -m http.server 4301 --bind 127.0.0.1 -d demo-clinica &
python3 -m http.server 4302 --bind 127.0.0.1 -d demo-farmacia &
python3 -m http.server 4303 --bind 127.0.0.1 -d demo-petshop &
wait
