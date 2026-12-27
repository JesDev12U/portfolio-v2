// Barra superior: sección activa, indicador deslizante y menú móvil.

/** Marca en la barra la sección que se está leyendo y copia su tono (--ac) a --act */
function seccionActiva() {
  const enlaces = new Map(
    [...document.querySelectorAll<HTMLAnchorElement>('[data-nav] [data-sec]')].map((a) => [a.dataset.sec!, a]),
  );
  const obs = new IntersectionObserver(
    (items) => {
      for (const it of items) {
        if (!it.isIntersecting) continue;
        document.documentElement.style.setProperty('--act', getComputedStyle(it.target).getPropertyValue('--ac'));
        // «Más trabajo propio» cuenta como parte de Proyectos
        const id = it.target.id === 'mas-trabajo' ? 'proyectos' : it.target.id;
        enlaces.forEach((a, k) => (k === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      }
    },
    { rootMargin: '-35% 0px -60% 0px' },
  );
  // El hero (inicio) también se observa: al volver arriba se apaga el enlace activo
  [...enlaces.keys(), 'mas-trabajo', 'inicio'].forEach((id) => {
    const s = document.getElementById(id);
    if (s) obs.observe(s);
  });
}

/** Fondo que se desliza bajo el enlace activo (--x, --w y --on los lee el CSS) */
function indicador() {
  const nav = document.querySelector<HTMLElement>('[data-nav]')!;
  const mueve = () => {
    const a = nav.querySelector<HTMLElement>('a[aria-current="true"]');
    if (!a) { nav.style.setProperty('--on', '0'); return; }
    nav.style.setProperty('--x', `${a.offsetLeft}px`);
    nav.style.setProperty('--w', `${a.offsetWidth}px`);
    nav.style.setProperty('--on', '1');
  };
  new MutationObserver(mueve).observe(nav, { attributes: true, subtree: true, attributeFilter: ['aria-current'] });
  addEventListener('resize', mueve);
  document.fonts?.ready.then(mueve);
}

/** El menú móvil se cierra al elegir una sección */
function menuMovil() {
  document.querySelectorAll<HTMLAnchorElement>('[data-menu-movil] a').forEach((a) =>
    a.addEventListener('click', () => a.closest('details')?.removeAttribute('open')),
  );
}

export function iniciaNavegacion() {
  seccionActiva();
  indicador();
  menuMovil();
}
