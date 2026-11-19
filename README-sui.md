# Simplest UI for Laravel package authors

> This is the package-author reference for the asset contract and component
> catalog. The main installation and usage guide is [README.md](README.md).

Blade components and a workbench demo for
[`@luisrodonccs/simplest-ui`](https://www.npmjs.com/package/@luisrodonccs/simplest-ui).

```bash
npm install --save-dev @luisrodonccs/simplest-ui
```

## Blade components

The service provider registers the package components, so they are available in
any Blade view without extra wiring:

```blade
<x-sui::card title="Revenue">
    <x-sui::stat label="Revenue" value="$12,480" hint="+8.2% vs last month" />

    <x-slot:footer>
        <x-sui::button variant="primary">View report</x-sui::button>
    </x-slot:footer>
</x-sui::card>
```

Available components:

| Blade component | Simplest UI primitive |
| --- | --- |
| `x-sui::button`, `x-sui::badge`, `x-sui::chip`, `x-sui::alert` | CSS |
| `x-sui::spinner`, `x-sui::progress`, `x-sui::skeleton` | CSS |
| `x-sui::card`, `x-sui::empty`, `x-sui::stat`, `x-sui::table` | CSS |
| `x-sui::avatar`, `x-sui::avatar-group` | CSS |
| `x-sui::input`, `x-sui::textarea`, `x-sui::select` | CSS |
| `x-sui::checkbox`, `x-sui::radio`, `x-sui::radio-group`, `x-sui::switch` | CSS |
| `x-sui::nav`, `x-sui::nav-item`, `x-sui::nav-group-title`, `x-sui::topbar` | CSS |
| `x-sui::drawer`, `x-sui::modal` | Web Component |
| `x-sui::dropdown`, `x-sui::popover`, `x-sui::tooltip` | Web Component |
| `x-sui::tabs` + `x-sui::tab` | Web Component |
| `x-sui::accordion` + `x-sui::accordion-item` | Web Component |
| `x-sui::toast` | Web Component |

Components render standard `sui-*` markup and forward unknown attributes, so
`wire:model`, `id`, `data-*` and layout classes keep working. The dropdown,
popover and tooltip components render a trigger from their `label` prop; use the
raw `sui-*` markup when you need a custom trigger element.

Layout classes (`ui-app-shell`, `ui-grid`, `ui-stack`, `ui-cluster`,
`ui-container`, `ui-skip-link`) are used directly in Blade, as shown in the
workbench demo.

## Asset ownership

- **Workbench (this package):** Vite loads
  `workbench/resources/css/simplest-ui.css` and
  `workbench/resources/js/simplest-ui.js`.
- **Installed package (production):** the host application owns the imports.

The host must load compatible JavaScript for the Web Components in use. A
package-owned asset mode, including the required CSS and JavaScript, is planned
for Phase 4 of the [roadmap](ROADMAP.md) but is not implemented yet. Web
Components do not prevent package-owned assets; a CSS-only bundle simply cannot
provide their interactive behavior.

```css
/* resources/css/simplest-ui.css */
@import "@luisrodonccs/simplest-ui/tokens.css";
@import "@luisrodonccs/simplest-ui/styles.css";
```

```js
// resources/js/simplest-ui.js
import "@luisrodonccs/simplest-ui/components.js";
```

The application imports these files once from its own Vite entrypoint. Do not
copy files from the package `dist` directory into `public/` and do not use
`asset('vendor/simplest-ui/...')`.

## Workbench demo

```bash
npm install
npm run build
composer serve
```

`npm run dev` starts the Vite dev server for the workbench entrypoints. The demo
view lives in `workbench/resources/views/demo.blade.php` and exercises the layout,
CSS components and every registered Web Component.
