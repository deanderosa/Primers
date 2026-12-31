
{
const $=i=>document.getElementById(i);
// Search index: one file for all pages, loaded when the search box is used
let IDX=[];
// Typeset the math part by part so the page stays responsive, starting with the part in view
const parts=[...document.querySelectorAll('.part')],texed=new Set(),tex=p=>{if(!p||texed.has(p)||!window.renderMathInElement)return;texed.add(p);renderMathInElement(p,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})};
const target=()=>{try{return document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return null}};
tex(target()?.closest('.part')||parts[0]);
const rest=()=>{const p=parts.find(p=>!texed.has(p));if(p&&window.renderMathInElement){tex(p);setTimeout(rest)}};setTimeout(rest,30);

// Progress ticks unlock the payoff sections
let done={},open={};try{const s=JSON.parse(localStorage.getItem('fma-progress')||'{}');done=s.done||{};open=s.open||{}}catch{}
const save=()=>{try{localStorage.setItem('fma-progress',JSON.stringify({done,open}))}catch{}};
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

// Hero: m = 1 kg, flight time 1 s, g = 9.8. y = g t(1-t)/2 + a sin(pi t); S = -g^2/24 + pi^2 a^2/4
const g=9.8,S0=-g*g/24,act=a=>S0+Math.PI**2*a*a/4,y=(t,a)=>g*t*(1-t)/2+a*Math.sin(Math.PI*t);
const line=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n).map(v=>v.toFixed(1)).join()).join(' ');
function hero(){
  const a=+$('amp').value,p=$('path'),q=$('act'),W=p.clientWidth,H=p.clientHeight,w=q.clientWidth,h=q.clientHeight;
  if(!W||!w)return;
  const X=t=>14+t*(W-28),Y=v=>H-34-(v+.05)/2.25*(H-50);
  p.setAttribute('viewBox',`0 0 ${W} ${H}`);
  p.innerHTML=`<path d="M8 ${Y(0)}H${W-6}" stroke="var(--ink)" opacity=".5"/><polyline points="${line(60,t=>[X(t),Y(y(t,0))])}" fill="none" stroke="var(--sup)" stroke-width="4"/><polyline points="${line(60,t=>[X(t),Y(y(t,a))])}" fill="none" stroke="var(--hot)" stroke-width="4" stroke-dasharray="9 6"/><circle cx="${X(0)}" cy="${Y(0)}" r="7" fill="var(--ink)"/><circle cx="${X(1)}" cy="${Y(0)}" r="7" fill="var(--ink)"/><g font-size="15" fill="var(--ink)"><text x="8" y="${H-8}">throw, t = 0</text><text x="${W-6}" y="${H-8}" text-anchor="end">catch, t = 1 s</text></g><g font-size="15" font-weight="600" text-anchor="middle"><text x="${X(.5)}" y="${Y(y(.5,0))+(a>=0?24:-13)}" fill="var(--sup)">real path</text>${Math.abs(a)>.12?`<text x="${X(.5)}" y="${Y(y(.5,a))+(a>=0?-12:26)}" fill="var(--hot)">comparison path</text>`:''}</g>`;
  const x=v=>w/2+v*(w/2-14)/.95,z=s=>h-46-(s-S0)/2.1*(h-70);
  q.setAttribute('viewBox',`0 0 ${w} ${h}`);
  q.innerHTML=`<path d="M8 ${h-30}H${w-6}" stroke="var(--ink)" opacity=".5"/><polyline points="${line(60,t=>[x(t*1.8-.9),z(act(t*1.8-.9))])}" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M${x(a)} ${z(act(a))}V${h-30}" stroke="var(--hot)" stroke-dasharray="3 4"/><circle cx="${x(a)}" cy="${z(act(a))}" r="9" fill="var(--hot)"/><g font-size="15" fill="var(--ink)" text-anchor="middle"><text x="${w/2}" y="${h-8}">ε = 0</text><text x="${w/2}" y="22">action S</text></g>`;
  $('say').innerHTML=`ε = <b>${a.toFixed(2).replace('-','−')} m</b>, action <b>${act(a).toFixed(3).replace('-','−')} J·s</b>. ${Math.abs(a)<.005?'This is the real path.':`That is ${(act(a)-S0).toFixed(3)} above the real path.`}`;
}
if($('path')){$('amp').addEventListener('input',hero);new ResizeObserver(hero).observe($('path'))}

