@props([
    'value' => null,
    'variant' => null,
])

<sui-tabs
    @if (filled($value)) value="{{ $value }}" @endif
    @if (in_array($variant, ['pill', 'box'], true)) variant="{{ $variant }}" @endif
    {{ $attributes }}
>
    {{ $slot }}
</sui-tabs>
