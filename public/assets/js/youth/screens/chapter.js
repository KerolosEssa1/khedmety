/* Daily challenge: chapter text then one question at a time */
var qs={i:0,ok:0,a:null,res:''};
function qzDraw(){
  var N=Q.length,z=$('qz'),head='<div style="display:flex;align-items:center;gap:12px;margin:10px 0"><button class="ic" id="qb" aria-label="رجوع">→</button><h2 style="margin:0;color:var(--text);font-size:18px">تحدي النهارده</h2></div>';
  if(qs.i>=N){
    z.innerHTML=head+'<div class="qcard">'+qs.ok+' من '+N+'</div>'+qs.res+(qs.ok<N?'<button class="btn" id="qr2">حاول تاني</button>':'')+'<button class="btn ghost" id="qh">رجوع للرئيسية</button>';
    $('qh').onclick=function(){view('home')};if($('qr2'))$('qr2').onclick=function(){qs={i:0,ok:0,a:null,res:''};qzDraw()};
  }else{
    var q=Q[qs.i],dn=qs.a!==null,pc=Math.round((qs.i+(dn?1:0))/N*100);
    z.innerHTML=head+'<p style="font-size:15px;color:var(--mute);margin:14px 2px 8px">سؤال '+(qs.i+1)+' من '+N+'</p><div class="qbar"><i style="width:'+pc+'%"></i></div><div class="qcard">'+esc(q[0])+'</div>'+
    q[1].map(function(o,k){return'<button class="qo'+(dn?(k===q[2]?' ok':(k===qs.a?' no':' dim')):'')+'" data-k="'+k+'"'+(dn?' disabled':'')+'>'+esc(o)+'</button>'}).join('')+
    (dn?'<button class="btn" id="qn2">'+(qs.i===N-1?'عرض النتيجة':'التالي')+'</button>':'');
    document.querySelectorAll('.qo').forEach(function(b){b.onclick=function(){qs.a=+b.dataset.k;if(qs.a===q[2])qs.ok++;qzDraw()}});
    if(dn)$('qn2').onclick=function(){qs.i++;qs.a=null;
      if(qs.i>=N){if(qs.ok===N&&!S.done){S.done=true;S.pts+=PTS_QUIZ;render();qs.res='<div class="msg" style="color:var(--ok)">كل إجاباتك صح! +'+PTS_QUIZ+' طايو 🎉</div>'}
        else if(qs.ok===N)qs.res='<div class="msg">خدت طايو التحدي النهارده، ارجع بكرة 🌅</div>';
        else qs.res='<div class="msg" style="color:var(--bad)">لازم كل الإجابات تكون صح عشان تاخد الطايو</div>'}
      qzDraw()};
  }
  $('qb').onclick=function(){stage('text')};
}
function stage(s){$('ctext').style.display=s==='text'?'':'none';$('cquiz').style.display=s==='quiz'?'':'none';window.scrollTo(0,0)}
$('tonext').onclick=function(){stage('quiz');qs={i:0,ok:0,a:null,res:''};qzDraw()};
