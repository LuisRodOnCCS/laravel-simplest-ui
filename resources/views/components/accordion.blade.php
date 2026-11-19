@props([
    'multiple' => false,
])

<sui-accordion @if ($multiple) multiple @endif {{ $attributes }}>
    {{ $slot }}
</sui-accordion>
