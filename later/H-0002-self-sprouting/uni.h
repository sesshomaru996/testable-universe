// Vũ trụ 16 loại hạt. Bản C, giống từng bước với bản JavaScript trong trang.
#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include <math.h>
typedef uint8_t u8; typedef uint16_t u16; typedef uint32_t u32; typedef uint64_t u64;
#define L 16
#define MAXW 512
#define MAXN (MAXW*MAXW)
typedef struct{u32 s[4];}Rng;
static inline u32 rotl(u32 x,int k){return (x<<k)|(x>>(32-k));}
static inline u32 rnd(Rng*r){u32*s=r->s;u32 res=rotl(s[1]*5,7)*9,t=s[1]<<9;s[2]^=s[0];s[3]^=s[1];s[1]^=s[2];s[0]^=s[3];s[2]^=t;s[3]=rotl(s[3],11);return res;}
static inline u32 below(Rng*r,u32 n){return (u32)(((u64)rnd(r)*n)>>32);}
static void seedr(Rng*r,u32 x){for(int i=0;i<4;i++){x+=0x9e3779b9;u32 z=x;z=(z^(z>>16))*0x85ebca6b;z=(z^(z>>13))*0xc2b2ae35;r->s[i]=z^(z>>16);}for(int i=0;i<16;i++)rnd(r);}
// ---- luật (tham số)
static int W=160,H=160,T=10000,MS=512,ECAP=512,R=2,NSTAR=14,UNIFORM=0,FLAT=0,SOW=0,NUDGE=-1;
static double LIGHT=1,RAD=1e-3; static u32 DR=0,ban=0;
// ---- trạng thái
static u8 S[MAXN*L]; static u16 E[MAXN],LT[MAXN],GN[MAXN]; static u8 D[MAXN]; // D: số hạt hỏng vì phóng xạ từ lần ghi gần nhất
 static u32 G[MAXN];
static Rng r; static int now; static u64 used,cpEv,crEv; static u32 nlin;
typedef struct{int t,cell;u8 s[L];int n,maxgen,pop,peak,root;}Lin; static Lin lin[65536]; static int nroot;
// loại sao: độ sáng (bước/ô/lượt ở tâm), bán kính, tuổi thọ (phần của T), trọng số
static const double KL[5]={18,28,42,64,100},KR[5]={16,20,24,30,38},KT[5]={0.9,0.55,0.36,0.22,0.13}; static const int KW[5]={34,26,20,13,7};
typedef struct{int x,y,k,t0,t1;}Star; static Star st[64]; static float*SF[64];
static void stars(Rng*q){for(int i=0;i<NSTAR;i++){Star*s=st+i;s->x=below(q,W);s->y=below(q,H);int z=below(q,100),k=0;while(z>=KW[k]){z-=KW[k];k++;}s->k=k;
  s->t0=(int)(T*0.62*(rnd(q)/4294967296.0));if(i<3)s->t0=s->t0/12;s->t1=s->t0+(int)(T*KT[k]*(0.8+0.4*(rnd(q)/4294967296.0)));if(s->t1>T*0.86)s->t1=(int)(T*0.86);}}
static int ramp(const Star*s,int t){int a=T/60,b=T/40;if(t<s->t0||t>=s->t1)return 0;int x=256;if(t<s->t0+a)x=(t-s->t0)*256/a;if(t>s->t1-b){int y=(s->t1-t)*256/b;if(y<x)x=y;}return x;}
static void light(){int n=W*H;if(UNIFORM){int v=(int)(LIGHT*24*16);for(int i=0;i<n;i++)LT[i]=v;return;}
  static double acc[MAXN];memset(acc,0,sizeof(double)*n);
  for(int k=0;k<NSTAR;k++){int q=ramp(st+k,now);if(!q)continue;double lu=KL[st[k].k]*LIGHT*16*q/256,r2=KR[st[k].k]*KR[st[k].k];
    for(int y=0;y<H;y++){int dy=abs(y-st[k].y);if(dy>H/2)dy=H-dy;for(int x=0;x<W;x++){int dx=abs(x-st[k].x);if(dx>W/2)dx=W-dx;double d=(dx*dx+dy*dy)/r2;acc[y*W+x]+=lu/((1+d)*(1+d));}}}
  for(int i=0;i<n;i++)LT[i]=acc[i]>4000?4000:(int)acc[i];}
static int run(u8*t,int ms){enum{N=2*L};int ip=0,h0=0,h1=0,n=0;
  while(n<ms){n++;u8 c=t[ip];if(!(ban>>c&1))switch(c){
      case 1:h0=(h0-1)&(N-1);break;case 2:h0=(h0+1)&(N-1);break;case 3:h1=(h1-1)&(N-1);break;case 4:h1=(h1+1)&(N-1);break;
      case 5:t[h0]=(t[h0]-1)&15;break;case 6:t[h0]=(t[h0]+1)&15;break;case 7:t[h1]=t[h0];break;case 8:t[h0]=t[h1];break;
      case 9:if(t[h0]==0){int d=1,j=ip+1;for(;j<N;j++){if(t[j]==9)d++;else if(t[j]==10&&--d==0)break;}if(j>=N)return n;ip=j;}break;
      case 10:if(t[h0]!=0){int d=1,j=ip-1;for(;j>=0;j--){if(t[j]==10)d++;else if(t[j]==9&&--d==0)break;}if(j<0)return n;ip=j;}break;}
    if(++ip>=N)break;}
  return n;}
