@isset($alertsSlot)
    @if ($alertsCollapsible)
        <script>(function(){try{if(localStorage.getItem('sui-alerts')==='hidden'){document.documentElement.dataset.suiAlerts='hidden';}}catch(error){}})();</script>
    @endif

    <div class="ui-app-shell__alerts" @if ($alertsCollapsible) data-sui-alerts-collapsible @endif>
        @if ($alertsCollapsible)
            <div class="ui-app-shell__alerts-toolbar">
                <button type="button" class="ui-button ui-button--ghost ui-button--sm" data-sui-alerts-toggle
                    aria-expanded="true" aria-controls="{{ $alertsId }}">
                    <span data-sui-alerts-label="hide">{{ __('laravel-simplest-ui::components.alerts.hide') }}</span>
                    <span data-sui-alerts-label="show">{{ __('laravel-simplest-ui::components.alerts.show') }}</span>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-sui-alerts-chevron>
                        <path d="M6 15l6-6 6 6" />
                    </svg>
                </button>
            </div>
        @endif

        <div id="{{ $alertsId }}" class="ui-grid ui-grid--auto ui-app-shell__alerts-panel" data-sui-alerts-panel>
            {{ $alertsSlot }}
        </div>
    </div>
@endisset
