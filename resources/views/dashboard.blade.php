@extends('layouts.portal')

@section('title', 'لوحة التحكم المركزية')

@section('breadcrumb')
<div class="breadcrumb"><a href="{{ route('dashboard') }}">لوحة التحكم</a><span>/</span><span id="dash-current-section">نظرة عامة</span></div>
@endsection

@php
$modules = [
    ['slug' => 'home', 'label' => 'الرئيسية', 'icon' => '🏠', 'description' => 'ملخص لوحة الخدام والوصول السريع.'],
    ['slug' => 'att', 'label' => 'التحضير', 'icon' => '✅', 'description' => 'تسجيل الحضور والغياب وحالة اليوم.'],
    ['slug' => 'req', 'label' => 'الطلبات', 'icon' => '📥', 'description' => 'مراجعة طلبات الانضمام الجديدة.'],
    ['slug' => 'youth', 'label' => 'الشباب والطايو', 'icon' => '👥', 'description' => 'بيانات الشباب والنقاط والمجموعات.'],
    ['slug' => 'posts', 'label' => 'المنشورات', 'icon' => '📰', 'description' => 'إعداد المنشورات والتنبيهات.'],
    ['slug' => 'chap', 'label' => 'الإصحاح', 'icon' => '📖', 'description' => 'محتوى الإصحاح وأسئلة الكويز.'],
    ['slug' => 'fup', 'label' => 'الافتقاد', 'icon' => '📞', 'description' => 'متابعة الغائبين وإرسال رسائل الواتساب.'],
    ['slug' => 'stats', 'label' => 'الإحصائيات', 'icon' => '📊', 'description' => 'مؤشرات الحضور والطايو والمجموعات.'],
    ['slug' => 'bday', 'label' => 'الأعياد', 'icon' => '🎂', 'description' => 'أعياد الميلاد القادمة.'],
    ['slug' => 'set', 'label' => 'إعدادات الخدام', 'icon' => '⚙️', 'description' => 'إعدادات لوحة الخدام والخدام.'],
    ['slug' => 'codes', 'label' => 'أكواد الدخول', 'icon' => '🔑', 'description' => 'أكواد تفعيل حسابات الشباب.'],
];

$roles = [
    ['slug' => 'super_admin', 'label' => 'مشرف عام', 'description' => 'صلاحية كاملة على لوحة التحكم ولوحة الخدام.'],
    ['slug' => 'dashboard_admin', 'label' => 'مدير النظام', 'description' => 'يدير الوحدات والصلاحيات والإعدادات العامة.'],
    ['slug' => 'servant', 'label' => 'خادم', 'description' => 'ينفذ مهام لوحة الخدام دون إدارة النظام.'],
    ['slug' => 'viewer', 'label' => 'مشاهد', 'description' => 'اطلاع فقط على التقارير والمؤشرات.'],
];

$permissions = [
    ['slug' => 'dashboard.view', 'label' => 'عرض لوحة التحكم', 'group' => 'dashboard', 'action' => 'view'],
    ['slug' => 'admin.modules.manage', 'label' => 'إدارة وحدات الخدام', 'group' => 'dashboard', 'action' => 'manage'],
    ['slug' => 'access.manage', 'label' => 'إدارة الصلاحيات والمستخدمين', 'group' => 'dashboard', 'action' => 'manage'],
    ['slug' => 'system.settings.manage', 'label' => 'إعدادات النظام', 'group' => 'dashboard', 'action' => 'manage'],
    ['slug' => 'system.monitor.view', 'label' => 'عرض المراقبة والسجل', 'group' => 'dashboard', 'action' => 'view'],
];

foreach ($modules as $module) {
    $permissions[] = [
        'slug' => 'admin.module.'.$module['slug'].'.view',
        'label' => 'عرض وحدة: '.$module['label'],
        'group' => 'admin',
        'action' => 'view',
    ];
}

$dashboardConfig = [
    'adminUrl' => route('admin.home'),
    'modules' => $modules,
    'roles' => $roles,
    'permissions' => $permissions,
    'defaults' => [
        'attendancePoints' => 10,
        'quizPoints' => 10,
        'followUpWeeks' => 2,
        'whatsapp' => 'سلام ونعمة، نذكرك باجتماع الشباب هذا الأسبوع.',
        'groups' => ['خريجين', 'أولى', 'تانية', 'تالتة', 'رابعة'],
    ],
];
@endphp

