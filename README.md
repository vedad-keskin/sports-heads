# Sports Heads Football Championship Remastered

60 FPS remaster of the Flash game archived at [Internet Archive](https://archive.org/download/sports_heads_football_championship_flash), played through [Ruffle](https://ruffle.rs).

This repo holds the **patch source**, decompiled ActionScript reference, and scripts to build and share a portable Windows release.

## Quick start — play locally

Build the patched SWF (once):

```bat
scripts\build-60fps.bat
```

Play:

```bat
play\play.bat
```

Or open `play/index.html` in a browser (Ruffle via CDN).

## Share with friends — portable ZIP

Build a self-contained folder you can zip and send:

```bat
release\build-release.bat
```

Output: `release/dist/SportsHeadsRemastered-Portable.zip`

Friends extract it and double-click **Play Game.bat**. No install, Java, or dev tools required.

Use local Ruffle instead of downloading the latest nightly:

```bat
release\build-release.bat -UseLocalRuffle
```

## Project layout

```
sports-heads/
├── original/          # Untouched SWF from the archive (download once)
├── build/             # Patched SWFs (rebuild with scripts/build-60fps.bat)
├── decompiled/        # FFDec export: scripts, sprites, sounds, images, …
├── docs/              # Approved player references and repository notes
├── output/            # Local generated artwork and review drafts (ignored)
├── custom/            # Local SWF experiments (ignored)
├── patches/           # Documented patch notes
├── play/              # Dev launch scripts and browser player
├── release/           # Portable ZIP build scripts
├── tools/             # Bundled FFDec; Ruffle downloaded locally
├── scripts/           # Build and export helpers
└── logo.png           # Game logo
```

Keep approved player PNGs in `decompiled/images/` and style references in
`docs/player-reference/` under version control. Generated previews and reference-pack
ZIPs belong in `output/`. Build results, experiments, original downloads and Ruffle
binaries stay local; `.gitignore` excludes them without deleting them.

Run `node scripts/check-repository-hygiene.js` to check these boundaries. See the
[cleanup assessment](docs/REPOSITORY_CLEANUP.md) for remaining maintenance issues.

## Patches included in the remaster

| Patch | What it fixes |
|-------|----------------|
| [001](patches/001-pu-timer-fixes.md) | Power-up timer bugs |
| [002](patches/002-60fps-timing.md) | 60 FPS timing, physics, movement scaling |
| [003](patches/003-right-goal-2p-defaults.md) | Right goal + 2P defaults |
| Custom heads | Ribery (31), Toni (32), Kane (33), Haaland (34), Yamal (35), Mbappe (36), Salah (37), Ronaldo (38) and Messi (39), selectable for both players in 2P mode |

Custom head assets: `decompiled/images/901.png` (Ribery), `902.png` (Toni), `905.png` (Kane), `907.png` (Haaland), `909.png` (Yamal), `911.png` (Mbappe), `913.png` (Salah), `915.png` (Ronaldo, white shirt) and `917.png` (Messi, pink shirt), all 50×50 PNGs. Rebuild after changing an image. Run `node scripts/check-custom-heads.js` to check injection and selection wraparound.

Two-player games default to Ribery on the left and Toni on the right; the selection arrows can still change either character.

For future players, use [the player creation brief](PLAYER_CREATION_GUIDE.md) and its approved reference sprites in docs/player-reference.

## Decompile / re-export

Requires Java 17+ (`java -version`).

```bat
scripts\decompile.bat
```

Exports into `decompiled/` using [JPEXS FFDec](https://github.com/jindrapetrik/jpexs-decompiler).
Both export scripts write into the patched source directory; save your changes
before running them, since re-exporting the original can overwrite patched scripts.

## Game tech stack (from decompilation)

| Layer | Details |
|-------|---------|
| Runtime | Flash 9, ActionScript 3 via Ruffle |
| Physics | Box2D (`decompiled/scripts/Box2D/`) |
| Document root | `SPL_dist1_fla.MainTimeline` |
| Input | `KeyPoll` (keyboard bitmap on stage) |
| Save data | `SharedObject` (local Flash storage) |

See [decompiled/ARCHITECTURE.md](decompiled/ARCHITECTURE.md) for class map and patch workflow.

## Tool versions (dev machine)

- Java: Eclipse Temurin 17
- FFDec: 26.2.1
- Ruffle: latest nightly (downloaded by `release/build-release.ps1`)
