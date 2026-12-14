import { defineConfig } from 'astro/config';

// Mientras se publica en javimata.github.io/landings-demo, la base es /landings-demo.
// Cuando el dominio demos.javimata.com esté activo, cambia DEMOS_BASE a "/" en el workflow.
const base = process.env.DEMOS_BASE ?? '/landings-demo';
const site = process.env.DEMOS_SITE ?? 'https://javimata.github.io';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
});
