{{-- TODO(backend): نص الإصحاح (#rd) والأسئلة (#qz) بتتبني من JS. الأفضل نص الإصحاح من السيرفر وتصحيح الكويز بـ POST (الإجابات الصح ما تتبعتش للمتصفح). --}}
<div class="view" id="v-chap">
    <h2 id="chh"></h2>
    <div id="ctext"><div class="card" id="rd"><p style="font-size:17px;line-height:2">نص الإصحاح يظهر هنا، ويضيفه الخادم من لوحة الخدام.</p></div><button class="btn" id="tonext">ابدأ الاختبار</button></div>
    <div id="cquiz" style="display:none"><div id="qz"></div></div>
  </div>
