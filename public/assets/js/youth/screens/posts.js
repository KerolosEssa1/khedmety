/* Posts tab: list, likes and new-post composer */
var npim='';
$('np').onclick=function(){var c=$('npc');c.style.display=c.style.display==='none'?'':'none'};
$('npx').onclick=function(){$('npc').style.display='none';$('npt').value='';$('npp').innerHTML='';npim='';$('npf').value=''};
$('npf').onchange=function(){var f=this.files[0];if(!f)return;if(f.size>5e6){say('الصورة كبيرة، اختار أصغر من 5 ميجا');this.value='';return}var r=new FileReader();r.onload=function(){npim=r.result;$('npp').innerHTML='<img class="pim" src="'+npim+'" alt="" style="border-radius:12px;margin-top:8px">'};r.readAsDataURL(f)};
$('npb').onclick=function(){var t=$('npt').value.trim();if(!t&&!npim){say('اكتب نص أو اختار صورة');return}
  var d=document.createElement('div');d.className='card post';
  d.innerHTML=(npim?'<img class="pim" src="'+npim+'" alt="">':'')+'<div class="t"><small>أنت · دلوقتي · <b style="color:var(--gold)">بانتظار موافقة الخادم</b></small><p></p></div>';
  d.querySelector('p').textContent=t;$('plist').insertBefore(d,$('plist').firstChild);$('npx').onclick();say('تم إرسال منشورك للمراجعة')};
$('plist').innerHTML=P.map(function(p,i){return'<div class="card post"><div class="im" style="--c1:'+p[4]+';--c2:'+p[5]+'">'+p[3]+'</div><div class="t"><small>'+p[0]+' · '+p[1]+'</small><p>'+p[2]+'</p><button class="like" data-i="'+i+'">♡ إعجاب</button></div></div>'}).join('');
document.querySelectorAll('.like').forEach(function(b){b.onclick=function(){var on=b.classList.toggle('on');b.textContent=on?'♥ أعجبني':'♡ إعجاب'}});
