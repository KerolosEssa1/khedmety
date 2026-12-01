{{-- TODO(backend): الاسم (#uname) والسنة (#uyr) والصورة (#hav) ورصيد الطايو (#pts) والرتبة (#rk) والسلسلة (#stk) وآية اليوم وكود الـ QR بتتملى من JS من بيانات تجريبية. استبدلها بقيم من $youth (Blade) أو من API. --}}
<div class="view on" id="v-home">
    <div class="gl"></div>
    <div class="hello"><button class="hav" data-v="shop" aria-label="تغيير الصورة"><span id="hav">👤</span><i>+</i></button>
      <div class="hw"><small>سلام ونعمة</small><b id="uname">اسم الشاب</b><div class="hr"><em id="uyr">السنة</em></div></div>
      <div class="pcol"><div class="ppill"><span class="coin">🪙</span><b id="pts">0</b><span>طايو</span></div><div class="stk" id="stk"></div></div></div>
    <div class="card pts" id="ptsbox" data-v="ranks" role="button" tabindex="0" style="cursor:pointer">
      <div class="rank"><div style="display:flex;gap:10px;align-items:center;justify-content:flex-start"><div><small>رتبتك ‹</small><b id="rk"></b></div><span class="gem"></span></div>
      <div class="bar" style="margin-top:8px"><i id="rkfill"></i></div><small id="rknext" style="color:var(--mute);font-size:12px"></small></div></div>
    <div class="card verse"><small>آية اليوم</small><p>نص الآية يظهر هنا</p><small>(المرجع)</small></div>
    <div class="card qr"><svg id="qr" viewBox="0 0 25 25" shape-rendering="crispEdges" aria-label="QR الحضور"></svg><div><b>كود الحضور</b><p>اعرضه على الخادم عند الدخول، وكل حضور بيديك +10 طايو.</p></div></div>
    <h2>إصحاح اليوم</h2>
    <button class="card go" data-v="chap"><div><small>حل الكويز واكسب طايو</small><b id="chtitle">اسم الإصحاح</b></div><span>▶</span></button>
    
  </div>
