"""Mô phỏng N-hạt kiểu particle-mesh, LCDM phẳng, tọa độ đồng chuyển động."""
import numpy as np, numba as nb, scipy.fft as sf, sys, time, os, tempfile
OUT=sys.argv[2] if len(sys.argv)>2 else os.path.join(tempfile.gettempdir(),'galaxy-seeds')   # nơi ghi kết quả
OM=0.31; OL=0.69; NSPEC=0.965; h=0.677; SIG8=0.81
def T_bbks(k):
    q=k/(OM*h)
    q=np.maximum(q,1e-9)
    return np.log(1+2.34*q)/(2.34*q)*(1+3.89*q+(16.1*q)**2+(5.46*q)**3+(6.71*q)**4)**-.25
def Pk(k): return k**NSPEC*T_bbks(k)**2
def sig8norm():
    k=np.logspace(-4,2,4000); x=k*8; W=3*(np.sin(x)-x*np.cos(x))/x**3
    return SIG8**2/np.trapezoid(Pk(k)*W*W*k**3/(2*np.pi**2),np.log(k))
def H(a): return np.sqrt(OM/a**3+OL)
def growth(a):
    x=np.linspace(1e-4,a,4000); return H(a)*np.trapezoid(1/(x*H(x))**3,x)
def F(a): return 1/np.sqrt(OM/a+OL*a*a)   # dx/da = F p/a^2 ; dp/da = -F grad phi
@nb.njit(parallel=True,fastmath=True)
def cic(pos,shape):
    # gom theo luồng để khỏi tranh chấp
    nx,ny,nz=shape; nt=nb.get_num_threads(); n=len(pos)
    g=np.zeros((nt,nx,ny,nz),np.float32)
    for t in nb.prange(nt):
        G=g[t]
        for i in range(n*t//nt,n*(t+1)//nt):
            x,y,z=pos[i]; ix=int(x);iy=int(y);iz=int(z);dx=x-ix;dy=y-iy;dz=z-iz
            ix%=nx;iy%=ny;iz%=nz;jx=(ix+1)%nx;jy=(iy+1)%ny;jz=(iz+1)%nz
            G[ix,iy,iz]+=(1-dx)*(1-dy)*(1-dz);G[jx,iy,iz]+=dx*(1-dy)*(1-dz);G[ix,jy,iz]+=(1-dx)*dy*(1-dz);G[ix,iy,jz]+=(1-dx)*(1-dy)*dz
            G[jx,jy,iz]+=dx*dy*(1-dz);G[jx,iy,jz]+=dx*(1-dy)*dz;G[ix,jy,jz]+=(1-dx)*dy*dz;G[jx,jy,jz]+=dx*dy*dz
    o=np.zeros((nx,ny,nz),np.float32)
    for i in nb.prange(nx):
        for t in range(nt): o[i]+=g[t,i]
    return o
@nb.njit(parallel=True,fastmath=True)
def interp(pos,G):
    nx,ny,nz=G.shape; n=len(pos); o=np.empty(n,np.float32)
    for i in nb.prange(n):
        x,y,z=pos[i]; ix=int(x);iy=int(y);iz=int(z);dx=x-ix;dy=y-iy;dz=z-iz
        ix%=nx;iy%=ny;iz%=nz;jx=(ix+1)%nx;jy=(iy+1)%ny;jz=(iz+1)%nz
        o[i]=G[ix,iy,iz]*(1-dx)*(1-dy)*(1-dz)+G[jx,iy,iz]*dx*(1-dy)*(1-dz)+G[ix,jy,iz]*(1-dx)*dy*(1-dz)+G[ix,iy,jz]*(1-dx)*(1-dy)*dz+G[jx,jy,iz]*dx*dy*(1-dz)+G[jx,iy,jz]*dx*(1-dy)*dz+G[ix,jy,jz]*(1-dx)*dy*dz+G[jx,jy,jz]*dx*dy*dz
    return o
def run(name,np3,boxw,seed,mesh=2,ngrow=2,a0=0.02,skip=2):
    out=os.path.join(OUT,name); os.makedirs(out,exist_ok=True)
    n=np.array(np3); m=n*mesh; cell=boxw/m[0]   # Mpc/h
    kx=[2*np.pi*sf.fftfreq(int(m[0]))[:,None,None],2*np.pi*sf.fftfreq(int(m[1]))[None,:,None],2*np.pi*sf.rfftfreq(int(m[2]))[None,None,:]]
    kx=[k.astype('f4') for k in kx]; k2=kx[0]**2+kx[1]**2+kx[2]**2; k2[0,0,0]=1
    # điều kiện đầu trên lưới hạt
    rng=np.random.default_rng(seed); w=rng.standard_normal(tuple(n)).astype('f4')
    q=[2*np.pi*sf.fftfreq(int(n[0]))[:,None,None],2*np.pi*sf.fftfreq(int(n[1]))[None,:,None],2*np.pi*sf.rfftfreq(int(n[2]))[None,None,:]]
    pc=boxw/n[0]; kk=np.sqrt(q[0]**2+q[1]**2+q[2]**2)/pc; kk[0,0,0]=1
    amp=np.sqrt(Pk(kk)*sig8norm()/pc**3); amp[0,0,0]=0
    dk=sf.rfftn(w,workers=4)*amp; kq2=(q[0]**2+q[1]**2+q[2]**2); kq2[0,0,0]=1
    D=growth(a0)/growth(1.); eps=1e-4; f=(np.log(growth(a0*(1+eps)))-np.log(growth(a0*(1-eps))))/(2*eps)
    lat=np.stack(np.meshgrid(*[np.arange(s) for s in n],indexing='ij'),-1).reshape(-1,3).astype('f4')
    psi=np.stack([sf.irfftn(1j*q[i]/kq2*dk,s=tuple(n),workers=4).astype('f4').ravel() for i in range(3)],-1)
    pos=((lat+.5+psi*D)*mesh).astype('f4'); mm=m.astype('f4'); pos%=mm
    mom=(psi*D*mesh*f*a0*a0*H(a0)).astype('f4')  # p=a^2 dx/dt
    print(name,'delta rms a=1',float(np.std(sf.irfftn(dk,s=tuple(n)))),'psi',float(psi.std()))
    al=list(np.exp(np.arange(np.log(a0),np.log(.1),.09)))+list(np.arange(.1,1.0001,.0125)); al=np.array(al)
    snaps=[]; t0=time.time(); mean=len(pos)/float(np.prod(m))
    for i,a in enumerate(al):
        rho=cic(pos,tuple(int(x) for x in m))/mean-1
        rk=sf.rfftn(rho,workers=4,overwrite_x=False)
        if i%skip==0 or i==len(al)-1:
            sm=sf.irfftn(rk*np.exp(-k2*.5*1.0**2),s=tuple(m),workers=4).astype('f4')
            d=interp(pos,sm); ld=np.clip(np.log10(np.maximum(1+d,.05))+1.3,0,4.3)/4.3
            u=np.empty((len(pos),4),'u2'); u[:,:3]=(pos/mm*65536).astype('u4')&65535; u[:,3]=(ld*65535).astype('u2')
            np.save(f'{out}/s{len(snaps):03d}.npy',u); snaps.append(a)
        if i==len(al)-1: break
        ph=-1.5*OM/a*rk/k2
        a1=al[i+1]; da=a1-a; am=(a+a1)/2
        # đá - trôi
        dkick=da if i==0 else (al[i+1]-al[i-1])/2
        if i==0: dkick=da/2
        for c in range(3):
            g=sf.irfftn(1j*kx[c]*ph,s=tuple(m),workers=4).astype('f4')
            mom[:,c]-=interp(pos,g)*F(a)*dkick
        pos+=mom*(F(am)*da/am**2); pos%=mm
        if i%10==0: print(i,round(a,3),'max',float(rho.max()),round(time.time()-t0,1),flush=True)
    np.save(f'{out}/a.npy',np.array(snaps)); print('done',len(snaps),round(time.time()-t0,1),out)
if __name__=='__main__':
    if sys.argv[1]=='main': run('main',(144,256,80),100.,2026)
    if sys.argv[1]=='test': run('test',(48,80,24),50.,1)
    if sys.argv[1]=='seeds':
        for s in (7,11,2024,2026): run(f'seed{s}',(88,88,40),70.,s,skip=3)
