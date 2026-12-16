import { renderToString } from 'react-dom/server';
import { Root } from './Root';

// Used only at build time by scripts/prerender.mjs to put the page's HTML into dist/index.html.
export function render(): string {
  return renderToString(<Root />);
}
