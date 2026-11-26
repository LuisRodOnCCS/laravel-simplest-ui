# Release Notes

## [Unreleased](https://github.com/luisrodonccs/laravel-simplest-ui/compare/v0.1.0...1.x)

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

### Changed

- Update the bundled Simplest UI assets to 0.4.0. Drawers and modals now use
  native modal dialogs in the browser top layer: `open = false` only requests
  closure and `sui-close` fires after the exit animation.
- Add `x-sui::fieldset` and `x-sui::interactive-avatar-group` for the 0.4.0
  `ui-fieldset` and `sui-avatar-group` primitives.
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

- Make scrollable table regions keyboard-focusable and label them from their caption.
- Add `x-sui::*` components for the documented Simplest UI CSS components, layouts helpers and Web Components.
- Add a workbench demo with a Vite entrypoint that loads the public Simplest UI CSS and JavaScript exports.
## [v0.1.0](https://github.com/luisrodonccs/laravel-simplest-ui/compare/...v0.1.0) - 202x-xx-xx

Initial pre-release.
