import { mostrarMensaje, solicitarApi } from './api.js';

const registro = document.querySelector('#form-registro');
const estado = document.querySelector('#form-estado');
const nuevoEstado = document.querySelector('#estado-nuevo');
const camposEntrega = document.querySelector('#campos-entrega');
const idEquipaje = document.querySelector('#estado-equipaje');
const mensajeRegistro = document.querySelector('#mensaje-registro');
const mensajeEstado = document.querySelector('#mensaje-estado');
const resultadoRegistro = document.querySelector('#resultado-registro');
const talonEmitido = document.querySelector('#talon-emitido');

function mostrarCamposEntrega() {
  const esEntrega = nuevoEstado.value === 'ENTREGADO';
  camposEntrega.hidden = !esEntrega;
  camposEntrega.disabled = !esEntrega;
}

nuevoEstado.addEventListener('change', mostrarCamposEntrega);
mostrarCamposEntrega();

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

prepararEnvio(registro, mensajeRegistro, async (campos) => {
  resultadoRegistro.hidden = true;
  const boleto = campos.get('id_boleto');
  const pieza = await solicitarApi('/boletos/' + boleto + '/equipaje', {
    metodo: 'POST',
    datos: {
      descripcion: campos.get('descripcion').trim(),
      peso: Number(campos.get('peso')),
    },
  });

  talonEmitido.textContent = pieza.talon;
  document.querySelector('#pieza-registrada').textContent = pieza.id_equipaje;
  document.querySelector('#corrida-registrada').textContent = pieza.id_corrida;
  resultadoRegistro.hidden = false;
  if (!idEquipaje.value) idEquipaje.value = pieza.id_equipaje;
  registro.elements.descripcion.value = '';
  registro.elements.peso.value = '';
  mostrarMensaje(mensajeRegistro, 'Pieza documentada. Entrega el talón al pasajero.', 'exito');
});

prepararEnvio(estado, mensajeEstado, async (campos) => {
  const id = campos.get('id_equipaje');
  const destino = campos.get('estado');
  const nombreEstado = [...nuevoEstado.options].find((opcion) => opcion.value === destino).textContent;
  const observacion = campos.get('observacion').trim();
  const datos = { estado: destino };
  if (observacion) datos.observacion = observacion;
  if (destino === 'ENTREGADO') {
    datos.talon = campos.get('talon').trim();
    datos.fecha_entrega = campos.get('fecha_entrega');
  }

  const pieza = await solicitarApi('/equipaje/' + id + '/estado', {
    metodo: 'PATCH',
    datos,
  });
  estado.elements.observacion.value = '';
  estado.elements.talon.value = '';
  estado.elements.fecha_entrega.value = '';
  const fecha = pieza.fecha_entrega ? ' Fecha de entrega ' + pieza.fecha_entrega + '.' : '';
  mostrarMensaje(mensajeEstado, 'Equipaje ' + pieza.id_equipaje + ' actualizado a «' + nombreEstado + '».' + fecha, 'exito');
});

document.querySelector('#copiar-talon').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(talonEmitido.textContent);
    mostrarMensaje(mensajeRegistro, 'Talón copiado.', 'exito');
  } catch {
    mostrarMensaje(mensajeRegistro, 'Selecciona el código del talón para copiarlo.');
  }
});
