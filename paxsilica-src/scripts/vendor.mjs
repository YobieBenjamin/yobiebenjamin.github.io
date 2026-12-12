// Copies Leaflet and the two typefaces into assets/vendor so the site has no runtime CDN dependency.
import fs from 'node:fs';
const R = new URL('..', import.meta.url), nm = p => new URL('node_modules/' + p, R), out = p => new URL('assets/vendor/' + p, R);
fs.mkdirSync(out('fonts'), { recursive: true });
fs.copyFileSync(nm('leaflet/dist/leaflet.js'), out('leaflet.js'));
fs.copyFileSync(nm('leaflet/dist/leaflet.css'), out('leaflet.css'));
fs.copyFileSync(nm('leaflet/LICENSE'), out('LICENSE-leaflet.txt'));
const faces = [['inter', 'Inter', [400, 500, 600, 700], ['normal']], ['source-serif-4', 'Source Serif 4', [400, 600, 700], ['normal', 'italic']]];
let css = '/* Inter and Source Serif 4, SIL Open Font License 1.1, latin subset */\n';
for (const [pkg, fam, weights, styles] of faces) {
  fs.copyFileSync(nm(`@fontsource/${pkg}/LICENSE`), out(`fonts/LICENSE-${pkg}.txt`));
  for (const w of weights) for (const st of styles) {
    const f = `${pkg}-latin-${w}-${st}.woff2`;
    fs.copyFileSync(nm(`@fontsource/${pkg}/files/${f}`), out('fonts/' + f));
    css += `@font-face{font-family:"${fam}";font-style:${st};font-weight:${w};font-display:swap;src:url(fonts/${f}) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2190-2199,U+2212,U+2215}\n`;
  }
}
fs.writeFileSync(out('fonts.css'), css);
console.log('vendored: leaflet + ' + fs.readdirSync(out('fonts')).filter(f => f.endsWith('woff2')).length + ' font files');
