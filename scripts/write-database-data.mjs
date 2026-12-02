import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => JSON.parse(readFileSync(path.join(root, 'data', name), 'utf8'));
const payload = { updatedAt: new Date().toISOString().slice(0, 10), classic: read('classic.json'), materials: read('materials.json'), gathering: read('gathering.json'), pets: read('pets.json'), quests: read('quests.json'), maps: read('maps.json') };
const publicPayload = JSON.parse(JSON.stringify(payload, (key, value) => key === 'source' ? undefined : value));
writeFileSync(path.join(root, 'database-data.js'), `window.HENGXING_DATABASE = ${JSON.stringify(publicPayload)};\n`);
writeFileSync(path.join(root, 'quests-data.js'), `window.HENGXING_QUESTS = ${JSON.stringify({ quests: payload.quests.map(({ source, ...quest }) => quest), guides: read('quest-guides.json') })};\n`);
console.log('已產生可直接雙擊 HTML 使用的站內資料庫資料檔');
