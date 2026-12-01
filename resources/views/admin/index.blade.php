@extends('layouts.admin')

@section('title', 'لوحة الخدام')

@section('content')
@include('admin.components.header')

<div class="view on" id="v-home"></div>
<div class="view" id="v-att"></div>
<div class="view" id="v-req"></div>
<div class="view" id="v-youth"></div>
<div class="view" id="v-posts"></div>
<div class="view" id="v-chap"></div>
<div class="view" id="v-fup"></div>
<div class="view" id="v-stats"></div>
<div class="view" id="v-bday"></div>
<div class="view" id="v-set"></div>
<div class="view" id="v-codes"></div>

@include('admin.components.nav')
<div id="toast" role="status"></div>
@endsection

@push('scripts')
<script src="{{ asset('assets/js/admin/core.js') }}"></script>
<script src="{{ asset('assets/js/admin/data.js') }}"></script>
<script src="{{ asset('assets/js/admin/screens/dashboard.js') }}"></script>
<script src="{{ asset('assets/js/admin/screens/attendance.js') }}"></script>
<script src="{{ asset('assets/js/admin/screens/requests.js') }}"></script>
<script src="{{ asset('assets/js/admin/screens/people.js') }}"></script>
<script src="{{ asset('assets/js/admin/screens/content.js') }}"></script>
<script src="{{ asset('assets/js/admin/screens/followup.js') }}"></script>
<script src="{{ asset('assets/js/admin/screens/administration.js') }}"></script>
<script src="{{ asset('assets/js/admin/export.js') }}"></script>
<script src="{{ asset('assets/js/shared/pwa.js') }}"></script>
@endpush
