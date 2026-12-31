
{
const $=i=>document.getElementById(i), l2=Math.log2, H=p=>p<=0||p>=1?0:-p*l2(p)-(1-p)*l2(1-p);
const range=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const S='var(--sup)',N='var(--hot)',M='var(--dim)',I='var(--ink)';
const T=(x,y,s,c=I,a='start',e='')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" ${e}>${s}</text>`;
const L=(x1,y1,x2,y2,c=M,e='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" ${e}/>`;
// Generic plot: o={x:[a,b],y:[a,b],log,xt,yt,xl,yl,body(X,Y,w)}
function plot(id,o){const s=$(id);if(!s)return;const w=s.clientWidth;if(!w)return;const h=+s.getAttribute('height'),l=52,r=14,t=30,b=44;
 const ly=v=>o.log?Math.log10(v):v,X=v=>l+(v-o.x[0])/(o.x[1]-o.x[0])*(w-l-r),Y=v=>h-b-(ly(Math.max(v,o.log?o.y[0]:-1e9))-ly(o.y[0]))/(ly(o.y[1])-ly(o.y[0]))*(h-b-t);
 let g=o.yt.map(v=>L(l,Y(v),w-r,Y(v),'var(--line)')+T(l-8,Y(v)+4,o.yf?o.yf(v):v,M,'end')).join('')+o.xt.map(v=>T(X(v),h-b+19,v,M,'middle')).join('')+T((l+w-r)/2,h-6,o.xl,I,'middle')+T(4,16,o.yl);
 s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.innerHTML=g+o.body(X,Y,w,h)}
const path=(P,X,Y,c,e='')=>`<path d="${P.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="${c}" stroke-width="2.5" ${e}/>`;
const dot=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const binom=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-k+i)/i;return v};
const rep=(n,f)=>{let s=0;for(let k=(n+1)/2;k<=n;k++)s+=binom(n,k)*f**k*(1-f)**(n-k);return s};
// exact data-bit error of the (7,4) code by enumerating error patterns
const cols=[5,6,7,3,4,2,1],ham=f=>{let s=0;for(let e=0;e<128;e++){let z=0,w=0,v=e;for(let j=0;j<7;j++)if(e>>j&1){z^=cols[j];w++}if(z)v^=1<<cols.indexOf(z);let d=0;for(let j=0;j<4;j++)d+=v>>j&1;s+=d/4*f**w*(1-f)**(7-w)}return s};
function hero(){if(!$('fs'))return;const f=+$('fs').value,C=1-H(f),top=Math.max(.03,f*1.15);
 $('fo').textContent=`f = ${f.toFixed(3)}, C = ${C.toFixed(3)}`;
 plot('f1',{x:[0,1],y:[0,top],xt:[0,.2,.4,.6,.8,1],yt:[0,top/3,2*top/3,top],yf:v=>v.toFixed(3),xl:'Rate (data bits per channel use)',yl:'Bit error probability',body(X,Y){
  const c=[];for(let p=0;p<=top;p+=top/200){const R=C/(1-H(p));if(R<=1)c.push([R,p])}
  const last=c[c.length-1],area=[[0,0],...c,[last[0],top],[0,top]];
  let g=`<path d="${area.map((p,i)=>(i?'L':'M')+X(p[0])+' '+Y(p[1])).join('')}Z" fill="${S}" opacity=".12"/>`+path(c,X,Y,S)+L(X(0),Y(0),X(C),Y(0),S,'stroke-width="5"');
  for(const n of [3,5,7,9,11,15,21])g+=dot(X(1/n),Y(rep(n,f)),I)+(n<6?T(X(1/n)+9,Y(rep(n,f))-6,'R'+n):'');
  g+=dot(X(1),Y(f),I)+T(X(1)-8,Y(f)-9,'no code',I,'end')+dot(X(4/7),Y(ham(f)),I)+T(X(4/7)-9,Y(ham(f))-7,'Hamming (7,4)',I,'end');
  const left=C>.35;return g+T(X(C)+(left?-8:34),Y(0)-10,`C = ${C.toFixed(2)}`,S,left?'end':'start','font-weight="600"')}})}
