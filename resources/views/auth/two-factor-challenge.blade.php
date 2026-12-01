@extends('layouts.auth')

@section('title', 'التحقق بخطوتين')

@section('content')
<div class="auth-wrap">
  <div class="auth-brand">
    <img class="auth-logo" src="{{ asset('assets/img/logo-192.webp') }}" alt="شعار خدمتي">
    <h1>خدمتي</h1>
    <p>اجتماع الشباب</p>
  </div>

  <div class="auth-card">
    <h2>التحقق بخطوتين</h2>
    <p class="auth-desc">أدخل رمز التحقق أو أحد رموز الاستعادة</p>

    <form method="POST" action="{{ route('two-factor.login.store') }}">
      @csrf
      <div class="field">
        <label for="code">رمز التحقق</label>
        <input class="otp-input" id="code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" required autofocus>
        @error('code')<p class="error">{{ $message }}</p>@enderror
      </div>
      <button class="btn block" type="submit">متابعة</button>
    </form>

    <details class="auth-card" style="margin-top:14px;box-shadow:none">
      <summary class="link" style="cursor:pointer">استخدام رمز استعادة</summary>
      <form method="POST" action="{{ route('two-factor.login.store') }}" style="margin-top:12px">
        @csrf
        <div class="field">
          <label for="recovery_code">رمز الاستعادة</label>
          <input id="recovery_code" name="recovery_code" type="text" autocomplete="off" placeholder="رمز الاستعادة" required>
          @error('recovery_code')<p class="error">{{ $message }}</p>@enderror
        </div>
        <button class="btn block" type="submit">متابعة</button>
      </form>
    </details>
  </div>
</div>
@endsection
