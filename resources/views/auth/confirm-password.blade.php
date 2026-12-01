@extends('layouts.auth')

@section('title', 'تأكيد كلمة المرور')

@section('content')
<div class="auth-wrap">
  <div class="auth-brand">
    <img class="auth-logo" src="{{ asset('assets/img/logo-192.webp') }}" alt="شعار خدمتي">
    <h1>خدمتي</h1>
    <p>اجتماع الشباب</p>
  </div>

  <div class="auth-card">
    <h2>تأكيد كلمة المرور</h2>
    <p class="auth-desc">يرجى تأكيد كلمة المرور للمتابعة</p>

    @if (Laravel\Fortify\Features::canManagePasskeys())
      <button class="btn ghost block" type="button" data-passkey data-passkey-options="{{ route('passkey.confirm-options') }}" data-passkey-submit="{{ route('passkey.confirm') }}" data-redirect="{{ route('dashboard') }}">تأكيد باستخدام مفتاح المرور</button>
      <div class="auth-separator">أو</div>
    @endif

    <form method="POST" action="{{ route('password.confirm.store') }}">
      @csrf
      <div class="field">
        <label for="password">كلمة المرور</label>
        <div class="input-icon">
          <input id="password" name="password" type="password" autocomplete="current-password" placeholder="كلمة المرور" required autofocus>
          <button type="button" data-password-toggle="password">إظهار</button>
        </div>
        @error('password')<p class="error">{{ $message }}</p>@enderror
      </div>
      <button class="btn block" type="submit">تأكيد</button>
    </form>
  </div>
</div>
@endsection
