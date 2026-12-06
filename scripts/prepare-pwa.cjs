// Gera manifest.webmanifest e sw.js a cada build, respeitando o caminho-base (GitHub Pages).
const fs = require('node:fs');
const path = require('node:path');

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
if (base && !/^\/[A-Za-z0-9._-]+$/.test(base)) throw new Error('Invalid NEXT_PUBLIC_BASE_PATH');
const asset = value => `${base}${value}`;
// Com exportação estática (GitHub Pages) as rotas terminam em "/". Na Vercel, não.
const isExport = process.env.GITHUB_PAGES === 'true';
const route = value => asset(isExport && value !== '/' ? `${value}/` : value);

const INK = '#0A1626';
const manifest = {
  id: asset('/'),
  name: 'PC Pages: landing pages sob medida',
  short_name: 'PC Pages',
  description: 'Landing pages com design próprio, texto de venda e pixel da Meta instalado. No ar em até 7 dias.',
  start_url: asset('/?source=pwa'),
  scope: asset('/'),
  display: 'standalone',
  orientation: 'portrait-primary',
  background_color: INK,
  theme_color: INK,
  lang: 'pt-BR',
  dir: 'ltr',
  categories: ['business', 'productivity'],
  icons: [
    { src: asset('/icons/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: asset('/icons/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: asset('/icons/icon-maskable-192.png'), sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    { src: asset('/icons/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
  shortcuts: [
    { name: 'Ver os planos', short_name: 'Planos', url: asset('/?source=shortcut#planos'), icons: [{ src: asset('/icons/icon-192.png'), sizes: '192x192', type: 'image/png' }] },
    { name: 'Ver trabalhos no ar', short_name: 'Trabalhos', url: asset('/?source=shortcut#trabalhos'), icons: [{ src: asset('/icons/icon-192.png'), sizes: '192x192', type: 'image/png' }] },
  ],
};
fs.writeFileSync(path.join('public', 'manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');

const core = [route('/'), route('/offline'), asset('/manifest.webmanifest'), asset('/icons/icon-192.png'), asset('/icons/icon-512.png'), asset('/pc-pages-logo.svg')];
const prefix = `pc-pages-${base || 'root'}-`;
const cacheName = `${prefix}${Date.now().toString(36)}`;

let sw = fs.readFileSync(path.join('scripts', 'sw-template.js'), 'utf8');
sw = sw
  .replace('__CACHE__', cacheName)
  .replace('__PREFIX__', prefix)
  .replace('__CORE__', JSON.stringify(core))
  .replace('__HOME__', route('/'))
  .replace('__OFFLINE__', route('/offline'));
fs.writeFileSync(path.join('public', 'sw.js'), sw);
fs.writeFileSync(path.join('public', '.nojekyll'), '');
