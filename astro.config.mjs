// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Listen on all interfaces so the dev/preview server is reachable on the local network.
  server: { host: true },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],

  // One taxonomy: the old Services index now lives inside Expertise.
  redirects: { '/services': '/expertise' },

  // Space Grotesk is downloaded at build time and self-hosted.
  // Souvenir Lt BT is commercial: declared with @font-face in global.css until the licensed files are supplied.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Space Grotesk',
      cssVariable: '--font-space-grotesk',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
