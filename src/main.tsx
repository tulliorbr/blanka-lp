import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/soft.css';
import '@fontsource-variable/plus-jakarta-sans';
import './styles/globals.css';
import { App } from './App';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// No build a página vem pré-renderizada (SEO/AEO): o React só "hidrata" o HTML existente.
// Em dev o root está vazio e a página é montada normalmente.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
