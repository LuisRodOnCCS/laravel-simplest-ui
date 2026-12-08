/**
 * Reassert client-owned state on <html> when another layer rewrites its
 * attributes. Livewire's `wire:navigate` copies the attributes of the fetched
 * document, so the server default theme and a missing collapsed-alerts flag
 * would land on the live document before the adapter can react.
 *
 * `reassert` must be idempotent: it runs after every observed mutation, and it
 * should only write when the value differs from the expected one.
 */
export const guardRootAttributes = (attributes, reassert) => {
    const observer = new MutationObserver(() => reassert());

    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: attributes,
    });

    return () => observer.disconnect();
};
