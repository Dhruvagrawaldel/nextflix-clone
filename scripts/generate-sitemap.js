const fs = require('fs');
const path = require('path');
const { MOVIES_DATABASE } = require('../src/data/movies.ts');

const baseUrl = 'https://nextflix-dun.vercel.app';
const today = new Date().toISOString().split('T')[0];

const staticRoutes = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/movies', changefreq: 'daily', priority: '0.9' },
  { path: '/tv', changefreq: 'daily', priority: '0.9' },
  { path: '/trending', changefreq: 'daily', priority: '0.9' },
  { path: '/anime', changefreq: 'daily', priority: '0.8' },
  { path: '/animation', changefreq: 'daily', priority: '0.8' },
  { path: '/asian-drama', changefreq: 'daily', priority: '0.8' },
  { path: '/search', changefreq: 'weekly', priority: '0.7' }
];

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

for (const r of staticRoutes) {
  xml += `  <url>
    <loc>${baseUrl}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>
`;
}

for (const movie of MOVIES_DATABASE) {
  xml += `  <url>
    <loc>${baseUrl}/movie/${encodeURIComponent(movie.id)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
`;
}

xml += `</urlset>
`;

const outputPath = path.join(__dirname, '../public/sitemap.xml');
fs.writeFileSync(outputPath, xml, { encoding: 'utf8' });
console.log('Successfully generated public/sitemap.xml with', staticRoutes.length + MOVIES_DATABASE.length, 'URLs');
