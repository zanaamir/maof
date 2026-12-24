#!/bin/sh
# בונה את stats/worker.js המוכן להדבקה ב־Cloudflare
cd "$(dirname "$0")" && node names.js > /tmp/_names.js && node -e "const f=require('fs');f.writeFileSync('worker.js',f.readFileSync('worker.src.js','utf8').replace('/*NAMES*/',()=>f.readFileSync('/tmp/_names.js','utf8')))"
