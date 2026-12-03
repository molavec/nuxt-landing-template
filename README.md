# Nuxt Static Landing Template

Plantilla starter para crear una o múltiples **Landing Pages estáticas**, desarrollada con **Nuxt 4 / Vue 3**, **Tailwind CSS** y **Alpine.js**.

El proyecto utiliza [`nuxt-landing-exporter`](https://github.com/molavec/nuxt-landing-exporter) para compilar y exportar cada landing en archivos estáticos (`HTML`, `CSS` y `JS`) aislados y optimizados para incrustarse directamente en **WordPress, Elementor, HubSpot, Webflow o cualquier plataforma que acepte HTML**, sin depender de un servidor Node.js.

---

## Requisitos Previos

- **Node.js** >= 18.x
- **pnpm** (recomendado), `npm` o `yarn`

---

## Instalación y Desarrollo

1. Instalar dependencias:
   ```bash
   pnpm install
   ```

2. Personalizar `landing.config.json` (especialmente `scopeId` y `classPrefix` únicos para tu proyecto, además de `theme` y `fonts`).

3. Iniciar el servidor de desarrollo (disponible en `http://localhost:3000`):
   ```bash
   pnpm dev
   ```

---

## Cómo Obtener las Landings Compiladas

Para generar la versión estática de Nuxt y exportar los archivos compilados de todas las landings, ejecuta:

```bash
pnpm generate
```

Este comando ejecuta `nuxt generate && nuxt-landing-export` y deja los archivos generados en la carpeta `compiled/`.

También puedes exportar solo rutas específicas sin regenerar todo Nuxt:

```bash
pnpm export index
pnpm export index promo
```

### Estructura de salida (`compiled/`)

Cada página definida en `app/pages/` genera su propia carpeta dentro de `compiled/`:

```text
compiled/
├── index/
│   ├── index.html          # Fragmento HTML embebible
│   ├── main.css            # CSS aislado (Preflight + Tailwind + <style>)
│   ├── script.js           # JS compilado de global.js + pages/index.js
│   ├── all.html            # Todo-en-uno (<style> + HTML + <script>)
│   ├── preview.html        # Página HTML5 completa para abrir directo en navegador
│   └── minified/
│       ├── index.min.html
│       ├── main.min.css
│       ├── script.min.js
│       └── all.min.html
└── promo/
    └── ...
```

---

## Uso en WordPress (Gutenberg o Elementor)

Una vez generados los archivos compilados (privilegiando siempre las **versiones minificadas**), puedes incrustar la landing utilizando un bloque/widget de **HTML Personalizado (Custom HTML)** tanto en **Gutenberg** como en **Elementor**:

1. **Agregar el bloque**:
   - **Gutenberg**: añade un bloque **HTML personalizado** (*Custom HTML*).
   - **Elementor**: arrastra el widget **HTML** (*Custom HTML*) a la sección correspondiente.
2. **Incrustar el contenido**:
   - **Opción rápida**: pega el contenido de `all.min.html`, que ya incluye CSS, HTML y JS.
   - **Por separado**:
     - **CSS**: pega el contenido del archivo CSS generado dentro de una etiqueta `<style>...</style>` al inicio del bloque (o agrégalo en *Personalizador de WordPress > CSS Adicional* / *CSS personalizado* de Elementor).
     - **HTML**: pega el contenido del archivo HTML generado.
     - **JS**: pega el contenido del archivo JS generado dentro de una etiqueta `<script>...</script>` al final del bloque.

---

## JavaScript Personalizado por Convención

Si necesitas lógica reutilizable o componentes `Alpine.data(...)`:

- `app/landing-scripts/global.js` → se carga en todas las landings.
- `app/landing-scripts/pages/<ruta>.js` → se carga únicamente en esa ruta (ej. `app/landing-scripts/pages/index.js`).

El plugin `app/plugins/landing-scripts.client.ts` los carga automáticamente en `nuxt dev`, y `nuxt-landing-export` los compila con `esbuild` en `script.js` y `all.html`.

---

## Actualizar el Exportador

`package.json` apunta directamente a `github:molavec/nuxt-landing-exporter`. Para obtener las últimas mejoras del motor de exportación:

```bash
pnpm update nuxt-landing-exporter
```
