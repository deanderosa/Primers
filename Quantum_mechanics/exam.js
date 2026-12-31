// Exam mode: a clock, locked solutions, and points. Kept in this browser only
{let X={};try{X=JSON.parse(localStorage.getItem('qm-exams')||'{}')||{}}catch{}
const save=()=>{try{localStorage.setItem('qm-exams',JSON.stringify(X))}catch{}};
const btn=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;return b};
for(const S of document.querySelectorAll('.sub')){
  const Q=[...S.querySelectorAll('.q')].map(q=>{const m=/^\((\d+) points\)/.exec(q.querySelector(':scope>p>b')?.textContent||'');return m&&{q,max:+m[1]}}).filter(Boolean);
  if(Q.length<4)continue;
  const id=S.id,tm=S.querySelector('.meta').textContent,h=/(\d+) h/.exec(tm),mi=/(\d+) min/.exec(tm),len=(h?+h[1]*60:0)+(mi?+mi[1]:0),bar=document.createElement('div');bar.className='exbar';Q[0].q.before(bar);let T=0;
  const st=()=>X[id]||(X[id]={});
  const box=Q.map(({q,max},i)=>{const l=document.createElement('label'),n=document.createElement('input');l.className='pts';n.type='number';n.min=0;n.max=max;n.step=1;n.inputMode='numeric';l.append('My points for this question',n,`of ${max}`);q.append(l);n.oninput=()=>{const v=n.value===''?null:Math.max(0,Math.min(max,+n.value||0));if(v!==null&&+n.value!==v)n.value=v;(st().p||(st().p=[]))[i]=v;save();total()};return{l,n}});
  const say=document.createElement('p');say.setAttribute('role','status');
  const total=()=>{const p=st().p||[],done=Q.filter((_,i)=>p[i]!=null).length,s=Q.reduce((a,_,i)=>a+(p[i]||0),0);say.textContent='';
    if(done<Q.length){say.textContent=`Correct your paper with the solutions, and type in your points. ${done} of ${Q.length} questions done.`;return}
    const b=document.createElement('b');b.textContent=`${s} of 100 points. `;say.append(b,s>=85?'Command of the material.':s>=70?'Solid.':s>=50?'Passed, with gaps.':'These parts deserve a second pass.');
    const L=new Map;Q.forEach(({q,max},i)=>{if(p[i]<.6*max)for(const a of q.querySelectorAll('details:last-of-type a.x'))L.set(a.href,a.textContent)});
    if(L.size){say.append(' Read again: ');[...L].forEach(([u,t],i)=>{const a=document.createElement('a');a.href=u;a.textContent=t;say.append(i?', ':'',a)});say.append('.')}};
  const draw=()=>{clearInterval(T);const s=st();bar.className='exbar';bar.textContent='';S.classList.toggle('sealed',!s.end);box.forEach(({l,n},i)=>{l.hidden=!s.end;l.style.display=s.end?'':'none';n.value=s.p?.[i]??''});
    if(!s.t&&!s.end){say.textContent=`${len>=60?len/60+' hours':len+' minutes'}, 100 points. The solutions stay locked until you hand in.`;bar.append(btn('Start',()=>{X[id]={t:Date.now()};save();draw()}),say,btn('Open the solutions without the clock',()=>{X[id]={end:1};save();draw()}));return}
    if(!s.end){bar.classList.add('run');const c=document.createElement('span');c.className='clock';const tick=()=>{const r=Math.round((s.t+len*6e4-Date.now())/1e3),a=Math.abs(r),z=v=>String(v).padStart(2,'0');c.textContent=`${r<0?'−':''}${Math.floor(a/3600)}:${z(Math.floor(a%3600/60))}:${z(a%60)}`;if(r<0&&!bar.classList.contains('late')){bar.classList.add('late');say.textContent='The time is over. Draw a line on your paper, and hand in. You may go on below the line, but it does not count.'}};say.textContent='The clock also runs while this page is closed.';bar.append(c,say,btn('Hand in',()=>{s.end=Date.now();save();draw();bar.scrollIntoView({block:'center'})}));tick();T=setInterval(tick,1000);return}
    total();bar.append(say,btn('Take it again',()=>{X[id]={};save();draw()}))};
  draw()}}
