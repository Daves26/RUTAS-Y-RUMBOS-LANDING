# Rutas de imágenes y videos

Todo está en `public/` y se enlaza desde la raíz: `public/sello.svg` se usa como `/sello.svg`. Para cambiar una imagen, reemplaza el archivo y conserva su nombre.

## Portada

| Uso | Archivos en `public/` |
| --- | --- |
| Video de fondo | `olas-full-hd-av1.mp4`, `olas-full-hd.mp4`, `olas-movil-hd-av1.mp4`, `olas-movil-hd.mp4` |
| Imagen mientras carga el video | `olas-full-hd.webp`, `olas-movil-hd.webp` |
| Pie de página | `footer-caribe.webp`, `footer-caribe-movil.webp` |
| Logos y sello | `logo-rutas-y-rumbos.png`, `logo-satena.svg`, `sello.svg` |
| Icono del sitio (pestaña y Google) | `icono-rutas-y-rumbos.png` |
| Iconos | `iconos.svg` |

Antes de cambiar el video, lee [Video de portada](docs.md#video-de-portada).

## Destinos

Cada destino tiene una foto principal en dos tamaños y tres fotos de planes. Las dos versiones de la foto principal se cambian juntas, como explica [Fotografías de destinos](docs.md#fotografías-de-destinos).

| Destino | Foto principal | Fotos de planes |
| --- | --- | --- |
| Punta Cana | `destino-punta-cana.jpg`, `destino-punta-cana-600.webp` | `punta-cana/bavaro.webp`, `punta-cana/buggies.webp`, `punta-cana/saona.webp` |
| Europa | `destino-europa.jpg`, `destino-europa-600.webp` | `europa/coliseo.webp`, `europa/navona.webp`, `europa/retiro.webp` |
| Cartagena | `destino-cartagena.jpg`, `destino-cartagena-600.webp` | `cartagena/atardecer.webp`, `cartagena/getsemani.webp`, `cartagena/torre.webp` |
| San Andrés | `destino-san-andres.jpg`, `destino-san-andres-600.webp` | `san-andres/acuario.webp`, `san-andres/johnny.webp`, `san-andres/vuelta.webp` |
| México | `destino-mexico.jpg`, `destino-mexico-600.webp` | `mexico/parque-xcaret.webp`, `mexico/teotihuacan.webp`, `mexico/tulum.webp` |

## Hoteles y aerolíneas

- Las fotos de hoteles están en `hoteles/`. La lista por destino y los permisos necesarios están en [Fotografías de hoteles](docs.md#fotografías-de-hoteles).
- Los logos de aerolíneas están en `aerolineas/`. Sus fuentes y condiciones están en [AEROLINEAS.md](AEROLINEAS.md).

## Imágenes de reemplazo

Si una imagen no carga, el sitio muestra `placeholder-destino.svg`, `placeholder-hotel.svg`, `placeholder-marca.svg` o `placeholder-satena.svg`, según el caso.
