# Rutas y Rumbos Landing

Sitio estático de la agencia de viajes Rutas y Rumbos en San Gil, Santander. Incluye una portada, cinco fichas de destinos y un cotizador que prepara un borrador para WhatsApp.

## Desarrollo local

Usa Node.js 22.12 o posterior y ejecuta estos comandos desde la raíz del proyecto:

```sh
npm ci
npm run dev
```

## Pruebas y compilación

```sh
npm test
npm run build
npm run preview
```

Las pruebas automáticas del cotizador usan datos ficticios: comprueban la validación y el enlace del borrador sin abrir WhatsApp ni enviar mensajes. El build queda en `dist/`; `npm run preview` sirve esa salida de forma local.

Para configurar las URLs de las vistas previas sociales y ampliar la documentación, consulta [la guía del proyecto](docs.md#metadatos-para-compartir).
