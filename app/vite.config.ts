import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Duas páginas estáticas: a captura (/) e a de obrigado (/obrigado/).
export default defineConfig({
  // Caminhos relativos: o mesmo build funciona em qualquer pasta do domínio
  // (/a-virada-inscricao-org/, /a-virada-inscricao-a/ ...), sem recompilar.
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        captura: 'index.html',
        obrigado: 'obrigado/index.html',
      },
    },
  },
});
