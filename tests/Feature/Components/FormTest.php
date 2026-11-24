<?php

declare(strict_types=1);

it('renders inputs with a label, help text and generated ids', function () {
    $this->blade('<x-sui::input id="email" label="Email" name="email" type="email" help="We never share it." />')
        ->assertSee('class="ui-input"', false)
        ->assertSee('id="email"', false)
        ->assertSee('type="email"', false)
        ->assertSee('name="email"', false)
        ->assertSee('<label class="ui-label" for="email">Email</label>', false)
        ->assertSee('aria-describedby="email-help"', false)
        ->assertSee('id="email-help"', false)
        ->assertSee('We never share it.')
        ->assertDontSee('aria-invalid', false);
});

it('marks inputs as invalid when an error is present', function () {
    $this->blade('<x-sui::input id="email" label="Email" error="Email is required." help="Use your work email." />')
        ->assertSee('class="ui-input ui-input--invalid"', false)
        ->assertSee('aria-invalid="true"', false)
        ->assertSee('aria-describedby="email-help email-error"', false)
        ->assertSee('class="ui-error" id="email-error"', false)
        ->assertSee('Email is required.');
});

it('renders textareas with rows and slot content', function () {
    $this->blade('<x-sui::textarea id="notes" label="Notes" name="notes" rows="5">Draft</x-sui::textarea>')
        ->assertSee('<textarea id="notes" name="notes" rows="5" class="ui-textarea">', false)
        ->assertSee('Draft');
});

it('renders textarea values from the value prop', function () {
    $this->blade('<x-sui::textarea id="notes" value="Saved text" />')
        ->assertSee('Saved text');
});

it('renders selects with slot options', function () {
    $this->blade(<<<'BLADE'
        <x-sui::select id="plan" label="Plan" name="plan">
            <option value="basic">Basic</option>
        </x-sui::select>
        BLADE)
        ->assertSee('class="ui-select"', false)
        ->assertSee('id="plan"', false)
        ->assertSee('<option value="basic">Basic</option>', false);
});

it('renders invalid selects and textareas', function () {
    $this->blade('<x-sui::select id="plan" invalid />')
        ->assertSee('class="ui-select ui-select--invalid"', false)
        ->assertSee('aria-invalid="true"', false);

    $this->blade('<x-sui::textarea id="notes" invalid />')
        ->assertSee('class="ui-textarea ui-textarea--invalid"', false);
});

it('renders checkbox controls', function () {
    $this->blade('<x-sui::checkbox id="terms" label="Accept terms" name="terms" value="yes" checked />')
        ->assertSee('class="ui-checkbox"', false)
        ->assertSee('for="terms"', false)
        ->assertSee('type="checkbox"', false)
        ->assertSee('name="terms"', false)
        ->assertSee('value="yes"', false)
        ->assertSee('checked="checked"', false)
        ->assertSee('Accept terms');
});

it('marks disabled checkboxes and renders radio controls', function () {
    $this->blade('<x-sui::checkbox id="terms" label="Accept" disabled />')
        ->assertSee('ui-checkbox--disabled', false)
        ->assertSee('disabled="disabled"', false);

    $this->blade('<x-sui::radio id="plan-basic" name="plan" value="basic" label="Basic" checked />')
        ->assertSee('class="ui-radio"', false)
        ->assertSee('type="radio"', false)
        ->assertSee('value="basic"', false)
        ->assertSee('checked="checked"', false);
});

it('renders radio groups with an accessible name', function () {
    $this->blade(<<<'BLADE'
        <x-sui::radio-group label="Plan">
            <x-sui::radio name="plan" value="basic" label="Basic" />
        </x-sui::radio-group>
        BLADE)
        ->assertSee('class="ui-radio-group"', false)
        ->assertSee('<fieldset', false)
        ->assertSee('<legend class="ui-label">Plan</legend>', false);
});

it('renders switches with a track', function () {
    $this->blade('<x-sui::switch id="notifications" label="Notifications" name="notifications" checked />')
        ->assertSee('class="ui-switch"', false)
        ->assertSee('for="notifications"', false)
        ->assertSee('role="switch"', false)
        ->assertSee('class="ui-switch__track"', false)
        ->assertSee('aria-hidden="true"', false)
        ->assertSee('checked="checked"', false)
        ->assertSee('Notifications');
});

it('does not mark false disabled controls as disabled', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::checkbox label="Checkbox" :disabled="false" />
        <x-sui::radio label="Radio" :disabled="false" />
        BLADE);

    expect($html)->not->toContain('disabled="disabled"', 'ui-checkbox--disabled', 'ui-radio--disabled');
});

it('generates distinct ids for multiple controls', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::input label="First" />
        <x-sui::input label="Second" />
        BLADE);

    preg_match_all('/<input[^>]*\sid="([^"]+)"/', $html, $matches);

    expect($matches[1])->toHaveCount(2)->and($matches[1][0])->not->toBe($matches[1][1]);
});

it('composes caller descriptions with help and error references', function (string $component) {
    $html = (string) $this->blade(<<<BLADE
        <x-sui::{$component} id="field" label="Field" help="Help" error="Error" aria-describedby="existing field-help existing" />
        BLADE);

    expect($html)->toContain('aria-describedby="existing field-help field-error"')
        ->and(substr_count($html, 'aria-describedby='))->toBe(1);
})->with(['input', 'textarea', 'select']);

it('preserves caller-only descriptions and omits empty description attributes', function (string $component) {
    $html = (string) $this->blade(<<<BLADE
        <x-sui::{$component} label="With description" aria-describedby="external" />
        <x-sui::{$component} label="Without description" aria-describedby="   " />
        BLADE);

    expect($html)->toContain('aria-describedby="external"')
        ->and(substr_count($html, 'aria-describedby='))->toBe(1);
})->with(['input', 'textarea', 'select']);

it('preserves explicit accessible labels and role overrides on switches', function () {
    $html = (string) $this->blade('<x-sui::switch aria-label="Notifications" role="checkbox" :checked="false" />');

    expect($html)->toContain('aria-label="Notifications"', 'role="checkbox"')
        ->not->toContain('role="switch"', 'checked="checked"');
});

it('allows explicit accessible names without visible labels on text fields', function (string $component) {
    $html = (string) $this->blade(<<<BLADE
        <x-sui::{$component} aria-label="Search" />
        BLADE);

    expect($html)->toContain('aria-label="Search"')
        ->not->toContain('<label');
})->with(['input', 'textarea', 'select']);

it('preserves a numeric zero id reference', function (string $component) {
    $html = (string) $this->blade(<<<BLADE
        <x-sui::{$component} aria-describedby="0" />
        BLADE);

    expect($html)->toContain('aria-describedby="0"');
})->with(['input', 'textarea', 'select']);
