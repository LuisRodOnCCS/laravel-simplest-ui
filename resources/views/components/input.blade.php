@props([
    'label' => null,
    'name' => null,
    'type' => 'text',
    'help' => null,
    'error' => null,
    'invalid' => false,
    'fieldClass' => null,
])

@php
    $id = $attributes->get('id') ?? 'sui-input-'.Illuminate\Support\Str::lower(Illuminate\Support\Str::random(8));
    $isInvalid = filter_var($invalid, FILTER_VALIDATE_BOOLEAN) || filled($error);
    $describedBy = collect([
        ...preg_split('/\s+/', trim((string) $attributes->get('aria-describedby')), -1, PREG_SPLIT_NO_EMPTY),
        filled($help) ? $id.'-help' : null,
        filled($error) ? $id.'-error' : null,
    ])->filter(fn ($value) => $value !== null && $value !== '')->unique()->implode(' ');
    $describedBy = $describedBy === '' ? null : $describedBy;
@endphp

<div @class(['ui-field', $fieldClass])>
    @if (filled($label))
        <label class="ui-label" for="{{ $id }}">{{ $label }}</label>
    @endif

    <input {{ $attributes->except('aria-describedby')->class(['ui-input', 'ui-input--invalid' => $isInvalid])->merge([
        'id' => $id,
        'type' => $type,
        'name' => $name,
        'aria-describedby' => $describedBy,
        'aria-invalid' => $isInvalid ? 'true' : null,
    ]) }} />

    @if (filled($help))
        <p class="ui-help" id="{{ $id }}-help">{{ $help }}</p>
    @endif

    @if (filled($error))
        <p class="ui-error" id="{{ $id }}-error">{{ $error }}</p>
    @endif
</div>
