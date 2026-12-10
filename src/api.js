export async function solicitarApi(ruta, { metodo = 'GET', datos } = {}) {
  let respuesta;
  try {
    respuesta = await fetch('/api' + ruta, {
      method: metodo,
      headers: datos === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: datos === undefined ? undefined : JSON.stringify(datos),
    });
  } catch {
    throw new Error('No se pudo conectar con la API.');
  }

  const tipo = respuesta.headers.get('content-type') || '';
  const contenido = tipo.includes('application/json')
    ? await respuesta.json().catch(() => null)
    : null;

  if (!respuesta.ok) {
    throw new Error(contenido?.error || 'La API no pudo completar la operación (HTTP ' + respuesta.status + ').');
  }
  if (contenido === null && respuesta.status !== 204) {
    throw new Error('La API devolvió una respuesta inesperada.');
  }
  return contenido;
}

export function mostrarMensaje(elemento, texto, tipo = 'info') {
  elemento.dataset.tipo = tipo;
  elemento.textContent = texto;
}

export function prepararEnvio(formulario, mensaje, guardar) {
  const boton = formulario.querySelector('button[type="submit"]');
  formulario.addEventListener('submit', async (event) => {
    event.preventDefault();
    boton.disabled = true;
    mostrarMensaje(mensaje, 'Guardando…');
    try {
      await guardar(new FormData(formulario));
    } catch (error) {
      mostrarMensaje(mensaje, error.message, 'error');
    } finally {
      boton.disabled = false;
    }
  });
}
