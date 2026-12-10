/**
 * ENAC IENAC26 First Year Aviation Issues
 * Session 1 Worksheet QR Code Generator
 * Author: Phil PARRIS (LH / LAN)
 */
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

const rootDir = path.resolve(__dirname, '..');
const outPath = path.join(rootDir, 'images', 'session1_pdf_qr.svg');
const targetUrl = 'https://raw.githubusercontent.com/powerforcemotiondrive-pixel/IENAC_1_aviation/main/docs/IENAC_1_Session_1_Aviation_Opinion_Survey_Worksheet.pdf';

async function generateQr() {
  const svg = await QRCode.toString(targetUrl, {
    type: 'svg',
    errorCorrectionLevel: 'M',
    margin: 2,
    color: {
      dark: '#0f172a',
      light: '#ffffff'
    }
  });
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log('✓ QR SVG generated:', outPath);
  console.log('  Target URL:', targetUrl);
}

generateQr().catch((err) => {
  console.error('✗ Failed to generate QR SVG:', err);
  process.exit(1);
});
