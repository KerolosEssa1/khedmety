/* Core helpers: DOM shortcut, toast, escaping, date helper, view navigation, theme toggle */
var $=function(i){return document.getElementById(i)},tm,cur='home';
function say(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},2200)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function md(o){var d=new Date();d.setDate(d.getDate()+o);return('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function go(v){cur=v;document.querySelectorAll('.view').forEach(function(e){e.classList.toggle('on',e.id==='v-'+v)});
  document.querySelectorAll('nav button').forEach(function(b){b.setAttribute('aria-current',b.dataset.v===v)});draw();window.scrollTo(0,0)}
document.addEventListener('click',function(e){var t=e.target.closest('[data-v]');if(t)go(t.dataset.v)});
$('theme').onclick=function(){var r=document.documentElement;r.setAttribute('data-theme',r.getAttribute('data-theme')==='light'?'dark':'light')};
function hd(t){return'<div class="vh"><button class="ic" data-v="home" aria-label="رجوع">→</button><h2>'+t+'</h2></div>'}
function draw(){var f={home:home,att:att,req:req,youth:youth,posts:posts,chap:chap,fup:fup,stats:stats,bday:bday,set:sett,codes:codes}[cur];f()}
home();
