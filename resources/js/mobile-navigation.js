const navigationCleanups = new Map();

const handleOverlayEvent = (event, action) => {
    const id = event.detail?.id;
    if (typeof id !== 'string' || !id) return;

    const element = document.getElementById(id);
    if (!element || !['sui-drawer', 'sui-modal'].includes(element.localName) || !customElements.get(element.localName)) return;

    if (action === 'open') {
        element.open = true;
    } else if (typeof element.close === 'function') {
        element.close();
    }
};

document.addEventListener('sui:overlay-open', (event) => handleOverlayEvent(event, 'open'));
document.addEventListener('sui:overlay-close', (event) => handleOverlayEvent(event, 'close'));

const initializeNavigation = () => {
    navigationCleanups.forEach((cleanup, root) => {
        if (!root.isConnected) {
            cleanup();
            navigationCleanups.delete(root);
        }
    });
    document.querySelectorAll('[data-sui-mobile-navigation]:not([data-sui-navigation-ready])').forEach((root) => {
        const sidebar = root.querySelector('[data-sui-navigation-sidebar]');
        const content = root.querySelector('[data-sui-navigation-content]');
        const destination = root.querySelector('[data-sui-navigation-drawer-content]');
        const drawer = root.querySelector('[data-sui-navigation-drawer]');
        const trigger = root.querySelector('[data-sui-navigation-trigger]');
        const close = root.querySelector('[data-sui-navigation-close]');
        if (!sidebar || !content || !destination || !drawer || !trigger || !close) return;

        const media = window.matchMedia('(max-width: 767px)');
        let restoreWideFocus = false;
        const moveNavigation = () => {
            if (media.matches) {
                destination.append(content);
            } else {
                if (drawer.open) {
                    restoreWideFocus = true;
                    drawer.close('dismiss');
                }
                sidebar.append(content);
                if (document.activeElement === trigger) {
                    content.querySelector('a, button, [tabindex]:not([tabindex="-1"])')?.focus();
                }
            }
        };
        trigger.addEventListener('click', () => {
            trigger.focus();
            drawer.open = true;
        });
        close.addEventListener('click', () => drawer.close('dismiss'));
        drawer.addEventListener('sui-open', () => trigger.setAttribute('aria-expanded', 'true'));
        drawer.addEventListener('sui-close', () => {
            trigger.setAttribute('aria-expanded', 'false');
            if (restoreWideFocus && !media.matches) {
                restoreWideFocus = false;
                // WebKit keeps focus inside a just-closed modal dialog until the
                // next task, so a frame is not enough to move it to the sidebar.
                setTimeout(() => {
                    if (media.matches) return;
                    content.querySelector('a, button, [tabindex]:not([tabindex="-1"])')?.focus();
                }, 0);
            }
        });
        destination.addEventListener('click', (event) => {
            if (event.target instanceof Element && event.target.closest('a[href]:not([aria-disabled="true"])')) {
                drawer.close('dismiss');
            }
        });
        media.addEventListener('change', moveNavigation);
        navigationCleanups.set(root, () => media.removeEventListener('change', moveNavigation));
        moveNavigation();
        drawer.hidden = false;
        root.setAttribute('data-sui-navigation-ready', '');
    });
};

const updateFloatingHeaders = () => {
    document.querySelectorAll('[data-sui-floating-header]').forEach((header) => {
        header.classList.toggle('ui-app-shell__header--scrolled', window.scrollY > 0);
    });
};

const start = () => {
    updateFloatingHeaders();
    customElements.whenDefined('sui-drawer').then(initializeNavigation);
};

window.addEventListener('scroll', updateFloatingHeaders, { passive: true });
document.addEventListener('livewire:navigated', start);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
    start();
}
