import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build ships ready-made HTML (see prerender.mjs)
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
