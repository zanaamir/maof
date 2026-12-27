"""פס מוזיקה מקורי, חלש, שיורד בזמן משפטי הקריינות."""
import json,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
SR=48000;rg=np.random.default_rng(4)
f=lambda m:440*2**((m-69)/12)
def lp(x,c,o=2):return sosfilt(butter(o,c,fs=SR,output='sos'),x)
def hp(x,c,o=2):return sosfilt(butter(o,c,'high',fs=SR,output='sos'),x)
tt=lambda d:np.arange(int(d*SR))/SR
def add(b,x,t,g=1):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    n=min(len(x),len(b)-i)
    if n>0:b[i:i+n]+=x[:n]*g
def kick():t=tt(.32);return np.sin(2*np.pi*(48*t+ 105/28*(1-np.exp(-28*t))))*np.exp(-9*t)
def clap():t=tt(.22);return hp(rg.normal(size=len(t)),1100)*np.exp(-22*t)*.5
def hat(d=.05):t=tt(d*2);return hp(rg.normal(size=len(t)),7500)*np.exp(-t/d*3)*.28
def pluck(m,d,k):
    t=tt(d);w=f(m)
    if k==0:x=np.sin(2*np.pi*w*t+2.2*np.exp(-9*t)*np.sin(4*np.pi*w*t))
    elif k==1:x=sum(np.sin(2*np.pi*w*n*t)/n*np.exp(-t*(3+n*2.2)) for n in range(1,9))
    else:x=np.sin(2*np.pi*w*t)+.45*np.sin(2*np.pi*w*3.01*t)*np.exp(-14*t)+.2*np.sin(2*np.pi*w*5.4*t)*np.exp(-24*t)
    return x*np.exp(-t*4.2)*np.minimum(1,t/.004)
def pad(m,d):
    t=tt(d);x=sum(np.sin(2*np.pi*f(m)*n*(1+q)*t+q*999)/n for n in range(1,6) for q in(-.0025,.0025))
    return lp(x,1400)*np.minimum(1,t/.25)*np.minimum(1,(d-t)/.25)
def bass(m,d):t=tt(d);return np.tanh(1.6*(np.sin(2*np.pi*f(m)*t)+.35*np.sin(4*np.pi*f(m)*t)))*np.exp(-2.2*t)*np.minimum(1,t/.005)*np.minimum(1,(d-t)/.02)
def whoosh():
    t=tt(.55);n=rg.normal(size=len(t));e=np.exp(-((t-.27)/.11)**2);return (lp(hp(n,500),4200)*e+ .5*hp(n,5000)*np.exp(-((t-.33)/.07)**2))*.55
def ding(m):t=tt(.9);return sum(np.sin(2*np.pi*f(m+k)*t)*np.exp(-t*(5+k/3))*a for k,a in((0,1),(12,.4),(19,.25)))*np.minimum(1,t/.003)
PR=[[(0,4,7),(7,11,14),(9,12,16),(5,9,12)],[(9,12,16),(5,9,12),(0,4,7),(7,11,14)],[(0,4,7,11),(9,12,16,19),(5,9,12,16),(7,11,14)],[(5,9,12),(7,11,14),(9,12,16),(0,4,7)]]
# bpm,key,prog,pluck,density pattern
ST=[(118,57,0,0,[0,3,6,8,11,14]),(124,59,1,1,[0,2,4,6,8,10,12,14]),(112,55,2,2,[0,3,6,10,12]),(104,60,2,0,[0,4,7,10,14]),(126,57,1,1,[0,3,6,9,12,14]),(96,62,2,2,[0,6,8,14]),(108,60,0,2,[0,2,6,8,10,14]),(116,58,3,0,[0,3,6,8,10,13]),(122,56,1,0,[0,2,3,6,8,11,14]),(120,59,3,1,[0,4,6,8,12,14])]
def make(tl,dur,n,path):
    bpm,key,pr,pk,pt=ST[n];N=int(round(dur*SR));beat=60/bpm;bar=beat*4;L=np.zeros(N);R=np.zeros(N);low=np.zeros(N);dr=np.zeros(N)
    c1=tl[1][0];off=c1%bar-bar if False else (c1%beat)-beat*4
    b=0;t0=off
    while t0<dur:
        ch=PR[pr][b%4]
        for m in ch:
            z=pad(key+m-(12 if m>9 else 0),bar+.2);add(L,z,t0,.05);add(R,z,t0+.012,.05)
        for j,s in enumerate(pt):
            m=key+12+ch[(j*2+b)%len(ch)]+(12 if j%4==3 else 0);z=pluck(m,.7,pk);u=t0+s*beat/4;g=.2
            add(L,z,u,g*(.65+.35*(j%2)));add(R,z,u,g*(1-.35*(j%2)));add(L,z,u+beat*.75,g*.25);add(R,z,u+beat*1.5,g*.2)
        for s in range(16):
            u=t0+s*beat/4;full=u>=c1-.02 and u<tl[-1][1]+tl[-1][2]
            if full:
                if s%4==0:add(dr,kick(),u,.62)
                if s in(4,12):add(dr,clap(),u,.42)
                if s%2==0 or n%3==0:add(dr,hat(.03 if s%4 else .05),u,.55 if s%4==2 else .3)
                if s in(0,3,6,10):add(low,bass(key-24+ch[0]-(12 if ch[0]>7 else 0)+0,beat*.7),u,.3)
            elif s%4==0:add(dr,hat(),u,.4)
        t0+=bar;b+=1
    sfx=np.zeros(N);duck=np.ones(N)
    for i,(a,s,d) in enumerate(tl):
        duck[int(max(0,s-.12)*SR):int((s+d+.05)*SR)]=.62
        if i:add(sfx,whoosh(),a-.12,.2)
    k=int(.18*SR);duck=np.convolve(np.pad(duck,k,mode='edge'),np.ones(k)/k,'same')[k:-k]
    e=tl[-1][0];add(sfx,ding(key+24),e+.12,.1);add(sfx,ding(key+31),e+1.15,.08)
    M=np.stack([(L+low+dr)*duck,(R+low+dr)*duck],1)*.62+sfx[:,None]
    fo=int(.7*SR);M[-fo:]*=np.linspace(1,0,fo)[:,None]**1.4;M=np.tanh(M*1.05)
    M=M/np.abs(M).max()*.9;sf.write(path,M,SR)
    import subprocess,re
    o=subprocess.run(['ffmpeg','-hide_banner','-i',path,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    g=10**((-20-float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1]))/20);sf.write(path,np.clip(M*min(g,1),-1,1),SR)
