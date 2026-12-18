# Ribery — selected face, native game sprite

Current deliverable: **ribery-50x50.png**. One design only.

- Actual resolution: 50 x 50 pixels, matching the original player canvases.
- Exactly 9 opaque colors, all taken from original sprites 270 and 262.
- Transparent background, no gradients or partial-alpha pixels.
- Red shirt reduced to a thin line under the head; no shoulder wedge or white trim.
- ribery-preview-10x.png is the same pixels enlarged 10x with nearest-neighbor sampling, not a separate option.
- The current game uses the simpler "Ribery before" sprite from output/roster-style/ribery/ribery-50x50.png, installed as decompiled/images/901.png. The more detailed design in this folder is an earlier review asset.
- The previous game installation was verified by extracting its embedded bitmap and rendering head frame 31.

## Reference and process

The approved face is the user's attached exec-b5d84231-fd7e-4391-8017-87547abbad60.png (the angular smiling Bayern version). This supersedes the earlier ambiguous V1 references.

The built-in image_gen tool simplified that selected face and removed the large jersey. generated-source.png preserves the generated artwork. export-sprite.ps1 performs the final native-size PNG export and maps colors to the original roster palette; its runnable check verifies 50x50 dimensions, 7-9 opaque colors, and binary transparency. Final verified output: **9 opaque colors**.

Regenerate the exact native sprite and enlarged preview:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File output/ribery-final/export-sprite.ps1
```

Original palette references:
- decompiled/images/270.png: 50x50, 7 fully opaque colors.
- decompiled/images/262.png: 50x50, 10 fully opaque colors.

## Exact image-generation prompt

Use case: style-transfer / precise-object-edit.
Produce ONE low-resolution game sprite, using Image 1 (the user-selected angular smiling Ribery portrait) as the EXACT APPROVED LIKENESS. Images 2 and 3 are the existing 50x50 Sports Heads player sprites and define the target rendering style and shirt treatment.
Keep Image 1's recognisable face: three-quarter facing right, long nose, prominent ear, short dark receding hair, cheek scar, distinctive smiling mouth and goatee. Do not switch to a different face or another previous variant.
Replace the rendering with the originals' sparse, low-detail pixel style. Native design is exactly 50 by 50 pixels total. Entire compact head should fit roughly 43 pixels wide and 45 pixels high, filling the canvas like Images 2 and 3. Fine single-logical-pixel outline and facial strokes. Each eye only 2-3 pixels wide. Nose line 1 pixel thick. Tooth shape only a few pixels. Goatee simplified into a few dark pixel patches. Scar is a tiny muted tan line, NOT a long thick red stripe. Remove wrinkles, detailed hair texture, forehead highlights and extra shading.
SHIRT CHANGE IS CRITICAL: remove the entire jersey, shoulders and V-neck from Image 1. Add ONLY a narrow red arc hugging the lower left and bottom edge of the head, approximately 1-2 pixels thick, exactly like Image 2's short red shirt line. No neck extension, shoulders, chest, collar wedge, white trim, white shoulder stripes, logo or clothing details. The red line is the complete visible shirt.
Use the original sprites' small flat palette, approximately NINE solid opaque colors plus transparency: pale peach #FDDDAE, tan #EDAC78, muted tan #D38D55, brown #735835, very dark brown #292323, black #000000, gray-brown #6D6868, offwhite #F5FBF7 and red #BF1508. No gradients, airbrush, texture, glow, soft shadows or intermediate shades. No high-resolution pixel painting. Each logical pixel must be flat uniform color on a consistent 50x50 grid.
Transparent background. One head only, centered and fully visible, no text, no labels, no comparison board. If a larger delivery is unavoidable, enlarge the same genuinely sparse 50x50 logical drawing using crisp square pixels; do not add detail.

