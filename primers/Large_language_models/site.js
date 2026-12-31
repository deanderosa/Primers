
{
const $=i=>document.getElementById(i);
const range=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const S='var(--sup)',N='var(--hot)',M='var(--dim)',I='var(--ink)';
const T=(x,y,s,c=I,a='start',e='')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" ${e}>${s}</text>`;
const L=(x1,y1,x2,y2,c=M,e='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" ${e}/>`;
// Generic plot: o={x:[a,b],y:[a,b],log,logx,xt,yt,xl,yl,body(X,Y,w)}
function plot(id,o){const s=$(id);if(!s)return;const w=s.clientWidth;if(!w)return;const h=+s.getAttribute('height'),l=58,r=14,t=30,b=44;
 const f=(v,g)=>g?Math.log10(v):v,X=v=>l+(f(v,o.logx)-f(o.x[0],o.logx))/(f(o.x[1],o.logx)-f(o.x[0],o.logx))*(w-l-r),Y=v=>h-b-(f(Math.max(v,o.log?o.y[0]:-1e9),o.log)-f(o.y[0],o.log))/(f(o.y[1],o.log)-f(o.y[0],o.log))*(h-b-t);
 let g=o.yt.map(v=>L(l,Y(v),w-r,Y(v),'var(--line)')+T(l-8,Y(v)+4,o.yf?o.yf(v):v,M,'end')).join('')+o.xt.map(v=>T(X(v)>w-30?w-2:X(v),h-b+19,o.xf?o.xf(v):v,M,X(v)>w-30?'end':'middle')).join('')+T((l+w-r)/2,h-6,o.xl,I,'middle')+T(4,16,o.yl);
 s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.innerHTML=g+o.body(X,Y,w,h)}
const path=(P,X,Y,c,e='')=>`<path d="${P.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="${c}" stroke-width="2.5" ${e}/>`;
const dot=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const sup=n=>String(n).replace(/[-\d]/g,c=>({'-':'⁻'}[c]||'⁰¹²³⁴⁵⁶⁷⁸⁹'[c])),p10=v=>v===0?'1':v===1?'10':'10'+sup(v),num=v=>v.toLocaleString('en-US');
// Guaranteed number of directions, Theorem 5.7, as a power of ten
const low=(d,e)=>Math.log10(.5)-d/2*Math.log10(1-e*e);
function hero(){if(!$('fs'))return;const a=+$('fs').value,e=Math.sin(a*Math.PI/180),D=12288,v=Math.max(low(D,e),Math.log10(D)),top=Math.max(8,Math.ceil(v*1.12)),st=Math.max(1,Math.ceil(top/5));
 $('fo').textContent=`${a.toFixed(1)}° tilt at d = 12,288: ${low(D,e)>Math.log10(D)?'at least 10'+sup(Math.floor(low(D,e)))+' directions':'no gain is guaranteed'}`;
 plot('f1',{x:[0,D],y:[0,top],xt:[0,4096,8192,12288],xf:num,yt:range(0,5,5).map(i=>i*st).filter(q=>q<=top),yf:p10,xl:'Dimension d of the space',yl:'Number of directions',body(X,Y){
  const ex=range(1,D,300).map(d=>[d,Math.log10(d)]),gu=ex.map(([d,o])=>[d,Math.max(o,low(d,e))]);
  return path(gu,X,Y,S)+path(ex,X,Y,N,'stroke-dasharray="6 5"')+T(X(D)-6,Y(Math.log10(D))-9,'exactly 90°: d directions',N,'end')+(low(D,e)>Math.log10(D)+top*.12?T(X(D*.6),Y(Math.max(low(D*.6,e),Math.log10(D*.6)))-14,'tilt allowed',S,'end'):'')+dot(X(D),Y(v),S)}})}
function gd(){if(!$('gs'))return;const c=+$('gs').value;let w=-1.6;const P=[w];for(let i=0;i<12;i++){w*=1-c;P.push(w)}
 $('go').textContent=`Product ${c.toFixed(2)}: ${c>2?'diverges':c==2?'jumps forever':c>1?'converges, from side to side':'converges smoothly'}`;
 plot('f2',{x:[-2.4,2.4],y:[0,3],xt:[-2,-1,0,1,2],yt:[0,1,2,3],xl:'Parameter w',yl:'Loss',body:(X,Y)=>path(range(-2.4,2.4,100).map(x=>[x,x*x/2]),X,Y,S)+P.filter(p=>Math.abs(p)<=2.4).map((p,i,A)=>(i&&Math.abs(P[i])<=2.4?L(X(A[i-1]),Y(A[i-1]**2/2),X(p),Y(p*p/2),N,'stroke-width="1.5"'):'')+dot(X(p),Y(p*p/2),N,4.5)).join('')+T(X(-1.6)+10,Y(1.28)+4,'start')})}
const G=x=>.5+.32*Math.sin(7*x)+.16*Math.sin(19*x);
function ua(){if(!$('us'))return;const m=+$('us').value,F=x=>{const k=Math.min(m-1,Math.floor(x*m)),t=x*m-k;return(1-t)*G(k/m)+t*G((k+1)/m)};let e=0;for(const x of range(0,1,2000))e=Math.max(e,Math.abs(F(x)-G(x)));
 $('uo').textContent=`${m} unit${m>1?'s':''}, largest error ${e.toFixed(3)}`;
 plot('f3',{x:[0,1],y:[0,1],xt:[0,.25,.5,.75,1],yt:[0,.5,1],xl:'Input x',yl:'Output',body:(X,Y)=>path(range(0,1,300).map(x=>[x,G(x)]),X,Y,S)+path(range(0,m,m).map(k=>[k/m,G(k/m)]),X,Y,N)+range(0,m,m).map(k=>dot(X(k/m),Y(G(k/m)),N,3.5)).join('')+T(X(.98),Y(.06),'curve',S,'end')+T(X(.98)-54,Y(.06),'network',N,'end')})}
function tent(){if(!$('ts'))return;const k=+$('ts').value,n=2**k;$('to').textContent=`${2*k} deep units, or at least ${n-1} shallow units`;
 plot('f4',{x:[0,1],y:[0,1],xt:[0,.25,.5,.75,1],yt:[0,1],xl:'Input x',yl:'Output',body:(X,Y)=>path(range(0,n,n).map(i=>[i/n,i%2]),X,Y,S)})}
const STEP=[0,50,100,200,400,800,1600,4000],TWO=[[5,[14,1.3,1.2,1,1,1,1,1]],[20,[13,.028,7.8e-4,8.1e-7,9.3e-13]],[100,[15,.004,1.7e-5,4e-10,2.4e-19]],[1000,[15,7.1e-4,4e-7,1.2e-13]]];
const DD=[[5,.491,.4],[10,.502,.27],[20,.721,.14],[30,1.424,.047],[35,2.869,.024],[38,4.8,.0081],[40,21.087,1e-9],[42,7.48],[45,3.518],[50,1.97],[60,1.209],[80,.822],[120,.682],[200,.615],[500,.549],[1000,.533],[2000,.52]];
const lg=(()=>{const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.1208650973866179e-2,-.5395239384953e-5];return x=>{let y=x,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(const q of c)s+=q/++y;return-t+Math.log(2.5066282746310005*s/x)}})();
const upper=(d,e)=>{let lo=0;for(let k=1;k<4000;k++){const l=Math.LN2+lg(d+k)-lg(k+1)-lg(d);if(l<-2*k*Math.log(e)-.01)return l/Math.LN10}return NaN};
const LM=[['D = 16',[4.18,3.77,3.26,2.80,2.52,2.48,2.37,2.32,2.31]],['D = 32',[4.17,3.52,2.92,2.54,2.37,2.34,2.21,2.11,2.09]],['D = 64',[4.19,3.14,2.62,2.44,2.20,2.11,1.92,1.82,1.79]],['D = 128',[4.18,2.74,2.50,2.33,2.06,1.99,1.82,1.67,1.64]]],LS=[0,50,100,200,400,500,1000,1500,2000];
function statics(){
 plot('f5',{x:[0,800],y:[1e-12,100],log:1,xt:[0,200,400,600,800],yt:[1,1e-4,1e-8,1e-12],yf:v=>p10(Math.round(Math.log10(v))),xl:'Training steps',yl:'Training loss',body:(X,Y)=>TWO.map(([m,v],i)=>path(v.map((q,j)=>[STEP[j],q]).filter(q=>q[0]<=800&&q[1]>1e-12),X,Y,[N,S,S,I][i],['','','stroke-dasharray="7 5"','stroke-dasharray="2 4"'][i])).join('')+T(X(790),Y(1)-10,'5 units',N,'end')+T(X(330),Y(2e-10),'20 units',S)+T(X(208),Y(2e-10)+30,'100 (dashed)',S)+T(X(30),Y(1e-9),'1000 (dots)',I)});
 plot('f6',{x:[5,2000],y:[.008,30],log:1,logx:1,xt:[5,10,40,100,400,2000],yt:[.01,.1,1,10],xl:'Number of features p',yl:'Mean squared error',body:(X,Y)=>L(X(40),Y(30),X(40),Y(.008),M,'stroke-dasharray="4 4"')+path(DD.map(q=>[q[0],q[1]]),X,Y,S)+path(DD.slice(0,6).map(q=>[q[0],q[2]]),X,Y,N)+T(X(46),Y(.012),'p = 40 examples',M)+T(X(500),Y(.549)-12,'test error',S,'middle')+T(X(11),Y(.1),'training error',N,'middle')});
 plot('f8',{x:[.02,.25],y:[0,700],xt:[.02,.05,.1,.15,.2,.25],yt:[0,200,400,600],yf:p10,xl:'Largest dot product ε',yl:'Number of vectors, d = 4096',body:(X,Y)=>{const E=range(.02,.25,120),u=E.map(e=>[e,upper(4096,e)]).filter(q=>q[1]<=700),l=E.map(e=>[e,Math.max(low(4096,e),Math.log10(4096))]);return `<path d="${[...u,...l.filter(q=>q[0]<=u[u.length-1][0]).reverse()].map((p,i)=>(i?'L':'M')+X(p[0])+' '+Y(p[1])).join('')}Z" fill="${S}" opacity=".1"/>`+path(u,X,Y,N)+path(l,X,Y,S)+T(X(.12),Y(upper(4096,.12))-10,'cannot exceed',N,'end')+T(X(.24),Y(low(4096,.24))-10,'guaranteed',S,'end')+T(X(.165),Y(210),'the truth is here',I,'middle')}});
 plot('f9',{x:[0,2000],y:[1.5,4.3],xt:[0,500,1000,1500,2000],yt:[1.5,2,2.5,3,3.5,4],xl:'Training steps',yl:'Held-out loss (nats per character)',body:(X,Y)=>[[2.482,'pairs'],[2.046,'triples']].map(([v,t])=>L(X(0),Y(v),X(2000),Y(v),M,'stroke-dasharray="5 5"')+T(X(1995),Y(v)+(t=='pairs'?-7:14),'counted '+t,M,'end')).join('')+LM.map(([n,v],i)=>path(v.map((q,j)=>[LS[j],q]),X,Y,i==3?N:S,`opacity="${[.45,.65,1,1][i]}"`)).join('')+T(X(330),Y(3.35),'Top to bottom: D = 16, 32, 64, 128',I)});
}
function ang(){if(!$('ds'))return;const d=Math.round(2**(+$('ds').value)),f=a=>Math.sin(a)**(d-2),P=range(.001,Math.PI-.001,1200).map(a=>[a*180/Math.PI,d==2?1:f(a)]);let A=0,B=0;for(const[a,p]of P){A+=p;if(Math.abs(a-90)<=10)B+=p}
 $('do').textContent=`d = ${num(d)}: ${(100*B/A).toFixed(B/A>.999?2:0)}% lie between 80° and 100°`;
 plot('f7',{x:[0,180],y:[0,1.1],xt:[0,45,90,135,180],yt:[0,.5,1],xf:v=>v+'°',xl:'Angle between two random directions',yl:'Relative frequency',body:(X,Y)=>`<rect x="${X(80)}" y="${Y(1.1)}" width="${X(100)-X(80)}" height="${Y(0)-Y(1.1)}" fill="${N}" opacity=".1"/>`+path(P,X,Y,S)})}
function heat(){if(!$('hs'))return;const t=+$('hs').value,z=[4,3,2.5,1,0,-1],W=['mat','floor','sofa','moon','of','seven'],e=z.map(v=>Math.exp((v-4)/t)),s=e.reduce((a,b)=>a+b),p=e.map(v=>v/s),g=$('f10'),w=g.clientWidth;if(!w)return;const h=270,rh=42,l=64;
 $('ho').textContent=`T = ${t.toFixed(2)}: “mat” has ${(100*p[0]).toFixed(1)}%`;g.setAttribute('viewBox',`0 0 ${w} ${h}`);
 g.innerHTML=p.map((v,i)=>T(l-10,i*rh+32,W[i],I,'end')+`<rect x="${l}" y="${i*rh+12}" width="${Math.max(1,v*(w-l-70))}" height="28" fill="${i?S:N}"/>`+T(l+v*(w-l-70)+8,i*rh+32,(100*v).toFixed(1)+'%')).join('')}
const all=()=>{hero();gd();ua();tent();statics();ang();heat()};
for(const[i,f]of[['fs',hero],['gs',gd],['us',ua],['ts',tent],['ds',ang],['hs',heat]])$(i)?.addEventListener('input',f);
all();let RW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==RW){RW=innerWidth;all()}});

