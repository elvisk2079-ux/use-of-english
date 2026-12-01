#!/bin/bash
# usage: test.sh u11
cd "$(dirname "$0")"
for f in packs/$1-*.js; do n=$(basename $f .js); python3 engine/build.py $f out/$n.html >/dev/null || echo FAIL $n; done
( node engine/smoke.js out/$1-*.html | grep -v " ok drills=" ; node engine/coverage.js out/$1-*.html | grep -v "4+"; node engine/keys.js packs/$1-*.js | grep -v "checked ok"; node engine/answers.js out/$1-*.html | grep -v "all typed" ) 2>&1 | grep -v "^\s*at " | head -40
node -e 'const fs=require("fs");for(const f of process.argv.slice(1)){const s=fs.readFileSync(f,"utf8");for(const m of s.matchAll(/\{\{(.+?)\}\}/g)){let spec=m[1];const i=spec.lastIndexOf("#");if(i>-1)spec=spec.slice(0,i);const o=spec.split("|");const st=o.filter(x=>x.startsWith("*")).length;const plain=o.map(x=>x.replace(/^\*/,"").toLowerCase());if(st!==1||new Set(plain).size!==plain.length)console.log("OPT",f,m[1]);}}' packs/$1-*.js
echo "tested $1: $(ls out/$1-*.html | wc -l) pages"
