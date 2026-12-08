@props([
    'label' => null,
])

@php
    $label ??= __('laravel-simplest-ui::components.theme.label');
@endphp

{{-- Set the stored choice before the custom element upgrades, so the selected
     tab is right on the first paint. A strict CSP needs a nonce for this. --}}
<script>(function(){try{var stored=localStorage.getItem('sui-theme');if(stored==='light'||stored==='dark'){var control=document.currentScript.nextElementSibling;if(control){control.setAttribute('value',stored);}}}catch(error){}})();</script>
<x-sui::tabs variant="box" value="system" :aria-label="$label" data-sui-theme-tabs {{ $attributes }}>
    <x-sui::tab name="system" :label="__('laravel-simplest-ui::components.theme.system')" />
    <x-sui::tab name="light" :label="__('laravel-simplest-ui::components.theme.light')" />
    <x-sui::tab name="dark" :label="__('laravel-simplest-ui::components.theme.dark')" />
</x-sui::tabs>
