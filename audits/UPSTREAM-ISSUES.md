# Upstream issue registry

Single source of truth for defects found in `@luisrodonccs/simplest-ui` while
integrating this package. Keep the evidence in the linked files; this registry
holds the identifier, status and reproduction so the findings can be filed
upstream later without reconstructing context.

IDs continue the upstream `SUI-AUDIT-*` sequence. `SUI-AUDIT-001` to
`SUI-AUDIT-019` were recorded against 0.3.0 in the upstream `DEBUGGING.md`; this
file tracks their status against 0.4.1 and owns every newer finding. A defect
that was found before this registry existed still receives an identifier when
its evidence is retired, so it can be cited (see `SUI-AUDIT-021`).

## Conventions

- **Status values:** `open` (reproduced and unfixed), `needs-recheck` (affected
  area changed or never verified against the pinned version), `fixed` (verified
  fixed in the pinned version), `superseded` (replaced by another entry).
- **Pinned version:** 0.4.1 (`package.json` and `public/build/sui.version`).
- **Evidence:** every entry links to a committed reproduction or states that the
  evidence was a temporary probe. A temporary probe is not a regression test.
- **Filing:** one registry entry becomes one upstream issue. Do not add prose to
  the roadmap; cite the ID instead.

## Active findings

### SUI-AUDIT-020 — Escape stops closing stacked overlays in Firefox

| Field | Value |
| --- | --- |
| Severity | Medium. Keyboard users cannot dismiss an open overlay; the page stays scroll-locked. |
| Status | `open` |
| Affected | `sui-drawer` and `sui-modal`, Simplest UI 0.4.0; overlay JavaScript is unchanged in 0.4.1. |
| Environment | Firefox (Playwright 1.65.1). Not reproduced in Chromium 159 or WebKit 27.2. |
| Reproducible | Yes, deterministically, with the sequence below. |

Minimal reproduction: on a page that contains one drawer and one modal, open and
close each overlay once, expand and close `sui-avatar-group`, then open both
overlays and press Escape. The topmost overlay stays open.

```js
// Workbench page: http://127.0.0.1:8127 (npm run build + composer serve)
// Then run: npm run test:browser, and enable the Firefox nested-Escape case.
```

Observed: `close()` is never invoked, the document-level `keydown` handler is no
longer registered, and both elements still report a held scroll lock while
`document.body` stays locked. Instrumentation showed no `sui-close` event.

Expected: Escape closes only the topmost overlay, releases its scroll lock and
returns focus, matching Chromium and WebKit.

Scope notes: reproduces with raw `sui-drawer`/`sui-modal` elements, so the
Laravel adapter is not involved. It also reproduces when the two overlays are
opened through their `open` property in the same task; it does not reproduce
when the opens are separated by a pause.

Evidence: [`../tests/browser/overlay-motion.test.js`](../tests/browser/overlay-motion.test.js),
which runs the nested-Escape case in Chromium and WebKit only.

Consumer impact: a Firefox user can lose Escape dismissal after several overlay
interactions. Workaround: provide an explicit close control, which this package
already renders unless `hide-close-button` is set.

Upstream ask: investigate overlay registration/teardown after repeated open and
close cycles in Firefox, and keep the document-level Escape handler alive while
any overlay is open.

## Closed findings with regression coverage

These defects were fixed in the pinned version. Their audit directories were
removed under [`README.md`](README.md); the reproduction now runs as a permanent
browser test.

### SUI-AUDIT-021 — Overlays resolved `position: fixed` against a transformed ancestor

| Field | Value |
| --- | --- |
| Severity | High. A drawer or modal inside a transformed card covered only the card, and the sticky header intercepted its pointer events. |
| Status | `fixed` in 0.4.0 |
| Affected | `sui-drawer` and `sui-modal`, Simplest UI 0.3.x |
| Environment | Chromium, Firefox and WebKit at 375×812 and 1280×800 |

Observed on 0.3.1: the backdrop measured the ancestor card's border box
(`left 17, top 79, 341×152.375` at 375×812 for the drawer) instead of the
viewport. A `transform` (or `filter`, `perspective`, `will-change`,
`contain: paint`) makes the ancestor the containing block for `position: fixed`
descendants and traps the overlay in its stacking context, so a higher `z-index`
cannot recover it.

Expected: the backdrop covers the viewport, the sticky header is behind it and
the scroll lock applies.

Fixed in 0.4.0 by rendering the overlays as native modal `<dialog>` elements in
the browser top layer. Regression coverage:
[`../tests/browser/overlay-transformed-ancestor.test.js`](../tests/browser/overlay-transformed-ancestor.test.js)
with its fixture, six cases per engine plus the untransformed control.

### SUI-AUDIT-022 — Mobile app-shell auto rows stretched on short pages

