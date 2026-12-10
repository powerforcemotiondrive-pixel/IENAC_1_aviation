#!/usr/bin/env node
/**
 * ENAC IENAC26 Aviation Issues — Automated V2 Gold Standard & Integrity Check
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.resolve(__dirname, '..');
const errors = [];

// 1. JS Syntax Check
for (const dir of ['src/js', 'scripts']) {
  const fullDir = path.join(rootDir, dir);
  if (!fs.existsSync(fullDir)) continue;
  for (const file of fs.readdirSync(fullDir).filter(f => f.endsWith('.js'))) {
    const code = fs.readFileSync(path.join(fullDir, file), 'utf8');
    try {
      new vm.Script(code, { filename: file });
    } catch (err) {
      errors.push(`JS syntax error in ${dir}/${file}: ${err.message}`);
    }
  }
}

// 2. Compiled index.html undefined / NaN / [object Object] scan
const indexPath = path.join(rootDir, 'index.html');
if (!fs.existsSync(indexPath)) {
  errors.push('Compiled index.html not found. Run npm run build first.');
} else {
  const html = fs.readFileSync(indexPath, 'utf8');
  const markup = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '');
  if (/\bundefined\b|\bNaN\b|\[object Object\]/.test(markup)) {
    errors.push('Found undefined / NaN / [object Object] in rendered index.html markup.');
  }
}

// 3. Manifest & Asset Integrity (including 7 .woff2 fonts + enac_rf_logo.png)
const manifestPath = path.join(rootDir, 'imsmanifest.xml');
if (!fs.existsSync(manifestPath)) {
  errors.push('imsmanifest.xml not found.');
} else {
  const manifest = fs.readFileSync(manifestPath, 'utf8');
  const refs = [...manifest.matchAll(/<file\s+href="([^"]+)"/g)].map(m => m[1]);
  for (const rel of refs) {
    if (!fs.existsSync(path.join(rootDir, rel))) {
      errors.push(`Manifest file missing on disk: ${rel}`);
    }
  }
  const requiredFonts = [
    'fonts/ibm-plex-sans-latin-400-normal.woff2',
    'fonts/ibm-plex-sans-latin-500-normal.woff2',
    'fonts/ibm-plex-sans-latin-600-normal.woff2',
    'fonts/ibm-plex-sans-latin-700-normal.woff2',
    'fonts/ibm-plex-mono-latin-400-normal.woff2',
    'fonts/ibm-plex-mono-latin-500-normal.woff2',
    'fonts/ibm-plex-mono-latin-600-normal.woff2',
    'images/enac_rf_logo.png'
  ];
  for (const req of requiredFonts) {
    if (!refs.includes(req)) {
      errors.push(`Required V2 asset missing from imsmanifest.xml: ${req}`);
    }
  }
}

// 4. Version Parity
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const expectedVersionTag = `V${pkg.version}`;
const templateHtml = fs.readFileSync(path.join(rootDir, 'src', 'template.html'), 'utf8');
if (!templateHtml.includes(expectedVersionTag)) {
  errors.push(`Version parity mismatch: src/template.html missing ${expectedVersionTag}`);
}

// 5. Prohibited V2 Design Tokens Scan
const filesToScan = [
  'src/template.html',
  ...fs.readdirSync(path.join(rootDir, 'src', 'js')).filter(f => f.endsWith('.js')).map(f => `src/js/${f}`)
];

const prohibitedPatterns = [
  { name: 'rounded-* class', re: /\brounded-(3xl|2xl|xl|lg|md|sm|full)\b/ },
  { name: 'bare rounded class', re: /class="[^"]*\brounded(?![-\w])[^"]*"/ },
  { name: 'prohibited shadow-*', re: /\bshadow-(2xs|xs|md|lg|xl|2xl|inner)\b|hover:shadow/ },
  { name: 'font-black / font-extrabold', re: /\bfont-(black|extrabold)\b/ },
  { name: 'prohibited color token', re: /\b(indigo|purple|orange)-[0-9]+|bg-blue-(600|700)|#ea580c|#c2410c/ },
  { name: 'prohibited animation/transform', re: /\banimate-pulse\b|\bbackdrop-blur-|\bscale-\[|\bhover:-translate-y-|\bhover:translate-x-|\bgroup-hover:scale-/ },
  { name: 'decorative green dot', re: /\bbg-emerald-(400|500)\b/ },
  { name: 'prohibited legacy UI string', re: /DIGITAL WORKSHEET|How to Use This Platform|modal-tab-notepad|modal-tab-toeic|modal-tab-admin-refonte/ },
  { name: 'decorative/flag emoji', re: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u }
];

for (const rel of filesToScan) {
  const content = fs.readFileSync(path.join(rootDir, rel), 'utf8');
  for (const pat of prohibitedPatterns) {
    const match = content.match(pat.re);
    if (match) {
      errors.push(`Prohibited ${pat.name} in ${rel}: "${match[0]}"`);
    }
  }
}

console.log('\n' + '='.repeat(60));
console.log('ENAC V2 GOLD STANDARD — BUG CHECK REPORT');
console.log('='.repeat(60));
if (errors.length === 0) {
  console.log(`✓ 0 errors, 0 prohibited tokens, version ${expectedVersionTag} verified.`);
  process.exit(0);
} else {
  console.error(`✗ ${errors.length} error(s) found:`);
  errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}
