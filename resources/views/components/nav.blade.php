@props([
    'label' => 'Main',
])

<nav {{ $attributes->class('ui-nav')->merge(['aria-label' => $label]) }}>
    {{ $slot }}
</nav>
