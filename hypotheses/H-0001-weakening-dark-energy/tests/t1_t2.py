# H-0001, tests T1 and T2, written again from scratch in Python (standard library only).
# It shares the data file with t1.js and nothing else. Prints one JSON line.
# Run it through: python tools/run.py H-0001 T2
import json,math,os,sys
D=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','datasets','desi-dr2-bao','bao.json'),encoding='utf-8'))['rows']
c=299792.458
def gl(n):
    xs,ws=[],[]
    for i in range(n):
        x=math.cos(math.pi*(i+.75)/(n+.5))
        for _ in range(100):
            p0,p1=1.,0.
            for j in range(n): p0,p1=((2*j+1)*x*p0-j*p1)/(j+1),p0
            dp=n*(x*p0-p1)/(x*x-1); dx=p0/dp; x-=dx
            if abs(dx)<1e-15: break
        xs.append(x); ws.append(2/((1-x*x)*dp*dp))
    return xs,ws
X,W=gl(24)
def integ(f,a,b,k=1):
    s=0;h=(b-a)/k
    for i in range(k):
        m=a+h*(i+.5)
        s+=sum(w*f(m+h/2*x) for x,w in zip(X,W))*h/2
    return s
def nm(f,x0,st,it=400):
    n=len(x0);S=[list(x0)]+[[x0[j]+(st[j] if j==i else 0) for j in range(n)] for i in range(n)];F=[f(s) for s in S]
    for _ in range(it):
        o=sorted(range(n+1),key=lambda i:F[i]);S=[S[i] for i in o];F=[F[i] for i in o]
        if F[-1]-F[0]<1e-9: break
        g=[sum(s[j] for s in S[:-1])/n for j in range(n)]
        P=lambda t:[g[j]+t*(S[-1][j]-g[j]) for j in range(n)]
        r=P(-1);fr=f(r)
        if fr<F[0]:
            e=P(-2);fe=f(e);S[-1],F[-1]=(e,fe) if fe<fr else (r,fr)
        elif fr<F[-2]: S[-1],F[-1]=r,fr
        else:
            q=P(.5);fq=f(q)
            if fq<F[-1]: S[-1],F[-1]=q,fq
            else:
                S=[S[0]]+[[S[0][j]+.5*(s[j]-S[0][j]) for j in range(n)] for s in S[1:]];F=[F[0]]+[f(s) for s in S[1:]]
    i=min(range(n+1),key=lambda i:F[i]);return S[i],F[i]
def lawx(x): return lambda a:1+x*math.log(a,2)
def laww(w): return lambda a:a**(-3*(1+w))
def bao(dm,dh):
    s=0
    for r in D:
        m,h=dm(r['z']),dh(r['z'])
        if 'DV' in r: s+=(((r['z']*m*m*h)**(1/3)-r['DV'][0])/r['DV'][1])**2
        else:
            u=(m-r['DM'][0])/r['DM'][1];v=(h-r['DH'][0])/r['DH'][1];k=r['r'];s+=(u*u+v*v-2*k*u*v)/(1-k*k)
    return s
OR=9.1e-5
class NoExpansion(ValueError): pass
def expansion_rate(h2):
    if not h2 > 0: raise NoExpansion("No expanding solution: H squared is nonpositive")
    return math.sqrt(h2)
def t1(p,law):
    om,hr=p # hr=H0*rd/100
    if not .1<=om<=.6: return 1e9
    E=lambda z:expansion_rate(OR*(1+z)**4+om*(1+z)**3+(1-om-OR)*law(1/(1+z)))
    k=c/100/hr
    return bao(lambda z:k*integ(lambda q:1/E(q),0,z),lambda z:k/E(z))
# --- T2
og=2.4728e-5; Tn=1.6764e-4; NEFF=3.044; MNU=.06
def onu(a): # neutrinos: two massless, one 0.06 eV
    f=lambda y:(1+(.3173*y)**1.83)**(1/1.83)
    return .22711*og*NEFF/3*(2+f(MNU*a/Tn))/a**4
