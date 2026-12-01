/* Onboarding settings - change these to switch screens on/off */
var ONBOARDING={
  splash:true,      // logo + app name + greeting on every launch
  splashMs:2900,    // how long the splash stays before fading out
  slides:false      // 4 welcome slides, shown once per device (set true to enable)
};

/* Splash screen: shown on every app launch, then fades into the app */
function splash(autoNext){
  var s=$('splash');
  if(!s)return;
  s.style.display='none';void s.offsetWidth;s.style.display='flex';s.classList.remove('off');
  setTimeout(function(){s.classList.add('off');setTimeout(function(){s.style.display='none';if(autoNext)window.location.assign(window.APP.base+'/login')},600)},ONBOARDING.splashMs);
}
$('onbr').onclick=function(){splash(false)};   /* "replay splash" button in the account tab */

/* Welcome slides (optional). Enable from ONBOARDING.slides -> true */
var oi=0,tx=null,
OB=[['','أهلاً بيك في خدمتي','تطبيق اجتماع الشباب، سجّل حسابك وكمّل بياناتك وانضم لنا.'],
['📷','كود حضورك','كل مرة تحضر وتعرض كودك على الخادم بتاخد طايو.'],
['📖','إصحاح وتحدي كل يوم','اقرأ إصحاح اليوم وحل الأسئلة، واكسب طايو مرة في اليوم.'],
['🏆','رتب ومتجر','الطايو بتاعك بيوصلك لرتب من برونزي لحد كراون، وتزيّن بيها تطبيقك من المتجر.']];
function slidesSeen(){try{return localStorage.getItem('kh_onb')==='1'}catch(e){return false}}
function slidesDone(){try{localStorage.setItem('kh_onb','1')}catch(e){}screen('app')}
function obDraw(){
  var o=OB[oi],last=oi===OB.length-1;
  $('ost').innerHTML=(oi===0?'<img src="'+((window.APP&&APP.img)||'/assets/img')+'/logo-480.webp" alt="">':'<div class="ill">'+o[0]+'</div>')+'<h1>'+o[1]+'</h1><p>'+o[2]+'</p>';
  $('odots').innerHTML=OB.map(function(_,k){return'<i'+(k===oi?' class="on"':'')+'></i>'}).join('');
  $('onx').textContent=last?'يلا نبدأ':'التالي';$('osk').style.visibility=last?'hidden':'visible';
}
function slidesMount(){
  if($('s-onb'))return;
  var s=document.createElement('section');s.className='scr';s.id='s-onb';
  s.innerHTML='<div class="onb"><button class="sk" id="osk">تخطي</button><div class="osl" id="ost"></div><div class="dots" id="odots"></div><button class="btn" id="onx">التالي</button></div>';
  document.body.insertBefore(s,$('s-app'));
  $('onx').onclick=function(){if(oi<OB.length-1){oi++;obDraw()}else slidesDone()};
  $('osk').onclick=slidesDone;
  s.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  s.addEventListener('touchend',function(e){
    if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)<50)return;
    if(dx<0&&oi<OB.length-1){oi++;obDraw()}else if(dx>0&&oi>0){oi--;obDraw()}
  },{passive:true});
}

/* Runs the onboarding steps in order (called from js/main.js) */
function onboardingStart(){
  if(!$('splash')){screen('app');view('home');return}
  if(ONBOARDING.slides&&!slidesSeen()){slidesMount();obDraw();screen('onb')}
  if(ONBOARDING.splash)splash(true);
}
