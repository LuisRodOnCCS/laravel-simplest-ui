<?php

declare(strict_types=1);

it('renders a default button', function () {
    $this->blade('<x-sui::button>Save</x-sui::button>')
        ->assertSee('<button type="button" class="ui-button">', false)
        ->assertSee('Save');
});

it('renders button variants, size, type and extra classes', function () {
    $this->blade('<x-sui::button variant="primary" size="sm" type="submit" class="extra">Save</x-sui::button>')
        ->assertSee('class="ui-button ui-button--primary ui-button--sm extra"', false)
        ->assertSee('type="submit"', false);
});

it('ignores unknown button variants', function () {
    $this->blade('<x-sui::button variant="neon">Save</x-sui::button>')
        ->assertSee('class="ui-button"', false)
        ->assertDontSee('ui-button--neon', false);
});

it('renders an anchor when a href is provided', function () {
    $this->blade('<x-sui::button href="/save" variant="primary">Save</x-sui::button>')
        ->assertSee('<a href="/save" class="ui-button ui-button--primary">', false)
        ->assertDontSee('<button', false);
});

it('renders badges and chips with their base classes', function () {
    $this->blade('<x-sui::badge variant="success">Active</x-sui::badge>')
        ->assertSee('<span class="ui-badge ui-badge--success">', false)
        ->assertSee('Active');

    $this->blade('<x-sui::chip>Draft</x-sui::chip>')
        ->assertSee('<span class="ui-chip">', false);
});

it('renders alerts with an accessible live region role', function () {
    $this->blade('<x-sui::alert variant="info">Saved</x-sui::alert>')
        ->assertSee('class="ui-alert ui-alert--info"', false)
        ->assertSee('role="status"', false)
        ->assertSee('ui-alert__body', false);

    $this->blade('<x-sui::alert variant="danger" title="Failed">Retry later</x-sui::alert>')
        ->assertSee('class="ui-alert ui-alert--danger"', false)
        ->assertSee('role="alert"', false)
        ->assertSee('ui-alert__title', false)
        ->assertSee('Failed');
});

it('renders spinners with a status role and accessible label', function () {
    $this->blade('<x-sui::spinner size="lg" label="Loading records" />')
        ->assertSee('class="ui-spinner ui-spinner--lg"', false)
        ->assertSee('role="status"', false)
        ->assertSee('aria-label="Loading records"', false);
});

it('renders progressbars with a clamped value', function () {
    $this->blade('<x-sui::progress :value="25" :max="100" label="Upload" />')
        ->assertSee('role="progressbar"', false)
        ->assertSee('aria-valuenow="25"', false)
        ->assertSee('aria-valuemax="100"', false)
        ->assertSee('style="width: 25%"', false);

    $this->blade('<x-sui::progress :value="250" :max="100" label="Upload" />')
        ->assertSee('aria-valuenow="100"', false)
        ->assertSee('style="width: 100%"', false);
});

it('hides the progress value when indeterminate', function () {
    $this->blade('<x-sui::progress indeterminate label="Loading" />')
        ->assertSee('ui-progress--indeterminate', false)
        ->assertDontSee('aria-valuenow', false)
        ->assertDontSee('style=', false);
});

it('renders skeletons with a variant class and hidden from assistive tech', function () {
    $this->blade('<x-sui::skeleton variant="avatar" />')
        ->assertSee('class="ui-skeleton ui-skeleton--avatar"', false)
        ->assertSee('aria-hidden="true"', false);
});

it('renders one caller-specified role on status components', function (string $component, string $role) {
    $html = (string) $this->blade("<x-sui::{$component} role=\"{$role}\" />");

    expect($html)->toContain("role=\"{$role}\"")
        ->and(substr_count($html, 'role='))->toBe(1);
})->with([
    ['spinner', 'img'],
    ['progress', 'meter'],
]);
