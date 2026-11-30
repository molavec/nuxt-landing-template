import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const landingConfig = JSON.parse(readFileSync(join(__dirname, 'landing.config.json'), 'utf-8'));

/** @type {import('tailwindcss').Config} */
export default {
  important: `#${landingConfig.scopeId}`,
  prefix: landingConfig.classPrefix,
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue',
  ],
  theme: {
    extend: {
      colors: landingConfig.theme?.colors || {},
      fontFamily: landingConfig.theme?.fonts || {},
    },
  },
  plugins: [],
};
