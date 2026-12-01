# compact spec -> pack js.  usage: python3 gen.py spec.py  (spec defines PACKS list)
import json,sys,runpy
J=lambda x: json.dumps(x,ensure_ascii=False)
DEF={
 'c':("Choose the right option","Choose","Tap the option that fits."),
 'm':("Which one is right?","Which one","Tap the right answer."),
 'mean':("What does it mean?","Meaning","Read the meaning and tap the word or phrase."),
 'w':("Write the missing word","Write it","Write the missing word or words."),
 'tf':("Right or wrong?","Right or wrong","Is the sentence correct?"),
 'tr':("Say it in English","Translate","Say it aloud, then type it. The check looks for the key words."),
 'o':("Build the sentence","Build it","Put the words in order."),
 'text':("Text","Text","Read the text and fill in the gaps."),
}
def pack(p):
    out=[f"// TITLE: {p['title']}",f"// EYEBROW: {p['eyebrow']}",f"// SUB: {p['sub']}",f"// BOARD: {p.get('board','Your phrases')}",
         f"const META = {{ ls: {J(p['ls'])} }};","const P = ["]
    pl=[]
    for it in p['items']:
        d={'id':it['id'],'phrase':it['phrase'],'ru':it['ru']}
        if it.get('en'): d['en']=it['en']
        pl.append('  '+J(d))
    out.append(',\n'.join(pl)); out.append('];'); out.append('const DRILLS = [')
    ds=[]
    for k in p['drills']:
        ov=p.get('titles',{}).get(k,{})
        t,s,ins=DEF[k]; t=ov.get('title',t); s=ov.get('short',s); ins=ov.get('instr',ins)
        if k=='mean':
            ds.append(f'  {{ type: "meaning", title: {J(t)}, short: {J(s)}, instr: {J(ins)} }}'); continue
        if k=='text':
            tx=p['text']
            ds.append(f'  {{ type: "gaps", title: {J(tx["title"])}, short: {J(tx.get("short","Text"))}, layout: "text", keepOrder: true, instr: {J(tx.get("instr",ins))},\n    items: [ {{ t: {J(tx["t"])} }} ] }}'); continue
        rows=[]
        for it in p['items']:
            for v in (it.get(k) if isinstance(it.get(k),list) and k in('c','w') else [it.get(k)] if it.get(k) is not None else []):
                if k in('c','w'): rows.append(f'{{ id: {J(it["id"])}, t: {J(v)} }}')
                elif k=='m': rows.append(f'{{ id: {J(it["id"])}, q: {J(v[0])}, o: {J(v[1])} }}')
                elif k=='tf':
                    r={'id':it['id'],'t':v[0],'ok':v[1] is True}
                    if v[1] is not True: r['fix']=v[1]
                    rows.append(J(r))
                elif k=='tr': rows.append(J({'id':it['id'],'ru':v[0],'en':v[1],'key':v[2]}))
                elif k=='o':
                    r={'id':it['id'],'s':v[0] if isinstance(v,(list,tuple)) else v}
                    if isinstance(v,(list,tuple)) and len(v)>1: r={'id':it['id'],'q':v[1],'s':v[0]}
                    rows.append(J(r))
        typ={'c':'gaps','w':'gaps','m':'mcq','tf':'tf','tr':'translate','o':'order'}[k]
        extra=''
        if ov.get('note'): extra=f', note: {J(ov["note"])}'
        ds.append(f'  {{ type: "{typ}", title: {J(t)}, short: {J(s)}, instr: {J(ins)}{extra},\n    items: [\n      '+',\n      '.join(rows)+'\n    ] }')
    out.append(',\n'.join(ds)); out.append('];')
    open('packs/'+p['file']+'.js','w').write('\n'.join(out)+'\n')
    print('wrote',p['file'])
for p in runpy.run_path(sys.argv[1])['PACKS']: pack(p)