const sinc=x=>x==0?1:Math.sin(Math.PI*x)/(Math.PI*x);
const E={ // block error of random codes, exact ensemble average
 '0.25':[[20,.0495],[50,.00552],[100,2.07e-4],[200,4.34e-7]],'0.40':[[20,.182],[50,.0997],[100,.0458],[200,.012],[400,.00106],[800,1.11e-5]],'0.60':[[20,.504],[50,.591],[100,.681],[200,.788],[400,.894],[800,.969]],'0.75':[[20,.742],[50,.9],[100,.975],[200,.998],[400,1],[800,1]]};
const eps=[.3,.34,.36,.38,.4,.41,.42,.43,.44,.46],D={200:[.00775,.0455,.10175,.2175,.38275,.482,.576,.6685,.77725,.88975],2000:[0,0,0,0,.015,.103,.344,.627,.888,.996],20000:[0,0,0,0,0,0,.01,.59,1,1]};
const pf=v=>v>=.01?v:v.toExponential(0).replace('e','e');
function statics(){
 plot('fa',{x:[0,4],y:[-3,3],xt:[0,1,2,3,4],yt:[-2,0,2],xl:'u',yl:'Value',body:(X,Y)=>path(range(.05,4,200).map(x=>[x,Math.log(x)]),X,Y,S)+path([[0,-1],[4,3]],X,Y,N)+dot(X(1),Y(0),I)+T(X(3.9),Y(1.36)+24,'ln u',S,'end')+T(X(2.6),Y(1.6)-12,'u − 1',N,'end')});
 plot('f2',{x:[0,2],y:[0,1],xt:[0,.5,1,1.5,2],yt:[0,.5,1],xl:'Frequency × T',yl:'Power response',body:(X,Y)=>path(range(0,2,300).map(x=>[x,sinc(x)**2]),X,Y,N)+path(range(0,2,300).map(x=>[x,sinc(5*x)**2]),X,Y,S)+T(X(.56),Y(.52),'integrate 1 symbol',N)+T(X(.2),Y(.14),'5 symbols',S)});
 plot('f3',{x:[0,1],y:[0,1],xt:[0,.1,.25,.5,.75,1],yt:[0,.5,1],xl:'p',yl:'Bits',body:(X,Y)=>path(range(0,1,200).map(x=>[x,H(x)]),X,Y,S)+path(range(0,1,200).map(x=>[x,1-H(x)]),X,Y,N,'stroke-dasharray="6 5"')+dot(X(.1),Y(H(.1)),S)+T(X(.5),Y(1)+22,'entropy H₂(p)',S,'middle')+T(X(.5),Y(0)-22,'1 − H₂(p)',N,'middle')});
 const pk=n=>{const m=Math.round(.1*n),o=[];let a=[1],k=m,v=1;o.push([m/n,1]);while(k<n&&v>1e-5){v*=(n-k)/(k+1)*(.1/.9);k++;o.push([k/n,v])}k=m;v=1;while(k>0&&v>1e-5){v*=k/(n-k+1)*9;k--;o.unshift([k/n,v])}return o};
 plot('f4',{x:[0,.25],y:[0,1.05],xt:[0,.05,.1,.15,.2,.25],yt:[0,.5,1],xl:'Fraction of ones',yl:'Relative probability',body:(X,Y)=>path(pk(100),X,Y,N)+path(pk(1000),X,Y,S)+T(X(.145),Y(.36),'n = 100',N)+T(X(.1),Y(1)-9,'n = 1000',S,'middle')});
 if($('f5')){const s=$('f5'),w=s.clientWidth||600,h=250,r=38;s.setAttribute('viewBox',`0 0 ${w} ${h}`);let g=`<rect x="1" y="1" width="${w-2}" height="${h-2}" fill="none" stroke="${I}"/>`;let k=0;
  for(let j=0;j<3;j++)for(let i=0;;i++){const x=48+i*84+(j%2)*42,y=46+j*74;if(x+r+6>w)break;g+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${N}" opacity=".2"/>`+dot(x,y,S);if(k++==0)g+=L(x+4,y+5,x+20,y+22,I)+dot(x+22,y+24,N,3.5)}
  s.innerHTML=g}
 plot('f6',{x:[0,800],y:[1e-7,1],log:1,xt:[0,200,400,600,800],yt:[1,1e-2,1e-4,1e-6],yf:pf,xl:'Block length n',yl:'Block error',body:(X,Y)=>path(E['0.25'],X,Y,S)+path(E['0.40'],X,Y,S)+path(E['0.60'],X,Y,N)+path(E['0.75'],X,Y,N,'stroke-dasharray="6 5"')+T(X(205),Y(1.2e-6),'R = 0.25',S)+T(X(560),Y(1e-3),'R = 0.40',S)+T(X(800),Y(.16),'R = 0.60, 0.75 (dashed)',N,'end')});
 plot('f7',{x:[-2,14],y:[.1,10],log:1,xt:[-1.59,2,4,6,8,10,12,14],yt:[.1,1,10],xl:'Eb/N0 (dB)',yl:'Spectral efficiency (bit/s/Hz)',body:(X,Y)=>{const c=range(-1,.92,150).map(e=>{const n=10**e;return[10*Math.log10((2**n-1)/n),n]}).filter(p=>p[0]<=14);return L(X(-1.59),Y(.1),X(-1.59),Y(10),N,'stroke-dasharray="5 5"')+path(c,X,Y,S)+dot(X(9.6),Y(2),I)+T(X(9.6),Y(2)-12,'uncoded QPSK',I,'middle')+dot(X(1.76),Y(2),S)+L(X(1.76)+8,Y(2),X(9.6)-8,Y(2),I,'stroke-dasharray="3 4"')+T(X(5.7),Y(2)+18,'7.8 dB gap',I,'middle')+T(X(2),Y(6.4),'not possible',N,'middle')+T(X(6),Y(.4),'possible',S)}});
plot('f13',{x:[0,10],y:[1e-5,.5],log:1,xt:[0,2,4,6,8,10],yt:[.1,.01,1e-3,1e-4,1e-5],yf:pf,xl:'Eb/N0 (dB)',yl:'Bit error',body:(X,Y)=>{const qf=x=>{let s=0;for(let t=x;t<x+9;t+=.01)s+=Math.exp(-((t+.005)**2)/2)*.01;return s/Math.sqrt(2*Math.PI)},sm=X(10)-X(0)<420,ln=(p,c)=>path(p,X,Y,c)+p.map(q=>dot(X(q[0]),Y(q[1]),c,3.5)).join('');
 return L(X(.187),Y(.5),X(.187),Y(1e-5),N,'stroke-dasharray="5 5"')+path(range(0,9.58,60).map(d=>[d,qf(Math.sqrt(2*10**(d/10)))]),X,Y,M)+ln([.198,.13,.0722,.0324,.011,.00325,6.47e-4,9.53e-5].map((e,i)=>[i,e]),I)+ln([.091,.0426,.0143,.0038,6.97e-4,1.04e-4].map((e,i)=>[i,e]),S)+ln([[.5,.105],[1,.0587],[1.25,.0225],[1.5,.0058],[1.75,7.68e-4]],N)+ln([[.5,.105],[1,.0583],[1.25,.00563]],N)
 +T(X(8.15),Y(1e-3),'uncoded',M)+T(X(7),Y(4.5e-5),sm?'hard':'Viterbi, hard',I,'middle')+T(X(4.85),Y(6e-5),sm?'soft':'Viterbi, soft',S,'end')+T(X(1.75)+6,Y(3.5e-4),sm?'2000':'LDPC 2000',N)+T(X(1.25)+4,Y(.0016),sm?'':'20,000',N,'end')+T(X(.187)+6,Y(1.5e-5),'limit',N)}});
 {const pol=m=>{let z=[.5];for(let i=0;i<m;i++)z=z.flatMap(v=>[2*v-v*v,v*v]);return z.sort((a,b)=>a-b)},ste=(z,k)=>{const n=z.length,o=[];for(let i=0;i<n;i+=k)o.push([i/n,z[i]],[(i+k)/n,z[i]]);return o};
 plot('f14',{x:[0,1],y:[0,1],xt:[0,.25,.5,.75,1],yt:[0,.5,1],xl:'Fraction of channels, from best to worst',yl:'Erasure probability',body:(X,Y)=>path(ste(pol(4),1),X,Y,N)+path(ste(pol(16),128),X,Y,S)+T(X(.3),Y(.42),'N = 16',N,'end')+T(X(.53),Y(.15),'N = 65,536',S)})}
 if($('f9')){const s=$('f9'),w=s.clientWidth||600,h=230,A=[['Codeword',[0,0,1,4,2,6]],['Error',[2,1,4,2,1,4]],['Received (sum mod 7)',[2,1,5,6,3,3]]],pw=w/3,small=w<560;s.setAttribute('viewBox',`0 0 ${w} ${h}`);
  s.innerHTML=A.map(([t,v],p)=>{const b=(pw-18)/6;return T(p*pw+2,18,small&&p==2?'Received':t)+`<rect x="${p*pw}" y="28" width="${2*b}" height="172" fill="${N}" opacity=".13"/>`+v.map((q,i)=>`<rect x="${p*pw+i*b+3}" y="${198-q*24}" width="${b-6}" height="${q*24+2}" fill="${i<2?N:S}"/>`+T(p*pw+i*b+b/2,192-q*24,q,I,'middle')+T(p*pw+i*b+b/2,218,i,M,'middle')).join('')}).join('')}
 if($('f10')){const s=$('f10'),w=s.clientWidth||600,h=230,R=[[0,1,2,4],[1,2,3,5],[0,2,3,6]],bx=i=>w*(i+.5)/7,cx=i=>w*(i+.5)/3,nm=['s1','s2','s3','s4','p1','p2','p3'];s.setAttribute('viewBox',`0 0 ${w} ${h}`);
  s.innerHTML=R.map((r,c)=>r.map(b=>L(bx(b),48,cx(c),178,c==1?N:S,'stroke-width="1.6"')).join('')).join('')+nm.map((t,i)=>`<circle cx="${bx(i)}" cy="36" r="17" fill="var(--bg)" stroke="${I}" stroke-width="1.5"/>`+T(bx(i),41,t,I,'middle')).join('')+R.map((_,c)=>`<rect x="${cx(c)-34}" y="176" width="68" height="34" fill="var(--bg)" stroke="${I}" stroke-width="1.5"/>`+T(cx(c),198,'check '+(c+1),I,'middle')).join('')}
 plot('f11',{x:[.3,.52],y:[1e-3,1],log:1,xt:[.3,.35,.4,.45,.5],yt:[1,.1,.01,.001],xl:'Erasure probability',yl:'Block failure rate',body:(X,Y)=>L(X(.4294),Y(1),X(.4294),Y(.001),M,'stroke-dasharray="4 4"')+T(X(.4294)+6,Y(.0045),'threshold',M)+L(X(.5),Y(1),X(.5),Y(.001),N,'stroke-width="2.5"')+T(X(.5)-6,Y(.0018),'capacity',N,'end')+[[200,N],[2000,I],[20000,S]].map(([n,c])=>path(eps.map((e,i)=>[e,D[n][i]]),X,Y,c)+eps.map((e,i)=>dot(X(e),Y(D[n][i]),c,3.5)).join('')).join('')+T(X(.33),Y(.12),'n = 200',N,'middle')+T(X(.392),Y(.02),'2000',I,'end')+T(X(.4294)+6,Y(.03),'20,000',S)});
}
const F=range(0,10,200),floor=F.map(x=>.8+.035*x*x+5.5*Math.exp(-(((x-4.6)/.55)**2)));
function water(){if(!$('ps'))return;const P=+$('ps').value,d=10/200,pour=v=>floor.reduce((s,n)=>s+Math.max(0,v-n)*d,0);let a=0,b=80;for(let i=0;i<60;i++){const m=(a+b)/2;pour(m)<P?a=m:b=m}
 const flat=P/(floor.length*d),Cw=floor.reduce((s,n)=>s+Math.max(0,l2(a/n))*d,0),Cf=floor.reduce((s,n)=>s+l2(1+flat/n)*d,0);
 $('po').textContent=`${P} units: ${Cw.toFixed(1)} bit/s filled, ${Cf.toFixed(1)} equal`;
 plot('f8',{x:[0,10],y:[0,11],xt:[0,2,4,6,8,10],yt:[0,5,10],xl:'Frequency (Hz)',yl:'Power per Hz',body:(X,Y)=>{const p=q=>q.map((v,i)=>(i?'L':'M')+X(v[0]).toFixed(1)+' '+Y(v[1]).toFixed(1)).join('')+'Z';
  return `<path d="${p([...F.map((x,i)=>[x,Math.max(a,floor[i])]),...F.map((x,i)=>[x,floor[i]]).reverse()])}" fill="${S}" opacity=".55"/><path d="${p([[0,0],...F.map((x,i)=>[x,floor[i]]),[10,0]])}" fill="${N}" opacity=".45"/>`+L(X(0),Y(a),X(10),Y(a),S,'stroke-width="2"')+T(X(0)+6,Y(a)-7,'water level',S)+T(X(9.9),Y(.6),'effective noise',I,'end')}})}

// JPEG: one 8 by 8 block
const QT=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],r8=[0,1,2,3,4,5,6,7];
const BL=r8.map(y=>r8.map(x=>Math.round(70+9*x+5*y+45/(1+Math.exp(-(x+y-7)*1.6))))),CM=r8.map(k=>r8.map(i=>Math.sqrt((k?2:1)/8)*Math.cos(Math.PI*(2*i+1)*k/16)));
const mul=(a,b)=>a.map(r=>r8.map(j=>r.reduce((s,v,k)=>s+v*b[k][j],0))),tr=a=>r8.map(i=>r8.map(j=>a[j][i])),CO=mul(mul(CM,BL.map(r=>r.map(v=>v-128))),tr(CM));
function jpeg(){if(!$('jq'))return;const q=+$('jq').value,s=q<50?5000/q:200-2*q,t=r8.map(i=>r8.map(j=>Math.min(255,Math.max(1,Math.floor((QT[8*i+j]*s+50)/100))))),K=CO.map((r,i)=>r.map((v,j)=>Math.round(v/t[i][j]))),D=mul(mul(tr(CM),K.map((r,i)=>r.map((v,j)=>v*t[i][j]))),CM).map(r=>r.map(v=>Math.min(255,Math.max(0,Math.round(v+128)))));
 let nz=0,e=0;K.forEach((r,i)=>r.forEach((v,j)=>{nz+=v!=0;e+=(D[i][j]-BL[i][j])**2}));$('jo').textContent=`${nz} of 64 coefficients kept, rms error ${Math.sqrt(e/64).toFixed(1)} of 255`;
 const g=$('f12'),w=g.clientWidth;if(!w)return;const small=w<560,c=small?2:3,sz=Math.min((w-24*(c-1))/c,small?150:250),cell=sz/8,h=small?2*(sz+34):sz+34;g.style.height=h+'px';g.setAttribute('viewBox',`0 0 ${w} ${h}`);
 const grid=(n,name,f)=>{const x0=(n%c)*(sz+24),y0=Math.floor(n/c)*(sz+34)+24;return T(x0,y0-8,name)+r8.map(i=>r8.map(j=>f(i,j,x0+j*cell,y0+i*cell)).join('')).join('')+`<rect x="${x0}" y="${y0}" width="${sz}" height="${sz}" fill="none" stroke="${M}"/>`},px=A=>(i,j,x,y)=>`<rect x="${x}" y="${y}" width="${cell+.5}" height="${cell+.5}" fill="rgb(${A[i][j]},${A[i][j]},${A[i][j]})"/>`;
 g.innerHTML=grid(0,'Original',px(BL))+grid(1,'Coefficients',(i,j,x,y)=>`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${K[i][j]?'var(--lead)':'none'}" stroke="var(--line)" stroke-width=".5"/>`+(K[i][j]?`<text x="${x+cell/2}" y="${y+cell/2+4}" text-anchor="middle" fill="${I}" font-size="${small?9:12}">${String(K[i][j]).replace('-','−')}</text>`:''))+grid(2,'Decoded',px(D))}
