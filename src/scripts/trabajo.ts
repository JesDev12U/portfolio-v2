// Sección Trabajo: en escritorio el texto queda fijo y cada entrada se abre al llegar
// a la línea de lectura (y se cierra al volver). En móvil se abren a mano, de una en una.
// Cada empleo ([data-empleo]) funciona por separado.

export function iniciaTrabajo() {
  document.querySelectorAll<HTMLElement>('[data-empleo]').forEach(iniciaEmpleo);
}

function iniciaEmpleo(pista: HTMLElement) {
  const entradas = [...pista.querySelectorAll<HTMLDetailsElement>('details')];
  const lista = pista.querySelector('[data-entradas]')!;
  const escritorio = matchMedia('(min-width: 60rem)');
  const abierta = entradas.map(() => false);

  // `name` hace que solo una entrada esté abierta a la vez: solo en móvil
  const modo = () => entradas.forEach((d) => (escritorio.matches ? d.removeAttribute('name') : d.setAttribute('name', `trabajo-${pista.dataset.empleo}`)));
  modo();
  escritorio.addEventListener('change', modo);

  // En móvil, cada vez que la lista entra en pantalla los + hacen una breve invitación a tocar
  new IntersectionObserver(([e]) => {
    lista.toggleAttribute('data-invita', e.isIntersecting && !escritorio.matches);
  }, { threshold: 0.35 }).observe(lista);

  const sigueScroll = () => {
    if (!escritorio.matches) return;
    const linea = innerHeight * 0.55;
    entradas.forEach((d, i) => {
      const abre = d.querySelector('summary')!.getBoundingClientRect().top < linea;
      // Solo se cambia al cruzar la línea: un clic manual se respeta hasta entonces
      if (abre !== abierta[i]) { abierta[i] = abre; d.open = abre; }
    });
  };
  addEventListener('scroll', sigueScroll, { passive: true });
  addEventListener('resize', sigueScroll);
  sigueScroll();
}
