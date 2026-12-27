// Habilidades técnicas de la página. Cada tecnología es el nombre de data/icons.ts (de ahí salen su logo y su color).
// El CV (data/cv.ts) tiene su propia versión en texto: si cambias algo importante aquí, revísalo allá también.
export interface GrupoHabilidades {
  titulo: string;
  nota: string;
  techs: string[];
}

export const habilidades: GrupoHabilidades[] = [
  {
    titulo: 'Frontend',
    nota: 'Interfaces y sitios que cargan rápido',
    techs: ['React', 'Next.js', 'Astro', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HeroUI', 'HTML', 'CSS'],
  },
  {
    titulo: 'Backend',
    nota: 'Servicios, APIs y bases de datos',
    techs: ['Node.js', 'Express.js', 'API REST', 'Supabase', 'PostgreSQL', 'MySQL', 'SQLite', 'SQL', 'Firebase', 'PHP', 'Composer', 'Python', 'Django', 'Flask', 'Java', 'C', 'C++', 'Puppeteer'],
  },
  {
    titulo: 'Android',
    nota: 'Aplicaciones nativas, con sus emuladores',
    techs: ['Kotlin', 'Java', 'Android Studio', 'Emuladores AVD'],
  },
  {
    titulo: 'Infraestructura y sistemas',
    nota: 'Contenedores, máquinas virtuales y Linux',
    techs: ['Linux', 'Docker', 'Docker Compose', 'Git', 'GitHub', 'VirtualBox', 'KVM', 'QEMU', 'Bash', 'Redis', 'MediaMTX', 'Neovim'],
  },
  {
    titulo: 'Servidores',
    nota: 'Desde cero: autohospedados o VPS, con dominio y sitio publicado',
    techs: ['Servidores autohospedados', 'VPS', 'Debian', 'Nginx', 'Apache', 'PM2', 'SSH', 'Cloudflare', 'Compra de dominios'],
  },
  {
    titulo: 'Integraciones y APIs',
    nota: 'Bots y servicios conectados entre sí',
    techs: ['API de Meta', 'WhatsApp', 'Telegram', 'EvolutionAPI', 'OpenAI API', 'Google Sheets', 'Microsoft'],
  },
  {
    titulo: 'Inteligencia artificial',
    nota: 'La uso para construir y la integro en productos, también en local',
    techs: ['IA generativa', 'IA agéntica', 'Agentes de código', 'LLM', 'Ollama', 'Claude', 'Claude Code', 'Codex', 'Antigravity'],
  },
  {
    titulo: 'Ciberseguridad',
    nota: 'Pruebas de penetración y endurecimiento de sistemas',
    techs: ['Pentesting', 'Análisis de vulnerabilidades', 'Escalada de privilegios', 'Hardening', 'Windows Server'],
  },
];
