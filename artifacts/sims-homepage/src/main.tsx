import { createRoot, hydrateRoot } from 'react-dom/client';

import App, { preloadRouteModule } from './App';

import './index.css';

const rootEl = document.getElementById('root')!;
const hasSsr = rootEl.hasChildNodes();

async function bootstrap() {
  if (hasSsr) {
    await preloadRouteModule(window.location.pathname);
    hydrateRoot(rootEl, <App />);
  } else {
    createRoot(rootEl).render(<App />);
  }
}

void bootstrap();
