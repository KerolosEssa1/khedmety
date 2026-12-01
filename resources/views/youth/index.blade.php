@extends('layouts.youth')

@section('title', 'خدمتي')

@section('content')
@include('youth.components.backdrop')
@includeWhen(request()->routeIs('home'), 'youth.components.splash')

<section class="scr" id="s-app">
  @include('youth.components.header')

  @include('youth.views.home')
  @include('youth.views.chapter')
  @include('youth.views.shop')
  @include('youth.views.ranks')
  @include('youth.views.posts')
  @include('youth.views.account')

  @include('youth.components.nav')
</section>

<div id="toast" role="status"></div>
@endsection

@push('scripts')
<script src="{{ asset('assets/js/youth/core.js') }}"></script>
<script src="{{ asset('assets/js/youth/data.js') }}"></script>
<script src="{{ asset('assets/js/youth/screens/home.js') }}"></script>
<script src="{{ asset('assets/js/youth/screens/chapter.js') }}"></script>
<script src="{{ asset('assets/js/youth/screens/posts.js') }}"></script>
<script src="{{ asset('assets/js/youth/screens/shop.js') }}"></script>
<script src="{{ asset('assets/js/youth/onboarding.js') }}"></script>
<script type="module" src="{{ asset('assets/js/youth/main.js') }}"></script>
<script src="{{ asset('assets/js/shared/pwa.js') }}"></script>
@endpush
