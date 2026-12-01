@extends('layouts.auth')

@section('title', 'إنشاء حساب')

@section('content')
<div class="auth-wrap">
  <div class="auth-brand">
    <img class="auth-logo" src="{{ asset('assets/img/logo-192.webp') }}" alt="شعار خدمتي">
    <h1>خدمتي</h1>
    <p>اجتماع الشباب</p>
  </div>

  <div class="auth-card">
    <h2>إنشاء حساب جديد</h2>
    <p class="auth-desc">أنشئ حسابك للانضمام إلى خدمتي</p>

    <form data-ui-form data-message="هذه واجهة عرض فقط، لم يتم إنشاء أي حساب." novalidate onsubmit="return false;">
      <div class="field">
        <label for="name">الاسم الكامل</label>
        <input id="name" name="name" type="text" autocomplete="name" placeholder="الاسم الكامل" required tabindex="1">
      </div>

      <div class="field">
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" placeholder="name@mail.com" required tabindex="2">
      </div>

      <div class="field">
        <div class="field-head">
          <label for="password">كلمة السر</label>
        </div>
        <div class="input-icon">
          <input id="password" name="password" type="password" autocomplete="new-password" placeholder="كلمة السر" required tabindex="3" @if ($passwordRules ?? null) passwordrules="{{ $passwordRules }}" @endif>
          <button type="button" data-password-toggle="password" tabindex="6">إظهار</button>
        </div>
      </div>

      <div class="field">
        <div class="field-head">
          <label for="password_confirmation">تأكيد كلمة السر</label>
        </div>
        <div class="input-icon">
          <input id="password_confirmation" name="password_confirmation" type="password" autocomplete="new-password" placeholder="تأكيد كلمة السر" required tabindex="4">
          <button type="button" data-password-toggle="password_confirmation" tabindex="7">إظهار</button>
        </div>
      </div>

      <div class="auth-actions">
        <button class="btn block" type="submit" tabindex="5">إنشاء الحساب</button>
      </div>
    </form>

    <div class="auth-alt">
      لديك حساب بالفعل؟ <a class="link" href="{{ route('login') }}" tabindex="6">تسجيل الدخول</a>
    </div>
    <p class="auth-note">واجهة تجريبية فقط، لا توجد عملية تسجيل حقيقية.</p>
  </div>
</div>
@endsection
