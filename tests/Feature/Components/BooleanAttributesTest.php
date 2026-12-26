<?php

declare(strict_types=1);

it('normalizes disabled across checkbox and radio bindings', function (string $component) {
    $disabledClass = 'ui-'.$component.'--disabled';

    foreach ([
        '<x-sui::'.$component.' label="Choice" :disabled="false" />',
        '<x-sui::'.$component.' label="Choice" disabled="false" />',
        '<x-sui::'.$component.' label="Choice" disabled="0" />',
    ] as $template) {
        $html = (string) $this->blade($template);

        expect($html)
            ->not->toContain($disabledClass)
            ->and($html)->not->toMatch('/<input[^>]*\sdisabled(?:\s|=|>)/');
    }

    foreach ([
        '<x-sui::'.$component.' label="Choice" :disabled="true" />',
        '<x-sui::'.$component.' label="Choice" disabled="true" />',
        '<x-sui::'.$component.' label="Choice" disabled />',
    ] as $template) {
        $html = (string) $this->blade($template);

        expect($html)
            ->toContain($disabledClass, 'disabled="disabled"');
    }

    $unchecked = (string) $this->blade('<x-sui::'.$component.' label="Choice" checked="false" />');
    $checked = (string) $this->blade('<x-sui::'.$component.' label="Choice" checked="true" />');

    expect($unchecked)->not->toContain('checked="checked"')
        ->and($checked)->toContain('checked="checked"');
})->with(['checkbox', 'radio']);

it('updates disabled state when a dynamic binding toggles', function (string $component) {
    $disabledClass = 'ui-'.$component.'--disabled';
    $template = '<x-sui::'.$component.' label="Choice" :disabled="$disabled" />';

    $disabled = (string) $this->blade($template, ['disabled' => true]);
    $enabled = (string) $this->blade($template, ['disabled' => false]);

    expect($disabled)->toContain($disabledClass, 'disabled="disabled"')
        ->and($enabled)->not->toContain($disabledClass)
        ->and($enabled)->not->toMatch('/<input[^>]*\sdisabled(?:\s|=|>)/');
})->with(['checkbox', 'radio']);

it('normalizes validated and pass-through booleans on form fields', function () {
    $inputFalse = (string) $this->blade('<x-sui::input :invalid="false" :disabled="false" :required="false" :readonly="false" />');
    $inputTrue = (string) $this->blade('<x-sui::input invalid="true" :disabled="true" required readonly />');

    expect($inputFalse)
        ->not->toContain('ui-input--invalid', 'aria-invalid')
        ->and($inputFalse)->not->toMatch('/<input[^>]*\s(?:disabled|required|readonly)(?:\s|=|>)/');

    expect($inputTrue)
        ->toContain('ui-input--invalid', 'aria-invalid="true"')
        ->toMatch('/<input[^>]*\sdisabled="disabled"/')
        ->toMatch('/<input[^>]*\srequired="required"/')
        ->toMatch('/<input[^>]*\sreadonly="readonly"/');

    $selectFalse = (string) $this->blade('<x-sui::select :invalid="false" :disabled="false" :multiple="false" />');
    $selectTrue = (string) $this->blade('<x-sui::select invalid="true" :disabled="true" multiple />');

    expect($selectFalse)
        ->not->toContain('ui-select--invalid', 'aria-invalid')
        ->and($selectFalse)->not->toMatch('/<select[^>]*\s(?:disabled|multiple)(?:\s|=|>)/')
        ->and($selectTrue)->toContain('ui-select--invalid', 'aria-invalid="true"')
        ->and($selectTrue)->toMatch('/<select[^>]*\sdisabled="disabled"/')
        ->and($selectTrue)->toMatch('/<select[^>]*\smultiple="multiple"/');

    $textareaFalse = (string) $this->blade('<x-sui::textarea :invalid="false" :disabled="false" :readonly="false" />');
    $textareaTrue = (string) $this->blade('<x-sui::textarea invalid="true" :disabled="true" readonly />');

    expect($textareaFalse)
        ->not->toContain('ui-textarea--invalid', 'aria-invalid')
        ->and($textareaFalse)->not->toMatch('/<textarea[^>]*\s(?:disabled|readonly)(?:\s|=|>)/')
        ->and($textareaTrue)->toContain('ui-textarea--invalid', 'aria-invalid="true"')
        ->and($textareaTrue)->toMatch('/<textarea[^>]*\sdisabled="disabled"/')
        ->and($textareaTrue)->toMatch('/<textarea[^>]*\sreadonly="readonly"/');

    $switchFalse = (string) $this->blade('<x-sui::switch label="Alerts" checked="false" :disabled="false" />');
    $switchTrue = (string) $this->blade('<x-sui::switch label="Alerts" checked="true" :disabled="true" />');

    expect($switchFalse)
        ->not->toContain('checked="checked"')
        ->and($switchFalse)->not->toMatch('/<input[^>]*\sdisabled(?:\s|=|>)/')
        ->and($switchTrue)->toContain('checked="checked"', 'disabled="disabled"');
});

