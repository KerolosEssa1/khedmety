/* Core helpers: DOM shortcut, toast, screens/views switching, theme toggle */
var $=function(i){return document.getElementById(i)},tm;
function say(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},1900)}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function screen(n){document.querySelectorAll('.scr').forEach(function(s){s.classList.toggle('on',s.id==='s-'+n)});$('nav').classList.toggle('on',n==='app');window.scrollTo(0,0)}
function view(v){if(v==='chap')stage('text');if(v==='shop')renderShop();document.querySelectorAll('.view').forEach(function(s){s.classList.toggle('on',s.id==='v-'+v)});
  document.querySelectorAll('nav button').forEach(function(b){b.setAttribute('aria-current',b.dataset.v===v)});window.scrollTo(0,0)}
document.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){view(b.dataset.v)}});
$('theme').onclick=function(){var r=document.documentElement;r.setAttribute('data-theme',r.getAttribute('data-theme')==='light'?'dark':'light')};

/* Swipe left/right between main tabs (Arabic direction) */
var TABS=['home','chap','posts','shop','me'],sx=0,sy=0,sok=false;
document.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;sok=!e.target.closest('input,textarea,select,.chips,.ladder,.dots,#cquiz,#splash,#npc')},{passive:true});
document.addEventListener('touchend',function(e){
  if(!sok||!$('s-app').classList.contains('on'))return;sok=false;
  var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.6)return;
  var cv=document.querySelector('.view.on'),i=cv?TABS.indexOf(cv.id.replace('v-','')):-1;if(i<0)return;
  var n=dx>0?i+1:i-1;if(n<0||n>=TABS.length)return;
  document.body.style.setProperty('--vx',dx>0?'-28px':'28px');view(TABS[n]);setTimeout(function(){document.body.style.setProperty('--vx','0px')},320)},{passive:true});
