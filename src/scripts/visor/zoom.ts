// Estado del zoom de un visor: escala (z), desplazamiento (tx, ty) y animación hacia un objetivo.
// Todo se aplica con transform sobre .lienzo, sin recalcular el layout (así no parpadea).

const MAX = 5;
const PASO = 1.25;

export interface Zoom {
  /** Zoom actual y zoom objetivo de la animación */
  readonly z: number;
  readonly objetivo: number;
  /** Anima el zoom hacia `nz` dejando fijo el punto (cx, cy) del visor */
  ve(nz: number, cx?: number, cy?: number): void;
  /** Cambia el zoom al instante (pellizco) */
  directo(nz: number, cx?: number, cy?: number): void;
  /** Acerca o aleja un paso, animado */
  acerca(): void;
  aleja(): void;
  ajusta(): void;
  /** Desplaza la hoja */
  mueve(dx: number, dy: number): void;
  /** Vuelve a 100 % y centrada */
  reinicia(): void;
  /** Rectángulo del visor, para convertir coordenadas de pantalla */
  rect(): DOMRect;
}

export function creaZoom(d: HTMLDialogElement): Zoom {
  const cuerpo = d.querySelector<HTMLElement>('[data-cuerpo-visor]')!;
  const lienzo = cuerpo.querySelector<HTMLElement>('[data-lienzo]')!;
  const val = d.querySelector<HTMLElement>('[data-z="0"]')!;
  const menos = d.querySelector<HTMLButtonElement>('[data-z="-"]')!;
  const mas = d.querySelector<HTMLButtonElement>('[data-z="+"]')!;

  let z = 1, tx = 0, ty = 0;
  let objetivo = 1, foco = { x: 0, y: 0 }, raf = 0, t0 = 0;
  const centro = () => ({ x: cuerpo.clientWidth / 2, y: cuerpo.clientHeight / 2 });

  /** Aplica el transform manteniendo la hoja dentro de la vista (y centrada si cabe) */
  const pinta = () => {
    const cw = cuerpo.clientWidth, ch = cuerpo.clientHeight, w = lienzo.offsetWidth * z, h = lienzo.offsetHeight * z;
    tx = w <= cw ? (cw - w) / 2 : Math.min(0, Math.max(cw - w, tx));
    ty = h <= ch ? (ch - h) / 2 : Math.min(0, Math.max(ch - h, ty));
    lienzo.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${z})`;
    val.textContent = `${Math.round(z * 100)}%`;
    menos.disabled = z <= 1.001;
    mas.disabled = z >= MAX - 0.001;
  };

  const pon = (nz: number, cx = centro().x, cy = centro().y) => {
    nz = Math.min(MAX, Math.max(1, nz));
    const f = nz / z;
    tx = cx - (cx - tx) * f;
    ty = cy - (cy - ty) * f;
    z = nz;
    pinta();
  };

  // Cada orden mueve el objetivo; un bucle por fotograma se acerca a él con suavizado
  const paso = (t: number) => {
    const k = 1 - Math.exp(-Math.min(64, t - t0) / 90);
    t0 = t;
    const nz = Math.abs(objetivo - z) < 0.004 ? objetivo : z + (objetivo - z) * k;
    pon(nz, foco.x, foco.y);
    raf = nz === objetivo ? 0 : requestAnimationFrame(paso);
  };
  const ve = (nz: number, cx = centro().x, cy = centro().y) => {
    objetivo = Math.min(MAX, Math.max(1, nz));
    foco = { x: cx, y: cy };
    if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(paso); }
  };
  const directo = (nz: number, cx?: number, cy?: number) => {
    cancelAnimationFrame(raf);
    raf = 0;
    pon(nz, cx, cy);
    objetivo = z;
  };

  // Eventos propios del visor: botones, apertura, cierre y cambios de tamaño
  d.querySelector('[data-zoom-ctl]')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-z]');
    if (!b) return;
    ve(b.dataset.z === '0' ? 1 : b.dataset.z === '+' ? objetivo * PASO : objetivo / PASO);
  });
  d.addEventListener('toggle', () => { if (d.open) pon(1); });
  d.addEventListener('close', () => { directo(1); tx = ty = 0; pinta(); });
  // Si cambia el tamaño del visor o termina de cargar la imagen, se vuelve a centrar la hoja
  const recentra = () => { if (d.open) pinta(); };
  new ResizeObserver(recentra).observe(cuerpo);
  new ResizeObserver(recentra).observe(lienzo);

  return {
    get z() { return z; },
    get objetivo() { return objetivo; },
    ve,
    directo,
    acerca: () => ve(objetivo * PASO),
    aleja: () => ve(objetivo / PASO),
    ajusta: () => ve(1),
    mueve: (dx, dy) => { tx += dx; ty += dy; pinta(); },
    reinicia: () => directo(1),
    rect: () => cuerpo.getBoundingClientRect(),
  };
}
