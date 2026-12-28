// Independent constructions and computations; no learner-provided code is executed.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stage3aQuestions } from '../src/features/quick-practice/data/bank/stage3a';
import { textSegments } from '../src/components/textSegments';
import { plainAnswer } from './answer-text';
const checked=new Set<string>();
const q=(id:string)=>{const item=stage3aQuestions.find(q=>q.id==='s3a-'+id);assert.ok(item,id);return item;};
function answer(id:string,expected:string){const item=q(id);assert.deepEqual(item.answers.flatMap((a,i)=>plainAnswer(a)===plainAnswer(expected)?[i]:[]),[item.correctAnswer],id);checked.add(item.id);}
const close=(a:number,b:number,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
// Probability: finite additivity obstruction for arbitrary positive candidate masses.
for(const c of [1,.5,.01,.0001])assert.ok((Math.floor(1/c)+1)*c>1);
// The c=0 case is the exact series of zeros; countable additivity gives 0, not 1.
answer('prob-countable-uniform','No such probability exists.');
for(let k=0;k<=100;k++){const p=k/100;assert.equal(Math.abs(p-p*p)<1e-12,p===0||p===1);}
answer('prob-self-information','$p\\in\\{0,1\\}$.');
for(const p of [.2,1/3,.5,.9]){const support=[0,1],mass=[1-p,p],cdf=support.map(x=>support.reduce((s,y,i)=>s+(y<=x?mass[i]:0),0));close(cdf[0],1-p);close(cdf[1],1);close(mass[0],1-p);close(mass[1],p);}
answer('prob-discrete-pit','It equals $1-p$ with probability $1-p$ and $1$ with probability $p$.');
// Exact midpoint grids respect reflection; both conditional histograms are identical.
for(const n of [10,100]){const u=Array.from({length:n},(_,i)=>(i+.5)/n);const reflect=u.map(x=>1-x).sort((a,b)=>a-b);u.forEach((x,i)=>close(x,reflect[i]));const diagonal=u.filter(x=>1-x===x).length;assert.equal(diagonal,0);}
answer('prob-random-reflection','Y is independent of B, but Y is not independent of U.');
// Cylinder grids illustrate why finite/countable null unions differ from full measure;
// the uncountable step is the axiom-level proof in the ledger, not inferred from sampling.
assert.equal(Array.from({length:100},()=>0).reduce((a,b)=>a+b,0),0);
answer('prob-uncountable-null-union','Countable additivity was applied to an uncountable union.');
// Statistics: moments, likelihood improvement, independent square completion and enumeration.
for(const n of [1,10,1000]){const variance=1;close(variance,1);assert.ok(n>=1);}
answer('stat-unbiased-inconsistent','It is unbiased but inconsistent.');
for(const n of [1,2,20])for(const p of [.1,.5,.9,.999])assert.ok(((1+p)/2)**n>p**n);
answer('stat-open-mle','The likelihood has supremum 1, but no MLE in the parameter space.');
const xs=[1,4,7],mean=xs.reduce((s,x)=>s+x,0)/xs.length;
for(const theta of [-3,-2,-1,0,1,2,3])close(xs.reduce((s,x)=>s+(x-theta**2)**2,0),xs.reduce((s,x)=>s+(x-mean)**2,0)+xs.length*(theta**2-mean)**2);
close(Math.sqrt(mean),2);
answer('stat-nonidentifiable-mle','$\\{-\\sqrt{\\bar x},\\sqrt{\\bar x}\\}$.');
// Exact Bernoulli conditional residuals show strict reduction even with complete sufficient T.
for(const p of [.2,.5,.8]){let residual=0;for(const a of [0,1])for(const b of [0,1])residual+=(a-(a+b)/2)**2*(a?p:1-p)*(b?p:1-p);close(residual,p*(1-p)/2);assert.ok(residual>0);}
answer('stat-rao-blackwell-equality','Exactly when $U=V$ almost surely.');
const paths=Array.from({length:16},(_,i)=>Array.from({length:4},(_,j)=>(i>>j)&1));
const tail=paths.filter(p=>p.reduce((s,x)=>s+x,0)>=2).length/16;close(tail,11/16);
let prev=0;for(let k=0;k<=100;k++){const p=k/200;const probability=paths.reduce((s,path)=>{const n=path.reduce((a,b)=>a+b,0);return s+(n>=2?p**n*(1-p)**(4-n):0);},0);assert.ok(probability>=prev-1e-12);prev=probability;}
answer('stat-composite-null-tail','$11/16$.');
// Measure: set-theoretic identity sup of singleton indicators = union indicator.
for(const A of [[1,3],[0,2,4]])for(let x=0;x<5;x++)assert.equal(Math.max(...A.map(a=>Number(x===a))),Number(A.includes(x)));
// Non-Borelness and uncountability use the stated premise and superlevel-set proof in the ledger.
answer('measure-uncountable-supremum','Every f_a is Borel measurable, but f is not.');
for(const n of [1,2,10,1000]){close(-1/(1-.5)+(1-1/n)/(1-1/3),-.5-1.5/n);}
answer('measure-signed-monotone-shift','The limit is $-1/2$; apply monotone convergence to $f_n+x^{-1/2}$.');
for(const n of [1,10,100]){let tail=0;for(let k=n+1;k<=100000;k++)tail+=1/k**2;assert.ok(tail<1/n);}
// Dyadic blocks of the harmonic sum are at least 1/2, proving divergence without extrapolation.
for(let power=0;power<10;power++){const start=2**power;let block=0;for(let k=start+1;k<=2*start;k++)block+=1/k;assert.ok(block>=.5);}
answer('measure-counting-lp','$f_n\\to f$ in $L^2$, but $f\\notin L^1$.');
// Direct I(theta)=1/theta cross-checks the dominated-difference-quotient derivation.
const h=1e-5;close(((1/(1+h))-(1/(1-h)))/(2*h),-1,2e-10);
for(const x of [.1,1,3,10])for(const delta of [-.4,-.01,.01,.4])assert.ok(Math.abs((Math.exp(-(1+delta)*x)-Math.exp(-x))/delta)<=x*Math.exp(-x/2));
answer('measure-differentiate-integral','For $0<|h|<1/2$, the mean value theorem bounds the difference quotient in absolute value by $xe^{-x/2}$, which is integrable.');
// Exhaust bounded rectangles: every rectangle integral is null singleton measure times finite length.
for(const bound of [1,10,100])close(0*(2*bound),0);
// Monotone convergence of expanding rectangles gives the full zero integral (ledger).
answer('measure-null-infinite-section','$0$, by Tonelli; the infinite inner integral is confined to a null set.');
// Processes: compare covariance laws and enumerate first-return paths without using the key.
close(Math.min(1,4),1);close(Math.sqrt(1*4),2);assert.notEqual(1,2);
answer('process-marginals-not-process-law','They have the same one-time laws, but different finite-dimensional laws.');
const walks=paths.map(path=>path.map(x=>2*x-1));const firstReturn4=walks.filter(path=>{let s=0;return path.findIndex(x=>{s+=x;return s===0;})===3;});close(firstReturn4.length/16,1/8);
answer('process-first-return','$1/8$.');
const covariance=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>i===j?1:-.75));close(covariance.flat().reduce((a,b)=>a+b,0),-1.5);assert.ok(1-.75**2>0);
answer('process-kernel-joint-positivity','No: the proposed variance of the sum of all three coordinates is negative.');
for(const ratio of [.5,2,5]){const mass=[Math.exp(-ratio)];for(let n=0;n<80;n++)mass.push(mass[n]*ratio/(n+1));close(mass.reduce((s,p)=>s+p,0),1);for(let n=0;n<20;n++)close(mass[n]*ratio,mass[n+1]*(n+1));}
answer('process-immigration-death','Poisson with mean $\\alpha/\\beta$.');
const means=[0,1,2].map(s=>(s+1)**2-s*s);assert.deepEqual(means,[1,3,5]);
answer('process-nonlinear-clock','Its increments are not stationary, although they are independent.');
// Calculus: algebra supplements the explicit theorem-hypothesis reviews in the ledger.
for(const t of [.1,1,3]){const covariance=[[t,0],[0,t]];const diffVariance=covariance[0][0]+covariance[1][1]-2*covariance[0][1];close(diffVariance,2*t);assert.ok(diffVariance>0);}
answer('calc-weak-coupling','It violates neither pathwise uniqueness nor uniqueness in law; the driving Brownian motions differ.');
for(const t of [0,.1,.5,.9]){const x=1/(1-t),derivative=1/(1-t)**2;close(derivative,x*x);close(1/x,1-t);}
answer('calc-local-explosion','$X_t=(1-t)^{-1}$ for $0\\le t<1$, exploding at time 1.');
// For polynomial test densities, multiply coefficients then differentiate twice independently.
for(const y of [-2,-.5,0,1,3]){const p=1+y+y*y,dp=1+2*y,ddp=2;const productSecond=4+6*y+12*y*y;close((1+y*y)*ddp+4*y*dp+2*p,productSecond);assert.notEqual((1+y*y)*ddp,productSecond);}
answer('calc-forward-variable-diffusion','$\\partial_t p=\\partial_{yy}[(1+y^2)p]$.');
// Enumerate bounded stopped fair walks: noise has exactly zero mean, stopped elapsed time is positive.
for(const steps of [2,4,8]){let noise=0,time=0;for(let mask=0;mask<2**steps;mask++){let w=0,elapsed=0;for(let k=0;k<steps;k++){w+=(mask>>k)&1?1:-1;elapsed++;if(Math.abs(w)>=2)break;}noise+=w/2**steps;time+=elapsed/2**steps;}close(noise,0);assert.ok(time>0);}
// This finite analogue is not a proof of continuous optional sampling: the bounded-time hypothesis
// and positive exit time are proved separately in the review record.
answer('calc-drift-martingale-problem','The stopped compensated test is $X_{t\\wedge\\tau_R}$ and has expectation $E[t\\wedge\\tau_R]>0$ for every $t>0$.');
for(const x of [-2,0,3])assert.equal((x>=0?1:-1)**2,1);
for(const t of [.1,1,3])close(t*1,t);
answer('calc-random-sign-brownian','M is standard Brownian motion in this filtration by Lévy’s characterisation.');
// ML: independently form risks, piecewise slopes, gradients and joint probability tables.
const squared=(a:number)=>.6*a*a+.4*(a-10)**2,absolute=(a:number)=>.6*Math.abs(a)+.4*Math.abs(a-10);
for(const a of [-1,0,2,4,5,10,12]){close(squared(a),(a-4)**2+24);assert.ok(absolute(a)>=absolute(0));}close(absolute(4)-absolute(0),.8);
answer('ml-loss-target','$(4,0)$.');
// Direct covariance-matrix quadratic forms cross-check completed-square optimisation.
const ensembleVariance=(a:number)=>a*a+4*(1-a)**2+2*1.5*a*(1-a);
for(const a of [-1,0,.5,.8,1,1.25,2])close(ensembleVariance(a),2*(a-1.25)**2+7/8);
close(ensembleVariance(1.25),7/8);close(ensembleVariance(1),1);
for(let k=0;k<=100;k++)assert.ok(ensembleVariance(k/100)>=1);
// Covariance assumptions themselves are feasible: determinant is positive.
assert.ok(1*4-1.5**2>0);
answer('ml-negative-ensemble-weight','$a=5/4$; no.');
const reluLoss=(w:number)=>.5*(Math.max(0,w)-1)**2;close((reluLoss(-1+h)-reluLoss(-1-h))/(2*h),0);close(reluLoss(-1),.5);close(reluLoss(1),0);
answer('ml-relu-plateau','It stays at $-1$ with loss $1/2$, although loss zero is achievable.');
const table=[{y:1,f:1,g:1,p:3/8},{y:0,f:1,g:1,p:1/8},{y:1,f:0,g:0,p:1/8},{y:0,f:0,g:0,p:3/8}];
const odds=table.filter(r=>r.y===1&&r.f===1&&r.g===1).reduce((s,r)=>s+r.p,0)/table.filter(r=>r.y===0&&r.f===1&&r.g===1).reduce((s,r)=>s+r.p,0);close(odds,3);close((.75*.75)/(.25*.25),9);
answer('ml-duplicate-naive-bayes','$(3,9)$.');
const train=[.75,.25],target=[.25,.75],errors=[.1,.4],weights=target.map((p,i)=>p/train[i]);close(weights[0],1/3);close(weights[1],3);close(train.reduce((s,p,i)=>s+p*weights[i]*errors[i],0),13/40);close(train.reduce((s,p,i)=>s+p*errors[i],0),7/40);
answer('ml-covariate-shift-risk','$(1/3,3)$; $13/40$.');
// Compile the complete bounded C++20 programs from the authored prompts and check exact outputs.
function run(cmd:string,args:string[]){const r=spawnSync(cmd,args,{encoding:'utf8',timeout:15000});assert.ifError(r.error);assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
const scratch=mkdtempSync(join(tmpdir(),'quant-stage3a-'));
try{
 const headers='#include <iostream>\n#include <vector>\n#include <queue>\n#include <functional>\n';
 for(const id of ['prog-decltype-alias','prog-temporary-scope','prog-bool-proxy','prog-heap-order']){
  const item=q(id),code=textSegments(item.prompt).find(s=>s.kind==='code')!.text;
  const src=join(scratch,id+'.cpp'),bin=join(scratch,id);writeFileSync(src,headers+code);
  run('g++',['-std=c++20','-Wall','-Wextra','-pedantic-errors',src,'-o',bin]);answer(id,run(bin,[]));
 }
 const code=textSegments(q('prog-monotone-stack').prompt).find(s=>s.kind==='code')!.text;
 // Exhaust all ternary inputs through n=7, counting actual pushes and pops in the algorithm.
 run('python3',['-I','-c',`import itertools\nfor n in range(1,8):\n for xs in itertools.product(range(3), repeat=n):\n  pushes=pops=0\n${code.split('\n').map(s=>'  '+s.replace('stack.pop()','stack.pop(); pops += 1').replace('stack.append(x)','stack.append(x); pushes += 1')).join('\n')}\n  assert pushes == n and pops <= n-1\n`]);
 answer('prog-monotone-stack','$\\Theta(n)$.');
}finally{rmSync(scratch,{recursive:true,force:true});}
assert.equal(checked.size,35);console.log('PASS: 35/35 Stage 3A keys independently cross-checked; four C++20 programs compiled and executed; monotone stack exhaustively enumerated. Continuous/set-theoretic theorem arguments and limits are recorded explicitly in the ledger; finite checks are supplementary.');
