@props([
    'title',
    'message' => null,
    'variant' => null,
    'duration' => null,
])

<sui-toast
    title="{{ $title }}"
    @if (filled($message)) message="{{ $message }}" @endif
    @if (in_array($variant, ['success', 'warning', 'danger'], true)) variant="{{ $variant }}" @endif
    @if ($duration !== null) duration="{{ $duration }}" @endif
    {{ $attributes }}
>
    {{ $slot }}
</sui-toast>
