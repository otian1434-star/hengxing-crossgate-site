// Apply the report's verified gathering table to data/gathering.json.
// Usage: node scripts/apply-r3-gathering.mjs PATH_TO_REPORT
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const file=path.join(root,'data/gathering.json');
const rows=JSON.parse(readFileSync(file,'utf8'));
const report=readFileSync(process.argv[2],'utf8');
const table=report.split('## 附錄 B．')[1].split('<details>')[0];
let matched=0, points=0;
for(const line of table.split(/\r?\n/)){
  const parts=line.split('|').map(text=>text.trim());
  if(parts.length!==5 || !/^\d+$/.test(parts[2].match(/\d+$/)?.[0]||'')) continue;
  const [name, itemText, recommendation]=parts.slice(1,4);
  if(!recommendation.includes('（')) continue;
  const candidates=rows.filter(row=>row.name===name);
  if(!candidates.length) continue;
  const item=candidates[0];
  item.serverRecommended=`本服 r3：${recommendation}`;
  const serverName=itemText.replace(/\s+\d+$/,'');
  if(serverName!==name) item.serverName=serverName;
  matched++;
  points+=(recommendation.match(/（\d+,\d+）/g)||[]).length;
}
assert(matched>=60 && points>=85,`matched ${matched} entries / ${points} points`);
for(const [id,text] of Object.entries({
  'gather-3-113':'索奇亞（215,225）、庫魯克斯島（372,418）',
  'gather-2-55':'魯米那斯 43600（65,66），重疊區可能採到；伐木技能 225',
  'gather-2-56':'魯米那斯 43600（65,66），重疊區可能採到；伐木技能 225',
  'gather-1-17':'伊利斯礦山入口大坑道 46014（118,125）混採；挖掘技能 227'
})){
  const item=rows.find(row=>row.id===id);
  item.serverRecommended=`本服 r3：${text}`;
  // The earlier source pass put these server points in the classic field.
  item.recommended='';
}
writeFileSync(file,`${JSON.stringify(rows)}\n`);
console.log(`r3 gathering: ${matched} material entries, ${points} verified coordinate mentions`);
