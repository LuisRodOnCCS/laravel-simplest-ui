<?php

declare(strict_types=1);

it('renders tags with forwarded attributes and optional variants', function () {
    $this->blade('<x-sui::tag variant="success" id="status" class="custom-tag">Active</x-sui::tag>')
        ->assertSee('<sui-tag', false)
        ->assertSee('variant="success"', false)
        ->assertSee('id="status"', false)
        ->assertSee('class="custom-tag"', false)
        ->assertSee('Active</sui-tag>', false);

    $this->blade('<x-sui::tag>Default</x-sui::tag>')
        ->assertSee('Default</sui-tag>', false)
        ->assertDontSee('variant=', false);
});

it('renders cards with title, body and footer slots', function () {
    $this->blade(<<<'BLADE'
        <x-sui::card raised title="Revenue">
            Body content
            <x-slot:footer>Footer content</x-slot:footer>
        </x-sui::card>
        BLADE)
        ->assertSee('class="ui-card ui-card--raised"', false)
        ->assertSee('ui-card__header', false)
        ->assertSee('ui-card__title', false)
        ->assertSee('Revenue')
        ->assertSee('ui-card__body', false)
        ->assertSee('Body content')
        ->assertSee('ui-card__footer', false)
        ->assertSee('Footer content');
});

it('renders a custom card header instead of the title', function () {
    $this->blade(<<<'BLADE'
        <x-sui::card>
            <x-slot:header>Custom header</x-slot:header>
            Body content
        </x-sui::card>
        BLADE)
        ->assertSee('Custom header')
        ->assertSee('ui-card__header', false)
        ->assertDontSee('ui-card__title', false);
});

it('renders empty states with title, body and action', function () {
    $this->blade(<<<'BLADE'
        <x-sui::empty title="No records">
            Create your first record.
            <x-slot:action><button type="button">Create</button></x-slot:action>
        </x-sui::empty>
        BLADE)
        ->assertSee('class="ui-empty"', false)
        ->assertSee('ui-empty__title', false)
        ->assertSee('No records')
        ->assertSee('ui-empty__body', false)
        ->assertSee('Create your first record.')
        ->assertSee('<button type="button">Create</button>', false);
});

it('renders stat blocks', function () {
    $this->blade('<x-sui::stat label="Revenue" value="$12,400" hint="+8% this month" />')
        ->assertSee('class="ui-stat"', false)
        ->assertSee('ui-stat__label', false)
        ->assertSee('Revenue')
        ->assertSee('ui-stat__value', false)
        ->assertSee('$12,400')
        ->assertSee('ui-stat__hint', false)
        ->assertSee('+8% this month');
});

it('renders avatars from an image', function () {
    $this->blade('<x-sui::avatar src="/avatar.png" alt="Jane Doe" size="lg" />')
        ->assertSee('class="ui-avatar ui-avatar--lg"', false)
        ->assertSee('<img src="/avatar.png" alt="Jane Doe">', false);
});

it('renders avatars with fallback initials inside a group', function () {
    $this->blade(<<<'BLADE'
        <x-sui::avatar-group>
            <x-sui::avatar initials="JD" />
            <x-sui::avatar initials="AR" size="sm" />
        </x-sui::avatar-group>
        BLADE)
        ->assertSee('class="ui-avatar-group"', false)
        ->assertSee('JD')
        ->assertSee('class="ui-avatar ui-avatar--sm"', false)
        ->assertSee('AR');
});

it('renders an opt-in interactive avatar group with named members', function () {
    $this->blade(<<<'BLADE'
        <x-sui::interactive-avatar-group label="Project team" show-names :open="true" id="team" class="custom">
            <x-sui::avatar initials="AL" aria-label="Ada Lovelace" />
        </x-sui::interactive-avatar-group>
        BLADE)
        ->assertSee('<sui-avatar-group', false)
        ->assertSee('label="Project team"', false)
        ->assertSee('show-names', false)
        ->assertSee('open', false)
        ->assertSee('id="team"', false)
        ->assertSee('class="custom"', false)
        ->assertSee('aria-label="Ada Lovelace"', false);

    $html = (string) $this->blade('<x-sui::interactive-avatar-group label="Team" :open="false" :show-names="false" />');
    expect($html)->not->toContain(' show-names', ' open');
});

it('renders semantic fieldsets with a legend and forwarded attributes', function () {
    $this->blade('<x-sui::fieldset legend="Notifications" disabled id="settings" class="custom">Choices</x-sui::fieldset>')
        ->assertSee('<fieldset', false)
        ->assertSee('class="ui-fieldset custom"', false)
        ->assertSee('disabled', false)
        ->assertSee('id="settings"', false)
        ->assertSee('<legend class="ui-fieldset__legend">Notifications</legend>', false)
        ->assertSee('Choices');
});

it('forwards meaningful and decorative avatar semantics supplied by the caller', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::avatar initials="JD" role="img" aria-label="Jane Doe" />
        <x-sui::avatar initials="AR" aria-hidden="true" />
        <x-sui::avatar src="/avatar.png" alt="" />
        BLADE);

    expect($html)->toContain('role="img"', 'aria-label="Jane Doe"', 'aria-hidden="true"', 'alt=""');
});

it('renders tables inside a scrollable wrapper with a caption', function () {
    $this->blade(<<<'BLADE'
        <x-sui::table caption="Invoices">
            <thead><tr><th>Total</th></tr></thead>
            <tbody><tr><td>$10</td></tr></tbody>
        </x-sui::table>
        BLADE)
        ->assertSee('class="ui-table-wrap"', false)
        ->assertSee('tabindex="0"', false)
        ->assertSee('role="region"', false)
        ->assertSee('aria-label="Invoices"', false)
        ->assertSee('<table class="ui-table">', false)
        ->assertSee('<caption>Invoices</caption>', false)
        ->assertSee('<th>Total</th>', false);
});

it('allows a custom accessible table region label', function () {
    $this->blade('<x-sui::table caption="Invoices" aria-label="Recent invoices" tabindex="0" />')
        ->assertSee('aria-label="Recent invoices"', false)
        ->assertSee('tabindex="0"', false);
});

it('exposes a named table region when only an accessible label is supplied', function () {
    $html = (string) $this->blade('<x-sui::table aria-label="Invoices" />');

    expect($html)->toContain('role="region"', 'aria-label="Invoices"', 'tabindex="0"')
        ->not->toContain('<caption>');
});

it('does not create an unnamed table region when neither caption nor label is supplied', function () {
    $html = (string) $this->blade('<x-sui::table />');

    expect($html)->toContain('tabindex="0"')
        ->not->toContain('role="region"', 'aria-label=', '<caption>');
});

it('supports naming the table region with an existing element', function () {
    $html = (string) $this->blade('<x-sui::table aria-labelledby="invoices-heading" />');

    expect($html)->toContain('role="region"', 'aria-labelledby="invoices-heading"')
        ->not->toContain('aria-label=', '<caption>');
});
