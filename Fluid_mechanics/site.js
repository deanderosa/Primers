
{
const $=i=>document.getElementById(i);
const range=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const S='var(--sup)',N='var(--hot)',M='var(--dim)',I='var(--ink)';
const T=(x,y,s,c=I,a='start',e='')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" ${e}>${s}</text>`;
const L=(x1,y1,x2,y2,c=M,e='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" ${e}/>`;
const dot=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const path=(P,X,Y,c,e='')=>`<path d="${P.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="${c}" stroke-width="2.5" ${e}/>`;
const box=(x,y,w,h,s,c='var(--soft)')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${S}"/>`+T(x+w/2,y+h/2+5,s,I,'middle');
const arrow=(x1,y1,x2,y2,c=M)=>{const a=Math.atan2(y2-y1,x2-x1),p=(d)=>`${(x2-9*Math.cos(a+d)).toFixed(1)},${(y2-9*Math.sin(a+d)).toFixed(1)}`;return L(x1,y1,x2,y2,c,'stroke-width="1.8"')+`<polygon points="${x2},${y2} ${p(.4)} ${p(-.4)}" fill="${c}"/>`};
// Size an svg to its box; returns [svg,width,height] or null when it is hidden
const fit=id=>{const s=$(id);if(!s)return null;const w=s.clientWidth;if(!w)return null;const h=+s.getAttribute('height');s.setAttribute('viewBox',`0 0 ${w} ${h}`);return[s,w,h]};
// Generic plot: o={x:[a,b],y:[a,b],xt,yt,xl,yl,body(X,Y,w)}
function plot(id,o){const f=fit(id);if(!f)return;const[s,w,h]=f,l=48,r=14,t=30,b=44,X=v=>l+(v-o.x[0])/(o.x[1]-o.x[0])*(w-l-r),Y=v=>h-b-(v-o.y[0])/(o.y[1]-o.y[0])*(h-b-t);
 s.innerHTML=o.yt.map(v=>L(l,Y(v),w-r,Y(v),'var(--line)')+T(l-8,Y(v)+4,v,M,'end')).join('')+o.xt.map(v=>T(X(v),h-b+19,v,M,'middle')).join('')+T((l+w-r)/2,h-6,o.xl,I,'middle')+T(4,16,o.yl)+o.body(X,Y,w,h)}

// Euler's formula: partial sums of the series for e^(i theta)
if($('eul')){const q=$('eul'),go=()=>{const th=+$('eth').value,n=+$('en').value,W=q.clientWidth;if(!W)return;let E=1.25;{let r=0,i=0,a=1,b=0;for(let k=0;k<24;k++){r+=a;i+=b;E=Math.max(E,Math.abs(r)*1.1,Math.abs(i)*1.1);[a,b]=[-b*th/(k+1),a*th/(k+1)]}}const H=380,R=Math.min(W/2-20,H/2-20)/E,cx=W/2,cy=H/2,X=x=>cx+R*x,Y=y=>cy-R*y;
let o=L(X(-E),cy,X(E),cy,'var(--line)')+L(cx,Y(E),cx,Y(-E),'var(--line)')+`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--dim)" stroke-dasharray="5 4"/>`;
let re=0,im=0,tr=1,ti=0;for(let k=0;k<n;k++){const nr=re+tr,ni=im+ti;o+=arrow(X(re),Y(im),X(nr),Y(ni),k%2?'var(--sup)':'var(--hot)');re=nr;im=ni;const a=-ti*th/(k+1),b=tr*th/(k+1);tr=a;ti=b}
const c=Math.cos(th),s=Math.sin(th);o+=dot(X(c),Y(s),'var(--ink)',6)+T(X(c)+(c<0?-10:10),Y(s)-10,'cos θ + i sin θ',I,c<0?'end':'start')+T(X(E),cy-8,'real',M,'end')+T(cx+8,Y(-E)+4,'imaginary',M);
q.setAttribute('viewBox',`0 0 ${W} ${H}`);q.innerHTML=o;$('etho').textContent=th.toFixed(2);$('eno').textContent=n;
const g=Math.hypot(re-c,im-s);$('esay').textContent=`After ${n} terms the sum is ${re.toFixed(3)} ${im<0?'−':'+'} ${Math.abs(im).toFixed(3)}i. The point on the circle is ${c.toFixed(3)} ${s<0?'−':'+'} ${Math.abs(s).toFixed(3)}i. The gap is ${g<5e-4?'less than 0.001':g.toFixed(3)}.`};
$('eth').oninput=$('en').oninput=go;new ResizeObserver(go).observe(q)}
// The real curve y^2 = x^3 - x + 1. Its parameter s gives x = root + s^2, and the sign of s is the sign of y
const cu=x=>x**3-x+1;let r0=-1.3;for(let i=0;i<40;i++)r0-=cu(r0)/(3*r0*r0-1);
const pt=s=>{const x=r0+s*s;return[x,Math.sign(s)*Math.sqrt(Math.max(0,cu(x)))]};
const curve=(X,Y,c=S)=>path(range(-2.1,2.1,240).map(pt),X,Y,c);
const num=v=>(Math.abs(v)<.005?0:v).toFixed(2).replace('-','−');
function hero(){const f=fit('f1');if(!f)return;const[s,w,h]=f,a=+$('ps').value,b=+$('qs').value,P=pt(a),Q=pt(b),k=Math.min((h-20)/6.2,(w-20)/5.4),X=x=>w/2+(x-.45)*k,Y=y=>h/2-y*k,xm=(w/2)/k,lo=.45-xm,hi=.45+xm;
 let g=L(0,Y(0),w,Y(0),'var(--line)')+L(X(0),0,X(0),h,'var(--line)')+curve(X,Y),txt;
 const same=Math.abs(a-b)<.012,mir=Math.abs(a+b)<.012,lab=(p,t,c,dy=-10,dx=9)=>dot(X(p[0]),Y(p[1]),c,6)+T(X(p[0])+dx,Y(p[1])+dy,t,c,dx<0?'end':'start','font-weight="700" style="font-size:16px"');
 if(mir){g+=L(X(P[0]),0,X(P[0]),h,N,'stroke-width="2"')+T(X(P[0])+8,18,'to O',N);txt='P + Q = O, the point at infinity'}
 else{const m=same?(3*P[0]**2-1)/(2*P[1]):(Q[1]-P[1])/(Q[0]-P[0]),x=m*m-P[0]-Q[0],y=P[1]+m*(x-P[0]);
  g+=L(X(lo),Y(P[1]+m*(lo-P[0])),X(hi),Y(P[1]+m*(hi-P[0])),N,'stroke-width="2"');
  const vis=Math.abs(Y(y)-h/2)<h/2-8&&x<hi-.1;
  if(Math.abs(x)<1e4)g+=L(X(x),Y(y),X(x),Y(-y),M,'stroke-dasharray="5 5"');
  if(vis)g+=dot(X(x),Y(y),M,5)+T(X(x)+9,Y(y)+(y>0?22:-12),'third point',M)+lab([x,-y],same?'2P':'P + Q',N,y>0?20:-10);
  txt=`${same?'2P':'P + Q'} = (${num(x)}, ${num(-y)})${vis?'':', outside the picture'}`}
 g+=lab(P,same?'P = Q':'P',I,P[1]<0?20:-10,-9)+(same?'':lab(Q,'Q',I,Q[1]<0?20:-10,-9));
 s.innerHTML=g;$('po').textContent=txt}

// Finite field curve y^2 = x^3 + x + 1 over F_71, with 59 points
const q=71,md=v=>((v%q)+q)%q,pw=(a,e)=>{let r=1;a=md(a);for(;e;e>>=1){if(e&1)r=r*a%q;a=a*a%q}return r},inv=a=>pw(a,q-2);
const add=(A,B)=>{if(!A)return B;if(!B)return A;if(A[0]===B[0]&&md(A[1]+B[1])===0)return null;const m=A[0]===B[0]?md((3*A[0]*A[0]+1)*inv(2*A[1])):md((B[1]-A[1])*inv(B[0]-A[0])),x=md(m*m-A[0]-B[0]);return[x,md(m*(A[0]-x)-A[1])]};
const KG=[null];for(let i=1;i<60;i++)KG.push(add(KG[i-1],[0,1]));
const PTS=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(md(y*y-x*x*x-x-1)===0)PTS.push([x,y]);
function field(){if(!$('ks'))return;const k=+$('ks').value,A=KG[k];$('ko').textContent=A?`${k}G = (${A[0]}, ${A[1]})`:`${k}G = O`;
 plot('f10',{x:[0,70],y:[0,70],xt:[0,10,20,30,40,50,60,70],yt:[0,20,40,60],xl:'x',yl:'y',body:(X,Y)=>L(X(0),Y(35.5),X(70),Y(35.5),M,'stroke-dasharray="4 5"')+PTS.map(p=>dot(X(p[0]),Y(p[1]),S,3.5)).join('')+dot(X(0),Y(1),I,5)+T(X(0)+8,Y(1)-6,'G')+(A?dot(X(A[0]),Y(A[1]),N,7)+T(X(A[0])+(A[0]>60?-11:11),Y(A[1])+(A[1]>64?16:-7),k+'G',N,A[0]>60?'end':'start','font-weight="700"'):'')})}

// Toy modes on a picture of a key: 32 by 32 pixels, blocks of 2 by 2
const IMG=range(0,31,31).map(y=>range(0,31,31).map(x=>{const d=Math.hypot(x-8.5,y-15.5);return(d<7&&d>3)||(y>13&&y<18&&x>14&&x<30)||(y>=18&&y<23&&((x>21&&x<24)||(x>25&&x<28)))?1:0}));
const PERM=[2,11,6,9,0,3,14,5,12,1,10,7,15,4,8,13];let sd=7;const rnd=()=>(sd=(sd*1103515245+12345)%2147483648)/2147483648,PAD=range(0,255,255).map(()=>Math.floor(rnd()*16));
const mode=f=>{const o=IMG.map(r=>r.slice());for(let i=0;i<256;i++){const y=2*(i>>4),x=2*(i&15),v=IMG[y][x]*8+IMG[y][x+1]*4+IMG[y+1][x]*2+IMG[y+1][x+1],c=f(v,i);o[y][x]=c>>3&1;o[y][x+1]=c>>2&1;o[y+1][x]=c>>1&1;o[y+1][x+1]=c&1}return o};
const PIC=[['Original',IMG],['ECB',mode(v=>PERM[v])],['Counter mode',mode((v,i)=>v^PAD[i])]];
function ecb(){const f=fit('f4');if(!f)return;const[s,w,h]=f,z=Math.min((w-32)/3,h-30),c=z/32,g=(w-3*z)/2;s.style.height=z+30+'px';s.setAttribute('viewBox',`0 0 ${w} ${z+30}`);
 s.innerHTML=PIC.map(([n,A],j)=>{const x0=j*(z+g);return T(x0,16,n)+`<rect x="${x0}" y="24" width="${z}" height="${z}" fill="var(--soft)"/><path fill="${S}" d="${A.map((r,y)=>r.map((v,x)=>v?`M${(x0+x*c).toFixed(2)} ${(24+y*c).toFixed(2)}h${(c+.2).toFixed(2)}v${(c+.2).toFixed(2)}h-${(c+.2).toFixed(2)}z`:'').join('')).join('')}"/>`}).join('')}

function statics(){
 {const E=[0];let p=1;for(let i=1;i<=60;i++){p*=1-(i-1)/365;E[i]=1-p}const Z=range(1,60,59);
 plot('f2',{x:[0,60],y:[0,1],xt:[0,10,23,30,40,50,60],yt:[0,.5,1],xl:'People',yl:'Probability of a shared birthday',body:(X,Y)=>path(Z.filter(n=>n*(n-1)/730<=1).map(n=>[n,n*(n-1)/730]),X,Y,N,'stroke-dasharray="6 5"')+path(Z.map(n=>[n,1-Math.exp(-n*(n-1)/730)]),X,Y,M,'stroke-dasharray="3 4"')+path(Z.map(n=>[n,E[n]]),X,Y,S)+dot(X(23),Y(E[23]),I)+T(X(23)+9,Y(E[23])+16,'23 people: 0.507')+T(X(20),Y(.8),'upper bound',N,'end')+T(X(60),Y(.68),'exact',S,'end')+T(X(60),Y(.6),'lower bound (dotted)',M,'end')})}
 {const f=fit('f5');if(f){const[s,w]=f,n=w<520?2:3,cw=w/n;s.innerHTML=range(1,n,n-1).map((i,j)=>{const x=j*cw+cw/2,b=Math.min(130,cw-24);return box(x-b/2,6,b,32,`N ‖ ${i}`)+arrow(x,38,x,62)+box(x-b/2,62,b,38,'E(k, ·)','var(--lead)')+arrow(x,100,x,139)+T(x+8,124,'pad',M)+`<circle cx="${x}" cy="152" r="12" fill="none" stroke="${I}" stroke-width="1.6"/>`+L(x-12,152,x+12,152,I)+L(x,140,x,164,I)+arrow(x-b/2,152,x-13,152)+T(x-b/2,142,`m${'₁₂₃'[j]}`)+arrow(x,164,x,196,N)+T(x,216,`c${'₁₂₃'[j]}`,N,'middle','font-weight="700"')}).join('')}}
 {const f=fit('f6');if(f){const[s,w]=f,n=w<520?2:3,cw=(w-60)/n,b=Math.min(76,cw-34);let g=T(2,115,'IV');s.innerHTML=g+range(1,n,n-1).map((i,j)=>{const x=34+j*cw,m=j===n-1?'length':`m${'₁₂'[j]}`;return arrow(j?x-cw+b+18:20,110,x+18,110)+box(x+18,88,b,44,'h','var(--lead)')+box(x+18,10,b,34,m)+arrow(x+18+b/2,44,x+18+b/2,88)+T(x+18+b+5,102,`t${'₁₂₃'[j]}`,M)}).join('')+arrow(34+(n-1)*cw+18+b,110,w-32,110,N)+T(w-28,115,'H',N,'start','font-weight="700"')+T(34,158,'t: state of n bits',M)}}
 {const Z=[];let v=1;for(let k=0;k<100;k++){Z.push([k,v]);v=v*2%101}plot('f7',{x:[0,99],y:[0,100],xt:[0,20,40,60,80],yt:[0,50,100],xl:'Exponent k',yl:'2ᵏ mod 101',body:(X,Y)=>path(Z,X,Y,'var(--line)')+Z.map(p=>dot(X(p[0]),Y(p[1]),S,3.2)).join('')})}
 {const f=fit('f8');if(f){const[s,w,h]=f,n=4,two=w<560,cw=two?w/2:w/4;s.style.height=(two?2*h:h)+'px';s.setAttribute('viewBox',`0 0 ${w} ${two?2*h:h}`);
  // the inflection point: root of 3x^4 - 6x^2 + 12x - 1 with y > 0
  let p=.08;for(let i=0;i<30;i++)p-=(3*p**4-6*p*p+12*p-1)/(12*p**3-12*p+12);const q0=Math.sqrt(cu(p)),mi=(3*p*p-1)/(2*q0);
  const C=[['Chord',.26,1,[]],['Tangent',1,0,[[1,1,2,-14],[-1,-1,1]]],['Vertical line',null,1,[[1,1,1,-14],[1,-1,1,-14]]],['Inflection',mi,q0-mi*p,[[p,q0,3]]]];
  {const m=.26,c=1,R=[];let pr=null;for(const x of range(-1.4,2.4,7600)){const v=cu(x)-(m*x+c)**2;if(pr!==null&&pr*v<=0)R.push([x,m*x+c,1,R.length==1?7:-14]);pr=v}C[0][3]=R}
  s.innerHTML=C.map(([t,m,c,R],j)=>{const x0=(two?j%2:j)*cw,y0=two?Math.floor(j/2)*h:0,k=Math.min((cw-10)/4.4,(h-30)/6),X=x=>x0+cw/2+(x-.15)*k,Y=y=>y0+24+(h-24)/2-y*k,cl='cp'+j;return`<clipPath id="${cl}"><rect x="${x0+2}" y="${y0+24}" width="${cw-8}" height="${h-28}"/></clipPath>`+T(x0+4,y0+16,t)+`<g clip-path="url(#${cl})">`+curve(X,Y)+(m===null?L(X(c),y0,X(c),y0+h,N,'stroke-width="2"'):L(X(-4),Y(-4*m+c),X(5),Y(5*m+c),N,'stroke-width="2"'))+'</g>'+R.map(r=>dot(X(r[0]),Y(r[1]),I,4.5)+T(X(r[0])+(r[3]||7),Y(r[1])+(r[1]<0?18:-8),r[2],N,'start','font-weight="700"')).join('')+(m===null?T(X(c)+7,y0+38,'O: 1',N,'start','font-weight="700"'):'')}).join('')}}
 {const f=fit('f9');if(f){const[s,w,h]=f,k=h/3.2,X=x=>w/2+x*k,Y=z=>h/2-z*k,far=range(-60,60,1200).filter(s=>s!==0);
  const br=sg=>range(.0,9,700).map(u=>{const t=sg*(1e-3+Math.sinh(u)/6),x=r0+t*t,y=Math.sign(t)*Math.sqrt(cu(x));return[x/y,1/y]}).filter(p=>Math.abs(p[0])<9&&Math.abs(p[1])<9);
  s.innerHTML=L(0,Y(0),w,Y(0),N,'stroke-width="2"')+L(X(0),0,X(0),h,'var(--line)')+path(br(1),X,Y,S)+path(br(-1),X,Y,S)+dot(X(0),Y(0),I,7)+T(X(0)+10,Y(0)+24,'O = [0 : 1 : 0]',I,'start','font-weight="700"')+T(8,Y(0)-9,w<560?'Z = 0':'Z = 0, the line at infinity: tangent at O',N)+T(X(0)+6,16,'Z',M)+T(w-8,Y(0)+18,'X',M,'end')}}
 {const f=fit('f11');if(f){const[s,w]=f,a=8,b=w-8,R=[[56,'ClientHello: random, algorithms, aG, ML-KEM key',1,0],[104,'ServerHello: random, choice, bG, ML-KEM ciphertext',0,0],[152,'EncryptedExtensions',0,1],[190,'Certificate',0,1],[228,'CertificateVerify: signature',0,1],[266,'Finished: MAC',0,1],[314,'Finished: MAC',1,1],[352,'Request',1,2],[388,'Response',0,2]],small=w<560,sh={'ClientHello: random, algorithms, aG, ML-KEM key':'ClientHello + key shares','ServerHello: random, choice, bG, ML-KEM ciphertext':'ServerHello + key shares'};
  s.innerHTML=T(a,18,'Browser',I,'start','font-weight="700"')+T(b,18,'Server',I,'end','font-weight="700"')+L(a,28,a,398,I)+L(b,28,b,398,I)+`<rect x="${a+4}" y="126" width="${b-a-8}" height="200" fill="${S}" opacity=".10"/><rect x="${a+4}" y="330" width="${b-a-8}" height="68" fill="${N}" opacity=".12"/>`+R.map(([y,t,c,e])=>(c?arrow(a,y,b,y,e?S:I):arrow(b,y,a,y,e?S:I))+T((a+b)/2,y-7,small&&sh[t]||t,I,'middle')).join('')}}
}
const all=()=>{hero();statics();ecb();field()};
for(const i of['ps','qs'])$(i)?.addEventListener('input',hero);$('ks')?.addEventListener('input',field);
all();let RW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==RW){RW=innerWidth;all()}});


