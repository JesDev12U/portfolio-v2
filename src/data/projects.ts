import type { ImageMetadata } from 'astro';
import condominios from '../assets/projects/condominios.jpeg';
import saes from '../assets/projects/horarios-saes.png';
import siteMundial from '../assets/projects/site-mundial.jpg';
import siteAbac from '../assets/projects/site-abac.jpg';
import siteCanton from '../assets/projects/site-canton.jpg';
import siteIndonesia from '../assets/projects/site-indonesia.jpg';
import siteBook from '../assets/projects/site-book.jpg';

export interface Project {
  title: string;
  role: string;
  period: string;
  description: string;
  image: ImageMetadata;
  /** cover recorta la imagen; contain la muestra completa (logos) */
  fit: 'cover' | 'contain';
  stack: string[];
  repo: string;
}

export const projects: Project[] = [
  {
    title: 'Sistema web «Condominios»',
    role: 'Desarrollador fullstack',
    period: 'May 2024 – Jun 2025',
    description:
      'Sistema administrativo web completo para la gestión de inquilinos de un condominio en Monterrey, con módulos NFC y Arduino para control de acceso físico automatizado.',
    image: condominios,
    fit: 'cover',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Arduino', 'NFC'],
    repo: 'https://github.com/JesDev12U/condominios',
  },
  {
    title: 'Horarios SAES',
    role: 'Desarrollador independiente',
    period: '2024 – Presente',
    description:
      'Extensión de Chrome publicada en la Chrome Web Store que genera horarios limpios para el SAES del IPN, con exportación a PDF, imagen y Markdown. Sin código remoto: las librerías van empaquetadas localmente.',
    image: saes,
    fit: 'contain',
    stack: ['JavaScript', 'CSS', 'Chrome Web Store'],
    repo: 'https://github.com/JesDev12U/horarios-saes',
  },
];

export interface Site {
  title: string;
  description: string;
  image: ImageMetadata;
  stack: string[];
  links: { label: string; href: string }[];
}

/** Sitios publicados que desarrollé en Golden Maya. Todos en Cloudflare; algunos sobre un VPS de Hostinger. */
export const sites: Site[] = [
  {
    title: 'Copa Mundial FIFA 2026',
    description:
      'Landing de venta de paquetes corporativos y boletos para el Mundial, en tres variantes: delegaciones empresariales, hospitality Pavilion+ de Octavos en CDMX y empresas coreanas. En inglés y español, con versión en coreano.',
    image: siteMundial,
    stack: ['Astro', 'Cloudflare'],
    links: [
      { label: 'Corporativo', href: 'https://fwc.goldenmaya.app' },
      { label: 'Pavilion+', href: 'https://premium.worldcup.goldenmaya.app' },
      { label: 'Corea', href: 'https://kr.fwc.goldenmaya.app' },
    ],
  },
  {
    title: 'ABAC II 2026, Ciudad de México',
    description: 'Sitio del evento ABAC II 2026 (APEC Business Advisory Council), con dominio propio.',
    image: siteAbac,
    stack: ['Astro', 'Cloudflare'],
    links: [{ label: 'Ver sitio', href: 'https://abacmexico.org' }],
  },
  {
    title: 'Misión Cantón 2027',
    description: 'Sitio de la misión de negocios a la Feria de Cantón en Guangzhou, con paquetes, agenda y preguntas frecuentes.',
    image: siteCanton,
    stack: ['Astro', 'Cloudflare'],
    links: [{ label: 'Ver sitio', href: 'https://misioncanton.com' }],
  },
  {
    title: 'Expo turística de Indonesia',
    description: 'Landing de la expo turística con tours privados en habla hispana por Indonesia.',
    image: siteIndonesia,
    stack: ['Astro', 'Cloudflare'],
    links: [{ label: 'Ver sitio', href: 'https://indonesia.goldenmaya.app' }],
  },
  {
    title: 'Golden Maya, operación ejecutiva',
    description: 'Sitio de la agencia para viajes de negocio, eventos y presencia internacional, en español e inglés.',
    image: siteBook,
    stack: ['Astro', 'Cloudflare'],
    links: [{ label: 'Ver sitio', href: 'https://book.goldenmaya.app' }],
  },
];
