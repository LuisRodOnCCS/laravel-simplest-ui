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
    $isIndeterminate = filter_var($indeterminate, FILTER_VALIDATE_BOOLEAN);

    $classes = ['ui-progress'];

    if ($isIndeterminate) {
        $classes[] = 'ui-progress--indeterminate';
    }
@endphp

<div
    {{ $attributes->class($classes)->merge([
        'role' => 'progressbar',
        'aria-label' => $label,
        'aria-valuemin' => '0',
        'aria-valuemax' => (string) $maximum,
        'aria-valuenow' => $isIndeterminate ? null : (string) $current,
    ]) }}
>
    <div class="ui-progress__bar" @unless ($isIndeterminate) style="width: {{ $percent }}%" @endunless></div>
</div>
