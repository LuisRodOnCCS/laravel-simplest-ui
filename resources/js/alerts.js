import { guardRootAttributes } from './root-state.js';

const STORAGE_KEY = 'sui-alerts';
const ROOT_ATTRIBUTE = 'suiAlerts';
const TOGGLE_SELECTOR = '[data-sui-alerts-toggle]';

const root = () => document.documentElement;

// Used when localStorage is unavailable (private mode, blocked cookies) so the
// choice still holds for the current document.
let fallback = null;
let memoryOnly = false;

const readStored = () => {
    if (memoryOnly) {
        return fallback;
    }

    try {
        return window.localStorage.getItem(STORAGE_KEY) === 'hidden';
    } catch {
        memoryOnly = true;

        return fallback;
    }
};

const persist = (hidden) => {
    fallback = hidden;

    try {
        if (hidden) {
            window.localStorage.setItem(STORAGE_KEY, 'hidden');
        } else {
            window.localStorage.removeItem(STORAGE_KEY);
        }
    } catch {
        // Storage can be unavailable; the document still switches for this view.
        memoryOnly = true;
    }
};

const isHidden = () => root().dataset[ROOT_ATTRIBUTE] === 'hidden';

const setRoot = (hidden) => {
    if (hidden) {
        root().dataset[ROOT_ATTRIBUTE] = 'hidden';
    } else {
        delete root().dataset[ROOT_ATTRIBUTE];
    }
};

const sync = () => {
    const expanded = isHidden() ? 'false' : 'true';

    document.querySelectorAll(TOGGLE_SELECTOR).forEach((toggle) => {
        toggle.setAttribute('aria-expanded', expanded);
    });
};

const apply = (hidden) => {
    setRoot(hidden);
    persist(hidden);
    sync();

    document.dispatchEvent(new CustomEvent('sui:alerts-change', {
        detail: { hidden },
        bubbles: true,
    }));
};

document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const toggle = target?.closest(TOGGLE_SELECTOR);

    if (!toggle) {
        return;
    }

    apply(!isHidden());
});

// Livewire replaces and morphs the body without touching <html>, so the
// collapsed state survives. Only the server-rendered aria-expanded needs to be
// restored after a morph or a navigation.
let hooked = false;

const hookLivewire = () => {
    if (hooked || !window.Livewire?.hook) {
        return;
    }

    try {
        window.Livewire.hook('morphed', sync);
        hooked = true;
    } catch {
        // Older or unknown Livewire builds: `livewire:navigated` still covers
        // page navigation, which is the common case.
    }
};

const start = () => {
    setRoot(readStored());
    sync();
    hookLivewire();
};

// `wire:navigate` drops the attribute because the server cannot render it;
// restore the stored state in the same microtask so the panel never flashes.
guardRootAttributes(['data-sui-alerts'], () => {
    if (isHidden() !== readStored()) {
        start();
    }
});

document.addEventListener('livewire:init', hookLivewire);
document.addEventListener('livewire:navigated', start);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hookLivewire, { once: true });
}

start();
