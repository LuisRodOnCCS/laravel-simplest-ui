@props([
    'title',
    'open' => false,
])

@php
    $id = $attributes->get('id') ?? 'sui-accordion-item-'.Illuminate\Support\Str::lower(Illuminate\Support\Str::random(8));
@endphp

<div {{ $attributes->class(['ui-accordion__item', 'open' => (bool) $open])->merge(['id' => $id]) }}>
    <button class="ui-accordion__trigger" type="button" id="{{ $id }}-trigger">
        {{ $title }}
    </button>

    <div class="ui-accordion__content" id="{{ $id }}-content">
        {{ $slot }}
    </div>
</div>
