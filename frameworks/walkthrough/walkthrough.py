#!/usr/bin/env python3
"""A game plays itself and is filmed, one picture after the other. Works with any game that runs in a browser.
  walkthrough.py GAME PLAN.json OUT.jpg look     three small pictures of every shot on one sheet. Look at them first
  walkthrough.py GAME PLAN.json OUT.mp4 film     the film, and OUT.srt with what the player says about it
GAME is a folder with an index.html, or an address. Needs: pip install playwright && playwright install chromium, ffmpeg.
PLAN {size:[w,h], fps, player:"file.js", ready:"js that is true when the game has loaded", start:["button to press", ..], canvas:"#view" (optional, faster),
      paint_all: true if the game paints on top of old pictures and never clears them,
      shots:[{name, skip: seconds played but not filmed, secs: seconds filmed, until:"js: stop early", hide:"css of things to leave out", setup:"js"}]}
PLAYER a file that sets window.PLAYER = ({k, t, shot}) => what to do now. It is asked before every picture. It may answer
      {mouse:[x,y], down:true} {keys:["ArrowLeft"]} {say:"words for the subtitles"}, or do something itself and answer nothing."""
import base64,functools,http.server,json,os,subprocess,sys,threading
from playwright.sync_api import sync_playwright
if len(sys.argv)<5 or sys.argv[4] not in('look','film'): sys.exit(__doc__)
game,plan_file,out,what=sys.argv[1:5]; H=os.path.dirname(os.path.abspath(__file__)); P=json.load(open(plan_file)); W,Hi=P.get('size',[1080,1920]); FPS=P.get('fps',30); look=what=='look'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
if os.path.isdir(game):
    S=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=os.path.abspath(game))); threading.Thread(target=S.serve_forever,daemon=True).start(); game=f'http://127.0.0.1:{S.server_port}/'
blind=not P.get('paint_all',False); scale=P.get('scale',2); view={'width':round(W/scale),'height':round(Hi/scale)}; player=open(os.path.join(os.path.dirname(os.path.abspath(plan_file)),P['player'])).read(); shots=P['shots']; srt=[]; at=0.; report=[]; errors=[]
def pipe(*a): return subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-',*a],stdin=subprocess.PIPE)
F=pipe('-vf',f'scale=240:-2,tile=3x{len(shots)}:padding=6','-frames:v','1','-update','1','-q:v','3',out) if look else pipe('-vf',f'scale={W//2*2}:{Hi//2*2}:flags=lanczos:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','18','-movflags','+faststart',out+'.part.mp4')
with sync_playwright() as p:
    b=p.chromium.launch(args=P.get('browser',['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']))
    for n,s in enumerate(shots):
        c=b.new_context(viewport=view,device_scale_factor=1 if look else scale,service_workers='block'); g=c.new_page(); g.set_default_timeout(90000); g.on('pageerror',lambda e:errors.append(str(e)[:200]))
        g.add_init_script(f"window.WALK_SEED={s.get('seed',P.get('seed',7))}"); g.add_init_script(path=H+'/clock.js'); g.goto(game+s.get('hash','')); g.wait_for_function('()=>!!('+P.get('ready','document.readyState==="complete"')+')',polling=100)
        for q in P.get('start',[]): g.click(q)
        g.add_script_tag(content=player,type='module'); g.wait_for_function('()=>!!window.PLAYER',polling=100); g.evaluate('HOLD()')
        if s.get('hide'): g.add_style_tag(content=s['hide']+'{visibility:hidden!important}')
        if s.get('setup'): g.evaluate(s['setup'])
        keys=set(); down=False; mouse=None; skip=round(s.get('skip',0)*FPS); N=round(s['secs']*FPS); want={0,N//2,N-1}; said=''; since=0; got=0; last=None; same=0; why='time is up'
        ask=g.evaluate('a=>PLAYER(a)',{'k':-skip,'t':-skip/FPS,'shot':s})
        for k in range(-skip,N):
            do=ask or {}
            if 'mouse' in do and do['mouse']!=mouse: mouse=do['mouse']; g.mouse.move(*mouse)
            if 'down' in do and bool(do['down'])!=down: down=bool(do['down']); (g.mouse.down if down else g.mouse.up)()
            if 'keys' in do:
                for x in keys-set(do['keys']): g.keyboard.up(x)
                for x in set(do['keys'])-keys: g.keyboard.down(x)
                keys=set(do['keys'])
            now={'k':k+1,'t':(k+1)/FPS,'shot':s}; seen=k>=0 and (not look or k in want)
            ask=g.evaluate('async([ms,a,b])=>{window.BLIND=b;await STEP(ms);return a&&PLAYER(a)}',[1000/FPS,None if seen else now,blind and not any(0<=q-k<3 for q in (want if look else {max(k,0)}))]) # one call instead of two where no picture is taken
            if k<0: continue
            if do.get('say') and do['say']!=said:
                if said: srt.append((since,at+got/FPS,said))
                said,since=do['say'],at+got/FPS
            if not look or k in want:
                pic=base64.b64decode(g.evaluate("q=>document.querySelector(q).toDataURL('image/jpeg',.93).split(',')[1]",P['canvas'])) if P.get('canvas') else g.screenshot(type='jpeg',quality=93,animations='allow',caret='initial')
                same+=pic==last; last=pic; F.stdin.write(pic)
            if seen: ask=g.evaluate('a=>PLAYER(a)',now)
            got+=1
            if not look and s.get('until') and k>FPS and g.evaluate(s['until']): why='reached: '+s['until']; break
        if said: srt.append((since,at+got/FPS,said))
        at+=got/FPS; end=g.evaluate(P['score']) if P.get('score') else ''; report.append(f"{s.get('name',n+1)}: {got/FPS:.1f} s filmed, {skip/FPS:.0f} s played before, {why}{', '+str(end) if end else ''}{f', {same} pictures stood still' if not look else ''}"); print(report[-1],flush=True); c.close()
    b.close()
F.stdin.close(); bad=F.wait()
if bad: sys.exit('ffmpeg failed')
if not look:
    os.replace(out+'.part.mp4',out); T=lambda x:f'{int(x//3600):02}:{int(x//60%60):02}:{int(x%60):02},{int(x*1000%1000):03}'
    open(os.path.splitext(out)[0]+'.srt','w').write('\n'.join(f'{i+1}\n{T(a)} --> {T(b)}\n{w}\n' for i,(a,b,w) in enumerate(srt)))
if errors: print('The game complained: '+' | '.join(sorted(set(errors))[:4])); sys.exit(1)
print(f'{out}: {len(shots)} shots, {at:.1f} seconds')
