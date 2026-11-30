<script setup lang="ts">
useHead({
  title: 'Promo Demo — Nuxt Static Landing Template',
});
</script>

<template>
  <main class="lp-font-body lp-text-content lp-bg-white">
    <section class="promo-banner lp-py-20 lp-px-6 lp-text-white lp-text-center">
      <div class="lp-max-w-3xl lp-mx-auto">
        <p class="lp-text-xs lp-font-semibold lp-uppercase lp-tracking-widest lp-text-sky-200 lp-mb-4">
          Landing Secundaria (100% estática, sin Alpine.js)
        </p>
        <h1 class="lp-font-heading lp-text-3xl md:lp-text-5xl lp-font-extrabold lp-mb-5">
          Exportación independiente por ruta
        </h1>
        <p class="lp-text-base md:lp-text-lg lp-text-slate-200 lp-mb-8">
          Esta página no usa directivas Alpine ni estilos de la página principal: el exportador genera CSS aislado exclusivo para esta ruta y omite Alpine.js automáticamente.
        </p>
        <a
          href="/"
          class="lp-inline-flex lp-items-center lp-px-6 lp-py-3 lp-rounded-lg lp-bg-white lp-text-secondary lp-font-semibold lp-no-underline hover:lp-bg-slate-100 lp-transition-colors"
        >
          Volver al inicio
        </a>
      </div>
    </section>
  </main>
</template>

<style>
.promo-banner {
  background: linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%);
}
</style>
