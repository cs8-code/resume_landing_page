// Runs after `vite build` and the SSR build: renders the app to HTML and puts it into
// dist/index.html so search engines get the full page content without running JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = path.join(root, 'dist-ssr');
const indexPath = path.join(root, 'dist', 'index.html');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = fs.readFileSync(indexPath, 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error(`prerender: "${marker}" not found in dist/index.html`);
}

const appHtml = render();
fs.writeFileSync(indexPath, template.replace(marker, () => `<div id="root">${appHtml}</div>`));
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: wrote ${appHtml.length} characters of HTML into dist/index.html`);
