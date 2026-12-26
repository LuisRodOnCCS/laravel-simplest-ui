@props([
    'label' => null,
    'name' => null,
    'value' => null,
    'checked' => false,
])

@php
    $id = $attributes->get('id') ?? 'sui-radio-'.Illuminate\Support\Str::lower(Illuminate\Support\Str::random(8));
    $isChecked = filter_var($checked, FILTER_VALIDATE_BOOLEAN);
    $isDisabled = $attributes->boolean('disabled');
    $inputAttributes = $attributes->except('disabled')->merge(['disabled' => $isDisabled]);
@endphp

<label @class(['ui-radio', 'ui-radio--disabled' => $isDisabled]) for="{{ $id }}">
    <input type="radio" {{ $inputAttributes->merge([
        'id' => $id,
        'name' => $name,
        'value' => $value,
        'checked' => $isChecked,
    ]) }} />

    @if (filled($label))
        <span>{{ $label }}</span>
    @endif
</label>
