# Nuxt Static Landing Template

Plantilla starter para crear una o múltiples **Landing Pages estáticas** con **Nuxt 4 + Tailwind CSS + Alpine.js**, exportadas mediante [`nuxt-landing-exporter`](../nuxt-landing-exporter) en bloques HTML/CSS/JS completamente aislados y listos para pegar en **WordPress, Elementor, HubSpot, Webflow o cualquier plataforma que acepte HTML**.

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

## Cómo conectar `nuxt-landing-exporter` en producción

Actualmente `package.json` apunta a la carpeta hermana `"file:../nuxt-landing-exporter"` para desarrollo local. Una vez que publiques `nuxt-landing-exporter` en GitHub o npm, reemplaza esa línea por:

```json
"devDependencies": {
  "nuxt-landing-exporter": "github:molavec/nuxt-landing-exporter"
}
```

Así podrás actualizar el motor de exportación en todos tus proyectos con un simple `pnpm update nuxt-landing-exporter`.
