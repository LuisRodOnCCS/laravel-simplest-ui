@if ($variant === 'auth')
    <div {{ $shellAttributes->class('ui-container') }}>
        <{{ $landmark }} class="ui-stack" @if ($mainId) id="{{ $mainId }}" tabindex="-1" @endif>
            @isset($logo)
                {{ $logo }}
            @endisset

            {{ $slot }}

            @isset($footer)
                <footer>{{ $footer }}</footer>
            @endisset
        </{{ $landmark }}>
    </div>
@else
    <div {{ $shellAttributes->class($showSidebar ? 'ui-app-shell' : 'ui-container') }}>
        @if ($showSidebar)
            <aside class="ui-app-shell__sidebar">
                <div class="ui-app-shell__brand">
                    {{ $brandSlot ?? $brandText }}
                </div>

                @isset($sidebarSlot)
                    {{ $sidebarSlot }}
                @endisset
            </aside>
        @endif

        <div class="ui-app-shell__content">
            <header class="ui-app-shell__header">
                <a class="ui-topbar__brand" href="/">
                    <span class="ui-topbar__mark" aria-hidden="true">{{ $resolvedMark }}</span>
                    <span>{{ $title }}</span>
                </a>
                @isset($controls)
                    <div class="ui-cluster">{{ $controls }}</div>
                @endisset
            </header>

            <{{ $landmark }} class="ui-app-shell__main" @if ($mainId) id="{{ $mainId }}" tabindex="-1" @endif>
                {{ $slot }}
            </{{ $landmark }}>

            @isset($footer)
                <footer>{{ $footer }}</footer>
            @endisset
        </div>
    </div>
@endif
