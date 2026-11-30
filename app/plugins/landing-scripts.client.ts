/**
 * Development helper plugin: loads convention-based landing scripts
 * (`app/landing-scripts/global.js` and `app/landing-scripts/pages/<route>.js`)
 * during `nuxt dev` so local development matches the exported `compiled/` bundle 1:1.
 *
 * This plugin is automatically stripped during `nuxt-landing-export`.
 */
export default defineNuxtPlugin(() => {
  const globalModules = import.meta.glob('../landing-scripts/global.{js,mjs,ts}', { eager: true });
  const pageModules = import.meta.glob('../landing-scripts/pages/**/*.{js,mjs,ts}');

  void globalModules;

  const route = useRoute();
  const loadRouteScript = async (path: string) => {
    const slug = path.replace(/^\/+|\/+$/g, '') || 'index';
    for (const ext of ['js', 'mjs', 'ts']) {
      const key = `../landing-scripts/pages/${slug}.${ext}`;
      if (key in pageModules) {
        await pageModules[key]();
        break;
      }
    }
  };

  loadRouteScript(route.path);
  watch(
    () => route.path,
    (newPath) => {
      loadRouteScript(newPath);
    }
  );
});
