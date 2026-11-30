# Contexto del Proyecto

Estás construyendo una o varias Landing Pages en Nuxt que serán exportadas a HTML, CSS y JS estáticos y completamente aislados (`compiled/`) para incrustar en WordPress o cualquier CMS/plataforma que acepte HTML. Todo el runtime de Vue es eliminado durante el proceso de exportación (`nuxt-landing-export`).

# Reglas de Desarrollo

## 1. Configuración Única (`landing.config.json`)
* **SINGLE SOURCE OF TRUTH**: `scopeId`, `classPrefix`, colores, fuentes, Google Fonts, Alpine.js, `assets.baseUrl` y `features` se configuran en `landing.config.json`.
* Antes de iniciar un proyecto real a partir de esta plantilla, cambia `scopeId` (ej. `evento-2027`) y `classPrefix` (ej. `ev-`) en `landing.config.json` por nombres únicos del proyecto.

## 2. Interactividad (Alpine.js vs Vue)
* **CERO REACTIVIDAD EN VUE**: Nunca uses `ref`, `reactive`, `computed`, `methods`, ni eventos de Vue como `@click` o `:class` para interactividad en el navegador. Vue solo se usa para renderizado estático (`v-for` sobre arreglos constantes, componentes reutilizables).
* **USO DE ALPINE.JS**: Toda interactividad (modales, menús, tabs, acordeones, galerías) debe escribirse con Alpine.js directamente en el HTML (`x-data`, `x-show`, `x-on:click`, `x-bind:class`).
* **SINTAXIS LARGA OBLIGATORIA**: Usa siempre `x-on:click` y `x-bind:class` (nunca `@click` ni `:class`) para evitar conflictos con el compilador de Vue. Si un bloque tiene expresiones complejas de Alpine, envuélvelo en `<div v-pre>`.
* **SCRIPTS CUSTOM POR CONVENCIÓN**: Si necesitas registrar componentes `Alpine.data(...)` o JS propio, crea:
  * `app/landing-scripts/global.js` (para todas las rutas)
  * `app/landing-scripts/pages/<ruta>.js` (solo para una ruta específica)
  Nunca incrustes JS manualmente dentro de un script de build.

## 3. Estilos y Diseño (Tailwind CSS)
* **PREFIJO OBLIGATORIO**: Todas las clases de Tailwind DEBEN llevar el prefijo definido en `landing.config.json` (`classPrefix`, por defecto `lp-`), ej.: `lp-flex`, `md:lp-grid-cols-2`, `hover:lp-bg-primary`.
* **SIN `<style scoped>`**: Usa `<style>` normal. El exportador encapsula automáticamente todas las reglas CSS (incluido Tailwind Preflight y `<style>` custom) dentro de `#<scopeId>`.

## 4. Imágenes y Assets
* Si usas rutas relativas (ej. `/images/hero.jpg`), configura `assets.baseUrl` en `landing.config.json` con la URL pública (CDN / WordPress uploads) o utiliza directamente URLs absolutas (`https://...`).

## 5. Estructura de Archivos Vue
* **ORDEN DE ETIQUETAS**: En componentes `.vue`, mantén el orden: `<script setup>`, `<template>`, `<style>`.
