/* Shop: themes, avatars, reading backgrounds, apply selected items */
function scene(id){var h='<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
  if(id==='kiahk'){h+='<defs><linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b24"/><stop offset="1" stop-color="#27418c"/></linearGradient></defs><rect width="400" height="150" fill="url(#gk)"/><path d="M130 38L70 150H190z" fill="#fff" opacity=".13"/><path d="M130 22l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#fff6c8"/><path d="M0 128Q90 108 190 128T400 118V150H0z" fill="#0a0f2a"/><path d="M60 132a22 16 0 0 1 44 0z" fill="#f0a640"/><path d="M330 130V70M330 70q-24-4-34 12M330 70q24-4 34 12M330 76q-18-14-30-6M330 76q18-14 30-6" stroke="#05081c" stroke-width="3" fill="none"/>';
    [[40,20],[90,50],[200,25],[250,60],[300,18],[360,45],[170,70]].forEach(function(p){h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.6" fill="#fff"/>'})}
  else if(id==='qiyama'){h+='<defs><linearGradient id="gq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1a2e"/><stop offset=".6" stop-color="#e0734f"/><stop offset="1" stop-color="#f6c47c"/></linearGradient></defs><rect width="400" height="150" fill="url(#gq)"/>';
    for(var i=0;i<9;i++)h+='<path d="M200 125L'+(i*50-20)+' 0" stroke="#fff" stroke-opacity=".14" stroke-width="14"/>';
    h+='<path d="M0 128Q120 112 230 126T400 120V150H0z" fill="#3a1a22"/><circle cx="70" cy="128" r="30" fill="#2a1218"/><circle cx="96" cy="132" r="18" fill="#5a3a30"/><path d="M300 126V86M290 98h20M340 126V92M331 102h18" stroke="#2a1218" stroke-width="4"/><circle cx="170" cy="118" r="5" fill="#fff"/><circle cx="182" cy="114" r="4" fill="#fff"/>'}
  else if(id==='sawm'){h+='<defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1250"/><stop offset=".6" stop-color="#a35c92"/><stop offset="1" stop-color="#f0b078"/></linearGradient></defs><rect width="400" height="150" fill="url(#gs)"/><circle cx="290" cy="112" r="26" fill="#ffe0a0"/><path d="M0 126Q100 108 220 128T400 120V150H0z" fill="#1a0f30"/><path d="M70 20V130M44 44H96" stroke="#e8dcc8" stroke-width="5"/><path d="M52 46h40v36H52z" fill="#fff" opacity=".92"/><path d="M150 128q20-24 40-4" stroke="#6a8a4a" stroke-width="3" fill="none"/>'}
  else{h+='<defs><pattern id="po" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14 0L28 14 14 28 0 14z" fill="none" stroke="#e0b45c" stroke-opacity=".3"/></pattern></defs><rect width="400" height="150" fill="var(--bg2)"/><rect width="400" height="150" fill="url(#po)"/>'}
  return h+'</svg>'}
function apply(){document.body.setAttribute('data-skin',S.sel.theme);$('rd').className='card rd-'+S.sel.read;
  var a=SHOP[1].items.filter(function(i){return i[0]===S.sel.avatar})[0];$('av').textContent=a[3];$('hav').textContent=a[3]}
function pick(sec,it){var k=sec.t+':'+it[0];if(S.sel[sec.t]===it[0])return;
  if(!S.owned[k]){if(S.pts<it[2]){say('رصيدك مش كفاية');return}S.pts-=it[2];S.spent+=it[2];S.owned[k]=1}
  S.sel[sec.t]=it[0];apply();render();renderShop();say('تم استخدام '+it[1])}
function renderShop(){var body=$('shopbody');$('bal').textContent=S.pts;body.innerHTML='';
  SHOP.forEach(function(sec){
    var h=document.createElement('h2'),g=document.createElement('div');h.textContent='✦ '+sec.s;g.className='sg'+(sec.one?' one':'');
    sec.items.forEach(function(it){
      var own=S.owned[sec.t+':'+it[0]],cur=S.sel[sec.t]===it[0],b=document.createElement('button'),pv;
      b.className='si'+(cur?' cur':'');
      if(sec.t==='avatar')pv='<div class="pv c"><div class="av" style="margin:0 auto">'+it[3]+'</div></div>';
      else if(sec.t==='read')pv='<div class="pv pgbox"><div class="pg" style="background:repeating-linear-gradient(180deg,transparent 0 9px,rgba(128,128,128,.4) 9px 11px),'+it[4]+'"></div></div>';
      else pv='<div class="pv">'+scene(it[0])+'</div>';
      b.innerHTML=pv+'<div class="sr"><b>'+it[1]+'</b>'+(cur?'<span class="ok">مستخدم الآن</span>':own?'<span class="ok">اضغط للاستخدام</span>':'<span class="pr">🪙 '+it[2]+'</span>')+'</div>';
      b.onclick=function(){pick(sec,it)};g.appendChild(b)});
    body.appendChild(h);body.appendChild(g)})}
