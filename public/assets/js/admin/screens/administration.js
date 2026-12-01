/* Supervisor settings: points, follow-up threshold, groups, servants */
function sett(){
  $('v-set').innerHTML=hd('الإعدادات')+'<h2>الطايو</h2><div class="card"><p class="note">طايو كل حضور</p><input id="s1" type="number" min="0" value="'+PA+'"><p class="note" style="margin-top:10px">طايو كويز الإصحاح (مرة في اليوم)</p><input id="s2" type="number" min="0" value="'+PQ+'"></div>'+
  '<h2>الافتقاد</h2><div class="card"><p class="note">الشاب يُعتبر غايب بعد كام أسبوع؟</p><input id="s3" type="number" min="1" value="'+WK+'"><p class="note" style="margin-top:10px">رسالة الواتساب الافتراضية</p><textarea id="s4">'+esc(msg)+'</textarea></div><button class="btn w" id="ssv">حفظ الإعدادات</button>'+
  '<h2>المجموعات</h2><div class="card"><div class="chips" style="flex-wrap:wrap">'+G.map(function(n){return'<span class="chip">'+esc(n)+'</span>'}).join('')+'</div><input id="gn" placeholder="اسم مجموعة جديدة"><button class="btn s" id="ga" style="margin-top:8px">إضافة مجموعة</button></div>'+
  '<h2>الخدام والصلاحيات</h2>'+SV.map(function(s,i){return'<div class="card row"><div><b>'+esc(s.n)+'</b><small>'+esc(s.e)+' · '+s.r+'</small></div>'+(i?'<button class="btn s r" data-ds="'+i+'">حذف</button>':'')+'</div>'}).join('')+
  '<div class="card"><b>إضافة خادم</b><input id="vn" placeholder="الاسم"><input id="ve" type="email" placeholder="الإيميل"><select id="vr"><option>خادم</option><option>مشرف</option></select><button class="btn w g" id="va">+ إضافة</button><p class="note">المشرف بيغيّر الإعدادات ويضيف خدام، والخادم بيحضّر ويفتقد بس.</p></div>'+
  '<button class="btn w g" id="lo">تسجيل خروج</button>';
  $('ssv').onclick=function(){var a=+$('s1').value,b=+$('s2').value,w=+$('s3').value;if(!(a>=0)||!(b>=0)||!(w>=1)){say('راجع الأرقام');return}PA=a;PQ=b;WK=Math.round(w);msg=$('s4').value;say('تم حفظ الإعدادات')};
  $('ga').onclick=function(){var n=$('gn').value.trim();if(!n||G.indexOf(n)>-1){say('اكتب اسم مجموعة جديد');return}G.push(n);say('تمت إضافة '+n);sett()};
  $('va').onclick=function(){var n=$('vn').value.trim(),e=$('ve').value.trim();if(!n||!e){say('اكتب الاسم والإيميل');return}SV.push({n:n,e:e,r:$('vr').value});say('تمت إضافة '+n);sett()};
  document.querySelectorAll('[data-ds]').forEach(function(b){b.onclick=function(){SV.splice(+b.dataset.ds,1);sett()}});
  $('lo').onclick=function(){say('تم تسجيل الخروج (تجربة)')}}

/* Personal access codes for youth (client-side demo - real validation must be server-side) */
var CK='kh_codes',CODE_DAYS=7;
function cLoad(){try{return JSON.parse(localStorage.getItem(CK))||[]}catch(e){return[]}}
function cSave(a){try{localStorage.setItem(CK,JSON.stringify(a))}catch(e){}}
function genCode(){var A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',b=new Uint8Array(8),s='',i;
  try{crypto.getRandomValues(b)}catch(e){for(i=0;i<8;i++)b[i]=Math.floor(Math.random()*256)}
  for(i=0;i<8;i++)s+=A.charAt(b[i]%A.length);return'KH-'+s.slice(0,4)+'-'+s.slice(4)}
function newCode(n){var a=cLoad().filter(function(c){return c.name!==n});a.push({code:genCode(),name:n,exp:Date.now()+CODE_DAYS*864e5,used:false});cSave(a)}
function codes(){var a=cLoad(),by={},names=K.slice(),url;a.forEach(function(c){by[c.name]=c;if(names.indexOf(c.name)<0)names.push(c.name)});
  try{url=new URL('../',location.href).href}catch(e){url=location.origin+'/'}
  $('v-codes').innerHTML=hd('أكواد الدخول')+'<p class="note">كل شاب ليه كود شخصي بيدخل بيه أول مرة ويفعّل حسابه. الكود بيشتغل مرة واحدة وصلاحيته '+CODE_DAYS+' أيام.</p>'+
  '<div class="card"><input id="rn" placeholder="اسم جديد في الكشف"><div class="row" style="margin-top:8px"><button class="btn s" id="ra">إضافة للكشف</button><button class="btn s g" id="rall">إنشاء أكواد للكل</button></div></div>'+
  names.map(function(n,i){var c=by[n],st=!c?'بدون كود':c.used?'مفعّل ✓':c.exp<Date.now()?'منتهي':'صالح '+Math.ceil((c.exp-Date.now())/864e5)+' أيام',live=c&&!c.used&&c.exp>=Date.now();
    return'<div class="card"><div class="row"><b>'+esc(n)+'</b><small>'+st+'</small></div>'+
    (live?'<div class="row" style="margin-top:8px"><code dir="ltr" style="font-size:18px;letter-spacing:1px;font-weight:700;color:var(--gold)">'+esc(c.code)+'</code><div style="white-space:nowrap"><button class="btn s g" data-cc="'+i+'">نسخ</button> <button class="btn s" data-cw="'+i+'" aria-label="واتساب">💬</button></div></div>':'')+
    (c&&c.used?'':'<button class="btn s g" style="margin-top:8px" data-cg="'+i+'">'+(live?'إنشاء كود جديد':'إنشاء كود')+'</button>')+'</div>'}).join('');
  function rec(i){return by[names[i]]}
  document.querySelectorAll('[data-cg]').forEach(function(b){b.onclick=function(){newCode(names[+b.dataset.cg]);say('تم إنشاء الكود');codes()}});
  document.querySelectorAll('[data-cc]').forEach(function(b){b.onclick=function(){var c=rec(+b.dataset.cc);try{navigator.clipboard.writeText(c.code)}catch(e){}say('تم نسخ '+c.code)}});
  document.querySelectorAll('[data-cw]').forEach(function(b){b.onclick=function(){var c=rec(+b.dataset.cw);
    var m='سلام ونعمة يا '+c.name.split(' ')[0]+'، دا كود دخولك لتطبيق خدمتي: '+c.code+'\nافتح الرابط: '+url+' وادخل الكود (بيشتغل مرة واحدة ومدته '+CODE_DAYS+' أيام). الكود شخصي، متشاركوش مع حد 🙏';
    try{window.open('https://wa.me/?text='+encodeURIComponent(m),'_blank')}catch(e){}}});
  $('ra').onclick=function(){var n=$('rn').value.trim();if(!n||names.indexOf(n)>-1){say('اكتب اسم جديد');return}K.push(n);say('تمت الإضافة');codes()};
  $('rall').onclick=function(){var k=0;names.forEach(function(n){var c=by[n];if(!c||(!c.used&&c.exp<Date.now())){newCode(n);k++}});say(k?'تم إنشاء '+k+' كود':'كل الأسماء ليها أكواد');codes()}}
