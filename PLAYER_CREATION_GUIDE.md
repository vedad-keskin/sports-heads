# Sports Heads Player Creation Brief

Use this document to create new playable footballer caricatures for this Sports Heads project. Match the final approved Ribery, Toni, Kane and Ronaldo sprites below, using a supplied player photo for likeness. Research additional pictures and a suitable shirt color when needed. Produce one review preview first, then add the approved player to the next unused character slot when I ask you to implement it. For an approved revision to an existing player, update that player's existing bitmap and slot instead.

**Required order for every new player: create the final native preview, show it, and stop for approval. Only after the user approves that version and authorizes adding it may implementation begin.** A player's name, photo, or initial request to add a player does not bypass preview approval. "Looks good, add it" authorizes installation; "change the nose" authorizes another preview revision only.

This brief captures the preferences established while refining Ribery, Toni and Kane. The final native PNGs define the game's rendering style. When the user explicitly chooses a larger generated concept, preserve its design and recognizable features during native conversion; unrelated older drafts are not style targets. After native approval, the exact approved PNG is authoritative for installation.

## How to hand this to an assistant

Attach the portable reference pack and a new player's photo. Include the player's name when known. Club, era, shirt color and display name are optional. The pack contains this document, the exact approved native PNGs and the comparison board, so it does not depend on the earlier chat or desktop attachments.

Creating a preview only needs these references and the player picture. Installing it also requires access to the actual game project; locate that project before changing slots or claiming the game was updated.

Suggested request:

> Follow the Sports Heads Player Creation Brief and its golden examples. Create a preview of [player name] from my photo. You may research more photos and infer a suitable shirt color from the player's club and the photo's era if I do not supply one. Show the actual 50x50 PNG and a crisp enlargement of that same PNG, then stop and wait for my approval. After I approve and ask you to add it, implement that exact sprite in the next unused slot. Preserve all existing players and the current two-player defaults.

Ask for the player's identity only if the photo and available context are insufficient. Do not repeatedly ask permission for ordinary research, generation or requested preview edits. If the examples are missing, retrieve the actual installed sprites from the repository; do not substitute an older draft from memory.

## Golden visual examples

![Original roster sprites and final approved players](docs/player-reference/style-board.png)

Top row: actual 50x50 images. Bottom row: the same pixels enlarged 4x without smoothing.

| Example | Native asset | Role |
|---|---|---|
| Final Ribery | [ribery-golden.png](docs/player-reference/ribery-golden.png) | Approved caricature, smile, scar and dark nose lines |
| Final Toni | [toni-golden.png](docs/player-reference/toni-golden.png) | Approved eyes, eyebrows, hair, nose, mouth and stubble |
| Final Kane | [kane-golden.png](docs/player-reference/kane-golden.png) | Approved narrower proportions, bent brows, solid 2x2 eyes, separated tooth groups and visible lower lip |
| Final Ronaldo | [ronaldo-golden.png](docs/player-reference/ronaldo-golden.png) | Approved quiff, angular jaw, white shirt arc and smile with a continuous thin upper-lip line above the teeth |
| Original 258 | [original-258.png](docs/player-reference/original-258.png) | Original line weight, flat shading and darker skin palette |
| Original 262 | [original-262.png](docs/player-reference/original-262.png) | Original feature detail, proportions and light skin palette |

The goldens are copies of the installed approved assets. Ribery uses 9 opaque colors, Toni uses 7, Kane uses 9 and Ronaldo uses 11. Original 258 and 262 each have 10 fully opaque colors. Count transparency separately. The comparison board shows the originals, Ribery and Toni; Kane's and Ronaldo's separate native references are linked above.

## Required sprite style

