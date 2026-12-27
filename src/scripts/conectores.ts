// Conectores entre secciones: un trazo que se dibuja conforme avanza el scroll.

const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calcula el camino del trazo a partir de los bordes del contenido (.cuerpo) */
function trazaConector(c: HTMLElement) {
  const w = c.clientWidth, h = c.clientHeight;
  const cuerpo = document.querySelector<HTMLElement>('.cuerpo')!;
  const r0 = cuerpo.getBoundingClientRect(), cs = getComputedStyle(cuerpo);
  const x0 = r0.left + parseFloat(cs.paddingLeft), x1 = r0.right - parseFloat(cs.paddingRight);
  const [a, b] = c.dataset.dir === 'rl' ? [x1, x0] : [x0, x1];
  const dir = b > a ? 1 : -1;
  const y = h * 0.35, rad = Math.min(48, h * 0.25);
  const fin = h + parseFloat(getComputedStyle(document.documentElement).fontSize) * 2;
  const d = `M ${a} -1 L ${a} ${y} Q ${a} ${y + rad} ${a + dir * rad} ${y + rad} L ${b - dir * rad} ${y + rad} Q ${b} ${y + rad} ${b} ${y + rad * 2} L ${b} ${fin}`;
  const svg = c.querySelector('svg')!;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  c.querySelectorAll('path').forEach((p) => p.setAttribute('d', d));
  svg.querySelector('linearGradient')!.setAttribute('y2', String(fin));
}

export function iniciaConectores() {
  const conectores = [...document.querySelectorAll<HTMLElement>('[data-conector]')];

  /** Escribe en --cp cuánto del trazo debe estar dibujado */
  const avanza = () => {
    for (const c of conectores) {
      const { top, height } = c.getBoundingClientRect();
      const p = sinMovimiento ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.75 - top) / (height + innerHeight * 0.1)));
      c.style.setProperty('--cp', p.toFixed(4));
    }
  };
  const traza = () => { conectores.forEach(trazaConector); avanza(); };

  addEventListener('resize', traza);
  addEventListener('scroll', avanza, { passive: true });
  traza();
}
