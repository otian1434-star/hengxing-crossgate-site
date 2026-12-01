import { copyFileSync, cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
mkdirSync(output, { recursive: true });

for (const file of ['index.html', 'styles.css', 'script.js']) {
  copyFileSync(path.join(root, file), path.join(output, file));
}
cpSync(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true, force: true });
console.log('已將可編輯的 HTML、CSS、JavaScript 與圖片同步到 dist/');
