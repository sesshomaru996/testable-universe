#include "uni.h"
// one run -> one JSON line. usage: b seed early args   (early=1: stop at first rooting)
int main(int c,char**v){int sd=atoi(v[1]),early=atoi(v[2]);args(c,v,3);init(sd);int n=W*H,pk=0,pkT=0,crPk=0,last=0,lastStar=0;Rng q;seedr(&q,99);
 for(int k=0;k<NSTAR;k++)if(!UNIFORM&&st[k].t1>lastStar)lastStar=st[k].t1;
 double area=0,l84=0,c84=0;int living=0,crE=0;
 while(now<T){tick();if(early&&nroot&&now%50==0)break;if(now%50==0){living=0;for(int i=0;i<n;i++)living+=G[i]>0;if(living>pk)pk=living,pkT=now;if(living*100>=n)last=now;area+=living;int cr=0;for(int k=0;k<n;k+=5)cr+=plain(S+k*L);if(cr>crPk)crPk=cr;crE=cr;if(now==8400){l84=living/(double)n;c84=cr*5./n;}}}
 int fr=0,dom=0,fail=0;for(u32 i=1;i<=nlin;i++){if(lin[i].root&&(!fr||lin[i].root<lin[fr].root))fr=i;if(lin[i].n>lin[dom].n)dom=i;if(!lin[i].root&&lin[i].n>=3)fail++;}
 printf("{\"seed\":%d,\"root\":%d,\"born\":%d,\"peak\":%.3f,\"peakT\":%d,\"last\":%d,\"lastStar\":%d,\"cr\":%.3f,\"crEnd\":%.3f,\"l84\":%.3f,\"c84\":%.3f,\"G\":%.3f,\"cp\":%llu,\"nlin\":%u,\"nroot\":%d,\"fail\":%d,\"gen\":%d,\"lt\":%d,\"s\":\"",sd,fr?lin[fr].root:0,fr?lin[fr].t:0,pk/(double)n,pkT,last,lastStar,crPk*5./n,crE*5./n,l84,c84,used/1e9,(unsigned long long)cpEv,nlin,nroot,fail,lin[dom].maxgen,fr?LT[lin[fr].cell]/16:0);
 pr(fr?lin[fr].s:lin[dom].s);printf("\",\"sum\":\"%08x\"}\n",checksum());}
