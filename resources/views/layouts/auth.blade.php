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
(function(){var t=localStorage.getItem('appearance')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';document.documentElement.style.colorScheme=d?'dark':'light';})();
</script>
<link rel="stylesheet" href="{{ asset('assets/css/portal/app.css') }}">
@stack('styles')
</head>
<body>
<div class="auth-page">
  <div class="auth-bg" aria-hidden="true"></div>
  @yield('content')
</div>
<div id="toast" role="status"></div>
<script>window.APP={base:"{{ url('/') }}",csrf:"{{ csrf_token() }}",appearance:@json($appearance ?? 'system')};</script>
@stack('scripts')
<script src="{{ asset('assets/js/portal/app.js') }}" defer></script>
</body>
</html>