// Phase-space lab: H = p^2/2 - cos(theta), RK4 on 900 boundary points
if($('pc')){const c=$('pc'),k=c.getContext('2d'),N=900;let P,time,run=!matchMedia('(prefers-reduced-motion:reduce)').matches,seen=false;
const start=()=>{time=0;P=Array.from({length:N},(_,i)=>[1.2+.45*Math.cos(2*Math.PI*i/N),.45*Math.sin(2*Math.PI*i/N)])};
const area=()=>Math.abs(P.reduce((s,b,i)=>{const a=P[(i+N-1)%N];return s+a[0]*b[1]-b[0]*a[1]},0))/2;
function step(d,G){for(const s of P){const[q,p]=s,f=(q,p)=>-Math.sin(q)-G*p,a=f(q,p),q2=q+d/2*p,p2=p+d/2*a,b=f(q2,p2),q3=q+d/2*p2,p3=p+d/2*b,e=f(q3,p3),q4=q+d*p3,p4=p+d*e;s[0]=q+d/6*(p+2*p2+2*p3+p4);s[1]=p+d/6*(a+2*b+2*e+f(q4,p4))}time+=d}
function draw(){
  const r=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(!W)return;
  if(c.width!==Math.round(W*r)||c.height!==Math.round(H*r)){c.width=Math.round(W*r);c.height=Math.round(H*r)}
  const col=n=>{const s=document.createElement('i');s.style.color=`var(${n})`;c.after(s);const v=getComputedStyle(s).color;s.remove();return v},ink=col('--ink'),sup=col('--sup'),hot=col('--hot');
  const X=q=>W/2+q/4*(W/2),Y=p=>H/2-p/2.9*(H/2);
  k.setTransform(r,0,0,r,0,0);k.clearRect(0,0,W,H);
  k.strokeStyle=ink;k.globalAlpha=.4;k.lineWidth=1;k.beginPath();k.moveTo(0,Y(0));k.lineTo(W,Y(0));k.moveTo(X(0),0);k.lineTo(X(0),H);k.stroke();
  for(const E of[-.85,-.5,0,.5,1,1.6,2.4]){k.strokeStyle=E===1?sup:ink;k.globalAlpha=E===1?1:.3;k.lineWidth=E===1?2.5:1;for(const s of[1,-1]){k.beginPath();const m=E<1?Math.acos(-E):4;for(let i=0;i<=200;i++){const u=i/100-1,q=m*(E<1?Math.sin(u*Math.PI/2):u),p=s*Math.sqrt(Math.max(2*(E+Math.cos(q)),0));i?k.lineTo(X(q),Y(p)):k.moveTo(X(q),Y(p))}k.stroke()}}
  k.beginPath();P.forEach((s,i)=>i?k.lineTo(X(s[0]),Y(s[1])):k.moveTo(X(s[0]),Y(s[1])));k.closePath();k.fillStyle=hot;k.globalAlpha=.75;k.fill();k.globalAlpha=1;k.strokeStyle=hot;k.lineWidth=1.5;k.stroke();
  k.fillStyle=ink;k.font='15px "Instrument Sans",sans-serif';k.textAlign='right';k.fillText('angle θ →',W-10,H-10);k.textAlign='left';k.fillText('↑ momentum p',X(0)+8,18);
  k.textAlign='center';if(W>480){k.fillText('goes over the top',X(-2.5),Y(2.25));k.fillStyle=sup;k.fillText('separatrix',X(2.55),Y(1.15))}
  $('rt').textContent=time.toFixed(1);$('ra').textContent=area().toFixed(3);
}
function tick(){if(run&&seen&&time<30){step(.015,+$('gam').value);draw();if(time>=30){run=false;label()}}requestAnimationFrame(tick)}
const label=()=>$('play').textContent=run?'Pause':time?'Play':'Play';
$('play').onclick=()=>{if(time>=30)start();run=!run;label();draw()};$('reset').onclick=()=>{start();draw()};
$('gam').addEventListener('input',e=>{$('go').textContent=(+e.target.value).toFixed(2);start();draw()});
start();label();const labRO=new ResizeObserver(draw);labRO.observe(c);const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting});io.observe(c);
const themeMO=new MutationObserver(draw);themeMO.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});tick()}

// Standard map: click to start an orbit
if($('smap')){const c=$('smap'),k=c.getContext('2d'),T=2*Math.PI;let seeds=[],K=.9;
const base=()=>[.3,1,1.7,2.3,2.8,-.5,-1.2,-1.9,-2.5,-3].map((p,i)=>[i%2?Math.PI:.4+i*.37,p]).concat([[Math.PI+.4,0],[Math.PI+1,0],[Math.PI+1.7,0],[.01,0]]);
const col=n=>getComputedStyle(document.documentElement).getPropertyValue(n)&&(()=>{const s=document.createElement('i');s.style.color=`var(${n})`;c.after(s);const v=getComputedStyle(s).color;s.remove();return v})();
const orbit=([q,p],w)=>{const W=c.clientWidth,H=c.clientHeight;k.fillStyle=w;for(let i=0;i<3000;i++){p+=K*Math.sin(q);q=((q+p)%T+T)%T;p=((p+Math.PI)%T+T)%T-Math.PI;k.fillRect(q/T*W,H/2-p/T*H,1.3,1.3)}};
const draw=()=>{const r=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(!W)return;c.width=Math.round(W*r);c.height=Math.round(H*r);k.setTransform(r,0,0,r,0,0);const w=[col('--hot'),col('--sup'),col('--ink')];seeds.forEach((s,i)=>orbit(s,w[i%3]))};
seeds=base();c.style.cursor='crosshair';
c.addEventListener('click',e=>{const b=c.getBoundingClientRect();seeds.push([(e.clientX-b.left)/b.width*T,(.5-(e.clientY-b.top)/b.height)*T]);draw()});
$('smk').addEventListener('input',e=>{K=+e.target.value;$('smo').textContent=K.toFixed(2);draw()});$('smr').onclick=()=>{seeds=base();draw()};
new ResizeObserver(draw).observe(c);new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})}

