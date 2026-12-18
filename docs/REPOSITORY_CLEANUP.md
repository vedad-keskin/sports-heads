# Repository cleanup assessment

The current folders are sufficient. A broad restructuring would change working
paths without addressing the main problem: generated files were already tracked,
so existing ignore rules could not hide them.

## Version-control cleanup

- Ignore all of `output/`: generated images, rejected drafts, photo references,
  preview exporters and the portable reference-pack ZIP. None is a build input.
- Ignore everything inside `build/` except `.gitkeep`, plus the existing local
  `custom/` experiments and downloaded original game files.
- Ignore nested tool installers, generated `release/ruffle-version.json` (which
  contains a machine-specific absolute path), and the unused `tools/ffdec.jar`.
  That JAR is byte-identical to `tools/ffdec/ffdec.jar`, which every script uses.
- Remove these files from Git's index only. Keep all local files, including the
  current playable build and artwork history. This does not shrink old commits.
- Keep `decompiled/`, the player creation guide, approved `docs/player-reference/`
  images, patch notes and the complete bundled FFDec distribution. The installed
  custom-player sources are `decompiled/images/901.png`, `902.png` and `905.png`.

## Follow-up work, in priority order

1. **Protect patched source during exports.** `scripts/decompile.bat` and
   `scripts/extract-assets.bat` both export the original into `decompiled/`, where
   patched ActionScript lives. Export into a separate ignored scratch directory
   when next changing this workflow; preserve the current source paths.
2. **Make Java portable.** `scripts/build-60fps.bat` hardcodes one machine's JDK
   path. Use `JAVA_HOME` or `java` on PATH when supporting another developer machine.
3. **Fix the older power-up-only helper if retained.**
   `scripts/patch-pu-timers.bat` invokes PowerShell's `New-Item ... | Out-Null`
   inside a CMD batch file. Use native `mkdir` as the main build already does.
4. **Consolidate the two export helpers when fixing exports.** They differ in
   exported asset types and failure handling, so choose the required types first.
5. **Clean test scratch folders.** `scripts/check-custom-heads.js` leaves a new
   `build/_head-check-*` folder each run. A `try/finally` cleanup would prevent
   disk buildup; the folders are now ignored.

No source folders were moved and no local files were deleted. Generated exports
under `decompiled/` remain useful reference material; splitting them out is optional
and should wait until their size or navigation causes an actual problem.
