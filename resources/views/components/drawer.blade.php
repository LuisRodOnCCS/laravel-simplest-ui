@props([
    'label',
    'open' => false,
    'closeLabel' => null,
    'disableBackdropClose' => false,
])

@php
    $closeLabel ??= __('laravel-simplest-ui::components.drawer.close');
    $isOpen = filter_var($open, FILTER_VALIDATE_BOOLEAN);
    $isBackdropDisabled = filter_var($disableBackdropClose, FILTER_VALIDATE_BOOLEAN);
@endphp

<sui-drawer
    label="{{ $label }}"
    close-label="{{ $closeLabel }}"
    @if ($isOpen) open @endif
    @if ($isBackdropDisabled) disable-backdrop-close @endif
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
