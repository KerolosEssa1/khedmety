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
@foreach (['core','screens','themes','onboarding'] as $css)
<link rel="stylesheet" href="{{ asset('assets/css/youth/'.$css.'.css') }}">
@endforeach
@stack('styles')
</head>
<body>
@yield('content')

{{-- Global config for the JS files (base url, image folder, CSRF token) --}}
<script>window.APP={base:"{{ url('/') }}",img:"{{ asset('assets/img') }}",csrf:document.querySelector('meta[name=csrf-token]').content};</script>
@stack('scripts')
</body>
</html>
