@extends('layouts.auth')

@section('title', 'تأكيد البريد الإلكتروني')

@section('content')
<div class="auth-wrap">
  <div class="auth-brand">
    <img class="auth-logo" src="{{ asset('assets/img/logo-192.webp') }}" alt="شعار خدمتي">
    <h1>خدمتي</h1>
    <p>اجتماع الشباب</p>
  </div>

  <div class="auth-card">
    <h2>تأكيد البريد الإلكتروني</h2>
    <p class="auth-desc">يرجى تأكيد بريدك الإلكتروني قبل المتابعة</p>

    @if (($status ?? null) === 'verification-link-sent')
      <div class="status">تم إرسال رابط تحقق جديد إلى بريدك الإلكتروني.</div>
    @endif

    <form method="POST" action="{{ route('verification.send') }}">
      @csrf
      <button class="btn block" type="submit">إعادة إرسال رابط التحقق</button>
    </form>

    <form method="POST" action="{{ route('logout') }}">
      @csrf
      <button class="btn ghost block" type="submit">تسجيل الخروج</button>
    </form>
  </div>
</div>
@endsection
