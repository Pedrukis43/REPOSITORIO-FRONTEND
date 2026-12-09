import { mostrarMensaje, solicitarApi } from './api.js';

const programar = document.querySelector('#form-programar');
const cancelar = document.querySelector('#form-cancelar');
const mensajeProgramar = document.querySelector('#mensaje-programar');
const mensajeCancelar = document.querySelector('#mensaje-cancelar');
const resultado = document.querySelector('#resultado-corrida');
const escalas = document.querySelector('#corrida-escalas');

function prepararEnvio(formulario, mensaje, guardar) {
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

function mostrarCorrida(corrida) {
  document.querySelector('#corrida-id').textContent = corrida.id_corrida;
  document.querySelector('#corrida-estado').textContent = corrida.estado;
  document.querySelector('#corrida-salida').textContent = corrida.fecha_hora_salida_prog;
  document.querySelector('#corrida-llegada').textContent = corrida.fecha_hora_llegada_prog;
  escalas.replaceChildren(...corrida.escalas.map((e) => {
    const item = document.createElement('li');
    item.textContent = 'Escala ' + e.orden_escala
      + ' · llega ' + (e.llegada_prog || '—') + ' · sale ' + (e.salida_prog || '—');
    return item;
  }));
  resultado.hidden = false;
}

prepararEnvio(programar, mensajeProgramar, async (campos) => {
  resultado.hidden = true;
  const corrida = await solicitarApi('/corridas', {
    metodo: 'POST',
    datos: {
      id_ruta: Number(campos.get('id_ruta')),
      tipo_servicio: campos.get('tipo_servicio'),
      // datetime-local envía "AAAA-MM-DDTHH:MM"; la API espera un espacio
      fecha_hora_salida_prog: campos.get('salida').replace('T', ' '),
    },
  });
  mostrarCorrida(corrida);
  if (!cancelar.elements.id_corrida.value) cancelar.elements.id_corrida.value = corrida.id_corrida;
  mostrarMensaje(mensajeProgramar, 'Corrida ' + corrida.id_corrida + ' programada.', 'exito');
});

prepararEnvio(cancelar, mensajeCancelar, async (campos) => {
  const corrida = await solicitarApi('/corridas/' + campos.get('id_corrida') + '/cancelar', { metodo: 'PATCH' });
  mostrarCorrida(corrida);
  mostrarMensaje(mensajeCancelar,
    'Corrida ' + corrida.id_corrida + ' cancelada. Se cancelaron sus boletos, se liberaron conductor, unidad y andén, y su equipaje quedó pendiente de devolución.',
    'exito');
});
