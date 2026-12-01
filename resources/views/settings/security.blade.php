@extends('layouts.portal')

@section('title', 'إعدادات الأمان')

@section('breadcrumb')
<div class="breadcrumb"><a href="{{ route('security.edit') }}">إعدادات الأمان</a></div>
@endsection

@section('content')
<div class="stack">
  <div class="page-heading">
    <h2>تحديث كلمة المرور</h2>
    <p>استخدم كلمة مرور طويلة وعشوائية لحماية حسابك.</p>
  </div>

  <section class="section">
    <form method="POST" action="{{ route('user-password.update') }}">
      @csrf
      @method('PUT')

      <div>
        <label for="current_password">كلمة المرور الحالية</label>
        <div class="input-icon">
          <input id="current_password" name="current_password" type="password" autocomplete="current-password" placeholder="كلمة المرور الحالية" required>
          <button type="button" data-password-toggle="current_password">إظهار</button>
        </div>
        @error('current_password')<p class="error">{{ $message }}</p>@enderror
      </div>

      <div>
        <label for="password">كلمة المرور الجديدة</label>
        <div class="input-icon">
          <input id="password" name="password" type="password" autocomplete="new-password" placeholder="كلمة المرور الجديدة" required @if ($passwordRules ?? null) passwordrules="{{ $passwordRules }}" @endif>
          <button type="button" data-password-toggle="password">إظهار</button>
        </div>
        @error('password')<p class="error">{{ $message }}</p>@enderror
      </div>

      <div>
        <label for="password_confirmation">تأكيد كلمة المرور الجديدة</label>
        <div class="input-icon">
          <input id="password_confirmation" name="password_confirmation" type="password" autocomplete="new-password" placeholder="تأكيد كلمة المرور" required @if ($passwordRules ?? null) passwordrules="{{ $passwordRules }}" @endif>
          <button type="button" data-password-toggle="password_confirmation">إظهار</button>
        </div>
        @error('password_confirmation')<p class="error">{{ $message }}</p>@enderror
      </div>

      <div class="form-actions">
        <button class="btn" type="submit" data-test="update-password-button">حفظ كلمة المرور</button>
      </div>
    </form>
  </section>

  @if ($canManageTwoFactor ?? false)
    <div class="divider"></div>
    <section class="section">
      <h3>المصادقة الثنائية</h3>
      <p class="desc">أضف طبقة حماية إضافية إلى حسابك.</p>

      @if ($twoFactorEnabled ?? false)
        <div class="notice"><span class="badge">مفعّلة</span> المصادقة الثنائية مفعّلة على حسابك.</div>
        <div class="row-actions" style="margin-top:14px">
          <button class="btn ghost" type="button" data-recovery-codes data-recovery-codes="{{ route('two-factor.recovery-codes') }}">عرض رموز الاستعادة</button>
          <form method="POST" action="{{ route('two-factor.disable') }}">
            @csrf
            @method('DELETE')
            <button class="btn danger" type="submit">تعطيل المصادقة الثنائية</button>
          </form>
        </div>
      @else
        <p class="note">@if ($requiresConfirmation ?? false) ستحتاج إلى تأكيد الإعداد برمز التحقق. @endif</p>
        <button class="btn" type="button" data-two-factor-enable data-two-factor-enable="{{ route('two-factor.enable') }}" data-qr-code="{{ route('two-factor.qr-code') }}" data-secret-key="{{ route('two-factor.secret-key') }}" data-two-factor-confirm="{{ route('two-factor.confirm') }}">تفعيل المصادقة الثنائية</button>
      @endif
    </section>
  @endif

  @if ($canManagePasskeys ?? false)
    <div class="divider"></div>
    <section class="section">
      <h3>مفاتيح المرور</h3>
      <p class="desc">استخدم مفاتيح المرور للدخول السريع والآمن.</p>

      <button class="btn" type="button" data-passkey-register data-passkey-options="{{ route('passkey.registration-options') }}" data-passkey-register="{{ route('passkey.store') }}">إضافة مفتاح مرور</button>

      <div style="margin-top:14px">
        @forelse ($passkeys ?? [] as $passkey)
          <div class="row">
            <div class="row-main">
              <div class="row-title">{{ $passkey['name'] }}</div>
              <div class="row-meta">{{ $passkey['authenticator'] }} · {{ $passkey['created_at_diff'] }}@if ($passkey['last_used_at_diff'] ?? null) · آخر استخدام {{ $passkey['last_used_at_diff'] }}@endif</div>
            </div>
            <form method="POST" action="{{ route('passkey.destroy', $passkey['id']) }}">
              @csrf
              @method('DELETE')
              <button class="btn ghost small" type="submit">إزالة</button>
            </form>
          </div>
        @empty
          <div class="note">لا توجد مفاتيح مرور مضافة بعد.</div>
        @endforelse
      </div>
    </section>
  @endif
</div>

<div class="modal" id="two-factor-setup-modal">
  <div class="modal-card">
    <h3>إعداد المصادقة الثنائية</h3>
    <p class="desc">امسح رمز QR أو أدخل المفتاح يدويًا، ثم أكّد برمز من تطبيق المصادقة.</p>
    <div class="qr" id="two-factor-qr"></div>
    <div class="secret" id="two-factor-secret"></div>
    <button class="btn ghost small" type="button" data-copy-secret style="margin-top:10px">نسخ المفتاح</button>

    <form method="POST" id="two-factor-confirm-form">
      @csrf
      <div class="field">
        <label for="two_factor_code">رمز التحقق</label>
        <input class="otp-input" id="two_factor_code" name="code" type="text" inputmode="numeric" maxlength="6" required>
        @error('code')<p class="error">{{ $message }}</p>@enderror
      </div>
      <div class="modal-actions">
        <button class="btn ghost" type="button" data-modal-close>إغلاق</button>
        <button class="btn" type="submit">تأكيد</button>
      </div>
    </form>
  </div>
</div>

<div class="modal" id="recovery-codes-modal">
  <div class="modal-card">
    <h3>رموز الاستعادة</h3>
    <p class="desc">احتفظ بهذه الرموز في مكان آمن.</p>
    <ul class="codes" id="recovery-codes-list"></ul>
    <div class="modal-actions">
      <button class="btn ghost" type="button" data-modal-close>إغلاق</button>
      <button class="btn ghost" type="button" data-regenerate-codes data-regenerate-codes="{{ route('two-factor.regenerate-recovery-codes') }}">إنشاء رموز جديدة</button>
    </div>
  </div>
</div>
@endsection
