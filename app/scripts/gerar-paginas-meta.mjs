// Gera os HTMLs das páginas da Meta a partir dos dois HTMLs da página orgânica.
// Cada letra vira /a-virada-inscricao-meta-<letra>/ e todas levam a /a-virada-obrigado-meta/.
// Uso: node scripts/gerar-paginas-meta.mjs (o "npm run build:meta" já roda isto).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Letras das páginas no documento de copy. A Página C é a orgânica, por isso não entra aqui.
export const LETRAS = ['a', 'b', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k'];
export const PASTA_OBRIGADO = 'a-virada-obrigado-meta';
export const pastaCaptura = (letra) => `a-virada-inscricao-meta-${letra}`;

const captura = readFileSync('index.html', 'utf8');
const obrigado = readFileSync('obrigado/index.html', 'utf8');
const ROOT = '<div id="root"></div>';
if (!captura.includes(ROOT) || !obrigado.includes(ROOT)) throw new Error('index.html sem <div id="root"></div>');

// O Pixel da Meta só carrega nas páginas da Meta: os HTMLs orgânicos levam o ID vazio.
const PIXEL_MARCADOR = '/*meta-pixel*/""';
const comPixel = (html) => {
  if (!html.includes(PIXEL_MARCADOR)) throw new Error('HTML sem o marcador do Pixel');
  return html.replace(PIXEL_MARCADOR, '"%VITE_META_PIXEL_ID%"');
};

for (const letra of LETRAS) {
  const dir = pastaCaptura(letra);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    `${dir}/index.html`,
    comPixel(captura).replace(ROOT, `<div id="root" data-copy="${letra}" data-canal="meta" data-obrigado="../${PASTA_OBRIGADO}/"></div>`),
  );
}

mkdirSync(PASTA_OBRIGADO, { recursive: true });
writeFileSync(`${PASTA_OBRIGADO}/index.html`, comPixel(obrigado).replace(ROOT, '<div id="root" data-canal="meta"></div>'));
console.log(`Páginas da Meta geradas: ${LETRAS.join(', ')} + ${PASTA_OBRIGADO}`);
