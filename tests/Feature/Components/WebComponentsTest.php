<?php

declare(strict_types=1);

it('renders drawers with slots and attributes', function () {
    $this->blade(<<<'BLADE'
        <x-sui::drawer label="Filters" close-label="Close filters" open>
            <x-slot:title>Filters</x-slot:title>
            Body
            <x-slot:footer>Footer</x-slot:footer>
        </x-sui::drawer>
        BLADE)
        ->assertSee('<sui-drawer', false)
        ->assertSee('label="Filters"', false)
        ->assertSee('close-label="Close filters"', false)
        ->assertSee('open', false)
        ->assertSee('<span slot="title">Filters</span>', false)
        ->assertSee('<div slot="footer">Footer</div>', false);
});

it('renders modals with slots and attributes', function () {
    $this->blade(<<<'BLADE'
        <x-sui::modal label="Confirm" close-label="Dismiss" disable-backdrop-close>
            <x-slot:title>Confirm</x-slot:title>
            Body
            <x-slot:footer>Footer</x-slot:footer>
        </x-sui::modal>
        BLADE)
        ->assertSee('<sui-modal', false)
        ->assertSee('label="Confirm"', false)
        ->assertSee('close-label="Dismiss"', false)
        ->assertSee('disable-backdrop-close', false)
        ->assertSee('<span slot="title">Confirm</span>', false)
        ->assertSee('<div slot="footer">Footer</div>', false);
});

it('renders dropdowns with a trigger label and items', function () {
    $this->blade(<<<'BLADE'
        <x-sui::dropdown label="Actions">
            <button type="button">Edit</button>
        </x-sui::dropdown>
        BLADE)
        ->assertSee('<sui-dropdown', false)
        ->assertSee('<span slot="trigger">Actions</span>', false)
        ->assertSee('<button type="button">Edit</button>', false);
});

it('renders tabs with panels', function () {
    $this->blade(<<<'BLADE'
        <x-sui::tabs value="general" variant="box">
            <x-sui::tab name="general" label="General">General panel</x-sui::tab>
            <x-sui::tab name="billing" label="Billing">Billing panel</x-sui::tab>
        </x-sui::tabs>
        BLADE)
        ->assertSee('<sui-tabs', false)
        ->assertSee('value="general"', false)
        ->assertSee('variant="box"', false)
        ->assertSee('data-tab="general"', false)
        ->assertSee('label="General"', false)
        ->assertSee('Billing panel');
});

it('ignores unknown tab variants', function () {
    $this->blade('<x-sui::tabs variant="neon"><x-sui::tab name="one" label="One">Panel</x-sui::tab></x-sui::tabs>')
        ->assertDontSee('variant="neon"', false);
});

it('renders accordions and accordion items', function () {
    $this->blade(<<<'BLADE'
        <x-sui::accordion multiple>
            <x-sui::accordion-item id="shipping" title="Shipping" open>
                Shipping details
            </x-sui::accordion-item>
        </x-sui::accordion>
        BLADE)
        ->assertSee('<sui-accordion', false)
        ->assertSee('multiple', false)
        ->assertSee('class="ui-accordion__item open"', false)
        ->assertSee('id="shipping"', false)
        ->assertSee('id="shipping-trigger"', false)
        ->assertSee('id="shipping-content"', false)
        ->assertSee('Shipping details');
});

it('renders popovers with trigger and content slots', function () {
    $this->blade('<x-sui::popover label="Details">Panel content</x-sui::popover>')
        ->assertSee('<sui-popover', false)
        ->assertSee('label="Details"', false)
        ->assertSee('<button slot="trigger" type="button" class="ui-button">Details</button>', false)
        ->assertSee('<div slot="content">Panel content</div>', false);
});

it('renders tooltips with content and a trigger', function () {
    $this->blade('<x-sui::tooltip content="More information" label="Info" />')
        ->assertSee('<sui-tooltip', false)
        ->assertSee('content="More information"', false)
        ->assertSee('<button type="button" class="ui-button ui-button--sm">Info</button>', false);
});

it('renders toasts with content attributes', function () {
    $this->blade('<x-sui::toast title="Saved" message="Your changes were saved." variant="success" :duration="4000" />')
        ->assertSee('<sui-toast', false)
        ->assertSee('title="Saved"', false)
        ->assertSee('message="Your changes were saved."', false)
        ->assertSee('variant="success"', false)
        ->assertSee('duration="4000"', false);
});

it('renders the drawer example in the workbench', function () {
    $this->withoutVite();
    $rendered = view()->file(__DIR__.'/../../../workbench/resources/views/demo.blade.php')->render();

    expect($rendered)
        ->toContain('<sui-drawer')
        ->toContain('class="ui-button ui-button--primary"');
});

it('omits false overlay boolean props while forwarding custom close controls', function (string $component) {
    $html = (string) $this->blade(<<<BLADE
        <x-sui::{$component} label="Filters" :open="false" :disable-backdrop-close="false" hide-close-button class="consumer-dialog">
            Content
            <x-slot:footer><button type="button">Close filters</button></x-slot:footer>
        </x-sui::{$component}>
        BLADE);

    expect($html)->toContain('hide-close-button', 'consumer-dialog', 'slot="footer"', 'Close filters')
        ->not->toContain(' disable-backdrop-close', ' open');
})->with(['modal', 'drawer']);

it('forwards caller classes and children to the toast', function () {
    $html = (string) $this->blade('<x-sui::toast title="Saved" class="consumer-toast"><strong>Extra</strong></x-sui::toast>');

    expect($html)->toContain('class="consumer-toast"', '<strong>Extra</strong>', 'title="Saved"');
});

it('forwards disabled tab attributes and independent panel identities', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::tabs value="first">
            <x-sui::tab name="first" label="First">One</x-sui::tab>
            <x-sui::tab name="second" label="Second" disabled>Two</x-sui::tab>
        </x-sui::tabs>
        BLADE);

    expect($html)->toContain('data-tab="first"', 'data-tab="second"', 'label="Second" disabled');
});

it('renders independent accordion identifiers and forwards disabled state', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::accordion multiple>
            <x-sui::accordion-item title="First">First content</x-sui::accordion-item>
            <x-sui::accordion-item title="Second" disabled>Second content</x-sui::accordion-item>
        </x-sui::accordion>
        BLADE);

    preg_match_all('/id="(sui-accordion-item-[a-z0-9]{8})"/', $html, $matches);

    expect($matches[1])->toHaveCount(2)
        ->and($matches[1][0])->not->toBe($matches[1][1])
        ->and($html)->toContain('multiple', 'disabled', 'First content', 'Second content');
});
