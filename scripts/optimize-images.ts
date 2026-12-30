import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

async function main() {
  const sourceDir = path.join(process.cwd(), 'assets-src', 'placeholders');
  const outputDir = path.join(process.cwd(), 'public', 'images', 'placeholders');
  await fs.mkdir(outputDir, { recursive: true });

  const files = (await fs.readdir(sourceDir)).filter((file) => /\.(jpe?g|png)$/i.test(file));
  if (files.length === 0) {
    console.warn(`No source .jpg/.jpeg/.png images found in ${sourceDir}.`);
    return;
  }

  let failures = 0;

  for (const file of files) {
    const input = path.join(sourceDir, file);
    const output = path.join(outputDir, file.replace(/\.(jpe?g|png)$/i, '.webp'));
    try {
      const info = await sharp(input)
        .rotate()
        .resize({ width: 1600, height: 1200, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 78, effort: 5 })
        .toFile(output);
      console.log(`Optimized ${file} -> ${path.basename(output)} (${info.width}x${info.height}, ${info.size}B)`);
    } catch (error) {
      failures += 1;
      console.error(`Failed to optimize ${file}:`, error);
    }
  }

  if (failures > 0) {
    console.error(`Finished with ${failures} failure(s).`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
