@props([
    'multiple' => false,
])

@php
    $isMultiple = filter_var($multiple, FILTER_VALIDATE_BOOLEAN);
@endphp

<sui-accordion @if ($isMultiple) multiple @endif {{ $attributes }}>
    {{ $slot }}
</sui-accordion>
