import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

async function main() {
  const directory = path.join(process.cwd(), 'public', 'images', 'placeholders');
  const files = (await fs.readdir(directory)).filter((file) => file.endsWith('.jpg') || file.endsWith('.jpeg'));
  for (const file of files) {
    const input = path.join(directory, file);
    const output = path.join(directory, file.replace(/\.(jpe?g)$/i, '.webp'));
    await sharp(input).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(output);
    console.log(`Optimized ${file} -> ${path.basename(output)}`);
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
