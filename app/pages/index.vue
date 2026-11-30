<script setup lang="ts">
const faqs = [
  {
    q: '¿Por qué usar Nuxt + Tailwind + Alpine.js para landings?',
    a: 'Obtienes la experiencia de desarrollo por componentes de Nuxt y Tailwind, pero el resultado final exportado elimina Vue por completo y pesa apenas unos kilobytes.',
  },
  {
    q: '¿Los estilos de Tailwind afectan al tema de WordPress o del CMS?',
    a: 'No. Todos los estilos —incluido Tailwind Preflight y tus bloques <style>— quedan encapsulados automáticamente dentro del contenedor #scopeId y con el prefijo custom definido en landing.config.json.',
  },
  {
    q: '¿Qué archivo debo pegar en mi CMS?',
    a: 'Si tu plataforma permite pegar un único bloque HTML, usa compiled/index/minified/all.min.html. Si prefieres cargar HTML, CSS y JS por separado, usa los archivos individuales en compiled/index/minified/.',
  },
];
</script>

<template>
  <main class="lp-font-body lp-text-content lp-bg-white">
    <section class="hero-surface lp-py-20 lp-px-6">
      <div class="lp-max-w-4xl lp-mx-auto lp-text-center">
        <span
          class="lp-inline-block lp-px-3 lp-py-1 lp-mb-6 lp-text-xs lp-font-semibold lp-uppercase lp-tracking-wider lp-rounded-full lp-bg-primary/10 lp-text-primary"
        >
          Nuxt Static Landing Template
        </span>
        <h1 class="lp-font-heading lp-text-4xl md:lp-text-5xl lp-font-extrabold lp-text-secondary lp-leading-tight lp-mb-6">
          Landings estáticas listas para pegar en cualquier plataforma
        </h1>
        <p class="lp-text-lg lp-text-slate-600 lp-max-w-2xl lp-mx-auto lp-mb-8">
          Construye con Nuxt 4, Tailwind CSS y Alpine.js. Exporta bundles aislados con versión legible y minificada en un solo comando.
        </p>
        <div class="lp-flex lp-flex-wrap lp-justify-center lp-gap-4">
          <a
            href="#faq"
            class="lp-inline-flex lp-items-center lp-px-6 lp-py-3 lp-rounded-lg lp-bg-primary lp-text-white lp-font-semibold lp-no-underline hover:lp-opacity-90 lp-transition-opacity"
          >
            Ver preguntas frecuentes
          </a>
          <a
            href="/promo"
            class="lp-inline-flex lp-items-center lp-px-6 lp-py-3 lp-rounded-lg lp-border lp-border-slate-300 lp-text-secondary lp-font-semibold lp-no-underline hover:lp-bg-slate-50 lp-transition-colors"
          >
            Ver página secundaria (/promo)
          </a>
        </div>
      </div>
    </section>

    <section id="faq" class="lp-py-16 lp-px-6 lp-max-w-3xl lp-mx-auto">
      <h2 class="lp-font-heading lp-text-2xl md:lp-text-3xl lp-font-bold lp-text-secondary lp-text-center lp-mb-10">
        Preguntas frecuentes (Alpine.js)
      </h2>

      <div x-data="faqAccordion(0)" class="lp-space-y-4">
        <div
          v-for="(item, idx) in faqs"
          :key="idx"
          class="lp-border lp-border-slate-200 lp-rounded-xl lp-overflow-hidden"
        >
          <button
            type="button"
            class="lp-w-full lp-flex lp-items-center lp-justify-between lp-p-5 lp-text-left lp-font-semibold lp-text-secondary lp-bg-white hover:lp-bg-slate-50 lp-transition-colors"
            :x-on:click="`toggle(${idx})`"
            :x-bind:aria-expanded="`isOpen(${idx})`"
          >
            <span>{{ item.q }}</span>
            <span
              class="lp-ml-4 lp-text-primary lp-font-bold lp-transition-transform"
              :x-bind:class="`isOpen(${idx}) ? 'lp-rotate-45' : ''`"
            >
              +
            </span>
          </button>
          <div
            x-cloak
            :x-show="`isOpen(${idx})`"
            class="lp-px-5 lp-pb-5 lp-text-slate-600 lp-leading-relaxed"
          >
            {{ item.a }}
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style>
.hero-surface {
  background: radial-gradient(circle at 20% 20%, rgba(14, 165, 233, 0.12), transparent 55%),
    linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
}
</style>
