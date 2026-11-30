# Nuxt Static Landing Template

Plantilla starter para crear una o múltiples **Landing Pages estáticas** con **Nuxt 4 + Tailwind CSS + Alpine.js**, exportadas mediante [`nuxt-landing-exporter`](https://github.com/molavec/nuxt-landing-exporter) en bloques HTML/CSS/JS completamente aislados y listos para pegar en **WordPress, Elementor, HubSpot, Webflow o cualquier plataforma que acepte HTML**.

## Inicio rápido

1. Instala dependencias:

```bash
pnpm install
```

2. Personaliza `landing.config.json` (especialmente `scopeId` y `classPrefix` únicos para tu proyecto, además de `theme` y `fonts`).

3. Desarrolla en local con recarga instantánea:

```bash
pnpm dev
```

4. Genera y exporta todas las landings:

```bash
pnpm run generate
```

También puedes exportar solo rutas específicas sin regenerar todo Nuxt:

```bash
pnpm run export index
pnpm run export index promo
```

## Estructura de salida (`compiled/`)

Cada página definida en `app/pages/` genera su propia carpeta dentro de `compiled/`:

```text
compiled/
├── index/
│   ├── index.html          # Fragmento HTML embebible
│   ├── main.css            # CSS aislado por AST (Preflight + Tailwind + <style>)
│   ├── script.js           # JS compilado de global.js + pages/index.js
│   ├── all.html            # Todo-en-uno (<style> + HTML + <script>)
│   ├── preview.html        # Página HTML5 completa para abrir directo en navegador
│   └── minified/
│       ├── index.min.html
│       ├── main.min.css
│       ├── script.min.js
│       └── all.min.html
└── promo/
    ├── ...
    └── minified/
        └── ...
```

## JavaScript personalizado por convención

Si necesitas lógica reutilizable o componentes `Alpine.data(...)`:

- `app/landing-scripts/global.js` → se carga en todas las landings.
- `app/landing-scripts/pages/<ruta>.js` → se carga únicamente en esa ruta (ej. `app/landing-scripts/pages/index.js`).

El plugin `app/plugins/landing-scripts.client.ts` los carga automáticamente en `nuxt dev`, y `nuxt-landing-export` los compila con `esbuild` en `script.js` y `all.html`.

## Actualizar el exportador

`package.json` apunta directamente a `github:molavec/nuxt-landing-exporter`. Cuando haya mejoras en el motor de exportación, puedes actualizarlo en cualquier proyecto con:

```bash
pnpm update nuxt-landing-exporter
```
