// Independent constructions and computations; no learner-provided code is executed.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { textSegments } from '../src/components/textSegments';
import { plainAnswer } from './answer-text';
import { stage3bQuestions } from '../src/features/quick-practice/data/bank/stage3b';
const checked=new Set<string>();
const q=(id:string)=>{const item=stage3bQuestions.find(q=>q.id==='s3b-'+id);assert.ok(item,id);return item;};
function answer(id:string,expected:string){const item=q(id);assert.deepEqual(item.answers.flatMap((a,i)=>plainAnswer(a)===plainAnswer(expected)?[i]:[]),[item.correctAnswer],id);checked.add(item.id);}
const close=(a:number,b:number,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
const sum=(xs:number[])=>xs.reduce((a,b)=>a+b,0);
const range=(n:number,from=0)=>Array.from({length:n},(_,i)=>i+from);
// Composite midpoint rule, used only on smooth bounded integrands.
const integrate=(f:(x:number)=>number,a:number,b:number,n=200000)=>{const h=(b-a)/n;let s=0;for(let i=0;i<n;i++)s+=f(a+(i+.5)*h);return s*h;};

// Ten equal cells of [0,1]: enumerate every choice of event sets with sizes 7, 6 and 8.
const cells=range(1024),size=(m:number)=>m.toString(2).replaceAll('0','').length;
const [A,B,C]=[7,6,8].map(k=>cells.filter(m=>size(m)===k));let least=10,most=0;
for(const a of [A[0]])for(const b of B)for(const c of C){const k=size(a&b&c);least=Math.min(least,k);most=Math.max(most,k);}
assert.deepEqual([least,most],[1,6]);answer('prob-intersection-lower-bound','0.1');

// CDF differences of X² computed from interval lengths, compared with integrated branch densities.
const cdf=(y:number)=>(Math.min(2,Math.sqrt(y))-Math.max(-1,-Math.sqrt(y)))/3;
for(const [a,b] of [[.1,.4],[.5,.95]])close(cdf(b)-cdf(a),integrate(y=>1/(3*Math.sqrt(y)),a,b),1e-8);
for(const [a,b] of [[1.1,2],[2,3.9]])close(cdf(b)-cdf(a),integrate(y=>1/(6*Math.sqrt(y)),a,b),1e-8);
answer('prob-two-branch-density','$\\frac{1}{3\\sqrt y}$ and $\\frac{1}{6\\sqrt y}$');

// All two-by-two tables with fair marginals have one free cell.
const equalities=range(51).map(i=>{const a=i/100,t=[[a,.5-a],[.5-a,a]];for(const r of t){assert.ok(r.every(p=>p>=0));close(sum(r),.5);}return t[0][0]+t[1][1];});
close(Math.min(...equalities),0);close(Math.max(...equalities),1);answer('prob-fair-bit-couplings','$[0,1]$');

// Enumerate prize location and host choice; keep only "door 3 opened, no prize".
const posterior=(informed:boolean)=>{const seen=[0,0,0];for(const prize of [1,2,3]){const doors=[2,3].filter(d=>!informed||d!==prize);for(const d of doors)if(d===3&&prize!==3)seen[prize-1]+=1/3/doors.length;}return seen[0]/sum(seen);};
close(posterior(true),1/3);close(posterior(false),1/2);answer('prob-host-mechanism','$(1/3,1/2)$');

// Enumerate the 2×3 equally likely ball labels; the third ball copies the first colour.
const draws=[0,1].flatMap(first=>[0,1,first].map(second=>[first,second]));
close(draws.filter(([a,b])=>a===1&&b===1).length/draws.filter(d=>d[1]===1).length,2/3);answer('prob-reinforced-urn-backwards','2/3');

close(sum(range(200,1).map(k=>.5**k*(1/3)*(2/3)**(k-1))),1/4);answer('prob-geometric-tie','1/4');

// Quarter-cells: each uniform falls in the first quarter for one of four equally likely labels.
const triples=range(64).map(i=>[i&3,(i>>2)&3,i>>4]);close(triples.filter(t=>t.filter(x=>x===0).length>=2).length/64,5/32);
answer('prob-uniform-median','5/32');

// Exact partial integrals: mean part 1-1/(1+T), second-moment part 2log(1+T)+2/(1+T)-2.
for(const T of [1,10,50]){close(integrate(x=>(1+x)**-2,0,T),1-1/(1+T),1e-6);close(integrate(x=>2*x*(1+x)**-2,0,T),2*Math.log(1+T)+2/(1+T)-2,1e-5);}
assert.ok(2*Math.log(1+1e100)-2>400);answer('prob-tail-moments','$(1,\\infty)$');

// Fixed-point distribution for n=10 from exact derangement counts, plus direct enumeration for n=6.
const D=[1,0];for(let n=2;n<=10;n++)D[n]=(n-1)*(D[n-1]+D[n-2]);
const fact=(n:number):number=>n<2?1:n*fact(n-1),choose=(n:number,k:number)=>fact(n)/fact(k)/fact(n-k);
const fixed=range(11).map(k=>choose(10,k)*D[10-k]/fact(10));close(sum(fixed),1);
close(sum(fixed.map((p,k)=>k*p)),1);close(sum(fixed.map((p,k)=>k*k*p))-1,1);
const perms=(xs:number[]):number[][]=>xs.length?xs.flatMap((x,i)=>perms(xs.toSpliced(i,1)).map(p=>[x,...p])):[[]];
const counts=perms(range(6)).map(p=>p.filter((x,i)=>x===i).length);close(sum(counts)/720,1);close(sum(counts.map(x=>x*x))/720-1,1);
answer('prob-permutation-fixed-points','$(1,1)$');

// Enumerate i.i.d. draws from several nonconstant positive laws.
for(const law of [[[1,.5],[2,.5]],[[1,.9],[1000,.1]],[[.01,.2],[1,.3],[1e6,.5]]]){
 let mean=0;const visit=(xs:number[],p:number)=>{if(xs.length===5){mean+=p*(xs[0]+xs[1])/sum(xs);return;}for(const [x,w] of law)visit([...xs,x],p*w);};visit([],1);close(mean,2/5);
}
answer('prob-exchangeable-share','It equals $2/5$ for every such law.');

// Moments via the normal density; the MGF integrand itself is unbounded for each tested t>0.
const normal=(z:number)=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
for(const n of [1,2,3])close(integrate(z=>Math.exp(n*z)*normal(z),-12,16)/Math.exp(n*n/2),1,1e-8);
for(const t of [1,.1,.001])assert.ok(t*Math.exp(40)-40*40/2>1e6);
answer('prob-moments-without-mgf','All moments $E[X^n]$ are finite, but $M(t)=\\infty$ for all $t>0$.');

for(const t of range(50).map(i=>i/7))close(.5+.25*2*Math.cos(2*t),Math.cos(t)**2);
const third=(t:number)=>(1+2*Math.cos(2*t))/3;assert.ok(Math.abs(third(Math.PI/2)-Math.cos(Math.PI/2)**2)>.3);
answer('prob-cosine-squared-law','$P(X=0)=1/2$, $P(X=2)=P(X=-2)=1/4$.');

// Exact binomial law of the up-moves: unit mean, while P(W_n>0.01) shrinks.
const logChoose=(n:number,k:number)=>{let s=0;for(let i=1;i<=k;i++)s+=Math.log((n-k+i)/i);return s;};
const growth=(n:number)=>{let mean=0,large=0;for(let k=0;k<=n;k++){const lp=logChoose(n,k)-n*Math.log(2),lw=k*Math.log(1.5)+(n-k)*Math.log(.5);mean+=Math.exp(lp+lw);if(lw>Math.log(.01))large+=Math.exp(lp);}return [mean,large];};
for(const n of [10,100,400])close(growth(n)[0],1,1e-8);assert.ok(growth(400)[1]<.01&&growth(400)[1]<growth(100)[1]);assert.ok(Math.log(1.5)+Math.log(.5)<0);
answer('prob-typical-growth','$E[W_n]=1$ for all $n$, and $W_n\\to0$ almost surely.');

// Example P(X=2^k)=2^-k: truncated means are finite and grow without bound (K=2^m gives m+1).
for(const m of [1,5,20,40])close(sum(range(200,1).map(k=>Math.min(2**k,2**m)*2**-k)),m+1,1e-9);
answer('prob-infinite-mean-average','It tends to $\\infty$ almost surely.');

// Exact Binomial tails for signs ±2, compared with the normal limits.
const signTail=(n:number,threshold:number)=>sum(range(n+1).filter(k=>2*(2*k-n)>threshold).map(k=>Math.exp(logChoose(n,k)-n*Math.log(2))));
const upper=.5-integrate(normal,0,1);close(upper,.1587,5e-5);assert.ok(Math.abs(signTail(4001,2*Math.sqrt(4001))-upper)<.01);
const chebyshev=(n:number)=>4/(n*.01**2);assert.ok(chebyshev(1e9)<1e-4);
answer('prob-fluctuation-scales','$0.1587$ and $0$');

const poisson=(l:number,k:number)=>Math.exp(-l)*l**k/fact(k);
for(let k=0;k<8;k++)close(Math.exp(logChoose(1e6,k)-k*Math.log(1e6)+(1e6-k)*Math.log1p(-1e-6)),poisson(1,k),1e-5);
for(const n of [100,1e6])close(n*(1/n)*(1-1/n)**2/(1-1/n),1-1/n);// normalised variance carried by jumps 1-1/n
answer('prob-rare-event-row-sums','The law of $N-1$ with $N\\sim\\operatorname{Poisson}(1)$');

for(const n of [1,10,1000]){const first=1/Math.sqrt(2*n)-1/Math.sqrt(n),second=1/Math.sqrt(2*n);close(n*first**2+n*second**2,2-Math.sqrt(2));}
answer('prob-clt-not-in-probability','$N(0,2-\\sqrt2)$');

for(const p of [.1,.6,.95,.9999]){const other=(1-10*p)/(1-p);close(10*p+other*(1-p),1,1e-9);}
answer('prob-markov-needs-nonnegative','$1$');

const chernoff=(l:number)=>Math.exp(4*(Math.exp(l)-1)-8*l),best=Math.min(...range(30000,1).map(i=>chernoff(i/10000)));
close(best,Math.exp(4)/256,1e-7);close(chernoff(1),Math.exp(4*Math.E-12));close(chernoff(1),.324,5e-4);close(best,.213,5e-4);
const tail=1-sum(range(8).map(k=>poisson(4,k)));assert.ok(tail<best&&best<1/4&&best<chernoff(1));
answer('prob-poisson-chernoff','$e^4/256\\approx0.213$');

const law=[[2,1/5],[-1/2,4/5]];close(sum(law.map(([x,p])=>x*p)),0);close(sum(law.map(([x,p])=>x*x*p)),1);
close(Math.min(...range(5000).map(i=>{const b=i/1000;return (1+b*b)/(2+b)**2;})),1/5);
answer('prob-sharp-one-sided-bound','1/5');

// Statistics.
const obs=[1,1,7],moment=2*sum(obs)/3;close(moment,6);assert.ok(moment<Math.max(...obs));answer('stat-moments-outside-support','6; no');

const combined=(a:number)=>a*a+4*(1-a)**2,grid=range(2001).map(i=>i/1000-.5);
close(grid.reduce((a,b)=>combined(b)<combined(a)?b:a),4/5);close(combined(4/5),4/5);close(combined(2/3),8/9);
answer('stat-inverse-variance-weights','$4/5$ and $4/5$');

// Enumerate all 16 Bernoulli samples for both risks.
const samples=range(16).map(m=>size(m));
const risks=(p:number)=>[sum(samples.map(s=>p**s*(1-p)**(4-s)*(s/4-p)**2)),(.5-p)**2];
close(risks(.6)[0],.06);close(risks(.9)[0],.0225);assert.ok(risks(.6)[1]<risks(.6)[0]&&risks(.9)[0]<risks(.9)[1]);
answer('stat-constant-versus-mean','$C$ and $T$');

// Exact enumeration for a skewed three-point law, n=3: only one candidate has mean μ².
{const law=[[0,.5],[1,.3],[5,.2]],mu=sum(law.map(([x,p])=>x*p)),means=[0,0,0,0];
 for(const a of law)for(const b of law)for(const c of law){const xs=[a[0],b[0],c[0]],p=a[1]*b[1]*c[1],m=sum(xs)/3,s2=sum(xs.map(x=>(x-m)**2))/2;[m*m,m*m-s2,m*m+s2/3,m*m-s2/3].forEach((v,i)=>means[i]+=p*v);}
 assert.deepEqual(means.map(v=>Math.abs(v-mu*mu)<1e-10),[false,false,false,true]);}
answer('stat-unbiased-squared-mean','$\\bar X^2-S^2/n$');

// E[S]/σ from the chi density: ratio of radial Gaussian integrals for ν=n-1.
for(const nu of [1,2,5,20]){const radial=(k:number)=>integrate(r=>r**k*Math.exp(-r*r/2),0,20,20000);const ratio=radial(nu)/radial(nu-1)/Math.sqrt(nu);assert.ok(ratio<1&&ratio>.79);}
answer('stat-standard-deviation-bias','$E[S]<\\sigma$ for every $n\\ge2$.');

// Mean range of n uniforms by integrating P(max>x)-P(min>x).
for(const n of [2,3,10])close(integrate(x=>1-x**n-(1-x)**n,0,1,20000),(n-1)/(n+1),1e-7);
answer('stat-incomplete-minimal-statistic','No, because the range $\\max_iX_i-\\min_iX_i$ has a law free of $\\theta$.');

const lifetimes=(l:number)=>l*Math.exp(-l/2)*l*Math.exp(-1.5*l)*Math.exp(-2*l);
close(range(3000,1).map(i=>i/1000).reduce((a,b)=>lifetimes(b)>lifetimes(a)?b:a),.5);answer('stat-censored-exponential','$1/2$');

// One hundred equal cells: ten disjoint one-cell misses attain the bound.
{const misses=range(10).map(i=>new Set([i]));assert.ok(misses.every(m=>m.size===1));close(range(100).filter(c=>!misses.some(m=>m.has(c))).length/100,.9);}
answer('stat-simultaneous-coverage','$0.90$');

assert.equal(range(1000,1).find(n=>19.6/Math.sqrt(n)<=1),385);answer('stat-margin-sample-size','385');

// X̄±1.96 with X~N(μ,1): the event for the image is |μ| in the set of absolute values.
const Phi=(z:number)=>.5+Math.sign(z)*integrate(normal,0,Math.abs(z),4000);
{const c=1.96,direct=Phi(c)-Phi(-c);for(const mu of [0,.5,1,3]){const image=mu<=c?Phi(c)-Phi(-c-2*mu):direct+Phi(-2*mu+c)-Phi(-2*mu-c);assert.ok(image>=direct-1e-9);if(mu===0)close(image,direct,1e-7);if(mu===1)assert.ok(image>direct+.02);}}
answer('stat-squared-interval-image','It is at least $95\\%$, but may exceed $95\\%$.');

close(1-.95**20,.642,5e-4);answer('stat-familywise-false-rejection','0.642');
assert.equal(range(200,1).find(n=>Phi(.5*Math.sqrt(n)-1.645)>=.8),25);answer('stat-power-sample-size','25');

// Prediction at 3 as an explicit linear combination of the three responses.
{const x=[0,1,2],w=x.map(xi=>1/3+(3-1)*(xi-1)/2);close(sum(w),1);close(sum(w.map((wi,i)=>wi*x[i])),3);const v=sum(w.map(a=>a*a));close(v,7/3);close(v+1,10/3);}
answer('stat-prediction-versus-mean','$7/3$ and $10/3$');

// Discrete independent X=±√3, U=±1 with the required variances.
{const pts=[-1,1].flatMap(a=>[-1,1].map(u=>({x:a*Math.sqrt(3),w:a*Math.sqrt(3)+u})));close(sum(pts.map(p=>2*p.x*p.w))/sum(pts.map(p=>p.w**2)),1.5);}
answer('stat-noisy-predictor-slope','$3/2$');

// Two groups: the null direction changes coefficients, not fits; the group-mean fit has orthogonal residuals.
{const rows=[[1,1,0],[1,1,0],[1,0,1]],y=[1,3,7],fit=(b:number[])=>rows.map(r=>sum(r.map((v,i)=>v*b[i])));const one=fit([0,2,7]),two=fit([4,-2,3]);assert.deepEqual(one,two);for(let j=0;j<3;j++)close(sum(rows.map((r,i)=>r[j]*(y[i]-one[i]))),0);}
answer('stat-redundant-group-indicators','The coefficients are not unique, but the fitted values are.');

const linearLoss=(a:number)=>integrate(t=>t>a?3*(t-a):a-t,0,1,2000);
close(range(101).map(i=>i/100).reduce((a,b)=>linearLoss(b)<linearLoss(a)?b:a),.75);answer('stat-asymmetric-loss-quantile','$3/4$');

// Near one, each tenfold smaller cutoff adds about log 10 (exact for n=1), so the mass diverges.
for(const n of [1,2,5]){const mass=(e:number)=>-Math.log(e)-sum(range(n-1,1).map(k=>(1-e)**k/k));close(mass(1e-9)-mass(1e-8),Math.log(10),1e-6);}
answer('stat-improper-posterior','It cannot be normalised to a probability law.');

close(integrate(x=>x*x*Math.exp(-x),0,60),2,1e-6);close(1/(4*.5**2),1);
// Exact median variance for odd n from its Beta order-statistic density approaches 1.
{const n=2001,m=1000,c=Math.log(n)+logChoose(n-1,m);const v=n*2*integrate(x=>{const F=1-.5*Math.exp(-x);return x*x*Math.exp(c+m*Math.log(F*(1-F)))*.5*Math.exp(-x);},0,1);assert.ok(Math.abs(v-1)<.05);}
answer('stat-median-beats-mean','$2$ and $1$');

for(const n of [1e4,1e8]){const cut=n**.25;assert.ok(2*(1-Phi(Math.min(cut,8)))<1e-9);assert.ok(Math.sqrt(n)*(1-n**-.25)>=90);}
answer('stat-thresholded-mean','The point mass at $0$ and $N(0,1)$');

// Quadratic form after projection off the common-rate direction: trace of I-11ᵀ/3.
{const P=range(3).map(i=>range(3).map(j=>(i===j?1:0)-1/3));for(let i=0;i<3;i++)for(let j=0;j<3;j++)close(sum(range(3).map(k=>P[i][k]*P[k][j])),P[i][j]);close(sum(range(3).map(i=>P[i][i])),2);}
answer('stat-likelihood-ratio-dimension','$\\chi^2_2$');

// Measure Theory. Statements about uncountable sets rest on the ledger arguments; finite models illustrate them.
// Symbolic model of countable/co-countable sets: closure under complement and union never yields "both uncountable".
{const union=(a:string,b:string)=>a==='cocountable'||b==='cocountable'?'cocountable':'countable';for(const a of ['countable','cocountable'])for(const b of ['countable','cocountable'])assert.ok(['countable','cocountable'].includes(union(a,b)));}
answer('measure-singleton-generated','$[0,1]\\notin\\mathcal G$.');

// Within N coordinates the all-zero cylinder is never determined by fewer than N of them.
for(const N of [1,4,8])for(let n=0;n<N;n++){const zero=0,other=1<<n;assert.equal(zero%(1<<n),other%(1<<n));assert.notEqual(zero===0,other===0);}
answer('measure-increasing-union-sigma','It is an algebra, but it omits the event that every coordinate is 0.');

// Finite analogue: F generated by {1,2}, A={1} is outside F.
{const F=[0,3,12,15],f=(x:number)=>x===0?1:-1,level=(g:(x:number)=>number)=>range(4).reduce((m,x)=>g(x)>0?m|1<<x:m,0);assert.ok(!F.includes(level(f)));assert.ok(F.includes(level(x=>Math.abs(f(x)))));}
answer('measure-measurable-absolute-value','$|f|$ is measurable, but $f$ is not.');

// Finite-horizon evaluation of all four formulas on convergent and oscillating sequences.
{const seqs=[(n:number)=>1/n,(n:number)=>(-1)**n/n,(n:number)=>(-1)**n,(n:number)=>.4*(-1)**n,()=>2],truth=[true,true,false,false,true],H=60,ks=[1,2,5],Ns=range(20,1);
 const close2=(f:(n:number)=>number,k:number,N:number,all:boolean)=>{const xs=range(H-N,N).map(f);return all?Math.max(...xs)-Math.min(...xs)<=1/k:true;};
 const forms=[(f:any)=>ks.some(k=>Ns.every(N=>close2(f,k,N,false))),(f:any)=>ks.some(k=>Ns.some(N=>close2(f,k,N,true))),(f:any)=>ks.every(k=>Ns.every(N=>close2(f,k,N,true))),(f:any)=>ks.every(k=>Ns.some(N=>close2(f,k,N,true)))];
 assert.deepEqual(forms.map(g=>seqs.every((f,i)=>g(f)===truth[i])),[false,false,false,true]);}
answer('measure-convergence-set','$\\bigcap_k\\bigcup_N\\bigcap_{m,n\\ge N}\\{|f_m-f_n|\\le1/k\\}$');

{const fs=[(x:number)=>x**3,(x:number)=>x>0?1:0,Math.abs,(x:number)=>x+x*x];assert.deepEqual(fs.map(f=>range(11).every(i=>f(i/10)===f(-i/10))),[false,false,true,false]);}
answer('measure-information-in-square','$|x|$');

{let left=[[0,1]];for(let n=1;n<=12;n++){left=left.flatMap(([a,b])=>{const m=(a+b)/2,h=4**-n/2;assert.ok(a<m-h);return [[a,m-h],[m+h,b]];});close(sum(left.map(([a,b])=>b-a)),.5+2**-(n+1));}}
answer('measure-positive-length-cantor','$1/2$');

{const parts=[[0,2],[4,7]],image=parts.map(([a,b])=>[3-2*b,3-2*a]);close(sum(image.map(([a,b])=>b-a)),10);}answer('measure-affine-image-length','$10$');

close(integrate(x=>x*x,0,1),1/3,1e-9);answer('measure-rational-modification','It is not Riemann integrable, and its Lebesgue integral is $1/3$.');

// Cell integrals from the antiderivative √x: the best nine-cell subset of 81 equal cells is the leftmost one.
{const cell=range(81).map(i=>Math.sqrt((i+1)/81)-Math.sqrt(i/81));close(sum(cell.toSorted((a,b)=>b-a).slice(0,9)),1/3);}
answer('measure-worst-small-set','$1/3$');

close(integrate(x=>x/Math.expm1(x),0,50),Math.PI**2/6,1e-6);for(const n of [1,2,5])close(integrate(x=>x*Math.exp(-n*x),0,60),n**-2,1e-6);
answer('measure-exponential-series-integral','$\\pi^2/6$; the terms are nonnegative, so monotone convergence applies.');

close(integrate(x=>Math.min(1,1/(4*x)),0,1),(1+Math.log(4))/4,1e-8);answer('measure-product-region-area','$\\frac{1+\\log4}4$');

{const mu={0:1,1:0} as Record<number,number>,nu={0:3,1:2} as Record<number,number>;const singular=[0,1].filter(x=>mu[x]===0&&nu[x]>0);assert.deepEqual(singular,[1]);assert.equal(nu[0]/mu[0],3);}
answer('measure-split-off-singular-part','$2\\delta_1$ and $3$');

for(const x of [0,.3,1/3,.999])for(let k=1;k<12;k++){const hits=range(2**k).filter(j=>x>=j/2**k&&x<(j+1)/2**k).length;assert.equal(hits,1);assert.ok(2**k>hits);}
answer('measure-sliding-intervals','It converges to 0 in measure but at no point.');

// g has one-sided values 1 and 0 at its only jump; no single value matches both.
{const g=(x:number)=>x<=.5?1:0;for(const h of [.1,.001,1e-9])assert.equal(g(.5-h)-g(.5+h),1);}
answer('measure-continuity-versus-equality','$f$ equals a continuous function a.e.; $g$ is continuous a.e. but equals no continuous function a.e.');

// Explicit continuous nonzero differences invisible to each distractor measure.
{const bump=(x:number)=>x*(1-x),late=(x:number)=>Math.max(0,x-.5);assert.equal(bump(0),0);assert.equal(bump(1),0);assert.ok(bump(.5)>0);close(integrate(late,0,.5),0);assert.ok(late(1)>0);}
answer('measure-continuous-equal-everywhere','Lebesgue measure on $[0,1]$');

for(const m of [1,5,20])close(sum(range(200,m).map(n=>2**-n)),2**(1-m));answer('measure-summable-exceptional-sets','$f_n\\to0$ almost everywhere.');

{const P=[.25,.25,.25,.25],Qm=[.5,0,.5,0],mass=(w:number[],s:number[])=>sum(s.map(i=>w[i-1]));for(const s of [[1,2],[2,3]])close(mass(P,s),mass(Qm,s));assert.notEqual(mass(P,[2]),mass(Qm,[2]));
 let family=new Set([0,3,6,15]);for(let grew=true;grew;){const old=family.size;for(const a of [...family]){family.add(15^a);for(const b of [...family])family.add(a|b);}grew=family.size>old;}assert.equal(family.size,16);}
answer('measure-generator-without-intersections','Agreement on a generating class that is not closed under intersections need not force $P=Q$.');

{const F=(x:number)=>x<0?0:x<1?(1+x)/4:1,e=1e-12;close(F(0)-F(-e),1/4);close(F(1-e)-F(0),1/4);close(F(1)-F(1-e),1/2);}
answer('measure-distribution-function-jumps','$1/4$, $1/4$, $1/2$');

{let ends=[0];for(let n=1;n<=10;n++){ends=ends.flatMap(a=>[a,a+2*3**-n]);assert.equal(new Set(ends.map(a=>Math.round(a*3**n))).size,2**n);assert.ok(ends.length*3**-n<=(2/3)**n+1e-12);}}
answer('measure-singular-continuous-law','It has no atoms, yet it is carried by a Lebesgue-null set.');

// n diagonal squares of side 1/n cover the diagonal with total area 1/n.
for(const n of [10,1000])close(n*(1/n)**2,1/n);answer('measure-diagonal-joint-law','It is singular to $\\lambda^2$, although both marginals have densities.');

// Stochastic Processes. Small boundary-value systems are solved by iteration to convergence.
const solve=(n:number,step:(h:number[],i:number)=>number,iters=4000)=>{let h=Array(n).fill(0);for(let t=0;t<iters;t++)h=h.map((_,i)=>step(h,i));return h;};
close(solve(4,(h,i)=>i===0?0:i===3?1:2/3*h[i+1]+1/3*h[i-1])[1],4/7);answer('process-biased-ruin','$4/7$');
close(solve(6,(h,i)=>i%5===0?0:1+(h[i-1]+h[i+1])/2)[2],6);answer('process-fair-walk-duration','$6$');
{const maxima=range(16).map(m=>{let s=0,top=0;for(let i=0;i<4;i++){s+=(m>>i)&1?1:-1;top=Math.max(top,s);}return top;});close(maxima.filter(x=>x>=2).length/16,3/8);}
answer('process-discrete-walk-maximum','$3/8$');
// P(T_a≤t)=2(1-Φ(a/√t)); compare with the law of a²T_1 and with each other candidate.
{const cdfT=(a:number,t:number)=>2*(1-Phi(a/Math.sqrt(t)));for(const a of [.5,2,3])for(const t of [.7,4,9]){close(cdfT(a,t),cdfT(1,t/a**2),1e-9);assert.ok(Math.abs(cdfT(a,t)-cdfT(1,t/a))>1e-3);}}
answer('process-hitting-time-scaling','$T_a$ has the law of $a^2T_1$');
// Conditional law from the joint density ratio p(x)p(3-x)/p₂(3).
{const joint=(x:number)=>normal(x)*normal(3-x),z=integrate(joint,-10,13,20000),m=integrate(x=>x*joint(x),-10,13,20000)/z;close(m,1.5,1e-8);close(integrate(x=>(x-m)**2*joint(x),-10,13,20000)/z,.5,1e-8);}
answer('process-midpoint-given-endpoint','$N(3/2,1/2)$');
// Embedded fair walk with mesh 1/k: exit probability is exact; duration/k² equals ab.
for(const k of [1,2,4]){const n=3*k+1;close(solve(n,(h,i)=>i===0?0:i===n-1?1:(h[i-1]+h[i+1])/2)[k],1/3,1e-9);close(solve(n,(h,i)=>i===0||i===n-1?0:1+(h[i-1]+h[i+1])/2)[k]/k**2,2,1e-8);}
answer('process-two-sided-exit','$(1/3,2)$');
{const r=Math.exp(-1),r2=r*r,det=1-r*r,a=(r2-r*r)/det,b=(r-r*r2)/det;close(a*1+b*2,2*r);}answer('process-ou-conditional-mean','$2e^{-1}$');
{const cov=(s:number,t:number)=>Math.min(s,t);close(cov(.5,.5)-2*.5*cov(.5,1)+.25,.25);for(const t of [.1,.5,.9])close(cov(t,1)-t*cov(1,1),0);}answer('process-bridge-independence','$1/4$; independent');
{const w=range(400).map(n=>(2/3)**n),z=sum(w);close(w[0]/z,1/3);close(sum(w.map((x,n)=>n*x))/z,2);}answer('process-single-server-queue','$1/3$ and $2$');
{const n=60,h=solve(n,(h,i)=>i===0?0:1/4+3/4*h[i-1]+1/4*(i===n-1?h[i]:h[i+1]),6000);close(h[1],1/2,1e-9);}answer('process-time-to-empty','$1/2$');
{let x=0;for(let i=0;i<500;i++)x=1/3+2/3*x*x;close(x**3,1/8);const n=80,h=solve(n,(h,i)=>i===0?1:i===n-1?0:2/3*h[i+1]+1/3*h[i-1]);close(h[3],1/8);}answer('process-branching-extinction','$1/8$');
{const l=4,ks=range(60),fac=(k:number)=>Math.exp(-l+k*Math.log(l)-sum(range(k,1).map(Math.log))),m=sum(ks.map(k=>k*fac(k))),v=sum(ks.map(k=>k*k*fac(k)))-m*m;close(2+m,6);close(9+v,13);}answer('process-mixed-levy-moments','$6t$ and $13t$');
for(const n of [4,40,400])assert.ok(1/(4*n)<1/12);// contradicts the uniform variance once n>3
answer('process-bounded-increment-law','No: a sum of $n$ bounded i.i.d. increments has variance tending to 0 as $n$ grows.');
// Mixture CDF jump at zero: only the zero-count component is discontinuous.
{const weights=range(40).map(k=>poisson(2,k)),cdfX=(x:number)=>sum(weights.map((w,k)=>w*(k===0?(x>=0?1:0):Phi(x/Math.sqrt(k)))));close(cdfX(0)-cdfX(-1e-9),Math.exp(-2),1e-7);}
answer('process-brownian-at-poisson-times','$P(X_1=0)=e^{-2}$.');
// Condition on the first B time s: Poisson(2s) type A count, integrated against its density.
close(integrate(s=>Math.exp(-2*s)*(2*s)**2/2*3*Math.exp(-3*s),0,20,20000),12/125,1e-7);answer('process-race-of-streams','$12/125$');
for(const [l,t] of [[1,30],[2,15]]){const age=integrate(s=>Math.exp(-l*s),0,t,20000),ahead=integrate(s=>Math.exp(-l*s),0,40/l,20000);close(age+ahead,2/l,1e-5);}answer('process-interval-around-inspection','$2/\\lambda$');
{const n=20000,h=1/n;let p=1;for(let i=0;i<n;i++)p*=1-2*(1+(i+.5)*h)*h;assert.ok(Math.abs(p-Math.exp(-3))<1e-4);}answer('process-time-varying-rate','$e^{-3}$');
{const groups=new Map<string,number[]>();for(const m of range(32)){let s=0;const seen:number[]=[];for(let i=0;i<5;i++){s+=(m>>i)&1?1:-1;seen.push(Math.abs(s));}const key=seen.join();groups.set(key,[...groups.get(key)??[],s]);}for(const g of groups.values()){close(sum(g),0);assert.ok(new Set(g).size>1);}}
answer('process-reflected-information','$S_n$ is not $\\mathcal G_n$-measurable, and $E[S_n\\mid\\mathcal G_n]=0$.');
{const nbr=[[1,2,3],[0,2],[0,1],[0]],h=solve(4,(h,i)=>i===3?0:1+sum(nbr[i].map(j=>h[j]))/nbr[i].length);close(1+h[0],8,1e-9);}answer('process-graph-return-time','$8$');
{const pi=[4/5,1/5];close(pi[0]*1,pi[1]*4);close(sum(pi),1);const visits=[pi[0]*1,pi[1]*4];close(visits[0]/sum(visits),1/2);}answer('process-time-versus-visits','$4/5$ of the time and $1/2$ of the visits');

// Stochastic Calculus: Gaussian quadrature, finite-difference residuals and moment equations.
const gauss=(f:(z:number)=>number)=>integrate(z=>f(z)*normal(z),-12,12,20000);
const d1=(f:(x:number)=>number,x:number,h=1e-4)=>(f(x+h)-f(x-h))/(2*h),d2=(f:(x:number)=>number,x:number,h=1e-3)=>(f(x+h)-2*f(x)+f(x-h))/h**2;
close(gauss(z=>(3+Math.sqrt(3)*z)**2),12,1e-7);answer('calc-conditional-square','$12$');
close(gauss(z=>Math.exp(.4+Math.sqrt(2)*z)),Math.exp(1.4),1e-7);answer('calc-conditional-exponential','$e^{W_1+1}$');
for(const t of [.1,1,3]){close(d1(x=>x**3,t),3*Math.cbrt(t**3)**2,1e-6);close(3*Math.cbrt(0)**2,0);}answer('calc-square-root-drift-nonuniqueness','Both $X_t=0$ and $X_t=t^3$ are solutions.');
{const xs=range(61).map(i=>(i-30)/10);for(const x of xs)for(const y of xs)assert.ok(Math.abs(Math.sqrt(Math.abs(x))-Math.sqrt(Math.abs(y)))<=Math.sqrt(Math.abs(x-y))+1e-12);for(const e of [1e-3,1e-6])close(integrate(v=>1,Math.log(e),0,10),-Math.log(e));}
answer('calc-square-root-diffusion-uniqueness','Pathwise uniqueness holds, because $|\\sqrt{|x|}-\\sqrt{|y|}|\\le|x-y|^{1/2}$.');
// Discrete identity W_T²=Σ(ΔW)²+2ΣWΔW on arbitrary paths, plus the variance check.
{const inc=[.3,-.7,1.1,.2,-.4];let w=0,s=0;for(const d of inc){s+=2*w*d;w+=d;}close(w*w,s+sum(inc.map(d=>d*d)));for(const T of [1,3])close(gauss(z=>(T*z*z-T)**2),integrate(u=>4*u,0,T),1e-6);}
answer('calc-represent-squared-terminal','$T$ and $2W_s$');
// Two-step sign model: every previsible sum against w is orthogonal to b.
{const signs=[-1,1];for(const h of [[1,2,-3],[.5,-1,4]]){let e=0;for(const w1 of signs)for(const b1 of signs)for(const w2 of signs)for(const b2 of signs)e+=(b1+b2)*(h[0]*w1+(h[1]*w1+h[2]*b1)*w2)/16;close(e,0);}}
answer('calc-representation-needs-filtration','No, because $E[B_T\\int_0^TH_s\\,dW_s]=0$ for every such $H$.');
{const r=.3,T=2,forms=[(t:number,x:number)=>Math.exp(-r*(T-t))*(x*x+T-t),(t:number,x:number)=>Math.exp(-r*(T-t))*x*x,(t:number,x:number)=>Math.exp(r*(T-t))*(x*x+T-t),(t:number,x:number)=>x*x+T-t];
 assert.deepEqual(forms.map(u=>[[.5,1],[1,-2]].every(([t,x])=>Math.abs(d1(s=>u(s,x),t)+.5*d2(y=>u(t,y),x)-r*u(t,x))<1e-5)),[true,false,false,false]);}
answer('calc-discounted-quadratic-payoff','$e^{-r(T-t)}(x^2+T-t)$');
{const T=2,u=(t:number,x:number)=>x*x*(T-t)+(T-t)**2/2;for(const [t,x] of [[.5,1],[1,-2]]){close(u(t,x),integrate(s=>x*x+s-t,t,T),1e-8);close(d1(s=>u(s,x),t)+.5*d2(y=>u(t,y),x)+x*x,0,1e-5);}}
answer('calc-running-cost','$u=x^2(T-t)+\\frac12(T-t)^2$, with $u_t+\\frac12u_{xx}+x^2=0$');
{const f=(x:number)=>Math.exp(-2*x);for(const x of [-.5,.2])close(d1(f,x)+.5*d2(f,x),0,1e-5);close((f(0)-f(-1))/(f(1)-f(-1)),1/(1+Math.exp(-2)));
 // Independent drifted-walk approximation on a mesh of 1/40.
 const n=81,h=1/40,p=.5*(1+h),q0=(1-p)/p;assert.ok(Math.abs((1-q0**40)/(1-q0**(n-1))-1/(1+Math.exp(-2)))<1e-3);}
answer('calc-drifted-exit-probability','$\\frac1{1+e^{-2}}$');
{const sig=[(x:number)=>2*x,(x:number)=>2*x*x,(x:number)=>4*x,(x:number)=>Math.SQRT2*x];assert.deepEqual(sig.map(s=>[.5,2,3].every(x=>Math.abs(s(x)**2/2-2*x*x)<1e-9)),[true,false,false,false]);}
answer('calc-read-coefficients','$dX_t=3X_t\\,dt+2X_t\\,dW_t$');
{const ps=[(x:number)=>Math.exp(-(x**4)/4),(x:number)=>Math.exp(-(x**4)/2),(x:number)=>Math.exp(-x*x),(x:number)=>Math.exp(x**4/2)];assert.deepEqual(ps.map(p=>[.4,-1.1].every(x=>Math.abs(.5*d1(p,x)+x**3*p(x))<1e-6)),[false,true,false,false]);}
answer('calc-quartic-potential-density','$e^{-x^4/2}$');
{const v=(t:number,x:number)=>Phi((x+t)/Math.sqrt(t));for(const [t,x] of [[1,.3],[2,-1]]){const vt=d1(s=>v(s,x),t),vx=d1(y=>v(t,y),x),vxx=d2(y=>v(t,y),x,.01);assert.ok(Math.abs(vt-vx-.5*vxx)<1e-4);assert.ok(Math.abs(vt+vx-.5*vxx)>1e-2);}}
answer('calc-backward-in-starting-point','$v=\\Phi(\\frac{x+\\tau}{\\sqrt\\tau})$, with $v_\\tau=v_x+\\frac12v_{xx}$');
{const L=(b:number,a:number,x:number)=>[b,2*b*x+a];assert.deepEqual([[2,9],[4,9],[2,4.5],[2,18]].map(([b,a])=>[0,1,-3].every(x=>L(b,a,x)[0]===2&&L(b,a,x)[1]===4*x+9)),[true,false,false,false]);}
answer('calc-coefficients-from-martingales','$2$ and $9$');
// Squared-increment sums of 2W concentrate at 4T: exact mean 4T and variance 32T²/n, incompatible with T.
for(const n of [1e3,1e6]){const T=1.5;close(n*4*(T/n),4*T,1e-9);assert.ok(Math.sqrt(32*T*T/n)<3*T/10);}answer('calc-volatility-survives-measure-change','No, because $[2W]_T=4T$ almost surely under every equivalent $Q$.');
close(gauss(z=>2*z*z*Math.exp(Math.SQRT2*z-1)),6,1e-7);answer('calc-tilted-second-moment','$6$');
// Radial check: 1/r is harmonic in three dimensions; its mean under B_t started at radius 1 decreases from 1.
{const inv=(r:number)=>1/r;for(const r of [.7,2])close(d2(inv,r)+2/r*d1(inv,r),0,1e-4);const mean=(t:number)=>integrate(r=>1/r*r*Math.sqrt(2/(Math.PI*t))*Math.exp(-(r*r+1)/(2*t))*Math.sinh(r/t),1e-9,1+12*Math.sqrt(t),40000);for(const t of [.5,2,10])close(mean(t),2*Phi(1/Math.sqrt(t))-1,1e-5);assert.ok(mean(10)<mean(2)&&mean(2)<1);}
answer('calc-strict-local-martingale','$M$ is a supermartingale but not a martingale, although it is bounded in $L^2$.');
close(integrate(s=>s*s,0,3),9,1e-6);close(2*(1-Phi(1)),.3174,1e-4);answer('calc-maximum-of-gaussian-martingale','$0.3174$');
// Discrete Tanaka identity on all sign walks: the correction grows only at zero and has positive mean.
{let mean=0;for(const m of range(1024)){let s=0,integral=0,local=0;for(let i=0;i<10;i++){const e=(m>>i)&1?1:-1,sg=Math.sign(s);const before=s;s+=e;integral+=sg*e;const gain=Math.abs(s)-integral-local;if(gain){assert.equal(before,0);assert.equal(gain,1);local+=gain;}}mean+=local/1024;}assert.ok(mean>1);close(gauss(Math.abs),Math.sqrt(2/Math.PI),1e-6);}
answer('calc-absolute-value-decomposition','$\\int_0^t\\operatorname{sgn}(W_s)\\,dW_s+L_t$, with $L$ increasing only when $W=0$');
{let m=0;const n=20000,h=1/n;for(let i=0;i<n;i++){const f=(t:number,y:number)=>y+2*t,t=i*h,k1=f(t,m),k2=f(t+h/2,m+h/2*k1);m+=h*k2;}close(m,2*(Math.E-2),1e-7);}answer('calc-affine-sde-second-moment','$2(e-2)$');
close(gauss(z=>((z*z-1)/2)**2),1/2,1e-7);close(Math.min(...range(101).map(i=>(((i-50)/10)**2-1)/2)),-1/2);answer('calc-skewed-ito-integral','$1/2$ and $-1/2$');

// Programming: compile and run the authored C++20 and Python snippets, then test the diagnosed faults.
function run(cmd:string,args:string[],ok=true){const r=spawnSync(cmd,args,{encoding:'utf8',timeout:30000});assert.ifError(r.error);assert.equal(r.status===0,ok,r.stderr);return ok?r.stdout.trim():r.stderr;}
const codeOf=(id:string)=>textSegments(q(id).prompt).find(s=>s.kind==='code')!.text;
const scratch=mkdtempSync(join(tmpdir(),'quant-stage3b-'));
try{
 const headers=['algorithm','cstddef','iostream','memory','numeric','ranges','utility','vector'].map(h=>`#include <${h}>\n`).join('');
 const compile=(name:string,code:string,flags:string[]=[],ok=true)=>{const src=join(scratch,name+'.cpp'),bin=join(scratch,name);writeFileSync(src,headers+code);const log=run('g++',['-std=c++20','-pedantic-errors',...flags,src,'-o',bin],ok);return ok?bin:log;};
 for(const id of ['prog-switch-fallthrough','prog-signed-unsigned-comparison','prog-accumulate-initial-type','prog-structured-binding-copy','prog-lazy-transform-view'])answer(id,run(compile(id,codeOf(id)),[]));
 const wrap=(s:string)=>`int main() {\n${s}\n}`,sort=codeOf('prog-sort-comparator-contract');
 // libstdc++ debug mode detects the reflexive comparator; the strict version passes.
 assert.match(run(compile('cmp-bad',wrap(sort),['-D_GLIBCXX_DEBUG']),[],false),/irreflexive/i);run(compile('cmp-good',wrap(sort.replace('a <= b','a < b')),['-D_GLIBCXX_DEBUG']),[]);
 answer('prog-sort-comparator-contract','The comparator returns true for equal elements, so the behaviour is undefined.');
 const member=codeOf('prog-member-initialisation-order')+'\nint main() { S s(4); return s.a; }';assert.match(compile('member',member,['-O1','-Wall','-Werror'],false),/reorder|uninitialized/);
 answer('prog-member-initialisation-order','a is initialised first, from the still uninitialised b.');
 const base=codeOf('prog-nonvirtual-destructor');assert.match(run(compile('dtor-bad',base,['-g','-fsanitize=address']),[],false),/new-delete-type-mismatch/);
 run(compile('dtor-good',base.replace('struct Base {','struct Base {\n virtual ~Base() = default;'),['-g','-fsanitize=address']),[]);
 answer('prog-nonvirtual-destructor','Base has no virtual destructor, so destroying p has undefined behaviour.');
 const loop=codeOf('prog-unsigned-countdown'),setup='std::vector<int> v{4, 5, 6};\n';
 assert.match(run(compile('loop-bad',wrap(setup+loop.replace('v[i]','v.at(i)'))),[],false),/out_of_range/);
 assert.equal(run(compile('loop-good',wrap(setup+'int s = 0;\nfor (std::size_t i = v.size(); i-- > 0;) { s += v.at(i); }\nstd::cout << s;')),[]),'15');
 answer('prog-unsigned-countdown','The condition is always true, and the loop then reads outside v.');
 const python=(code:string,ok=true)=>run('python3',['-I','-c',code],ok);
 for(const id of ['prog-for-else-no-break','prog-equal-numeric-keys','prog-repeated-row-alias','prog-elementwise-versus-matmul','prog-uint8-array-wraparound','prog-remove-during-iteration'])answer(id,python(codeOf(id)));
 assert.match(python(codeOf('prog-unbound-local'),false),/print\(x\)[\s\S]*UnboundLocalError|UnboundLocalError/);answer('prog-unbound-local','It raises UnboundLocalError at print(x).');
 const forms=q('prog-one-minus-cosine').answers.map(plainAnswer);
 assert.deepEqual(JSON.parse(python(`import math, json\nx = 1e-9\nprint(json.dumps([abs(v - 0.5) < 1e-12 for v in [${forms.join(', ')}]]))`)),[false,false,false,true]);answer('prog-one-minus-cosine',forms[3]);
}finally{rmSync(scratch,{recursive:true,force:true});}
{const T=(n:number):number=>n===1?1:2*T(n/2)+n*n;for(const n of [64,1024,65536]){close(T(n)/n**2,2-1/n,1e-9);}}answer('prog-quadratic-merge-recurrence','$\\Theta(n^2)$');
{const edges:[string,string,number][]=[['s','a',2],['s','b',3],['b','a',-2],['a','c',1]],V=['s','a','b','c'];
 const start=()=>Object.fromEntries(V.map(v=>[v,v==='s'?0:Infinity])) as Record<string,number>;
 // Both tie-breaking orders, with finalised vertices never changed.
 for(const order of [V,[...V].reverse()]){const d=start(),done=new Set<string>();while(done.size<4){const u=order.filter(v=>!done.has(v)).reduce((a,b)=>d[b]<d[a]?b:a);done.add(u);for(const [x,y,w] of edges)if(x===u&&!done.has(y))d[y]=Math.min(d[y],d[u]+w);}assert.equal(d.c,3);}
 const b=start();for(let i=0;i<V.length;i++)for(const [x,y,w] of edges)b[y]=Math.min(b[y],b[x]+w);assert.equal(b.c,2);}
answer('prog-dijkstra-negative-edge','3 and 2');
for(const [d,M] of [[1e-16,1],[1e-6,4]]){const bound=(h:number)=>M*h/2+2*d/h,h=2*Math.sqrt(d/M);close(bound(h)/(2*Math.sqrt(d*M)),1);for(const f of [.5,.9,1.1,2,2*Math.sqrt(d/M)])assert.ok(bound(h*f)>bound(h));}
answer('prog-finite-difference-step','$2\\sqrt{\\delta/M}$');

// Machine Learning: exact enumeration, simulated updates, quadrature and finite differences.
{let mse=0;for(const f of [2-Math.sqrt(3),2+Math.sqrt(3)])for(const e of [-1,1])mse+=(e-f)**2/4;close(mse,8);}answer('ml-bias-variance-total','$8$');
{let fits=0;for(let o=0;o<5;o++){for(let s=0;s<4;s++)for(let i=0;i<3;i++)fits++;fits++;}assert.equal(fits,65);}answer('ml-nested-cv-fit-count','$65$');
{const loss=(w:number)=>[[-1,0],[1,1]].reduce((s,[x,y])=>{const p=1/(1+Math.exp(-w*x));return s-Math.log(y?p:1-p);},0);for(const w of [-3,-1,0,1,5,20])assert.ok(loss(w+1)<loss(w)&&loss(w)>0);
 // The penalised derivative changes sign exactly once on a fine grid.
 const g=(w:number)=>-2/(1+Math.exp(w))+2*.1*w,signs=range(2001).map(i=>Math.sign(g((i-1000)/100+.0007)));assert.equal(signs.filter((s,i)=>i&&s!==signs[i-1]).length,1);}
answer('ml-separable-logistic-regression','No finite maximiser exists; adding $\\lambda w^2$ to the loss with $\\lambda>0$ gives a unique finite minimiser.');
{const gini=(a:number,b:number)=>1-(a/(a+b))**2-(b/(a+b))**2;close(gini(4,4)-.5*gini(3,1)-.5*gini(1,3),1/8);}answer('ml-gini-split-gain','$1/8$');
{const e=[5,3,1,1],scaled=(k:number)=>sum(e.slice(0,k).map(v=>(Math.sqrt(v)**2)))/sum(e);close(scaled(2),.8);}answer('ml-explained-variance-share','$8/10$');
close(normal(0)/(normal(0)+normal(2)),1/(1+Math.exp(-2)));answer('ml-mixture-responsibility','$\\frac1{1+e^{-2}}$');
{const g=[6,8],n=Math.hypot(...g),c=g.map(v=>v*Math.min(1,5/n));assert.deepEqual(c,[3,4]);close(Math.hypot(...c),5);}answer('ml-gradient-norm-clipping','$(3,4)$');
// The proximal step minimises 0.6η|z|+½(z−v)²: confirm by direct search.
{const v=1-.5*1.5,h=(z:number)=>.3*Math.abs(z)+(z-v)**2/2,best=range(4001).map(i=>(i-2000)/1000).reduce((a,b)=>h(b)<h(a)?b:a);assert.equal(best,0);}answer('ml-proximal-l1-step','$0$');
// Exact variance for random-sign components in dimension 6 (the law only enters through its second moment).
{const d=6;let m2=0;for(const a of range(2**d))for(const b of range(2**d)){let s=0;for(let i=0;i<d;i++)s+=((a>>i&1)?1:-1)*((b>>i&1)?1:-1);m2+=s*s/4**d;}close(m2,d);close(64/Math.sqrt(64)**2,1);}answer('ml-attention-score-scaling','$64$ and $1$');
{const X=[-1,.5,2],Y=[.3,-.2,1];let u=[[.4,.1,.7],[.4,.1,.7]];for(let step=0;step<200;step++){const grad=u.map(()=>[0,0,0]);X.forEach((x,n)=>{const h=u.map(([w,b])=>Math.tanh(w*x+b)),e=sum(u.map((p,i)=>p[2]*h[i]))-Y[n];u.forEach((p,i)=>{const d=e*p[2]*(1-h[i]**2);grad[i][0]+=d*x;grad[i][1]+=d;grad[i][2]+=e*h[i];});});u=u.map((p,i)=>p.map((v,j)=>v-.05*grad[i][j]));}assert.deepEqual(u[0],u[1]);assert.notEqual(u[0][0],.4);}
answer('ml-identical-hidden-units','They receive equal gradients and stay identical at every step.');
close([1,2].reduceRight((G,r)=>r+.5*G,8),4);close(1+.5*4,3);answer('ml-two-step-return','$4$ and $3$');
{let e=10,k=0;while(e>1){e*=.9;k++;}assert.equal(k,22);}answer('ml-value-iteration-error-bound','$22$');
{const n=(x:number,m:number,v:number)=>Math.exp(-((x-m)**2)/(2*v))/Math.sqrt(2*Math.PI*v),p=(x:number)=>.5*n(x,-3,1)+.5*n(x,3,1),kl=(a:(x:number)=>number,b:(x:number)=>number)=>integrate(x=>a(x)*Math.log(a(x)/b(x)),-30,30,20000);
 const forward=(m:number,v:number)=>kl(p,x=>n(x,m,v)),best=forward(0,10);for(const [m,v] of [[3,1],[0,1],[0,9],[0,11],[.2,10],[1,8]])assert.ok(forward(m,v)>best);
 const one=kl(x=>n(x,3,1),p),wide=kl(x=>n(x,0,10),p);assert.ok(one<=Math.log(2)+1e-9);close(wide,.938,.001);}
answer('ml-kl-direction-bimodal','$\\mathrm{KL}(p\\|q)$ is minimised by $N(0,10)$; $q=N(3,1)$ has $\\mathrm{KL}(q\\|p)\\le\\log2$, which is smaller than for $q=N(0,10)$.');
close(integrate(t=>t**4,0,1)/.5**4,16/5,1e-8);answer('ml-coin-bayes-factor','$16/5$');
{const h3=(w:number,h0=1)=>range(3).reduce(h=>w*h,h0),e=1e-5;close((h3(2,1+e)-h3(2,1-e))/(2*e),8,1e-6);close((h3(2+e)-h3(2-e))/(2*e),12,1e-6);}answer('ml-backpropagation-through-time','$8$ and $12$');
// Posterior moments by quadrature of prior density times likelihood.
{const w=(x:number)=>Math.exp(-((x-2)**2)/8-((6-x)**2)/8),z=integrate(w,-30,40,20000),m=integrate(x=>x*w(x),-30,40,20000)/z;close(m,4,1e-7);close(integrate(x=>(x-m)**2*w(x),-30,40,20000)/z,2,1e-7);}answer('ml-scalar-kalman-update','$N(4,2)$');
{const score=(f:number)=>.6*(1-f)**2+.4*f**2;close(score(.8),.28);close(score(.6),.24);for(const i of range(101))assert.ok(score(i/100)>=.24-1e-12);}answer('ml-brier-calibration','$0.28$ and $0.24$');
{const pos=10,neg=990,tp=.9*pos,fp=.1*neg;close(tp/(tp+fp),1/12);close(450/(450+50),.9);}answer('ml-precision-under-prevalence','$1/12$');
{const rows=[['a',1],['b',0],['c',1],['d',5]] as [string,number][],enc=rows.map(([c])=>{const y=rows.filter(r=>r[0]===c).map(r=>r[1]);return sum(y)/y.length;});assert.deepEqual(enc,rows.map(r=>r[1]));}answer('ml-target-encoding-leak','The encoded column equals the target on every training row, so the model learns a leak.');
for(const i of range(1001)){const p=i/1000;if(i!==200)assert.equal(1-p<4*p,p>.2);}close(1-.2,4*.2);answer('ml-cost-sensitive-threshold','$p\\ge0.2$');

assert.equal(checked.size,stage3bQuestions.length);
console.log(`PASS: ${checked.size}/${stage3bQuestions.length} Stage 3B keys cross-checked by enumeration, exact sums, quadrature, explicit laws or compiled and executed code. Limit theorems and statements over all laws rest on the derivations in the ledger; finite checks are supplementary.`);
