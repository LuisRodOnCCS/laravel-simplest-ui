@php($gradientId = 'sui-brand-'.Illuminate\Support\Str::lower(Illuminate\Support\Str::random(8)))
<svg class="sui-brand-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 83.49 83.49" role="img"
    style="height: var(--sui-brand-mark-size, 2rem); width: auto;">
    <title>Laravel Simplest UI</title>
    <defs>
        <linearGradient id="{{ $gradientId }}" x1="5.74" y1="4.6" x2="75.66" y2="76.74" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="var(--sui-color-primary, #6366f1)" />
            <stop offset="1" stop-color="var(--sui-color-secondary, #ec4899)" />
        </linearGradient>
    </defs>
    <rect width="83.49" height="83.49" rx="12.62" fill="url(#{{ $gradientId }})" />
    <g fill="var(--sui-color-primary-contrast, #fff)">
        <rect x="10.18" y="10.6" width="63.12" height="9.48" rx="2.88" />
        <rect x="10.18" y="24.19" width="17.88" height="47.42" rx="2.88" />
        <rect x="32.32" y="24.19" width="40.99" height="47.42" rx="2.88" />
    </g>
</svg>
