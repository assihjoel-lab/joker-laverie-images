import glob, subprocess, os, sys
D=3.2; X=0.5; FPS=30
for d in sorted(glob.glob('out_reels/*')):
    name=os.path.basename(d); fs=sorted(glob.glob(d+'/*.png')); n=len(fs)
    args=['ffmpeg','-y','-loglevel','error']
    for f in fs: args+=['-loop','1','-t',str(D),'-i',f]
    args+=['-f','lavfi','-t','60','-i','anullsrc=r=48000:cl=stereo']
    frames=int(D*FPS); fc=[]
    for i in range(n):
        fc.append(f"[{i}:v]scale=1188:2112,zoompan=z='min(zoom+0.0009,1.1)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s=1080x1920:fps={FPS},setsar=1,format=yuv420p[v{i}]")
    prev='v0'; off=D-X
    for i in range(1,n):
        fc.append(f"[{prev}][v{i}]xfade=transition=fade:duration={X}:offset={off:.2f}[x{i}]"); prev=f'x{i}'; off+=D-X
    total=D*n-X*(n-1)
    args+=['-filter_complex',';'.join(fc),'-map',f'[{prev}]','-map',f'{n}:a','-t',f'{total:.2f}',
           '-c:v','libx264','-preset','medium','-crf','23','-pix_fmt','yuv420p','-r',str(FPS),'-c:a','aac','-b:a','128k','-movflags','+faststart',f'reels_mp4/{name}.mp4']
    subprocess.run(args,check=True); print(name, round(total,1),'s', os.path.getsize(f'reels_mp4/{name}.mp4')//1024,'KB')
