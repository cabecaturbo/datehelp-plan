/* Copies packages/shared/src into apps/api/shared so Vercel includes it */
const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '../../..', 'packages', 'shared', 'src');
const destDir = path.resolve(__dirname, '..', 'shared');

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

try {
  copyRecursive(srcDir, destDir);
  console.log('[copy-shared] Copied shared src to', destDir);
} catch (e) {
  console.warn('[copy-shared] Skip copy (non-fatal):', e.message);
}


