@extends('layouts.auth')

@section('title', 'تسجيل الدخول')

@section('content')
<div class="auth-wrap">
  <div class="auth-brand">
    <img class="auth-logo" src="{{ asset('assets/img/logo-192.webp') }}" alt="شعار خدمتي">
    <h1>خدمتي</h1>
    <p>اجتماع الشباب</p>
  </div>

  <div class="auth-card">
    <h2>تسجيل الدخول إلى حسابك</h2>
    <p class="auth-desc">أدخل بريدك الإلكتروني وكلمة المرور لتسجيل الدخول</p>

    @if ($status ?? null)
      <div class="status">{{ $status }}</div>
    @endif

    <form data-ui-form data-ui-redirect="{{ route('youth.app') }}" novalidate onsubmit="return false;">
      <div class="field">
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" placeholder="name@mail.com" required tabindex="1">
      </div>

      <div class="field">
        <div class="field-head">
          <label for="password">كلمة السر</label>
          @if ($canResetPassword ?? true)
            <a class="link" href="{{ route('password.request') }}" tabindex="5">نسيت كلمة السر؟</a>
          @endif
        </div>
        <div class="input-icon">
          <input id="password" name="password" type="password" autocomplete="current-password" placeholder="كلمة السر" required tabindex="2">
          <button type="button" data-password-toggle="password" tabindex="6">إظهار</button>
        </div>
      </div>

      <label class="checkbox-row" for="remember">
        <input id="remember" name="remember" type="checkbox" tabindex="3">
        تذكّرني
      </label>

      <div class="auth-actions">
        <button class="btn block" type="submit" tabindex="4">تسجيل الدخول</button>
      </div>
    </form>

    <div class="auth-alt">
      ليس لديك حساب؟ <a class="link" href="{{ route('register') }}" tabindex="5">إنشاء حساب</a>
    </div>
    <p class="auth-note">واجهة تجريبية فقط، لا توجد عملية دخول حقيقية.</p>
  </div>
</div>
@endsection
