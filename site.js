(function(){
var root=document.documentElement,box=document.getElementById('box'),lab=box.firstElementChild,cur=null;
var col={vision:'var(--vis)',safety:'var(--saf)',systems:'var(--sys)',vis:'var(--vis)',saf:'var(--saf)',sys:'var(--sys)'};
function lock(el){
  cur=el;var r=el.getBoundingClientRect(),p=10;
  box.style.setProperty('--bc',col[el.getAttribute('data-c')||el.getAttribute('data-cls')]||'var(--vis)');
  box.style.width=(r.width+p*2)+'px';box.style.height=(r.height+p*2)+'px';
  box.style.transform='translate('+(r.left-p)+'px,'+(r.top-p)+'px)';box.style.opacity=1;
  lab.textContent=el.getAttribute('data-cls')+' '+(el.getAttribute('data-conf')||'0.95');
}
function hide(){cur=null;box.style.opacity=0}
function find(e){return e.target.closest&&e.target.closest('[data-cls]')}
document.addEventListener('mouseover',function(e){var t=find(e);t?lock(t):hide()});
document.addEventListener('click',function(e){var t=find(e);if(t)setTimeout(function(){lock(t)},30)});
['scroll','resize'].forEach(function(ev){window.addEventListener(ev,function(){if(cur)lock(cur)},{passive:true})});
window.addEventListener('load',function(){var f=document.querySelector('h1');if(f)setTimeout(function(){lock(f)},350)});
document.querySelectorAll('.card .h').forEach(function(b){b.addEventListener('click',function(){
  var m=b.parentNode.querySelector('.more'),o=b.getAttribute('aria-expanded')==='true';
  b.setAttribute('aria-expanded',!o);m.hidden=o;
})});
var fb=document.querySelectorAll('[data-f]');
fb.forEach(function(b){b.addEventListener('click',function(){
  fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  var f=b.getAttribute('data-f');
  document.querySelectorAll('#grid .card').forEach(function(c){c.hidden=!(f==='all'||c.getAttribute('data-tags').split(' ').indexOf(f)>-1)});
  hide();
})});
var t0=Date.now(),tc=document.getElementById('tc');
setInterval(function(){var s=Math.floor((Date.now()-t0)/1000),p=function(n){return(n<10?'0':'')+n};tc.textContent=p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(s%60)},1000);
root.setAttribute('data-theme','dark');try{var sv=localStorage.getItem('theme');if(sv)root.setAttribute('data-theme',sv)}catch(e){}
document.getElementById('th').addEventListener('click',function(){
  var d=root.getAttribute('data-theme')!=='light';
  var n=d?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}
});
})();
