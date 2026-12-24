#!/usr/bin/env python3
"""Turns a film page into an MP4 with sound.   record.py FILM.html OUT.mp4 [--ground snow] [--fps 24] [--from 0] [--seconds 9]
Needs: pip install playwright && playwright install chromium, ffmpeg, node. The page draws one picture after the other, so a slow computer only takes longer."""
import argparse,base64,json,os,re,subprocess,sys,tempfile
from playwright.sync_api import sync_playwright
a=argparse.ArgumentParser(); a.add_argument('film'); a.add_argument('out'); a.add_argument('--ground',default='snow'); a.add_argument('--fps',type=int,default=24); a.add_argument('--from',dest='start',type=float,default=0); a.add_argument('--seconds',type=float); a=a.parse_args()
H=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p, tempfile.TemporaryDirectory() as t:
    b=p.chromium.launch(); g=b.new_page(); g.set_default_timeout(120000); g.goto('file://'+os.path.abspath(a.film)+'#still'); g.wait_for_function('window.film'); secs=g.evaluate('film.secs')-a.start; secs=min(secs,a.seconds) if a.seconds else secs; n=round(secs*a.fps)
    f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(a.fps),'-c:v','mjpeg','-i','-','-vf','scale=1080:1920:flags=lanczos:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast',t+'/v.mp4'],stdin=subprocess.PIPE)
    for i in range(n): f.stdin.write(base64.b64decode(g.evaluate("t=>{film.draw(t);return film.canvas.toDataURL('image/jpeg',.93).split(',')[1]}",a.start+i/a.fps)))
    f.stdin.close(); assert f.wait()==0
    S=[{'t':round(s-a.start,2),'ground':a.ground,'weight':.6} for s in g.evaluate('film.steps') if a.start<=s<a.start+secs-.4]; b.close()
    if S:
        json.dump(S,open(t+'/s.json','w')); subprocess.run(['node',H+'/../frameworks/ground-sounds/cli.mjs','--at',t+'/s.json',t+'/s.wav'],check=True,stdout=subprocess.DEVNULL); sound=['-i',t+'/s.wav']; mix='[0:a]volume=2.2[s];'
    else: sound=['-f','lavfi','-i','anullsrc=r=48000:cl=mono']; mix='[0:a]anull[s];'
    # a quiet chord under it, made here: nobody else owns it
    subprocess.run(['ffmpeg','-v','error','-y',*sound,'-f','lavfi','-i',f"aevalsrc='0.05*(sin(2*PI*110*t)+sin(2*PI*164.8*t)*0.7+sin(2*PI*220*t)*0.5+sin(2*PI*277.2*t)*0.35)*(0.75+0.25*sin(2*PI*0.13*t))':s=48000:d={secs}",'-filter_complex',mix+f'[1:a]lowpass=f=900,afade=t=in:d=0.6,afade=t=out:st={max(0,secs-1.6)}:d=1.5[m];[s]apad[q];[q][m]amix=inputs=2:duration=shortest:normalize=0[o]','-map','[o]','-ar','48000','-t',str(secs),t+'/mix.wav'],check=True)
    # measure, raise by what is missing, hold the peaks. Twice, because the limiter takes a little away
    loud=lambda f:float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1]); gain=-16-loud(t+'/mix.wav')
    for _ in range(3):
        subprocess.run(['ffmpeg','-v','error','-y','-i',t+'/mix.wav','-af',f'volume={gain}dB,alimiter=limit=0.8:level=false',t+'/out.wav'],check=True); miss=-16-loud(t+'/out.wav')
        if abs(miss)<.4: break
        gain+=miss
    subprocess.run(['ffmpeg','-v','error','-y','-i',t+'/v.mp4','-i',t+'/out.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-t',str(secs),a.out],check=True)
print(f'{a.out}: {secs:.1f} seconds, {n} pictures, {len(S)} steps')
