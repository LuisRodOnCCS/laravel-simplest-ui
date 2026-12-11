@props([
    'label',
    'open' => false,
    'closeLabel' => null,
    'disableBackdropClose' => false,
])

@php
    $closeLabel ??= __('laravel-simplest-ui::components.drawer.close');
@endphp

<sui-drawer
    label="{{ $label }}"
    close-label="{{ $closeLabel }}"
    @if($open) open @endif
    @if($disableBackdropClose) disable-backdrop-close @endif
    {{ $attributes }}
>
    @isset($title)
        <span slot="title">{{ $title }}</span>
    @endisset

    {{ $slot }}

    @isset($footer)
        <div slot="footer">{{ $footer }}</div>
    @endisset
</sui-drawer>
