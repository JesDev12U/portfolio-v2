// Contenido del currículum que no vive en otro lado: resumen, logros y habilidades.
// Lo demás (nombre, correo, redes, puesto, periodos, proyectos) sale de los datos del sitio,
// así que cambiar algo allí actualiza también el CV.
import { profile } from './profile';
import { job } from './experience';
import { projects } from './projects';
import { socials } from './socials';

const red = (nombre: string) => socials.find((r) => r.name === nombre)!.href;
const sinProtocolo = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** Un logro: el encabezado va en negritas y el texto sigue */
export interface Logro { titulo?: string; texto: string; }

export interface Entrada {
  titulo: string;
  /** Empresa, rol u otro dato que acompaña al título */
  detalle: string;
  periodo: string;
  lugar: string;
  logros: Logro[];
}

const condominios = projects[0];
const saes = projects[1];
const homelab = job.highlights[0];

export const cv = {
  nombre: profile.name,
  titular: 'Ingeniero de Software · Infraestructura & Ciberseguridad',
  contacto: [
    { texto: profile.location },
    { texto: sinProtocolo(red('LinkedIn')), href: red('LinkedIn') },
    { texto: sinProtocolo(red('GitHub')), href: red('GitHub') },
    { texto: '5624617374', href: 'tel:+525624617374' },
    { texto: profile.email, href: `mailto:${profile.email}` },
  ],
  resumen:
    'Ingeniero de Software con experiencia en desarrollo de aplicaciones escalables (Next.js, Astro.js, Node.js), administración de infraestructura Linux y ciberseguridad ofensiva. Especializado en el ciclo de vida completo del software: arquitectura, despliegue en entornos contenerizados y pruebas de penetración, con enfoque en seguridad por diseño y automatización de procesos de producción.',
  experiencia: [
    {
      titulo: job.role,
      detalle: job.company,
      periodo: job.period,
      lugar: job.location,
      logros: [
        { titulo: 'Seguridad pública (C4 Benito Juárez)', texto: 'desarrollé una Single Page Application para gestión de videovigilancia operativa, con dashboards interactivos en Next.js, HeroUI y Supabase.' },
        { titulo: 'Producto Golden Maya', texto: 'desarrollé el sistema central de itinerarios y cotizaciones de la agencia de viajes en Next.js, y construí landing pages adicionales para ampliar la presencia digital de la marca.' },
        { titulo: 'IA y automatización (Golden Maya)', texto: 'integré un chatbot con la API de OpenAI, un motor de generación de PDFs con Puppeteer, y bots transaccionales de alta disponibilidad para Telegram y WhatsApp mediante EvolutionAPI.' },
        { titulo: 'Arquitectura SOC/NOC (evento ABAC, Golden Maya)', texto: 'diseñé desde cero y desarrollé la arquitectura completa de un sistema de monitoreo SOC/NOC para el evento, utilizando Docker y Redis como base de infraestructura.' },
        { titulo: 'SaaS de gestión de restaurantes', texto: 'desarrollé un producto SaaS para la administración integral de restaurantes.' },
        { titulo: 'Ciberseguridad e infraestructura', texto: 'ejecuté pruebas de penetración y análisis de vulnerabilidades ofensivas; implementé políticas de hardening en servidores Windows Server y Linux (Debian); administré servidores VPS headless (Hostinger) gestionando despliegues vía SSH.' },
      ],
    },
  ] as Entrada[],
  proyectos: [
    {
      titulo: condominios.title,
      detalle: condominios.role,
      periodo: condominios.period,
      lugar: job.location,
      logros: [{ texto: 'Desarrollé un sistema administrativo web completo para la gestión de inquilinos de un condominio en Monterrey, integrando módulos NFC y Arduino para control de acceso físico automatizado con backend en PHP y MySQL.' }],
    },
    {
      titulo: `${saes.title} (extensión de Chrome)`,
      detalle: saes.role,
      periodo: saes.period,
      lugar: job.location,
      logros: [
        { texto: 'Desarrollé y publiqué en la Chrome Web Store una extensión que genera automáticamente horarios limpios para el sistema SAES del IPN, con exportación a PDF, imagen y Markdown.' },
        { texto: 'Eliminé dependencias de código remoto (CDN externo) empaquetando las librerías localmente, mejorando la seguridad y privacidad de los usuarios.' },
      ],
    },
    {
      titulo: homelab.title,
      detalle: homelab.role,
      periodo: homelab.period,
      lugar: job.location,
      logros: [{ texto: 'Diseñé e implementé un entorno de servidores locales sobre Debian headless, con despliegue y orquestación de aplicaciones contenerizadas mediante Docker y Docker Compose, integrando utilidades autoalojadas en una red local segura.' }],
    },
  ] as Entrada[],
  educacion: [
    { titulo: 'Ingeniería en Informática', escuela: 'UPIICSA, IPN', nota: '8.º semestre, estudiante activo' },
    { titulo: 'Técnico en Informática', escuela: 'CECyT 12, IPN', nota: job.location },
  ],
  habilidades: [
    { area: 'Ciberseguridad', texto: 'Pentesting, análisis de vulnerabilidades, escalada de privilegios, hardening (Windows Server / Linux)' },
    { area: 'Infraestructura y SO', texto: 'Linux (Arch, Debian, Fedora), Docker, Docker Compose, Portainer, SSH, terminal avanzada (Neovim, Zsh)' },
    { area: 'Backend', texto: 'Node.js, Express.js, Puppeteer, Supabase (PostgreSQL), MySQL, Python, Java, PM2, C/C++' },
    { area: 'Frontend', texto: 'React.js, Next.js, Astro, TypeScript, JavaScript (ES6+), Tailwind CSS, HeroUI' },
    { area: 'Idiomas', texto: 'Español (nativo), inglés técnico (lectura fluida de documentación)' },
  ],
};
