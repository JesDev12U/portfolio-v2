// Visores de documentos (currículum y certificados): apertura, cierre y zoom.
import { creaZoom } from './zoom';
import { conectaGestos } from './gestos';

export function iniciaVisores() {
  document.querySelectorAll<HTMLDialogElement>('dialog[data-visor]').forEach((d) => {
    d.querySelector('[data-cerrar]')!.addEventListener('click', () => d.close());
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); // clic en el fondo
    // Solo los visores de imagen (certificados) llevan zoom; el currículum es texto
    if (d.hasAttribute('data-zoom')) conectaGestos(d, creaZoom(d));
  });

  // Cualquier botón con data-abre="<id>" abre el visor con ese id
  document.querySelectorAll<HTMLElement>('[data-abre]').forEach((b) =>
    b.addEventListener('click', () => (document.getElementById(b.dataset.abre!) as HTMLDialogElement).showModal()),
  );
}
