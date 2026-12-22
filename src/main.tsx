import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');

if (container) {
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );

  if (container.hasChildNodes() && container.innerHTML.trim() !== '<!--ssr-outlet-->') {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
}