const all=()=>{hero();statics();water();jpeg()};
$('fs')?.addEventListener('input',hero);$('ps')?.addEventListener('input',water);$('jq')?.addEventListener('input',jpeg);
all();let RW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==RW){RW=innerWidth;all();texed.forEach(fit)}});

// Search index: one file for all pages, loaded when the search box is used
let IDX=[];
// Typeset the math part by part, starting with the part in view
const parts=[...document.querySelectorAll('.part')],texed=new Set(),tex=p=>{if(!p||texed.has(p)||!window.renderMathInElement)return;texed.add(p);renderMathInElement(p,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});fit(p)};
// A long formula gets smaller type on a narrow screen, down to 62 percent. After that it scrolls
const fit=r=>{for(const e of r.querySelectorAll('.katex-display')){e.style.fontSize='';for(let z=1,i=0;i<3;i++){const w=e.clientWidth,k=w&&w/e.scrollWidth;if(!k||k>=.995||z<=.62)break;z=Math.max(.62,z*k*.985);e.style.fontSize=z+'em'}}};
const refit=()=>texed.forEach(fit);document.fonts?.addEventListener('loadingdone',refit);addEventListener('load',refit);
const target=()=>{try{return document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return null}};
tex(target()?.closest('.part')||parts[0]);
const rest=()=>{const p=parts.find(p=>!texed.has(p));if(p&&window.renderMathInElement){tex(p);setTimeout(rest)}};setTimeout(rest,30);

