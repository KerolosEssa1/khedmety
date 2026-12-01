@extends('layouts.portal')

@section('title', 'إعدادات المظهر')

@section('breadcrumb')
<div class="breadcrumb"><a href="{{ route('appearance.edit') }}">إعدادات المظهر</a></div>
@endsection

@section('content')
<div class="stack">
  <div class="page-heading">
    <h2>إعدادات المظهر</h2>
    <p>اختر المظهر المناسب لك على هذا الجهاز.</p>
  </div>

  <section class="section">
    <div class="tabs" role="group" aria-label="المظهر">
      <button class="tab {{ ($appearance ?? 'system') === 'light' ? 'active' : '' }}" type="button" data-appearance="light" aria-pressed="{{ ($appearance ?? 'system') === 'light' ? 'true' : 'false' }}">فاتح</button>
      <button class="tab {{ ($appearance ?? 'system') === 'dark' ? 'active' : '' }}" type="button" data-appearance="dark" aria-pressed="{{ ($appearance ?? 'system') === 'dark' ? 'true' : 'false' }}">داكن</button>
      <button class="tab {{ ($appearance ?? 'system') === 'system' ? 'active' : '' }}" type="button" data-appearance="system" aria-pressed="{{ ($appearance ?? 'system') === 'system' ? 'true' : 'false' }}">حسب النظام</button>
    </div>
    <p class="note" style="margin-top:12px">يُحفظ الاختيار محليًا على هذا الجهاز ولا يتطلب حفظًا في الخادم.</p>
  </section>
</div>
@endsection
