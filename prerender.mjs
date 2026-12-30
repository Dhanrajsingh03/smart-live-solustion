// Puts the page content into dist/index.html so search engines can read it without JavaScript.
import { readFileSync, writeFileSync } from 'node:fs';
import { render } from './dist-ssr/entry-server.js';

const file = new URL('./dist/index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error('Root element not found in dist/index.html');
writeFileSync(file, html.replace(slot, () => `<div id="root">${render()}</div>`));
