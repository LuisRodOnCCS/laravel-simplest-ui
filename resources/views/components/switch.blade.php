@props([
    'label' => null,
    'name' => null,
    'value' => '1',
    'checked' => false,
])

@php
    $id = $attributes->get('id') ?? 'sui-switch-'.Illuminate\Support\Str::lower(Illuminate\Support\Str::random(8));
    $isChecked = filter_var($checked, FILTER_VALIDATE_BOOLEAN);
@endphp

<label class="ui-switch" for="{{ $id }}">
    <input type="checkbox" {{ $attributes->merge([
        'id' => $id,
        'role' => 'switch',
        'name' => $name,
        'value' => $value,
        'checked' => $isChecked,
    ]) }} />
    <span class="ui-switch__track" aria-hidden="true"></span>

    @if (filled($label))
        <span>{{ $label }}</span>
    @endif
</label>
