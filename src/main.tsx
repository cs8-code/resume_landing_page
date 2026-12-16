import { createRoot, hydrateRoot } from 'react-dom/client';
import { Root } from './Root';
import './index.css';

const container = document.getElementById('root')!;

// In production the HTML is pre-rendered at build time (scripts/prerender.mjs), so hydrate it.
// In `npm run dev` the root is empty, so render from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(container, <Root />);
} else {
  createRoot(container).render(<Root />);
}
