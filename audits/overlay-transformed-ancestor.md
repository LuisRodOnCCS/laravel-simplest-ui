# Overlay inside a transformed ancestor — upstream handoff

## Status

Open investigation for Simplest UI 0.3.1. The Laravel sandbox reproduced a
drawer stacking/positioning problem when the overlay was inside a hovered
`ui-card`. This has not yet been reduced to a standalone upstream-only
reproduction; do not treat it as a confirmed defect in the core implementation.

## Observed in the Laravel sandbox

- Laravel 13.44.1, Livewire 4.4.10, Simplest UI 0.3.1; package-mode assets.
- A Livewire component containing its trigger and `sui-drawer` was placed inside
  `x-sui::card`. The page also used a floating sticky app-shell header.
- In Chromium at a 375px viewport, opening the drawer from the hovered card
  produced a `ui-card` computed transform of `matrix(1, 0, 0, 1, 0, -2)`.
  The header intercepted clicks intended for the drawer form.
- Moving the overlay-containing component outside the card avoided the observed
  problem; the focused sandbox flow and header hit-testing passed in Chromium,
  Firefox and WebKit. This does not prove that all transformed ancestors work.
- The user also observed unusual hover behavior with drawer and modal nested in
  the card. The drawer failure was instrumented; modal-specific causality was
  not independently isolated.

## Expected consumer composition

Triggers should be usable inside cards, tables or other containers while the
associated overlay covers the viewport and handles focus, Escape and scroll.
As an interim composition, keep the trigger in the desired container but place
the overlay outside transformed or clipped ancestors and connect it by ID.

## Proposed upstream investigation

1. Reproduce with the public 0.3.1 CSS and raw `sui-drawer`/`sui-modal` markup,
   independently of Laravel and Livewire, including a hovered card and sticky
   header. Check transformed, filtered and clipped ancestors separately.
2. Assess the browser top layer (for example a modal `<dialog>`) versus a portal.
   Do not assume either is compatible without testing existing public behavior.
   Automatic DOM reparenting may interfere with frameworks that own their DOM.
3. Preserve the existing API, open/close events and reasons, focus restoration,
   Escape ordering, backdrop interaction, nested overlays, scroll-lock
   reference counting and reduced-motion behavior.
4. Verify Chromium, Firefox and WebKit, including mobile/desktop, positioning,
   hit-testing and framework-controlled content updates.

Do not add a speculative high `z-index` or move nodes automatically in the
Laravel wrappers. A high `z-index` alone cannot escape an ancestor stacking
context; the responsible layer should be determined by the isolated repro.
