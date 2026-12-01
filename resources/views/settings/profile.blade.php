@extends('layouts.portal')

@section('title', 'إعدادات الملف الشخصي')

@section('breadcrumb')
<div class="breadcrumb"><a href="{{ route('profile.edit') }}">إعدادات الملف الشخصي</a></div>
@endsection

@section('content')
<div class="stack">
  <div class="page-heading">
    <h2>الملف الشخصي</h2>
    <p>حدّث اسمك وبريدك الإلكتروني.</p>
  </div>

  <section class="section">
    @if (($status ?? null) === 'verification-link-sent')
      <div class="status" style="margin-bottom:16px">تم إرسال رابط تحقق جديد إلى بريدك الإلكتروني.</div>
    @endif

    <form method="POST" action="{{ route('profile.update') }}">
      @csrf
      @method('PATCH')

      <div>
        <label for="name">الاسم</label>
        <input id="name" name="name" type="text" value="{{ old('name', auth()->user()->name ?? '') }}" autocomplete="name" required>
        @error('name')<p class="error">{{ $message }}</p>@enderror
      </div>

      <div>
        <label for="email">البريد الإلكتروني</label>
        <input id="email" name="email" type="email" value="{{ old('email', auth()->user()->email ?? '') }}" autocomplete="username" required>
        @error('email')<p class="error">{{ $message }}</p>@enderror
      </div>

      @if (($mustVerifyEmail ?? false) && auth()->user()->email_verified_at === null)
        <div class="warning" style="margin-top:16px">
          <p>بريدك الإلكتروني غيرmuثّق.</p>
          <form method="POST" action="{{ route('verification.send') }}" style="margin-top:8px">
            @csrf
            <button class="btn ghost small" type="submit">إعادة إرسال رابط التحقق</button>
          </form>
        </div>
      @endif

      <div class="form-actions">
        <button class="btn" type="submit" data-test="update-profile-button">حفظ التغييرات</button>
      </div>
    </form>
  </section>

  <section class="section">
    <h3>حذف الحساب</h3>
    <p class="desc">سيتم حذف حسابك وبياناته نهائيًا.</p>
    <div class="warning">يرجى إدخال كلمة المرور الحالية لتأكيد الحذف.</div>

    <form method="POST" action="{{ route('profile.destroy') }}" style="margin-top:14px">
      @csrf
      @method('DELETE')
      <div>
        <label for="delete_password">كلمة المرور الحالية</label>
        <div class="input-icon">
          <input id="delete_password" name="password" type="password" autocomplete="current-password" placeholder="كلمة المرور الحالية" required>
          <button type="button" data-password-toggle="delete_password">إظهار</button>
        </div>
        @error('password')<p class="error">{{ $message }}</p>@enderror
      </div>
      <div class="form-actions">
        <button class="btn danger" type="submit">حذف الحساب</button>
      </div>
    </form>
  </section>
</div>
@endsection
