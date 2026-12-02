import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const imageDir = path.join(root, 'assets', 'database');
const isGif = bytes => bytes.subarray(0, 6).toString() === 'GIF89a' || bytes.subarray(0, 6).toString() === 'GIF87a';
const isJpeg = bytes => bytes[0] === 0xff && bytes[1] === 0xd8;
const isPng = bytes => bytes.subarray(1, 4).toString() === 'PNG';
const isBmp = bytes => bytes.subarray(0, 2).toString() === 'BM';
const isKnownAd = bytes => bytes.length === 95502 && bytes.subarray(1, 4).toString() === 'PNG';
const broken = [
  ...readdirSync(imageDir).filter(name => name.endsWith('.gif') && isKnownAd(readFileSync(path.join(imageDir, name)))).map(name => ({ folder: 'item', name, target: path.join(imageDir, name) })),
  ...readdirSync(path.join(imageDir, 'maps')).filter(name => isKnownAd(readFileSync(path.join(imageDir, 'maps', name)))).map(name => ({ folder: 'map', name, target: path.join(imageDir, 'maps', name) }))
];
const failed = [];
let repaired = 0;

for (let start = 0; start < broken.length; start += 8) {
  await Promise.all(broken.slice(start, start + 8).map(async ({ folder, name, target }) => {
    const url = `https://cg.skyey.tw/images/${folder}/${name}`;
    try {
      const response = await fetch(url, { headers: { Referer: 'https://cg.skyey.tw/' } });
      const bytes = Buffer.from(await response.arrayBuffer());
      const width = isGif(bytes) ? bytes.readUInt16LE(6) : 0;
      const height = isGif(bytes) ? bytes.readUInt16LE(8) : 0;
      const valid = name.endsWith('.gif') ? isGif(bytes) && width >= 16 && height >= 16 && width <= (folder === 'map' ? 2048 : 128) && height <= (folder === 'map' ? 2048 : 128)
        : /\.jpe?g$/i.test(name) ? isJpeg(bytes)
        : name.endsWith('.png') ? isPng(bytes) && !isKnownAd(bytes)
        : name.endsWith('.bmp') ? isBmp(bytes) : false;
      if (!response.ok || !valid) {
        failed.push(`${name}: ${response.status}, ${response.url}, ${bytes.length} bytes`);
        return;
      }
      writeFileSync(target, bytes);
      repaired++;
    } catch (error) {
      failed.push(`${name}: ${error.message}`);
    }
  }));
}
console.log(`已修復 ${repaired}/${broken.length} 張道具圖片`);
if (failed.length) {
  console.error(failed.join('\n'));
  process.exitCode = 1;
}
