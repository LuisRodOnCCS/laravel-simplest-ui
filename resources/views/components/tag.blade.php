@props(['variant' => null])

<sui-tag {{ $attributes->merge(['variant' => $variant]) }}>{{ $slot }}</sui-tag>
