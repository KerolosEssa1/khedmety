@extends('layouts.auth')

@section('title', 'إعادة تعيين كلمة السر')

@section('content')
<div class="auth-wrap">
  <div class="auth-brand">
    <img class="auth-logo" src="{{ asset('assets/img/logo-192.webp') }}" alt="شعار خدمتي">
    <h1>خدمتي</h1>
    <p>اجتماع الشباب</p>
  </div>

  <div class="auth-card">
    <h2>كلمة سر جديدة</h2>
    <p class="auth-desc">اختر كلمة سر قوية لحسابك</p>

    <form method="POST" action="{{ route('password.update') }}">
      @csrf
      <input type="hidden" name="token" value="{{ $token }}">
      <div class="field">
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" value="{{ $email ?? old('email') }}" readonly required>
        @error('email')<p class="error">{{ $message }}</p>@enderror
      </div>
      <div class="field">
        <label for="password">كلمة السر الجديدة</label>
        <div class="input-icon">
          <input id="password" name="password" type="password" autocomplete="new-password" placeholder="كلمة السر الجديدة" required autofocus @if ($passwordRules ?? null) passwordrules="{{ $passwordRules }}" @endif>
          <button type="button" data-password-toggle="password">إظهار</button>
        </div>
        @error('password')<p class="error">{{ $message }}</p>@enderror
      </div>
      <div class="field">
        <label for="password_confirmation">تأكيد كلمة السر</label>
        <div class="input-icon">
          <input id="password_confirmation" name="password_confirmation" type="password" autocomplete="new-password" placeholder="تأكيد كلمة السر" required @if ($passwordRules ?? null) passwordrules="{{ $passwordRules }}" @endif>
          <button type="button" data-password-toggle="password_confirmation">إظهار</button>
        </div>
        @error('password_confirmation')<p class="error">{{ $message }}</p>@enderror
      </div>
      <div class="auth-actions">
        <button class="btn block" type="submit">إعادة تعيين كلمة السر</button>
      </div>
    </form>
  </div>
</div>
@endsection
