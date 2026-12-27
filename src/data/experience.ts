import type { ImageMetadata } from 'astro';
import cdmx from '../assets/clientes/cdmx.svg';
import benitoJuarez from '../assets/clientes/benito-juarez.png';
import goldenMaya from '../assets/clientes/golden-maya.svg';
import abac from '../assets/clientes/abac.png';

// `alto` (en rem) ajusta logos que no son horizontales; por omisión 2.75
const logoGoldenMaya: Logo = { src: goldenMaya, alt: 'Golden Maya', alto: 4.25 };

export interface Logo { src: ImageMetadata; alt: string; alto?: number; }
export interface Proyecto {
  icon: string;
  title: string;
  description: string;
  stack: string[];
  /** Logos de las instituciones del proyecto */
  logos?: Logo[];
}

export const job = {
  /** Ícono local (src/icons) con la marca de la empresa */
  icon: 'emtix',
  role: 'Ingeniero de Software Jr',
  company: 'EMTIX',
  period: 'Jul 2025 – Jul 2026',
  location: 'Ciudad de México, México',
  projects: [
    {
      icon: 'carbon:security',
      title: 'Videovigilancia para la alcaldía Benito Juárez (C4)',
      // Logos de quienes usan el sistema; se muestran en la ficha del proyecto
      logos: [
        { src: cdmx, alt: 'Gobierno de la Ciudad de México' },
        { src: benitoJuarez, alt: 'Alcaldía Benito Juárez' },
      ],
      description:
        'Construí los dashboards con los que los monitoristas ven las cámaras de seguridad en la aplicación web, y el sistema de roles e inicio de sesión con Supabase Auth. Integré las cámaras con un servidor MediaMTX y optimicé la carga de video con HLS.',
      stack: ['Next.js', 'HeroUI', 'Supabase', 'MediaMTX', 'HLS'],
    },
    {
      icon: 'carbon:plane',
      title: 'Golden Maya: itinerarios y cotizaciones',
      logos: [logoGoldenMaya],
      description:
        'Desarrollé completo el sistema de itinerarios y cotizaciones de una agencia de viajes, junto con sus landing pages. Lo usan unas 50 personas.',
      stack: ['Next.js', 'React', 'Astro', 'HeroUI', 'Supabase'],
    },
    {
      icon: 'carbon:bot',
      title: 'Golden Maya: IA y automatización',
      logos: [logoGoldenMaya],
      description:
        'Hice el chatbot con OpenAI y los bots de Telegram (BotFather) y WhatsApp (EvolutionAPI y Meta). También un motor propio de PDFs con Puppeteer y React, que optimicé para generar y descargar los documentos más rápido.',
      stack: ['OpenAI API', 'Telegram', 'WhatsApp', 'Puppeteer', 'React'],
    },
    {
      icon: 'carbon:restaurant',
      title: 'SaaS de gestión de restaurantes',
      description: 'Desarrollé de principio a fin un producto SaaS para la administración integral de restaurantes.',
      stack: ['Next.js', 'Supabase'],
    },
    {
      icon: 'carbon:activity',
      title: 'Monitoreo SOC/NOC para el evento ABAC',
      logos: [logoGoldenMaya, { src: abac, alt: 'ABAC II, Ciudad de México 2026' }],
      description:
        'Diseñé desde cero la arquitectura de red y de monitoreo, y desarrollé el sistema completo, para un evento de unas 200 personas.',
      stack: ['Docker', 'Redis'],
    },
    {
      icon: 'carbon:terminal',
      title: 'Despliegue y seguridad de servidores',
      description: 'Desplegué por SSH en VPS Debian y apliqué hardening en Linux y Windows Server.',
      stack: ['Debian', 'Nginx', 'SSH'],
    },
  ] as Proyecto[],
  // Trabajo fuera de EMTIX
  extras: [
    {
      icon: 'carbon:favorite',
      title: 'Bot de WhatsApp para una boda',
      description:
        'Bot con la API de Meta que invitó a más de 110 invitados y agilizó el registro de asistencia de la boda, antes lento con Google Sheets, con el que sigue integrado para el control de los organizadores.',
      stack: ['WhatsApp', 'Google Sheets'],
    },
    {
      icon: 'carbon:email',
      title: 'Correo corporativo para GrupoRI',
      description:
        'Con mi emprendimiento, compré el dominio en Cloudflare y configuré los correos corporativos en Microsoft, con usuarios para 4 colaboradores de una empresa de logística de transporte.',
      stack: ['Cloudflare', 'Microsoft'],
    },
  ],
  // Proyectos relevantes del CV
  highlights: [
    {
      icon: 'carbon:bare-metal-server',
      title: 'Infraestructura autohospedada (Homelab)',
      role: 'Ingeniería de infraestructura y redes',
      period: 'Mar 2026 – Presente',
      description:
        'Entorno de servidores locales sobre Debian headless, con despliegue y orquestación de aplicaciones contenerizadas mediante Docker y Docker Compose, e integración de utilidades autoalojadas en una red local segura.',
      stack: ['Debian', 'Docker', 'Docker Compose'],
    },
  ],
};

/** Empleos, del más reciente al más antiguo. Trabajo.astro dibuja un bloque por cada uno. */
export const jobs = [job];
