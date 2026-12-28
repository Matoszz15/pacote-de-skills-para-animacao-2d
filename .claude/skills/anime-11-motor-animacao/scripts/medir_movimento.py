#!/usr/bin/env python3
"""Mede, plano a plano, quanto do movimento é câmera e quanto é desenho.
Uso: medir_movimento.py video.mp4 0,4,9,12   (início de cada plano em segundos)
Precisa de: pip install opencv-python-headless
  camera   = deslocamento médio do quadro inteiro, em px/s (largura 640)
  vivo     = % média da tela que se move além da câmera
  parado   = % do tempo em que quase nada se move além da câmera (< 0,15% da tela)"""
import sys,cv2,numpy as np
cap=cv2.VideoCapture(sys.argv[1]);fps=cap.get(5);total=cap.get(7)/fps
ini=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else [0.];passo=max(1,round(fps/12));Q=[];i=0
while True:
    ok=cap.grab()
    if not ok:break
    if i%passo==0:
        f=cap.retrieve()[1];Q.append((i/fps,cv2.GaussianBlur(cv2.cvtColor(cv2.resize(f,(640,360),interpolation=cv2.INTER_AREA),6),(5,5),0)))
    i+=1
print('plano  duracao  camera  vivo%  parado%')
fim=ini[1:]+[total];soma=[]
for k,(a,b) in enumerate(zip(ini,fim)):
    q=[g for t,g in Q if a<=t<b-1e-6];cam=[];viv=[]
    for g,h in zip(q,q[1:]):
        fl=cv2.calcOpticalFlowFarneback(g,h,None,.5,3,21,3,5,1.1,0)
        p=np.mgrid[8:352:12,8:632:12].reshape(2,-1).T[:,::-1].astype(np.float32);d=fl[p[:,1].astype(int),p[:,0].astype(int)]
        tex=cv2.Laplacian(g,cv2.CV_32F);use=np.abs(tex[p[:,1].astype(int),p[:,0].astype(int)])>1.2
        M=cv2.estimateAffinePartial2D(p[use],(p+d)[use],ransacReprojThreshold=.4)[0] if use.sum()>12 else None
        if M is None:M=np.float32([[1,0,0],[0,1,0]])
        Y,X=np.mgrid[0:360,0:640];cx=M[0,0]*X+M[0,1]*Y+M[0,2]-X;cy=M[1,0]*X+M[1,1]*Y+M[1,2]-Y
        cam.append(np.hypot(cx,cy).mean());w=cv2.warpAffine(g,M,(640,360),borderMode=1);dif=cv2.absdiff(w,h)[6:-6,6:-6]
        viv.append((dif>5).mean()*100)
    cam,viv=np.array(cam),np.array(viv);soma.append((b-a,viv.mean(),(viv<.15).mean()*100));print(f'P{k+1:02d}   {b-a:6.1f}s {cam.mean()*fps/passo:7.1f} {viv.mean():6.2f} {(viv<.15).mean()*100:7.0f}')
s=np.array(soma);print(f'TOTAL {s[:,0].sum():5.1f}s         {np.average(s[:,1],weights=s[:,0]):6.2f} {np.average(s[:,2],weights=s[:,0]):7.0f}')
