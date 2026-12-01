/* Follow-up: absent/attending by group, WhatsApp (single + queue) */
function fups(){return Y.map(function(y,i){return{i:i,y:y}}).filter(function(o){return o.y.last>=WK&&!fdone[o.i]})}
var fg=-1,ft='abs';
var nsel={},msg='سلام ونعمة يا {الاسم}، وحشتنا في الاجتماع 🙏 نتمنى نشوفك قريب.',Qu=[],qp=0;
function wa(ph,n){var d=ph.replace(/\D/g,'');if(d.charAt(0)==='0')d='2'+d;return'https://wa.me/'+d+'?text='+encodeURIComponent(msg.split('{الاسم}').join(n.split(' ')[0]))}
function nextQ(){qp++;if(qp>=Qu.length){Qu=[];say('خلصت الرسائل ✅')}fup()}
function fup(){
  var A=Y.map(function(y,i){return{i:i,y:y}}),isAb=function(o){return o.y.last>=WK&&!fdone[o.i]},
  all=A.filter(function(o){return fg<0||o.y.g===fg}),ab=all.filter(isAb),at=all.filter(function(o){return o.y.last<WK}),l=ft==='abs'?ab:at,sel=ab.filter(function(o){return!nsel[o.i]}),box='';
  if(ft==='abs'){box='<div class="card"><b>رسالة واتساب</b><textarea id="wm">'+esc(msg)+'</textarea><p class="note">{الاسم} بيتبدل باسم كل شاب.</p><div class="row" style="margin-top:8px"><button class="btn s g" id="sa">'+(sel.length===ab.length?'إلغاء الكل':'تحديد الكل')+'</button><button class="btn s g" id="cp">نسخ الأرقام</button></div><button class="btn w" id="ws"'+(sel.length?'':' disabled')+'>💬 إرسال لـ '+sel.length+' عبر واتساب</button><p class="note">واتساب بيفتح محادثة واحدة كل مرة، فبتدوس لكل شاب مرة.</p></div>';
    if(Qu.length)box+='<div class="card" style="border-color:var(--gold)"><b>جاري الإرسال ('+(qp+1)+' من '+Qu.length+')</b><p>'+esc(Y[Qu[qp]].n)+'</p><button class="btn w" id="qn">افتح واتساب لـ '+esc(Y[Qu[qp]].n.split(' ')[0])+'</button><div class="row" style="margin-top:8px"><button class="btn s g" id="qs">تخطي</button><button class="btn s r" id="qx">إيقاف</button></div></div>'}
  $('v-fup').innerHTML=hd('الافتقاد')+'<div class="chips" id="fc"></div><div class="stats" style="grid-template-columns:1fr 1fr"><div class="st"><b style="color:var(--bad)">'+ab.length+'</b><span>غايبين</span></div><div class="st"><b style="color:var(--ok)">'+at.length+'</b><span>بيحضروا</span></div></div>'+
  '<div class="chips"><button class="chip" data-ft="abs" aria-pressed="'+(ft==='abs')+'">🔴 الغايبين</button><button class="chip" data-ft="att" aria-pressed="'+(ft==='att')+'">🟢 المواظبين</button></div>'+box+
  (l.length?l.map(function(o){return ft==='abs'?'<div class="card row"><input type="checkbox" data-sel="'+o.i+'" '+(nsel[o.i]?'':'checked')+' style="width:20px;height:20px;margin:0;flex:none" aria-label="تحديد"><div style="flex:1;min-width:0"><b>'+esc(o.y.n)+'</b><small>غايب من '+o.y.last+' أسابيع · '+G[o.y.g]+'</small></div><div style="white-space:nowrap"><a class="btn s" style="text-decoration:none;display:inline-block" href="tel:'+o.y.ph+'" aria-label="اتصال">📞</a> <a class="btn s" style="text-decoration:none;display:inline-block" target="_blank" rel="noopener" href="'+wa(o.y.ph,o.y.n)+'" aria-label="واتساب">💬</a> <button class="btn s g" data-fd="'+o.i+'">تم</button></div></div>':
    '<div class="card row"><div><b>'+esc(o.y.n)+'</b><small>'+G[o.y.g]+' · '+(o.y.last===0?'حضر الأسبوع ده':'حضر من أسبوع')+'</small></div><span style="color:var(--ok);font-weight:700">✓</span></div>'}).join(''):'<p class="note" style="text-align:center;margin-top:30px">'+(ft==='abs'?'مفيش غايبين في الفئة دي 🙏':'مفيش حد مواظب في الفئة دي')+'</p>');
  ['الكل'].concat(G).forEach(function(n,k){var c=A.filter(function(o){return(k===0||o.y.g===k-1)&&isAb(o)}).length,b=document.createElement('button');b.className='chip';b.textContent=n+(c?' ('+c+')':'');b.setAttribute('aria-pressed',fg===k-1);b.onclick=function(){fg=k-1;fup()};$('fc').appendChild(b)});
  document.querySelectorAll('[data-ft]').forEach(function(b){b.onclick=function(){ft=b.dataset.ft;fup()}});
  document.querySelectorAll('[data-fd]').forEach(function(b){b.onclick=function(){fdone[b.dataset.fd]=1;say('تم تسجيل الافتقاد');fup()}});
  document.querySelectorAll('[data-sel]').forEach(function(b){b.onchange=function(){nsel[b.dataset.sel]=!b.checked;fup()}});
  if(ft==='abs'){
    $('wm').oninput=function(){msg=this.value};
    $('sa').onclick=function(){if(sel.length===ab.length)ab.forEach(function(o){nsel[o.i]=1});else nsel={};fup()};
    $('cp').onclick=function(){var t=sel.map(function(o){return o.y.ph}).join('\n');try{navigator.clipboard.writeText(t)}catch(e){}say('تم نسخ '+sel.length+' رقم')};
    $('ws').onclick=function(){Qu=sel.map(function(o){return o.i});qp=0;fup()};
    if(Qu.length){$('qn').onclick=function(){var i=Qu[qp];try{window.open(wa(Y[i].ph,Y[i].n),'_blank')}catch(e){}nextQ()};$('qs').onclick=nextQ;$('qx').onclick=function(){Qu=[];fup()}}}}
