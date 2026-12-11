@extends(config('fake-consumer.layout', 'laravel-simplest-ui::layouts.app'))
@section('title', 'Published consumer dashboard')
@section('sidebar')
    <x-sui::nav label="Published navigation">
        <x-sui::nav-item href="/fake-consumer" active>Dashboard</x-sui::nav-item>
    </x-sui::nav>
@endsection
@section('content')
    Published consumer page
    <x-sui::button>Published button</x-sui::button>
    <x-sui::badge>Vendor badge</x-sui::badge>
@endsection
