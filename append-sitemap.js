const fs = require("fs");

// Read the existing file
let content = fs.readFileSync('write-sitemap.js', 'utf8');

// Remove the trailing backtick
content = content.replace(/`;$/, '');

// Add the converter URLs
const converterUrls = `
  <url>
    <loc>https://calcbucket.com/converters/length</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://calcbucket.com/converters/area</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://calcbucket.com/converters/volume</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://calcbucket.com/converters/mass</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://calcbucket.com/converters/temperature</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://calcbucket.com/converters/speed</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>`;

// Replace the closing backtick with the new URLs and closing tag
content = content.replace(/`;$/, '') + converterUrls + '`;';

// Add the writeFileSync call
content += "\n\nfs.writeFileSync('public/sitemap.xml', sitemap);\nconsole.log('sitemap.xml updated');";

// Write back
fs.writeFileSync('write-sitemap.js', content);
console.log('write-sitemap.js updated');