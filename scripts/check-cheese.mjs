import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { deepStrictEqual, strictEqual } from 'node:assert';
import path from 'node:path';

const home = fileURLToPath(new URL('../', import.meta.url));
for (const dir of [home, path.join(home, 'dist')]) {
  const read = file => readFileSync(path.join(dir, file), 'utf8');
  const data = file => JSON.parse(read(file).slice(read(file).indexOf('=') + 1).trim().replace(/;$/, ''));
  const quests = data('quests-data.js');
  const item = q => q.id === 'quest-109';
  const entry = quests.quests.find(item);
  const steps = quests.guides.find(item).route;
  strictEqual(entry.cheeseWine, true);
  strictEqual(entry.name, '起司與美酒');
  strictEqual(steps.length, 4);
  deepStrictEqual(data('database-data.js').quests.find(item), entry);
  deepStrictEqual(entry.route, steps);
  const ctx = { window: {} };
  runInNewContext(read('jobs-ranks.js'), ctx);
  const stage = ctx.window.HENGXING_RANK_ROUTES.work[1];
  strictEqual(stage.cheeseWine, true);
  deepStrictEqual(Array.from(stage.steps), steps);

  const trial = runInNewContext(read('cheese-wine.js') + '\ncheeseDelivery');
  // 延後買酒、跨午夜都不能縮短任一熟成時間。謝禮截止點只跟起司有關。
  for (const start of [0, 36000, 85800, 86399]) {
    for (const lag of [0, 599, 600, 601, 959, 960, 1259, 1260, 3600, 86399]) {
      const { ready, ranges } = trial(start, (start + lag) % 86400);
      strictEqual(ready, start + Math.max(1200, lag + 600));
      for (const sec of [1199, 1200, 1559, 1560, 1859, 1860, ready - start - 1, ready - start, 172800]) {
        const at = start + sec;
        const matches = ranges.map(([a, b], i) => at >= a && (b === null || at <= b) ? i : -1);
        const eligible = sec >= 1200 && sec - lag >= 600;
        deepStrictEqual(Array.from(matches).filter(i => i !== -1), eligible ? [sec < 1560 ? 0 : sec < 1860 ? 1 : 2] : []);
      }
    }
  }
}
console.log('起司與美酒三頁資料、雙重熟成、跨日與謝禮邊界檢查通過');
