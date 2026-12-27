import type { ImageMetadata } from 'astro';
import upiicsa from '../assets/escuelas/upiicsa.png';
import cecyt12 from '../assets/escuelas/cecyt12.png';

interface DatoBase { label: string; value: string; }
/** Un dato de Sobre mí: lleva un ícono de línea del sitio o un logo con sus colores originales */
export type Dato = (DatoBase & { icon: string }) | (DatoBase & { logo: ImageMetadata; alt: string });

export const profile = {
  name: 'Jesús Antonio López Bandala',
  handle: 'JesDev12U',
  email: 'lopezbandalajesusantonio@gmail.com',
  role: 'Ingeniero de Software',
  title: 'Desarrollo Fullstack',
  domain: 'jesdev12u.dev',
  location: 'México',
  about: [
    'Ingeniero de Software fullstack. Diseño y desarrollo sistemas de principio a fin: aplicaciones, servicios y bases de datos, automatizaciones con IA y la infraestructura que los mantiene funcionando de forma segura.',
    'Durante un año en EMTIX entregué sistemas en producción para seguridad pública, turismo y restaurantes, además de automatizaciones con IA. Fuera de ahí desarrollé el control de acceso de un condominio, una extensión de Chrome publicada, un bot de WhatsApp para una boda y mi propio servidor autohospedado. Despliego lo que construyo y programo con seguridad desde el diseño.',
  ],
  facts: [
    // `icon` es un ícono de línea del sitio; `logo` es el escudo oficial, con sus colores originales
    { icon: 'carbon:education', label: 'Formación', value: 'Ingeniero en Informática' },
    { logo: upiicsa, alt: 'Logo de la UPIICSA', label: 'Escuela', value: 'UPIICSA, IPN' },
    { logo: cecyt12, alt: 'Escudo del CECyT 12 Josué Mirlenbrink Mendoza', label: 'Técnico en Informática', value: 'CECyT 12, IPN' },
    { icon: 'carbon:translate', label: 'Idiomas', value: 'Español nativo, inglés técnico' },
  ] as Dato[],

};
