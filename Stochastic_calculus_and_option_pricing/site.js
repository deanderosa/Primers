
{
const $=i=>document.getElementById(i);
// Search index: one file for all pages, loaded when the search box is used
let IDX=[];
// Typeset the math part by part so the page stays responsive, starting with the part in view
const parts=[...document.querySelectorAll('.part')],texed=new Set(),tex=p=>{if(!p||texed.has(p)||!window.renderMathInElement)return;texed.add(p);renderMathInElement(p,{macros:{},delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})};
const target=()=>{try{return document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return null}};
tex(target()?.closest('.part')||parts[0]);
const rest=()=>{const p=parts.find(p=>!texed.has(p));if(p&&window.renderMathInElement){tex(p);setTimeout(rest)}};setTimeout(rest,30);

// Progress ticks unlock the payoff sections
let done={},open={};try{const s=JSON.parse(localStorage.getItem('bs-progress')||'{}');done=s.done||{};open=s.open||{}}catch{}
const save=()=>{try{localStorage.setItem('bs-progress',JSON.stringify({done,open}))}catch{}};
function gates(){
  for(const g of document.querySelectorAll('.gated')){const id=g.id.slice(2),ok=open[id]||g.dataset.needs.split(' ').every(x=>done[x]),l=document.querySelector(`.lock[data-for="${id}"]`);g.hidden=!ok;l.hidden=ok}
  for(const li of document.querySelectorAll('[data-need]'))li.classList.toggle('ok',!!done[li.dataset.need]);
  for(const c of document.querySelectorAll('[data-count]')){const n=c.dataset.count.split(' ');c.textContent=`${n.filter(x=>done[x]).length} of ${n.length}`}
}
for(const c of document.querySelectorAll('.done input')){const id=c.id.slice(2);c.checked=!!done[id];c.addEventListener('change',()=>{done[id]=c.checked;save();gates()})}
for(const b of document.querySelectorAll('.lock button'))b.addEventListener('click',()=>{open[b.parentElement.dataset.for]=true;save();gates()});
gates();

// Contents: open the list of the part being read
const side=[...document.querySelectorAll('.side [data-part]')],mark=()=>{let c=parts[0];for(const p of parts)if(p.getBoundingClientRect().top<200)c=p;side.forEach(l=>l.classList.toggle('on',l.dataset.part===c.id))};
addEventListener('scroll',mark,{passive:true});mark();
for(const t of document.querySelectorAll('.stack')){const h=[...t.rows[0].cells];for(const r of [...t.rows].slice(1))[...r.cells].forEach((c,i)=>{if(!h[i])return;const s=document.createElement('span');s.className='cl';s.setAttribute('aria-hidden','true');s.innerHTML=h[i].innerHTML;c.prepend(s)})}

const css=(n,c)=>{const s=document.createElement('i');s.style.color=`var(${n})`;(c||document.body).append(s);const v=getComputedStyle(s).color;s.remove();return v};
const LAB=[];const relabs=()=>LAB.forEach(f=>f());
new MutationObserver(relabs).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',relabs);
let spare=null;const rn=()=>{if(spare!==null){const s=spare;spare=null;return s}const u=Math.sqrt(-2*Math.log(1-Math.random())),v=2*Math.PI*Math.random();spare=u*Math.sin(v);return u*Math.cos(v)};
const cdf=z=>{const x=Math.abs(z)/Math.SQRT2,t=1/(1+.3275911*x),e=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return z<0?(1-e)/2:(1+e)/2},pdf=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const call=(S,K,r,s,T)=>{if(T<=0||s<=0)return{C:Math.max(S-K*Math.exp(-r*T),0),D:S>K?1:0,G:0};const d=(Math.log(S/K)+(r+s*s/2)*T)/(s*Math.sqrt(T)),e=d-s*Math.sqrt(T);return{C:S*cdf(d)-K*Math.exp(-r*T)*cdf(e),D:cdf(d),G:pdf(d)/(S*s*Math.sqrt(T)),V:S*pdf(d)*Math.sqrt(T),H:-S*pdf(d)*s/2/Math.sqrt(T)-r*K*Math.exp(-r*T)*cdf(e)}};
const lab=(id,f)=>{const c=$(id),k=c.getContext('2d'),go=()=>{const r=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(!W)return;c.width=Math.round(W*r);c.height=Math.round(H*r);k.setTransform(r,0,0,r,0,0);k.font='15px "Bricolage Grotesque",system-ui,sans-serif';f(k,W,H,{ink:css('--ink',c.parentElement),dim:css('--dim',c.parentElement),sup:css('--sup',c.parentElement),hot:css('--hot',c.parentElement),line:css('--line',c.parentElement)})};LAB.push(go);const o=new ResizeObserver(go);o.observe(c);return go};
const path=(k,p,c,w,a=1)=>{k.globalAlpha=a;k.strokeStyle=c;k.lineWidth=w;k.beginPath();p.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.stroke();k.globalAlpha=1};
const say=(k,s,x,y,c,al='left')=>{k.fillStyle=c;k.textAlign=al;k.fillText(s,x,y)};
const neg=s=>String(s).replace('-','−');

// Hero: the same random numbers for every slider position, so only the setting changes
if($('fut')){const M=60,Z=Array.from({length:26},()=>Array.from({length:M},rn)),q=$('fut');
const go=()=>{const s=$('fs').value/100,m=$('fm').value/100,W=q.clientWidth,H=q.clientHeight;if(!W)return;const X=i=>8+i/M*(W-16),top=220,Y=v=>H-8-Math.min(Math.max(v,0),top)/top*(H-16);let o=`<path d="M8 ${Y(100)}H${W-8}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 5"/>`,n=0;
for(const z of Z){let l=Math.log(100),p=[[X(0),Y(100)]];for(let i=0;i<M;i++){l+=(m-s*s/2)/M+s*Math.sqrt(1/M)*z[i];p.push([X(i+1),Y(Math.exp(l))])}const up=l>Math.log(100);n+=up;o+=`<polyline points="${p.map(a=>a[0].toFixed(1)+','+a[1].toFixed(1)).join(' ')}" fill="none" stroke="var(${up?'--hot':'--ink'})" stroke-width="${up?2.2:1.3}" opacity="${up?.85:.4}"/>`}
q.setAttribute('viewBox',`0 0 ${W} ${H}`);q.innerHTML=o+`<text x="12" y="${Y(100)-10}" font-size="15" font-weight="600" fill="var(--ink)">$100</text><text x="12" y="${H-14}" font-size="14" fill="var(--ink)" opacity=".7">today</text><text x="${W-12}" y="${H-14}" font-size="14" text-anchor="end" fill="var(--ink)" opacity=".7">one year later</text>`;
$('say').innerHTML=`σ = <b>${(100*s).toFixed(0)}%</b>, μ = <b>${neg((100*m).toFixed(0))}%</b> a year. In this sample, ${n} of 26 futures end above $100.<br>Fair price of the contract, at 5% interest: <b>$${call(100,100,.05,s,1).C.toFixed(2)}</b>.`};
$('fs').oninput=$('fm').oninput=go;const o=new ResizeObserver(go);o.observe(q)}

// Random walk
if($('rw')){let P=[],n;const mk=()=>{n=2**+$('rwn').value;P=[0,1,2].map(()=>{let w=0;const h=Math.sqrt(1/n),a=[0];for(let i=0;i<n;i++){w+=Math.random()<.5?h:-h;a.push(w)}return a});up()};
const go=lab('rw',(k,W,H,c)=>{const X=t=>10+t*(W-20),Y=v=>H/2-v/3*(H/2-8);path(k,[[X(0),Y(0)],[X(1),Y(0)]],c.dim,1);for(const m of[1,2])for(const s of[1,-1])path(k,Array.from({length:61},(_,i)=>[X((i/60)**2),Y(s*m*i/60)]),c.dim,1.5,.8);[c.hot,c.sup,c.ink].forEach((w,j)=>{const st=Math.max(1,Math.floor(n/4000));path(k,P[j].filter((_,i)=>i%st===0||i===n).map((v,i)=>[X(Math.min(1,i*st/n)),Y(v)]),w,j?1.5:2.2)})});
const up=()=>{$('rwo').textContent=n.toLocaleString('en-US');go();$('rwt').innerHTML=`<span>End point: <b>${neg(P[0][n].toFixed(2))}</b></span><span>Distance travelled: <b>${Math.sqrt(n).toFixed(1)}</b></span><span>Quadratic variation: <b>1.000</b></span>`};
$('rwb').onclick=mk;$('rwn').oninput=mk;mk()}

// Geometric Brownian motion, 30 years, monthly steps
if($('gbm')){const M=360,B=40;let Z;const nz=()=>Z=Array.from({length:B},()=>Array.from({length:M},rn));nz();
const go=lab('gbm',(k,W,H,c)=>{const s=$('gbs').value/100,m=$('gbmu').value/100,lo=-6.9,hi=6.9,X=t=>44+t/30*(W-54),Y=l=>H-26-(Math.max(lo,Math.min(hi,l))-lo)/(hi-lo)*(H-38);
for(const e of[-2,-1,0,1,2]){const l=e*Math.log(10)*1.0;path(k,[[44,Y(l)],[W-10,Y(l)]],c.line,1);say(k,{'-2':'0.01','-1':'0.1','0':'1','1':'10','2':'100'}[e],38,Y(l)+5,c.dim,'right')}
let loss=0;for(const z of Z){let l=0;const p=[[X(0),Y(0)]];for(let i=0;i<M;i++){l+=(m-s*s/2)/12+s*Math.sqrt(1/12)*z[i];if(i%3===2)p.push([X((i+1)/12),Y(l)])}loss+=l<0;path(k,p,c.sup,1,.4)}
path(k,[[X(0),Y(0)],[X(30),Y(30*m)]],c.hot,4);path(k,[[X(0),Y(0)],[X(30),Y(30*(m-s*s/2))]],c.ink,4);
say(k,'mean',X(24),Y(24*m)-10,c.hot,'center');if(s>.13)say(k,'median',X(19),Y(19*(m-s*s/2))+22,c.ink,'center');for(const y of[0,10,20,30])say(k,y+(y===30?' years':''),X(y),H-7,c.dim,y===30?'right':'center');
const f=v=>v>=100?v.toFixed(0):v>=1?v.toFixed(1):v.toFixed(3);$('gbt').innerHTML=`<span>After 30 years, per $1. Mean: <b>${f(Math.exp(30*m))}</b></span><span>Median: <b>${f(Math.exp(30*(m-s*s/2)))}</b></span><span>Chance of a loss: <b>${(100*cdf(-(m-s*s/2)*Math.sqrt(30)/s)).toFixed(0)}%</b></span>`});
const up=()=>{$('gbmo').textContent=neg($('gbmu').value)+'%';$('gbso').textContent=$('gbs').value+'%';go()};$('gbmu').oninput=$('gbs').oninput=up;$('gbb').onclick=()=>{nz();go()};up()}

// Hedging a sold call, priced and hedged at 20 percent
if($('hdg')){const NN=[1,2,4,12,26,52,126,252,504];let R=[];const C0=call(100,100,.05,.2,1).C;
const run=()=>{const n=NN[+$('hdn').value],m=$('hdm').value/100,s=$('hds').value/100,h=1/n,g=Math.exp(.05*h);R=[];for(let j=0;j<1000;j++){let S=100,x=C0,d=0;for(let i=0;i<n;i++){const e=call(S,100,.05,.2,1-i*h).D;x-=(e-d)*S;d=e;x*=g;S*=Math.exp((m-s*s/2)*h+s*Math.sqrt(h)*rn())}R.push(x+d*S-Math.max(S-100,0))}up()};
const go=lab('hdg',(k,W,H,c)=>{const lo=-20,hi=20,w=.5,h={};R.forEach(v=>{const b=Math.floor(Math.max(lo,Math.min(hi-.01,v))/w);h[b]=(h[b]||0)+1});const mx=Math.max(80,...Object.values(h)),X=v=>10+(v-lo)/(hi-lo)*(W-20),Y=v=>H-28-v/mx*(H-46);for(const b in h){k.fillStyle=b*w<0?c.hot:c.sup;k.fillRect(X(b*w)+.5,Y(h[b]),Math.max(1,(W-20)/80-1),H-28-Y(h[b]))}path(k,[[10,H-28],[W-10,H-28]],c.dim,1);path(k,[[X(0),H-28],[X(0),14]],c.ink,1.5);for(const v of[-20,-10,0,10,20])say(k,(v<0?'−$':'$')+Math.abs(v),X(v),H-8,c.ink,v===-20?'left':v===20?'right':'center');say(k,'loss',X(-14),24,c.hot,'center');say(k,'gain',X(14),24,c.sup,'center')});
const up=()=>{const a=R.reduce((s,v)=>s+v,0)/1000,d=Math.sqrt(R.reduce((s,v)=>s+(v-a)**2,0)/999),f=v=>(v<0?'−$':'$')+Math.abs(v).toFixed(2);$('hdno').textContent=NN[+$('hdn').value];$('hdmo').textContent=neg($('hdm').value)+'%';$('hdso').textContent=$('hds').value+'%';$('hdt').innerHTML=`<span>Average left over: <b>${f(a)}</b></span><span>Standard deviation: <b>${f(d)}</b></span>`;go()};
$('hdn').oninput=$('hdm').oninput=$('hds').oninput=run;$('hdb').onclick=run;run()}

// Price of a call
if($('prc')){const v=()=>({S:+$('pS').value,s:$('pv').value/100,T:$('pT').value/100,r:$('pr').value/100});
const go=lab('prc',(k,W,H,c)=>{const p=v(),X=s=>40+(s-40)/140*(W-52),Y=u=>H-28-u/90*(H-40);for(const u of[0,20,40,60,80]){path(k,[[40,Y(u)],[W-12,Y(u)]],c.line,1);say(k,'$'+u,34,Y(u)+5,c.dim,'right')}
path(k,[[X(40),Y(0)],[X(100),Y(0)],[X(180),Y(80)]],c.dim,5,.55);path(k,Array.from({length:141},(_,i)=>[X(40+i),Y(call(40+i,100,p.r,p.s,p.T).C)]),c.sup,3.5);const q=call(p.S,100,p.r,p.s,p.T);
path(k,[[X(p.S-22),Y(q.C-22*q.D)],[X(p.S+22),Y(q.C+22*q.D)]],c.ink,1.8);k.fillStyle=c.hot;k.beginPath();k.arc(X(p.S),Y(q.C),7,0,7);k.fill();for(const s of[60,100,140,180])say(k,s===100?'K = $100':'$'+s,X(s),H-8,c.ink,s===180?'right':'center')});
const up=()=>{const p=v(),q=call(p.S,100,p.r,p.s,p.T);$('pSo').textContent='$'+p.S;$('pvo').textContent=(100*p.s).toFixed(0)+'%';$('pTo').textContent=p.T.toFixed(2);$('pro').textContent=(100*p.r).toFixed(0)+'%';$('prt').innerHTML=`<span>Call: <b>$${q.C.toFixed(2)}</b></span><span>Put: <b>$${(q.C-p.S+100*Math.exp(-p.r*p.T)).toFixed(2)}</b></span><span>Δ = <b>${q.D.toFixed(3)}</b></span><span>Γ = <b>${q.G.toFixed(4)}</b></span>`;go()};for(const i of['pS','pv','pT','pr'])$(i).oninput=up;up()}

// The tree against its limit
if($('tre')){const S=100,K=100,r=.05,s=.2,T=1;let m=4;
const tree=()=>{const h=T/m,u=Math.exp(s*Math.sqrt(h)),d=1/u,R=Math.exp(r*h),q=(R-d)/(u-d);let p=Math.pow(1-q,m),o=[];for(let j=0;j<=m;j++){o.push([s*Math.sqrt(h)*(2*j-m),p]);p*=(m-j)/(j+1)*q/(1-q)}return o};
const go=lab('tre',(k,W,H,c)=>{const o=tree(),w=2*s*Math.sqrt(T/m),lo=-.85,hi=.95,X=v=>10+(v-lo)/(hi-lo)*(W-20),nd=v=>pdf((v-.03)/.2)/.2,top=2.4,Y=v=>H-28-Math.min(v,top)/top*(H-48);
for(const[x,p]of o){if(x+w/2<lo||x-w/2>hi)continue;const a=Math.max(X(x-w/2),10),b=Math.min(X(x+w/2),W-10);k.globalAlpha=x>1e-9?1:.35;k.fillStyle=x>1e-9?c.hot:c.sup;k.fillRect(a+.5,Y(p/w),Math.max(1,b-a-1),H-28-Y(p/w))}k.globalAlpha=1;
path(k,Array.from({length:181},(_,i)=>[X(lo+i/100),Y(nd(lo+i/100))]),c.ink,3);path(k,[[10,H-28],[W-10,H-28]],c.dim,1);
for(const v of[50,75,100,150,200])say(k,'$'+v,X(Math.log(v/100)),H-8,c.ink,'center')});
const up=()=>{m=+$('trem').value;$('treo').textContent=m;const o=tree();let C=0,P=0;for(const[x,p]of o){C+=p*Math.max(S*Math.exp(x)-K,0);if(x>1e-9)P+=p}C*=Math.exp(-r*T);$('tret').innerHTML=`<span>Tree: <b>$${C.toFixed(3)}</b></span><span>Formula: <b>$10.451</b></span><span>Chance of use: <b>${P.toFixed(3)}</b></span>`;go()};$('trem').oninput=up;up()}

// Riemann against Lebesgue: the same curve, cut two ways
if($('leb')){const F=x=>.5+.3*Math.sin(2*Math.PI*x)+.15*Math.sin(6*Math.PI*x+1);let n=6;
const go=lab('leb',(k,W,H,c)=>{const g=W<520?14:30,w=(W-20-g)/2,Y=v=>H-26-v*(H-46);
for(const s of[0,1]){const X=x=>10+s*(w+g)+x*w;
if(!s)for(let i=0;i<n;i++){const v=F((i+.5)/n);k.fillStyle=c.sup;k.globalAlpha=i%2?.3:.55;k.fillRect(X(i/n),Y(v),w/n,H-26-Y(v))}
else{const M=Math.max(200,Math.round(w));for(let i=0;i<M;i++){const b=Math.floor(F((i+.5)/M)*n),v=b/n;k.fillStyle=b%2?c.hot:c.sup;k.globalAlpha=b%4<2?.6:.32;k.fillRect(X(i/M),Y(v),w/M+.6,H-26-Y(v))}k.globalAlpha=.5;for(let j=1;j<=n;j++)path(k,[[X(0),Y(j/n)],[X(1),Y(j/n)]],c.line,1)}
k.globalAlpha=1;path(k,Array.from({length:161},(_,i)=>[X(i/160),Y(F(i/160))]),c.ink,2.5);path(k,[[X(0),H-26],[X(1),H-26]],c.dim,1);say(k,W<520?(s?'Lebesgue':'Riemann'):s?'Lebesgue: cut the values':'Riemann: cut the axis',X(.5),H-7,c.ink,'center')}});
const up=()=>{n=+$('lebn').value;$('lebo').textContent=n;let a=0,b=0;for(let i=0;i<n;i++)a+=F((i+.5)/n)/n;for(let i=0;i<20000;i++)b+=Math.floor(F((i+.5)/20000)*n)/n/20000;$('lebt').innerHTML=`<span>Riemann sum: <b>${a.toFixed(4)}</b></span><span>Lebesgue sum: <b>${b.toFixed(4)}</b></span><span>Integral: <b>0.5000</b></span>`;go()};$('lebn').oninput=up;up()}

// Search box
{const q=$('fq'),ol=$('fh'),esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));let t;
const go=()=>{const w=q.value.toLowerCase().split(/\s+/).filter(x=>x.length>1);ol.innerHTML='';if(!w.length)return;const R=[];
for(const e of IDX){const h=e[1].toLowerCase(),b=e[2].toLowerCase();let s=0;for(const x of w){const i=h.includes(x),j=b.includes(x);if(!i&&!j){s=0;break}s+=(i?10:0)+(j?1:0)}if(s)R.push([s,e])}
R.sort((a,b)=>b[0]-a[0]);ol.innerHTML=R.slice(0,40).map(([,e])=>{const k=e[2].toLowerCase().indexOf(w[0]),a=Math.max(0,k-60),hid=e[3]&&!(open[e[3][0]]||e[3][1].every(x=>done[x]));let s=esc((a?'… ':'')+e[2].slice(a,a+150));for(const v of w)s=s.replace(new RegExp(v.replace(/[^\w]/g,'\\$&'),'gi'),m=>'<mark>'+m+'</mark>');return`<li><a href="${e[0]}">${esc(e[1])}</a><small>${hid?'Part of a locked payoff':s}</small></li>`}).join('')||'<li>No match.</li>'};
const load=()=>{if(load.d)return;load.d=1;const s=document.createElement('script');s.src='search.js';s.onload=()=>{IDX=window.IDX;go()};document.head.append(s)};q.addEventListener('focus',load);q.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(go,120)});q.addEventListener('keydown',e=>{if(e.key==='Escape'){q.value='';ol.innerHTML=''}if(e.key==='Enter')ol.querySelector('a')?.click()});
ol.addEventListener('click',e=>{if(e.target.closest('a'))setTimeout(()=>{ol.innerHTML='';unfold();target()?.scrollIntoView()})});document.addEventListener('click',e=>{if(!e.target.closest('.find'))ol.innerHTML=''})}
// Solutions stay blurred until you click them
for(const v of document.querySelectorAll('.veil')){const o=()=>{v.classList.add('open');v.removeAttribute('role');v.removeAttribute('tabindex');v.removeAttribute('aria-label')};v.addEventListener('click',o);v.addEventListener('keydown',e=>{if(!v.classList.contains('open')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();o()}})}
// Folds: open the one a link points to; open or close many at once
const unfold=()=>{let e=target();if(e&&e.closest('.gated')?.hidden){location.hash=e.closest('.sub').id;return}while(e){if(e.tagName==='DETAILS')e.open=true;e=e.parentElement}};addEventListener('hashchange',()=>{unfold();target()?.scrollIntoView()});unfold();
for(const b of document.querySelectorAll('button.fold')){const all='all'in b.dataset,t0=b.textContent;b.onclick=()=>{const o=b.textContent===t0;for(const d of (all?document:b.closest('.part')).querySelectorAll('details.box'))d.open=o;b.textContent=o?t0.replace('Open','Close'):t0}}
}

{// Light and dark mode: follows the device until a choice is made, then remembers it
const R=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)'),bs=document.querySelectorAll('button.theme'),dark=()=>R.dataset.theme?R.dataset.theme==='dark':mq.matches,name=()=>bs.forEach(b=>b.textContent=dark()?'☀ Light mode':'☾ Dark mode');
bs.forEach(b=>b.addEventListener('click',()=>{const t=dark()?'light':'dark';R.dataset.theme=t;try{localStorage.setItem('bs-theme',t)}catch{}name()}));
mq.addEventListener('change',name);const nameMO=new MutationObserver(name);nameMO.observe(R,{attributes:true,attributeFilter:['data-theme']});name()}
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
