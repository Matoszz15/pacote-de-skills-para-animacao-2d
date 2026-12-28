"""Som do teste. python3 som.py saida.wav [voz1.wav voz2.wav]  (vozes entram em 8,75 s e 11,7 s)"""
import sys,wave,numpy as np
SR=48000;D=16.5;N=int(SR*D);R=np.random.default_rng(3);x=np.zeros(N);T=np.arange(N)/SR
def banda(n,a,b):
    F=np.fft.rfft(R.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);F*=1/(1+(a/np.maximum(f,1))**4)/(1+(f/b)**4);y=np.fft.irfft(F,n);return y/np.abs(y).max()
def bota(t,y,g):i=int(t*SR);y=y[:N-i];x[i:i+len(y)]+=y*g
def toque(d,a,b,q,at=.02):t=np.arange(int(d*SR))/SR;return banda(len(t),a,b)*np.minimum(t/at,1)*np.exp(-t*q)*np.minimum((d-t)/.01,1)
x+=.022*(np.sin(2*np.pi*120*T)+.4*np.sin(2*np.pi*240*T));x+=banda(N,60,500)*.02
for k in range(3):bota(.1+k*.8,toque(.6,1500,7000,2,.2),.07)
vento=.03+.5*np.exp(-((T-6.6)/.5)**2)+.22*np.exp(-((T-7.5)/.6)**2)+.07*np.exp(-((T-12.6)/.7)**2);x+=banda(N,180,900)*vento*(T>4);x+=banda(N,1500,6000)*vento*.18*(T>4)
bota(7.36,toque(.12,900,5000,30,.002),.16);bota(9.25,toque(.18,500,3000,18,.03),.05)
for k in range(4):bota(15.1+k*.39,toque(.06,300,1200,50,.003),.05)
for t0 in [1.2,3,4.7,5.3,11.1,14.3]:
    for k in range(3):n=int(.07*SR);u=np.arange(n)/n;f=R.uniform(3300,4200)+900*np.sin(np.pi*u);bota(t0+k*.13,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u)**2,.02)
for t,a in zip([8.75,11.7],sys.argv[2:]):
    with wave.open(a) as w:v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;sr=w.getframerate()
    bota(t,np.interp(np.arange(int(len(v)*SR/sr))*sr/SR,np.arange(len(v)),v),.7)
x*=np.minimum(1,T/.3)*np.minimum(1,(D-T)/.4);x=np.tanh(x*1.3)*.9
with wave.open(sys.argv[1],'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
