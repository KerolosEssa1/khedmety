{{-- TODO(backend): المنشورات (#plist) من JS. منشور الشاب الجديد لازم يتبعت بـ POST ويتعلّم pending. --}}
<div class="view" id="v-posts"><div class="post-head"><h2>المنشورات</h2><button class="btn post-new" id="np">＋ منشور جديد</button></div>
    <div class="card" id="npc" style="display:none"><textarea id="npt" placeholder="اكتب منشورك…"></textarea><input type="file" id="npf" accept="image/*"><div id="npp"></div><p class="note post-note">منشورك هيظهر للكل بعد موافقة الخادم.</p><div class="post-compose-actions"><button class="btn" id="npb">نشر</button><button class="btn ghost" id="npx">إلغاء</button></div></div>
    <div id="plist"></div></div>
