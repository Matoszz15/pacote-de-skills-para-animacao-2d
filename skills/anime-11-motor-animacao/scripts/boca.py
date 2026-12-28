#!/usr/bin/env python3
"""Boca sincronizada: gera [[t, forma], ...] a partir do TEXTO (espeak-ng) ou do ÁUDIO gravado (Rhubarb).
  boca.py texto "Quem foi que bateu essa aqui?" 8.7 10.6        tempos previstos; sem o fim, usa o ritmo natural
  boca.py audio fala.wav 8.7 --rhubarb /caminho/rhubarb          tempos reais da gravação
  boca.py guia  "Quem foi..." guia.wav                           voz robótica, só para conferir o sincronismo
Formas: X parada, M p/b/m, F f/v, A, E, I, O, U, L língua, S dentes, K entreaberta"""
import sys,json,ctypes as C,ctypes.util,subprocess,wave
def forma(p):
    p=p.replace('ˈ','').replace('ˌ','').replace('ː','').replace('̃','').strip()
    if not p:return None
    for f,cs in dict(M='pbm',F='fv',S='szʃʒ',L='lnɲʎtdɾ',K='kgɡxhɣʁrjŋ',U='uwʊ',O='oɔ',I='iyɪ',E='eɛ',A='aæɐəɑʌ').items():
        if p[0] in cs:return f
    return None
class Ev(C.Structure):_fields_=[('type',C.c_int),('uid',C.c_uint),('tpos',C.c_int),('len',C.c_int),('apos',C.c_int),('sample',C.c_int),('user',C.c_void_p),('id',C.c_char*8)]
def falar(texto):
    L=C.CDLL(ctypes.util.find_library('espeak-ng') or 'libespeak-ng.so.1');sr=L.espeak_Initialize(2,0,None,3);L.espeak_SetVoiceByName(b'pt-br');L.espeak_SetParameter(1,150,0)
    fon=[];pcm=bytearray()
    @C.CFUNCTYPE(C.c_int,C.POINTER(C.c_short),C.c_int,C.POINTER(Ev))
    def cb(w,n,ev):
        if w and n:pcm.extend(C.string_at(w,n*2))
        i=0
        while ev[i].type:
            if ev[i].type==7:fon.append((ev[i].apos/1000,C.string_at(C.addressof(ev[i])+Ev.id.offset,8).split(b'\0')[0].decode('utf8','ignore')))
            i+=1
        return 0
    L.espeak_SetSynthCallback(cb);b=texto.encode();L.espeak_Synth(b,len(b)+1,0,0,0,1,None,None);L.espeak_Synchronize();return fon,bytes(pcm),sr
def arruma(v,a,b):
    r=[]
    for t,f in v:
        if f and(not r or r[-1][1]!=f):r.append([round(t,3),f])
    return (r if r and r[-1][1]=='X' else r+[[round(b,3),'X']])
def main():
    m=sys.argv[1]
    if m=='guia':
        _,p,sr=falar(sys.argv[2])
        with wave.open(sys.argv[3],'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes(p)
        return
    if m=='texto':
        a=float(sys.argv[3]);fon,p,sr=falar(sys.argv[2]);v=[(t,forma(f)) for t,f in fon];t0=next(t for t,f in v if f);fim=len(p)/2/sr;ult=max(t for t,f in v if f)+.12;n=min(ult,fim)-t0;b=float(sys.argv[4]) if len(sys.argv)>4 else a+n;k=(b-a)/n
        print(json.dumps(arruma([(a+(t-t0)*k,f) for t,f in v if f],a,b)))
    if m=='audio':
        a=float(sys.argv[3]);rh=sys.argv[sys.argv.index('--rhubarb')+1] if '--rhubarb' in sys.argv else 'rhubarb'
        c=json.loads(subprocess.run([rh,'-q','-r','phonetic','-f','json',sys.argv[2]],capture_output=True,text=True,check=True).stdout)['mouthCues']
        de=dict(A='M',B='S',C='E',D='A',E='O',F='U',G='F',H='L',X='X');print(json.dumps(arruma([(a+q['start'],de[q['value']]) for q in c],a,a+c[-1]['end'])))
main()