| Field | Value |
| --- | --- |
| Severity | Medium. The bar, sidebar and content rows expanded to fill the viewport, leaving large empty blocks and pushing the page content down on short mobile pages. |
| Status | `fixed` in 0.4.1 |
| Affected | `ui-app-shell` on mobile widths, Simplest UI 0.4.0 |
| Environment | Chromium, Firefox and WebKit at 375×800 |
| Reproducible | Yes, deterministically, with a short shell page at a mobile viewport. |

Observed on 0.4.0: `.ui-app-shell` keeps `min-height: 100vh` while the mobile
media query switches it to `auto` rows; the default `align-content: stretch`
distributes the remaining height across those rows. The bar grew from its
content height to roughly a third of the viewport, and the header or sidebar no
longer sat directly against its predecessor.

Expected: `auto` rows stay content-sized on mobile, with the leftover viewport
height below the content.

Fixed in 0.4.1 by adding `align-content: start` to the mobile `.ui-app-shell`
rule in the core stylesheet. Regression coverage:
[`../tests/browser/app-shell-mobile.test.js`](../tests/browser/app-shell-mobile.test.js),
which checks short bar-only and bar-plus-sidebar shells in all three engines.


## 0.3.0-era findings against 0.4.0

Status as of 0.4.0. Simplest UI 0.4.1 changes only the mobile `.ui-app-shell`
alignment plus version metadata, so these component statuses still apply.
Checked by inspecting the published manifest, the published JavaScript and
this package's probes; entries marked `needs-recheck` were not re-run in a
browser against 0.4.0 and must not be reported as fixed.

| ID | Finding | Status | Basis |
| --- | --- | --- | --- |
| SUI-AUDIT-001 | Drawer manifest omitted `hide-close-button` | `fixed` | 0.4.0 manifest lists the attribute and property; runtime renders the opt-out. |
| SUI-AUDIT-002 | Dropdown `sui-select`/`sui-toggle` details missing from the manifest | `fixed` | 0.4.0 manifest documents `{ value }` and `{ open }`. |
| SUI-AUDIT-003 | Toast message-only `show`, property updates and types | `needs-recheck` | Contract now says "title or message"; runtime not re-probed. |
| SUI-AUDIT-004 | Tooltip content update leaves generated text stale | `needs-recheck` | Tooltip code unchanged in 0.4.0. |
| SUI-AUDIT-005 | Reconnecting an open dialog does not reacquire scroll lock | `needs-recheck` | 0.4.0 reacquires on connect; browser behavior not re-probed. |
| SUI-AUDIT-006 | Modal `hide-close-button` advertised but not honored | `fixed` | 0.4.0 manifest lists it and the modal runtime honors `hideCloseButton`. |
| SUI-AUDIT-007 | Popover accessible name stale after `label` change | `needs-recheck` | Popover code unchanged in 0.4.0. |
| SUI-AUDIT-008 | Tooltip `content` missing from property metadata | `fixed` | Property is documented; writeability is tracked by 009. |
| SUI-AUDIT-009 | Getter-only properties (`popover.label`, `accordion.multiple`, `toast.duration`) | `needs-recheck` | Not changed in 0.4.0 as far as the published sources show. |
| SUI-AUDIT-010 | Tooltip content replacement leaves a dangling description | `needs-recheck` | Tooltip code unchanged in 0.4.0. |
| SUI-AUDIT-011 | Popover content removal leaves a dangling `aria-controls` | `needs-recheck` | Popover code unchanged in 0.4.0. |
| SUI-AUDIT-012 | Mixed dialog scroll locks fail when the first opened closes first | `needs-recheck` | Dialogs were rewritten for 0.4.0; re-run both orders. |
| SUI-AUDIT-013 | Disabled tab selection policy, including all-disabled tabs | `needs-recheck` | Tabs code unchanged; still not documented upstream. |
| SUI-AUDIT-014 | One Escape closes two stacked dialogs | `superseded` | 0.4.0 closes only the topmost; the Firefox case is 020. |
| SUI-AUDIT-015 | Trigger slot reassignment leaves the old ARIA reference | `needs-recheck` | Popover/tooltip code unchanged in 0.4.0. |
| SUI-AUDIT-016 | Explicitly slotted trigger loses precedence to a preceding button | `needs-recheck` | Selector logic unchanged in 0.4.0. |
| SUI-AUDIT-017 | Toast host classes removed on connect or variant change | `needs-recheck` | Toast host-class handling not re-probed. |
| SUI-AUDIT-018 | Disabled tooltip trigger still shows the tooltip on wrapper hover | `needs-recheck` | Tooltip code unchanged in 0.4.0. |
| SUI-AUDIT-019 | Tooltip replaces an existing `aria-describedby` | `needs-recheck` | Tooltip code unchanged in 0.4.0. |

## Filing checklist

1. Reproduce against the pinned version from a clean install; record browser and
   Playwright versions.
2. Attach the minimal markup and the exact steps; link the committed evidence
   file rather than pasting diagnostics.
3. State expected versus observed behavior and the consumer impact.
4. Note any workaround this package already provides.
5. Update the entry to `open` with the upstream issue link, or close it as
   `fixed` with the fixing version and the evidence.
