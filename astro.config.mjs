import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://clinica-my-way-odontologia-emergencia-odontologica-24-horas-tijuca-dentista-rio-de-janeiro.netlify.app',
  output: 'static',
  devToolbar: { enabled: false },
});
