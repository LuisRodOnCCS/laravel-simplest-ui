@props([
    'variant' => null,
    'title' => null,
    'role' => null,
])

@php
    $variant = in_array($variant, ['success', 'warning', 'danger', 'info'], true) ? $variant : null;
    $classes = ['ui-alert'];

    if ($variant !== null) {
        $classes[] = 'ui-alert--'.$variant;
    }

    $resolvedRole = $role ?? ($variant === 'danger' ? 'alert' : 'status');
@endphp

<div role="{{ $resolvedRole }}" {{ $attributes->class($classes) }}>
    <div>
        @if (filled($title))
            <p class="ui-alert__title">{{ $title }}</p>
        @endif

        <div class="ui-alert__body">{{ $slot }}</div>
    </div>
</div>
