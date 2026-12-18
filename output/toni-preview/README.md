# Luca Toni — review preview

Earlier Toni review design. The game now contains the simpler, darker-haired stubbled "Toni after" version from output/roster-style-v2/toni/toni-50x50.png, installed as decompiled/images/902.png in additional character slot 32. The detailed design in this folder is not the installed asset.

- toni-50x50.png: actual 50 x 50 RGBA sprite, exactly 9 opaque colors, transparent background.
- toni-preview-10x.png: the same sprite enlarged 10x using nearest-neighbor sampling.
- Uses the same original-roster palette and native export process as the approved Ribery.
- Red Bayern shirt is only a thin arc under the head.
- Main likeness reference: the user's Luca_Toni_(crop).jpg.
- Built-in image_gen made the artwork; export-sprite.ps1 creates the native-size, palette-limited PNG and includes checks for dimensions, color count and alpha.

## Addition plan after picture approval

Adding Toni is possible without replacing a player.

1. Extend scripts/inject-custom-head.js and scripts/build-60fps.bat to include Toni's new bitmap and shape and append frame 32 to Heads_46 (sprite 316). Keep Ribery on frame 31 and all current frame IDs intact.
2. Update ChoosePlayer2P_75.as normalization, previous/next selection and head limit to include Toni at 32. This adds him through the same two-player selection path as Ribery.
3. Add the name Luca Toni for head 32 in MainTimeline.resolveHeadName.
4. Replace the two existing bear-upgrade YourHead.totalFrames targets with the explicit bear frame 30. Appending more heads must not redirect that upgrade to Toni.
5. Rebuild and verify the embedded 50x50 bitmap, rendered frame 32, selection wraparound in both directions for both players, player names, and unchanged Ribery/Bear selections.

The current injector explicitly only supports frame 31; that is a script limitation to extend, not a reason to replace an existing character. The single-player league/team list is separate from the two-player head picker, as with Ribery.

## Research

Primary art input: the supplied photo. Additional image research: [FC Bayern's July 2008 Luca Toni gallery](https://fcbayern.com/de/bilder/2008/07/luca-tonis-ruckkehr), [Wikimedia's Bayern match photograph](https://commons.wikimedia.org/wiki/File:Luca_Toni_Bayern.jpg). The blue shirt in the supplied reference is intentionally replaced with the requested thin red Bayern neckline.

## Re-export

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File output/toni-preview/export-sprite.ps1
```

## Exact generation prompt

Use case: stylized-concept.
Create ONE Luca Toni player head sprite for Sports Heads Football Championship. Input 1 is the USER'S LUCA TONI PHOTO and is the primary identity reference. Inputs 2 and 3 are original 50x50 roster sprites, defining the EXACT tiny, simple game art style. Input 4 is our finalized 50x50 Ribery sprite: follow its scale, sparse facial detail, flat palette and THIN red neckline, but make Toni's face and hair distinct.
Likeness from photo 1: three-quarter face toward the RIGHT, prominent long straight nose with slightly rounded tip, long oval face and strong chin/jaw, dark eyebrows, relatively large attentive eyes, softly parted lips. Thick medium-length dark wavy hair swept back with a distinctive loose curved lock falling down toward the temple beside the visible ear; some hair extending behind the ear and at the nape. A few dark stubble pixels along the jaw, NOT a goatee or a thick full beard. Do NOT copy Ribery's scar, receding cropped hair, or goatee. Preserve Luca Toni's recognisable longer wavy hair silhouette and long nose.
Actual native design target is exactly 50x50 pixels total. The whole compact head fits roughly 40-44 pixels wide by 44-46 pixels high, like the originals. Most face outlines and details ONE logical pixel thick. Eyes 2-3 pixels wide, nose mostly a 1-pixel line, tiny mouth. Simple compact head only, no extended neck, no shoulders or full torso.
Bayern shirt: ONLY a thin narrow RED ARC hugging the bottom/left underside of the head, approximately 1-2 logical pixels thick, like input 4. This small red line is the entire visible shirt. NO jersey wedge, shoulders, chest, large collar, white stripes or white neckline, badges, sponsor or lettering. Do not copy the blue Italy shirt in the user's photo.
Use only NINE flat opaque colors plus transparent background, matching the palette used by our roster and Ribery: pale peach #FDDDAE, tan #EDAC78, muted tan #D38D55, brown #735835, very dark brown #292323, black #000000, gray-brown #6D6868, offwhite #F5FBF7, red #BF1508. Flat fills, sparse linework. No gradients, airbrush, texture, color noise, soft shadows, dithering, 3D or detailed hair strands; hair is a few solid dark pixel clusters with one muted highlight color.
Single centered head, fully visible on genuine transparent alpha background. No other characters, text, panel, labels, comparison or watermark. If delivery must be enlarged, make a crisp nearest-neighbor enlargement of the same sparse 50x50 logical drawing, not a detailed portrait or high-resolution pixel painting.

