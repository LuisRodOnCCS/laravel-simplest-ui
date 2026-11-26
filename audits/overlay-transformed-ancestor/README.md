# Overlay inside a transformed ancestor — upstream-only reproduction

Static reproduction of the defect described in
[`../overlay-transformed-ancestor.md`](../overlay-transformed-ancestor.md).

It contains no Laravel, Livewire or Blade code: a plain HTML page loading the
published `@luisrodonccs/simplest-ui` 0.3.1 CSS and Web Components, plus a
Playwright assertion script.

## Run

```bash
npm run repro:overlay
```

The script starts a Vite dev server (no build, no bundler configuration), serves
the repository root so the page links the installed package exactly as the
upstream README documents, and runs the cases in Chromium, Firefox and WebKit at
375×812 and 1280×800. The harness pre-bundles the package's bare dependencies
(`optimizeDeps.include`) because serving the deep `lit` module graph file by file
is slow on Windows and can make Vite's dev-server close hang for minutes.

A single engine is enough while iterating:

```bash
SUI_REPRO_ENGINES=chromium npm run repro:overlay
```

The overlay is opened through its public `open` property, exactly as the Laravel
adapter's event bridge does, so the assertion does not depend on Playwright's
click actionability. The buttons remain in the page for manual inspection.

## Result against the published 0.3.1

The suite fails. That is the point: it is the defect report expressed as an
executable contract.

- `drawer outside any transformed ancestor` passes in all three engines and both
  viewports. It proves the harness and the overlay's own behaviour are sound.
- `drawer inside a transformed card` and `modal inside a transformed card` fail.

Measured at 375×812 in Chromium:

| case | backdrop measured | viewport |
| --- | --- | --- |
| transformed drawer | `left 17, top 79, 341×152.375` | `375×812` |
| transformed modal | `left 17, top 249.375, 341×132.875` | `375×812` |

The backdrop equals the ancestor card's border box instead of the viewport. The
same values are reproduced in Firefox and WebKit within sub-pixel rounding, and
at 1280×800 (`1246×132.875` for the card width).

## Result against the candidate fix

The corrected suite passed against the first `npm pack` candidate built from the
upstream fix. It was installed with `npm install --no-save --no-package-lock`
while it still reported `0.3.1`, so the version cannot identify it; the validated
artifact was `luisrodonccs-simplest-ui-0.3.1.tgz` with SHA-256
`8d7762d41b572a104ec5fc88b0839d1f6e7d439bbb55528c150bc812978ab0af`.

In Chromium, Firefox and WebKit, at 375×812 and 1280×800, the backdrop measures
the full viewport, the sticky header is covered and the scroll lock applies. The
candidate changes only the JavaScript of `sui-drawer` and `sui-modal`: it swaps
`.backdrop` for a `<dialog>` opened with `showModal()`, so the overlay lives in
the top layer and stops resolving against the transformed ancestor. `styles.css`,
`components.css` and the manifests are byte-identical to 0.3.1.

One harness assertion was corrected: the panel-center hit test now checks that
the target belongs to the overlay (host, shadow tree or slotted content) instead
of demanding the host itself. The modal's panel center lands on its slotted
paragraph, a document-tree node, so the previous wording was only satisfied by
panels whose center happened to be empty shadow content.

The later motion and avatar candidate has SHA-256
`56f6a6b6a79568d7899ec32de18aba0a02f26caa2471447b453c973d56a29d8b`.
That candidate, plus a safety timeout for unfinished exit animations and the
version bump, became the published 0.4.0. The reproduction passes against 0.4.0
in all three engines and both viewports; the suite is no longer a defect report
but a regression guard.

An earlier harness run stalled on Vite navigation. The cause was the harness,
not the package: `optimizeDeps.disabled` made Vite serve the deep `lit` module
graph file by file, and its dev-server close could hang for minutes. The harness
now pre-bundles those bare dependencies.

The workbench probe
`node --test audits/overlay-transformed-ancestor/overlay-motion.test.mjs`
covers entry and exit motion, scroll lock, reduced motion, the interactive
avatar group and nested Escape. Nested Escape is excluded in Firefox because of
an open core defect documented in [`../overlay-transformed-ancestor.md`](../overlay-transformed-ancestor.md).

## Cause

`sui-drawer` and `sui-modal` render `.backdrop` with `position: fixed; inset: 0`
inside their shadow root, and paint it with `z-index: var(--sui-z-drawer-backdrop)`
or its modal equivalent. A node with a `transform` (or `filter`, `perspective`,
`will-change`, `contain: paint`) becomes the containing block for `position:
fixed` descendants, so `inset: 0` resolves against that ancestor. The overlay is
also trapped in the ancestor's stacking context, which is why a high `z-index`
cannot recover it: the sticky header paints on top and intercepts pointer events.

## Cases

1. `drawer-transform` — `sui-drawer` inside `article.ui-card.is-transformed`.
2. `modal-transform` — `sui-modal` in the same composition.
3. `drawer-control` — identical drawer outside any transformed ancestor.

The transform is applied by a class rather than `:hover` so the assertion is
deterministic. In a real page the trigger is a hover transition on the card: when
the overlay opens, the pointer lands on the overlay panel, the card loses
`:hover`, the transform disappears and the overlay jumps. Reproducing that
requires depending on pointer state, so it is documented here instead of
asserted.

Assertions per case:

- the backdrop starts at the viewport origin and equals the viewport size;
- the panel stays inside the viewport;
- pointer events at the panel center land inside the overlay (the host, its
  shadow tree or its slotted content), so the page behind it is not hit;
- the backdrop covers the sticky header (hit test at `8,8`);
- the scroll lock sets `body { overflow: hidden }`.

## Out of scope

Bundlers, Tailwind, application scaffolds, framework bindings, `z-index`
workarounds and DOM reparenting. `npx @luisrodonccs/create-simplest-ui` was not
used: its Tailwind preflight and build pipeline introduce cascade variables that
are irrelevant to this defect and would only slow down triage.

## Acceptance for the upstream fix

The fix is accepted when these assertions pass unchanged, without edits to the
page or to the overlay contract. The `<dialog>` + `showModal()` candidate meets
that bar in the three engines and should ship as a new version, expected `0.4.0`,
because opening an overlay now makes the rest of the document inert, Escape is
handled natively and the top layer changes hit testing. Before publishing,
upstream still has to run its own `vitest`, `e2e`, `visual` and packed-matrix
suites, and re-check the public behaviour listed below on the source tree: open
and close events and reasons, focus restoration, Escape ordering and nested
overlays, backdrop interaction with `disable-backdrop-close`, scroll-lock
reference counting and reduced motion.
