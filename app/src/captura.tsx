import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CapturePage } from './pages/CapturePage';
import { copies } from './copy/copies';
import '@fontsource/archivo/latin-700.css';
import '@fontsource/archivo/latin-800.css';
import '@fontsource/archivo/latin-900.css';
import '@fontsource/source-sans-3/latin-400.css';
import '@fontsource/source-sans-3/latin-400-italic.css';
import '@fontsource/source-sans-3/latin-600.css';
import '@fontsource/source-sans-3/latin-700.css';
import './styles/base.css';
import './styles/captura.css';
import './styles/secoes.css';
import './styles/longa.css';
import './styles/modal.css';

// A copy vem do HTML: <div id="root" data-copy="a">. Sem o atributo, é a página orgânica.
const root = document.getElementById('root')!;
const copy = copies[root.dataset.copy ?? 'org'] ?? copies.org;

createRoot(root).render(
  <StrictMode>
    <CapturePage copy={copy} />
  </StrictMode>,
);
