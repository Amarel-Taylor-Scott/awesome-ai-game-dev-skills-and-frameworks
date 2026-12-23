#!/usr/bin/env python3
"""A clean copy of part of a private project. clean_copy.py FROM TO PATH [PATH ...] [--never WORD ...]
Copies only the paths you name. Stops without copying anything if a file holds something that looks private. A search for patterns is not an audit: read the difference before you push."""
import os,re,shutil,sys
a=sys.argv[1:]; never=[]
if '--never' in a: i=a.index('--never'); never=a[i+1:]; a=a[:i]
if len(a)<3: sys.exit(__doc__)
src,dst,paths=os.path.abspath(a[0]),os.path.abspath(a[1]),a[2:]
NO={'a secret':r'AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{20,}|\bsk-[A-Za-z0-9_-]{20,}|sk_liv[e]_|-----BEGIN [A-Z ]*PRIVATE KEY|xox[bp]-|\beyJ[\w-]{20,}\.eyJ','a private folder':r'/home/[a-z][\w-]*/|/Users/[A-Za-z][\w-]*/|C:\\Users\\','a mail address':r'[\w.+-]+@(?!example\.)[\w-]+\.(?:com|org|net|io|de)\b'}
SKIP={'.git','node_modules','__pycache__','.env'}
files=[]
for p in paths:
    q=os.path.join(src,p)
    if os.path.isfile(q): files.append(p)
    elif os.path.isdir(q):
        for d,D,F in os.walk(q): D[:]=[x for x in D if x not in SKIP]; files+=[os.path.relpath(os.path.join(d,f),src) for f in F if f not in SKIP]
    else: sys.exit(f'There is no {p}')
bad=[]
for f in files:
    b=open(os.path.join(src,f),'rb').read()
    if len(b)>40e6: bad.append(f'{f}: too big for GitHub')
    if b'\0' in b[:2000]: continue
    t=b.decode('utf8','ignore')
    for why,pat in [*NO.items(),*((f'the word "{w}"',re.escape(w)) for w in never)]:
        m=re.search(pat,t,re.I if why.startswith('the word') else 0)
        if m: bad.append(f'{f}: {why}, line {t[:m.start()].count(chr(10))+1}')
if bad: print('NOTHING COPIED'); print('\n'.join('  '+x for x in bad)); sys.exit(1)
for f in files: os.makedirs(os.path.dirname(os.path.join(dst,f)) or dst,exist_ok=True); shutil.copy2(os.path.join(src,f),os.path.join(dst,f))
print(len(files),'files copied, nothing that looks private')
