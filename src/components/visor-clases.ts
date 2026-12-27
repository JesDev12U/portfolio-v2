// Clases compartidas por los dos diálogos: el de certificados (Visor.astro) y el del currículum (Curriculum.astro).
// Van en un archivo aparte para que ambos se vean igual.
export const dialogo =
  'w-[min(52rem,calc(100%_-_1.5rem))] max-h-[92dvh] overflow-hidden rounded-card border border-linea-fuerte bg-elev p-0 text-texto ' +
  'backdrop:bg-[rgb(5_7_10/0.8)] open:grid open:grid-cols-[minmax(0,1fr)] open:grid-rows-[auto_minmax(0,1fr)] ' +
  'has-[[data-pie]]:open:grid-rows-[auto_minmax(0,1fr)_auto] max-sm:max-h-[calc(100dvh_-_1rem)] max-sm:w-[calc(100%_-_1rem)]';
export const cabecera =
  'flex items-center justify-between gap-4 border-b border-linea py-2 pr-2 pl-5 max-sm:gap-2 max-sm:py-1.5 max-sm:pr-1.5 max-sm:pl-3.5';
export const titulo = 'mr-auto min-w-0 truncate text-base font-medium max-sm:text-[0.9375rem]';
export const cerrar =
  'grid size-10 place-items-center rounded-ctl border-0 bg-transparent p-0 text-suave transition-colors hover:bg-texto/8 hover:text-texto';
