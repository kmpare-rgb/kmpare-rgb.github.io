import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readProjects } from './scripts/projects.mjs';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'refresh-project-stories',
      configureServer(server) {
        server.watcher.on('all', (_, file) => {
          if (file.replaceAll('\\', '/').includes('/public/work/') && file.endsWith('README.md'))
            void server.restart();
        });
      },
    },
  ],
  base: process.env.VITE_BASE_PATH || '/',
  define: { __PROJECTS__: JSON.stringify(readProjects()) },
});
