#include "uni.h"
static void rd(const char*v,u8*x){for(int k=0;k<16;k++){const char*p=strchr(GL,v[k]);x[k]=v[k]=='_'||!p?11:p-GL;}}
// kẻ lây P thả vào: (a) hỗn độn, (b) đầy vật chủ H. đếm P theo thời gian, trong thế giới sáng đều, không phóng xạ
int main(int c,char**v){u8 P[16],H1[16];rd(v[1],P);rd(v[2],H1);u8 t[32];memcpy(t,P,16);memcpy(t+16,H1,16);run(t,512);printf("P+H -> ");pr(t);printf(" ");pr(t+16);memcpy(t,H1,16);memcpy(t+16,P,16);run(t,512);printf(" | H+P -> ");pr(t);printf(" ");pr(t+16);puts("");
 for(int m=0;m<3;m++){W=H=60;UNIFORM=1;RAD=0;int n=W*H;seedr(&r,5);memset(G,0,sizeof G);memset(E,0,sizeof E);light();for(int i=0;i<n;i++){int z=below(&r,100);if(m<2&&z<5)memcpy(S+i*L,P,L);else if(m>0&&z<65)memcpy(S+i*L,H1,L);else for(int k=0;k<L;k++)S[i*L+k]=rnd(&r)>>28;}
  printf(m==0?"P in noise:":m==1?"P+H:":"H only:");for(int e=0;e<=600;e++){if(e%100==0){int p=0,h=0,f=0;for(int i=0;i<n;i++){p+=same(S+i*L,P)>=TH;h+=same(S+i*L,H1)>=TH;f+=plain(S+i*L);}printf(" t%d P%d H%d plain%d;",e,p,h,f);}tick();}puts("");}}
