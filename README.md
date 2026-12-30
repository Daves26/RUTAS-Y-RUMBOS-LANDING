<div align="center">

<a href="https://rutasyrumbos.vercel.app">
  <img src=".github/assets/portada.webp" alt="Portada del sitio: «Tu próxima aventura» sobre una playa vista desde el aire" width="100%">
</a>

# Rutas y Rumbos

**Sitio web de una agencia de viajes en San Gil, Santander (Colombia).**<br>
Muestra sus destinos y prepara cotizaciones por WhatsApp.

[**Ver el sitio**](https://rutasyrumbos.vercel.app) · [Empezar](#empezar) · [Estructura](#estructura) · [Publicación](#publicación) · [Documentación](docs.md)

![Vite 8](https://img.shields.io/badge/Vite-8-0a5e94?style=flat-square&logo=vite&logoColor=white)
![JavaScript sin framework](https://img.shields.io/badge/JavaScript-sin_framework-0a2f4f?style=flat-square&logo=javascript&logoColor=white)
![Node.js 22.12 o posterior](https://img.shields.io/badge/Node.js-%E2%89%A5_22.12-ff6600?style=flat-square&logo=nodedotjs&logoColor=white)

</div>

## Qué incluye

- **Portada** con video de fondo, servicios, historia de la agencia, alianza con SATENA y contacto.
- **Cinco fichas de destino** con experiencias, hoteles y opciones de vuelo: [Punta Cana](https://rutasyrumbos.vercel.app/destinos/punta-cana/), [Europa](https://rutasyrumbos.vercel.app/destinos/europa/), [Cartagena](https://rutasyrumbos.vercel.app/destinos/cartagena/), [San Andrés y Providencia](https://rutasyrumbos.vercel.app/destinos/san-andres/) y [México](https://rutasyrumbos.vercel.app/destinos/mexico/).
- **Cotizador por WhatsApp** que valida los datos y abre un borrador. La persona decide si lo envía; el sitio no guarda nada.
- **Navegación accesible**: uso con teclado, menú móvil con ARIA y animaciones de entrada que respetan la preferencia de movimiento reducido.

Es un sitio estático, sin backend ni base de datos. Vite es la única dependencia directa, y solo se usa para desarrollar y compilar.

## Vistas

| Destinos | Ficha de destino | Cotizador |
| :---: | :---: | :---: |
| <img src=".github/assets/destinos.webp" alt="Galería con los cinco destinos"> | <img src=".github/assets/ficha.webp" alt="Ficha de Cartagena"> | <img src=".github/assets/cotizador.webp" alt="Formulario de cotización y datos de contacto"> |

<details>
<summary><strong>Ver en móvil</strong></summary>
<br>
<p align="center">
  <img src=".github/assets/movil.webp" alt="Portada, galería de destinos y ficha de San Andrés en un teléfono" width="760">
</p>
</details>

## Empezar

Necesitas [Node.js](https://nodejs.org/) 22.12 o posterior.

```sh
git clone https://github.com/Daves26/RUTAS-Y-RUMBOS-LANDING.git
cd RUTAS-Y-RUMBOS-LANDING
npm ci
npm run dev
```

Abre la dirección que aparece en la terminal, normalmente `http://localhost:5173`.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm test` | Prueba el cotizador y el regreso desde las fichas. Usa datos ficticios y no abre WhatsApp. |
| `npm run build` | Compila las seis páginas en `dist/`. |
| `npm run preview` | Sirve localmente lo que haya en `dist/`. |

## Estructura

```text
├── index.html               Portada
├── destinos/                Una página por destino
├── script.js                Menú, video y secciones de la portada
├── destination.js           Comportamiento de las fichas
├── cotizador.mjs            Validación y borrador de WhatsApp
├── destination-return.mjs   Recupera la tarjeta al volver de una ficha
├── motion.js                Animaciones de entrada
├── image-fallback.js        Reemplazo de imágenes que no cargan
├── style.css                Reúne los estilos de la portada
├── styles/                  Estilos por bloque; colores en tokens.css
├── public/                  Imágenes, videos, logos y fuentes
├── tests/                   Pruebas con node:test
└── vite.config.mjs          Páginas del build, metadatos, sitemap y robots.txt
```

### Dónde cambiar cada cosa

| Quiero cambiar… | Archivo |
| --- | --- |
| Textos, servicios o contacto de la portada | [`index.html`](index.html); si cambia el contacto, también `structuredData` en [`vite.config.mjs`](vite.config.mjs) |
| El contenido de un destino | `destinos/<destino>/index.html` |
| El número que recibe las cotizaciones | [`cotizador.mjs`](cotizador.mjs) |
| Los colores | [`styles/tokens.css`](styles/tokens.css) |
| Las fotos de hoteles | `public/hoteles/`, con el mismo nombre de archivo ([guía](docs.md#fotografías-de-hoteles)) |

Para añadir un destino, crea su carpeta en `destinos/`, agrégalo a la lista `pages` de [`vite.config.mjs`](vite.config.mjs) y enlázalo desde la portada.

## Publicación

El sitio está publicado en Vercel. También funciona en cualquier alojamiento estático que sirva `dist/` desde la raíz del dominio.

El build usa el dominio de producción para generar la URL canónica y las vistas previas al compartir enlaces:

| Variable | Uso |
| --- | --- |
| `RUTAS_SITE_URL` | Opcional. Origen HTTPS sin rutas, por ejemplo `https://agencia.example`. Tiene prioridad. |
| `VERCEL_PROJECT_PRODUCTION_URL` | La proporciona Vercel. Se usa si no existe la anterior. |

Sin ninguna de las dos, el build funciona, pero no incluye la URL canónica, los datos estructurados ni el sitemap. Hay más detalles en [Metadatos para compartir](docs.md#metadatos-para-compartir).

## Documentación y créditos

- [Guía del proyecto](docs.md): secciones, comportamiento y mantenimiento.
- [Marcas de aerolíneas](AEROLINEAS.md) y [fuentes de la ficha de Europa](destinos/europa/FUENTES.md).
- Tipografías DM Sans e Instrument Serif, con licencia OFL incluida en [`public/fuentes/`](public/fuentes).
- Iconos de [Font Awesome Free](https://fontawesome.com/), con licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Las marcas, los logotipos y las fotografías pertenecen a sus respectivos titulares. Confirma los permisos antes de reutilizarlos.

---

<div align="center">

**Rutas y Rumbos** · San Gil, Santander, Colombia<br>
[Sitio web](https://rutasyrumbos.vercel.app) · [Cotizar un viaje](https://rutasyrumbos.vercel.app/#contacto)

</div>
