/* Attendance: QR scan simulation + manual marking (+points) */
function npres(){return Object.keys(pres).filter(function(k){return pres[k]}).length}
function att(){var list=Y.map(function(y,i){return{i:i,y:y}}).filter(function(o){return gsel<0||o.y.g===gsel});
  $('v-att').innerHTML=hd('التحضير')+'<div class="chips" id="gc"></div><div class="chips"><button class="chip" data-m="qr" aria-pressed="'+(mode==='qr')+'">📷 مسح QR</button><button class="chip" data-m="man" aria-pressed="'+(mode==='man')+'">✍️ يدوي</button></div>'+
  (mode==='qr'?'<div class="scan"><div>📷<br>وجّه الكاميرا على كود الشاب<br><small>كل حضور +'+PA+' طايو</small></div></div><button class="btn w" id="sim">محاكاة مسح كود</button>':'')+
  '<p class="note">حاضر '+list.filter(function(o){return pres[o.i]}).length+' من '+list.length+'</p>'+
  list.map(function(o){return'<div class="card row"><div><b>'+esc(o.y.n)+'</b><small>'+G[o.y.g]+'</small></div><button class="pres'+(pres[o.i]?' on':'')+'" data-p="'+o.i+'">'+(pres[o.i]?'✓ حاضر':'حضّر')+'</button></div>'}).join('');
  var c=$('gc');['الكل'].concat(G).forEach(function(n,k){var b=document.createElement('button');b.className='chip';b.textContent=n;b.setAttribute('aria-pressed',gsel===k-1);b.onclick=function(){gsel=k-1;att()};c.appendChild(b)});
  document.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;att()}});
  document.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){mark(+b.dataset.p)}});
  if($('sim'))$('sim').onclick=function(){var o=list.filter(function(o){return!pres[o.i]})[0];if(!o){say('الكل اتحضّر');return}mark(o.i)}}
function mark(i){pres[i]=!pres[i];var d=pres[i]?PA:-PA;Y[i].p+=d;if(pres[i])Y[i].last=0;LOG.push([Y[i].n,d,pres[i]?'حضور':'إلغاء حضور']);say((pres[i]?'+'+PA+' طايو لـ ':'تم إلغاء حضور ')+Y[i].n);att()}