// Search index: one file for all pages, loaded when the search box is used
let IDX=[];
// Typeset the math part by part, starting with the part in view
const parts=[...document.querySelectorAll('.part')],texed=new Set(),tex=p=>{if(!p||texed.has(p)||!window.renderMathInElement)return;texed.add(p);renderMathInElement(p,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})};
const target=()=>{try{return document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return null}};
tex(target()?.closest('.part')||parts[0]);
const rest=()=>{const p=parts.find(p=>!texed.has(p));if(p&&window.renderMathInElement){tex(p);setTimeout(rest)}};setTimeout(rest,30);

// Progress ticks unlock the payoff sections
let done={},open={};try{const s=JSON.parse(localStorage.getItem('llm-progress')||'{}');done=s.done||{};open=s.open||{}}catch{}
const save=()=>{try{localStorage.setItem('llm-progress',JSON.stringify({done,open}))}catch{}};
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
bs.forEach(b=>b.addEventListener('click',()=>{const t=dark()?'light':'dark';R.dataset.theme=t;try{localStorage.setItem('llm-theme',t)}catch{}name()}));
mq.addEventListener('change',name);const nameMO=new MutationObserver(name);nameMO.observe(R,{attributes:true,attributeFilter:['data-theme']});name()}
{// Exams: a clock, and points that stay in this browser
let P={};try{P=JSON.parse(localStorage.getItem('llm-exam')||'{}')}catch{}
const I=[...document.querySelectorAll('input[data-exam]')],sum=()=>{for(const o of document.querySelectorAll('output[data-total]'))o.textContent=I.filter(i=>i.dataset.exam===o.dataset.total).reduce((a,i)=>a+(+i.value||0),0)};
for(const i of I){if(P[i.dataset.key]!=null)i.value=P[i.dataset.key];i.addEventListener('input',()=>{if(i.value!=='')i.value=Math.max(0,Math.min(+i.max,+i.value));P[i.dataset.key]=i.value;try{localStorage.setItem('llm-exam',JSON.stringify(P))}catch{}sum()})}sum();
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
