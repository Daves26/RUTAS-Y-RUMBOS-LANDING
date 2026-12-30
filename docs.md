# Rutas y Rumbos — Documentación del proyecto

## Propósito

**Rutas y Rumbos** es la página de aterrizaje (landing) de una agencia de viajes con sede en **San Gil, Santander (Colombia)**. El sitio presenta servicios, destinos, la trayectoria de la agencia, la relación como **agencia comercial SATENA**, y canales de contacto (teléfono, correo, WhatsApp). Incluye un formulario de cotización que arma un mensaje y lo abre en WhatsApp, además de fichas independientes para los destinos destacados.

Objetivos principales:

- Generar confianza y leads (cotizaciones vía WhatsApp).
- Comunicar oferta (tiquetes, hoteles, paquetes, cruceros, salidas grupales, seguros).
- Reforzar la identidad local y el vínculo con SATENA.

---

## Stack tecnológico

| Área | Tecnología |
|------|------------|
| Empaquetado y dev server | [Vite](https://vitejs.dev/) 8.x |
| Lenguaje | HTML5, CSS3, JavaScript (ES modules), sin framework de UI |
| Fuentes | Las seis páginas comparten **DM Sans** e **Instrument Serif** cursiva. Se sirven desde `public/fuentes/` con sus licencias OFL. |
| Iconos | `public/iconos.svg`: los 13 iconos utilizados de [Font Awesome Free 6.0.0](https://github.com/FortAwesome/Font-Awesome/tree/6.0.0/svgs), de Fonticons, Inc., agrupados sin modificar los trazados ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). |

No hay backend ni base de datos: es un sitio estático generado o servido por Vite.

---

## Estructura del repositorio

```
Rutas y Rumbos Landing/
├── index.html          # Landing: secciones y contenido principal
├── destinos/           # Fichas estáticas: un index.html por destino
├── destination.js      # Animaciones de las fichas
├── vite.config.mjs     # Entradas HTML para el build multipágina
├── script.js           # Navegación, video, animaciones y formulario
├── public/             # Imágenes, video, fuentes y licencias
├── style.css           # Entrada CSS: @import de módulos en styles/
├── styles/             # Hojas por bloque (orden de carga definido en style.css)
│   ├── tokens.css      # Variables de diseño
│   ├── base.css
│   ├── animations.css
│   ├── nav.css
│   ├── hero.css
│   ├── stats.css
│   ├── sections.css
│   ├── destinations.css
│   ├── destination-detail.css # Estilos compartidos de las fichas
│   ├── highlight.css
│   ├── partnership.css
│   ├── contact.css
│   ├── footer.css
│   ├── utilities.css
│   └── motion.css      # Revelado al hacer scroll, transiciones entre páginas, reduced-motion
├── package.json
├── package-lock.json
└── dist/               # Salida de `npm run build` (no versionar en producción si se prefiere)
```

**Recursos estáticos:** Las rutas en HTML usan prefijo `/` (por ejemplo `/logo-rutas-y-rumbos.png`, imágenes de destinos). En Vite conviene colocarlos en la carpeta **`public/`** para que se copien a la raíz del build y funcionen igual en desarrollo y producción.

---

## Secciones de la landing (`index.html`)

1. **Navegación** — Accesos a las secciones y botón «Cotizar viaje».
2. **Portada (`#home`)** — Video de playa en bucle, ubicación y enlaces para planear un viaje o explorar destinos.
3. **Franja de estadísticas** — Cifras de experiencia, viajeros, destinos, atención.
4. **Destinos (`#destinos`)** — Galería con enlaces a las fichas de Punta Cana, Europa, Cartagena, San Andrés y Providencia, y México.
5. **Servicios (`#servicios`)** — Tarjetas de servicios (aéreos, hotel, paquetes, cruceros, grupales, seguros/visas).
6. **Nosotros (`#nosotros`)** — Historia y propuesta de valor.
7. **SATENA (`#satena`)** — Bloque de alianza / agencia oficial.
8. **Contacto (`#contacto`)** — Datos, enlaces y formulario para cotizar por WhatsApp.
9. **Pie de página** — Marca, copyright y enlaces rápidos.

---

## Comportamiento destacado (`script.js`)

- Menú móvil accesible (ARIA, Escape, cierre al redimensionar).
- El video se pausa cuando la portada sale de la pantalla o se oculta la pestaña. Si la persona lo pausa con el botón, permanece en pausa al volver o girar el dispositivo.
- El botón muestra un icono de 28 px y tiene una superficie interactiva de 44 × 44 px.
- El video se reproduce automáticamente al abrir la página, incluso con movimiento reducido o ahorro de datos. Si el navegador bloquea la reproducción automática, se muestra el fotograma WebP hasta que la persona pulsa el botón.
- `motion.js` y `styles/motion.css` gestionan las animaciones de entrada y las transiciones a las fichas.
- El formulario abre un borrador en WhatsApp para que la persona decida si lo envía.

### Video de portada

El video parte de una [toma aérea de Ruvim M](https://www.pexels.com/video/top-view-of-beach-waves-crashing-on-seashore-4183071/) con [licencia de Pexels](https://www.pexels.com/license/). Los archivos están en `public/`. El mar está recoloreado a azul caribe en los propios archivos. El navegador carga la versión AV1 (`-av1.mp4`) si la admite y, si no, la H.264. Para sustituir la toma, actualiza los dos MP4 y el WebP de cada tamaño.

| Relación ancho/alto de pantalla | Video | Resolución |
| --- | --- | --- |
| Desde 4/5 | `olas-full-hd-av1.mp4` (6,3 MB), `olas-full-hd.mp4` (8,9 MB) | 1920 × 1080 |
| Inferior a 4/5 | `olas-movil-hd-av1.mp4` (3,8 MB), `olas-movil-hd.mp4` (5,5 MB) | 960 × 1440 |

Los archivos se generaron con [ffmpeg](https://ffmpeg.org/) a partir de MP4 de 18,4 y 9,2 MB, que siguen en el historial de git (commit `4a4eaec`). Para repetirlo, parte siempre del video de mayor calidad, no de uno ya comprimido:

```sh
ffmpeg -i original.mp4 -an -c:v libaom-av1 -crf 42 -b:v 0 -cpu-used 6 -row-mt 1 -tiles 2x1 -pix_fmt yuv420p -movflags +faststart olas-full-hd-av1.mp4
ffmpeg -i original.mp4 -an -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart olas-full-hd.mp4
```

Si cambias la resolución o el perfil del AV1, actualiza también `codecs` en los `<source>` de `index.html`.

### Paleta

Los colores compartidos por la portada y las fichas están en `styles/tokens.css`: azules caribe y el naranja del logo (`#ff6600`). El paisaje del footer (`footer-caribe.webp` y `footer-caribe-movil.webp`) usa los mismos tonos.

### Fichas de destinos

- Cada ficha está en `destinos/<slug>/index.html`. Los hoteles, aerolíneas, experiencias y textos de WhatsApp se editan directamente en ese archivo. Las fichas comparten `styles/destination-detail.css` y `destination.js`.
- Los nombres de hoteles y aerolíneas son **referencias editoriales**, no un ranking ni garantía de rutas, tarifas o disponibilidad. Confirmar la oferta vigente antes de ofrecerla a un cliente. Europa y México muestran ejemplos ubicados por ciudad o zona; los alojamientos de la ficha de San Andrés están en San Andrés, no en Providencia.
- Al agregar un destino nuevo, crear su `destinos/<slug>/index.html`, añadir el enlace en `index.html` y agregar el slug al arreglo de `vite.config.mjs`. `npm run build` genera los HTML bajo `dist/destinos/`; el alojamiento estático debe servir `index.html` al abrir las rutas con barra final.

#### Fotografías de destinos

Cada destino usa dos archivos en `public/`: `destino-<slug>.jpg` y una copia de 600 px de ancho, `destino-<slug>-600.webp`. Las tarjetas de la portada cargan la copia pequeña cuando basta, y la ficha la muestra mientras descarga el JPG. Al reemplazar una foto, regenera los dos archivos y actualiza en `index.html` el ancho del JPG indicado en `srcset`.

#### Fotografías de hoteles

Cada tarjeta apunta a un WebP en `public/hoteles/`. Para actualizar la imagen, reemplazar el archivo correspondiente y conservar su nombre. Si una imagen falta o no se puede leer, `image-fallback.js` muestra un SVG local distinto para hoteles, destinos o marcas, tanto en la landing como en las fichas. Usar fotos del hotel exacto con permiso para publicarlas en la web de la agencia. Una foto pública en la web del hotel o en otra agencia no equivale a una licencia de reutilización. Por ejemplo, el [Media Kit de Decameron para agencias](https://travelagents.decameron.com/es/agy-co-media-kit) requiere acceso, mientras que su [contrato de uso del sitio](https://travelagents.decameron.com/es/agy-co-contrato-de-informacion-y-uso-del-sitio) prohíbe copiar sus imágenes sin consentimiento previo por escrito.

Cuando se obtenga una foto autorizada, guardar el original y la constancia de permiso fuera del repositorio; reemplazar su WebP por una copia optimizada (idealmente 720 × 450 px, o una imagen horizontal de proporción similar). `loading="lazy"` y el recorte `object-fit: cover` ya están configurados. Las imágenes son decorativas porque el nombre de cada hotel aparece inmediatamente debajo; no hay que editar el texto alternativo al reemplazarlas.

| Ficha | Archivos en `public/hoteles/` |
|-------|------------------------------|
| Punta Cana | `riu-bambu.webp`, `bahia-principe-explore-punta-cana.webp`, `hard-rock-hotel-casino-punta-cana.webp` |
| Europa | `hotel-artemide.webp`, `hotel-trevi-collection.webp`, `hotel-riu-plaza-espana.webp` |
| Cartagena | `hotel-decameron-cartagena.webp`, `hotel-caribe-by-faranda-grand.webp`, `hotel-cartagena-premium.webp` |
| San Andrés | `decameron-san-luis.webp`, `sol-caribe-san-andres.webp`, `ghl-hotel-sunrise.webp` |
| México | `barcelo-mexico-reforma.webp`, `camino-real-polanco.webp`, `grand-palladium-costa-mujeres.webp` |

Confirmar la propiedad exacta antes de añadir las fotos: Hotel Cartagena Premium, Decameron San Luis (no otros hoteles Decameron de la isla) y Camino Real Polanco (no Aeropuerto) son alojamientos distintos dentro de las opciones iniciales.

---

## Scripts npm

Antes del primer uso, ejecutar `npm ci` desde la raíz con Node.js 22.12 o posterior.

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo (Vite). |
| `npm test` | Pruebas de validación y generación del enlace del cotizador con datos ficticios, sin abrir WhatsApp ni enviar mensajes. |
| `npm run build` | Compilación estática en `dist/`. |
| `npm run preview` | Previsualiza el build localmente. |

---

## Metadatos para compartir

La portada y las fichas definen título, descripción, imagen y texto alternativo para compartir sus enlaces. El build genera la URL canónica de cada página y vuelve absoluta la URL de la imagen si tiene un dominio de producción:

- En Vercel toma `VERCEL_PROJECT_PRODUCTION_URL` cuando la plataforma expone esa variable.
- Para fijar el dominio canónico, configura `RUTAS_SITE_URL` en el entorno del build. Usa el origen HTTPS del sitio (por ejemplo, `https://agencia.example`), sin rutas ni parámetros. Tiene prioridad sobre la variable de Vercel.
- Sin dominio configurado, el build local sigue funcionando: no genera URL canónica ni `og:url` y deja las imágenes sociales con rutas relativas.

### Buscadores

Con un dominio configurado, el build también genera:

- Los datos estructurados de la portada (`structuredData` en `vite.config.mjs`): nombre del sitio, imagen principal y datos de la agencia. Si cambian el teléfono, el correo, la dirección o el horario, actualízalos también ahí.
- `sitemap.xml`, con la portada y los destinos de la lista `pages`, y su enlace en `robots.txt`.

El sello se muestra como fondo de CSS, no como `<img>`, para que Google no lo elija como miniatura del resultado.

Después de desplegar, comprueba que tanto la página como la imagen de cada vista previa respondan en el dominio publicado.

---

## Repositorio remoto

- GitHub: `https://github.com/Daves26/RUTAS-Y-RUMBOS-LANDING`.
