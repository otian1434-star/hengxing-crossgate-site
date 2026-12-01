import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
mkdirSync(output, { recursive: true });

for (const file of ['index.html', 'guide.html', 'atlas.html', 'jobs.html', 'styles.css', 'guide.css', 'atlas.css', 'jobs.css', 'site-config.js', 'script.js', 'jobs-data.js', 'jobs-guides.js', 'jobs-ranks.js', 'jobs.js', 'wiki-data.js', 'wiki.js']) {
  copyFileSync(path.join(root, file), path.join(output, file));
}
mkdirSync(path.join(output, 'assets'), { recursive: true });
for (const file of readdirSync(path.join(root, 'assets'))) {
  copyFileSync(path.join(root, 'assets', file), path.join(output, 'assets', file));
}
console.log('已將可編輯的 HTML、CSS、JavaScript 與圖片同步到 dist/');
