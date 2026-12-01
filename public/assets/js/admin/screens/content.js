/* Posts with optional image */
function posts(){$('v-posts').innerHTML=hd('المنشورات')+'<div class="card"><textarea id="pt" placeholder="اكتب المنشور…"></textarea><input type="file" id="pf" accept="image/*"><div id="pp"></div><button class="btn w" id="pb">نشر</button></div>'+
  POSTS.map(function(p,i){return'<div class="card"><small class="note">'+p.d+'</small><p>'+esc(p.t)+'</p>'+(p.im?'<img class="pv" src="'+p.im+'" alt="">':'')+'<button class="btn s r" data-del="'+i+'" style="margin-top:8px">حذف</button></div>'}).join('');
  var im='';$('pf').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){im=r.result;$('pp').innerHTML='<img class="pv" src="'+im+'" alt="">'};r.readAsDataURL(f)};
  $('pb').onclick=function(){var t=$('pt').value.trim();if(!t&&!im){say('اكتب نص أو اختار صورة');return}POSTS.unshift({t:t,im:im,d:'النهارده'});say('تم النشر');posts()};
  document.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){POSTS.splice(+b.dataset.del,1);posts()}})}

/* Daily chapter: text and any number of questions */
function chap(){$('v-chap').innerHTML=hd('الإصحاح')+'<div class="card"><input id="ct" placeholder="عنوان الإصحاح" value="'+esc(CH.title)+'"><textarea id="cx" placeholder="نص الإصحاح…">'+esc(CH.text)+'</textarea></div><h2>الأسئلة ('+CH.qs.length+')</h2><p class="note">الأفضل 5 أسئلة أو أكتر، والعدد بتحدده انت.</p>'+
  CH.qs.map(function(x,i){return'<div class="card row"><div><b>'+(i+1)+'. '+esc(x.q)+'</b><small>'+x.o.length+' اختيارات · الصح: '+esc(x.o[x.a])+'</small></div><button class="btn s r" data-dq="'+i+'">حذف</button></div>'}).join('')+
  '<div class="card"><b>سؤال جديد</b><input id="nq" placeholder="نص السؤال">'+[1,2,3,4].map(function(n){return'<input class="no" placeholder="الاختيار '+n+(n>2?' (اختياري)':'')+'">'}).join('')+'<select id="na"><option value="0">الإجابة الصح: الاختيار 1</option><option value="1">الإجابة الصح: الاختيار 2</option><option value="2">الإجابة الصح: الاختيار 3</option><option value="3">الإجابة الصح: الاختيار 4</option></select><button class="btn w g" id="aq">+ إضافة السؤال</button></div><button class="btn w" id="sv">حفظ ونشر إصحاح اليوم</button>';
  function keep(){CH.title=$('ct').value;CH.text=$('cx').value}
  $('aq').onclick=function(){keep();var o=[].map.call(document.querySelectorAll('.no'),function(i){return i.value.trim()}),a=+$('na').value,qt=$('nq').value.trim();
    var idx=o.map(function(v,i){return v?i:-1}).filter(function(i){return i>-1});if(!qt||idx.length<2||!o[a]){say('اكتب السؤال واختيارين على الأقل وحدد إجابة صح موجودة');return}
    CH.qs.push({q:qt,o:idx.map(function(i){return o[i]}),a:idx.indexOf(a)});chap()};
  document.querySelectorAll('[data-dq]').forEach(function(b){b.onclick=function(){keep();CH.qs.splice(+b.dataset.dq,1);chap()}});
  $('sv').onclick=function(){keep();if(!CH.title||!CH.text||!CH.qs.length){say('أكمل العنوان والنص وسؤال واحد على الأقل');return}say('تم نشر الإصحاح بـ '+CH.qs.length+' أسئلة')}}
