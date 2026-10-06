import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/soft.css';
import '@fontsource-variable/plus-jakarta-sans';
import './styles/globals.css';
import { site } from '@/content/site';
import { isPlaceholderBooking } from '@/lib/booking';
import { App } from './App';

if (import.meta.env.DEV && (isPlaceholderBooking(site.booking) || /X/.test(site.crp))) {
  console.warn(
    '[blanka-lp] CRP e/ou WhatsApp ainda são placeholders — preencha src/content/site.ts.',
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
