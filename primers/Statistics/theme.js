// Light and dark mode. Follows the device until the reader picks one; the choice is remembered in this browser.
(function(){
var R=document.documentElement,KEY='sfgu-theme',mq=matchMedia('(prefers-color-scheme: dark)'),pick=null,B;
try{pick=localStorage.getItem(KEY)}catch(e){}
if(pick!=='dark'&&pick!=='light')pick=null;
var host=R.getAttribute('data-theme');
function set(){R.setAttribute('data-theme',pick||host||(mq.matches?'dark':'light'))}
function label(){if(!B)return;var d=R.getAttribute('data-theme')==='dark';B.textContent=d?'☀ Light mode':'☾ Dark mode'}
set();
mq.addEventListener('change',function(){if(!pick&&!host)set()});
new MutationObserver(label).observe(R,{attributes:true,attributeFilter:['data-theme']});
document.addEventListener('DOMContentLoaded',function(){
B=document.createElement('button');B.type='button';B.id='theme-toggle';B.className='theme-toggle';
B.addEventListener('click',function(){pick=R.getAttribute('data-theme')==='dark'?'light':'dark';try{localStorage.setItem(KEY,pick)}catch(e){}set()});
document.body.insertBefore(B,document.body.firstChild);if(pick)set();label()});
})();
