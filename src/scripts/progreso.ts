// Progreso de lectura (--p en <html>) y botón de volver arriba.

export function iniciaProgreso() {
  const subir = document.getElementById('subir') as HTMLButtonElement;
  let pendiente = false;

  const pinta = () => {
    pendiente = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--p', (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0).toFixed(4));
    subir.toggleAttribute('data-ver', scrollY > innerHeight * 0.7);
  };

  addEventListener('scroll', () => {
    if (!pendiente) { pendiente = true; requestAnimationFrame(pinta); }
  }, { passive: true });
  subir.addEventListener('click', () => scrollTo({ top: 0 }));
  pinta();
}
