@props([
    'value' => 0,
    'max' => 100,
    'label' => 'Progress',
    'indeterminate' => false,
])

@php
    $maximum = max((int) $max, 1);
    $current = max(0, min((int) $value, $maximum));
    $percent = round($current / $maximum * 100, 2);

    $classes = ['ui-progress'];

    if ((bool) $indeterminate) {
        $classes[] = 'ui-progress--indeterminate';
    }
@endphp

<div
    {{ $attributes->class($classes)->merge([
        'role' => 'progressbar',
        'aria-label' => $label,
        'aria-valuemin' => '0',
        'aria-valuemax' => (string) $maximum,
        'aria-valuenow' => (bool) $indeterminate ? null : (string) $current,
    ]) }}
>
    <div class="ui-progress__bar" @unless ((bool) $indeterminate) style="width: {{ $percent }}%" @endunless></div>
</div>
