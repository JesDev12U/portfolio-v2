// Contenido del currículum que no vive en otro lado: resumen, logros y habilidades.
// Lo demás (nombre, correo, redes, puesto, periodos, proyectos) sale de los datos del sitio,
// así que cambiar algo allí actualiza también el CV.
// Al editar logros o habilidades, actualiza también el CV en Word (CV-Jesus-Lopez-Bandala.docx).
import { profile } from './profile';
import { job } from './experience';
import { projects } from './projects';
import { socials } from './socials';
import { certifications } from './certifications';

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
const certificado = (archivo: string) => certifications.find((c) => c.file === archivo)!;

export const cv = {
  nombre: profile.name,
  titular: 'Ingeniero de Software Full Stack · Ciberseguridad e Infraestructura',
  contacto: [
    { texto: 'Ciudad de México, México' },
    { texto: sinProtocolo(red('LinkedIn')), href: red('LinkedIn') },
    { texto: sinProtocolo(red('GitHub')), href: red('GitHub') },
    { texto: profile.domain, href: `https://${profile.domain}` },
    { texto: '+52 5624617374', href: 'tel:+525624617374' },
    { texto: profile.email, href: `mailto:${profile.email}` },
  ],
  resumen:
    'Ingeniero en Informática y desarrollador Full Stack con 1 año de experiencia entregando sistemas en producción: aplicaciones web con Next.js, automatización con IA (OpenAI), bots de Telegram y WhatsApp, y despliegue en contenedores (Docker) sobre Linux, con la seguridad desde el diseño. Disponible de inmediato.',
  experiencia: [
    {
      titulo: job.role,
      detalle: job.company,
      periodo: job.period,
      lugar: job.location,
      logros: [
        { titulo: 'Videovigilancia para seguridad pública (C4 Benito Juárez)', texto: 'Desarrollé una Single Page Application (SPA) de videovigilancia con Next.js y HeroUI; implementé roles e inicio de sesión con Supabase Auth e integré las cámaras con MediaMTX, optimizando la carga de video con HLS.' },
        { titulo: 'Golden Maya, itinerarios y cotizaciones', texto: 'Desarrollé de principio a fin el sistema de una agencia de viajes con Next.js y Supabase, usado por unas 50 personas.' },
        { titulo: 'Golden Maya, IA y automatización', texto: 'Integré un chatbot con la API de OpenAI y bots de Telegram y WhatsApp (EvolutionAPI, Meta); desarrollé un motor de PDFs con Puppeteer y React, optimizando la generación y descarga de documentos.' },
        { titulo: 'Golden Maya, sitios web', texto: 'Desarrollé cinco sitios publicados con Astro y Cloudflare: Mundial FIFA 2026 (tres variantes y tres idiomas), ABAC II 2026, Misión Cantón 2027, Expo de Indonesia y la operación ejecutiva de la agencia.' },
        { titulo: 'Monitoreo SOC/NOC (evento ABAC)', texto: 'Diseñé la arquitectura de red y de monitoreo de seguridad (SOC/NOC) y desarrollé el sistema completo con Docker y Redis para un evento de unas 200 personas.' },
        { titulo: 'SaaS de restaurantes', texto: 'Desarrollé de principio a fin un producto SaaS para la administración integral de restaurantes con Next.js y Supabase.' },
        { titulo: 'Infraestructura y ciberseguridad', texto: 'Desplegué aplicaciones en servidores VPS Debian por SSH, apliqué hardening en Linux y Windows Server y realicé pruebas de penetración y análisis de vulnerabilidades.' },
      ],
    },
  ] as Entrada[],
  proyectos: [
    {
      titulo: condominios.title,
      detalle: condominios.role,
      periodo: condominios.period,
      lugar: 'Monterrey, México',
      logros: [{ texto: 'Desarrollé un sistema web para administrar los inquilinos de un condominio en Monterrey, con control de acceso físico automatizado mediante NFC y Arduino (backend en PHP y MySQL).' }],
    },
    {
      titulo: `${saes.title} (extensión de Chrome)`,
      detalle: saes.role,
      periodo: saes.period,
      lugar: 'Publicada en la Chrome Web Store',
      logros: [{ texto: 'Publiqué en la Chrome Web Store una extensión que genera horarios limpios del SAES del IPN y los exporta a PDF, imagen y Markdown. Empaqueté las librerías localmente, sin código remoto (CDN), para proteger la privacidad de los usuarios.' }],
    },
    {
      titulo: homelab.title,
      detalle: homelab.role,
      periodo: homelab.period,
      lugar: 'Servidor propio',
      logros: [{ texto: 'Implementé servidores Debian headless con aplicaciones en contenedores (Docker y Docker Compose) y utilidades autoalojadas en una red local segura.' }],
    },
    {
      titulo: 'Bot de WhatsApp para una boda',
      detalle: 'Desarrollador independiente',
      periodo: 'Nov 2026',
      lugar: 'API de Meta',
      logros: [{ texto: 'Desarrollé un bot con la API de Meta que invitó a más de 110 invitados y agilizó el registro de asistencia, antes lento con Google Sheets, con el que sigue integrado para el control de los organizadores.' }],
    },
    {
      titulo: 'Correo corporativo para GrupoRI',
      detalle: 'Emprendimiento propio',
      periodo: 'Oct 2026',
      lugar: 'Cloudflare y Microsoft',
      logros: [{ texto: 'Compré el dominio en Cloudflare y configuré los correos corporativos en Microsoft, con usuarios para 4 colaboradores de una empresa de logística de transporte.' }],
    },
  ] as Entrada[],
  educacion: [
    { titulo: 'Ingeniero en Informática', escuela: 'UPIICSA, IPN', nota: 'Dic 2026' },
    { titulo: 'Técnico en Informática', escuela: 'CECyT 12, IPN', nota: 'Jul 2022' },
  ],
  certificaciones: [
    { titulo: 'Certified Mobile Pentester v2 (CMPen-Android), con mérito', emisor: certificado('cmpen-android').issuer, fecha: certificado('cmpen-android').date },
    { titulo: 'NDG Linux Essentials', emisor: certificado('linux-essentials').issuer, fecha: certificado('linux-essentials').date },
    { titulo: 'Python Essentials 1 y 2', emisor: 'Cisco Networking Academy y OpenEDG', fecha: `${certificado('python-essentials-1').date} y ${certificado('python-essentials-2').date}` },
    { titulo: 'Curso profesional de C++', emisor: certificado('cpp-azul-school').issuer, fecha: certificado('cpp-azul-school').date },
  ],
  habilidades: [
    { area: 'Frontend', texto: 'React, Next.js, Astro, Vue.js, TypeScript, JavaScript (ES6+), HTML, CSS, Tailwind CSS, HeroUI' },
    { area: 'Backend', texto: 'Node.js, Express.js, API REST, SQL (PostgreSQL con Supabase, MySQL, SQLite), Firebase, PHP, Composer, Python, Django, Flask, Java, C/C++, Puppeteer' },
    { area: 'Android', texto: 'Kotlin, Java (Android), Android Studio, emuladores de Android (AVD)' },
    { area: 'Infraestructura y SO', texto: 'Linux, máquinas virtuales (VirtualBox, KVM, QEMU), Docker, Docker Compose, Git y GitHub, Bash, Redis, MediaMTX, terminal avanzada (Neovim, Zsh)' },
    { area: 'Servidores', texto: 'Configuración de servidores desde cero (autohospedados y VPS), compra de dominios, Cloudflare, Nginx, Apache, PM2, SSH y publicación de sitios web' },
    { area: 'Integraciones y APIs', texto: 'API de Meta (WhatsApp), Telegram (BotFather), EvolutionAPI, API de OpenAI, Google Sheets' },
    { area: 'IA', texto: 'IA generativa y agéntica (GenAI), agentes de código, LLM, IA local (Ollama), Claude, Claude Code, Codex, Antigravity' },
    { area: 'Ciberseguridad', texto: 'Pentesting móvil, análisis de vulnerabilidades, escalada de privilegios, hardening (Windows Server y Linux)' },
    { area: 'Idiomas', texto: 'Español (nativo), inglés técnico (lectura fluida de documentación)' },
  ],
};
