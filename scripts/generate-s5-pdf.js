/**
 * ENAC IENAC26 First Year Aviation Issues
 * Session 5 Single Downloadable A4 PDF Worksheet Generator
 * Author: Phil PARRIS (LH / LAN)
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
}

const outputPath = path.join(docsDir, 'IENAC_1_Session_5_Future_Aircraft_Worksheet.pdf');
const htmlTemplatePath = path.join(__dirname, 's5_worksheet_template.html');

if (!fs.existsSync(htmlTemplatePath)) {
  console.error('HTML template not found:', htmlTemplatePath);
  process.exit(1);
}

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!fs.existsSync(chromePath)) {
  console.error('Chrome executable not found at:', chromePath);
  process.exit(1);
}

console.log('Generating IENAC26 Session 5 Lesson Worksheet PDF...');
const cmd = `"${chromePath}" --headless --disable-gpu --user-data-dir="/tmp/chrome-pdf-ienac-s5" --run-all-compositor-stages-before-draw --no-pdf-header-footer --print-to-pdf="${outputPath}" "${htmlTemplatePath}"`;
execSync(cmd);

const stats = fs.statSync(outputPath);
console.log('✓ PDF generated:', outputPath);
console.log('  Size:', (stats.size / 1024).toFixed(1), 'KB');

const oCmd = `osascript -l JavaScript -e '
  ObjC.import("PDFKit");
  const url = $.NSURL.fileURLWithPath("${outputPath}");
  const doc = $.PDFDocument.alloc.initWithURL(url);
  doc ? doc.pageCount : 0;
'`;
const pageCount = parseInt(execSync(oCmd).toString().trim(), 10);
console.log(`✓ Verified page count via PDFKit: ${pageCount} pages`);
if (pageCount !== 5) {
  console.warn(`⚠ Expected 5 pages (1 overview + 4 role sheets), got ${pageCount}. Check page breaks.`);
}
