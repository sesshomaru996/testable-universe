// H-0001, test T1: the model's own expansion law (model/model.js) against 13 DESI DR2 distances.
// Prints one JSON line. Run it through: python tools/run.py H-0001 T1
const {Space}=require('../model/model.js'), D=require('../../../datasets/desi-dr2-bao/bao.json').rows;
const OM=.315,OR=9.1e-5,C=299792.458;
function sp(om,x){const s=Object.create(Space.prototype);s.k=1-om-OR;s.m=om;s.x=x;return s;}
function wsp(om,w){return {h2:a=>OR/a**4+om/a**3+(1-om-OR)*a**(-3*(1+w))};}
function dist(s,z,n=200){
  const f=q=>{
    const h2=s.h2(1/(1+q));
    if(!(h2>0)) throw new RangeError('No expanding solution at z='+q);
    return 1/Math.sqrt(h2);
  };
  const h=z/n;let t=f(0)+f(z);for(let i=1;i<n;i++)t+=f(i*h)*(i%2?4:2);return [t*h/3,f(z)];} // DM, DH in c/H0
// chi2 is quadratic in A=c/(H0 rd): solved exactly
function chi(s,A){
  if(s.canExpand && !s.canExpand(1e-5)) return {c:Infinity};
  let a=0,b=0,c=0;for(const r of D){const [dm,dh]=dist(s,r.z);
  if(r.DV){const v=Math.cbrt(r.z*dm*dm*dh),w=1/r.DV[1]**2;a+=w*v*v;b+=w*v*r.DV[0];c+=w*r.DV[0]**2;}
  else{const [m,sm]=r.DM,[h,sh]=r.DH,k=1/(1-r.r*r.r),q=(p,o,u,v)=>k*(p*u/sm/sm+o*v/sh/sh-r.r*(p*v+o*u)/sm/sh);a+=q(dm,dh,dm,dh);b+=q(dm,dh,m,h);c+=q(m,h,m,h);}}
  if(A===undefined)A=b/a;return {c:a*A*A-2*b*A+c,A};}
const gold=(f,lo,hi)=>{const g=(Math.sqrt(5)-1)/2;let a=lo,b=hi,c=b-g*(b-a),d=a+g*(b-a),fc=f(c),fd=f(d);for(let i=0;i<60;i++){if(fc<fd){b=d;d=c;fd=fc;c=b-g*(b-a);fc=f(c);}else{a=c;c=d;fc=fd;d=a+g*(b-a);fd=f(d);}}return (a+b)/2;};
const fit=mk=>{const om=gold(o=>chi(mk(o)).c,.1,.6),r=chi(mk(om));
  if(!Number.isFinite(r.c)) return {chi2:Infinity};
  return {om,chi2:r.c,H0rd:C/100/r.A};};
module.exports={sp,wsp,chi,fit,gold,dist,D,C};
if(require.main===module){
 const CLAIM=-.5, base=fit(o=>sp(o,0)), claim=fit(o=>sp(o,CLAIM)), px=x=>fit(o=>sp(o,x)).chi2;
 const a=gold(px,-1.5,0),b=gold(px,0,1.5),x=px(a)<px(b)?a:b,best=px(x);
 console.log(JSON.stringify({sanity:+base.om.toFixed(4),value:+(claim.chi2-best).toFixed(4),gain_over_baseline:+(base.chi2-claim.chi2).toFixed(4),best_x:+x.toFixed(4)}));
}
