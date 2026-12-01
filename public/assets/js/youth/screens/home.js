/* Home screen: QR, points/rank rendering, rank page */
function rank(){var c=0;TH.forEach(function(v,i){if(S.pts+S.spent>=v)c=i});return c}
function qr(){var s=$('qr'),n=25,h='',x=7;function f(a,b){h+='<rect x="'+a+'" y="'+b+'" width="7" height="7" fill="#14213d"/><rect x="'+(a+1)+'" y="'+(b+1)+'" width="5" height="5" fill="#fff"/><rect x="'+(a+2)+'" y="'+(b+2)+'" width="3" height="3" fill="#14213d"/>'}
  f(0,0);f(18,0);f(0,18);for(var i=0;i<n;i++)for(var j=0;j<n;j++){if((i<8&&j<8)||(i<8&&j>16)||(i>16&&j<8))continue;x=(x*1103515245+12345)&2147483647;if(x%100<48)h+='<rect x="'+j+'" y="'+i+'" width="1" height="1" fill="#14213d"/>'}s.innerHTML=h}
function render(){var c=rank(),t=T[c],last=c===T.length-1,end=last?MAX:TH[c+1],p=Math.min(100,Math.round((S.pts+S.spent-TH[c])/(end-TH[c])*100));
  $('pts').textContent=S.pts;var b=$('ptsbox');b.style.setProperty('--c1',t[1]);b.style.setProperty('--c2',t[2]);
  $('rk').textContent=t[0];$('rkfill').style.width=p+'%';$('rknext').textContent='باقي '+(end-S.pts-S.spent)+(last?' طايو للإتمام':' طايو لرتبة '+T[c+1][0]);
  $('uname').textContent=S.user.name||'اسم الشاب';$('uyr').textContent='السنة: '+(S.user.yr||'أولى');
  $('chtitle').textContent='إصحاح اليوم';$('chh').textContent='إصحاح اليوم';
  $('prof').innerHTML=[['الاسم',S.user.name||'اسم الشاب'],['الإيميل',S.user.email||'—'],['الموبايل',S.user.phone||'—'],['المنطقة',S.user.area||'—'],['السنة',S.user.yr||'—']].map(function(r){return'<div><span>'+r[0]+'</span>'+r[1]+'</div>'}).join('');
  $('ladder').innerHTML=T.map(function(x,i){return'<div class="ti'+(i>c?' lock':'')+'" style="--c1:'+x[1]+';--c2:'+x[2]+'"><span class="gem"></span>'+x[0]+'<small>'+TH[i]+'</small></div>'}).join('');renderRanks(c)}
function renderRanks(c){
  $('rlist').innerHTML=T.map(function(x,i){
    var need=Math.max(0,TH[i]-S.pts-S.spent),st=i<c?'تم ✓':i===c?'رتبتك الحالية':'🔒 مقفولة',
    h='<div class="card rcard'+(i===c?' cur':'')+(i>c?' lock':'')+'" style="--c1:'+x[1]+';--c2:'+x[2]+'"><span class="gem"></span><div><div class="rh"><b>'+x[0]+'</b><em>'+st+'</em></div><ul><li>تحتاج '+TH[i]+' طايو</li>';
    if(i>c)h+='<li>باقي '+need+' طايو (حوالي '+Math.ceil(need/ATT)+' حضور)</li>';
    RULES[i].forEach(function(r){h+='<li>'+r+'</li>'});
    return h+'</ul></div></div>'}).join('');
  $('earn').innerHTML=[['فتح التطبيق (مرة في اليوم)','+'+(typeof DAILY==='undefined'?5:DAILY)],['حضور اجتماع','+'+ATT],['حل كويز الإصحاح (مرة في اليوم)','+'+PTS_QUIZ],['من الخادم','حسب الخادم']].map(function(r){return'<div><span>'+r[0]+'</span>'+r[1]+'</div>'}).join('');
}
$('ptsbox').onkeydown=function(e){if(e.key==='Enter')view('ranks')};

/* Daily streak and daily-open bonus */
var STK={n:1,last:''},DAILY=5;
function stkTxt(n){return n===1?'أول يوم':n===2?'يومين ورا بعض':n+(n<11?' أيام':' يوم')+' ورا بعض'}
function stkDraw(){$('stk').innerHTML='🔥 '+stkTxt(STK.n)}
function stkSave(){try{localStorage.setItem('kh_stk',JSON.stringify(STK))}catch(e){}}
function stkTick(){var t=new Date(),y=new Date(t),td,yd,s=null;y.setDate(t.getDate()-1);td=ymd(t);yd=ymd(y);
  try{s=JSON.parse(localStorage.getItem('kh_stk'))}catch(e){}
  var first=!(s&&s.last===td);if(s&&s.last===td)STK=s;else if(s&&s.last===yd)STK={n:s.n+1,last:td};else STK={n:1,last:td};
  if(first){S.pts+=DAILY;setTimeout(function(){render();say('+'+DAILY+' طايو · فتحت خدمتي النهارده 🔥')},3400)}
  stkSave();stkDraw()}