// Progress ticks unlock the payoff sections
let done={},open={};try{const s=JSON.parse(localStorage.getItem('it-progress')||'{}');done=s.done||{};open=s.open||{}}catch{}
const save=()=>{try{localStorage.setItem('it-progress',JSON.stringify({done,open}))}catch{}};
function gates(){let shown=false;
  for(const g of document.querySelectorAll('.gated')){const id=g.id.slice(2),ok=open[id]||g.dataset.needs.split(' ').every(x=>done[x]),l=document.querySelector(`.lock[data-for="${id}"]`);if(ok&&g.hidden)shown=true;g.hidden=!ok;l.hidden=!!ok}
  for(const li of document.querySelectorAll('[data-need]'))li.classList.toggle('ok',!!done[li.dataset.need]);
  for(const c of document.querySelectorAll('[data-count]')){const n=c.dataset.count.split(' ');c.textContent=`${n.filter(x=>done[x]).length} of ${n.length}`}
  if(shown){all();texed.forEach(fit)}}
for(const c of document.querySelectorAll('.done input')){const id=c.id.slice(2);c.checked=!!done[id];c.addEventListener('change',()=>{done[id]=c.checked;save();gates()})}
for(const b of document.querySelectorAll('.lock button'))b.addEventListener('click',()=>{open[b.parentElement.dataset.for]=true;save();gates()});
gates();

