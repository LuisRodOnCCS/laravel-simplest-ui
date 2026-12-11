import { guardRootAttributes } from './root-state.js';

const STORAGE_KEY = 'sui-theme';
const TABS_SELECTOR = '[data-sui-theme-tabs]';
const CHOICES = ['system', 'light', 'dark'];

const root = () => document.documentElement;
const media = window.matchMedia?.('(prefers-color-scheme: dark)');

const storedChoice = () => {
    try {
        const value = window.localStorage.getItem(STORAGE_KEY);

        return value === 'light' || value === 'dark' ? value : 'system';
    } catch {
        return 'system';
    }
};

const persist = (choice) => {
    try {
        if (choice === 'system') {
            window.localStorage.removeItem(STORAGE_KEY);
        } else {
            window.localStorage.setItem(STORAGE_KEY, choice);
        }
    } catch {
        // Storage can be unavailable (private mode, blocked cookies); the
        // document still switches for this page view.
    }
};

const resolve = (choice) => {
    if (choice !== 'system') {
        return choice;
    }

    return media?.matches ? 'dark' : 'light';
};

const syncTabs = () => {
    const choice = storedChoice();

    document.querySelectorAll(TABS_SELECTOR).forEach((tabs) => {
        if (tabs.getAttribute('value') !== choice) {
            tabs.setAttribute('value', choice);
        }
    });
};

const apply = (choice) => {
    const theme = resolve(choice);

    // Theme changes are instant: disable transitions for one painted frame so a
    // translucent header does not fade between palettes.
    root().dataset.suiThemeSwitching = '';

    root().dataset.theme = theme;
    root().dataset.themeChoice = choice;
    persist(choice);
    syncTabs();

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            delete root().dataset.suiThemeSwitching;
        });
    });

    document.dispatchEvent(new CustomEvent('sui:theme-change', {
        detail: { theme, choice },
        bubbles: true,
    }));
};

document.addEventListener('sui-change', (event) => {
    const control = event.target instanceof Element ? event.target : null;

    if (!control?.matches(TABS_SELECTOR)) {
        return;
    }

    const choice = event.detail?.value;

    if (CHOICES.includes(choice)) {
        apply(choice);
    }
});

// A system preference change only moves the document while the choice is System.
media?.addEventListener?.('change', () => {
    if (storedChoice() === 'system') {
        apply('system');
    }
});

const start = () => {
    const choice = storedChoice();

    root().dataset.theme = resolve(choice);
    root().dataset.themeChoice = choice;
    syncTabs();
};

// `wire:navigate` copies the server-rendered attributes; restore the stored
// choice in the same microtask instead of waiting for `livewire:navigated`.
guardRootAttributes(['data-theme', 'data-theme-choice'], () => {
    const choice = storedChoice();

    if (root().getAttribute('data-theme') !== resolve(choice)
        || root().getAttribute('data-theme-choice') !== choice) {
        start();
    }
});

customElements.whenDefined('sui-tabs').then(syncTabs);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
    start();
}

document.addEventListener('livewire:navigated', start);