MU=(.01041,.02223,.14208)
CV=[[.006621e-9,.12444e-9,-1.1929e-9],[.12444e-9,21.344e-9,-94.001e-9],[-1.1929e-9,-94.001e-9,1488.4e-9]]
def inv3(m):
    a,b,c_,d,e,f,g,h,i=[v for r in m for v in r];A=e*i-f*h;B=-(d*i-f*g);C=d*h-e*g;de=a*A+b*B+c_*C
    return [[A/de,-(b*i-c_*h)/de,(b*f-c_*e)/de],[B/de,(a*i-c_*g)/de,-(a*f-c_*d)/de],[C/de,-(a*h-b*g)/de,(a*e-b*d)/de]]
IC=inv3(CV)
def Hz(obh,h,law): # returns H(z)/100
    nu0=onu(1);ode=h*h-obh-og-nu0
    return lambda z:expansion_rate(og*(1+z)**4+onu(1/(1+z))+obh*(1+z)**3+ode*law(1/(1+z)))
def theta(ob,obh,H,cal=1.):
    om=obh+onu(1);g1=.0783*ob**-.238/(1+39.5*ob**.763);g2=.560/(1+21.1*ob**1.81)
    zs=1048*(1+.00124*ob**-.738)*(1+g1*om**g2);R0=31500*ob*(2.7255/2.7)**-4
    rs=integ(lambda u:(lambda a:c/100/math.sqrt(3*(1+R0*a))/(a*a*H(1/a-1))*a)(math.exp(u)),math.log(1e-8),math.log(1/(1+zs)),6)
    dm=integ(lambda u:c/100*math.exp(u)/H(math.exp(u)-1),0,math.log(1+zs),6)
    return cal*rs/dm,zs,rs
CAL=1.;PL=(.02237,.1424,.6736);CAL=.0104110/theta(PL[0],PL[1],Hz(PL[1],PL[2],lawx(0)))[0]
def t2(p,law,parts=False):
    ob,obh,h=p[0]/100,p[1],p[2]
    if not(.018<ob<.027 and .1<obh<.2 and .4<h<1): return 1e9
    H=Hz(obh,h,law);rd=147.05*(ob/.02236)**-.13*(obh/.1432)**-.23*(NEFF/3.04)**-.1
    k=c/100/rd;b=bao(lambda z:k*integ(lambda q:1/H(q),0,z),lambda z:k/H(z))
    d=(theta(ob,obh,H,CAL)[0]-MU[0],ob-MU[1],obh-MU[2]);m=sum(d[i]*IC[i][j]*d[j] for i in range(3) for j in range(3))
    return (b,m) if parts else b+m
def fit(t,law,x0,st):
    def score(p):
        try: return t(p,law)
        except NoExpansion: return math.inf
    s,f=nm(score,x0,st);return nm(score,s,[q/5 for q in st])
def scan(t,L,lo,hi,x0,st):
    f=lambda v:fit(t,L(v),x0,st)[1];g=(5**.5-1)/2;a,b=lo,hi
    for _ in range(28):
        p,q=b-g*(b-a),a+g*(b-a)
        if f(p)<f(q): b=q
        else: a=p
    v=(a+b)/2;m=f(v);e=[]
    for s in(1,-1):
        l,h=0,.02
        while f(v+s*h)-m<1: h*=1.6
        for _ in range(25):
            q=(l+h)/2
            if f(v+s*q)-m<1: l=q
            else: h=q
        e.append(h)
    return v,m,e
if __name__=='__main__':
    which=sys.argv[1] if len(sys.argv)>1 else 'T1'
    t,x0,st=(t1,[.3,101.],[.02,1.]) if which=='T1' else (t2,[2.236,.142,.68],[.02,.001,.01])
    CLAIM=-.5
    L=fit(t,lawx(0),x0,st);C_=fit(t,lawx(CLAIM),x0,st);x,best,_=scan(t,lawx,-1,.6,x0,st)
    om=L[0][0] if which=='T1' else (L[0][1]+onu(1))/L[0][2]**2
    print(json.dumps({'sanity':round(om,4),'value':round(C_[1]-best,4),'gain_over_baseline':round(L[1]-C_[1],4),'best_x':round(x,4)}))
