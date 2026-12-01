@extends('layouts.auth')

@section('title', 'استعادة كلمة السر')

@section('content')
<div class="auth-wrap">
  <div class="auth-brand">
    <img class="auth-logo" src="{{ asset('assets/img/logo-192.webp') }}" alt="شعار خدمتي">
    <h1>خدمتي</h1>
    <p>اجتماع الشباب</p>
  </div>

  <div class="auth-card">
    <h2>نسيت كلمة السر؟</h2>
    <p class="auth-desc">أدخل بريدك الإلكتروني وسنرسل رابط إعادة التعيين</p>

    @if ($status ?? null)
      <div class="status">{{ $status }}</div>
    @endif

    <form method="POST" action="{{ route('password.email') }}">
      @csrf
      <div class="field">
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" value="{{ old('email') }}" autocomplete="email" placeholder="name@mail.com" required autofocus>
        @error('email')<p class="error">{{ $message }}</p>@enderror
      </div>
      <div class="auth-actions">
        <button class="btn block" type="submit">إرسال رابط إعادة التعيين</button>
      </div>
    </form>

    <div class="auth-alt"><a class="link" href="{{ route('login') }}">العودة إلى تسجيل الدخول</a></div>
  </div>
</div>
@endsection
