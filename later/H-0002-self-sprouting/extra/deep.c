#include "uni.h"
// đào sâu một vũ trụ có nảy mầm: thành phần dòng giống, gene lõi, tuổi của chất và của mẫu
static int core(const u8*x,u8*g){ // tìm vòng chép ngắn nhất chạy được ở chiều xuôi: [ 3..5 hạt có đủ một hạt chép, A đi, B đi ]
 for(int len=5;len<=7;len++)for(int i=0;i+len<=L;i++){if(x[i]!=9||x[i+len-1]!=10)continue;int cp=0,a=0,b=0,op=0,bad=0;for(int k=i+1;k<i+len-1;k++){int c=x[k];if(c==7||c==8){cp++;op=c;}else if(c==1)a--;else if(c==2)a++;else if(c==3)b--;else if(c==4)b++;else if(c==9||c==10||c==5||c==6)bad=1;}
   if(!bad&&cp==1&&abs(a)==1&&abs(b)==1){g[0]=op;g[1]=a>0;g[2]=b>0;return 1;}}return 0;}
static void soc(const u8*x,Rng*q,double*gain){int n=W*H,a=0,N=60;for(int k=0;k<N;k++){int h;do h=below(q,n);while(!G[h]);u8 t[32];int side=k&1;memcpy(t+(side?L:0),x,L);memcpy(t+(side?0:L),S+h*L,L);if(same(S+h*L,x)>=TH||samr(S+h*L,x)>=TH)continue;run(t,MS);a+=(same(t,x)>=TH||samr(t,x)>=TH)+(same(t+L,x)>=TH||samr(t+L,x)>=TH)-1;}*gain=a/(double)N;int z=0;for(int k=0;k<N;k++){u8 t[32];memcpy(t,x,L);for(int i=L;i<2*L;i++)t[i]=rnd(q)>>28;run(t,MS);z+=(same(t,x)>=TH||samr(t,x)>=TH)+(same(t+L,x)>=TH||samr(t+L,x)>=TH)-1;}if(z>N*0.05)*gain=-1;}
int main(int c,char**v){int sd=atoi(v[1]);args(c,v,2);init(sd);int n=W*H;Rng q;seedr(&q,3);int pk=0,pkT=0;
 while(now<T){tick();if(now%50==0){int l=0;for(int i=0;i<n;i++)l+=G[i]>0;if(l>pk)pk=l,pkT=now;}}if(!nroot||pk<n/20){printf("%d none\n",sd);return 0;}
 int fr=0;for(u32 i=1;i<=nlin;i++)if(lin[i].root&&(!fr||lin[i].root<lin[fr].root))fr=i;int t0=lin[fr].root;
 int at[3]={t0,pkT,8400};if(at[1]<t0)at[1]=t0;init(sd);printf("{\"seed\":%d,\"root\":%d,\"pk\":%d",sd,t0,pkT);
 for(int e=0;e<3;e++){while(now<at[e])tick();int l=0;for(int i=0;i<n;i++)l+=G[i]>0;if(l<100)break;int k[4]={0},ty[8]={0},nog=0,K=400;for(int s=0;s<K;s++){int h;do h=below(&q,n);while(!G[h]);u8*x=S+h*L;int z=assay(x,10,&q);if(z){k[z]++;u8 g[3];if(core(x,g))ty[(g[0]==8)*4+g[1]*2+g[2]]++;else nog++;}else{double gn=0;if(!plain(x))soc(x,&q,&gn);k[gn>0.15?3:0]++;if(gn>0.15&&getenv("SHOW")){fprintf(stderr,"host %.2f ",gn);for(int i=0;i<L;i++)fputc(GL[x[i]],stderr);fputc('\n',stderr);}}}
  u64 cp=cpEv;int t1=now;printf(",\"s%d\":{\"t\":%d,\"live\":%.3f,\"self\":%d,\"pair\":%d,\"bad\":%d,\"host\":%d,\"ty\":[%d,%d,%d,%d,%d,%d,%d,%d],\"nog\":%d",e,now,l/(double)n,k[1],k[2],k[0],k[3],ty[0],ty[1],ty[2],ty[3],ty[4],ty[5],ty[6],ty[7],nog);
  if(e==1){while(now<t1+100)tick();printf(",\"turn\":%.2f",l*100.0/(double)(cpEv-cp));}printf("}");}
 printf("}\n");}
