# Frontend de RutaMaya

## Iniciar

Con Node.js 22.12 o posterior, ejecuta desde este repositorio.

```sh
npm ci
npm run dev
```

Abre `http://127.0.0.1:5173`. Mantén la API de RutaMaya encendida en `127.0.0.1:3001`. Vite reenvía las peticiones de `/api` a esa dirección. Para documentar equipaje necesitas un boleto existente y el módulo de equipaje instalado en PostgreSQL.

Usa `npm run build` para compilar el frontend y `npm run preview` para revisar la compilación en local.

## Integrar una pantalla

El menú y los paneles están en `index.html`. Agrega la pantalla al panel de tu módulo y carga su archivo JavaScript desde `src/main.js`. Usa `solicitarApi` y `mostrarMensaje` de `src/api.js` para hacer peticiones y mostrar en pantalla las respuestas de la API.

```js
const corrida = await solicitarApi('/corridas', {
  metodo: 'POST',
  datos: datosCorrida,
});
```

La pantalla ya disponible es Equipaje. Puedes registrar una pieza, copiar su talón y actualizarla por su ID. Para entregarla, captura el talón y la fecha y hora de entrega.
