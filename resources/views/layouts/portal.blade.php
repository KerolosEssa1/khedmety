<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="csrf-token" content="{{ csrf_token() }}">
<title>@yield('title', 'خدمتي')</title>
<meta name="theme-color" content="#4d0f20">
<link rel="manifest" href="{{ asset('manifest.webmanifest') }}">
<link rel="icon" href="{{ asset('icons/favicon-32.png') }}">
<link rel="apple-touch-icon" href="{{ asset('icons/apple-touch-icon.png') }}">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="خدمتي">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<script>
(function(){var t=localStorage.getItem('appearance')||@json($appearance ?? 'system');var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';document.documentElement.style.colorScheme=d?'dark':'light';})();
</script>
<link rel="stylesheet" href="{{ asset('assets/css/portal/app.css') }}">
@stack('styles')
</head>
<body>
<div class="portal-shell">
  <aside class="sidebar">
    <a class="side-brand" href="{{ route('home') }}">
      <img src="{{ asset('assets/img/logo-192.webp') }}" alt="شعار خدمتي">
      <span><b>خدمتي</b><span>اجتماع الشباب</span></span>
    </a>

    <nav class="side-nav" aria-label="القائمة الرئيسية">
      <a class="side-link {{ request()->routeIs('dashboard') ? 'active' : '' }}" href="{{ route('dashboard') }}"><span class="side-icon">▦</span>لوحة التحكم</a>
      <a class="side-link" href="{{ route('home') }}"><span class="side-icon">◆</span>واجهة الشباب</a>
      <a class="side-link" href="{{ route('admin.home') }}"><span class="side-icon">◈</span>لوحة الخدام</a>
      <a class="side-link {{ request()->routeIs('profile.edit') ? 'active' : '' }}" href="{{ route('profile.edit') }}"><span class="side-icon">◉</span>الملف الشخصي</a>
      <a class="side-link {{ request()->routeIs('security.edit') ? 'active' : '' }}" href="{{ route('security.edit') }}"><span class="side-icon">⌁</span>الأمان</a>
      <a class="side-link {{ request()->routeIs('appearance.edit') ? 'active' : '' }}" href="{{ route('appearance.edit') }}"><span class="side-icon">◐</span>المظهر</a>
    </nav>

    <div class="side-footer">
      <div class="user-panel">
        <span class="user-avatar">{{ mb_substr(auth()->user()->name ?? 'خ', 0, 1) }}</span>
        <span><b>{{ auth()->user()->name ?? 'مستخدم' }}</b><span>{{ auth()->user()->email ?? '' }}</span></span>
      </div>
      <form method="POST" action="{{ route('logout') }}">
        @csrf
        <button class="btn ghost block" type="submit">تسجيل الخروج</button>
      </form>
    </div>
  </aside>

  <main class="main">
    <header class="topbar">
      <h1>@yield('title', 'خدمتي')</h1>
      <div class="topbar-actions">@yield('topbar')</div>
    </header>
    <div class="content">
      @yield('breadcrumb')
      @yield('content')
    </div>
  </main>
</div>
<div id="toast" role="status"></div>
@if (session('toast'))
<script>document.addEventListener('DOMContentLoaded',function(){var t=document.getElementById('toast');if(t){t.textContent=@json(session('toast.message'));t.classList.add('on');setTimeout(function(){t.classList.remove('on')},3000)}});</script>
@endif
<script>window.APP={base:"{{ url('/') }}",csrf:"{{ csrf_token() }}",appearance:@json($appearance ?? 'system')};</script>
@stack('scripts')
<script src="{{ asset('assets/js/portal/app.js') }}" defer></script>
</body>
</html>
