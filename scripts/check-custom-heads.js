// Run with: node scripts/check-custom-heads.js [exported scripts directory]
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const scripts = path.resolve(process.argv[2] || path.join(root, 'decompiled/scripts'));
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
    path.join(work, 'game_assets', 'images'), path.join(root, 'decompiled', 'images', frame === 39 ? '917.png' : frame === 38 ? '915.png' : frame === 37 ? '913.png' : frame === 36 ? '911.png' : frame === 35 ? '909.png' : frame === 34 ? '907.png' : frame === 33 ? '905.png' : frame === 32 ? '902.png' : '901.png'), String(frame)], { encoding: 'utf8' });
}
for (const frame of [31, 32, 33, 34, 35, 36, 37, 38, 39]) {
  const result = inject(frame);
  assert.equal(result.status, 0, result.stderr);
}
const patched = fs.readFileSync(xmlPath, 'utf8');
assert.match(patched, /frameCount="39" hasEndTag="true" spriteId="316"/);
for (const id of [901, 902, 905, 907, 909, 911, 913, 915, 917]) {
  assert.equal(patched.split(`characterID="${id}"`).length - 1, 1);
  assert.deepEqual(fs.readFileSync(path.join(work, 'game_assets/images', `${id}.png`)),
    fs.readFileSync(path.join(root, 'decompiled/images', `${id}.png`)));
}
for (const id of [903, 904, 906, 908, 910, 912, 914, 916, 918]) {
  assert.equal(patched.split(`shapeId="${id}"`).length - 1, 1);
  assert.equal(patched.split(`characterId="${id}"`).length - 1, 1);
}
for (const frame of [31, 32, 33, 34, 35, 36, 37, 38, 39]) assert.equal(inject(frame).status, 0);
assert.equal(fs.readFileSync(xmlPath, 'utf8'), patched, 'Reinjection must not duplicate or alter frames');
assert.notEqual(inject(40).status, 0);

// These three AS3 method bodies use the same syntax and integer operations as JavaScript.
const chooser = fs.readFileSync(path.join(scripts, 'SPL_dist1_fla/ChoosePlayer2P_75.as'), 'utf8');
const constants = [...chooser.matchAll(/public static const (\w+):int = (\d+);/g)]
  .map(([, name, value]) => `const ${name} = ${value};`).join('\n');
const names = ['normalizeHeadSkin', 'prevHeadSkin', 'nextHeadSkin'];
const methods = names.map(name => {
  const body = chooser.match(new RegExp(`public function ${name}\\(param1:int\\) : int\\s*\\{([\\s\\S]*?)\\n      \\}`));
  assert.ok(body, `Missing selector method ${name}`);
  return `function ${name}(param1) {${body[1]}\n}`;
}).join('\n');
const selector = vm.runInNewContext(`${constants}\n${methods}\n({${names.join(',')}})`);
const order = [...Array.from({ length: 28 }, (_, i) => i + 1), 30, 31, 32, 33, 34, 35, 36, 37, 38, 39];
order.forEach((head, i) => {
  assert.equal(selector.nextHeadSkin(head), order[(i + 1) % order.length]);
  assert.equal(selector.prevHeadSkin(head), order[(i + order.length - 1) % order.length]);
  assert.equal(selector.normalizeHeadSkin(head), head);
});
assert.equal(selector.normalizeHeadSkin(29), 28);
for (const head of [-1, 0, 40]) assert.equal(selector.normalizeHeadSkin(head), 1);
assert.match(chooser, /headLimit = MESSI_HEAD_FRAME;/);
for (const [handler, skin, direction] of [
  ['mouseRelease1', 'tpskin1', 'prevHeadSkin'], ['mouseRelease2', 'tpskin1', 'nextHeadSkin'],
  ['mouseRelease3', 'tpskin2', 'prevHeadSkin'], ['mouseRelease4', 'tpskin2', 'nextHeadSkin'],
]) {
  const body = chooser.match(new RegExp(`public function ${handler}\\(param1:Event\\) : \\*\\s*\\{([\\s\\S]*?)\\n      \\}`));
  assert.ok(body, `Missing handler ${handler}`);
  for (const head of order) {
    const root = { tpskin1: 31, tpskin2: 32, [skin]: head };
    const other = skin === 'tpskin1' ? 'tpskin2' : 'tpskin1';
    const unchanged = root[other];
    vm.runInNewContext(body[1], { ...selector, root, MovieClip: value => value, Update() {} });
    assert.equal(root[skin], selector[direction](head), `${handler} at frame ${head}`);
    assert.equal(root[other], unchanged);
  }
}
const main = fs.readFileSync(path.join(scripts, 'SPL_dist1_fla/MainTimeline.as'), 'utf8');
assert.equal((main.match(/YourHead\.gotoAndStop\(30\);/g) || []).length, 2, 'Preserve both Bear upgrade paths');
assert.doesNotMatch(main, /YourHead\.gotoAndStop\(YourHead\.totalFrames\)/);
const nameBody = main.match(/public function resolveHeadName\(param1:int\) : String\s*\{([\s\S]*?)\n      \}/);
assert.ok(nameBody);
const resolveName = vm.runInNewContext(`(function(param1) {${nameBody[1].replace('var _loc2_:int', 'var _loc2_')}\n})`,
  { teamList: Array.from({ length: 28 }, (_, i) => [`Team ${i + 1}`]), specialsHeadList: [] });
for (const [head, name] of [[30, 'Bear'], [31, 'Ribery'], [32, 'Toni'], [33, 'Kane'], [34, 'Haaland'], [35, 'Yamal'], [36, 'Mbappe'], [37, 'Salah'], [38, 'Ronaldo'], [39, 'Messi']]) {
  assert.equal(resolveName(head), name);
}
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
