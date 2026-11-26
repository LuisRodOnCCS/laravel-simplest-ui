# Overlay inside a transformed ancestor — upstream handoff

## Status

Resolved upstream in Simplest UI 0.4.0. The Laravel sandbox reproduced a
drawer stacking/positioning problem when the overlay was inside a hovered
`ui-card`. It was reduced to a standalone reproduction with the published
package and no Laravel or Livewire code; see
[`overlay-transformed-ancestor/`](overlay-transformed-ancestor/README.md) and
run `npm run repro:overlay`. The failure was deterministic in Chromium, Firefox
and WebKit, so it was a core positioning contract issue, not a Laravel wrapper
defect.

0.4.0 renders both overlays as native modal `<dialog>` elements in the browser
top layer. The reproduction now passes unchanged in all three engines at
375×812 and 1280×800, and the package is pinned to 0.4.0.

One open upstream defect remains, tracked as `SUI-AUDIT-020` in
[`UPSTREAM-ISSUES.md`](UPSTREAM-ISSUES.md): after a page has opened and closed
both overlays once, Escape no longer closes a stacked overlay in Firefox. See
*Firefox stacked Escape* below. It does not affect the positioning contract and
does not block this adapter's release, but it should be reported upstream.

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

## Reduced reproduction

`overlay-transformed-ancestor/index.html` loads `tokens.css`, `styles.css` and
`components.js` from the published 0.3.1 package and renders a `sui-drawer` and
a `sui-modal` inside `article.ui-card.is-transformed`, plus an untransformed
control drawer. `repro.test.mjs` asserts the overlay contract at 375x812 and
1280x800 in the three engines.

Observed at 375x812 (identical in all engines within sub-pixel rounding):

| case | backdrop | viewport |
| --- | --- | --- |
| transformed drawer | `left 17, top 79, 341x152.375` | `375x812` |
| transformed modal | `left 17, top 249.375, 341x132.875` | `375x812` |
| control drawer | covers the viewport | `375x812` |

The backdrop equals the ancestor card's border box, confirming that
`position: fixed` resolves against the transformed ancestor; the same ancestor
also traps the overlay's stacking context, so the sticky header paints above it.
Only `transform` is covered by the reproduction; `filter`, `perspective`,
`will-change` and `contain: paint` create the same containing block per spec and
remain untested.

## Verification against 0.4.0

The published `@luisrodonccs/simplest-ui@0.4.0` was compared byte for byte with
the validated local candidate. `drawer.js` and `modal.js` differ only in the
hashed name of a shared chunk; `avatar-group.js`, `fieldset.css`,
`components.css` and `styles.css` are identical; the manifest differs only in its
version. The chunk gained a safety timeout that completes the exit if its
animations never finish, so the candidate evidence carries over.

`npm run repro:overlay` passes 6/6 cases per engine (21 assertions including the
per-engine groups) against 0.4.0. `overlay-motion.test.mjs` checks entry and
exit motion, scroll lock, reduced motion and the interactive avatar group
through the Laravel workbench.

## Firefox stacked Escape

Tracked as `SUI-AUDIT-020` in [`UPSTREAM-ISSUES.md`](UPSTREAM-ISSUES.md), which
is the canonical record for status, reproduction and filing notes.

Reproduction: on a page with two overlays, open the modal and then the drawer
through their public `open` property in the same task, wait until both dialogs
are modal, then press Escape. In Firefox the drawer stays open. Instrumentation
showed that `close()` is never called and the document-level Escape handler is
no longer registered, while both elements still report `holdsScrollLock`.

It also reproduces after the workbench has opened and closed each overlay once
and the avatar group has been expanded. It does not reproduce in Chromium or
WebKit, nor in Firefox when the overlays are opened with a pause between them.
The adapter is not involved: the probe drives `sui-drawer` and `sui-modal`
directly. Until upstream investigates, `overlay-motion.test.mjs` runs the
nested-Escape assertion in Chromium and WebKit only and documents the exclusion.

## Proposed upstream investigation

1. ~~Reproduce with the public 0.3.1 CSS and raw `sui-drawer`/`sui-modal` markup,
   independently of Laravel and Livewire, including a hovered card and sticky
   header.~~ Done for `transform`. Still to check: `filter`, `perspective`,
   `will-change` and clipped ancestors, and the hover transition itself.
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