- Deliver an actual 50 pixels wide by 50 pixels high transparent PNG: 2500 pixel positions. A large image with a pixelated appearance is not the native asset.
- There is no fixed opaque-color limit, including for the initial preview. Use as many colors as needed to keep the native sprite as close as possible to the chosen generated preview. The goldens' 7 to 9 colors are examples, not a cap. Preserve skin tone, hair/beard colors and facial detail rather than merging them to meet a color count.
- Use solid opaque pixels and fully transparent background pixels. No soft alpha, antialiasing, gradients, texture, dithering or photographic lighting in the native sprite.
- Use a compact, mostly head-only, right-facing three-quarter caricature. Ribery and Toni are about 39 to 41 pixels wide and 46 pixels high; Kane is 36x48 inside the 50x50 canvas. Fit the chosen design proportionally with transparent margins. Do not force every head into the same width or stretch a narrow face to fill the canvas.
- Keep hair, ear, forehead, nose, jaw and smile recognizable through a few deliberate features. Avoid both a polished portrait and an anonymous face with all its character removed.
- Use a thin one-pixel black outer contour. Keep facial strokes similarly fine. Retain an existing thin contour instead of turning every boundary pixel black, which can visibly thicken it. Do not add a thick ring outside the silhouette or flood the right cheek with black. Avoid gaps in the intended contour.
- The shirt is only a short, narrow colored arc or line at the bottom of the head, generally about 1 to 2 pixels thick. No body, broad shoulders, large collar, detailed jersey, white shoulder stripes, badge, sponsor or readable lettering unless I specifically request them.
- Preserve a clear gap between eyes, brows, nose and the outer contour. Features must remain readable at actual 50x50 size, not only when enlarged.

## Palette starting point

Use the originals and golden colors as optional starting points, not a mandatory palette. Preserve the chosen preview's warm/cool balance, skin tones and hair/beard colors; add colors when that improves the match rather than forcing the nearest golden color. Kane's approved warmer palette is available in his native reference.

| Role | Hex |
|---|---|
| Light skin base | #FDDDAE |
| Warm skin shadow | #EDAC78 |
| Stronger muted skin accent or stubble | #D38D55 |
| Black outline and black hair | #000000 |
| Dark facial lines and near-black hair marks | #292323 |
| Brown eyes or restrained brown hair marks | #735835 |
| Tiny tooth highlight when appropriate | #F5FBF7 |
| Existing muted gray accent used sparingly | #6D6868 |
| Existing Bayern red shirt line | #BF1508 |

For a darker complexion, original 258 provides a skin base of #BB875F and shadow of #8A6549. For another shirt color, use the requested or inferred color; do not automatically add a multi-color kit. Choose the palette for visual fidelity, with no numerical cap.

## Likeness and feature rules from the approved revisions

**Eyes and brows.** Keep the small original-game construction. Toni's final eyes are two matching solid brown 2x2 squares; Kane's are two solid dark 2x2 squares. Neither has eye whites or glossy irises. When the chosen concept uses square eyes, retain their area instead of reducing them to dots or 2x1 dashes. Other players may use sparse dark marks when the chosen design calls for them. Eyebrows must retain the concept's bends, hooks, peaks and end direction: Kane's near brow has a lowered outer end and his far brow a raised middle; Toni's longer brows have downward outer ends. Do not flatten a bent brow during conversion. Leave skin between brows and eyes.

**Nose.** Use a thin, natural diagonal pixel staircase with a restrained tip and nostril. Avoid a crooked zigzag, an upright pillar with a flat L-shaped foot, or a rectangular bulge on the right outer face edge. Make the lines dark enough to read without turning the cheek into a black patch. Keep nose size and slope consistent with the player.

**Mouth.** A small asymmetrical mouth or smile is enough. Toni has a restrained partly open smile with tan lips; Ribery has a crooked toothy smile represented by only four offwhite tooth pixels. Kane has four offwhite tooth pixels in two separated groups, a fine dark lower mouth edge and a short warm lower-lip stroke. When teeth or a lower lip are visible in the chosen concept, deliberately retain them rather than merging the mouth into a dark block. Do not turn all players into a wide grin. A one-pixel position change matters at this scale.

