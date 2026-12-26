@props([
    'label' => null,
    'name' => null,
    'value' => '1',
    'checked' => false,
])

@php
    $id = $attributes->get('id') ?? 'sui-checkbox-'.Illuminate\Support\Str::lower(Illuminate\Support\Str::random(8));
    $isChecked = filter_var($checked, FILTER_VALIDATE_BOOLEAN);
    $isDisabled = $attributes->boolean('disabled');
    $inputAttributes = $attributes->except('disabled')->merge(['disabled' => $isDisabled]);
@endphp

<label @class(['ui-checkbox', 'ui-checkbox--disabled' => $isDisabled]) for="{{ $id }}">
    <input type="checkbox" {{ $inputAttributes->merge([
        'id' => $id,
        'name' => $name,
        'value' => $value,
        'checked' => $isChecked,
    ]) }} />

    @if (filled($label))
        <span>{{ $label }}</span>
    @endif
</label>
