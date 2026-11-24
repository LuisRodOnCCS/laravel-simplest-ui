/*
 * Workbench-only asset entrypoint. It exercises the same public npm imports a
 * host Laravel application is expected to load in production.
 */
import '@luisrodonccs/simplest-ui/components.js';
import '../../../resources/js/mobile-navigation.js';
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

    if (target.closest('[data-theme-toggle]')) {
        const root = document.documentElement;
        root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    }

    if (target.closest('[data-toast]')) {
        SuiToast.show({
            title: 'Changes saved',
            message: 'The workbench demo uses the public SuiToast API.',
            variant: 'success',
        });
    }
});
