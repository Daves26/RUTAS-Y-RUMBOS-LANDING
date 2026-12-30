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

// Datos que leen los buscadores. Deben coincidir con los de la sección de contacto de index.html.
const structuredData = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${origin}/#sitio`,
      name: 'Rutas y Rumbos',
      alternateName: ['Rutas y Rumbos San Gil', url.host],
      url: `${origin}/`,
      inLanguage: 'es-CO',
      publisher: { '@id': `${origin}/#agencia` },
    },
    {
      '@type': 'WebPage',
      '@id': `${origin}/#pagina`,
      url: `${origin}/`,
      isPartOf: { '@id': `${origin}/#sitio` },
      about: { '@id': `${origin}/#agencia` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${origin}/destino-punta-cana.jpg`,
        width: 1176,
        height: 912,
      },
    },
    {
      '@type': 'TravelAgency',
      '@id': `${origin}/#agencia`,
      name: 'Rutas y Rumbos',
      url: `${origin}/`,
      logo: `${origin}/logo-rutas-y-rumbos.png`,
      image: `${origin}/destino-punta-cana.jpg`,
      telephone: ['+573107777106', '+573204920149'],
      email: 'rutasyrumbos2004@hotmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Calle 11 # 9 – 39',
        addressLocality: 'San Gil',
        addressRegion: 'Santander',
        addressCountry: 'CO',
      },
      hasMap: 'https://maps.app.goo.gl/qCwbHCozmBjbBfPU9',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00',
      },
    },
  ],
});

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
        if (path === '/index.html') {
          tags.push({
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(structuredData()),
          });
        }
      }
      return tags.map((tag) => ({ ...tag, injectTo: 'head' }));
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /'];
      if (origin) {
        const urls = ['/', ...pages.map((page) => `/destinos/${page}/`)];
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`,
        });
        robots.push('', `Sitemap: ${origin}/sitemap.xml`);
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` });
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
