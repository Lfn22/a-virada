import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { LETRAS, PASTA_OBRIGADO, pastaCaptura } from './scripts/gerar-paginas-meta.mjs';

// Build das páginas da Meta: uma pasta por copy, uma página de obrigado própria e
// uma pasta de arquivos compartilhada. Sai em dist-meta/, pronto para descompactar em /var/www/.
const input: Record<string, string> = { obrigado: `${PASTA_OBRIGADO}/index.html` };
for (const letra of LETRAS) input[`captura-${letra}`] = `${pastaCaptura(letra)}/index.html`;

// As páginas da Meta não podem sair sem o Pixel: sem o ID no .env o build para aqui.
const pixel = loadEnv('production', process.cwd(), '').VITE_META_PIXEL_ID || process.env.VITE_META_PIXEL_ID || '';
if (!/^[0-9]{10,20}$/.test(pixel)) {
  throw new Error('VITE_META_PIXEL_ID vazio ou inválido no .env. Copie .env.example para .env (o ID já está lá).');
}

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist-meta',
    assetsDir: 'a-virada-meta-assets',
    rollupOptions: { input },
  },
});
