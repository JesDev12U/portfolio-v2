// Galería de sitios publicados: flechas, contador y estado en los extremos.

export function iniciaSitios() {
  const carril = document.getElementById('carril')!;
  const ant = document.getElementById('ant') as HTMLButtonElement;
  const sig = document.getElementById('sig') as HTMLButtonElement;
  const cuenta = document.getElementById('cuenta-n')!;
  const paso = () => (carril.querySelector('[data-sitio]') as HTMLElement).offsetWidth + 24;

  const estado = () => {
    cuenta.textContent = String(Math.min(carril.children.length, Math.round(carril.scrollLeft / paso()) + 1));
    ant.disabled = carril.scrollLeft < 8;
    sig.disabled = carril.scrollLeft + carril.clientWidth >= carril.scrollWidth - 8;
  };

  ant.addEventListener('click', () => carril.scrollBy({ left: -paso(), behavior: 'smooth' }));
  sig.addEventListener('click', () => carril.scrollBy({ left: paso(), behavior: 'smooth' }));
  carril.addEventListener('scroll', estado, { passive: true });
  estado();
}
