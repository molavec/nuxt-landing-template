import landingConfig from './landing.config.json';

const headLinks: Array<Record<string, string>> = [];
if (landingConfig.fonts?.googleFontsUrl) {
  headLinks.push(
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: landingConfig.fonts.googleFontsUrl }
  );
}

const headScripts: Array<{ src: string; defer: boolean }> = [];
if (landingConfig.alpine?.mode !== 'never') {
  for (const pluginUrl of landingConfig.alpine?.plugins || []) {
    headScripts.push({ src: pluginUrl, defer: true });
  }
  if (landingConfig.alpine?.cdnUrl) {
    headScripts.push({ src: landingConfig.alpine.cdnUrl, defer: true });
  }
}

export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  telemetry: false,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      title: 'Nuxt Static Landing Template',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'format-detection', content: 'telephone=no' },
        {
          name: 'description',
          content:
            'Starter template for building isolated, embeddable static Landing Pages with Nuxt, Tailwind CSS, and Alpine.js.',
        },
      ],
      link: headLinks,
      script: headScripts,
    },
  },
});
