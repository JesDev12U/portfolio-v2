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

  // La lista reserva desde el inicio la altura que tendrá con todas las entradas abiertas, así lo que sigue
  // (Proyectos) no se mueve mientras se abren. Con esa misma copia se miden los umbrales de scroll: la posición
  // en la que cada título queda cuando las entradas anteriores ya están abiertas.
  let umbrales: number[] = [];
  const mide = () => {
    const l = lista as HTMLElement;
    if (!escritorio.matches) { l.style.minHeight = ''; umbrales = []; return; }
    const clon = l.cloneNode(true) as HTMLElement;
    clon.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:${l.offsetWidth}px`;
    clon.querySelectorAll('details').forEach((d) => { d.removeAttribute('name'); d.open = true; });
    l.parentElement!.append(clon);
    l.style.minHeight = `${clon.offsetHeight}px`;
    const arriba = l.getBoundingClientRect().top + scrollY;
    umbrales = [...clon.children].map((li) => arriba + (li as HTMLElement).offsetTop);
    clon.remove();
    sigueScroll();
  };

  // Un solo scroll largo puede cruzar la línea de varias entradas a la vez. Para que se abran paso a paso,
  // los cambios se ponen en una cola y se aplican de uno en uno, esperando a que termine la animación.
  const PASO = 300;
  const cola: { i: number; abre: boolean }[] = [];
  let corriendo = false;
  const procesa = () => {
    if (corriendo) return;
    const siguiente = cola.shift();
    if (!siguiente) return;
    corriendo = true;
    entradas[siguiente.i].open = siguiente.abre;
    setTimeout(() => { corriendo = false; procesa(); }, PASO);
  };

  const sigueScroll = () => {
    if (!escritorio.matches) return;
    const linea = innerHeight * 0.55;
    const cambios: { i: number; abre: boolean }[] = [];
    entradas.forEach((d, i) => {
      const abre = umbrales.length ? scrollY + linea > umbrales[i] : false;
      // Solo se cambia al cruzar la línea: un clic manual se respeta hasta entonces
      if (abre === abierta[i]) return;
      abierta[i] = abre;
      // Si el cambio contrario seguía en espera, se cancela en vez de abrir y cerrar
      const pendiente = cola.findIndex((c) => c.i === i);
      if (pendiente >= 0) { cola.splice(pendiente, 1); return; }
      cambios.push({ i, abre });
    });
    // Se abren de arriba abajo y se cierran de abajo arriba
    cambios.sort((a, b) => (a.abre && b.abre ? a.i - b.i : !a.abre && !b.abre ? b.i - a.i : a.abre ? -1 : 1));
    cola.push(...cambios);
    procesa();
  };
  addEventListener('scroll', sigueScroll, { passive: true });
  addEventListener('resize', mide);
  escritorio.addEventListener('change', mide);
  document.fonts?.ready.then(mide);
  addEventListener('load', mide);
  mide();
}
