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
            <x-sui::topbar class="ui-app-shell__header" :brand="$title" :mark="$resolvedMark">
                @isset($controls)
                    <x-slot:controls>{{ $controls }}</x-slot:controls>
                @endisset
            </x-sui::topbar>

            <{{ $landmark }} class="ui-app-shell__main" @if ($mainId) id="{{ $mainId }}" tabindex="-1" @endif>
                {{ $slot }}
            </{{ $landmark }}>

            @isset($footer)
                <footer>{{ $footer }}</footer>
            @endisset
        </div>
    </div>
@endif
