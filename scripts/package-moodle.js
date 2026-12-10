#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const manifestPath = path.join(rootDir, 'imsmanifest.xml');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(manifestPath)) {
  console.error('✗ imsmanifest.xml not found.');
  process.exit(1);
}

const manifest = fs.readFileSync(manifestPath, 'utf8');
const refs = [...manifest.matchAll(/<file\s+href="([^"]+)"/g)].map(m => m[1]);
const missing = refs.filter(rel => !fs.existsSync(path.join(rootDir, rel)));

if (missing.length > 0) {
  console.error('✗ Missing manifest files on disk:', missing);
  process.exit(1);
}

if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const zipName = `IENAC_1_aviation_Moodle_V${pkg.version}.zip`;
const zipPath = path.join(distDir, zipName);
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

const entries = ['imsmanifest.xml', 'index.html', 'output.css', 'fonts', 'images', 'docs'];
execSync(`zip -r "${zipPath}" ${entries.join(' ')} -x "*.DS_Store"`, { cwd: rootDir, stdio: 'inherit' });
console.log(`✓ Verified ${refs.length} manifest files and created ${zipPath}`);
