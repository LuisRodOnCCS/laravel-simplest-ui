@extends(config('fake-consumer.layout', 'laravel-simplest-ui::layouts.app'))
@section('title', 'Consumer dashboard')
@section('sidebar')
    <x-sui::nav label="Consumer navigation">
        <x-sui::nav-item href="/fake-consumer" active>Dashboard</x-sui::nav-item>
    </x-sui::nav>
@endsection
@section('content')
    Vendor consumer page
@endsection
