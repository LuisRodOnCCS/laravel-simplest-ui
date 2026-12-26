# Release Notes

## [Unreleased](https://github.com/luisrodonccs/laravel-simplest-ui/compare/v0.2.0...main)

## [v0.2.0](https://github.com/luisrodonccs/laravel-simplest-ui/compare/v0.1.1...v0.2.0) - 2026-12-26

### Added

- `x-sui::account-links` session-aware entries: `method` (POST forms with CSRF
  and method spoofing), per-entry `guard` and `when` (`auth`/`guest`) visibility,
  while legacy string/array entries keep working and forms stay full-page
  submissions.

### Changed

- Standardize boolean props and attributes across the component catalog with
  value-based boolean normalization; document the convention for consumers and
  package authors, including when to use presence checks.
- Document Livewire tab-selection and single-overlay flow guidance, with
  workbench and Livewire fixture coverage and a dedicated browser probe.
- Stabilize the Livewire root-state browser probe by seeding and waiting for
  sampled frames around navigation instead of relying on navigation timing.

### Fixed

- Checkbox, radio and other boolean-driven component state now clear stale
  disabled/open/styling state for false-like values such as `:disabled="false"`
  or `"false"`, with regression coverage across the catalog.

## [v0.1.1](https://github.com/luisrodonccs/laravel-simplest-ui/compare/v0.1.0...v0.1.1) - 2026-12-18

### Changed

- Pin and bundle `@luisrodonccs/simplest-ui` 0.4.1.
- Document the clean Laravel application Vite setup and the Laravel Boost skill,
  including existing `app.css`/`app.js` entrypoints and the single asset load.

### Fixed

- Close `SUI-AUDIT-022`: mobile app-shell rows stay content-sized on short
  pages with Simplest UI 0.4.1, covered by
  `tests/browser/app-shell-mobile.test.js` in three engines.

## [v0.1.0](https://github.com/luisrodonccs/laravel-simplest-ui/compare/...v0.1.0) - 2026-12-11

### Breaking changes

- Register the component catalog under the `sui` prefix (`x-sui::*`) and remove
  the unprefixed `x-sui-*` names. Published component overrides keep working.
- Replace the example layout with `x-sui::layout`, `x-sui::app-shell` and the
  section-based `laravel-simplest-ui::layouts.app`.
- Add `host`/`package` asset modes, `@suiStyles`/`@suiScripts` and the
  `laravel-simplest-ui.assets.vite` configuration. An invalid mode now throws
  `InvalidArgumentException` instead of falling back to `host`.

### Added

- A browser event bridge for opening and closing drawers and modals from
  Livewire actions without duplicating the Web Component behavior.
- An explicit, non-blocking `Assets::publishedStatus()` diagnostic for
  published package CSS and JavaScript drift.
- `x-sui::app-shell` with app and auth variants, configurable landmarks,
  `sidebar=false`, and brand/controls/footer slots.
- An optional shell-wide bar slot and opt-in mobile sidebar navigation using
  `sui-drawer`, with one navigation tree shared across breakpoints.
- Optional sticky and floating-on-document-scroll shell header styles.
- `x-sui::layout` with locale-derived `lang`/`dir`, theme, skip link and a single
  main landmark.
- Versioned package CSS/JavaScript build with `bundledVersion()`, upstream licence
  and third-party notices, plus additive `--force` republishing.
- Documentation for cross-package integration, overrides, upgrading, version
  compatibility, RTL/CSP/Livewire limitations and the single asset-load rule.
- Tests for a fake consumer package, published overrides and both asset modes.
- Add the `x-sui::tag` wrapper for the Simplest UI ribbon tag.
- Add `x-sui::*` components for the documented Simplest UI CSS components, layout
  helpers and Web Components.
- Add a workbench demo with a Vite entrypoint that loads the public Simplest UI
  CSS and JavaScript exports.

### Changed

- Update the bundled Simplest UI assets to 0.4.0. Drawers and modals now use
  native modal dialogs in the browser top layer: `open = false` only requests
  closure and `sui-close` fires after the exit animation.
- Add `x-sui::fieldset` and `x-sui::interactive-avatar-group` for the 0.4.0
  `ui-fieldset` and `sui-avatar-group` primitives.
- Localize package-owned strings in English and Spanish through
  `laravel-simplest-ui::components.*`, including standalone components; other
  locales fall back to `app.fallback_locale` and consumers can add their own.
- Add `x-sui::theme-toggle`: a System / Light / Dark segmented control built on
  `sui-tabs`, with persisted, system-aware theming and the opt-in
  `@suiTheme` pre-paint script.
- Add `x-sui::account-links`, which renders only routes that exist and stays
  opt-in.
- Float the shell header by default on `x-sui::app-shell` and `x-sui::layout`;
  `header-floating="false"` restores the static header and `header-sticky`
  keeps only the sticky positioning.
- When Livewire is installed, `x-sui::nav-item`, `x-sui::account-links` and
  `x-sui::brand` add `wire:navigate` to their links. Control it with
  `navigation.navigate` (`auto`, `always`, `never`) or the per-component
  `navigate` prop.
- Add `x-sui::brand`, a standard brand link that accepts an image, a label, an
  initial or a slot, and ship the package logo as a theme-safe internal SVG.
- Add `x-sui::footer`, which wraps the layout footer with padding, a border and a
  responsive `ui-grid`; the auth variant renders it without the border.
- Add an opt-in `alerts` slot to the layout for application-wide banners at the
  top of the main content. The region is a `ui-grid--auto`, so several alerts
  become grid items; alerts stay contextual and toasts cover transient feedback.
- Let people collapse the alerts region from a control above the grid; the choice
  persists in `localStorage`, is applied before the first paint and survives
  `wire:navigate` and Livewire morphs. `alerts-collapsible="false"` locks the
  region for mandatory banners.
- Render `ui-app-shell__bar` by default with the brand and move the page title to
  the header; `show-bar="false"` restores the previous composition.
- Reinitialize responsive navigation and floating headers after Livewire
  navigation; full Livewire compatibility remains under investigation.
- Default the desktop sidebar to the core sticky behavior and expose sticky,
  scroll and static sidebar modes. Section-based layouts accept typed shell
  options through `suiLayout`.
- Update the bundled Simplest UI assets to 0.3.1.
- Preserve caller-provided form descriptions alongside generated help and error
  references, and expose explicitly named table wrappers as regions.
- Avoid duplicate `role` attributes when overriding the spinner or progress role.
- Use a dedicated app shell header and align switch and radio group semantics
  with the Simplest UI component contracts.

### Removed

- Remove the scaffold placeholder migration, route, translation stub, view and
  Artisan command. The package ships no migrations or commands, and the tests
  assert their absence.

### Fixed

- Make scrollable table regions keyboard-focusable and label them from their
  caption.