**Upper lip and smile outline.** Match the mouth in the chosen preview, including its top edge. Ronaldo's approved smile has a continuous one-pixel dark upper-lip line above the offwhite teeth, dark corners and lower mouth edge, and a separate warm lower-lip stroke. His native upper lip is eight #302424 pixels at x=29 through 36, y=34 (zero-based); the exact approved pixels are in `docs/player-reference/ronaldo-golden.png` and installed bitmap `decompiled/images/915.png`. The first conversion missed this horizontal stroke between sampled rows and left the teeth open to the skin above; restore that line deliberately when it is visible in the concept. Preserve the teeth and lower lip while correcting it. This is a shape reference for similar smiles, not a requirement to give every player Ronaldo's mouth.

**Hair.** Preserve the person's silhouette and characteristic hairline or lock. Toni has slightly longer swept-back black hair with near-black marks. Do not replace black hair with bright gray ribbons or golden highlights just because a reference drawing uses them.

**Facial hair and scars.** Toni's stubble is a connected darker shade of skin along the lower cheek, jaw and chin, not scattered dots or a black beard band. A real beard or goatee can use simple dark clusters when it is part of the player's identity, as with Ribery. Scars should be small muted tan/brown strokes, noticeable at native size but not large red or black slashes.

These are examples of how to simplify a person, not a requirement to give every new player Toni's hair, Ribery's scar or the same face.

## Preserve the chosen concept during native conversion

1. Identify the features that make the chosen picture work before reducing it: head proportions, hairline, brow bends, eye size/spacing, nose slope, upper-lip line, tooth groups, lower lip and beard boundaries. Use these as visual acceptance criteria, not just the dimensions and palette count.
2. Scale the silhouette uniformly. A nearest-neighbor reduction is only a starting point: the generated image's apparent pixels may not align with the native grid, so sampling can erase thin strokes even when the large picture looks like pixel art.
3. Reconstruct missing features deliberately on the actual 50x50 grid. Use the image-generation/editing tool for the artwork and explicit one-pixel corrections or small pixel masks in the existing native export utility for precise placement. Do not repeatedly downsample the same source and expect lost eyebrows, eyes, teeth or lips to return.
4. Compare the chosen concept and a crisp enlargement of the native PNG at the same head height. Check the landmarks above individually and inspect the PNG at actual size. Repair missing bends, undersized eyes, merged teeth, missing upper-lip lines or lower lips, changed proportions or a heavier outline before presenting it for approval. A dark top edge visible above the teeth in the concept must remain visible in the native sprite. Full photographic shading cannot fit this format, but these defining feature shapes must survive.
5. For a local correction, keep every pixel outside the requested feature regions unchanged and verify this with a pixel comparison. Kane's successful feature revision changed only 32 pixels in the brow, eye and mouth areas; it did not regenerate the whole face.

## Photo research and shirt inference

1. Use my supplied picture as the primary identity and era reference. Use the native goldens and original sprites as style references. A large photo or older detailed generated portrait is never the rendering-style authority.
2. Search for a few supporting front and three-quarter photos if the hair, mouth, nose or kit is unclear. Prefer official club, national-team and credible archive or sporting sources. Keep short source links with the new asset's notes.
3. If I omit a shirt color, choose the dominant kit color from the club or national team most consistent with my photo, its era and the task context. Do not assume every player is Bayern or use today's club for an older reference without checking.
4. State the chosen team, era and shirt-color assumption briefly with the preview. Ask only if an ambiguity would materially change the result and cannot reasonably be resolved from the supplied context.
5. Represent the choice with the thin shirt line. If the kit is striped, use its recognizable dominant color at this scale unless I request a different treatment.

## Preview and revision workflow