// Contents: open the list of the part being read
const side=[...document.querySelectorAll('.side [data-part]')],mark=()=>{let c=parts[0];for(const p of parts)if(p.getBoundingClientRect().top<200)c=p;side.forEach(l=>l.classList.toggle('on',l.dataset.part===c.id))};
addEventListener('scroll',mark,{passive:true});mark();
for(const t of document.querySelectorAll('.stack')){const h=[...t.rows[0].cells];for(const r of [...t.rows].slice(1))[...r.cells].forEach((c,i)=>{const s=document.createElement('span');s.className='cl';s.setAttribute('aria-hidden','true');s.innerHTML=h[i].innerHTML;c.prepend(s)})}

// Search box
{const q=$('fq'),ol=$('fh'),esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));let t;
const go=()=>{const w=q.value.toLowerCase().split(/\s+/).filter(x=>x.length>1);ol.innerHTML='';if(!w.length)return;const R=[];
for(const e of IDX){const h=e[1].toLowerCase(),b=e[2].toLowerCase();let s=0;for(const x of w){const i=h.includes(x),j=b.includes(x);if(!i&&!j){s=0;break}s+=(i?10:0)+(j?1:0)}if(s)R.push([s,e])}
R.sort((a,b)=>b[0]-a[0]);ol.innerHTML=R.slice(0,40).map(([,e])=>{const k=e[2].toLowerCase().indexOf(w[0]),a=Math.max(0,k-60),hid=e[3]&&!(open[e[3][0]]||e[3][1].every(x=>done[x])),re=new RegExp(w.map(v=>v.replace(/[^\w]/g,'\\$&')).join('|'),'gi'),s=((a?'… ':'')+e[2].slice(a,a+150)).split(new RegExp('('+re.source+')','gi')).map((v,i)=>i%2?'<mark>'+esc(v)+'</mark>':esc(v)).join('');return`<li><a href="${e[0]}">${esc(e[1])}</a><small>${hid?'Part of a locked payoff':s}</small></li>`}).join('')||'<li>No match.</li>'};
const load=()=>{if(load.d)return;load.d=1;const s=document.createElement('script');s.src='search.js';s.onload=()=>{IDX=window.IDX;go()};document.head.append(s)};q.addEventListener('focus',load);q.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(go,120)});q.addEventListener('keydown',e=>{if(e.key==='Escape'){q.value='';ol.innerHTML=''}if(e.key==='Enter')ol.querySelector('a')?.click()});
ol.addEventListener('click',e=>{if(e.target.closest('a'))setTimeout(()=>{ol.innerHTML='';unfold();target()?.scrollIntoView()})});document.addEventListener('click',e=>{if(!e.target.closest('.find'))ol.innerHTML=''})}
// Solutions stay blurred until you click them
for(const v of document.querySelectorAll('.veil')){const o=()=>{v.classList.add('open');v.removeAttribute('role');v.removeAttribute('tabindex');v.removeAttribute('aria-label')};v.addEventListener('click',o);v.addEventListener('keydown',e=>{if(!v.classList.contains('open')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();o()}})}
// Folds: open the one a link points to; open or close many at once
const unfold=()=>{let e=target();if(e&&e.closest('.gated')?.hidden){location.hash=e.closest('.sub').id;return}while(e){if(e.tagName==='DETAILS')e.open=true;e=e.parentElement}};addEventListener('hashchange',()=>{unfold();target()?.scrollIntoView()});unfold();
for(const b of document.querySelectorAll('button.fold')){const every='all'in b.dataset,t0=b.textContent;b.onclick=()=>{const o=b.textContent===t0;for(const d of (every?document:b.closest('.part')).querySelectorAll('details.box'))d.open=o;b.textContent=o?t0.replace('Open','Close'):t0}}
}

