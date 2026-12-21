/* Régénère les deux PDF du CV à partir de « projets/CV à jour.html ».
   À relancer après chaque modification du CV A4 :
     npm install playwright && npx playwright install chromium
     node generer-cv-pdf.js                                            */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.css': 'text/css' };
const serveur = http.createServer((req, res) => {
  const fichier = path.join(__dirname, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(fichier, (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(fichier)] || 'application/octet-stream' });
    res.end(data);
  });
});

serveur.listen(0, '127.0.0.1', async () => {
  const base = 'http://127.0.0.1:' + serveur.address().port + '/projets/' + encodeURIComponent('CV à jour.html');
  const navigateur = await chromium.launch();
  for (const [langue, sortie] of [['fr', 'cv-lyderick-henry.pdf'], ['en', 'resume-lyderick-henry.pdf']]) {
    const contexte = await navigateur.newContext();
    await contexte.addInitScript(l => localStorage.setItem('lang', l), langue);
    const page = await contexte.newPage();
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(__dirname, 'projets', sortie), format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log('ok', sortie);
    await contexte.close();
  }
  await navigateur.close();
  serveur.close();
});