// Search index: one file for all pages, loaded when the search box is used
let IDX=[];
// Typeset the math part by part, starting with the part in view
const parts=[...document.querySelectorAll('.part')],texed=new Set(),tex=p=>{if(!p||texed.has(p)||!window.renderMathInElement)return;texed.add(p);renderMathInElement(p,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})};
const target=()=>{try{return document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return null}};
tex(target()?.closest('.part')||parts[0]);
const rest=()=>{const p=parts.find(p=>!texed.has(p));if(p&&window.renderMathInElement){tex(p);setTimeout(rest)}};setTimeout(rest,30);

// Progress ticks unlock the payoff sections
let done={},open={};try{const s=JSON.parse(localStorage.getItem('cr-progress')||'{}');done=s.done||{};open=s.open||{}}catch{}
const save=()=>{try{localStorage.setItem('cr-progress',JSON.stringify({done,open}))}catch{}};
function gates(){let shown=false;
  for(const g of document.querySelectorAll('.gated')){const id=g.id.slice(2),ok=open[id]||g.dataset.needs.split(' ').every(x=>done[x]),l=document.querySelector(`.lock[data-for="${id}"]`);if(ok&&g.hidden)shown=true;g.hidden=!ok;l.hidden=!!ok}
  for(const li of document.querySelectorAll('[data-need]'))li.classList.toggle('ok',!!done[li.dataset.need]);
  for(const c of document.querySelectorAll('[data-count]')){const n=c.dataset.count.split(' ');c.textContent=`${n.filter(x=>done[x]).length} of ${n.length}`}
  if(shown)all()}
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
bs.forEach(b=>b.addEventListener('click',()=>{const t=dark()?'light':'dark';R.dataset.theme=t;try{localStorage.setItem('fl-theme',t)}catch{}name()}));
mq.addEventListener('change',name);const nameMO=new MutationObserver(name);nameMO.observe(R,{attributes:true,attributeFilter:['data-theme']});name()}
{// Exams: a clock, and points that stay in this browser
let P={};try{P=JSON.parse(localStorage.getItem('cr-exam')||'{}')}catch{}
const I=[...document.querySelectorAll('input[data-exam]')],sum=()=>{for(const o of document.querySelectorAll('output[data-total]'))o.textContent=I.filter(i=>i.dataset.exam===o.dataset.total).reduce((a,i)=>a+(+i.value||0),0)};
for(const i of I){if(P[i.dataset.key]!=null)i.value=P[i.dataset.key];i.addEventListener('input',()=>{if(i.value!=='')i.value=Math.max(0,Math.min(+i.max,+i.value));P[i.dataset.key]=i.value;try{localStorage.setItem('cr-exam',JSON.stringify(P))}catch{}sum()})}sum();
for(const b of document.querySelectorAll('.exbar')){const B=b.querySelector('button'),O=b.querySelector('output'),full=b.dataset.min*60;let left=full,end=0,t=0;
const show=()=>{const s=Math.max(0,Math.ceil(left));O.textContent=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' left':'Time is up. Put the pencil down.'};
B.onclick=()=>{if(t){clearInterval(t);t=0;left=(end-Date.now())/1000;B.textContent='Continue';return}if(left<=0)left=full;end=Date.now()+left*1000;B.textContent='Pause';t=setInterval(()=>{left=(end-Date.now())/1000;show();if(left<=0){clearInterval(t);t=0;left=0;B.textContent='Start again'}},250);show()}}}
{// Old links to a place that is now on another page; then settle on the target once the math has its final size
const at=()=>{try{return document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return null}};
const find=()=>{if(location.hash.length<2||at())return;const s=document.createElement('script');s.src='anchors.js';s.onload=()=>{const h=decodeURIComponent(location.hash.slice(1));for(const p in window.ANCHORS)if(window.ANCHORS[p].includes(h)){location.replace(p+'#'+h);return}};document.head.append(s)};
find();addEventListener('hashchange',find);
const go=()=>at()?.scrollIntoView();if(location.hash.length>1){go();addEventListener('load',go,{once:true});document.fonts?.ready.then(go)}
const s=document.querySelector('.side'),o=s?.querySelector('.on');if(o&&s.scrollHeight>s.clientHeight)s.scrollTop=Math.max(0,o.offsetTop-s.clientHeight/3)}

// Print: open every fold for printing, then restore the folds afterwards.
(function(){var opened=[];
addEventListener("beforeprint",function(){opened=[].filter.call(document.querySelectorAll("details:not([open])"),function(d){d.open=true;return true})});
addEventListener("afterprint",function(){opened.forEach(function(d){d.open=false});opened=[]})})();
