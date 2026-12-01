import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(root, '..', '..');

const server = await createServer({
  configFile: path.join(root, 'vite.config.ts'),
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const publicDir = path.join(root, 'public');
  const mod = await server.ssrLoadModule('/src/lib/seo/emit-public-files.ts');
  mod.writeSeoFiles(publicDir);
  const manifest = await server.ssrLoadModule('/src/lib/seo/write-prerender-manifest.ts');
  manifest.writePrerenderManifest(path.join(root, '.seo', 'manifest.json'));

  const logoSource = path.join(repoRoot, 'attached_assets', 'optimized', 'logo-transparent-640.webp');
  const logoDest = path.join(publicDir, 'logo.png');
  if (fs.existsSync(logoSource)) {
    await sharp(logoSource).png().toFile(logoDest);
  }
} finally {
  await server.close();
}
