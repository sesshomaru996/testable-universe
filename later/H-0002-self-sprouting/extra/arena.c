#include "uni.h"
// (1) dòng giống: tuổi của chất và của mẫu; (2) tổ tiên đấu con cháu trong một thế giới nhỏ sáng đều
static int genes(const u8*x,const u8*g,int m){for(int i=0;i+m<=L;i++)if(!memcmp(x+i,g,m))return 1;return 0;}
int main(int c,char**v){int sd=atoi(v[1]);args(c,v,2);init(sd);int n=W*H;
 // follow to root
 while(now<T&&!nroot)tick();if(!nroot){printf("seed %d none\n",sd);return 0;}int fr=0;for(u32 i=1;i<=nlin;i++)if(lin[i].root)fr=i;u8 anc[L];memcpy(anc,lin[fr].s,L);
 int tA=now;Rng q;seedr(&q,5);
 // ancestor: ensure it copies; pick most common copying string now
 #define SMP 3000
 u8 best[2][L];int bc[2]={0,0};static u8 pool[2][64][L];int np[2]={0,0};
 for(int e=0;e<2;e++){if(e){while(now<tA+3500&&now<T*0.8)tick();}
  int tries=0;while(np[e]<64&&tries++<200000){int h=below(&q,n);if(!G[h])continue;if(!assay(S+h*L,12,&q))continue;memcpy(pool[e][np[e]++],S+h*L,L);}}
 int tB=now;if(np[0]<20||np[1]<20){printf("seed %d too few %d %d\n",sd,np[0],np[1]);return 0;}
 // arena
 int win=0,N=20;W=H=40;UNIFORM=1;LIGHT=1;double r0=RAD;for(int k=0;k<N;k++){seedr(&r,1000*sd+k);n=W*H;memset(G,0,sizeof G);memset(E,0,sizeof E);light();
   for(int i=0;i<n;i++){int x=i%W;int e=((x/5)+(i/W/5))&1;e^=k&1;if(below(&r,4)==0){memcpy(S+i*L,pool[e][below(&r,np[e])],L);G[i]=1+e;}else{for(int z=0;z<L;z++)S[i*L+z]=rnd(&r)>>28;G[i]=0;}}
   lin[1].pop=lin[2].pop=0;for(int i=0;i<n;i++)if(G[i])lin[G[i]].pop++;lin[1].root=lin[2].root=1;nlin=65535;
   for(int t=0;t<1500;t++){tick();}
   win+=lin[2].pop>lin[1].pop;}
 printf("seed %d tA=%d tB=%d late wins %d/%d  early:",sd,tA,tB,win,N);pr(pool[0][0]);printf(" late:");pr(pool[1][0]);puts("");}