it('normalizes boolean styling props on cards, topbars, progress bars and footers', function () {
    $cardFalse = (string) $this->blade('<x-sui::card raised="false" glass="0">Content</x-sui::card>');
    $cardTrue = (string) $this->blade('<x-sui::card raised="true" glass>Content</x-sui::card>');

    expect($cardFalse)->not->toContain('ui-card--raised', 'ui-card--glass')
        ->and($cardTrue)->toContain('ui-card--raised', 'ui-card--glass');

    $topbarFalse = (string) $this->blade('<x-sui::topbar brand="Acme" glass="false" />');
    $topbarTrue = (string) $this->blade('<x-sui::topbar brand="Acme" glass />');

    expect($topbarFalse)->not->toContain('ui-topbar--glass')
        ->and($topbarTrue)->toContain('ui-topbar--glass');

    $progressFalse = (string) $this->blade('<x-sui::progress :value="25" indeterminate="false" />');
    $progressTrue = (string) $this->blade('<x-sui::progress :value="25" indeterminate="true" />');

    expect($progressFalse)->not->toContain('ui-progress--indeterminate')
        ->and($progressFalse)->toContain('aria-valuenow="25"')
        ->and($progressTrue)->toContain('ui-progress--indeterminate')
        ->and($progressTrue)->not->toContain('aria-valuenow');

    $footerPlain = (string) $this->blade('<x-sui::footer bordered="false">Content</x-sui::footer>');
    $footerDefault = (string) $this->blade('<x-sui::footer>Content</x-sui::footer>');
    $footerTrue = (string) $this->blade('<x-sui::footer bordered="true">Content</x-sui::footer>');

    expect($footerPlain)->toContain('ui-app-shell__footer--plain')
        ->and($footerDefault)->not->toContain('ui-app-shell__footer--plain')
        ->and($footerTrue)->not->toContain('ui-app-shell__footer--plain');
});

it('normalizes nav item state and navigate overrides', function () {
    config(['laravel-simplest-ui.navigation.navigate' => 'always']);

    $false = (string) $this->blade('<x-sui::nav-item href="/" active="false" disabled="false" navigate="false">Home</x-sui::nav-item>');
    $true = (string) $this->blade('<x-sui::nav-item href="/" active="true" disabled="true" navigate="true">Home</x-sui::nav-item>');

    expect($false)
        ->not->toContain('ui-nav__item--active', 'ui-nav__item--disabled', 'aria-current', 'aria-disabled', 'wire:navigate')
        ->and($true)->toContain('ui-nav__item--active', 'ui-nav__item--disabled', 'aria-current="page"', 'aria-disabled="true"', 'wire:navigate');

    $disabledButton = (string) $this->blade('<x-sui::nav-item disabled>Home</x-sui::nav-item>');
    $enabledButton = (string) $this->blade('<x-sui::nav-item :disabled="false">Home</x-sui::nav-item>');

    expect($disabledButton)->toContain('ui-nav__item--disabled')
        ->and($disabledButton)->toMatch('/<button[^>]*\sdisabled(?:\s|=|>)/')
        ->and($enabledButton)->not->toContain('ui-nav__item--disabled')
        ->and($enabledButton)->not->toMatch('/<button[^>]*\sdisabled(?:\s|=|>)/');

    $brandFalse = (string) $this->blade('<x-sui::brand href="/" label="Acme" navigate="false" />');
    $brandTrue = (string) $this->blade('<x-sui::brand href="/" label="Acme" navigate="true" />');

    expect($brandFalse)->not->toContain('wire:navigate')
        ->and($brandTrue)->toContain('wire:navigate');
});

