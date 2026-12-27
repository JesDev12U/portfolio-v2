// Entradas del visor: rueda, arrastre con inercia, pellizco, doble toque y teclado.
import type { Zoom } from './zoom';

const PASO_TECLA = 80;

export function conectaGestos(d: HTMLDialogElement, zoom: Zoom) {
  const cuerpo = d.querySelector<HTMLElement>('[data-cuerpo-visor]')!;
  const punteros = new Map<number, { x: number; y: number }>();
  let inercia = 0;
  const detieneInercia = () => { cancelAnimationFrame(inercia); inercia = 0; };

  // Posición de un punto de pantalla dentro del visor
  const local = (x: number, y: number) => ({ cx: x - zoom.rect().left, cy: y - zoom.rect().top });

  // ---- Teclado ----
  const teclas: Record<string, () => void> = {
    '+': zoom.acerca, '=': zoom.acerca, '-': zoom.aleja, '0': zoom.ajusta,
    ArrowUp: () => zoom.mueve(0, PASO_TECLA),
    ArrowDown: () => zoom.mueve(0, -PASO_TECLA),
    ArrowLeft: () => zoom.mueve(PASO_TECLA, 0),
    ArrowRight: () => zoom.mueve(-PASO_TECLA, 0),
    PageUp: () => zoom.mueve(0, cuerpo.clientHeight * 0.9),
    PageDown: () => zoom.mueve(0, -cuerpo.clientHeight * 0.9),
  };
  d.addEventListener('keydown', (e) => {
    const accion = teclas[e.key];
    if (!accion) return;
    e.preventDefault();
    accion();
  });

  // ---- Rueda: zoom continuo en el punto del cursor (el pellizco del trackpad llega como ctrl + rueda) ----
  cuerpo.addEventListener('wheel', (e) => {
    e.preventDefault();
    detieneInercia();
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    const { cx, cy } = local(e.clientX, e.clientY);
    zoom.ve(zoom.objetivo * Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0018)), cx, cy);
  }, { passive: false });

  // ---- Un dedo o el mouse arrastran (con inercia); dos dedos pellizcan; doble toque o clic alterna el zoom ----
  let distancia = 0, movido = 0, vx = 0, vy = 0, ultimo = 0;
  let toque = { t: 0, x: 0, y: 0 };
  let inicio: { x: number; y: number; t: number } | null = null;

  const desliza = () => {
    vx *= 0.94; vy *= 0.94;
    zoom.mueve(vx, vy);
    inercia = Math.abs(vx) + Math.abs(vy) > 0.4 ? requestAnimationFrame(desliza) : 0;
  };
  const separacion = () => {
    const [a, b] = [...punteros.values()];
    return { n: Math.hypot(a.x - b.x, a.y - b.y), medio: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
  };

  cuerpo.addEventListener('pointerdown', (e) => {
    detieneInercia();
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    cuerpo.setPointerCapture(e.pointerId);
    if (punteros.size === 1) {
      inicio = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      movido = 0; vx = vy = 0; ultimo = e.timeStamp;
    } else if (punteros.size === 2) {
      distancia = separacion().n;
      inicio = null;
    }
    cuerpo.toggleAttribute('data-mueve', true);
  });

  cuerpo.addEventListener('pointermove', (e) => {
    const p = punteros.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (punteros.size === 2) {
      const { n, medio } = separacion();
      const { cx, cy } = local(medio.x, medio.y);
      if (distancia) zoom.directo(zoom.z * (n / distancia), cx, cy);
      distancia = n;
    } else if (inicio) {
      movido = Math.max(movido, Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y));
      zoom.mueve(dx, dy);
      const dt = Math.max(1, e.timeStamp - ultimo);
      ultimo = e.timeStamp;
      vx = (dx / dt) * 16; vy = (dy / dt) * 16;
    }
  });

  const suelta = (e: PointerEvent) => {
    if (!punteros.delete(e.pointerId)) return;
    distancia = 0;
    if (punteros.size === 1) {
      // De dos dedos a uno: sigue arrastrando desde donde está el que queda
      const [p] = [...punteros.values()];
      inicio = { x: p.x, y: p.y, t: 0 };
      movido = 99;
      return;
    }
    if (punteros.size > 0) return;
    cuerpo.toggleAttribute('data-mueve', false);
    if (inicio && e.type === 'pointerup') {
      const fueToque = movido < 8 && e.timeStamp - inicio.t < 300;
      if (fueToque) {
        const dobleToque = e.timeStamp - toque.t < 320 && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 32;
        if (dobleToque) {
          const { cx, cy } = local(e.clientX, e.clientY);
          zoom.ve(zoom.objetivo > 1.001 ? 1 : 2.5, cx, cy);
          toque.t = 0;
        } else toque = { t: e.timeStamp, x: e.clientX, y: e.clientY };
      } else if (e.timeStamp - ultimo < 80 && Math.abs(vx) + Math.abs(vy) > 1) {
        inercia = requestAnimationFrame(desliza);
      }
    }
    inicio = null;
  };
  cuerpo.addEventListener('pointerup', suelta);
  cuerpo.addEventListener('pointercancel', suelta);
}
