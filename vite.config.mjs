import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const pages = ['punta-cana', 'europa', 'cartagena', 'san-andres', 'mexico'];

// No fijar una URL de vista previa o del proyecto original en una copia del sitio.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.RUTAS_SITE_URL || (productionHost && `https://${productionHost}`);
const url = site && new URL(site);
if (url && (url.protocol !== 'https:' || url.href !== `${url.origin}/`)) {
  throw new Error('RUTAS_SITE_URL debe ser un origen HTTPS sin credenciales, ruta ni parámetros.');
}
const origin = url?.origin || '';

export default defineConfig({
  define: { 'import.meta.env.PUBLIC_ORIGIN': JSON.stringify(origin) },
  plugins: [{
    name: 'rutas-metadata',
    transformIndexHtml(_html, { path }) {
      const tags = [
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'es_CO' } },
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'Rutas y Rumbos' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ];
      if (origin) {
        const canonical = origin + path.replace(/index\.html$/, '');
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: canonical } },
          { tag: 'meta', attrs: { property: 'og:url', content: canonical } },
        );
      }
      return tags.map((tag) => ({ ...tag, injectTo: 'head' }));
    },
  }],
  build: {
    // Build multipágina: la landing + una página por destino.
    rollupOptions: {
      input: [
        resolve(import.meta.dirname, 'index.html'),
        ...pages.map((page) => resolve(import.meta.dirname, `destinos/${page}/index.html`)),
      ],
    },
  },
});
