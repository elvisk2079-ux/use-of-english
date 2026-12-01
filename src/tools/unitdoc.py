import sys,json,subprocess,html,glob,re
u=sys.argv[1]; tsv=sys.argv[2]; e=html.escape; L=sys.argv[3] if len(sys.argv)>3 else f'Unit {u}'
base='https://elvisk2079-ux.github.io/use-of-english/'
packs={re.match(r'u\d+-\d\d',p.split('/')[-1]).group(0):p for p in glob.glob(f'packs/u{u}-*.js')}
out=f'<html><body><h1>Use of English B2 · {L} — интерактивные тренажёры</h1><p>Все тренажёры юнита: <a href="{base}#u{u}">{base}#u{u}</a></p><p>В каждом тренажёре: карточки (перевод, озвучка) + 5–6 упражнений. Все предложения и тексты новые.</p>'
for line in open(tsv):
    c=line.rstrip('\n').split('\t'); n,t,s,sec,url,pg=c
    key=url[:-5]; p=packs[key]; link=base+url
    src=open(p).read()
    P=json.loads(subprocess.check_output(['node','-e',f'const s=require("fs").readFileSync("{p}","utf8");const {{P,DRILLS}}=new Function(s+";return {{P,DRILLS}};")();console.log(JSON.stringify({{P,D:DRILLS.map(d=>d.title)}}))']))
    rows=''.join(f'<tr><td>{e(x["phrase"])}</td><td>{e(x.get("ru",""))}</td></tr>' for x in P['P'])
    out+=f'<h2>Ex {int(n)} – {e(t)}</h2><p><b>Тренажёр:</b> <a href="{link}">{link}</a></p><p>Учебник: {L}, {sec}, {pg}.</p><p>Карточки + {len(P["D"])} упражнений: {e(" · ".join(P["D"]))}.</p><table border="1" cellpadding="4"><tr><th>Выражение</th><th>Перевод / пояснение</th></tr>{rows}</table>'
out+='</body></html>'
open(f'doc{u}.html','w').write(out); print(u,len(out))
