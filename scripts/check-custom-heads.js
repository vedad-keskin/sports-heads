// Run with: node scripts/check-custom-heads.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const work = fs.mkdtempSync(path.join(root, 'build', '_head-check-'));
const xmlPath = path.join(work, 'game.xml');
fs.writeFileSync(xmlPath, `
    <item type="DefineShapeTag" shapeId="263">
      <fill bitmapId="262"/>
    </item>
    <item type="DefineSpriteTag" forceWriteAsLong="true" frameCount="30" hasEndTag="true" spriteId="316">
      <subTags>
        <item type="PlaceObject2Tag" characterId="315" depth="1"/>
        <item type="ShowFrameTag" forceWriteAsLong="false"/>
      </subTags>
    </item>
    <item type="PlaceObject2Tag" characterId="316"/>
`);
function inject(frame) {
  return spawnSync(process.execPath, [path.join(__dirname, 'inject-custom-head.js'), xmlPath,
    path.join(work, 'game_assets', 'images'), path.join(root, 'decompiled', 'images', frame === 32 ? '902.png' : '901.png'), String(frame)], { encoding: 'utf8' });
}
for (const frame of [31, 32]) {
  const result = inject(frame);
  assert.equal(result.status, 0, result.stderr);
}
const patched = fs.readFileSync(xmlPath, 'utf8');
assert.match(patched, /frameCount="32" hasEndTag="true" spriteId="316"/);
for (const id of [901, 902]) assert.equal(patched.split(`characterID="${id}"`).length - 1, 1);
for (const id of [903, 904]) {
  assert.equal(patched.split(`shapeId="${id}"`).length - 1, 1);
  assert.equal(patched.split(`characterId="${id}"`).length - 1, 1);
}
for (const frame of [31, 32]) assert.equal(inject(frame).status, 0);
assert.equal(fs.readFileSync(xmlPath, 'utf8'), patched, 'Reinjection must not duplicate or alter frames');
assert.notEqual(inject(33).status, 0);

// These three AS3 method bodies use the same syntax and integer operations as JavaScript.
const chooser = fs.readFileSync(path.join(root, 'decompiled/scripts/SPL_dist1_fla/ChoosePlayer2P_75.as'), 'utf8');
const constants = [...chooser.matchAll(/public static const (\w+):int = (\d+);/g)]
  .map(([, name, value]) => `const ${name} = ${value};`).join('\n');
const names = ['normalizeHeadSkin', 'prevHeadSkin', 'nextHeadSkin'];
const methods = names.map(name => {
  const body = chooser.match(new RegExp(`public function ${name}\\(param1:int\\) : int\\s*\\{([\\s\\S]*?)\\n      \\}`));
  assert.ok(body, `Missing selector method ${name}`);
  return `function ${name}(param1) {${body[1]}\n}`;
}).join('\n');
const selector = vm.runInNewContext(`${constants}\n${methods}\n({${names.join(',')}})`);
const order = [...Array.from({ length: 28 }, (_, i) => i + 1), 30, 31, 32];
order.forEach((head, i) => {
  assert.equal(selector.nextHeadSkin(head), order[(i + 1) % order.length]);
  assert.equal(selector.prevHeadSkin(head), order[(i + order.length - 1) % order.length]);
  assert.equal(selector.normalizeHeadSkin(head), head);
});
assert.equal(selector.normalizeHeadSkin(29), 28);
for (const head of [-1, 0, 33]) assert.equal(selector.normalizeHeadSkin(head), 1);
const main = fs.readFileSync(path.join(root, 'decompiled/scripts/SPL_dist1_fla/MainTimeline.as'), 'utf8');
for (const [skin, expected] of [['tpskin1', 31], ['tpskin2', 32]]) {
  const defaults = [...main.matchAll(new RegExp(`\\b${skin} = (\\d+);`, 'g'))];
  assert.equal(defaults.length, 2, 'Check startup and two-player menu defaults');
  for (const assignment of defaults) assert.equal(Number(assignment[1]), expected);
}
const menuBody = main.match(/public function TpbtnClicked\(\) : \*\s*\{([\s\S]*?)\n      \}/);
assert.ok(menuBody);
const menu = { choosePlayer: { Update() {} } };
vm.runInNewContext(menuBody[1], menu);
assert.equal(menu.tpskin1, 31, 'Left player should default to Ribery');
assert.equal(menu.tpskin2, 32, 'Right player should default to Toni');
console.log('Custom-head injection, selector cycles, startup defaults and 2P menu defaults passed.');
