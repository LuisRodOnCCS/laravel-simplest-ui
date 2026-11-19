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
        ->assertSee('role="radiogroup"', false)
        ->assertSee('aria-label="Plan"', false)
        ->assertSee('<p class="ui-label">Plan</p>', false);
});

it('renders switches with a track', function () {
    $this->blade('<x-sui::switch id="notifications" label="Notifications" name="notifications" checked />')
        ->assertSee('class="ui-switch"', false)
        ->assertSee('for="notifications"', false)
        ->assertSee('class="ui-switch__track"', false)
        ->assertSee('aria-hidden="true"', false)
        ->assertSee('checked="checked"', false)
        ->assertSee('Notifications');
});
