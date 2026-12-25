#!/usr/bin/env python3
"""A preview for every texture, look and rig, made by the demo scene itself.  pictures.py [only,these]   needs: playwright, Pillow, three.js in parts/node_modules or THREE_DIR"""
import base64,io,json,os,subprocess,sys
from PIL import Image
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); P=os.path.join(H,'..'); O=os.path.join(P,'pictures'); os.makedirs(O,exist_ok=True)
L=[p['id'] for p in json.load(open(P+'/parts.json'))]; J={}
G=dict(ink='moss',water='sand',pixel='moss',clay='planks',neon='stone',paper='moss',stitch='weave',comic='sand',wood='moss',riso='sand',plan='stone',glass='moss',chalk='stone',type='moss',oil='moss'); AN=['fox','deer','wolf','bear','horse','cat','badger','elephant']
for i,p in enumerate(L):
    if p.startswith('texture-') and p!='texture-normal-map': J[p]=dict(look='classic',ground=p[8:],animal=AN[i%8],pace=1.4)
    if p.startswith('look-'): J[p]=dict(look=p[5:],ground=G[p[5:]],animal=AN[i%8] if i%2 else 'fox',pace=1.6)
J.update({'rig-four-legs':dict(look='classic',ground='sand',animal='horse',pace=6),'rig-tail':dict(look='classic',ground='snow',animal='fox',pace=5),'rig-face':dict(look='classic',ground='moss',animal='cat',pace=0),'texture-normal-map':dict(look='classic',ground='stone',animal='badger',pace=1)})
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None; bad=0
s=subprocess.Popen(['node',P+'/parts.mjs','serve','0'],stdout=subprocess.PIPE,text=True); port=s.stdout.readline().split()[-1]
try:
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-angle=gl-egl','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':640,'height':400}); E=[]; g.on('pageerror',lambda e:E.append(str(e)))
        g.goto(f'http://127.0.0.1:{port}/parts/show/?bare=1&at=0.1'); g.wait_for_function('window.ready',timeout=60000)
        for k,v in J.items():
            if only and k not in only: continue
            u=g.evaluate("([v,at])=>{show(v,at);return document.querySelector('canvas').toDataURL('image/png')}",[v,4+len(k)%5*.37]); im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'); lo,hi=zip(*im.getextrema())
            if max(h-l for l,h in zip(lo,hi))<40: print('empty picture:',k); bad+=1
            im.save(f'{O}/{k}.jpg',quality=84,optimize=True)
        b.close()
    if E: print(E[:3]); bad+=1
finally: s.terminate()
print(len(os.listdir(O)),'pictures'); sys.exit(1 if bad else 0)