static inline int same(const u8*a,const u8*b){int m=0;for(int i=0;i<L;i++)m+=a[i]==b[i];return m;}
static inline int samr(const u8*a,const u8*b){int m=0;for(int i=0;i<L;i++)m+=a[i]==b[L-1-i];return m;}
// chuỗi phẳng (tinh thể): chỉ có một hai loại hạt, hoặc một loại chiếm từ 12 trên 16 chỗ
static int plain(const u8*a){u8 c[16]={0};int d=0,m=0;for(int i=0;i<L;i++){int z=++c[a[i]];if(z==1)d++;if(z>m)m=z;}return d<=2||m>=12;}
#define TH 14
static inline int nb(int a){int dx,dy;do{dx=(int)below(&r,2*R+1)-R;dy=(int)below(&r,2*R+1)-R;}while(!dx&&!dy);int x=a%W+dx,y=a/W+dy;x=x<0?x+W:x>=W?x-W:x;y=y<0?y+H:y>=H?y-H:y;return y*W+x;}
// dòng giống: pop = số ô đang mang, born = tổng bản sao, gen = đời dài nhất
static void setG(int c,u32 g,int gen){u32 h=G[c];if(h!=g){if(h)lin[h].pop--;if(g){Lin*z=lin+g;if(++z->pop>z->peak)z->peak=z->pop;}G[c]=g;}GN[c]=g?gen:0;D[c]=0;}
// giống họ hàng: khớp từ 8 hạt trở lên, xuôi hoặc soi gương, lệch tối đa 8 chỗ
static int kin(const u8*x,const u8*p){for(int d=-8;d<=8;d++){int m=0,q=0;for(int i=0;i<L;i++){int j=i+d;if(j>=0&&j<L){m+=x[i]==p[j];q+=x[i]==p[L-1-j];}}if(m>=8||q>=8)return 1;}return 0;}
static void inherit(int from,int to,const u8*s){
  if(plain(s)){crEv++;setG(to,0,0);return;}
  cpEv++;if(!G[from]){if(nlin>=65535)return;nlin++;Lin*z=lin+nlin;memset(z,0,sizeof*z);z->t=now;z->cell=from;memcpy(z->s,s,L);setG(from,nlin,0);}
  int g=GN[from]<65535?GN[from]+1:65535;setG(to,G[from],g);Lin*z=lin+G[to];z->n++;if(g>z->maxgen)z->maxgen=g;
  if(!z->root&&z->peak*100>=W*H&&z->n>=200&&z->maxgen>=10){z->root=now;nroot++;}} // nảy mầm: phủ 1% số ô, 200 bản sao, 10 đời
static void meet(int a,int b){
  int ea=E[a],eb=E[b],bud=(ea+eb)>>4;if(bud<L)return;if(bud>MS)bud=MS;u8 t[2*L],o[2*L];
  memcpy(t,S+a*L,L);memcpy(t+L,S+b*L,L);memcpy(o,t,2*L);int u=run(t,bud);used+=u;
  int c=u*16,ca=c>>1;if(ca>ea)ca=ea;int cb=c-ca;if(cb>eb){ca+=cb-eb;cb=eb;}E[a]=ea-ca;E[b]=eb-cb;
  if(!memcmp(t,o,2*L))return;
  int ka=same(t,o)>=TH,kb=same(t+L,o+L)>=TH;u32 ga=G[a],gb=G[b];
  if(!(ka&&kb)||(!ga)!=(!gb)){int was=same(o+L,o)>=TH||samr(o+L,o)>=TH;
    if(!was&&ka&&!kb&&(same(t+L,o)>=TH||samr(t+L,o)>=TH))inherit(a,b,t+L);
    else if(!was&&kb&&!ka&&(same(t,o+L)>=TH||samr(t,o+L)>=TH))inherit(b,a,t);
    else if(ga||gb){int na=GN[a],nb_=GN[b];
      if(!ka){if(plain(t))setG(a,0,0);else if(ga&&same(t,o)>=9)D[a]=0;else if(gb&&lin[gb].maxgen>=3&&kin(t,o+L))setG(a,gb,nb_+(nb_<65535));else if(ga&&kin(t,o))D[a]=0;else setG(a,0,0);}
      if(!kb){if(plain(t+L))setG(b,0,0);else if(gb&&same(t+L,o+L)>=9)D[b]=0;else if(ga&&lin[ga].maxgen>=3&&kin(t+L,o))setG(b,ga,na+(na<65535));else if(gb&&kin(t+L,o+L))D[b]=0;else setG(b,0,0);}}
    if(was){if(ka&&G[a]&&!G[b])setG(b,G[a],GN[a]);else if(kb&&G[b]&&!G[a])setG(a,G[b],GN[b]);}}
  memcpy(S+a*L,t,L);memcpy(S+b*L,t+L,L);}
