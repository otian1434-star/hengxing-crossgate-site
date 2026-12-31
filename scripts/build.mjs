import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { checkSkillPages } from './check-skills.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
checkSkillPages(root);
mkdirSync(output, { recursive: true });

for (const file of ['index.html', 'wish-2027.html', 'wish-2027.css', 'wish-2027.js', 'skills.html', 'skill-route.js', 'skill-route.css', 'cheese-wine.js', 'cheese-wine.css', 'guide.html', 'life.html', 'life.css', 'life.js', 'features.html', 'atlas.html', 'jobs.html', 'job-change.html', 'job-change.css', 'job-change.js', 'database.html', 'quests.html', 'styles.css', 'guide.css', 'features.css', 'atlas.css', 'jobs.css', 'database.css', 'quests.css', 'site-config.js', 'script.js', 'jobs-data.js', 'jobs-guides.js', 'jobs-ranks.js', 'jobs.js', 'wiki-data.js', 'wiki.js', 'database-data.js', 'database.js', 'quests-data.js', 'quests.js']) {
  copyFileSync(path.join(root, file), path.join(output, file));
}
mkdirSync(path.join(output, 'assets'), { recursive: true });
for (const file of readdirSync(path.join(root, 'assets'))) {
  if (file === 'skills') {
    // Avoid native recursive cpSync crashes on Windows when refreshing an existing dist.
    const src = path.join(root, 'assets', file);
    const dest = path.join(output, 'assets', file);
    mkdirSync(dest, { recursive:true });
    for (const icon of readdirSync(src)) copyFileSync(path.join(src, icon), path.join(dest, icon));
  } else if (file === 'database') {
    for (const directory of ['pets', 'maps']) mkdirSync(path.join(output, 'assets', 'database', directory), { recursive: true });
    for (const asset of readdirSync(path.join(root, 'assets', 'database'), { withFileTypes: true })) {
      if (asset.isDirectory()) {
        for (const nested of readdirSync(path.join(root, 'assets', 'database', asset.name))) copyFileSync(path.join(root, 'assets', 'database', asset.name, nested), path.join(output, 'assets', 'database', asset.name, nested));
      } else copyFileSync(path.join(root, 'assets', 'database', asset.name), path.join(output, 'assets', 'database', asset.name));
    }
  } else copyFileSync(path.join(root, 'assets', file), path.join(output, 'assets', file));
}
checkSkillPages(output);
console.log('已將可編輯的 HTML、CSS、JavaScript 與圖片同步到 dist/');