1. Inspect the current repository, installed player PNGs, selection logic and this brief before planning changes. Use current files as authoritative; do not assume old chat paths or slot numbers are still current.
2. Create one candidate unless I ask for alternatives. Use the image-generation/editing tool for the artwork and existing native export utilities for actual dimensions and palette control. Do not add a new dependency or generator framework for this.
3. Complete cropping, native-size export, palette selection for visual fidelity and outline adjustments before requesting approval. Do not reduce colors merely to meet a numerical target. Save the native transparent PNG, a crisp nearest-neighbor enlargement and short notes containing the exact generation prompt, source links and palette count. Show the actual-size PNG and its enlargement with clear labels: "50x50 game asset" and "same asset enlarged for review". Both must show the exact pixels proposed for installation. If the image-generation tool also displays its larger source automatically, label it as a generated draft, not the final game preview.
4. Stop after presenting the preview. Do not change installed images, injection/build scripts, selector code or the playable SWF until I approve the chosen native version and ask to implement it. A request such as "looks good, only change the nose" is still a local review revision.
5. For local edits, use the latest explicitly chosen version. Change only the named region and preserve all other pixels, including the current nose, smile or eyes if they were not part of the request. Generative edits may redraw unwanted areas; keep the approved native sprite and transfer only the intended change rather than accepting the whole redraw.
6. For "a few pixels" with no direction, clarify the feature/direction if necessary. When a reasonable preview adjustment is possible, state the proposed offset. If I then say "one pixel right," apply it relative to the latest preview, not the installed or first version.
7. Do not silently replace a selected earlier version with a newer rejected one. Keep drafts separate and clearly identify the current approved source.

## Which picture is used in the game?

- **Generated source / concept:** the image-generation tool may return a large picture that looks pixelated. It is a working draft. If the user chooses it as the design target, preserve its proportions and defining features in the native sprite using the conversion checks above. Do not treat avoidable loss of facial features as an acceptable consequence of resizing. Approval must be based on the completed native preview.
- **Native PNG and enlarged review preview:** the transparent 50x50 PNG is the game asset. Its nearest-neighbor enlargement repeats those same pixels for inspection; a pale preview background is not part of the transparent asset. Install the exact approved native PNG without another redraw, resize or palette conversion after approval.
- **Rendered game frame:** an image exported from the rebuilt SWF verifies the installed result. It can have different canvas margins, enlargement and a different transparency display/background. Once aligned at the same scale, the visible sprite must match the approved native pixels. It is not a separate alternate design.

If the user prefers the larger generated concept, revise the native sprite toward that appearance and present another native preview for approval before replacing the installed art. Do not silently choose between visually different versions.

## Adding the approved player to the next slot

Current snapshot: Ribery is head frame 31, bitmap 901 and shape 903; Toni is frame 32, bitmap 902 and shape 904; Kane is frame 33, bitmap 905 and shape 906; Haaland is frame 34, bitmap 907 and shape 908; Yamal is frame 35, bitmap 909 and shape 910; Mbappe is frame 36, bitmap 911 and shape 912; Salah is frame 37, bitmap 913 and shape 914; Ronaldo is frame 38, bitmap 915 and shape 916; Messi is frame 39, bitmap 917 and shape 918. Salah uses the exact approved 16-color PNG from `output/salah-source-match-preview/salah-50x50.png`, copied to `decompiled/images/913.png`. Ronaldo uses the exact approved 11-color white-shirt PNG with the restored upper lip from `output/ronaldo-upper-lip-preview/ronaldo-50x50.png`, copied to `decompiled/images/915.png` and `docs/player-reference/ronaldo-golden.png`. Messi uses the exact approved 11-color pink-shirt PNG from `output/messi-photo-preview/messi-50x50.png`, copied without re-exporting to `decompiled/images/917.png`. All use sprite 316, Heads_46. Frame 30 is Bear; frame 29 is intentionally skipped by the picker.

The next additional head is currently **frame 40**. Recheck the live sprite and picker before using that number. Select fresh, unused SWF character IDs for the new bitmap and shape by inspecting the exported definitions; bitmap IDs, shape IDs and frame numbers are different things and share no automatic allocation rule.

