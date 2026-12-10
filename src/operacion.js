import { mostrarMensaje, prepararEnvio, solicitarApi } from './api.js';

const conductor = document.querySelector('#form-asignar-conductor');
const mensajeConductor = document.querySelector('#mensaje-conductor');
const resultadoConductor = document.querySelector('#resultado-conductor');
const anden = document.querySelector('#form-asignar-anden');
const mensajeAnden = document.querySelector('#mensaje-anden');
const resultadoAnden = document.querySelector('#resultado-anden');

prepararEnvio(conductor, mensajeConductor, async (campos) => {
  resultadoConductor.hidden = true;
  const corrida = campos.get('id_corrida');
  const asignacion = await solicitarApi('/corridas/' + corrida + '/asignar-conductor', {
    metodo: 'POST',
    datos: {
      id_conductor: Number(campos.get('id_conductor')),
      rol: campos.get('rol'),
    },
  });

  document.querySelector('#asignacion-conductor-id').textContent = asignacion.id_asignacion_conductor;
  document.querySelector('#asignacion-conductor-corrida').textContent = asignacion.id_corrida;
  document.querySelector('#asignacion-conductor-conductor').textContent = asignacion.id_conductor;
  document.querySelector('#asignacion-conductor-rol').textContent = asignacion.rol;
  document.querySelector('#asignacion-conductor-estado').textContent = asignacion.estado_asignacion;
  resultadoConductor.hidden = false;
  mostrarMensaje(mensajeConductor, 'Conductor asignado a la corrida ' + asignacion.id_corrida + '.', 'exito');
});

prepararEnvio(anden, mensajeAnden, async (campos) => {
  resultadoAnden.hidden = true;
  const corrida = campos.get('id_corrida');
  const asignacion = await solicitarApi('/corridas/' + corrida + '/asignar-anden', {
    metodo: 'POST',
    datos: {
      id_anden: Number(campos.get('id_anden')),
      orden_escala: Number(campos.get('orden_escala')),
      hora_inicio_prog: campos.get('hora_inicio_prog'),
      hora_fin_prog: campos.get('hora_fin_prog'),
    },
  });

  document.querySelector('#asignacion-anden-id').textContent = asignacion.id_asignacion_anden;
  document.querySelector('#asignacion-anden-corrida').textContent = asignacion.id_corrida;
  document.querySelector('#asignacion-anden-anden').textContent = asignacion.id_anden;
  document.querySelector('#asignacion-anden-escala').textContent = asignacion.orden_escala;
  document.querySelector('#asignacion-anden-inicio').textContent = asignacion.hora_inicio_prog;
  document.querySelector('#asignacion-anden-fin').textContent = asignacion.hora_fin_prog;
  document.querySelector('#asignacion-anden-estado').textContent = asignacion.estado_ocupacion;
  resultadoAnden.hidden = false;
  mostrarMensaje(mensajeAnden, 'Andén reservado para la corrida ' + asignacion.id_corrida + '.', 'exito');
});