it('normalizes boolean props on web component wrappers', function (string $component, string $attribute, string $openTemplate, string $closedTemplate) {
    $opened = (string) $this->blade($openTemplate);
    $closed = (string) $this->blade($closedTemplate);

    preg_match('/<sui-'.$component.'\b[^>]*>/s', $opened, $openedTag);
    preg_match('/<sui-'.$component.'\b[^>]*>/s', $closed, $closedTag);

    expect($openedTag[0] ?? '')
        ->toMatch('/\s'.preg_quote($attribute, '/').'(?=\s|>)/')
        ->and($closedTag[0] ?? '')->not->toMatch('/\s'.preg_quote($attribute, '/').'(?=\s|>)/');
})->with([
    ['modal', 'open', '<x-sui::modal label="Filters" :open="true">Content</x-sui::modal>', '<x-sui::modal label="Filters" open="false">Content</x-sui::modal>'],
    ['modal', 'disable-backdrop-close', '<x-sui::modal label="Filters" disable-backdrop-close="true">Content</x-sui::modal>', '<x-sui::modal label="Filters" :disable-backdrop-close="false">Content</x-sui::modal>'],
    ['drawer', 'open', '<x-sui::drawer label="Filters" open>Content</x-sui::drawer>', '<x-sui::drawer label="Filters" open="0">Content</x-sui::drawer>'],
    ['dropdown', 'open', '<x-sui::dropdown open="true">Item</x-sui::dropdown>', '<x-sui::dropdown open="false">Item</x-sui::dropdown>'],
    ['popover', 'open', '<x-sui::popover label="Details" open>Content</x-sui::popover>', '<x-sui::popover label="Details" :open="false">Content</x-sui::popover>'],
    ['accordion', 'multiple', '<x-sui::accordion multiple="true">Item</x-sui::accordion>', '<x-sui::accordion multiple="false">Item</x-sui::accordion>'],
    ['avatar-group', 'open', '<x-sui::interactive-avatar-group open>Content</x-sui::interactive-avatar-group>', '<x-sui::interactive-avatar-group open="false">Content</x-sui::interactive-avatar-group>'],
    ['avatar-group', 'show-names', '<x-sui::interactive-avatar-group show-names="true">Content</x-sui::interactive-avatar-group>', '<x-sui::interactive-avatar-group :show-names="false">Content</x-sui::interactive-avatar-group>'],
]);

it('normalizes the accordion item open class', function () {
    $opened = (string) $this->blade('<x-sui::accordion-item title="Details" open="true">Content</x-sui::accordion-item>');
    $closed = (string) $this->blade('<x-sui::accordion-item title="Details" open="false">Content</x-sui::accordion-item>');

    expect($opened)->toContain('ui-accordion__item open')
        ->and($closed)->toContain('ui-accordion__item')
        ->and($closed)->not->toContain('ui-accordion__item open');
});

it('normalizes layout and app-shell boolean flags', function () {
    $this->withoutVite();

    $layoutFalse = (string) $this->blade(<<<'BLADE'
        <x-sui::layout
            title="Test"
            theme-toggle="false"
            account-links="false"
            show-bar="false"
            header-floating="false"
            mobile-navigation="false"
            alerts-collapsible="false"
        >
            <x-slot:sidebar>Navigation</x-slot:sidebar>
            <x-slot:alerts><x-sui::alert title="Notice">Body</x-sui::alert></x-slot:alerts>
            Content
        </x-sui::layout>
        BLADE);

    expect($layoutFalse)
        ->not->toContain('data-theme-choice', 'data-sui-theme-tabs', 'ui-app-shell__bar', 'ui-app-shell__sidebar', 'ui-app-shell__header--floating', 'data-sui-mobile-navigation', 'data-sui-alerts-collapsible', 'data-sui-alerts-toggle')
        ->toContain('ui-app-shell__alerts');

    $layoutStringFalseSidebar = (string) $this->blade('<x-sui::layout title="Test" sidebar="false">Content</x-sui::layout>');

    expect($layoutStringFalseSidebar)->not->toContain('ui-app-shell__sidebar');

    $layoutTrue = (string) $this->blade('<x-sui::layout title="Test" theme-toggle="true">Content</x-sui::layout>');

    expect($layoutTrue)->toContain('data-sui-theme-tabs', 'document.documentElement.dataset.theme');

    $shellFalse = (string) $this->blade('<x-sui::app-shell title="Test" theme-toggle="false" account-links="false" show-bar="false" header-sticky="false" header-floating="false" mobile-navigation="false" alerts-collapsible="false" sidebar="false">Content</x-sui::app-shell>');
    $shellTrue = (string) $this->blade('<x-sui::app-shell title="Test" theme-toggle="true">Content</x-sui::app-shell>');

    expect($shellFalse)
        ->not->toContain('ui-app-shell__bar', 'ui-app-shell__sidebar', 'ui-app-shell__header--floating', 'ui-app-shell__header--sticky', 'data-sui-mobile-navigation')
        ->and($shellTrue)->toContain('data-sui-theme-tabs');
});
