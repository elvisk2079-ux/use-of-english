#!/bin/bash
# usage: publish.sh N "Unit N label"   (links$N.tsv must exist)
set -e
cd "$(dirname "$0")"; N=$1; L=$2
grep -q "links$N.tsv" engine/hub.py || python3 - "$N" "$L" <<'PY'
import sys,re
n,l=sys.argv[1],sys.argv[2]
s=open('engine/hub.py').read(); s=re.sub(r'\)\]\n', f'),("{l}","u{n}",load("links{n}.tsv"))]\n', s, count=1); open('engine/hub.py','w').write(s)
m=open('mksite.py').read(); m=re.sub(r"\)\]:", f"),({n},'links{n}.tsv')]:", m, count=1); open('mksite.py','w').write(m)
PY
grep -c "links$N.tsv" engine/hub.py mksite.py
python3 engine/hub.py >/dev/null && python3 mksite.py | tail -1
R=/home/claude/use-of-english
cd $R && git fetch -q --depth 5 origin && git reset -q --hard origin/main && cd - >/dev/null
cp site/index.html site/u$N-*.html $R/ && cp packs/u$N-*.js $R/src/packs/ && cp engine/hub.py $R/src/engine/ && cp links$N.tsv mksite.py $R/src/
cd $R && git add -A && git -c user.name=Elena -c user.email=elvisk2079@gmail.com commit -qm "Add Unit $N drills

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01MZJBZ44L1EhWQALotPs2MA" && git -c push.negotiate=true push -q origin HEAD && git log --oneline -1 && git status -sb | head -1
cd - >/dev/null; python3 unitdoc.py $N links$N.tsv "$L"; echo "sha256:$(sha256sum doc$N.html|cut -d' ' -f1):$PWD/doc$N.html"
