(function(){
'use strict';
var KEY='sfgu-done',N={"00-linalg": 8, "40-calc": 9, "01-prob": 11, "02-est": 11, "03-normal": 4, "04-tests": 6, "05-ttests": 7, "06-anova": 5, "07-mice": 7, "08-mw": 7, "09-bh": 5, "10-cp": 3, "11-tab2": 5, "12-diag": 4, "13-corr": 6, "14-reg": 5, "15-regp": 6, "16-glm": 4, "17-surv": 3, "18-cox": 4, "19-trials": 5, "20-meta": 4, "21-meas": 5, "22-multi": 4, "23-causal": 4, "24-ts": 4, "25-gmm": 6, "26-bayes": 9, "27-tails": 3, "28-tailstat": 4, "29-taildec": 3, "33-scores": 3, "34-ability": 4};
var done={};try{done=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}}
var $=function(i){return document.getElementById(i)};
// Progress: one tick per subsection, counted on the contents page
var hs=[].slice.call(document.querySelectorAll('h3[id^="s"]'));
hs.forEach(function(h){
  if(!/^s\d+-\d+$/.test(h.id))return;
  var e=h.nextElementSibling,last=h;while(e&&e.tagName!=='H3'&&e.tagName!=='H2'&&!e.matches('nav,script')){last=e;e=e.nextElementSibling}
  var l=document.createElement('label'),i=document.createElement('input');l.className='donebox';i.type='checkbox';i.checked=!!done[h.id];
  i.onchange=function(){if(i.checked)done[h.id]=1;else delete done[h.id];save();marks()};
  l.appendChild(i);l.appendChild(document.createTextNode('Worked on paper'));last.after(l);
});
function marks(){
  document.querySelectorAll('nav.subs a[href^="#s"]').forEach(function(a){var id=a.getAttribute('href').slice(1),s=a.parentElement.querySelector('.prog');if(!s){s=document.createElement('span');s.className='prog';a.parentElement.appendChild(s)}s.textContent=done[id]?' \u2713 done':''});
  var tot=0,got=0;
  Object.keys(N).forEach(function(f){var c=parseInt(f,10),k=Object.keys(done).filter(function(x){return x.split('-')[0]==='s'+c}).length;tot+=N[f];got+=Math.min(k,N[f]);
    var a=document.querySelector('.stages a[href="'+f+'.html"]');if(!a)return;var s=a.parentElement.querySelector('.prog');if(!s){s=document.createElement('span');s.className='prog';a.append(s)}s.textContent=k?' '+k+' of '+N[f]+' done ':''});
  document.querySelectorAll('[data-files]').forEach(function(e){var a=0,b=0;e.dataset.files.split(' ').forEach(function(f){if(!N[f])return;b+=N[f];a+=Math.min(N[f],Object.keys(done).filter(function(x){return x.split('-')[0]==='s'+parseInt(f,10)}).length)});e.textContent=a+' of '+b+' sections done'});
  if($('total'))$('total').textContent=got+' of '+tot;
}
marks();
// Open or close every fold on the page
var lv=document.querySelector('h2 ~ p.meta');
if(lv&&document.querySelectorAll('details').length>3){var b=document.createElement('button');b.className='x';b.type='button';b.textContent='Open every fold on this page';b.onclick=function(){var o=/^Open/.test(b.textContent);document.querySelectorAll('details').forEach(function(d){d.open=o});b.textContent=(o?'Close':'Open')+' every fold on this page'};lv.after(b)}
// The frame shared with the other primers: a colored header, and the contents at the side
(function(){
  if(document.querySelector('.hero'))return;
  var h1=document.querySelector('body > h1'),h2=document.querySelector('body > h2');
  function el(t,c){var e=document.createElement(t);e.className=c;return e}
  if(h1){var H=el('header','hero'),two=el('div','two'),L=el('div',''),R=el('div','');h1.before(H);H.append(h1,two);two.append(L,R);
    var s=document.querySelector('body > .subtitle'),f=document.querySelector('body > .facts'),g=document.querySelector('body > .lgd');if(s)L.append(s);if(f)R.append(f);if(g)R.append(g);return}
  if(!h2)return;
  var B=el('header','ph'),n=h2.nextElementSibling,x;h2.before(B);B.append(h2);
  while(n&&n.matches('.subtitle,.meta,button.x')){x=n.nextElementSibling;B.append(n);n=x}
  var S=el('nav','side'),h='<a class="top" href="../../index.html">All primers</a><a class="top" href="index.html">Statistics primer</a>',subs=document.querySelectorAll('nav.subs a'),pg=document.querySelector('nav.pager');S.setAttribute('aria-label','Contents');
  h+='<ol>';if(subs.length)subs.forEach(function(a){h+='<li><a href="'+a.getAttribute('href')+'">'+a.innerHTML+'</a></li>'});else document.querySelectorAll('h3[id]').forEach(function(q){h+='<li><a href="#'+q.id+'">'+q.textContent.replace(/\s*#$/,'')+'</a></li>'});h+='</ol>';
  if(pg)pg.querySelectorAll('a:not(.up)').forEach(function(a){h+='<a class="top" href="'+a.getAttribute('href')+'">'+a.innerHTML+'</a>'});
  S.innerHTML=h;document.body.prepend(S);document.body.classList.add('has-side');
  var ls=[].slice.call(S.querySelectorAll('ol a[href^="#"]'));function now(){var c=null;ls.forEach(function(a){var t=$(a.getAttribute('href').slice(1));if(t&&t.getBoundingClientRect().top<200)c=a});ls.forEach(function(a){a.classList.toggle('now',a===c)})}
  addEventListener('scroll',now,{passive:true});now();if(location.hash){var t=$(location.hash.slice(1));if(t)t.scrollIntoView()}
})();
// A link to a folded card opens it
function unfold(){var e=null;try{e=$(decodeURIComponent(location.hash.slice(1)))}catch(x){}var t=e;while(e){if(e.tagName==='DETAILS')e.open=true;e=e.parentElement}if(t&&t.tagName==='DETAILS')t.scrollIntoView()}
addEventListener('hashchange',unfold);unfold();

document.querySelectorAll('.pairs table').forEach(function(t){var h=[].map.call(t.rows[0].cells,function(c){return c.textContent});[].slice.call(t.rows,1).forEach(function(r){if(r.cells.length===h.length)[].forEach.call(r.cells,function(c,i){c.setAttribute('data-l',h[i])})})});
// Long inline formulas scroll inside their own box on a narrow screen
function fit(){document.querySelectorAll('mjx-container:not([display])').forEach(function(m){m.classList.remove('fit');var p=m.parentElement;if(m.getBoundingClientRect().width>p.clientWidth&&p.clientWidth)m.classList.add('fit')})}
function fits(n){if(window.MathJax&&MathJax.startup&&MathJax.startup.promise)MathJax.startup.promise.then(fit);else if(n)setTimeout(function(){fits(n-1)},300)}
fits(40);document.addEventListener('toggle',function(){if(innerWidth<700)fit()},true);
var dep=document.querySelector('figure.dep');if(dep&&dep.scrollWidth>dep.clientWidth)dep.scrollLeft=dep.scrollWidth*.585-dep.clientWidth/2;
// ---------- interactive figures ----------
function col(){return document.documentElement.getAttribute('data-theme')==='dark'?{ink:'#e3ebe6',dim:'#8fa097',a:'#93cfaa',b:'#ffab7a',f:'rgba(147,207,170,.32)',g:'rgba(255,171,122,.32)'}:{ink:'#1f2a26',dim:'#7d8f85',a:'#2f5e43',b:'#c2410c',f:'rgba(47,94,67,.25)',g:'rgba(194,65,12,.25)'}}
function lab(id,draw){var c=$(id);if(!c)return null;function go(){var r=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(!W)return;c.width=Math.round(W*r);c.height=Math.round(H*r);var k=c.getContext('2d');k.setTransform(r,0,0,r,0,0);k.font='14px "Source Serif 4",Georgia,serif';draw(k,W,H,col())}
  new ResizeObserver(go).observe(c);new MutationObserver(go).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});return go}
var spare=null;function rn(){if(spare!==null){var s=spare;spare=null;return s}var u=Math.sqrt(-2*Math.log(1-Math.random())),v=2*Math.PI*Math.random();spare=u*Math.sin(v);return u*Math.cos(v)}
function phi(z){return Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)}
function Phi(z){var t=1/(1+.3275911*Math.abs(z)/Math.SQRT2),x=Math.abs(z)/Math.SQRT2,e=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return z<0?(1-e)/2:(1+e)/2}
function line(k,p,c,w){k.strokeStyle=c;k.lineWidth=w||2;k.beginPath();p.forEach(function(q,i){i?k.lineTo(q[0],q[1]):k.moveTo(q[0],q[1])});k.stroke()}
function txt(k,s,x,y,c,al){k.fillStyle=c;k.textAlign=al||'left';k.fillText(s,x,y)}

// 0. The cover: how surprising is a share of heads, for a fair coin?
if($('luck')){
  var cn,ch,cp,cm;
  var calc=function(){cn=+$('luck-n').value;ch=Math.round(cn*$('luck-s').value/100);cp=[];var l=-cn*Math.LN2;for(var i=0;i<=cn;i++){cp.push(Math.exp(l));l+=Math.log((cn-i)/(i+1))}cm=Math.abs(ch-cn/2)};
  var far=function(i){return Math.abs(i-cn/2)>=cm-1e-9};
  var go0=lab('luck',function(k,W,H,c){var r=Math.max(cm+2,2.25*Math.sqrt(cn)),a=Math.max(0,Math.floor(cn/2-r)),b=Math.min(cn,Math.ceil(cn/2+r)),w=W/(b-a+1),top=cp[Math.round(cn/2)],Y=function(p){return H-28-p/top*(H-70)},X=function(i){return (i-a+.5)*w};
    for(var i=a;i<=b;i++){k.fillStyle=far(i)?c.b:c.a;k.fillRect(X(i)-w/2+(w>4?1:0),Y(cp[i]),Math.max(1,w-(w>4?2:0)),H-28-Y(cp[i]))}
    line(k,[[0,H-28],[W,H-28]],c.ink,1);var st=[1,2,5,10,20,50].filter(function(s){return s*w>=44})[0]||100;for(var j=Math.ceil(a/st)*st;j<=b;j+=st)if(X(j)>12&&X(j)<W-12)txt(k,j,X(j),H-9,c.ink,'center');
    line(k,[[X(ch),8],[X(ch),H-28]],c.ink,1.5);var rt=X(ch)>W-170;txt(k,'your result: '+ch+' heads',X(ch)+(rt?-8:8),20,c.ink,rt?'right':'left')});
  var up0=function(){calc();go0();var p=0;cp.forEach(function(v,i){if(far(i))p+=v});p=Math.min(1,p);
    $('luck-o').innerHTML='<b>'+ch+' heads in '+cn+' flips.</b> A fair coin lands at least this far from half in '+(p<.0001?'fewer than 0.01%':(100*p).toFixed(p<.01?2:1)+'%')+' of all runs. '+(p<.001?'Luck is a very poor explanation.':p<.05?'That would be unusual luck.':'Luck alone can easily do this.')};
  $('luck-n').oninput=$('luck-s').oninput=up0;calc();up0();
}

// 1. Central limit theorem
if($('clt')){
  var D={coin:[function(){return Math.random()<.5?1:0},.5,.5],exp:[function(){return -Math.log(1-Math.random())},1,1],rare:[function(){return Math.random()<.05?1:0},.05,Math.sqrt(.0475)],uni:[function(){return Math.random()},.5,Math.sqrt(1/12)]},Z=[];
  var sim=function(){var d=D[$('clt-d').value],n=+$('clt-n').value;Z=[];for(var i=0;i<6000;i++){var s=0;for(var j=0;j<n;j++)s+=d[0]();Z.push((s/n-d[1])/(d[2]/Math.sqrt(n)))}};
  var go1=lab('clt',function(k,W,H,c){var lat=$('clt-d').value,n=+$('clt-n').value,X=function(z){return W/2+z*W/9},w=.25;
    if(lat==='coin')w=Math.max(.25,2/Math.sqrt(n));if(lat==='rare')w=Math.max(.25,1/Math.sqrt(.0475*n));
    var off=lat==='rare'?-.05*n/Math.sqrt(.0475*n)-w/2:(lat==='coin'?-Math.sqrt(n)-w/2:0),h={};Z.forEach(function(z){var b=Math.floor((z-off)/w+1e-9);h[b]=(h[b]||0)+1});
    var top=.5;Object.keys(h).forEach(function(b){top=Math.max(top,h[b]/Z.length/w)});top=Math.min(top,1.1);var Y=function(v){return H-26-v/top*(H-48)};
    k.fillStyle=c.f;Object.keys(h).forEach(function(b){var v=Math.min(h[b]/Z.length/w,top);k.fillRect(X(off+b*w),Y(v),Math.max(1,w*W/9-1),H-26-Y(v))});
    var p=[];for(var z=-4.4;z<=4.4;z+=.05)p.push([X(z),Y(phi(z))]);line(k,p,c.b,3);line(k,[[0,H-26],[W,H-26]],c.dim,1);
    [-4,-2,0,2,4].forEach(function(z){txt(k,z,X(z),H-8,c.ink,'center')});txt(k,'standardized mean of n values',10,18,c.a);txt(k,'N(0,1)',W-10,18,c.b,'right')});
  var up1=function(){$('clt-o').textContent=$('clt-n').value;sim();go1();var t=Z.filter(function(z){return Math.abs(z)>1.96}).length/Z.length;$('clt-s').textContent='Share of the means beyond \u00b11.96: '+(100*t).toFixed(1)+'%. The normal curve says 5.0%.'};
  $('clt-n').oninput=up1;$('clt-d').onchange=up1;up1();
}
// 2. Confidence intervals
if($('ci')){
  var TQ=[12.7062,4.3027,3.1824,2.7764,2.5706,2.4469,2.3646,2.306,2.2622,2.2281,2.201,2.1788,2.1604,2.1448,2.1314,2.1199,2.1098,2.1009,2.093,2.086,2.0796,2.0739,2.0687,2.0639,2.0595,2.0555,2.0518,2.0484,2.0452,2.0423,2.0395,2.0369,2.0345,2.0322,2.0301,2.0281,2.0262,2.0244,2.0227,2.0211,2.0195,2.0181,2.0167,2.0154,2.0141,2.0129,2.0117,2.0106,2.0096],C=[],hit=0,all=0;
  var one=function(n,q){var s=0,s2=0;for(var j=0;j<n;j++){var x=rn();s+=x;s2+=x*x}var m=s/n,sd=Math.sqrt((s2-n*m*m)/(n-1)),h=q*sd/Math.sqrt(n);return [m-h,m+h]};
  var draw2=function(){var n=+$('ci-n').value,q=$('ci-m').value==='t'?TQ[n-2]:1.96;C=[];for(var i=0;i<50;i++)C.push(one(n,q));for(i=0;i<2000;i++){var r=i<50?C[i]:one(n,q);all++;if(r[0]<=0&&r[1]>=0)hit++}go2();$('ci-s').textContent='Intervals so far: '+all+'. Share that contain the true mean: '+(100*hit/all).toFixed(1)+'%.'};
  var go2=lab('ci',function(k,W,H,c){var n=+$('ci-n').value,R=Math.max(.45,4.2/Math.sqrt(n)),X=function(v){return W/2+v/R*(W/2-10)};line(k,[[X(0),6],[X(0),H-24]],c.dim,1.5);
    C.forEach(function(r,i){var y=10+i*(H-40)/50,ok=r[0]<=0&&r[1]>=0;line(k,[[Math.max(4,X(r[0])),y],[Math.min(W-4,X(r[1])),y]],ok?c.a:c.b,ok?1.6:3.4)});txt(k,'true mean',X(0),H-6,c.ink,'center');txt(k,'thick: misses it',W-8,H-6,c.b,'right')});
  var reset2=function(){hit=all=0;$('ci-o').textContent=$('ci-n').value;draw2()};$('ci-n').oninput=reset2;$('ci-m').onchange=reset2;$('ci-b').onclick=draw2;reset2();
}
// 3. Power
if($('pow')){
  var go3=lab('pow',function(k,W,H,c){var L=+$('pow-d').value*Math.sqrt(+$('pow-n').value),hi=Math.max(5.5,L+3.5),X=function(z){return 8+(z+3.6)/(hi+3.6)*(W-16)},Y=function(v){return H-26-v/.44*(H-60)},t=1.96,z,p;
    k.fillStyle=c.g;k.beginPath();k.moveTo(X(t),Y(0));for(z=t;z<=hi;z+=.03)k.lineTo(X(z),Y(phi(z-L)));k.lineTo(X(hi),Y(0));k.fill();
    k.fillStyle=c.f;[[t,3.6],[-3.6,-t]].forEach(function(r){k.beginPath();k.moveTo(X(r[0]),Y(0));for(z=r[0];z<=r[1]+1e-9;z+=.03)k.lineTo(X(z),Y(phi(z)));k.lineTo(X(r[1]),Y(0));k.fill()});
    p=[];for(z=-3.6;z<=hi;z+=.04)p.push([X(z),Y(phi(z))]);line(k,p,c.a,2.5);p=[];for(z=-3.6;z<=hi;z+=.04)p.push([X(z),Y(phi(z-L))]);line(k,p,c.b,2.5);
    k.setLineDash([5,4]);line(k,[[X(t),Y(0)],[X(t),34]],c.ink,1.5);k.setLineDash([]);line(k,[[0,Y(0)],[W,Y(0)]],c.dim,1);
    txt(k,'no effect',X(0)-6,18,c.a,'center');txt(k,'true effect',Math.max(X(0)+70,Math.min(W-40,X(L))),L<1.6?36:18,c.b,'center');txt(k,'reject beyond 1.96',X(t)+5,H-8,c.ink)});
  var up3=function(){var d=+$('pow-d').value,n=+$('pow-n').value,L=d*Math.sqrt(n),w=Phi(L-1.96)+Phi(-L-1.96);$('pow-do').textContent=d.toFixed(2);$('pow-no').textContent=n;go3();$('pow-s').textContent='\u03bb = d\u221an = '+L.toFixed(2)+'. Power = '+w.toFixed(3)+(d===0?': with no effect, this is the false alarm rate.':'.')};
  $('pow-d').oninput=$('pow-n').oninput=up3;up3();
}
// 4. Benjamini-Hochberg
if($('bhc')){
  var M=20,P=[];
  var draw=function(t){var a=[];for(var i=0;i<M;i++){var z=rn()+(i<t?3:0);a.push([2*(1-Phi(Math.abs(z))),i<t])}return a.sort(function(x,y){return x[0]-y[0]})};
  var cut=function(a,al){var K=0;for(var i=0;i<M;i++)if(a[i][0]<=(i+1)/M*al)K=i+1;return K};
  var go4=lab('bhc',function(k,W,H,c){var al=+$('bh-a').value,K=cut(P,al),top=Math.max(.32,al*1.15),X=function(i){return 34+(i-.5)*(W-46)/M},Y=function(p){return H-28-Math.min(p,top)/top*(H-54)};
    line(k,[[34,Y(0)],[W,Y(0)]],c.dim,1);line(k,[[X(.5),Y(0)],[X(M),Y(al)]],c.ink,2);
    P.forEach(function(q,i){var y=Y(q[0]),r=i<K;k.beginPath();if(q[1])k.arc(X(i+1),y,6,0,7);else k.rect(X(i+1)-5,y-5,10,10);k.fillStyle=q[1]?c.a:c.b;k.strokeStyle=k.fillStyle;k.lineWidth=2;r?k.fill():k.stroke()});
    txt(k,'rank of the p-value',W/2,H-8,c.ink,'center');txt(k,'line: rank \u00d7 \u03b1 / 20',W-8,Math.min(Y(al)+38,Y(0)-8),c.ink,'right');txt(k,'0',26,Y(0)+4,c.ink,'right');txt(k,'\u25cf real effect',40,18,c.a);txt(k,'\u25a0 no effect',40,36,c.b)});
  var say4=function(){var t=+$('bh-t').value,al=+$('bh-a').value,K=cut(P,al),f=P.slice(0,K).filter(function(q){return !q[1]}).length,s=0;for(var i=0;i<3000;i++){var a=draw(t),m=cut(a,al),g=0;for(var j=0;j<m;j++)if(!a[j][1])g++;s+=m?g/m:0}
    $('bh-to').textContent=t;$('bh-ao').textContent=al.toFixed(2);go4();$('bh-s').textContent='Discoveries (filled): '+K+', of which false: '+f+'. Average false share over 3000 repeats: '+(s/3000).toFixed(3)+'. The limit is \u03b1 = '+al.toFixed(2)+'.'};
  var new4=function(){P=draw(+$('bh-t').value);say4()};$('bh-t').oninput=new4;$('bh-b').onclick=new4;$('bh-a').oninput=say4;new4();
}
// 5. Running mean under fat tails
if($('fat')){
  var A=[],B=[];
  var new5=function(){var al=+$('fat-a').value,xm=(al-1)/al,s=0,t=0,nx=1;A=[];B=[];for(var i=1;i<=20000;i++){s+=xm*Math.pow(1-Math.random(),-1/al);t+=1+.5*rn();if(i>=nx){A.push([i,s/i]);B.push([i,t/i]);nx=Math.max(i+1,i*1.012)}}$('fat-o').textContent=al.toFixed(2);go5();
    $('fat-s').textContent='After 20,000 values: normal '+(t/20000).toFixed(3)+', fat tail '+(s/20000).toFixed(3)+'. Both true means are 1. '+(al<=2?'With \u03b1 \u2264 2 the variance is infinite.':'')};
  var go5=lab('fat',function(k,W,H,c){var X=function(n){return 34+Math.log10(n)/4.301*(W-44)},Y=function(v){return H-26-Math.max(0,Math.min(v,2.4))/2.4*(H-40)};k.setLineDash([5,4]);line(k,[[34,Y(1)],[W,Y(1)]],c.dim,1.5);k.setLineDash([]);line(k,[[34,Y(0)],[W,Y(0)]],c.dim,1);
    line(k,B.map(function(q){return[X(q[0]),Y(q[1])]}),c.a,2);line(k,A.map(function(q){return[X(q[0]),Y(q[1])]}),c.b,2.5);
    [1,10,100,1000,10000].forEach(function(n){txt(k,n.toLocaleString('en-US'),X(n),H-8,c.ink,n===1?'left':'center')});[0,1,2].forEach(function(v){txt(k,v,26,Y(v)+4,c.ink,'right')});txt(k,'running mean, normal',42,18,c.a);txt(k,'running mean, fat tail',42,36,c.b)});
  $('fat-a').oninput=new5;$('fat-b').onclick=new5;new5();
}
// Hard problems page: nothing else to do
})();

// Print: open every fold for printing, then restore the folds afterwards.
(function(){var opened=[];
addEventListener("beforeprint",function(){opened=[].filter.call(document.querySelectorAll("details:not([open])"),function(d){d.open=true;return true})});
addEventListener("afterprint",function(){opened.forEach(function(d){d.open=false});opened=[]})})();