@section('content')
<div class="stack">
  <div class="page-heading">
    <h2>مرحبًا بعودتك، {{ auth()->user()->name ?? 'مستخدم' }}</h2>
    <p>لوحة التحكم المركزية لإدارة الوصول إلى واجهات خدمتي ولوحة الخدام.</p>
  </div>

  @include('dashboard.components.nav')

  <section class="dash-view on" id="dash-view-overview">
    <div class="dash-grid four">
      <div class="dash-stat"><span>وحدات مفعّلة</span><b id="dash-enabled-count">11</b></div>
      <div class="dash-stat"><span>وحدات ظاهرة</span><b id="dash-visible-count">11</b></div>
      <div class="dash-stat"><span>أدوار النظام</span><b id="dash-role-count">4</b></div>
      <div class="dash-stat"><span>مستخدمون</span><b id="dash-user-count">2</b></div>
    </div>

    <div class="grid-2">
      <div class="section">
        <div class="dash-head">
          <div><h3>الوصول السريع</h3><p>انتقل إلى الواجهة المطلوبة دون تغيير مسارات التطبيق.</p></div>
        </div>
        <div class="dash-actions" style="margin-top:14px">
          <a class="btn" href="{{ route('admin.home') }}">فتح لوحة الخدام</a>
          <a class="btn ghost" href="{{ route('home') }}">واجهة الشباب</a>
          <a class="btn ghost" href="{{ route('profile.edit') }}">الملف الشخصي</a>
        </div>
      </div>

      <div class="section">
        <div class="dash-head">
          <div><h3>حالة الواجهات</h3><p>جاهزية الواجهات قبل ربط البيانات الخلفية.</p></div>
        </div>
        <div class="stack-sm" style="margin-top:14px">
          <div class="row"><div class="row-main"><div class="row-title">واجهة الشباب</div><div class="row-meta">/ و /youth محفوظتان بالكامل</div></div><span class="dash-pill">تعمل</span></div>
          <div class="row"><div class="row-main"><div class="row-title">لوحة الخدام</div><div class="row-meta">/admin تعمل دون تعديل في هذه المرحلة</div></div><span class="dash-pill">جاهزة</span></div>
          <div class="row"><div class="row-main"><div class="row-title">ربط البيانات والصلاحيات</div><div class="row-meta">مرحلة لاحقة بعد الموافقة</div></div><span class="dash-pill off">مُعد مسبقًا</span></div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="dash-head">
        <div><h3>تغطية الوحدات</h3><p>نسبة وحدات لوحة الخدام المفعّلة من واجهة التحكم.</p></div>
      </div>
      <div class="dash-progress" style="margin-top:14px"><i id="dash-module-progress"></i></div>
    </div>
  </section>

  <section class="dash-view" id="dash-view-modules">
    <div class="section">
      <div class="dash-head">
        <div><h3>إدارة وحدات لوحة الخدام</h3><p>تفعيل وإخفاء وترتيب الوحدات التي سيتم ربطها بالواجهة التشغيلية لاحقًا.</p></div>
      </div>
      <div class="notice" style="margin-top:12px">واجهة تحضيرية فقط؛ لا تؤثر التغييرات على لوحة الخدام نفسها في هذه المرحلة.</div>
      <div class="dash-toolbar" style="margin-top:14px">
        <input id="dash-module-search" type="search" placeholder="ابحث عن وحدة...">
        <button type="button" class="dash-chip active" data-module-filter="all">الكل</button>
        <button type="button" class="dash-chip" data-module-filter="enabled">مفعّلة</button>
        <button type="button" class="dash-chip" data-module-filter="disabled">متوقفة</button>
        <button type="button" class="dash-chip" data-module-filter="visible">ظاهرة</button>
        <button type="button" class="btn ghost small" data-module-bulk="enable">تفعيل الكل</button>
        <button type="button" class="btn ghost small" data-module-bulk="disable">تعطيل الكل</button>
        <button type="button" class="btn small" data-save-modules>حفظ الترتيب</button>
      </div>
      <div id="dash-modules-list" class="dash-module"></div>
    </div>
  </section>

  <section class="dash-view" id="dash-view-access">
    <div class="notice">مصفوفة صلاحيات تجهيزية لربطها لاحقًا بالحماية الخلفية على مستوى المسارات والوحدات.</div>
    <div id="dash-access-list" class="grid-2"></div>
  </section>

  <section class="dash-view" id="dash-view-users">
    <div class="grid-2">
      <div class="section">
        <div class="dash-head">
          <div><h3>المستخدمون والخدام</h3><p>قائمة تجريبية لإدارة حسابات الوصول.</p></div>
        </div>
        <div class="dash-table-wrap">
          <table class="dash-table" style="margin-top:14px">
            <thead><tr><th>الاسم</th><th>الإيميل</th><th>الدور</th><th>إجراء</th></tr></thead>
            <tbody id="dash-users-body"></tbody>
          </table>
        </div>
      </div>
      <div class="section">
        <div class="dash-head">
          <div><h3>إضافة مستخدم</h3><p>تُحفظ الإضافة محليًا في المتصفح للعرض فقط.</p></div>
        </div>
        <form id="dash-user-form" class="dash-form" style="margin-top:14px">
          <label for="dash-user-name">الاسم</label>
          <input id="dash-user-name" name="name" type="text" placeholder="اسم المستخدم" required>
          <label for="dash-user-email">الإيميل</label>
          <input id="dash-user-email" name="email" type="email" placeholder="name@example.com" required>
          <label for="dash-user-role">الدور</label>
          <select id="dash-user-role" name="role">
            @foreach ($roles as $role)
              <option value="{{ $role['slug'] }}">{{ $role['label'] }}</option>
            @endforeach
          </select>
          <div><button class="btn" type="submit">إضافة المستخدم</button></div>
        </form>
      </div>
    </div>
  </section>

  <section class="dash-view" id="dash-view-settings">
    <div class="notice">إعدادات مركزية محضّرة لتصبح مصدر القيم في لوحة الخدام بعد ربطها بالقاعدة البيانات.</div>
    <form id="dash-settings-form" class="section dash-form">
      <div class="grid-2">
        <div>
          <label for="dash-attendance-points">طايو كل حضور</label>
          <input id="dash-attendance-points" name="attendance_points" type="number" min="0" value="10">
        </div>
        <div>
          <label for="dash-quiz-points">طايو كويز الإصحاح</label>
          <input id="dash-quiz-points" name="quiz_points" type="number" min="0" value="10">
        </div>
        <div>
          <label for="dash-followup-weeks">أسابيع الافتقاد</label>
          <input id="dash-followup-weeks" name="followup_weeks" type="number" min="1" value="2">
        </div>
        <div>
          <label for="dash-groups">المجموعات</label>
          <input id="dash-groups" name="groups" type="text" placeholder="خريجين، أولى، تانية">
        </div>
      </div>
      <label for="dash-whatsapp-message">رسالة الواتساب الافتراضية</label>
      <textarea id="dash-whatsapp-message" name="whatsapp">سلام ونعمة، نذكرك باجتماع الشباب هذا الأسبوع.</textarea>
      <div class="form-actions">
        <button class="btn" type="submit">حفظ الإعدادات</button>
        <button class="btn ghost" type="button" data-reset-settings>استعادة الافتراضي</button>
      </div>
    </form>
  </section>

  <section class="dash-view" id="dash-view-monitor">
    <div class="grid-3">
      <div class="section">
        <div class="dash-head"><div><h3>فحص المسارات</h3><p>المسارات الأساسية بعد الترقية.</p></div></div>
        <div class="stack-sm" style="margin-top:14px">
          <div class="row"><div class="row-main"><div class="row-title">/dashboard</div><div class="row-meta">لوحة التحكم المركزية</div></div><span class="dash-pill">محفوظ</span></div>
          <div class="row"><div class="row-main"><div class="row-title">/admin</div><div class="row-meta">لوحة الخدام</div></div><span class="dash-pill">محفوظ</span></div>
          <div class="row"><div class="row-main"><div class="row-title">/youth</div><div class="row-meta">واجهة الشباب</div></div><span class="dash-pill">محفوظ</span></div>
        </div>
      </div>
      <div class="section">
        <div class="dash-head"><div><h3>مصادر البيانات</h3><p>الحالة الحالية قبل ربط الباك إند.</p></div></div>
        <div class="stack-sm" style="margin-top:14px">
          <div class="row"><div class="row-main"><div class="row-title">وحدات الخدام</div><div class="row-meta">تعريفات Components + localStorage</div></div><span class="dash-pill">جاهز</span></div>
          <div class="row"><div class="row-main"><div class="row-title">الصلاحيات والمستخدمون</div><div class="row-meta">مصفوفة تجريبية محلية</div></div><span class="dash-pill off">للربط</span></div>
          <div class="row"><div class="row-main"><div class="row-title">الإحصائيات</div><div class="row-meta">قابلة للربط بجداول لاحقة</div></div><span class="dash-pill off">للربط</span></div>
        </div>
      </div>
      <div class="section">
        <div class="dash-head"><div><h3>ملاحظة التنفيذ</h3><p>ما تم تنفيذه وما لم يتم تنفيذه.</p></div></div>
        <div class="notice" style="margin-top:14px">تم ترقية صفحة لوحة التحكم الحالية فقط. لم يتم إنشاء مسار ثانٍ، ولم يتم تعديل واجهتي الشباب والخدم.</div>
      </div>
    </div>

    <div class="section">
      <div class="dash-head">
        <div><h3>سجل النشاط</h3><p>آخر التغييرات التي تتم من داخل لوحة التحكم.</p></div>
      </div>
      <div id="dash-activity-list" class="dash-log" style="margin-top:14px"></div>
    </div>
  </section>
</div>
@endsection

@push('styles')
<link rel="stylesheet" href="{{ asset('assets/css/dashboard/app.css') }}">
@endpush

@push('scripts')
<script>
window.DASH_CONFIG = @json($dashboardConfig);
</script>
<script src="{{ asset('assets/js/dashboard/app.js') }}" defer></script>
@endpush
