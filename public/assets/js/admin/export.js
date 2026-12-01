/* Excel export (4 sheets) */
function exportX(){var S=[['الشباب',[['الاسم','المجموعة','الطايو','الموبايل','الميلاد']].concat(Y.map(function(y){return[y.n,G[y.g],y.p,y.ph,y.b]}))],
  ['الحضور',[['الاسم','المجموعة','حاضر النهارده']].concat(Y.map(function(y,i){return[y.n,G[y.g],pres[i]?'نعم':'لا']}))],
  ['سجل الطايو',[['الاسم','التغيير','السبب']].concat(LOG)],
  ['الافتقاد',[['الاسم','أسابيع الغياب','تم الافتقاد']].concat(Y.map(function(y,i){return[y.n,y.last,fdone[i]?'نعم':'لا']}).filter(function(r){return r[1]>=2}))]];
  try{var wb=XLSX.utils.book_new();S.forEach(function(s){XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(s[1]),s[0])});XLSX.writeFile(wb,'khedmety.xlsx')}catch(e){}
  say('الملف فيه 4 شيتات: '+S.map(function(s){return s[0]}).join('، ')+' (التحميل الفعلي بيشتغل في التطبيق نفسه)')}
