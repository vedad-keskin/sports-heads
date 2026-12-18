// Run with: node scripts/check-repository-hygiene.js
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const ignored = [
  'output/new-player/generated-source.png',
  'output/player-creation-reference-pack.zip',
  'build/60fps_patch1.swf',
  'build/new-check/preview.png',
  'custom/heads/game.xml',
  'original/sports_heads_football_championship.swf',
  'sports_heads_football_championship.swf',
  'sports_heads_football_championship_flash_archive.torrent',
  'sports_heads_football_championship_flash_meta.sqlite',
  'tools/ffdec.jar',
  'tools/ruffle/setup.msi',
  'tools/ffdec/download.zip',
  'tools/ruffle/ruffle.exe',
  'release/staging/game.swf',
  'release/dist/game.zip',
  'release/ruffle-download/extracted/ruffle.exe',
  'release/ruffle-version.json',
  'desktop.ini',
];
const kept = [
  'build/.gitkeep', 'decompiled/images/901.png', 'decompiled/images/902.png',
  'decompiled/scripts/SPL_dist1_fla/MainTimeline.as',
  'docs/player-reference/ribery-golden.png', 'docs/player-reference/toni-golden.png',
  'docs/player-reference/style-board.png', 'PLAYER_CREATION_GUIDE.md',
  'scripts/build-60fps.bat', 'tools/ffdec/ffdec.jar', 'tools/ffdec/lib/ffdec_lib.jar',
  'release/build-release.ps1', 'tools/ruffle/LICENSE.md',
];
const result = spawnSync('git', ['check-ignore', '--no-index', '--stdin'], {
  cwd: path.resolve(__dirname, '..'), input: [...ignored, ...kept].join('\n') + '\n', encoding: 'utf8',
});
assert.equal(result.status, 0, result.stderr);
assert.deepEqual(result.stdout.trim().split(/\r?\n/).sort(), [...ignored].sort());
const tracked = spawnSync('git', ['ls-files', '-ci', '--exclude-standard'], {
  cwd: path.resolve(__dirname, '..'), encoding: 'utf8',
});
assert.equal(tracked.status, 0, tracked.stderr);
assert.equal(tracked.stdout, '', 'Ignored files are still tracked; remove them from the index with git rm --cached.');
console.log('Repository ignore rules preserve source, approved artwork and required tools.');
