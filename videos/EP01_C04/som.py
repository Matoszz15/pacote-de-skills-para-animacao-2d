"""Som da cena EP01_C04, todo sintetizado (sem voz e sem música). Uso: python3 som.py saida.wav"""
import sys,wave,numpy as np
SR=48000;DUR=74;N=SR*DUR;R=np.random.default_rng(7);mix=np.zeros((N,2));T=np.arange(N)/SR
def banda(n,lo,hi):
    F=np.fft.rfft(R.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4)
    x=np.fft.irfft(F,n);return x/np.abs(x).max()
def bota(t,x,g=.2,pan=0):
    i=int(t*SR);x=x[:N-i]*g;mix[i:i+len(x),0]+=x*np.sqrt((1-pan)/2)*1.4;mix[i:i+len(x),1]+=x*np.sqrt((1+pan)/2)*1.4
def ruido(d,lo,hi,at=.01,q=None):
    n=int(d*SR);t=np.arange(n)/SR;return banda(n,lo,hi)*np.minimum(t/at,1)*np.exp(-t*(q or 5/d))*np.minimum((d-t)/.01,1)
def sino(d,fs,q):
    t=np.arange(int(d*SR))/SR;return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*q*(1+k*.5)) for k,(f,a) in enumerate(fs))*np.minimum(t/.001,1)
# lâmpada: volume muda com o que as personagens ouvem
zum=.5*np.sin(2*np.pi*120*T)+.25*np.sin(2*np.pi*240*T)+.12*np.sin(2*np.pi*360*T)+.10*np.sin(2*np.pi*3600*T)*(1+.3*np.sin(2*np.pi*120*T))
v=np.interp(T,[0,.3,12,12.2,15.5,15.8,18,18.3,22.3,22.6,41,41.5,54,56,66,69.9,69.96,74],[0,.03,.03,.04,.04,.02,.02,.011,.011,.03,.03,.036,.036,.04,.046,.046,0,0])
mix+=(zum*v)[:,None]
sala=banda(N,60,500)*np.interp(T,[0,.5,69.9,69.96,74],[0,.02,.02,0,0]);mix+=sala[:,None]
def pardal(t,g):
    for k in range(int(R.integers(2,5))):
        n=int(.07*SR);u=np.arange(n)/n;f=R.uniform(3300,4300)+900*np.sin(np.pi*u);bota(t+k*.13,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u)**2,g,-.6)
for t in [.9,3.1,6.6,10.4,24.9,29.3,32.6,35.1]:pardal(t,.022)
def passo(t,g=.16,pan=.5):bota(t,ruido(.22,250,1800,.05),g*.6,pan);bota(t+.12,ruido(.09,60,300,.003),g*1.3,pan)
def porta(t,g=.07):
    n=int(.4*SR);u=np.arange(n)/n;f=310+130*np.sin(np.pi*u)+25*np.sin(40*u);p=2*np.pi*np.cumsum(f)/SR;bota(t,(np.sin(p)+.5*np.sin(2*p)+.3*np.sin(3*p))*np.sin(np.pi*u)*(.6+.4*np.sign(np.sin(2*np.pi*38*u))),g,.6);bota(t+.38,ruido(.12,60,500,.003),g*2,.6)
agata=lambda d=.35:sino(d,[(2350,1),(3710,.5),(5230,.3)],16);vidro=lambda:sino(.3,[(2900,1),(4650,.4)],22)
for k in range(4):bota(.5+k,ruido(.55,1500,7000,.2,2),.06,.2)
bota(5.6,ruido(.25,500,2600,.04),.09,.2);bota(6.1,vidro(),.06,.2);bota(6.35,vidro(),.05,.2)
for k in range(2):bota(7.8+k*.6,ruido(.4,1500,7000,.15,2),.03)
bota(9.9,ruido(.3,2500,8000,.1),.025);bota(15.6,ruido(.35,900,4000,.12),.05)
porta(22.4);[passo(22.8+.55*k) for k in range(3)];bota(23,vidro(),.05,.1)
for t in [24.4,24.62,24.95,37,37.25,37.5]:bota(t,agata(.25),.035,.4)
for k in range(6):bota(28.7+k*.3,ruido(.2,900,4500,.06),.045,-.1)
for t in [31.3,31.5]:bota(t,ruido(.16,700,2600,.04),.06,.5)
passo(41.3);passo(42)
for t in [44.9,45.6,46.4]:bota(t,ruido(.4,700,3500,.15),.045)
bota(50.7,ruido(.3,50,260,.002),.6);bota(50.7,sino(.3,[(98,1),(151,.6)],18),.45);bota(50.7,agata(.3),.07)
n=int(1.2*SR);bota(52.6,banda(n,700,3500)*np.sin(np.pi*np.arange(n)/n)**2*(.5+.5*np.sin(np.arange(n)/SR*60)),.045,.1)
for k in range(3):passo(57.6+k*.5,.13-.03*k,.4+.2*k)
porta(58.55,.05)
bota(60.4,ruido(.12,900,5000,.002),.14);bota(60.45,agata(.2),.03);bota(61.8,ruido(.5,1200,6000,.15,2),.07)
u=np.arange(int(.18*SR))/SR;bota(68.4,np.sin(2*np.pi*(900*u+2600*u*u))*np.exp(-u*26),.08,-.2)
mix=np.tanh(mix*1.35)*.9
with wave.open(sys.argv[1],'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
print('pico',round(float(np.abs(mix).max()),3))