// Two double pendulums, RK4, l = 1 m, g = 9.8, both rods released at 2 rad
if($('dp')){const c=$('dp'),k=c.getContext('2d');let A,B,t,log,run=false,seen=false,last=0;const E=()=>10**+$('dpe').value,sup=n=>'⁻'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[-n];
const f=([a,b,u,v])=>{const d=a-b,C=Math.cos(d),s=Math.sin(d),r=-v*v*s-19.6*Math.sin(a),q=u*u*s-9.8*Math.sin(b),D=2-C*C;return[u,v,(r-C*q)/D,(2*q-C*r)/D]};
const rk=(y,h)=>{const ad=(p,m)=>y.map((x,i)=>x+m*p[i]),a=f(y),b=f(ad(a,h/2)),d=f(ad(b,h/2)),e=f(ad(d,h));return y.map((x,i)=>x+h/6*(a[i]+2*b[i]+2*d[i]+e[i]))};
const diff=()=>Math.max(Math.abs(A[0]-B[0]),Math.abs(A[1]-B[1]));
const init=()=>{t=0;A=[2,2,0,0];B=[2+E(),2,0,0];log=[[0,E()]]};
const draw=()=>{const r=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(!W)return;c.width=Math.round(W*r);c.height=Math.round(H*r);k.setTransform(r,0,0,r,0,0);
const col=n=>{const s=document.createElement('i');s.style.color=`var(${n})`;c.after(s);const v=getComputedStyle(s).color;s.remove();return v},ink=col('--ink'),su=col('--sup'),hot=col('--hot'),L=W*.42,R=Math.min(L,H)/4.5,ox=L/2,oy=H/2;
for(const[y,w,z]of[[A,su,6],[B,hot,3]]){const x1=ox+R*Math.sin(y[0]),y1=oy+R*Math.cos(y[0]),x2=x1+R*Math.sin(y[1]),y2=y1+R*Math.cos(y[1]);k.strokeStyle=k.fillStyle=w;k.lineWidth=z;k.beginPath();k.moveTo(ox,oy);k.lineTo(x1,y1);k.lineTo(x2,y2);k.stroke();for(const[p,q]of[[x1,y1],[x2,y2]]){k.beginPath();k.arc(p,q,z+4,0,7);k.fill()}}
k.fillStyle=ink;k.fillRect(ox-14,oy-3,28,6);const x0=L+44,x1=W-12,yb=H-34,yt=16,X=s=>x0+s/30*(x1-x0),Y=d=>yb-(Math.log10(Math.max(d,1e-10))+10)/11.5*(yb-yt);k.lineWidth=1;k.font='14px "Instrument Sans",sans-serif';k.fillStyle=k.strokeStyle=ink;k.textAlign='right';
for(const e of[-9,-6,-3,0]){k.globalAlpha=.25;k.beginPath();k.moveTo(x0,Y(10**e));k.lineTo(x1,Y(10**e));k.stroke();k.globalAlpha=1;k.fillText(e?'10'+sup(e):'1',x0-6,Y(10**e)+5)}
k.textAlign='center';for(const s of[0,10,20,30])k.fillText(s+(s==30?' s':''),Math.min(X(s),x1-8),H-12);
k.strokeStyle=hot;k.lineWidth=2.5;k.beginPath();log.forEach(([s,d],i)=>i?k.lineTo(X(s),Y(d)):k.moveTo(X(s),Y(d)));k.stroke();
$('dpt').textContent=t.toFixed(1)+' s';$('dpd').textContent=diff().toExponential(1)+' rad'};
const lab=()=>$('dpp').textContent=run?'Pause':'Start';
const tick=n=>{if(run&&seen){let m=Math.min((n-last)/1000,.05);while(m>0&&t<30){A=rk(A,.002);B=rk(B,.002);t+=.002;m-=.002}log.push([t,diff()]);draw();if(t>=30){run=false;lab()}}last=n;requestAnimationFrame(tick)};
$('dpp').onclick=()=>{if(t>=30)init();run=!run;lab();draw()};$('dpr').onclick=()=>{init();draw()};
$('dpe').addEventListener('input',e=>{$('dpo').textContent='10'+sup(+e.target.value)+' rad';init();draw()});
init();lab();new ResizeObserver(draw).observe(c);new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(c);new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});requestAnimationFrame(tick)}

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
bs.forEach(b=>b.addEventListener('click',()=>{const t=dark()?'light':'dark';R.dataset.theme=t;try{localStorage.setItem('fma-theme',t)}catch{}name()}));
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
