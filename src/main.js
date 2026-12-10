import './estilos.css';
import './equipaje.js';
import './corridas.js';
import './boletos.js';
import './operacion.js';

const enlaces = document.querySelectorAll('[data-modulo]');
const paneles = document.querySelectorAll('[data-panel]');

function mostrarModulo() {
  const fragmento = window.location.hash.slice(1);
  if (fragmento === 'contenido') return;

  const enlaceActivo = [...enlaces].find((enlace) => enlace.dataset.modulo === fragmento)
    || document.querySelector('[data-modulo="equipaje"]');

  for (const enlace of enlaces) {
    if (enlace === enlaceActivo) {
      enlace.setAttribute('aria-current', 'page');
    } else {
      enlace.removeAttribute('aria-current');
    }
  }

  for (const panel of paneles) {
    panel.hidden = panel.dataset.panel !== enlaceActivo.dataset.modulo;
  }
  document.title = enlaceActivo.textContent + ' | RutaMaya';
}

window.addEventListener('hashchange', mostrarModulo);
mostrarModulo();