{// Light and dark mode: follows the device until a choice is made, then remembers it
const R=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)'),bs=document.querySelectorAll('button.theme'),dark=()=>R.dataset.theme?R.dataset.theme==='dark':mq.matches,name=()=>bs.forEach(b=>b.textContent=dark()?'☀ Light mode':'☾ Dark mode');
bs.forEach(b=>b.addEventListener('click',()=>{const t=dark()?'light':'dark';R.dataset.theme=t;try{localStorage.setItem('it-theme',t)}catch{}name()}));
mq.addEventListener('change',name);const nameMO=new MutationObserver(name);nameMO.observe(R,{attributes:true,attributeFilter:['data-theme']});name()}
{// Exams: a clock, and points that stay in this browser
let P={};try{P=JSON.parse(localStorage.getItem('it-exam')||'{}')}catch{}
const I=[...document.querySelectorAll('input[data-exam]')],sum=()=>{for(const o of document.querySelectorAll('output[data-total]'))o.textContent=I.filter(i=>i.dataset.exam===o.dataset.total).reduce((a,i)=>a+(+i.value||0),0)};
for(const i of I){if(P[i.dataset.key]!=null)i.value=P[i.dataset.key];i.addEventListener('input',()=>{if(i.value!=='')i.value=Math.max(0,Math.min(+i.max,+i.value));P[i.dataset.key]=i.value;try{localStorage.setItem('it-exam',JSON.stringify(P))}catch{}sum()})}sum();
for(const b of document.querySelectorAll('.exbar')){const B=b.querySelector('button'),O=b.querySelector('output'),full=b.dataset.min*60;let left=full,end=0,t=0;
const show=()=>{const s=Math.max(0,Math.ceil(left));O.textContent=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' left':'The time is over. Stop now.'};
B.onclick=()=>{if(t){clearInterval(t);t=0;left=(end-Date.now())/1000;B.textContent='Continue';return}if(left<=0)left=full;end=Date.now()+left*1000;B.textContent='Pause';t=setInterval(()=>{left=(end-Date.now())/1000;show();if(left<=0){clearInterval(t);t=0;left=0;B.textContent='Start again'}},250);show()}}}
{// Old links to a place that is now on another page; then settle on the target once the math has its final size
const at=()=>{try{return document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return null}};
const find=()=>{if(location.hash.length<2||at())return;const s=document.createElement('script');s.src='anchors.js';s.onload=()=>{const h=decodeURIComponent(location.hash.slice(1));for(const p in window.ANCHORS)if(window.ANCHORS[p].includes(h)){location.replace(p+'#'+h);return}};document.head.append(s)};
find();addEventListener('hashchange',find);
const go=()=>at()?.scrollIntoView();if(location.hash.length>1){go();addEventListener('load',go,{once:true});document.fonts?.ready.then(go)}
const s=document.querySelector('.side'),o=s?.querySelector('.on');if(o&&s.scrollHeight>s.clientHeight)s.scrollTop=Math.max(0,o.offsetTop-s.clientHeight/3)}
{// Copy a program
for(const b of document.querySelectorAll('button.copy'))b.addEventListener('click',async()=>{const p=b.closest('.code').querySelector('pre');try{await navigator.clipboard.writeText(p.textContent);b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',1600)})}

// Print: open every fold for printing, then restore the folds afterwards.
(function(){var opened=[];
addEventListener("beforeprint",function(){opened=[].filter.call(document.querySelectorAll("details:not([open])"),function(d){d.open=true;return true})});
addEventListener("afterprint",function(){opened.forEach(function(d){d.open=false});opened=[]})})();
