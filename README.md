# Nuxt Static Landing Template

Starter template for building one or more **static landing pages** with **Nuxt 4 / Vue 3**, **Tailwind CSS** and **Alpine.js**.

The project uses [`nuxt-landing-exporter`](https://github.com/molavec/nuxt-landing-exporter) to compile and export each landing into isolated, optimized static files (`HTML`, `CSS` and `JS`) that can be embedded directly into **WordPress, Elementor, HubSpot, Webflow or any platform that accepts HTML**, with no Node.js server required.

---

## Prerequisites

- **Node.js** >= 18.x
- **pnpm** (recommended), `npm` or `yarn`

---

## Installation and Development

1. **Clone the template:** Use Nuxt's native tool Giget to scaffold your project. Run the following command in your terminal:
   ```bash
   npx nuxi init -t github:molavec/nuxt-landing-template my-landing-page
   ```
   - Replace `my-landing-page` with the name of your project.

2. Navigate into your new folder and install dependencies:
   ```bash
   cd my-landing-page
   pnpm install
   ```

3. Customize `landing.config.json` (especially a unique `scopeId` and `classPrefix` for your project, plus `theme` and `fonts`).

4. Start the development server (available at `http://localhost:3000`):
   ```bash
   pnpm dev
   ```

---

## Building the Compiled Landings

To generate the static Nuxt build and export the compiled files for every landing, run:

```bash
pnpm generate
```

This command runs `nuxt generate && nuxt-landing-export` and writes the output to the `compiled/` folder.

You can also export only specific routes without regenerating the whole Nuxt site:

```bash
pnpm export index
pnpm export index promo
```

### Output structure (`compiled/`)

Each page defined in `app/pages/` gets its own folder inside `compiled/`:

```text
compiled/
├── index/
│   ├── index.html          # Embeddable HTML fragment
│   ├── main.css            # Isolated CSS (Preflight + Tailwind + <style>)
│   ├── script.js           # JS compiled from global.js + pages/index.js
│   ├── all.html            # All-in-one (<style> + HTML + <script>)
│   ├── preview.html        # Full HTML5 page to open directly in a browser
│   └── minified/
│       ├── index.min.html
│       ├── main.min.css
│       ├── script.min.js
│       └── all.min.html
└── promo/
    └── ...
```

### Which file should I use? `preview.html` vs `all.min.html`

| File | Purpose | Includes `<head>` / `<meta name="viewport">` |
| :--- | :--- | :--- |
| `preview.html` | **Reviews and previews** (open in a browser, share a review link, upload to R2/CDN). | ✅ Yes: full HTML5 document. |
| `minified/all.min.html` | **Production**: paste into a WordPress/Elementor *Custom HTML* block. | ❌ No: it's a fragment; the CMS theme provides the `<head>`. |

> **⚠️ Important:** don't share `all.min.html` as a preview link. When opened directly on a phone it has no `<meta name="viewport">`, so the browser renders it at desktop width (~980px) and scales it down: **all text looks tiny** and the `sm:`/`md:` breakpoints kick in on the phone. This is not a Tailwind sizing issue: inside WordPress it looks fine because the theme already provides the viewport.
>
> For reviews, always upload `preview.html` (for example, next to `all.min.html` in the same R2 folder).

---

## Using it in WordPress (Gutenberg or Elementor)

Once the compiled files are generated (always prefer the **minified versions**), you can embed the landing with a **Custom HTML** block/widget in both **Gutenberg** and **Elementor**:

1. **Add the block**:
   - **Gutenberg**: add a **Custom HTML** block.
   - **Elementor**: drag the **HTML** (*Custom HTML*) widget into the desired section.
2. **Embed the content**:
   - **Quick option**: paste the contents of `all.min.html`, which already includes CSS, HTML and JS.
   - **Separately**:
     - **CSS**: paste the generated CSS inside a `<style>...</style>` tag at the top of the block (or add it under *WordPress Customizer > Additional CSS* / Elementor *Custom CSS*).
     - **HTML**: paste the generated HTML.
     - **JS**: paste the generated JS inside a `<script>...</script>` tag at the end of the block.

---

## Custom JavaScript by Convention

If you need reusable logic or `Alpine.data(...)` components:

- `app/landing-scripts/global.js` → loaded on every landing.
- `app/landing-scripts/pages/<route>.js` → loaded only on that route (e.g. `app/landing-scripts/pages/index.js`).

The `app/plugins/landing-scripts.client.ts` plugin loads them automatically during `nuxt dev`, and `nuxt-landing-export` compiles them with `esbuild` into `script.js` and `all.html`.

---

## Updating the Exporter

`package.json` points directly to `github:molavec/nuxt-landing-exporter`. To get the latest export engine improvements:

```bash
pnpm update nuxt-landing-exporter
```
