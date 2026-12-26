/*
 * Workbench-only asset entrypoint. It exercises the same public npm imports a
 * host Laravel application is expected to load in production.
 */
import '@luisrodonccs/simplest-ui/components.js';
import '../../../resources/js/mobile-navigation.js';
import '../../../resources/js/theme.js';
import '../../../resources/js/alerts.js';
import { SuiToast } from '@luisrodonccs/simplest-ui/components/toast';

window.SuiToast = SuiToast;

document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;

    if (!target) {
        return;
    }

    const opener = target.closest('[data-open]');

    if (opener) {
        const panel = document.getElementById(opener.dataset.open ?? '');

        if (panel) {
            panel.open = true;
        }
    }

    if (target.closest('[data-toast]')) {
        SuiToast.show({
            title: 'Changes saved',
            message: 'The workbench demo uses the public SuiToast API.',
            variant: 'success',
        });
    }
});

const flowRoot = document.querySelector('[data-overlay-flow]');

if (flowRoot) {
    const parent = document.getElementById('flow-client');
    const child = document.getElementById('flow-confirm');
    const tabs = parent?.querySelector('[data-flow-tabs]');
    const status = flowRoot.querySelector('[data-flow-status]');
    const log = flowRoot.querySelector('[data-flow-event-log]');
    let savedTab = tabs?.getAttribute('value') || 'details';
    let pendingChild = false;
    let restoreParent = false;

    const updateStatus = (text) => {
        if (status) status.textContent = text;
    };
    const updateLog = (text) => {
        if (log) log.textContent = text;
    };

    tabs?.addEventListener('sui-change', (event) => {
        const value = event.detail?.value ?? tabs.getAttribute('value');
        if (typeof value === 'string' && value !== '') {
            savedTab = value;
            updateStatus(`Selected ${value} tab`);
        }
    });

    parent?.addEventListener('sui-close', () => {
        if (!pendingChild || !child) {
            return;
        }
        pendingChild = false;
        updateLog('Parent closed; opening child.');
        child.open = true;
    });

    child?.addEventListener('sui-close', () => {
        if (!restoreParent || !parent) {
            return;
        }
        restoreParent = false;
        if (tabs) {
            tabs.value = savedTab;
        }
        parent.open = true;
        updateLog(`Child closed; restored parent on ${savedTab}.`);
        updateStatus(`Returned to ${savedTab} tab`);
    });

    document.addEventListener('click', (event) => {
        const clickTarget = event.target instanceof Element ? event.target : null;
        if (!clickTarget) {
            return;
        }

        if (clickTarget.closest('[data-flow-open]') && parent) {
            const value = tabs?.value || tabs?.getAttribute('value');
            if (typeof value === 'string' && value !== '') {
                savedTab = value;
            }
            parent.open = true;
            updateLog('Parent opened.');
            return;
        }

        if (clickTarget.closest('[data-flow-close]') && parent) {
            parent.open = false;
            updateLog('Parent closed by cancel.');
            return;
        }

        const childTrigger = clickTarget.closest('[data-flow-child]');
        if (childTrigger?.dataset.flowChild === 'flow-confirm' && parent) {
            pendingChild = true;
            parent.open = false;
            updateLog('Closing parent before opening child...');
            return;
        }

        if (clickTarget.closest('[data-flow-cancel]') && child) {
            restoreParent = true;
            child.open = false;
            updateLog('Closing child...');
            return;
        }

        if (clickTarget.closest('[data-flow-confirm]') && child) {
            restoreParent = true;
            updateStatus('Client deleted');
            child.open = false;
            updateLog('Confirming delete; returning to parent...');
        }
    });
}
