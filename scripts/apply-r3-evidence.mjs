// Attach report evidence without presenting partial verification as a tested route.
// Usage: node scripts/apply-r3-evidence.mjs PATH_TO_REPORT
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const report=readFileSync(process.argv[2],'utf8');
const read=name=>JSON.parse(readFileSync(path.join(root,'data',name),'utf8'));
const save=(name,data)=>writeFileSync(path.join(root,'data',name),`${JSON.stringify(data)}\n`);
const quests=read('quests.json');
const byId=new Map(quests.map(quest=>[quest.id,quest]));
const c=report.split('## 附錄 C．')[1];
const pendingText=c.split('數字為不含前綴的 ID，範圍含頭尾。')[1].split('<details>')[0];
const pending=new Set();
for(const token of pendingText.match(/\d+(?:–\d+)?/g)||[]){
  const [start,end]=token.split('–').map(Number);
  for(let n=start;n<=(end||start);n++) pending.add(`quest-${n}`);
}
assert.equal(pending.size,143);
for(const id of pending){
  const quest=byId.get(id);assert(quest,id);
  quest.serverEvidence='經典路線；本服 r3 尚待逐段核對';
}
const verified=c.split('<summary>展開 185 筆已有互動證據的任務及其段落</summary>')[1].split('</details>')[0];
const known=new Set();
for(const line of verified.split(/\r?\n/)){
  const match=line.match(/^\| (quest-\d+) [^|]+ \| ([^|]+) \| ([^|]+) \|$/);
  if(!match) continue;
  const [,id,kind,objects]=match;
  const quest=byId.get(id);assert(quest,id);
  quest.serverEvidence=kind==='任務追蹤'?'本服 r3 已對到任務追蹤；完整路線及獎賞待核':'本服 r3 已核對部分互動物件；完整路線及獎賞待核';
  quest.serverObjects=objects;
  known.add(id);
}
assert.equal(known.size,185);
for(const [id,person] of Object.entries({'quest-123':'布魯梅爾／開啟者之間 24000（17,9）','quest-228':'賽格梅特之魂／龍之沙漏 58001（42,44）','quest-252':'約爾克／約爾克神廟 59993（42,27）','quest-282':'托爾邱／辛梅爾 59987（26,14）'})){
  const quest=byId.get(id);assert(quest,id);
  quest.serverEvidence='本服 r3 有結案人與事件旗標證據；完整路線待核';
  quest.serverObjects=person;
}
assert.equal([...byId.values()].filter(quest=>quest.serverEvidence).length,332);
save('quests.json',quests);

const classic=read('classic.json');
for(const [id,fp] of Object.entries({'skill-01-5':'10','skill-04-40':'10'})){
  const skill=classic.skills.find(entry=>entry.id===id);assert(skill,id);
  skill.serverBaseFp=fp;
}
save('classic.json',classic);

const gathering=read('gathering.json');
const alternative=c.length && report.split('<summary>展開另 62 種本服可採材料與可用的替代點</summary>')[1].split('</details>')[0];
let alternatives=0;
for(const line of alternative.split(/\r?\n/)){
  const match=line.match(/^\| ([^|]+) \| [^|]+ \| ([^|]+) \|$/);
  if(!match||!match[2].includes('（')) continue;
  const row=gathering.find(entry=>entry.name===match[1]);
  if(!row) continue;
  row.serverAlternative=`本服 r3 可採替代點：${match[2]}`;
  alternatives++;
}
save('gathering.json',gathering);
const pets=read('pets.json');
const crystal=pets.find(pet=>pet.id==='pet-7-226');assert(crystal);
crystal.captureStatus='本服 r3 基礎模板可捕捉，但已核對的 6 筆戰鬥列均關閉；實際可封印場次待核';
save('pets.json',pets);
console.log(`r3 evidence: ${known.size} quests with interaction/tracker evidence, ${pending.size} pending, 4 outcome only, ${alternatives} gathering alternatives`);
