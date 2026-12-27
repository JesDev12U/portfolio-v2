// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jesdev12u.dev',
  integrations: [icon()],
  vite: { plugins: [tailwindcss()] },
  server: {
    // Hosts permitidos al abrir el dev server por nombre (p. ej. vía Tailscale)
    allowedHosts: ['archlinux', '.ts.net'],
  },
});
