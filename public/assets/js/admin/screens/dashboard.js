/* Home: counters, sections grid, export button */
function home(){var T=[['att','✅','التحضير',0],['req','📥','الطلبات',R.length],['youth','👥','الشباب والطايو',0],['posts','📰','المنشورات',0],['chap','📖','الإصحاح',0],['fup','📞','الافتقاد',fups().length],['stats','📊','الإحصائيات',0],['bday','🎂','الأعياد',0],['codes','🔑','أكواد الدخول',0]];
  $('v-home').innerHTML='<div class="stats" style="margin-top:6px"><div class="st"><b>'+Y.length+'</b><span>الشباب</span></div><div class="st"><b>'+npres()+'</b><span>حاضر النهارده</span></div><div class="st"><b>'+R.length+'</b><span>طلبات جديدة</span></div></div><h2>الأقسام</h2><div class="grid">'+
  T.map(function(t){return'<button class="tile" data-v="'+t[0]+'"><span>'+t[1]+'</span>'+t[2]+(t[3]?'<i>'+t[3]+'</i>':'')+'</button>'}).join('')+'</div><button class="btn w" id="xl">📤 تصدير Excel (4 شيتات)</button>';
  $('xl').onclick=exportX}

/* Statistics */
function stats(){var mx=Math.max.apply(null,Y.map(function(y){return y.p}));$('v-stats').innerHTML=hd('الإحصائيات')+'<div class="stats"><div class="st"><b>'+Y.length+'</b><span>إجمالي الشباب</span></div><div class="st"><b>'+npres()+'</b><span>حضور اليوم</span></div><div class="st"><b>'+fups().length+'</b><span>محتاج افتقاد</span></div></div><h2>الحضور اليوم حسب المجموعة</h2>'+
  G.map(function(n,g){var m=Y.map(function(y,i){return{i:i,y:y}}).filter(function(o){return o.y.g===g}),p=m.filter(function(o){return pres[o.i]}).length,pc=m.length?Math.round(p/m.length*100):0;return'<div class="card"><div class="row"><b>'+n+'</b><small>'+p+' من '+m.length+'</small></div><div class="bar"><i style="width:'+pc+'%"></i></div></div>'}).join('')+
  '<h2>الأعلى طايو</h2>'+Y.slice().sort(function(a,b){return b.p-a.p}).slice(0,5).map(function(y){return'<div class="card"><div class="row"><b>'+esc(y.n)+'</b><small>🪙 '+y.p+'</small></div><div class="bar"><i style="width:'+Math.round(y.p/mx*100)+'%"></i></div></div>'}).join('')}

/* Upcoming birthdays */
function bday(){var t=md(0),l=Y.slice().sort(function(a,b){return(a.b<t?'z'+a.b:a.b)<(b.b<t?'z'+b.b:b.b)?-1:1});
  $('v-bday').innerHTML=hd('الأعياد')+'<p class="note">أعياد ميلاد الشباب القادمة (بتتحسب من تاريخ الميلاد).</p>'+l.map(function(y){var today=y.b===t;return'<div class="card row"><div><b>'+esc(y.n)+(today?' 🎂':'')+'</b><small>'+G[y.g]+'</small></div><span style="color:var(--gold);font-weight:700">'+(today?'النهارده':y.b.replace('-','/'))+'</span></div>'}).join('')}
