# Usage : python3 tools/pdf2cours.py aide.pdf  ->  public/cours.json
import pdfplumber,json,re,sys
mods=[];prev=None
def cell(s):
    out=''
    for l in (s or '').split('\n'):
        glue=out and (out[-1] in '._-(' or l[0:1] in '._);' or (len(l)<=3 and out[-1].isalnum()))
        out+=l if not out or glue else ' '+l
    return out
def add(t,x,**k): mods[-1]['blocs'].append(dict(t=t,x=x,**k))
with pdfplumber.open(sys.argv[1]) as pdf:
    for pg in pdf.pages[2:]:
        tabs=pg.find_tables();items=[(t.bbox[1],'tab',t) for t in tabs]
        for l in pg.extract_text_lines():
            if l['top']<50 or any(t.bbox[1]-1<=l['top']<=t.bbox[3] for t in tabs): continue
            items.append((l['top'],'l',l))
        for top,kind,o in sorted(items,key=lambda i:i[0]):
            if kind=='tab':
                r=[[cell(c) for c in row] for row in o.extract()]
                add('tab','',head=r[0],rows=r[1:]);prev=None;continue
            c=next(c for c in o['chars'] if c['text'].strip());s=o['text'].strip();f=c['fontname'];z=c['size']
            if z>=16:
                if prev and prev[0]=='titre': mods[-1]['titre']+=' '+s
                else: mods.append({'titre':s,'blocs':[]})
                prev=('titre',top);continue
            if not mods or (z<9.5 and 'Bold' in f) or s.startswith('Aide-mémoire'): prev=None;continue
            if 'Courier' in f:
                line=' '*max(0,round((c['x0']-69)/(z*0.6)))+s
                if prev and prev[0]=='c': mods[-1]['blocs'][-1]['x']+='\n'+line
                else: add('c',line)
                prev=('c',top);continue
            if 'Oblique' in f or z>=12: add('h',s);prev=None;continue
            if s.startswith('(cid:127)') or s.startswith('•'):
                add('li',s.replace('(cid:127)','').lstrip('• '));prev=('li',top);continue
            if prev and prev[0] in('p','li') and top-prev[1]<z*1.9:
                mods[-1]['blocs'][-1]['x']+=' '+s;prev=(prev[0],top)
            else: add('p',s);prev=('p',top)
FIX="Lisez le message en entier. En Python, la dernière ligne donne le type d’erreur. En JavaScript et en Java, c’est la première ligne ; les lignes « at ... » qui suivent disent où."
for m in mods:
    for b in m['blocs']:
        if 'de bas en haut' in b['x']: b['x']=re.sub(r'Lis toujours le message.*',FIX,b['x'])
json.dump(mods,open('public/cours.json','w'),ensure_ascii=False)
for m in mods: print(m['titre'],len(m['blocs']),sum(len(b.get('rows',[])) for b in m['blocs']))
