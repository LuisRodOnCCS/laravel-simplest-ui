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
    @if ($responsiveNavigation)
        <div data-sui-mobile-navigation>
    @endif
    <div {{ $shellAttributes->class($showSidebar ? 'ui-app-shell' : 'ui-container') }}>
        @isset($barSlot)
            <div class="ui-app-shell__bar">{{ $barSlot }}</div>
        @endisset
        @if ($showSidebar)
            <aside @class(['ui-app-shell__sidebar', 'ui-app-shell__sidebar--sticky' => $sidebarMode === 'sticky', 'ui-app-shell__sidebar--scroll' => $sidebarMode === 'scroll']) @if ($responsiveNavigation) data-sui-navigation-sidebar @endif>
                <div class="ui-app-shell__brand">
                    {{ $brandSlot ?? $brandText }}
                </div>

                @isset($sidebarSlot)
                    <div @if ($responsiveNavigation) data-sui-navigation-content @endif>{{ $sidebarSlot }}</div>
                @endisset
            </aside>
        @endif

        <div class="ui-app-shell__content">
            <header @class(['ui-app-shell__header', 'ui-app-shell__header--sticky' => $stickyHeader, 'ui-app-shell__header--floating' => $floatingHeader]) @if ($floatingHeader) data-sui-floating-header @endif>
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
    @if ($responsiveNavigation)
        <button type="button" class="sui-mobile-navigation__control sui-mobile-navigation__trigger" data-sui-navigation-trigger
            aria-label="{{ $openNavigationLabel }}" aria-expanded="false" aria-controls="{{ $navigationId }}">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <sui-drawer id="{{ $navigationId }}" label="{{ $navigationLabel }}" hide-close-button hidden
            class="sui-mobile-navigation__drawer" data-sui-navigation-drawer>
            <span slot="title">{{ $navigationLabel }}</span>
            <div data-sui-navigation-drawer-content></div>
            <button type="button" slot="footer" class="sui-mobile-navigation__control sui-mobile-navigation__close"
                data-sui-navigation-close aria-label="{{ $closeNavigationLabel }}">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
        </sui-drawer>
        </div>
    @endif
@endif