The current injector explicitly supports only frames 31, 32, 33, 34, 35, 36, 37, 38 and 39. Frame 40 is not implemented merely by passing 40 on its command line. Extend the existing paths when the next player is approved; do not build a speculative character system in advance.

After I approve the native preview and ask to implement:

1. Copy the exact approved native PNG under decompiled/images with its chosen unused bitmap ID, and record which preview file was approved. Do not regenerate or re-export a different version during installation. Preserve every current player and slot. Append the new frame; do not replace a player unless adding is genuinely impossible and I choose the replacement.
2. Extend scripts/inject-custom-head.js for the new bitmap/shape, previous-frame anchor and frame count. It currently clones shape 263, whose fill uses bitmap 262, on the shared 50x50 registration rectangle with local origin about (-25.15, -26.15). Preserve this registration and avoid clipping.
3. Add its injection call to scripts/build-60fps.bat in frame order. Check each operation's result.
4. In decompiled/scripts/SPL_dist1_fla/ChoosePlayer2P_75.as, extend the head constants, normalization, previous/next cycle and headLimit. Both players must reach the new head in both directions, including wraparound. Continue skipping 29.
5. In decompiled/scripts/SPL_dist1_fla/MainTimeline.as, add the desired short display name in resolveHeadName. Use surnames such as "Toni" unless I request otherwise.
6. Preserve two-player defaults: tpskin1 = 31 is Ribery on the left; tpskin2 = 32 is Toni on the right. Both startup and TpbtnClicked set these defaults. The selection arrows must still allow other players.
7. Preserve the explicit Bear frame 30 in the two single-player upgrade paths. Do not use YourHead.totalFrames there: another added head would make that point at the wrong character.
8. Existing custom heads use the two-player picker. The single-player league/team list is separate. Do not invent a new league club or change league scheduling just to append a two-player character.
9. Update scripts/check-custom-heads.js for the new allowed frame and selector cycle; its current invalid-frame test rejects 40. Retain reinjection/idempotence checks and the current left/right defaults.
10. Rebuild using scripts/build-60fps.bat. For a bitmap-only update to an existing head, FFDec's image replacement can update the current SWF, but the source PNG must also be saved so later full builds retain the change.

## Verification before saying it is done

- Native PNG is exactly 50x50 and transparent. Record the opaque palette count for reference; assess colors by their match to the chosen preview, not by a numerical limit.
- The face matches the person, the selected shirt color is justified, and the native-size features are readable.
- Eyebrows, nose, mouth and stubble follow the agreed shapes. Hair and skin have not changed color incidentally.
- Compare the native asset against the user's chosen concept, not only against the previous small export. Confirm that brow bends, intended eye dimensions, upper-lip/top mouth outline, visible teeth and lower lip survived conversion and that the head was not stretched. If the concept has a closed dark top edge above the teeth, the native mouth must retain it. A valid palette and canvas size alone do not establish a visual match.
- For a local revision, compare pixels outside the requested edit area and confirm they are unchanged. For a translation, verify the mouth's shape/colors were copied exactly, not redrawn.
- After installation, extract the bitmap from the actual build/60fps_patch1.swf and compare it with the approved native PNG. Compare alpha everywhere and RGB where alpha is nonzero. SWF can normalize hidden RGB in fully transparent pixels; that is not a visible artwork mismatch.
- Export and inspect the new character's rendered frame, not only the PNG source.
- Verify selection forward/backward wraparound for both players, display name, preserved existing players, Bear selection, Ribery-left/Toni-right defaults and 60 FPS. Run node scripts/check-custom-heads.js and appropriate compiled-asset checks.
- If no gameplay session was tested, distinguish compiled-asset/selection checks from actual runtime play testing. Do not claim more than was checked.
- The launcher play/play.bat and browser player play/index.html load build/60fps_patch1.swf. Update this file; do not leave the approved character only in an output preview folder.

Final response should be brief: show the review image and native PNG link, or confirm installation, verification and how to launch. Do not bury the result in implementation details.
