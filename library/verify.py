#!/usr/bin/env python3
"""Asks GitHub about every project and profile of the library: is it there, was it moved, is it closed, which license, when was it last changed.
  python3 library/verify.py            writes library/data/github.json. Needs a token in GITHUB_TOKEN, or the program gh
Exit 1 if something is gone, closed or has a new name. Then correct data/projects.txt or data/people.txt."""
import datetime,json,os,subprocess,sys,urllib.request
H=os.path.dirname(os.path.abspath(__file__)); rows=lambda f:[[x.strip() for x in l.split(' | ')] for l in open(f'{H}/data/{f}.txt') if l.strip() and l[0]!='#']
names=list(dict.fromkeys([r[1] for r in rows('projects')]+[p.strip() for r in rows('people') for p in r[2].split(',')])); who=[r[0] for r in rows('people')]
key=os.environ.get('GITHUB_TOKEN') or subprocess.run(['gh','auth','token'],capture_output=True,text=True).stdout.strip()
def ask(q): return json.load(urllib.request.urlopen(urllib.request.Request('https://api.github.com/graphql',data=json.dumps({'query':'{'+q+'}'}).encode(),headers={'Authorization':'bearer '+key,'User-Agent':'library'}),timeout=60)).get('data') or {}
R={}; S=json.dumps; bad=[]
for i in range(0,len(names),50):
    part=names[i:i+50]; j=ask(' '.join(f'r{k}:repository(owner:{S(n.split("/")[0])},name:{S(n.split("/")[1])}){{nameWithOwner stargazerCount isArchived pushedAt licenseInfo{{spdxId}}}}' for k,n in enumerate(part)))
    for k,n in enumerate(part):
        v=j.get(f'r{k}')
        if not v: bad.append(f'{n}: gone'); continue
        if v['nameWithOwner'].lower()!=n.lower(): bad.append(f"{n}: is now {v['nameWithOwner']}")
        if v['isArchived']: bad.append(f'{n}: closed by its maker')
        R[n]={'stars':v['stargazerCount'],'licence':(v['licenseInfo'] or {}).get('spdxId'),'changed':v['pushedAt'][:10],'closed':v['isArchived']}
j=ask(' '.join(f'u{k}:repositoryOwner(login:{S(n)}){{login __typename repositories(ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){{totalCount}}}}' for k,n in enumerate(who))); P={}
for k,n in enumerate(who):
    v=j.get(f'u{k}')
    if v: P[n]={'group':v['__typename']=='Organization','projects':v['repositories']['totalCount']}
    else: bad.append(f'{n}: no such profile')
json.dump({'checked':datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d'),'projects':R,'people':P},open(f'{H}/data/github.json','w'),indent=0,sort_keys=True); print(f'{len(R)} projects, {len(P)} profiles'); print('\n'.join(bad)); sys.exit(1 if bad else 0)