static double radAcc;
static void init(u32 sd){seedr(&r,sd);int n=W*H;for(int i=0;i<n*L;i++)S[i]=FLAT?0:rnd(&r)>>28;memset(E,0,sizeof E);memset(G,0,sizeof G);memset(GN,0,sizeof GN);memset(D,0,sizeof D);Rng q;seedr(&q,sd^0x5bd1e995);stars(&q);now=0;used=cpEv=crEv=0;nlin=0;nroot=0;radAcc=0;light();if(NUDGE>=0)S[NUDGE]=(S[NUDGE]+1)&15;}
static const u8 SEED[L]={3,9,7,2,3,10,10,3,3,10,10,3,2,7,9,3}; // {[.>{]]{{]]{>.[{ : chuỗi do chính một vũ trụ thử nghiệm sinh ra
static void sow(int x,int y){for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){int c=((y+dy+H)%H)*W+(x+dx+W)%W;memcpy(S+c*L,SEED,L);setG(c,0,0);}}
static void tick(){int n=W*H;now++;if(SOW&&now==T/10){int b=0;for(int i=0;i<n;i++)if(LT[i]>LT[b])b=i;sow(b%W,b/W);}if((now&15)==0)light();
  for(int i=0;i<n;i++){int e=E[i]+LT[i];E[i]=e>ECAP*16?ECAP*16:e;}
  for(int k=0;k<n/2;k++){int a=below(&r,n),b=R?nb(a):(int)below(&r,n);if(a!=b)meet(a,b);}
  radAcc+=RAD*n*L;while(radAcc>=1){radAcc-=1;u32 p=below(&r,n*L);S[p]=rnd(&r)>>28;int q=p/L;if(G[q]&&++D[q]>=5)setG(q,0,0);}
  for(u32 k=0;k<DR;k++){int a=below(&r,n),b=nb(a);u8 q[L];memcpy(q,S+a*L,L);memcpy(S+a*L,S+b*L,L);memcpy(S+b*L,q,L);u32 g=G[a];G[a]=G[b];G[b]=g;u16 x=GN[a];GN[a]=GN[b];GN[b]=x;x=E[a];E[a]=E[b];E[b]=x;x=D[a];D[a]=D[b];D[b]=x;}}
static u32 checksum(){u32 h=2166136261u;for(int i=0;i<W*H*L;i++){h^=S[i];h*=16777619u;}for(int i=0;i<W*H;i++){h^=E[i];h*=16777619u;h^=G[i]&255;h*=16777619u;}return h;}
// ---- thử nghiệm riêng từng chuỗi, tách khỏi vũ trụ
static int as1(const u8*x,int K,Rng*q,int*d,int*m){*d=*m=0;for(int k=0;k<K;k++){u8 t[2*L];for(int i=L;i<2*L;i++)t[i]=rnd(q)>>28;memcpy(t,x,L);run(t,MS);if(same(t+L,x)>=TH)++*d;else if(samr(t+L,x)>=TH)++*m;}return *d+*m;}
static int assay(const u8*x,int K,Rng*q){int d,m;if(plain(x))return 0;if(as1(x,K,q,&d,&m)*2<K)return 0;if(d*2>=K)return 1;u8 y[L];for(int i=0;i<L;i++)y[i]=x[L-1-i];int d2,m2;return as1(y,K,q,&d2,&m2)*2>=K?2:(d>0?1:0);}
static const char*GL="0<>{}-+.,[]_____";
static void pr(const u8*s){for(int i=0;i<L;i++)putchar(GL[s[i]]);}
static void args(int c,char**v,int i0){for(int i=i0;i<c;i++){char k[32];char*e=strchr(v[i],'=');int m=e-v[i];memcpy(k,v[i],m);k[m]=0;double x=atof(e+1);
  if(!strcmp(k,"W"))W=H=x;if(!strcmp(k,"T"))T=x;if(!strcmp(k,"MS"))MS=x;if(!strcmp(k,"EC"))ECAP=x;if(!strcmp(k,"R"))R=x;if(!strcmp(k,"NS"))NSTAR=x;if(!strcmp(k,"uni"))UNIFORM=x;if(!strcmp(k,"flat"))FLAT=x;if(!strcmp(k,"light"))LIGHT=x;if(!strcmp(k,"rad"))RAD=x;if(!strcmp(k,"DR"))DR=x;if(!strcmp(k,"ban"))ban=x;if(!strcmp(k,"sow"))SOW=x;if(!strcmp(k,"nudge"))NUDGE=x;}}
