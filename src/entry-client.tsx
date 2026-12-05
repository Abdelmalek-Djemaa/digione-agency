import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './styles/index.css';

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { splitLang } from './i18n/paths';
import { loadLocale } from './i18n/registry';

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

async function start() {
  const container = document.getElementById('root')!;
  const { pathname } = window.location;

  // Load the page's language before rendering so hydration matches the HTML.
  if (!pathname.startsWith('/admin')) await loadLocale(splitLang(pathname).lang);

  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );

  // Prerendered pages are hydrated. Other HTML (the 404 page served for any
  // unknown URL, the dev server's empty shell, or the admin loading shell — the
  // admin is client-only) is rendered from scratch.
  const ssrPath = container.dataset.ssrPath;
  const isAdmin = pathname.startsWith('/admin');
  if (ssrPath && !isAdmin && withSlash(ssrPath) === withSlash(pathname)) {
    hydrateRoot(container, app);
  } else {
    container.textContent = '';
    createRoot(container).render(app);
  }
}

void start();
