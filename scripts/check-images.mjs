import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const problems = [];
let checked = 0;
const walk = directory => readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(directory, entry.name);
  return entry.isDirectory() ? walk(file) : [file];
});
const validImage = file => {
  const bytes = readFileSync(file);
  const ext = path.extname(file).toLowerCase();
  if (bytes.length === 95502 && bytes.subarray(1, 4).toString() === 'PNG') return false;
  if (ext === '.gif') return ['GIF87a', 'GIF89a'].includes(bytes.subarray(0, 6).toString());
  if (ext === '.png') return bytes.subarray(1, 4).toString() === 'PNG';
  if (ext === '.jpg' || ext === '.jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8;
  if (ext === '.webp') return bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP';
  if (ext === '.bmp') return bytes.subarray(0, 2).toString() === 'BM';
  return true;
};

for (const base of ['assets', 'dist/assets']) {
  for (const file of walk(path.join(root, base)).filter(file => /\.(gif|png|jpe?g|webp|bmp)$/i.test(file))) {
    checked++;
    if (!validImage(file)) problems.push(`圖片格式錯誤：${path.relative(root, file)}`);
  }
}
for (const filename of ['classic', 'materials', 'gathering', 'pets', 'maps']) {
  const data = JSON.parse(readFileSync(path.join(root, 'data', `${filename}.json`), 'utf8'));
  const arrays = Array.isArray(data) ? [data] : Object.values(data).filter(Array.isArray);
  for (const entry of arrays.flat()) {
    if (filename !== 'pets' && 'image' in entry && !entry.image) problems.push(`資料圖片空白：${filename}／${entry.name}`);
    for (const key of ['image', 'sprite']) {
      if (entry[key] && !existsSync(path.join(root, entry[key]))) problems.push(`資料缺圖：${filename}／${entry.name}／${entry[key]}`);
    }
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else console.log(`圖片檢查通過：${checked} 個圖檔，資料引用均存在，未發現格式不符的橫幅圖`);
