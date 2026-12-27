/** Nombre de la tecnología -> ícono (simple-icons). Sin entrada = se muestra solo el texto. */
const map: Record<string, string> = {
  HTML: 'simple-icons:html5',
  CSS: 'simple-icons:css',
  'Tailwind CSS': 'simple-icons:tailwindcss',
  JavaScript: 'simple-icons:javascript',
  TypeScript: 'simple-icons:typescript',
  React: 'simple-icons:react',
  'Next.js': 'simple-icons:nextdotjs',
  Astro: 'simple-icons:astro',
  'Vue.js': 'simple-icons:vuedotjs',
  HeroUI: 'simple-icons:heroui',
  'Node.js': 'simple-icons:nodedotjs',
  PHP: 'simple-icons:php',
  Composer: 'simple-icons:composer',
  Python: 'simple-icons:python',
  Django: 'simple-icons:django',
  Flask: 'simple-icons:flask',
  Java: 'simple-icons:openjdk',
  Kotlin: 'simple-icons:kotlin',
  Android: 'simple-icons:android',
  C: 'simple-icons:c',
  'C++': 'simple-icons:cplusplus',
  MySQL: 'simple-icons:mysql',
  SQLite: 'simple-icons:sqlite',
  Supabase: 'simple-icons:supabase',
  Firebase: 'simple-icons:firebase',
  Linux: 'simple-icons:linux',
  Bash: 'simple-icons:gnubash',
  Docker: 'simple-icons:docker',
  Nginx: 'simple-icons:nginx',
  Apache: 'simple-icons:apache',
  PM2: 'simple-icons:pm2',
  Git: 'simple-icons:git',
  GitHub: 'simple-icons:github',
  Debian: 'simple-icons:debian',
  Hostinger: 'simple-icons:hostinger',
  'OpenAI API': 'simple-icons:openai',
  Puppeteer: 'simple-icons:puppeteer',
  Telegram: 'simple-icons:telegram',
  WhatsApp: 'simple-icons:whatsapp',
  DecapCMS: 'simple-icons:decapcms',
  SSH: 'carbon:terminal',
  'Express.js': 'simple-icons:express',
  Redis: 'simple-icons:redis',
  PostgreSQL: 'simple-icons:postgresql',
  'Docker Compose': 'simple-icons:docker',
  Portainer: 'simple-icons:portainer',
  Neovim: 'simple-icons:neovim',
  Zsh: 'carbon:terminal',
  Arduino: 'simple-icons:arduino',
  NFC: 'carbon:wifi',
  'Arch Linux': 'simple-icons:archlinux',
  Fedora: 'simple-icons:fedora',
  'Windows Server': 'carbon:bare-metal-server',
  Pentesting: 'carbon:warning-alt',
  Hardening: 'carbon:locked',
  'Escalada de privilegios': 'carbon:password',
  'Análisis de vulnerabilidades': 'carbon:search-locate',
  'Chrome Web Store': 'simple-icons:googlechrome',
  MediaMTX: 'carbon:video',
  HLS: 'carbon:radio',
  'Google Sheets': 'simple-icons:googlesheets',
  Cloudflare: 'simple-icons:cloudflare',
  Microsoft: 'logos:microsoft-icon',
};

export const techIcon = (name: string): string | undefined => map[name];

/** Color de marca de cada tecnología. Los tonos muy oscuros se aclaran para que se lean sobre fondo oscuro. */
const colores: Record<string, string> = {
  HTML: '#E34F26', CSS: '#2965F1', 'Tailwind CSS': '#38BDF8', JavaScript: '#F7DF1E', TypeScript: '#3178C6',
  React: '#61DAFB', 'Next.js': '#FFFFFF', Astro: '#FF5D01', 'Vue.js': '#42B883', HeroUI: '#FFFFFF', 'Node.js': '#5FA04E',
  PHP: '#8892BF', Composer: '#C98A5A', Python: '#FFD43B', Django: '#44B78B', Flask: '#FFFFFF', Java: '#F89820', Kotlin: '#B07CFF',
  Android: '#3DDC84', C: '#659AD2', 'C++': '#659AD2', MySQL: '#4DA3D4', SQLite: '#5BB4E5', Supabase: '#3ECF8E', Firebase: '#FFCA28',
  Linux: '#FCC624', Bash: '#4EAA25', Docker: '#2496ED', Nginx: '#26A843', Apache: '#D22128', PM2: '#2B037A', Git: '#F05032', GitHub: '#FFFFFF',
  Debian: '#E8467C', Hostinger: '#8E6BFF', 'OpenAI API': '#74AA9C', Puppeteer: '#40B5A4', Telegram: '#2AABEE', WhatsApp: '#25D366',
  DecapCMS: '#FF0082', SSH: '#4ADE80', 'Express.js': '#FFFFFF', Redis: '#FF4438', PostgreSQL: '#6EA8DE', 'Docker Compose': '#2496ED',
  Portainer: '#13BEF9', Neovim: '#57A143', Zsh: '#4ADE80', Arduino: '#00979D', NFC: '#FFB454', 'Arch Linux': '#1793D1', Fedora: '#51A2DA',
  'Windows Server': '#4FA8F0', Pentesting: '#FF7A6B', Hardening: '#FFB454', 'Escalada de privilegios': '#B497FF',
  'Análisis de vulnerabilidades': '#4FD8A6', 'Chrome Web Store': '#4285F4', MediaMTX: '#FF7A6B', HLS: '#B497FF',
  'Google Sheets': '#34A853', Cloudflare: '#F6821F',
};

const aclara = (hex: string): string => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if (l >= 0.32) return hex;
  const k = 0.55;
  const m = (c: number) => Math.round(c + (255 - c) * k).toString(16).padStart(2, '0');
  return `#${m(r)}${m(g)}${m(b)}`;
};

export const techColor = (name: string): string | undefined => (colores[name] ? aclara(colores[name]) : undefined);
