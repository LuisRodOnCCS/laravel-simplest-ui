const initializeNavigation = () => {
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
                requestAnimationFrame(() => content.querySelector('a, button, [tabindex]:not([tabindex="-1"])')?.focus());
            }
        });
        destination.addEventListener('click', (event) => {
            if (event.target instanceof Element && event.target.closest('a[href]:not([aria-disabled="true"])')) {
                drawer.close('dismiss');
            }
        });
        media.addEventListener('change', moveNavigation);
        moveNavigation();
        drawer.hidden = false;
        root.setAttribute('data-sui-navigation-ready', '');
    });
};

const initializeFloatingHeaders = () => {
    const headers = document.querySelectorAll('[data-sui-floating-header]');
    if (!headers.length) return;

    const update = () => {
        headers.forEach((header) => header.classList.toggle('ui-app-shell__header--scrolled', window.scrollY > 0));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
};

const start = () => {
    initializeFloatingHeaders();
    customElements.whenDefined('sui-drawer').then(initializeNavigation);
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
    start();
}
